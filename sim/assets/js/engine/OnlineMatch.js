import { HideOnBush } from './HideOnBush.js?v=20261203-bush-objectives6';
import { takeMissile, releaseMissile, faceMissile } from './RenderPool.js?v=20261203-bush-mastery';
import { GROUND_Y } from './Map3DEngine.js?v=20261202-frame-stability';
import { SorakaFx } from '../champions/SorakaFx.js?v=20261203-soraka-presentation';
import { LeblancFx } from '../champions/LeblancFx.js?v=20261203-leblanc-vfx3';
import { LeeSinFx } from '../champions/LeeSinFx.js?v=20261203-bush-mastery';

const opposite = team => team === 'order' ? 'chaos' : 'order';
const short = n => Math.round(n * 10) / 10;
const short2 = n => Number.isFinite(n) ? Math.round(n * 100) / 100 : n;
const short3 = n => Number.isFinite(n) ? Math.round(n * 1000) / 1000 : n;
const TAU = Math.PI * 2;
const lerpAngle = (a, b, t) => {
    const d = ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI;
    return a + d * t;
};
const isLoopPose = p => !p || /^(idle|run|walk|sheath_run)/i.test(p) || /_loop$/i.test(p);
const SKILLS = ['Q', 'W', 'E', 'R'];
const targetStats = ({ ad, ap, as, haste, crit, ms, armor, mr }) => ({
    ad: short(ad), ap: short(ap), as: short2(as), haste: short(haste), crit: short(crit), ms: short(ms), armor: short(armor), mr: short(mr)
});
const compactStats = s => {
    const out = {};
    for (const [k, v] of Object.entries(s)) out[k] = typeof v === 'number' ? short2(v) : v;
    return out;
};

export class OnlineMatch {
    constructor(world) {
        this.W = world;
        this.units = new Map(Bots.list.map(b => [b.onlineId, b]));
        this.minions = new Map();
        this.shots = new Map();
        this.shotIds = new WeakMap();
        this.nextShot = 0;
        this.effectIds = new WeakMap();
        this.effects = new Map();
        this.sorakaFx = new SorakaFx(world);
        this.leblancFx = new LeblancFx(world);
        this.leeSinFx = new LeeSinFx(world);
        this.flights = new Map();
        this.nextEffect = 0;
        this.anvilModels = new Map();
        this.wardModels = new Map();
        this.structures = new Map(world.structures.map(s => [s.id, s]));
        this.nextState = 0;
        this.sequence = 0;
        this.peerCache = new Map();
        // Bộ đệm nội suy snapshot + đồng hồ mượt cho Client (Guest)
        this.buffer = [];
        this.renderTime = 0;
        this.clockOffset = null;
        this.snapInterval = 0.0333;
        this.jitter = 0.008;
        this.lastRecvAt = 0;
        this.pred = null;
        this.diag = { count: 0, rate: 0, maxGapMs: 0, winStart: 0, winCount: 0, winMaxGap: 0, interpMs: 0, jitterMs: 0, buf: 0, sentRate: 0, sentWinStart: 0, sentWinCount: 0 };
        this._prevPairSeq = -1;
        this._prevPlayers = new Map();
        this._prevMinions = new Map();
        this._prevShots = new Map();
        this._prevFx = new Map();
        this._visibleMap = new Map();
        this._keptSet = new Set();
        if (Online.guest) for (const b of this.units.values()) b.networkHidden = true;
        if (Online.guest && Online.team === 'chaos') {
            for (const s of world.structures) {
                s.team = opposite(s.team);
                if (s.bar) {
                    s.bar.classList.toggle('order', s.team === 'order');
                    s.bar.classList.toggle('chaos', s.team === 'chaos');
                }
            }
            for (const gate of world.bilgewater.entries) gate.team = opposite(gate.team);
            for (const gate of world.frostgates.entries) gate.team = opposite(gate.team);
            FOUNTAIN = { ...Bots.fountain.chaos };
        }
    }

    target(id) {
        if (typeof id !== 'string') return null;
        return id === 'player' ? this.W.playerUnit : id === 'flower' ? this.W.bilgewater.flower :
            this.units.get(id) || this.structures.get(id) || Lane.list.find(m => m.id === id);
    }

    command(id, msg) {
        const b = this.units.get(id), now = Game.time;
        if (!b || b.onlineGone || Game.result) return;
        const peer = Online.peers.get(id), at = performance.now();
        if (!peer) return;
        if (at - (peer.inputWindow ?? -Infinity) >= 1000) { peer.inputWindow = at; peer.inputs = 0; }
        if (++peer.inputs > 40) return;
        if (msg.key === 'preferences') {
            if (typeof msg.autoAttack === 'boolean') b.onlineAutoAttack = msg.autoAttack;
            return;
        }
        if (msg.key === 'revive') { Mayhem.arcadeRevive(b, () => Bots.respawn(b)); return; }
        if (['buy', 'sell', 'undo', 'augment', 'reroll', 'anvil'].includes(msg.key)) {
            if (!Mode.canShop(b)) return;
            if (msg.key === 'augment' || msg.key === 'reroll') { this.chooseAugment(b, msg); return; }
            if (msg.key === 'anvil') {
                const offer = this.anvilOffer(b);
                const choice = offer?.version === msg.version && Number.isInteger(msg.index) && offer.cards[msg.index];
                if (!choice) return;
                Anvils.apply(b, choice[1], choice[2]); b.anvils.shift(); b.onlineAnvil = null; b.recalc();
                if (b.dead) b.hp = 0;
                return;
            }
            b.onlinePurchases ||= [];
            if (msg.key === 'undo') {
                const previous = b.onlinePurchases.pop();
                if (previous) { b.gold += previous.delta; b.items = previous.items; b.stacks = previous.stacks; b.recalc(); if (b.dead) b.hp = 0; }
                return;
            }
            if (typeof msg.item !== 'string' || !/^\d{1,7}$/.test(msg.item)) return;
            if (msg.key === 'sell') {
                const slot = msg.slot, item = Data.items[msg.item];
                if (!Number.isInteger(slot) || b.items[slot] !== msg.item || !item?.canSell) return;
                const gain = item.gold.sell ?? Math.round(item.gold.total * .7);
                b.onlinePurchases.push({ ...Shop.snapshot(b), delta: -gain });
                if (--b.stacks[slot] <= 0) { b.items[slot] = null; b.stacks[slot] = 0; }
                b.gold += gain; b.recalc(); if (b.dead) b.hp = 0;
                return;
            }
            if (!Data.items[msg.item]) return;
            const quote = Shop.quote(msg.item, b, true, Boolean(b.anvils.length));
            const previous = Shop.snapshot(b);
            if (quote.reason) {
                const plan = quote.reason === APP.T.not_enough && !Anvils.isShopItem(msg.item) && Shop.componentPlan(msg.item, b, true);
                if (!plan?.purchased.length) { Online.send(id, { type: 'cast-feedback', text: quote.reason }); return; }
                Object.assign(b, plan.draft);
            } else if (Anvils.isShopItem(msg.item)) {
                b.gold -= quote.cost; b.anvils.push(Anvils.rollTier()); b.onlinePurchases = [];
                return;
            } else Shop.applyPurchase(b, msg.item, quote);
            b.onlinePurchases.push({ ...previous, delta: previous.gold - b.gold });
            b.recalc(); if (b.dead) b.hp = 0;
            return;
        }
        if (msg.key === 'rank') {
            const key = msg.skill, rank = b.ranks[key];
            const idx = SKILLS.indexOf(key);
            const maxRank = idx >= 0 ? (b.champ?.spells?.[idx]?.maxrank || (key === 'R' ? 3 : 5)) : 0;
            const limit = Math.min(maxRank, key === 'R' ? [6, 11, 16].filter(level => b.level >= level).length : Math.ceil(b.level / 2));
            if (idx >= 0 && b.points > 0 && rank < limit) {
                b.points--; b.ranks[key]++;
            }
            return;
        }
        if (!b.alive || !b.kit) return;
        if (msg.key === 'emote') {
            if (Number.isInteger(msg.index) && msg.index >= 1 && msg.index <= 5 && !b.onlineAim && !(b.airUntil > now)) {
                b.kit.emote(msg.index);
            }
            return;
        }
        if (msg.key === 'recall') {
            const gate = Mayhem.cannonUpgrade(b)?.recall && this.W.bilgewater.botCannon(b);
            if (gate && !b.kit.locked() && !(b.airUntil > now)) {
                b.kit.cancelBasicAttack();
                b.pos = Nav.fix({ x: gate.x, y: gate.y }, 52);
                b.target = b.dest = b.onlineGate = null;
                b.onlineAim = { gate, until: now + 10 };
            } else Online.send(id, { type: 'cast-feedback', text: 'Không thể biến về trong ARAM.' });
            return;
        }
        if (msg.key === 'trinket') {
            if (b.trinket === '2052' && this.W.feedPoro(b.pos)) b.trinket = null;
            return;
        }
        if (msg.key === 'stop') {
            b.target = b.dest = b.onlineGate = b.onlineAim = null;
            b.attackMove = false; b.attackStopped = true;
            b.kit.cancelBasicAttack(); return;
        }
        if (!Number.isFinite(msg.x) || !Number.isFinite(msg.y) || msg.x < 0 || msg.y < 0 || msg.x > MAP_SIZE || msg.y > MAP_SIZE) return;
        const aim = { x: msg.x, y: msg.y };
        if (msg.key === 'item') {
            if (Number.isInteger(msg.slot) && msg.slot >= 0 && msg.slot < 6 && !b.onlineAim && Inventory.useFor(b, msg.slot, aim)) b.onlinePurchases = [];
            return;
        }
        if (b.onlineAim) {
            if (msg.key === 'fire-cannon' && b.onlineAim.until > now && this.W.bilgewater.fireBot(b, b.onlineAim.gate, aim)) b.onlineAim = null;
            return;
        }
        if (msg.key === 'enter-cannon') {
            const gate = this.W.bilgewater.botCannon(b);
            if (gate && dist(gate, aim) < 100) {
                b.onlineGate = gate; b.target = null; b.attackMove = false;
                b.dest = Nav.fix({ x: gate.x, y: gate.y }, 52);
            }
        } else if (msg.key === 'clone-move') {
            const unit = this.target(msg.target);
            const valid = unit?.alive && unit.team !== b.team && this.W.visibleTo(unit, b.team);
            b.kit?.controlClone?.(aim, valid ? unit : null);
        } else if (msg.key === 'move') {
            b.onlineGate = null;
            const unit = this.target(msg.target);
            const valid = unit?.alive && unit.team !== b.team && this.W.visibleTo(unit, b.team) &&
                (!unit.kind || Lane.targetable(unit));
            b.kit.cancelBasicAttack(valid ? unit : null);
            b.target = valid ? unit : null;
            b.dest = valid ? null : Nav.fix(aim, 52);
            b.attackMove = !valid && msg.attackMove === true;
            b.attackStopped = false;
        } else if (SKILLS.includes(msg.key)) {
            if (b.silencedUntil > now) return;
            const lbRecast = b.kit.id === 'Leblanc' && ((msg.key === 'W' && (b.lbWPadUntil || 0) > now) || (msg.key === 'R' && (b.lbRWPadUntil || 0) > now));
            const leeRecast = b.kit.id === 'LeeSin' && LeeSinRules.recast(b, msg.key);
            if (b.kit.a.cdLeft(msg.key) > 0 && !lbRecast && !leeRecast && !(msg.key === 'Q' && b.kit.dash?.canRefundQ)) {
                Online.send(id, { type: 'cast-feedback', text: 'Kỹ năng đang hồi chiêu.' });
                return;
            }
            b.aimPt = aim;
            b.kit.cast(msg.key);
        } else if (msg.key === 'D') {
            if (Mayhem.castAugmentSpell(b, 0, aim, this.W)) return;
            if (b.kit.a.cdLeft('D') <= 0 && !Mayhem.isHardCC(b)) {
                const length = dist(b, aim) || 1, range = Math.min(length, 400);
                const point = Nav.fix({ x: b.x + (aim.x - b.x) * range / length, y: b.y + (aim.y - b.y) * range / length }, 52);
                HideOnBush.flash(Bots, b, point);
            }
        } else if (msg.key === 'F') {
            if (Mayhem.castAugmentSpell(b, 1, aim, this.W)) return;
            if (Mayhem.isHardCC(b)) return;
            if (b.snowMark?.until > now && b.snowMark.unit.alive && this.W.visibleTo(b.snowMark.unit, b.team)) {
                const unit = b.snowMark.unit, point = Nav.fix({ x: unit.x, y: unit.y }, 52);
                b.snowMark = null;
                b.snowDash = { from: { ...b.pos }, point, target: unit, start: now, duration: Math.max(.15, dist(b, point) / 2500) };
            } else if (b.kit.a.cdLeft('F') <= 0) {
                const length = dist(b, aim) || 1;
                const base = Data.summonerByKey(b.sums[1])?.cooldown?.[0] || 80;
                b.kit.a.startCd('F', base);
                this.W.gameSound('SummonerSnowball', b.pos, b.team);
                this.W.spawnProjectile({ team: b.team, x: b.x, y: b.y, vx: (aim.x - b.x) / length, vy: (aim.y - b.y) / length,
                    speed: 1600, range: 1600, size: 25, color: '#d4f4ff', onHit: unit => {
                        this.W.dealDamage(b, unit, 15 + b.level * 3, 'true');
                        this.W.gameSound('snowballHit', unit, b.team);
                        b.snowMark = { unit, until: Game.time + 3 };
                    } });
            }
        }
    }

    offers(b) {
        if (!b.pendingAugments) return [];
        if (b.onlineOffers) return b.onlineOffers;
        const pool = Augments.available(b);
        const tier = Augments.availableTier(pool, Augments.pickTier(b.augments.length));
        b.onlineDraftSeen = new Set();
        const count = Mayhem.headliner === 'maestro' ? 4 : 3;
        return b.onlineOffers = shuffle(pool.filter(a => a.tier === tier)).slice(0, count).map(a => {
            b.onlineDraftSeen.add(a.id);
            return { id: a.id, rerolled: false };
        });
    }

    anvilOffer(b) {
        const tier = b.anvils[0];
        if (!tier) return null;
        if (!b.onlineAnvil) {
            b.anvilVersion = (b.anvilVersion || 0) + 1;
            b.onlineAnvil = { version: b.anvilVersion, tier, cards: shuffle(Anvils.STATS[tier]).slice(0, 3) };
        }
        return b.onlineAnvil;
    }

    chooseAugment(b, msg) {
        if (!b.pendingAugments) return;
        const offers = this.offers(b), index = offers.findIndex(o => o.id === msg.choice);
        if (index < 0) return;
        const selected = Data.augments.find(a => a.id === offers[index].id);
        if (!selected) return;
        if (msg.key === 'reroll') {
            if (offers[index].rerolled) return;
            const pool = Augments.available(b).filter(a => a.tier === selected.tier && !b.onlineDraftSeen.has(a.id));
            const choice = pick(pool);
            if (choice) { offers[index] = { id: choice.id, rerolled: true }; b.onlineDraftSeen.add(choice.id); }
        } else if (Mayhem.activate(b, Augments.make(selected), { slot: (msg.slot === 0 || msg.slot === 1) ? msg.slot : null })) {
            b.pendingAugments--; b.onlineOffers = null; b.recalc(); if (b.dead) b.hp = 0;
        }
    }

    disconnect(id) {
        const b = this.units.get(id);
        if (b) { b.onlineGone = true; b.dead = true; b.target = b.dest = null; b.respawnAt = Infinity; }
    }

    holdGuest(id) {
        const b = this.units.get(id);
        if (!b) return;
        b.dest = b.target = b.onlineAim = b.onlineGate = null;
        b.attackMove = false;
        b.attackStopped = true;
    }

    playerView(unit, st, s, kit, publicId, withMetrics = false, full = true, isSelf = false) {
        const flight = st.cannonFlight || (st.frostgate?.flight?.phase === 'cannon-flight' ? st.frostgate.flight : null);
        const cannon = flight?.gate || flight?.from;
        const air = short2(Math.max(0, (unit.airUntil || 0) - Game.time));
        const mapShield = this.W.bilgewater.mapShield(st);
        const out = {
            id: publicId,
            x: short(unit.x),
            y: short(unit.y),
            facing: short2(st.facing || 0),
            hp: short(st.hp),
            maxHp: short(s.hp),
            level: st.level,
            mp: short(st.mp),
            mpMax: s.mp,
            shield: short(Game.shieldTotal(st)),
            pose: kit?.curName,
            walking: kit?.moving ? 1 : 0,
            model: kit ? [short(kit.group.position.x), short(kit.group.position.y), short(kit.group.position.z), short2(kit.group.rotation.y)] : null,
        };
        if (air > 0) out.air = air;
        if (st.dead) { out.dead = 1; out.respawnAt = short(st.respawnAt); }
        if (flight) out.flying = 1;
        if (cannon) out.launch = [short2(flight.start), short2(flight.duration), short(cannon.x), short(cannon.y), short(flight.to.x), short(flight.to.y)];
        if (kit?.cur) {
            out.poseTime = short2(kit.cur.time);
            if (kit.cur.timeScale !== 1) out.poseSpeed = short2(kit.cur.timeScale);
            if (kit.cur.clampWhenFinished) out.poseOnce = 1;
        }
        if (kit?.qStacks) out.q = kit.qStacks;
        if (st.sorakaRenewal?.until > Game.time) out.renewal = [short2(st.sorakaRenewal.until), st.sorakaRenewal.haste];
        if (st.champ?.id === 'Leblanc') out.lb = [st.lbLastSpell || '', short2(st.lbWPadUntil || 0), short2(st.lbRWPadUntil || 0), short2(st.lbPassiveCdUntil || 0), short2(st.lbCloneUntil || 0)];
        if (st.champ?.id === 'LeeSin') out.lee = [st.leeFlurry || 0, short2(st.leeFlurryUntil || 0), st.leeOmni || 0,
            short2(st.leeOmniUntil || 0), ...['Q', 'W', 'E'].map(k => short2(st.leeRecasts?.[k] || 0))];
        if (mapShield > 0) out.mapShield = mapShield;
        if ((st.stealthUntil || 0) > Game.time) out.stealth = 1;
        if ((st.stasisUntil || 0) > Game.time) out.stasis = 1;
        if ((st.frostTombUntil || 0) > Game.time) out.iced = 1;
        if (full || isSelf) {
            out.kills = st.kills;
            out.deaths = st.deaths;
            out.assists = st.assists;
            out.cs = st.cs;
            out.champDamage = Math.round(st.champDamage || 0);
            out.totalGold = Math.round(st.totalGold || 0);
        }
        if (full) {
            out.items = st.items;
            out.trinket = st.trinket;
            out.sums = st.sums || st.summoners;
            if (!isSelf) out.stats = targetStats(s);
            out.augs = st.augments.map(a => a.id);
            out.augSpells = st.augmentSpells ? [st.augmentSpells[0]?.cardId || 0, st.augmentSpells[1]?.cardId || 0] : null;
        }
        const visuals = Mayhem.visualState(st);
        if (visuals) out.augVisuals = visuals;
        if (withMetrics) {
            const metrics = Mayhem.exportMetrics(st);
            if (metrics) out.augMetrics = metrics;
        }
        return out;
    }

    publish(final = false) {
        Online.updatePing();
        if (!final && Game.time < this.nextState) return;
        let slowRelay = false;
        let renderRelay = false;
        for (const peer of Online.peers.values()) {
            if (peer.httpRelay || peer.via === 'TURN') { slowRelay = true; break; }
            if (peer.relay) renderRelay = true;
        }
        // WebRTC trực tiếp (LAN/P2P): 30 Hz; Server Render zero-copy: 25 Hz ổn định không nghẽn TCP; LAN-HTTP/TURN: 20 Hz
        this.nextState = Game.time + (slowRelay ? .05 : renderRelay ? .04 : .0333);
        const nowPerf = performance.now();
        if (!this.diag.sentWinStart) this.diag.sentWinStart = nowPerf;
        this.diag.sentWinCount++;
        if (nowPerf - this.diag.sentWinStart >= 1000) {
            this.diag.sentRate = Math.round(this.diag.sentWinCount * 1000 / (nowPerf - this.diag.sentWinStart));
            this.diag.sentWinCount = 0;
            this.diag.sentWinStart = nowPerf;
        }
        const seq = ++this.sequence;
        const effects = (Online.isDedicatedServer ? Bots.list.map(b => b.kit) : [this.W.kit, ...Bots.list.map(b => b.kit)])
            .flatMap(kit => kit?.fx.list || [])
            .filter(e => !e.dead && e.kind && e.m.material.opacity > .002 && (e.kind !== 'mesh' || e.o.mesh));
        const allChamps = Online.isDedicatedServer
            ? Bots.list.map(b => [b.onlineId, b])
            : [['player', Game.st], ...Bots.list.map(b => [b.onlineId, b])];
        const scoreData = allChamps.map(([id, u]) => [
            id,
            u.kills,
            u.deaths,
            u.assists,
            u.cs,
            u.level,
            Math.round(u.totalGold || 0),
            Math.round(u.champDamage || 0),
            (u.items || []).filter(Boolean),
            u.trinket || null,
            u.sums || u.summoners || [],
            u.dead ? 1 : 0,
            u.dead ? short(u.respawnAt || 0) : 0,
            (u.augments || []).map(a => a.id),
            u.augmentSpells ? [u.augmentSpells[0]?.cardId || 0, u.augmentSpells[1]?.cardId || 0] : null
        ]);
        // Tách khóa thay đổi tức thời (K/D/A, CS, cấp, trang bị, chết, lõi) khỏi vàng thụ động để không gửi score 25 lần/giây
        const scoreFastKey = allChamps.map(([id, u]) =>
            `${id}:${u.kills}/${u.deaths}/${u.assists}/${u.cs}/${u.level}/${u.dead ? 1 : 0}/${(u.items || []).join('.')}/${u.trinket || ''}/${(u.augments || []).length}`
        ).join('|');
        const scoreMetrics = (final || seq % 12 === 1) ? Object.fromEntries(
            allChamps
                .map(([id, u]) => [id, Mayhem.exportMetrics(u)])
                .filter(([, m]) => Boolean(m))
        ) : null;
        const porosData = (final || seq % 3 === 1)
            ? this.W.engine.poroAgents.map(({ mesh }) => [short(mesh.position.x), short(mesh.position.z), short2(mesh.rotation.y), short2(mesh.scale.x)])
            : null;
        const structuresData = this.W.structures.map(s => [s.id, short(s.hp), s.alive ? 1 : 0, s.plates, short2(s.atkT), s.bulwark ? 1 : 0, short2(s.respawnAt)]);
        const structKey = JSON.stringify(structuresData);
        const relicsData = RELICS.map(r => short(r.readyAt));
        const relicsKey = relicsData.join(',');
        const realmsData = Mayhem.exportRealms();
        const frame = {
            type: final ? 'final-state' : 'snapshot',
            seq,
            time: short3(Game.time),
            flower: this.W.bilgewater.flower && [short(this.W.bilgewater.flower.hp),
                Boolean(this.W.bilgewater.flower.alive), short(this.W.bilgewater.flower.readyAt), short(this.W.bilgewater.flower.idleAt)],
            towers: [Score.obj.b.tower, Score.obj.r.tower],
            headliner: Mayhem.headliner,
        };
        if (realmsData && realmsData.length) frame.realms = realmsData;

        for (const p of Online.members) {
            if (p.id === Online.id) continue;
            const b = this.units.get(p.id);
            if (!b || b.onlineGone) continue;
            const peer = Online.peers.get(p.id);
            const reliableOrder = Boolean(peer?.relay || peer?.httpRelay);
            const repeatCount = reliableOrder ? 1 : 2;
            let cache = this.peerCache.get(p.id);
            if (!cache) { cache = { minionIds: new Set() }; this.peerCache.set(p.id, cache); }
            const keyframe = final || !peer?.firstStateSent || seq % 15 === 1;
            const fullMinionRefresh = final || !peer?.firstStateSent || seq % 30 === 1;
            if (fullMinionRefresh) cache.minionIds.clear();

            const gate = b.onlineGate;
            if (gate && b.alive && dist(b, gate) <= 480 && !b.kit.locked() && this.W.bilgewater.canUseCannon(b, gate)) {
                b.onlineAim = { gate, until: Game.time + 10 };
                b.onlineGate = b.dest = null;
            }
            if (b.onlineAim && (!b.alive || b.onlineAim.until <= Game.time || b.airUntil > Game.time)) b.onlineAim = null;

            const meView = this.playerView(b, b, b.s, b.kit, b.onlineId, keyframe, keyframe, true);
            const players = [];
            if (!Online.isDedicatedServer && this.W.visibleTo(this.W.playerUnit, p.team)) {
                players.push(this.playerView(this.W.playerUnit, Game.st, Game.s, this.W.kit, 'player', keyframe, keyframe, false));
            }
            for (const unit of Bots.list) if (unit !== b && !unit.onlineGone && this.W.visibleTo(unit, p.team)) {
                players.push(this.playerView(unit, unit, unit.s, unit.kit, unit.onlineId, keyframe, keyframe, false));
            }
            const seenMinions = new Set();
            const minions = [];
            for (const m of Lane.list) {
                if (!this.W.visibleTo(m, p.team)) continue;
                seenMinions.add(m.id);
                if (!cache.minionIds.has(m.id)) {
                    cache.minionIds.add(m.id);
                    minions.push([m.id, m.team, m.type, short(m.x), short(m.y),
                        short(m.hp), m.maxHp, m.armor, m.r, m.alive ? 1 : 0, m.activeClip, short2(m.mesh?.rotation.y ?? 0), short2(m.lastAtk || 0),
                        m.mesh ? short(m.mesh.position.y) : null, short(m.ad), m.mr, short2(m.as), m.lvl, m.gold, m.ms]);
                } else {
                    // Bản rút gọn 9 trường (~60% nhẹ hơn) cho lính đã biết thông số tĩnh
                    minions.push([m.id, short(m.x), short(m.y), short(m.hp), m.alive ? 1 : 0, m.activeClip,
                        short2(m.mesh?.rotation.y ?? 0), short2(m.lastAtk || 0), m.mesh ? short(m.mesh.position.y) : null]);
                }
            }
            for (const mid of cache.minionIds) if (!seenMinions.has(mid)) cache.minionIds.delete(mid);

            const shots = [...Lane.projectiles, ...this.W.projectiles].filter(shot => this.W.visibleTo(shot, p.team)).slice(0, 120).map(shot => {
                if (!this.shotIds.has(shot)) this.shotIds.set(shot, ++this.nextShot);
                const row = [this.shotIds.get(shot), short(shot.x), short(shot.y), short(shot.h ?? 48), shot.size || 15, shot.color || '#fff'];
                if (shot.skin) row.push(shot.skin);
                return row;
            });
            const championEffects = effects.filter(e => this.W.visibleTo(this.W.from3D(e.m.position.x, e.m.position.z), p.team))
                .slice(-45).map(e => this.effectView(e));
            const anvils = Anvils.ground.filter(a => a.team === p.team && this.W.visibleTo(a, p.team));
            const wards = this.W.wards.filter(w => this.W.visibleTo(w, p.team)).map(({ x, y, team, type, end }) => ({ x: short(x), y: short(y), team, type, end: short(end) }));

            const statsObj = compactStats(b.s);
            const statsKey = JSON.stringify(statsObj);
            if (cache.statsKey !== statsKey) { cache.statsKey = statsKey; cache.statsRepeat = repeatCount; }
            const includeStats = keyframe || (cache.statsRepeat || 0) > 0;
            if (cache.statsRepeat > 0) cache.statsRepeat--;

            const buffsArr = b.buffs.filter(buff => buff.icon).map(({ id, icon, title, name, desc, stack, start, end, dur }) =>
                ({ id, icon, title, name, desc, stack, start: short2(start), end: short2(end), dur: short2(dur) }));
            const buffsKey = JSON.stringify(buffsArr);
            if (cache.buffsKey !== buffsKey) { cache.buffsKey = buffsKey; cache.buffsRepeat = repeatCount; }
            const includeBuffs = keyframe || (cache.buffsRepeat || 0) > 0;
            if (cache.buffsRepeat > 0) cache.buffsRepeat--;

            if (cache.scoreFastKey !== scoreFastKey) { cache.scoreFastKey = scoreFastKey; cache.scoreRepeat = repeatCount; }
            const includeScore = keyframe || (cache.scoreRepeat || 0) > 0;
            if (cache.scoreRepeat > 0) cache.scoreRepeat--;

            if (cache.structKey !== structKey) { cache.structKey = structKey; cache.structRepeat = repeatCount; }
            const includeStruct = keyframe || (cache.structRepeat || 0) > 0;
            if (cache.structRepeat > 0) cache.structRepeat--;

            if (cache.relicsKey !== relicsKey) { cache.relicsKey = relicsKey; cache.relicsRepeat = repeatCount; }
            const includeRelics = keyframe || (cache.relicsRepeat || 0) > 0;
            if (cache.relicsRepeat > 0) cache.relicsRepeat--;

            const outFrame = {
                ...frame,
                players,
                minions,
                shots,
                championEffects,
                anvils,
                wards,
                me: {
                    ...meView,
                    shield: short(b.shield),
                    xp: short(b.xp),
                    gold: short(b.gold),
                    totalGold: short(b.totalGold),
                    dmgDealt: Math.round(b.dmgDealt || 0),
                    pendingAugs: b.pendingAugments || 0,
                    points: b.points,
                    ranks: b.ranks,
                    cds: compactStats(b.cds),
                    cdTotals: compactStats(b.cdTotals),
                    shopLeft: b.shopLeft,
                    canShop: Mode.canShop(b) ? 1 : 0,
                    slots: b.items,
                    stacks: b.stacks,
                    trinket: b.trinket,
                    wardsPlaced: b.wardsPlaced,
                    arcadeSpent: b.arcadeSpent,
                    shieldLayers: b.bilgewaterShields,
                    augmentShields: b.augmentShields,
                    cannonShield: b.cannonShield,
                    flowShield: b.flowShield,
                    barrierShield: b.barrierShield,
                    steadfast: b.steadfastEmpowered,
                    nextSlime: b.nextSlime,
                    anvil: this.anvilOffer(b),
                    anvils: b.anvils,
                    log: b.dead ? b.dmgLog : undefined,
                    respawnTotal: b.respawnTotal,
                    draft: this.offers(b),
                    canUndo: b.onlinePurchases?.length ? 1 : 0,
                    cannon: b.onlineAim ? [b.onlineAim.gate.x, b.onlineAim.gate.y, short2(b.onlineAim.until),
                        this.W.bilgewater.range(b.onlineAim.gate, Mayhem.cannonUpgrade(b))] : null
                }
            };
            if (includeStats) outFrame.me.stats = statsObj;
            if (includeBuffs) outFrame.me.buffs = buffsArr;
            if (includeScore) outFrame.score = scoreData;
            if (scoreMetrics) outFrame.scoreMetrics = scoreMetrics;
            if (includeStruct) outFrame.structures = structuresData;
            if (includeRelics) outFrame.relics = relicsData;
            if (porosData) outFrame.poros = porosData;
            const sentOk = Online.send(p.id, outFrame, final ? 'reliable' : 'state');
            if (sentOk === false) {
                // Nếu gói state bị bỏ qua do bộ đệm bận, gửi lại thông số lính & khóa diff ở khung tiếp theo
                cache.minionIds.clear();
                if (includeScore) cache.scoreRepeat = Math.max(1, cache.scoreRepeat || 0);
                if (includeStruct) cache.structRepeat = Math.max(1, cache.structRepeat || 0);
                if (includeStats) cache.statsRepeat = Math.max(1, cache.statsRepeat || 0);
            }
        }
    }

    predictMove(point, target = null, attackMove = false) {
        if (!Online.guest || !point || Game.st.dead || Game.st.onlineFlying) { this.pred = null; return; }
        if (target || attackMove) { this.pred = null; return; }
        const dest = Mode.clampToLane({ x: point.x, y: point.y });
        this.pred = { dest, at: performance.now() };
    }

    cancelPredict() {
        this.pred = null;
    }

    accept(frame) {
        if (frame.seq <= this.sequence || !frame.me) return;
        const prev = this.frame;
        if (!frame.poros) frame.poros = prev?.poros || [];
        if (!frame.score) frame.score = prev?.score || [];
        if (!frame.scoreMetrics && prev?.scoreMetrics) frame.scoreMetrics = prev.scoreMetrics;
        if (!frame.structures) frame.structures = prev?.structures || [];
        if (!frame.relics) frame.relics = prev?.relics || [];
        if (!frame.me.buffs) frame.me.buffs = prev?.me?.buffs || [];
        if (!frame.me.stats || !Number.isFinite(frame.me.stats.hp)) frame.me.stats = prev?.me?.stats || Game.s;
        if (!frame.me.augMetrics && prev?.me?.augMetrics) frame.me.augMetrics = prev.me.augMetrics;
        if (!frame.me.augs) frame.me.augs = prev?.me?.augs || [];
        if (frame.me.augSpells === undefined && prev?.me?.augSpells !== undefined) frame.me.augSpells = prev.me.augSpells;

        const nowMs = performance.now();
        const nowSec = nowMs / 1000;
        if (this.lastRecvAt > 0 && prev) {
            const wallGapMs = Math.max(1, Math.round((nowSec - this.lastRecvAt) * 1000));
            const wallDelta = Math.max(0.005, Math.min(0.25, nowSec - this.lastRecvAt));
            const srvDelta = Math.max(0.005, Math.min(0.25, frame.time - prev.time));
            this.snapInterval = this.snapInterval * 0.88 + srvDelta * 0.12;
            const j = Math.abs(wallDelta - srvDelta);
            this.jitter = this.jitter * 0.88 + j * 0.12;
            if (wallGapMs > this.diag.winMaxGap) this.diag.winMaxGap = wallGapMs;
        }
        this.lastRecvAt = nowSec;
        if (!this.diag.winStart) this.diag.winStart = nowMs;
        this.diag.count++;
        this.diag.winCount++;
        if (nowMs - this.diag.winStart >= 1000) {
            this.diag.rate = Math.round(this.diag.winCount * 1000 / (nowMs - this.diag.winStart));
            this.diag.maxGapMs = this.diag.winMaxGap;
            this.diag.winCount = 0;
            this.diag.winMaxGap = 0;
            this.diag.winStart = nowMs;
        }

        // Bộ lọc đồng hồ bất đối xứng (theo độ trễ thấp nhất): gói TCP đến trễ đột xuất không kéo đồng hồ lùi lại
        const sampleOffset = frame.time - nowSec;
        if (this.clockOffset === null) this.clockOffset = sampleOffset;
        else {
            const diff = sampleOffset - this.clockOffset;
            if (Math.abs(diff) > 0.35) this.clockOffset = sampleOffset;
            else this.clockOffset += diff > 0 ? diff * 0.22 : diff * 0.025;
        }

        this.sequence = frame.seq;
        this.frame = frame;
        this.buffer.push({ frame, recvAt: nowSec });
        if (this.buffer.length > 16) this.buffer.shift();
    }

    sampleTimeline(dt) {
        const f = this.frame;
        const nowSec = performance.now() / 1000;
        // Giữ tối thiểu ~1.45 khoảng snapshot để renderTime luôn nằm mượt giữa 2 khung hình thật [prev, next]
        const interpDelay = Math.max(0.052, Math.min(0.135, this.snapInterval * 1.45 + this.jitter * 1.25));
        const estServerNow = this.clockOffset !== null ? nowSec + this.clockOffset : f.time;
        const targetRender = Math.min(f.time, estServerNow - interpDelay);
        if (!this.applied || Math.abs(targetRender - this.renderTime) > 0.32) {
            this.renderTime = targetRender;
        } else {
            const drift = targetRender - this.renderTime;
            // Điều chỉnh tốc độ đồng hồ cực êm (±4% khi lệch nhẹ) để tránh tăng/giảm tốc giật cục
            const maxSlew = Math.abs(drift) > 0.12 ? 0.12 : 0.04;
            const rate = Math.max(1 - maxSlew, Math.min(1 + maxSlew, 1 + drift * 1.8));
            this.renderTime += dt * rate;
            if (this.renderTime > f.time + 0.032) this.renderTime = f.time + 0.032;
        }
        Game.time = this.renderTime;
        this.diag.interpMs = Math.round(interpDelay * 1000);
        this.diag.jitterMs = Math.round(this.jitter * 1000);
        this.diag.buf = this.buffer.length;

        const buf = this.buffer;
        if (buf.length < 2) return { prev: f, next: f, alpha: 1 };
        let i = buf.length - 1;
        while (i > 0 && buf[i].frame.time > this.renderTime) i--;
        if (i < buf.length - 1) {
            const prev = buf[i].frame, next = buf[i + 1].frame;
            const span = Math.max(0.001, next.time - prev.time);
            return { prev, next, alpha: Math.max(0, Math.min(1, (this.renderTime - prev.time) / span)) };
        }
        // Ngoại suy cực nhẹ tối đa 30ms khi gói đến trễ để không giật bật ngược
        const prev = buf[buf.length - 2].frame, next = buf[buf.length - 1].frame;
        const span = Math.max(0.015, next.time - prev.time);
        const extra = Math.max(0, Math.min(0.030, this.renderTime - next.time));
        return { prev, next, alpha: Math.min(1.22, 1 + extra / span) };
    }

    ensurePrevMaps(prev) {
        if (this._prevPairSeq === prev.seq) return;
        this._prevPairSeq = prev.seq;
        this._prevPlayers.clear();
        for (const row of prev.players) this._prevPlayers.set(row.id, row);
        this._prevMinions.clear();
        for (const row of prev.minions) this._prevMinions.set(row[0], row);
        this._prevShots.clear();
        for (const row of prev.shots) this._prevShots.set(row[0], row);
        this._prevFx.clear();
        if (prev.championEffects) for (const row of prev.championEffects) this._prevFx.set(row[0], row);
    }

    syncPose(kit, animRow, dt, newFrame) {
        if (!kit) return;
        const qStacks = animRow.q || 0;
        if (kit.qStacks !== qStacks && kit.setQIcon) { kit.qStacks = qStacks; kit.setQIcon(false); }
        if (animRow.dead) kit.startDeath();
        else if (kit.dying) kit.restoreIdle();
        const run = kit.id === 'Soraka' || kit.id === 'LeeSin' ? 'run' : kit.id === 'Leblanc' ? 'run1' : 'Run1';
        const idle = kit.id === 'LeeSin' ? 'idle' : (kit.id === 'Soraka' || kit.id === 'Leblanc') ? 'idle1' : 'Idle1';
        const pose = animRow.pose || (animRow.walking ? run : idle);
        const poseTime = Number.isFinite(animRow.poseTime) ? animRow.poseTime : null;
        const once = Boolean(animRow.poseOnce);
        const speed = Number.isFinite(animRow.poseSpeed) ? animRow.poseSpeed : 1;
        const changed = !animRow.dead && kit.curName !== pose;
        const restarted = !animRow.dead && !changed && once && poseTime !== null &&
            kit._netPoseName === pose && Number.isFinite(kit._netPoseTime) && (poseTime + 0.10 < kit._netPoseTime);
        if (changed || restarted) kit.play(pose, { once, restart: restarted, speed });
        if (kit.cur && (!animRow.dead || animRow.pose === kit.curName) && poseTime !== null) {
            if (changed || restarted) kit.cur.time = poseTime;
            else if (newFrame && !isLoopPose(pose) && Math.abs(kit.cur.time - poseTime) > 0.22) kit.cur.time = poseTime;
        }
        if (kit.cur && (!animRow.dead || animRow.pose === kit.curName)) kit.cur.timeScale = speed;
        kit._netPoseName = pose;
        if (poseTime !== null) kit._netPoseTime = poseTime;
        if (animRow.dead || (!animRow.stasis && !animRow.iced)) kit.advancePose(dt, Boolean(animRow.walking));
    }

    renderSelf(unit, prevRow, nextRow, latestRow, alpha, dt, newFrame) {
        const row = latestRow || nextRow;
        const st = Game.st, kit = this.W.kit;
        st.hp = row.hp; st.mp = row.mp; st.shield = row.shield; st.level = row.level;
        st.dead = Boolean(row.dead); st.respawnAt = row.respawnAt || 0;
        if (row.kills !== undefined) st.kills = row.kills;
        if (row.deaths !== undefined) st.deaths = row.deaths;
        if (row.assists !== undefined) st.assists = row.assists;
        if (row.cs !== undefined) st.cs = row.cs;
        if (row.champDamage !== undefined) st.champDamage = row.champDamage;
        if (row.totalGold !== undefined) st.totalGold = row.totalGold;
        st.onlineFlying = Boolean(row.flying);
        st.sorakaRenewal = row.renewal ? { until: row.renewal[0], haste: row.renewal[1] } : null;
        if (row.lb) {
            st.lbLastSpell = row.lb[0] || null;
            st.lbWPadUntil = row.lb[1] || 0;
            st.lbRWPadUntil = row.lb[2] || 0;
            st.lbPassiveCdUntil = row.lb[3] || 0;
            st.lbCloneUntil = row.lb[4] || 0;
        }
        if (row.lee) {
            const [flurry, flurryUntil, omni, omniUntil, Q, W, E] = row.lee;
            st.leeFlurry = flurry;
            st.leeFlurryUntil = flurryUntil;
            st.leeOmni = omni;
            st.leeOmniUntil = omniUntil;
            st.leeRecasts = { Q, W, E };
            if (!row.dead && omniUntil > Game.time) this.leeSinFx.show('w2', unit, 0, omniUntil - Game.time);
        }
        st.stealthUntil = row.stealth ? Game.time + 0.5 : 0;
        st.stasisUntil = row.stasis ? Game.time + 0.5 : 0;
        st.frostTombUntil = row.iced ? Game.time + 0.5 : 0;
        if (row.augSpells !== undefined) {
            if (row.augSpells) {
                const map = {};
                for (const sIdx of [0, 1]) {
                    const cid = row.augSpells[sIdx];
                    if (!cid) continue;
                    const c = st.augments.find(a => a.id === cid);
                    if (c) map[sIdx] = { cardId: c.id, key: c.key };
                }
                st.augmentSpells = map;
            } else st.augmentSpells = null;
        }

        // Chỉ giữ this.pred làm đường dẫn đích trực quan (destLine/minimap) như LMHT thật,
        // tuyệt đối không kéo lùi vị trí nhân vật (triệt tiêu hoàn toàn giật lùi / rubberbanding ở ping 80-200ms).
        const animRow = nextRow || row;
        const nowMs = performance.now();
        const serverLocked = Boolean(animRow.dead || animRow.flying || (animRow.air || 0) > 0 || animRow.stasis || animRow.iced || !isLoopPose(animRow.pose));
        if (serverLocked) this.pred = null;
        else if (this.pred) {
            const dDest = Math.hypot(this.pred.dest.x - st.pos.x, this.pred.dest.y - st.pos.y);
            if (dDest <= 24 || (!animRow.walking && nowMs - this.pred.at > Math.max(220, (Online.ping || 60) * 1.8 + 140))) {
                this.pred = null;
            }
        }

        const canLerp = prevRow && nextRow && Math.hypot(nextRow.x - prevRow.x, nextRow.y - prevRow.y) < 320;
        const aPos = canLerp ? Math.min(1.22, alpha) : 1;
        const aClamped = Math.max(0, Math.min(1, alpha));
        if (canLerp) {
            const tx = prevRow.x + (nextRow.x - prevRow.x) * aPos;
            const ty = prevRow.y + (nextRow.y - prevRow.y) * aPos;
            st.pos.x = tx;
            st.pos.y = ty;
            st.facing = lerpAngle(prevRow.facing, nextRow.facing, aClamped);
        } else {
            const d = Math.hypot(animRow.x - st.pos.x, animRow.y - st.pos.y);
            const weight = d > 375 ? 1 : 1 - Math.exp(-dt * 24);
            st.pos.x += (animRow.x - st.pos.x) * weight;
            st.pos.y += (animRow.y - st.pos.y) * weight;
            st.facing = lerpAngle(st.facing || 0, animRow.facing, Math.min(1, dt * 24));
        }

        if (!kit) return;
        this.syncPose(kit, animRow, dt, newFrame);

        const p = kit.group.position;
        const liftY = (rawX, rawY, rawZ, flying) => {
            if (!Online.serverAuth || flying) return rawY;
            const gY = this.W.engine.terrainHeight.actorGround(rawX, rawZ);
            return gY + Math.max(0, rawY - GROUND_Y);
        };
        if (canLerp && prevRow.model && nextRow.model) {
            const pm = prevRow.model, nm = nextRow.model;
            const mx = pm[0] + (nm[0] - pm[0]) * aPos;
            const mz = pm[2] + (nm[2] - pm[2]) * aPos;
            const my = liftY(mx, pm[1] + (nm[1] - pm[1]) * aPos, mz, Boolean(animRow.flying));
            p.set(mx, my, mz);
            kit.group.rotation.y = lerpAngle(pm[3], nm[3], aClamped);
        } else if (animRow.model) {
            const [x, y, z, yaw] = animRow.model;
            const my = liftY(x, y, z, Boolean(animRow.flying));
            const d3 = Math.hypot(x - p.x, z - p.z);
            const w = d3 > 375 ? 1 : 1 - Math.exp(-dt * 24);
            p.set(p.x + (x - p.x) * w, p.y + (my - p.y) * w, p.z + (z - p.z) * w);
            kit.group.rotation.y = lerpAngle(kit.group.rotation.y, yaw, Math.min(1, dt * 24));
        }
    }

    renderRemotePlayer(unit, prevRow, row, alpha, dt, newFrame) {
        if (row.lee) {
            [unit.leeFlurry, unit.leeFlurryUntil] = row.lee;
            if (!row.dead && row.lee[3] > Game.time) this.leeSinFx.show('w2', unit, 0, row.lee[3] - Game.time);
        }
        const st = unit, kit = unit.kit;
        const canLerp = prevRow && Math.hypot(row.x - prevRow.x, row.y - prevRow.y) < 320;
        const aPos = canLerp ? Math.min(1.35, alpha) : 1;
        const aClamped = Math.max(0, Math.min(1, alpha));
        const tx = canLerp ? prevRow.x + (row.x - prevRow.x) * aPos : row.x;
        const ty = canLerp ? prevRow.y + (row.y - prevRow.y) * aPos : row.y;
        const jump = Math.hypot(tx - st.pos.x, ty - st.pos.y) > 375;
        if (jump || canLerp) {
            st.pos.x = tx; st.pos.y = ty;
        } else {
            const w = 1 - Math.exp(-dt * 20);
            st.pos.x += (tx - st.pos.x) * w; st.pos.y += (ty - st.pos.y) * w;
        }
        st.hp = row.hp; st.mp = row.mp; st.shield = row.shield;
        st.dead = Boolean(row.dead);
        if (row.dead) st.respawnAt = row.respawnAt || 0;
        if (!st.onlineScoreSynced) {
            st.level = row.level;
            if (row.kills !== undefined) {
                st.kills = row.kills; st.deaths = row.deaths; st.assists = row.assists; st.cs = row.cs;
                st.champDamage = row.champDamage; st.totalGold = row.totalGold;
            }
            if (row.items) st.items = row.items.filter(Boolean);
            if (row.trinket !== undefined) st.trinket = row.trinket;
            if (row.sums) st.sums = row.sums;
            if (row.augs) {
                const augKey = row.augs.join(',');
                if (st.onlineAugmentsKey !== augKey) {
                    st.onlineAugmentsKey = augKey;
                    st.augments = row.augs.map(id => Data.augments.find(a => a.id === id)).filter(Boolean).map(a => Augments.make(a));
                }
            }
            if (row.augSpells !== undefined) {
                if (row.augSpells) {
                    const map = {};
                    for (const sIdx of [0, 1]) {
                        const cid = row.augSpells[sIdx];
                        if (!cid) continue;
                        const c = st.augments.find(a => a.id === cid);
                        if (c) map[sIdx] = { cardId: c.id, key: c.key };
                    }
                    st.augmentSpells = map;
                } else st.augmentSpells = null;
            }
        }
        st.onlineMapShield = row.mapShield || 0;
        if (row.augMetrics) st.remoteAugMetrics = row.augMetrics;
        st.remoteAugVisuals = row.augVisuals || null;
        st.facing = canLerp ? lerpAngle(prevRow.facing, row.facing, aClamped) : lerpAngle(st.facing || 0, row.facing, Math.min(1, dt * 20));
        st.onlineFlying = Boolean(row.flying);
        st.stealthUntil = row.stealth ? Game.time + 0.5 : 0;
        st.stasisUntil = row.stasis ? Game.time + 0.5 : 0;
        st.frostTombUntil = row.iced ? Game.time + 0.5 : 0;
        if (row.stats) Object.assign(unit.s, row.stats, { hp: row.maxHp, mp: row.mpMax });
        else { unit.s.hp = row.maxHp; unit.s.mp = row.mpMax; }
        if (!kit) return;
        this.syncPose(kit, row, dt, newFrame);
        if (row.model) {
            const [x, y, z, yaw] = row.model;
            const pm = canLerp && prevRow.model ? prevRow.model : null;
            const p = kit.group.position;
            const adjY = (rx, ry, rz) => {
                if (!Online.serverAuth || row.flying) return ry;
                return this.W.engine.terrainHeight.actorGround(rx, rz) + Math.max(0, ry - GROUND_Y);
            };
            if (pm) {
                const mx = pm[0] + (x - pm[0]) * aPos;
                const mz = pm[2] + (z - pm[2]) * aPos;
                p.set(mx, adjY(mx, pm[1] + (y - pm[1]) * aPos, mz), mz);
                kit.group.rotation.y = lerpAngle(pm[3], yaw, aClamped);
            } else {
                const my = adjY(x, y, z);
                const w = jump ? 1 : 1 - Math.exp(-dt * 22);
                p.set(p.x + (x - p.x) * w, p.y + (my - p.y) * w, p.z + (z - p.z) * w);
                kit.group.rotation.y = lerpAngle(kit.group.rotation.y, yaw, Math.min(1, dt * 22));
            }
        }
    }

    update(dt) {
        const f = this.frame;
        if (!f) return;
        const { prev, next, alpha } = this.sampleTimeline(dt);
        this.ensurePrevMaps(prev);
        const st = Game.st, me = f.me;
        const lastLevel = this.applied ? st.level : me.level;
        const newFrame = this.applied !== f.seq;
        const scoreBefore = newFrame ? Score.combatKey() : null;
        if (!this.applied) {
            st.pos = { x: me.x, y: me.y };
            if (this.W.kit && me.model) {
                this.W.kit.group.position.set(me.model[0], me.model[1], me.model[2]);
                this.W.kit.group.rotation.y = me.model[3];
            }
            this.W.centerCamera();
        }
        if (newFrame) {
            const wasDead = st.dead;
            this.applied = f.seq;
            st.xp = me.xp; st.gold = me.gold; st.totalGold = me.totalGold;
            st.points = me.points; st.ranks = me.ranks; st.shopLeft = me.shopLeft; st.onlineCanUndo = Boolean(me.canUndo);
            st.onlineCanShop = Boolean(me.canShop);
            st.dead = Boolean(me.dead); st.respawnAt = me.respawnAt || 0; st.respawnTotal = me.respawnTotal; st.trinket = me.trinket;
            st.arcadeSpent = me.arcadeSpent || 0; st.wardsPlaced = me.wardsPlaced || 0; st.dmgDealt = me.dmgDealt || 0; st.buffs = me.buffs;
            st.steadfastEmpowered = me.steadfast; st.nextSlime = me.nextSlime;
            st.bilgewaterShields = me.shieldLayers || []; st.augmentShields = me.augmentShields || [];
            st.cannonShield = me.cannonShield; st.flowShield = me.flowShield; st.barrierShield = me.barrierShield;
            if (me.stats && Number.isFinite(me.stats.hp)) Game.s = { ...Game.s, ...me.stats };
            else if (me.stats) Object.assign(Game.s, me.stats);
            if (!Number.isFinite(Game.s.hp) && Number.isFinite(me.maxHp)) Game.s.hp = me.maxHp;
            if (!Number.isFinite(Game.s.mp) && Number.isFinite(me.mpMax)) Game.s.mp = me.mpMax;
            if (me.augMetrics) st.remoteAugMetrics = me.augMetrics;
            st.remoteAugVisuals = me.augVisuals || null;
            Mayhem.headliner = f.headliner;
            this.remoteRealms = (f.realms || []).map(([id, cx, cy, r, start, end, color, edgeColor, augmentKey, aId, bId]) =>
                ({ id, cx, cy, r, start, end, color, edgeColor, augmentKey, aId, bId }));
            this.syncDraft(me);
            if (me.dead && !wasDead) { this.pred = null; HUD.deathRecap(me.log || []); }
            if (wasDead && !me.dead) { this.pred = null; st.pos = { x: me.x, y: me.y }; this.W.centerCamera(); }
            const bridge = this.W.bilgewater;
            if (me.cannon) {
                const gate = bridge.entries.find(g => g.x === me.cannon[0] && g.y === me.cannon[1]);
                if (gate) {
                    gate.replicaRange = me.cannon[3];
                    if (!bridge.aiming) bridge.enter(gate);
                    st.frostgate.flight.until = me.cannon[2];
                }
            } else if (!me.cannon && bridge.aiming) bridge.stop(true);
            for (const key in st.cds) if (!(key in me.cds)) delete st.cds[key];
            for (const key in me.cds) {
                const entry = st.cds[key];
                if (entry) { entry.end = me.cds[key]; entry.total = me.cdTotals[key]; }
                else st.cds[key] = { end: me.cds[key], total: me.cdTotals[key] };
            }
            const inventory = `${me.slots.join(',')}/${me.stacks.join(',')}/${me.trinket || ''}`;
            if (this.inventory !== inventory) {
                st.items = me.slots;
                st.stacks = me.stacks;
                HUD.dirty = true; this.inventory = inventory;
            }
            const swap = Online.team === 'chaos';
            Score.obj.b.tower = f.towers[swap ? 1 : 0]; Score.obj.r.tower = f.towers[swap ? 0 : 1];
            for (const row of f.score) {
                const [id, kills, deaths, assists, cs, level, totalGold, champDamage, items, trinket, sums, dead, respawnAt, augs, augSpells] = row;
                const unit = this.units.get(id);
                if (!unit) continue;
                unit.onlineScoreSynced = true;
                unit.kills = kills; unit.deaths = deaths; unit.assists = assists; unit.cs = cs;
                unit.level = level; unit.totalGold = totalGold; unit.champDamage = champDamage;
                unit.items = Array.isArray(items) ? items : [];
                if (row.length > 9) {
                    unit.trinket = trinket || null;
                    if (Array.isArray(sums) && sums.length) unit.sums = sums;
                    unit.dead = Boolean(dead);
                    unit.respawnAt = respawnAt || 0;
                    if (Array.isArray(augs)) {
                        const augKey = augs.join(',');
                        if (unit.onlineAugmentsKey !== augKey) {
                            unit.onlineAugmentsKey = augKey;
                            unit.augments = augs.map(aid => Data.augments.find(a => a.id === aid)).filter(Boolean).map(a => Augments.make(a));
                        }
                    }
                    if (augSpells) {
                        const map = {};
                        for (const sIdx of [0, 1]) {
                            const cid = augSpells[sIdx];
                            if (!cid) continue;
                            const c = (unit.augments || []).find(a => a.id === cid);
                            if (c) map[sIdx] = { cardId: c.id, key: c.key };
                        }
                        unit.augmentSpells = map;
                    } else unit.augmentSpells = null;
                }
                if (f.scoreMetrics?.[id]) unit.remoteAugMetrics = f.scoreMetrics[id];
            }
            for (const [id, hp, aliveRaw, plates, atkT, bulwark, respawnAt] of f.structures) {
                const s = this.structures.get(id);
                if (!s) continue;
                const alive = Boolean(aliveRaw);
                const before = s.alive;
                const shot = s.kind === 'turret' && atkT > (s.atkT || 0) && f.time - atkT < .25;
                s.hp = hp; s.alive = alive; s.plates = plates; s.atkT = atkT; s.bulwark = Boolean(bulwark); s.respawnAt = respawnAt;
                if (alive && shot) this.W.playStructureAttack(s);
                if (before && !alive) this.W.structureDestroyed(s);
                else if (!before && alive) this.W.structureRestore(s);
                else if (alive) this.W.structureStage(s);
            }
            for (let i = 0; i < f.relics.length; i++) if (RELICS[i]) RELICS[i].readyAt = f.relics[i];
            this.syncMapObjects(f, swap);
            this.W.bilgewater.applyFlowerSnapshot(f.flower);
        }
        this.renderSelf(this.W.playerUnit, prev.me, next.me, me, alpha, dt, newFrame);
        if (st.level > lastLevel) {
            HUD.levelUp();
            this.W.float(st.pos, st.level, 'level');
            Sfx.play('level');
        }
        if (!Mode.canShop() && st.shopOpen) {
            if (Shop.isOpen()) Shop.close();
            if (Augments.isOpen()) Augments.close();
        }
        st.shopOpen = Mode.canShop();
        this.syncAnvil(me);
        const visible = this._visibleMap;
        visible.clear();
        for (const row of next.players) visible.set(row.id, row);
        for (const b of this.units.values()) {
            const row = visible.get(b.onlineId);
            b.networkHidden = !row;
            if (row) this.renderRemotePlayer(b, this._prevPlayers.get(row.id), row, alpha, dt, newFrame);
        }
        if (newFrame && scoreBefore !== Score.combatKey()) Score.refreshCombat();
        this.updateMinions(next.minions, alpha, dt);
        this.updateShots(next.shots, alpha, dt);
        this.updateChampionEffects(next.championEffects, alpha, dt);
        this.sorakaFx.update();
        this.leblancFx.update();
        this.leeSinFx.update();
        this.updateFlights(me, next.players);
        const poros = next.poros, prevPoros = prev.poros;
        if (poros && poros.length) {
            const aClamped = Math.max(0, Math.min(1, alpha));
            const agents = this.W.engine.poroAgents;
            for (let i = 0; i < poros.length; i++) {
                const agent = agents[i];
                const mesh = agent?.mesh;
                if (!mesh) continue;
                const [x, z, yaw, rawScale] = poros[i];
                const baseScale = Number.isFinite(mesh.userData?.scale) ? mesh.userData.scale : 0.28;
                const scale = Number.isFinite(rawScale) && rawScale > 0.05 && rawScale < 1.8 ? rawScale : baseScale;
                const ox = mesh.position.x, oz = mesh.position.z;
                const pp = prevPoros && prevPoros[i];
                if (pp && Math.hypot(x - pp[0], z - pp[1]) < 350) {
                    mesh.position.x = pp[0] + (x - pp[0]) * aClamped;
                    mesh.position.z = pp[1] + (z - pp[1]) * aClamped;
                    mesh.rotation.y = lerpAngle(pp[2], yaw, aClamped);
                    const pScale = Number.isFinite(pp[3]) && pp[3] > 0.05 && pp[3] < 1.8 ? pp[3] : scale;
                    mesh.scale.setScalar(pScale + (scale - pScale) * aClamped);
                } else {
                    const k = Math.min(1, dt * 14);
                    mesh.position.x += (x - mesh.position.x) * k;
                    mesh.position.z += (z - mesh.position.z) * k;
                    mesh.rotation.y = lerpAngle(mesh.rotation.y, yaw, k);
                    mesh.scale.setScalar(scale);
                }
                if (Online.serverAuth) {
                    const py = this.W.engine.terrainHeight.actorGround(mesh.position.x, mesh.position.z);
                    if (Number.isFinite(py)) mesh.position.y = py;
                }
                const moved = Math.hypot(mesh.position.x - ox, mesh.position.z - oz);
                this.W.engine.playEntityClip?.(agent, moved > 0.35 ? 'run' : 'idle');
            }
        }
        Online.updatePing();
    }

    updateMinions(rows, alpha, dt) {
        const kept = this._keptSet;
        kept.clear();
        const aClamped = Math.max(0, Math.min(1, alpha));
        const aPos = Math.min(1.35, alpha);
        const swap = Online.team === 'chaos';
        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            const compact = row.length === 9;
            const id = row[0];
            let m = this.minions.get(id);
            let x, y, hp, alive, clip, facing, attack, height;
            if (compact) {
                if (!m) continue;
                [, x, y, hp, alive, clip, facing, attack, height] = row;
                alive = Boolean(alive);
            } else {
                let side, type, maxHp, armor, r, ad, mr, as, lvl, gold, ms;
                [, side, type, x, y, hp, maxHp, armor, r, alive, clip, facing, attack, height, ad, mr, as, lvl, gold, ms] = row;
                alive = Boolean(alive);
                const team = swap ? opposite(side) : side;
                if (!m) {
                    const def = Lane.catalog?.[team]?.[type];
                    if (!def || !alive) continue;
                    m = { id, team, type, x, y, alive, isMinion: true, r, maxHp, name: Lane.minionName(type), replica: true };
                    this.minions.set(id, m); Lane.list.push(m); Lane.attachVisual(m, def);
                }
                m.maxHp = maxHp; m.armor = armor; m.ad = ad;
                m.mr = mr; m.as = as; m.lvl = lvl; m.gold = gold; m.ms = ms;
            }
            kept.add(m);
            m.hp = hp; m.alive = alive;
            const pr = this._prevMinions.get(id);
            const prCompact = pr && pr.length === 9;
            const px = pr ? (prCompact ? pr[1] : pr[3]) : 0;
            const py = pr ? (prCompact ? pr[2] : pr[4]) : 0;
            const pf = pr ? (prCompact ? pr[6] : pr[11]) : 0;
            const ph = pr ? (prCompact ? pr[8] : pr[13]) : null;
            let iy = height;
            if (pr && Math.hypot(x - px, y - py) < 260) {
                m.x = px + (x - px) * aPos;
                m.y = py + (y - py) * aPos;
                if (height !== null && ph !== null) iy = ph + (height - ph) * aClamped;
            } else {
                const w = Math.min(dt * 20, 1);
                m.x += (x - m.x) * w; m.y += (y - m.y) * w;
            }
            if (m.mesh) {
                const mz = MAP_SIZE - m.y;
                const my = Online.serverAuth
                    ? this.W.engine.terrainHeight.actorGround(m.x, mz) + (iy !== null ? Math.max(0, iy - GROUND_Y) : 0)
                    : (iy !== null ? iy : GROUND_Y);
                m.mesh.position.set(m.x, my, mz);
                m.mesh.rotation.y = pr ? lerpAngle(pf, facing, aClamped) : lerpAngle(m.mesh.rotation.y, facing, Math.min(1, dt * 18));
                const nextClip = clip || 'idle';
                if (m.activeClip !== nextClip || (nextClip === 'attack' && m.replicaAttack !== attack)) Lane.play(m, nextClip);
                m.replicaAttack = attack;
                m.mixer?.update(dt);
            }
        }
        let write = 0;
        for (let i = 0; i < Lane.list.length; i++) {
            const m = Lane.list[i];
            if (kept.has(m)) {
                Lane.list[write++] = m;
            } else {
                m.alive = false; m.dying = 0; Lane.release(m); this.minions.delete(m.id);
            }
        }
        Lane.list.length = write;
    }

    syncDraft(me) {
        const ownedKey = me.augs.join(',');
        if (ownedKey !== this.ownedKey) {
            Game.st.augments = me.augs.map(id => Data.augments.find(a => a.id === id)).filter(Boolean).map(a => Augments.make(a));
            this.ownedKey = ownedKey;
            Augments.renderOwned();
        }
        let draftKey = '';
        for (let i = 0; i < me.draft.length; i++) draftKey += `${me.draft[i].id}:${me.draft[i].rerolled ? 1 : 0},`;
        if (draftKey === this.draftKey) return;
        const initial = this.draftKey === undefined;
        this.draftKey = draftKey;
        const choices = me.draft.flatMap(offer => {
            const data = Data.augments.find(a => a.id === offer.id);
            return data ? [{ ...Augments.make(data), rerolled: offer.rerolled }] : [];
        });
        Game.st.augPending = Number.isFinite(me.pendingAugs) ? me.pendingAugs : (choices.length ? 1 : 0);
        Augments.choices = choices;
        Augments.roundOffered = new Set(choices.map(c => c.id));
        if (choices.length) { Augments.tier = choices[0].r; Augments.render(); if (initial) Augments.tryOpen(); }
        else Augments.close();
        Augments.updatePending();
    }

    syncAnvil(me) {
        const ready = Mode.canShop() && !Augments.isOpen() && Boolean(me.anvil);
        const key = `${me.anvil?.version || 0}:${ready}:${me.anvils.length}`;
        if (this.anvilKey === key) return;
        this.anvilKey = key;
        Game.st.anvils = ready ? [] : me.anvils;
        Anvils.queue = ready ? me.anvils : [];
        Anvils.offer = ready ? me.anvil.cards : null;
        HUD.dirty = true;
        if (ready) Anvils.next(me.anvil.version);
        else Anvils.hide();
    }

    syncMapObjects(frame, swap) {
        const sync = (rows, active, add, remove) => {
            const next = new Map();
            for (const row of rows) {
                const id = `${row.team}/${row.x}/${row.y}/${row.end ?? row.until}`;
                let object = active.get(id);
                if (!object) {
                    object = { ...row, team: swap ? opposite(row.team) : row.team };
                    add(object);
                }
                next.set(id, object);
            }
            for (const [id, object] of active) if (!next.has(id)) remove(object);
            return next;
        };
        if (frame.anvils.length || this.anvilModels.size) {
            this.anvilModels = sync(frame.anvils, this.anvilModels, () => {}, () => {});
            Anvils.ground = [...this.anvilModels.values()];
        }
        if (frame.wards.length || this.wardModels.size) {
            this.wardModels = sync(frame.wards, this.wardModels, ward => this.W.addWard(ward), ward => this.W.removeWardVisual(ward));
            this.W.wards = [...this.wardModels.values()];
        }
    }

    updateShots(shots, alpha, dt) {
        const kept = this._keptSet;
        kept.clear();
        const aPos = Math.min(1.4, alpha);
        for (let i = 0; i < shots.length; i++) {
            const [id, x, y, height, size, color, skin] = shots[i];
            kept.add(id);
            let mesh = this.shots.get(id);
            const pr = this._prevShots.get(id);
            const ix = pr ? pr[1] + (x - pr[1]) * aPos : x;
            const iy = pr ? pr[2] + (y - pr[2]) * aPos : y;
            const ih = pr ? pr[3] + (height - pr[3]) * aPos : height;
            const ground = Online.serverAuth ? this.W.engine.terrainHeight.actorGround(ix, MAP_SIZE - iy) : GROUND_Y;
            if (!mesh) {
                mesh = takeMissile(size, color, .95, true, skin);
                mesh.position.set(ix, ground + ih, MAP_SIZE - iy);
                this.W.engine.groups.gameplay.add(mesh);
                this.shots.set(id, mesh);
            } else if (pr) {
                mesh.position.set(ix, ground + ih, MAP_SIZE - iy);
                faceMissile(mesh, this.W.engine.camera, x - pr[1], y - pr[2]);
            } else {
                const w = Math.min(dt * 32, 1);
                mesh.position.x += (ix - mesh.position.x) * w;
                mesh.position.y += (ground + ih - mesh.position.y) * w;
                mesh.position.z += (MAP_SIZE - iy - mesh.position.z) * w;
            }
        }
        for (const [id, mesh] of this.shots) if (!kept.has(id)) { releaseMissile(mesh); this.shots.delete(id); }
    }

    effectView(e) {
        if (!this.effectIds.has(e)) this.effectIds.set(e, ++this.nextEffect);
        const { m, o } = e, { position: pos, rotation: rot, scale, material: mat } = m;
        return [this.effectIds.get(e), e.kind, o.mesh, o.tex, o.normal, o.anchorStart,
            short(pos.x), short(pos.y), short(pos.z), short2(rot.x), short2(rot.y), short2(rot.z),
            short2(scale.x), short2(scale.y), short2(scale.z), short2(mat.opacity), mat.color.getHex(),
            Boolean(o.scroll), short2(mat.map?.offset.x), short2(mat.map?.offset.y), short2(mat.rotation), o.round];
    }

    updateFlights(me, players) {
        const bridge = this.W.bilgewater, kept = this._keptSet;
        kept.clear();
        const check = row => {
            if (!row.launch) return;
            const [start, duration, x, y, x2, y2] = row.launch;
            const gate = bridge.entries.find(g => g.x === x && g.y === y);
            if (!gate) return;
            let launch = this.flights.get(row.id);
            if (launch?.start !== start) {
                if (launch) bridge.cannonEffects.dispose(launch.effect.group);
                launch = { start, effect: bridge.launchEffect(gate, { x: x2, y: y2 }) };
                this.flights.set(row.id, launch);
            }
            kept.add(row.id);
            const age = Math.max(0, Game.time - start);
            bridge.cannonEffects.moveFlight(launch.effect, Math.min(1, age / duration), age, duration);
        };
        check(me);
        for (let i = 0; i < players.length; i++) check(players[i]);
        for (const [id, launch] of this.flights) if (!kept.has(id)) {
            bridge.cannonEffects.dispose(launch.effect.group);
            this.flights.delete(id);
        }
    }

    updateChampionEffects(rows, alpha, dt) {
        const fx = (Game.st.champ.id === 'Yasuo' ? this.W.kit : Bots.list.find(unit => unit.champ.id === 'Yasuo')?.kit)?.fx;
        if (!fx || !rows) return;
        const kept = this._keptSet;
        kept.clear();
        const aClamped = Math.max(0, Math.min(1, alpha));
        const aPos = Math.min(1.35, alpha);
        let dirtyFx = false;
        const adjY = (rx, ry, rz) => Online.serverAuth ? this.W.engine.terrainHeight.actorGround(rx, rz) + (ry - GROUND_Y) : ry;
        for (let i = 0; i < rows.length; i++) {
            const [id, kind, mesh, tex, normal, anchorStart, x, y, z, rx, ry, rz, sx, sy, sz, opacity, color, scroll, u, v, angle, round] = rows[i];
            let effect = this.effects.get(id);
            if (!effect) {
                const point = this.W.from3D(x, z);
                effect = fx[kind]({ ...point, mesh, tex, normal, anchorStart, round, color, scroll: scroll ? [0, 0] : undefined, dur: 3600 });
                if (!effect) continue;
                effect.m.position.set(x, adjY(x, y, z), z);
                this.effects.set(id, effect);
                dirtyFx = true;
            }
            kept.add(id);
            const m = effect.m, p = m.position;
            const pr = this._prevFx.get(id);
            if (pr) {
                const ex = pr[6] + (x - pr[6]) * aPos;
                const ez = pr[8] + (z - pr[8]) * aPos;
                p.set(ex, adjY(ex, pr[7] + (y - pr[7]) * aPos, ez), ez);
                m.rotation.set(lerpAngle(pr[9], rx, aClamped), lerpAngle(pr[10], ry, aClamped), lerpAngle(pr[11], rz, aClamped));
                m.scale.set(pr[12] + (sx - pr[12]) * aClamped, pr[13] + (sy - pr[13]) * aClamped, pr[14] + (sz - pr[14]) * aClamped);
                m.material.opacity = pr[15] + (opacity - pr[15]) * aClamped;
                if (scroll && m.material.map && Number.isFinite(u) && Number.isFinite(pr[18])) {
                    m.material.map.offset.set(pr[18] + (u - pr[18]) * aClamped, pr[19] + (v - pr[19]) * aClamped);
                }
            } else {
                const weight = Math.min(dt * 32, 1);
                const ey = adjY(x, y, z);
                p.set(p.x + (x - p.x) * weight, p.y + (ey - p.y) * weight, p.z + (z - p.z) * weight);
                m.rotation.set(rx, ry, rz);
                m.scale.set(sx, sy, sz);
                m.material.opacity = opacity;
                if (scroll && m.material.map && Number.isFinite(u)) m.material.map.offset.set(u, v);
            }
            m.material.color.setHex(color);
            if (kind === 'sprite') m.material.rotation = angle || 0;
        }
        for (const [id, e] of this.effects) if (!kept.has(id)) {
            e.dead = true; e.m.visible = false; this.effects.delete(id); dirtyFx = true;
        }
        if (dirtyFx) fx.update(0);
    }

    sendEffect(fx) {
        if (fx.local || (fx.type === 'mark' && !fx.augmentKey) || !Number.isFinite(fx.x) || !Number.isFinite(fx.y)) return;
        const effect = Object.fromEntries(['type', 'x', 'y', 'x2', 'y2', 'dur', 'r', 'w', 'len', 'ang', 'color',
            'augmentKey', 'tier', 'phase', 'team', 'subjectTeam', 'effectId', 'kind', 'critical', 'championHit', 'count', 'total',
            'owner', 'follow', 'height', ...(fx.augmentKey ? ['t0'] : [])]
            .filter(key => typeof fx[key] === 'string' || Number.isFinite(fx[key])).map(key => [key, fx[key]]));
        if (fx.type === 'augment-cancel') {
            for (const id of fx.recipients || []) Online.send(id, { type: 'fx', fx: effect });
            return;
        }
        for (const p of Online.members) if (p.id !== Online.id && this.W.visibleTo(fx, p.team)) {
            Online.send(p.id, { type: 'fx', fx: effect });
            if (fx.effectId) (fx.recipients ||= []).push(p.id);
        }
    }
    effect(fx) {
        if (!fx) return;
        if (fx.type === 'soraka') {
            const unit = fx.follow === Online.id ? this.W.playerUnit : this.target(fx.follow);
            const origin = Number.isFinite(fx.x2) && Number.isFinite(fx.y2) ? { x: fx.x2, y: fx.y2, h: fx.height } : undefined;
            this.sorakaFx.show(fx.phase, unit?.alive ? unit : { ...fx, h: fx.height }, fx.r, fx.dur, { origin, angle: fx.ang });
        } else if (fx.type === 'leblanc') {
            const unit = fx.follow === Online.id ? this.W.playerUnit : this.target(fx.follow);
            const origin = Number.isFinite(fx.x2) && Number.isFinite(fx.y2) ? { x: fx.x2, y: fx.y2, h: fx.height } : undefined;
            this.leblancFx.show(fx.phase, unit?.alive ? unit : { ...fx, h: fx.height }, fx.r, fx.dur, { origin, angle: fx.ang });
        } else if (fx.type === 'leesin') {
            const unit = fx.follow === Online.id ? this.W.playerUnit : this.units.get(fx.follow) || this.target(fx.follow);
            const origin = Number.isFinite(fx.x2) && Number.isFinite(fx.y2) ? { x: fx.x2, y: fx.y2 } : undefined;
            this.leeSinFx.show(fx.phase, unit && (unit.alive || fx.phase === 'rTravel') ? unit : { ...fx, h: fx.height },
                fx.r, fx.dur, { origin, angle: fx.ang, owner: fx.owner });
        } else this.W.fx(fx);
    }

    combatText(id, unit, damage, kind, crit, incoming = false) {
        Online.send(id, { type: 'combat-text', x: unit.x, y: unit.y, damage, kind, crit, incoming });
    }
}
