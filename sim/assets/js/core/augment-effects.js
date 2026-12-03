/* Khóa mỗi Lõi trùng với key trong data/mayhem/26.23.json.
 * Thêm Lõi bằng cách khai báo ít nhất một hook thực thi trong file này.
 */
const AugmentEffects = {
    ARAM_Deft: {
        stats: (st, card, add) => { add.as += 100 * Mayhem.value(card, 'AttackSpeed'); }
    },
    ARAM_Recursion: {
        stats: (st, card, add) => { add.haste += Mayhem.value(card, 'AbilityHaste'); }
    },
    ARAM_Eureka: {
        stats: (st, card, add) => { add.haste += add.ap * Mayhem.value(card, 'APToHasteConversion'); }
    },
    ARAM_WithHaste: {
        derivedStats: (st, card, add) => { add.msFlat += add.haste * Mayhem.value(card, 'AbilityHasteToMSConversion'); }
    },
    ARAM_Dashing: {
        stats: (st, card, add) => { add.mobilityHaste += Mayhem.value(card, 'Haste'); }
    },
    ARAM_TapDancer: {
        descVi: 'Đòn đánh thường lên lính hoặc tướng địch cho 10 tốc độ di chuyển trong 5 giây. Đòn đánh mới cộng dồn và làm mới thời gian. Nhận thêm tốc độ đánh theo tổng tốc độ di chuyển.',
        attackHit(st, card, target, attack) {
            if (attack !== 'basic' || (!target.isChamp && !target.isMinion)) return;
            Mayhem.timedBuff(st, card, Mayhem.value(card, 'StackDuration'),
                stack => ({ msFlat: stack * Mayhem.value(card, 'MSPerHit') }), Mayhem.value(card, 'MaxStack'));
        },
        derivedStats(st, card, add, base) {
            const ms = (base.movespeed + add.msFlat) * (1 + add.msPct / 100);
            add.as += 100 * ms * Mayhem.value(card, 'MSToASConversion');
        }
    },
    ARAM_MysticPunch: {
        descVi: 'Hiệu ứng trên đòn đánh giảm 1,25 giây hồi chiêu còn lại của Q, W, E và R.',
        attackHit(st, card) {
            const refund = Mayhem.value(card, 'CooldownRefund');
            for (const key of ['Q', 'W', 'E', 'R']) Mayhem.reduceCooldown(st, key, refund);
        }
    },
    ARAM_UltimateRevolution: {
        abilityResolved(st, card, key) {
            if (key !== 'R' || !Mayhem.startEffectCooldown(st, card, Mayhem.value(card, 'Cooldown'))) return;
            Mayhem.reduceCooldown(st, 'R');
        },
        death(st, card) { delete Mayhem.effectState(st, card).readyAt; }
    },
    ARAM_Earthwake: {
        descVi: 'Lướt hoặc dịch chuyển để lại vệt nổ sau 0,75 giây. Gây 90–250 sát thương vật lý theo cấp (+125% SMCK cộng thêm, +60% SMPT). Lính nhận 70% sát thương. Mỗi mục tiêu chỉ trúng một lần mỗi giây từ cùng người dùng.',
        mobility(st, card, from, to) {
            if (!from || !to) return;
            const { x, y } = from;
            const dx = to.x - x, dy = to.y - y, length = Math.hypot(dx, dy);
            if (length <= 1 || length > Mayhem.value(card, 'MaxRange')) return;
            const radius = Mayhem.value(card, 'ExplosionRadius');
            const delay = Mayhem.value(card, 'ExplosionDelayTime');
            const stats = st === Game.st ? Game.s : st.s;
            const bounds = card.spell.calculations.Damage.mFormulaParts[0];
            const level = Math.min(1, (st.level - 1) / 17);
            const damage = bounds.mStartValue + (bounds.mEndValue - bounds.mStartValue) * level +
                stats.bonusAD * Mayhem.value(card, 'BonusADRatio') + stats.ap * Mayhem.value(card, 'APRatio');
            const fx = { type: 'line', x, y, ang: Math.atan2(dy, dx), len: length, w: radius, dur: delay, color: '#ed9a55' };
            window.World?.augmentFx(fx);
            Mayhem.schedule(st, delay, world => {
                const source = st === Game.st ? world.playerUnit : st;
                const state = Mayhem.effectState(st, card);
                const recentlyHit = state.targets ||= new WeakMap();
                world.augmentFx({ type: 'line', x, y, ang: fx.ang, len: length,
                    w: radius * 2, dur: .36, phase: 'burst', color: '#ffca77' });
                for (const target of world.hitList(source.team)) {
                    if (!target.alive || recentlyHit.get(target) > Game.time) continue;
                    const px = target.x - x, py = target.y - y;
                    const t = Math.max(0, Math.min(1, (px * dx + py * dy) / (length * length)));
                    if (Math.hypot(px - dx * t, py - dy * t) > radius + target.r) continue;
                    recentlyHit.set(target, Game.time + Mayhem.value(card, 'PerwaveDamageCD'));
                    const scale = target.isMinion ? Mayhem.value(card, 'MinionMod') : 1;
                    world.dealDamage(source, target, damage * scale, 'phys', false, false, { augment: true, onHit: false });
                }
            });
        }
    },
    ARAM_BluntForce: {
        adMultiplier: (st, card) => 1 + Mayhem.value(card, 'ADAmp')
    },
    ARAM_ItsCritical: {
        stats: (st, card, add) => { add.crit += 100 * Mayhem.value(card, 'CritChance'); }
    },
    ARAM_Goredrink: {
        stats: (st, card, add) => { add.omni += 100 * Mayhem.value(card, 'Omnivamp'); },
        damage(st, card, damage, stats) {
            if (!st.isBot) return;
            const heal = damage * Mayhem.value(card, 'Omnivamp') * stats.healing;
            st.hp = Math.min(stats.hp, st.hp + heal);
        }
    },
    ARAM_ScopedWeapons: { stats: addScopedRange },
    ARAM_ScopierWeapons: { stats: addScopedRange },
    ARAM_ScopiestWeapons: { stats: addScopedRange },
    ARAM_HeavyHitter: {
        attackProc: (st, card, stats) => stats.hp * Mayhem.value(card, 'HealthPercent')
    },
    ARAM_Marksmage: {
        attackProc: (st, card, stats) => stats.ap * Mayhem.value(card, 'APRatio')
    },
    ARAM_SoulSiphon: {
        stats: (st, card, add) => { add.crit += 100 * Mayhem.value(card, 'CritChance'); },
        critical(st, card, basic, damage) {
            const heal = damage * Mayhem.value(card, 'HealPercentage');
            if (st === Game.st) Game.heal(heal);
            else st.hp = Math.min(st.s.hp, st.hp + heal * st.s.healing);
        }
    },
    ARAM_ShadowRunner: {
        mobility(st, card) {
            Mayhem.timedBuff(st, card, Mayhem.value(card, 'BuffDuration'),
                () => ({ msFlat: Mayhem.value(card, 'MSAmount') }));
        }
    },
    ARAM_OutlawsGrit: {
        mobility(st, card) {
            Mayhem.timedBuff(st, card, Mayhem.value(card, 'Refresh'), stack => {
                const resist = stack * Mayhem.value(card, 'ResistsPerStack');
                return { armor: resist, mr: resist };
            }, Mayhem.value(card, 'MaxStacks'));
        }
    },
    Overextender: {
        map: 'bilgewater',
        playerOnly: true,
        cannon: (st, card) => ({
            recall: true,
            range: Mayhem.value(card, 'CannonRangeIncrease'),
            speedMultiplier: 1.5,
            damageMultiplier: 1 + Mayhem.value(card, 'DamageIncrease')
        })
    },
    CriticalRhythm: {
        stats: (st, card, add) => { add.crit += 100 * Mayhem.value(card, 'CritChance'); },
        critical(st, card, basic) {
            if (basic) Mayhem.timedBuff(st, card, Mayhem.value(card, 'BuffDuration'),
                stack => ({ as: stack * 100 * Mayhem.value(card, 'ASPerStack') }), Mayhem.value(card, 'MaxStack'));
        }
    },
    ARAM_JeweledGauntlet: {
        stats(st, card, add) {
            add.crit += 100 * (Mayhem.value(card, 'CritChance') + add.ap * Mayhem.value(card, 'CritConverRatio'));
        },
        abilityCrit: (st, card, stats) => Math.random() * 100 < stats.crit ? Mayhem.value(card, 'CritDamage') : 1
    },
    Fortified: {
        descVi: 'Nhận 20 giáp. Tăng 25% tổng giáp cộng thêm.',
        stats: (st, card, add) => { add.armor = (add.armor + 20) * 1.25; }
    },
    MysticGuard: {
        descVi: 'Nhận 20 kháng phép. Tăng 25% tổng kháng phép cộng thêm.',
        stats: (st, card, add) => { add.mr = (add.mr + 20) * 1.25; }
    },
    SteadfastPresence: {
        descVi: 'Tăng 16% giáp và kháng phép cộng thêm, đồng thời nhận 20% kháng hiệu ứng. Các mức tăng này gấp đôi khi dưới 40% máu tối đa.',
        stats(st, card, add) {
            const multiplier = st.steadfastEmpowered ? 2 : 1;
            add.armor *= 1 + .16 * multiplier;
            add.mr *= 1 + .16 * multiplier;
            add.tenacity = 100 * (1 - (1 - add.tenacity / 100) * (1 - .20 * multiplier));
        },
        healthChanged(st, card, stats, recalc) {
            const empowered = !st.dead && st.hp < stats.hp * .4;
            if (empowered === !!st.steadfastEmpowered) return;
            st.steadfastEmpowered = empowered;
            recalc();
        }
    },
    ARAM_SlimeTime: {
        descVi: 'Tự phát nổ mỗi 6 giây, gây sát thương phép quanh tướng. Trúng tướng địch tạo giọt nhớt hồi máu cho chủ sở hữu.',
        activate(st) { st.nextSlime = Game.time + 6; },
        tick(st, card, unit, units, world) {
            if (st.nextSlime == null || st.nextSlime > Game.time) return;
            st.nextSlime = Game.time + 6;
            const stats = unit.isPlayer ? Game.s : unit.s;
            const level = (st.level - 1) / 17;
            const enemies = [...units, ...Lane.list].filter(target => target.alive && target.team !== unit.team && dist(target, unit) <= 450 + target.r);
            world.augmentFx({ type: 'circle', x: unit.x, y: unit.y, r: 450, dur: .35, color: '#9cf958' });
            let champion = null;
            for (const target of enemies) {
                if (!target.alive) continue;
                const damage = 40 + 40 * level + target.maxHp * (.03 + .05 * level + .00015 * (stats.ap + stats.bonusAD));
                world.dealDamage(unit, target, damage, 'magic', false, true, { augment: true });
                if (target.isChamp) champion ||= target;
            }
            if (!champion) return;
            const angle = Math.atan2(champion.y - unit.y, champion.x - unit.x);
            const at = Mode.clampToLane({ x: unit.x + Math.cos(angle) * 130, y: unit.y + Math.sin(angle) * 130 });
            const fx = { type: 'mark', ...at, r: 48, dur: 6, color: '#adff61' };
            world.augmentFx(fx);
            Mayhem.blobs.push({ ...at, owner: unit, hp: stats.hp * (.03 + .03 * level), ready: Game.time + .2, until: Game.time + 6, fx });
        },
        worldTick(units) {
            if (!Mayhem.blobs.length) return;
            Mayhem.blobs = Mayhem.blobs.filter(b => {
                if (Game.time >= b.until) return false;
                if (Game.time < b.ready) return true;
                if (b.owner.alive && dist(b.owner, b) < 75) {
                    if (b.owner.isPlayer) Game.heal(b.hp);
                    else b.owner.hp = Math.min(b.owner.s.hp, b.owner.hp + b.hp * b.owner.s.healing);
                } else if (!units.some(u => u.team !== b.owner.team && dist(u, b) < 75)) return true;
                window.World?.stopAugmentEffect(b.fx);
                return false;
            });
        }
    },

    /* ===== 50 cơ chế Lõi Công Nghệ Mayhem mở rộng ===== */

    // --- Nhóm A: Chỉ số trực tiếp, chuyển hóa & tỷ lệ ---
    ARAM_WitchfulThinking: {
        descVi: 'Nhận 20–80 Sức Mạnh Phép Thuật theo cấp độ.',
        stats: (st, card, add) => { add.ap += 20 + 60 * levelFrac(st); }
    },
    LichBrain: {
        descVi: 'Nhận 30 Sức Mạnh Phép Thuật, cộng thêm 4% Máu cộng thêm thành Sức Mạnh Phép Thuật.',
        derivedStats: (st, card, add) => { add.ap += 30 + Math.max(0, add.hp) * 0.04; }
    },
    ARAM_LegDay: {
        descVi: 'Nhận 50 Tốc Độ Di Chuyển và 50% Kháng Làm Chậm (tăng 25% Kháng Hiệu Ứng).',
        stats(st, card, add) {
            add.msFlat += Mayhem.value(card, 'MovementSpeed');
            const sr = Mayhem.value(card, 'SlowResist') * 0.5;
            add.tenacity = 100 * (1 - (1 - add.tenacity / 100) * (1 - sr));
        }
    },
    ARAM_FirstAidKit: {
        descVi: 'Tăng 20% Sức Mạnh Hồi Máu và Lá Chắn.',
        stats: (st, card, add) => { add.healShieldPower += 100 * Mayhem.value(card, 'HealShieldAmp'); }
    },
    ARAM_ThreadtheNeedle: {
        descVi: 'Nhận 18% Xuyên Giáp và 18% Xuyên Kháng Phép.',
        stats(st, card, add) {
            const pen = 100 * Mayhem.value(card, 'PercentPen');
            add.arpenPct += pen;
            add.mpenPct += pen;
        }
    },
    ARAM_MindtoMatter: {
        descVi: 'Tăng Máu tối đa bằng 50% tổng Năng Lượng của bạn.',
        eligible: st => !st || st.resource === 'mana',
        derivedStats(st, card, add, base) {
            const totalMp = base.mp + Stats.growth(base.mpperlevel, st.level) + add.mp;
            add.hp += Math.min(Mayhem.value(card, 'ConvertCap') || 99999, totalMp * 0.5);
        }
    },
    ARAM_ADAPt: {
        descVi: 'Chuyển hóa toàn bộ SMCK cộng thêm thành SMPT (tỉ lệ 1 : 1,67) và tăng 15% tổng SMPT.',
        derivedStats(st, card, add) {
            if (add.ad > 0) {
                add.ap += add.ad * Mayhem.value(card, 'ConversionRate');
                add.ad = 0;
            }
            add.apMult *= 1 + Mayhem.value(card, 'APAmp');
        }
    },
    ARAM_escAPADe: {
        descVi: 'Chuyển hóa toàn bộ SMPT thành SMCK cộng thêm (tỉ lệ 1 : 0,6) và tăng 15% tổng SMCK.',
        derivedStats(st, card, add) {
            if (add.ap > 0) {
                add.ad += add.ap * Mayhem.value(card, 'ConversionRate');
                add.ap = 0;
            }
        },
        adMultiplier: (st, card) => 1 + Mayhem.value(card, 'ADAmp')
    },
    NoManaNoProblem: {
        descVi: 'Chuyển hóa Năng Lượng từ trang bị thành SMPT (10 Năng Lượng = 1 SMPT) và tăng 15% tổng SMPT.',
        eligible: st => !st || st.resource === 'mana',
        derivedStats(st, card, add) {
            const itemMp = Math.max(0, add.itemMp || 0);
            if (itemMp > 0) {
                add.ap += itemMp * 0.1;
                add.mp = Math.max(0, add.mp - itemMp);
            }
            add.apMult *= 1 + Mayhem.value(card, 'APAmp');
        }
    },
    GiftoftheDrowned: {
        descVi: 'Chuyển hóa Máu cộng thêm thành Sát Lực (100 Máu = 5 Sát Lực). Nhận thêm 10–25 Sát Lực theo cấp.',
        derivedStats(st, card, add) {
            if (add.hp > 0) {
                add.lethality += add.hp * 0.05;
                add.hp = 0;
            }
            add.lethality += 10 + 15 * levelFrac(st);
        }
    },
    ARAM_Zealot: {
        descVi: 'Nhận 25% Tỉ Lệ Chí Mạng và 35% Tốc Độ Đánh, tăng thêm 5% mỗi chỉ số với mỗi 100 SMPT.',
        derivedStats(st, card, add) {
            add.crit += 100 * (Mayhem.value(card, 'BaseCritChance') + add.ap * Mayhem.value(card, 'CritAPRatio'));
            add.as += 100 * (Mayhem.value(card, 'BaseAttackSpd') + add.ap * Mayhem.value(card, 'ASAPRatio'));
        }
    },
    ARAM_Purist_Caster: {
        descVi: 'Giảm 10% thời gian hồi chiêu và chuyển hóa toàn bộ Tốc Độ Đánh cộng thêm thành Điểm Hồi Kỹ Năng (0,65 mỗi 1% Tốc Độ Đánh).',
        derivedStats(st, card, add) {
            add.cdrPct += 0.10;
            if (add.as > 0) {
                add.haste += add.as * Mayhem.value(card, 'Haste_Per_AS');
                add.as = 0;
            }
        }
    },
    BigShot: {
        descVi: 'Nhận 25% Sát Thương Chí Mạng và 35% SMCK cộng thêm. Chuyển 75% Tốc Độ Đánh cộng thêm thành Sát Thương Chí Mạng.',
        derivedStats(st, card, add) {
            add.critDamage += 25;
            add.ad *= 1.35;
            if (add.as > 0) {
                const conv = add.as * 0.75;
                add.critDamage += conv * (Mayhem.value(card, 'ConversionCritNum') * 100);
                add.as -= conv;
            }
        }
    },
    TickleMonster: {
        descVi: 'Chuyển hóa toàn bộ SMCK cộng thêm thành Tốc Độ Đánh (1 SMCK = 1,75% Tốc Độ Đánh). Đòn đánh gây thêm 5–50 sát thương phép Trên Đòn Đánh.',
        derivedStats(st, card, add) {
            if (add.ad > 0) {
                add.as += add.ad * Mayhem.value(card, 'ADMultiplier');
                add.ad = 0;
            }
        },
        attackHit(st, card, target, attack, effects) {
            if (effects?.augment || !target?.alive) return;
            const src = Mayhem.unitOf(st);
            if (!src) return;
            const dmg = 5 + 45 * levelFrac(st);
            window.World?.dealDamage(src, target, dmg, 'magic', false, false, { augment: true, onHit: false });
        }
    },

    // --- Nhóm B: Đánh đổi & Chỉ số theo điều kiện ---
    ARAM_Goliath: {
        descVi: 'Hóa khổng lồ, tăng 35% Máu tối đa và 15% Sức Mạnh Thích Ứng (SMCK hoặc SMPT).',
        derivedStats(st, card, add) {
            add.hpMult *= 1 + Mayhem.value(card, 'HealthAmp');
            const useAP = add.ap > add.ad;
            Mayhem.effectState(st, card).useAP = useAP;
            if (useAP) add.apMult *= 1 + Mayhem.value(card, 'APAmp');
        },
        adMultiplier(st, card) {
            return Mayhem.effectState(st, card).useAP ? 1 : 1 + Mayhem.value(card, 'ADAmp');
        }
    },
    ARAM_CelestialBody: {
        descVi: 'Nhận 1500 Máu tối đa, nhưng sát thương bạn gây ra bị giảm 10%.',
        stats: (st, card, add) => { add.hp += Mayhem.value(card, 'Health'); },
        damageScale: (st, card) => 1 - Mayhem.value(card, 'DamageReduction')
    },
    GlassCannon: {
        descVi: 'Giảm 30% Máu tối đa. Đòn đánh và kỹ năng gây thêm 25% sát thương chuẩn (15% với tướng đánh xa).',
        derivedStats: (st, card, add) => { add.hpMult *= 1 - Mayhem.value(card, 'HPReductionPerc'); },
        extraTrueDamage(st, card, target, damage) {
            const ratio = isRanged(st) ? 0.15 : Mayhem.value(card, 'TrueDamagePerc');
            return damage * ratio;
        }
    },
    ARAM_ProteinShake: {
        descVi: 'Nhận 25% Sức Mạnh Hồi Máu và Lá Chắn, tăng thêm 0,35% với mỗi điểm Giáp và Kháng Phép cộng thêm.',
        derivedStats(st, card, add) {
            add.healShieldPower += Mayhem.value(card, 'InitialHS') + (Math.max(0, add.armor) + Math.max(0, add.mr)) * Mayhem.value(card, 'ConversionRate');
        }
    },
    WarlockJuicebox: {
        descVi: 'Nhận 10% Hút Máu Toàn Phần, tăng thêm 3,5% với mỗi 100 Sức Mạnh Phép Thuật.',
        derivedStats: (st, card, add) => { add.omni += 10 + Math.max(0, add.ap) * 0.035; }
    },
    ARAM_DrawYourSword: {
        descVi: 'Trở thành tướng cận chiến (tầm đánh 200) và nhận thêm SMCK, Máu, Tốc Độ Đánh, Hút Máu và Tốc Độ Di Chuyển theo tầm đánh đã hy sinh.',
        eligible: st => !st || st.champ.stats.attackrange >= 300,
        derivedStats(st, card, add, base) {
            const scale = drawSwordScale(base.attackrange);
            add.forceRange = Mayhem.value(card, 'MeleeAttackRange');
            add.hpMult *= 1 + Mayhem.value(card, 'BonusHP') * scale;
            add.as += 100 * Mayhem.value(card, 'BonusAS') * scale;
            add.msPct += 100 * Mayhem.value(card, 'BonusMS') * scale;
            add.lifesteal += 100 * Mayhem.value(card, 'BonusLifesteal') * scale;
        },
        adMultiplier(st, card) {
            return 1 + Mayhem.value(card, 'BonusAD') * drawSwordScale(st.champ.stats.attackrange);
        }
    },
    StillHere: {
        descVi: 'Nhận 2% Tốc Độ Đánh và 0,35% Hút Máu với mỗi 1% Máu đã mất (tối đa ở 20% Máu).',
        stats(st, card, add) {
            const pct = Mayhem.effectState(st, card).missingPct || 0;
            add.as += pct * 100 * (Mayhem.value(card, 'ASPerMissingPercentHP') * 100);
            add.lifesteal += pct * 100 * (Mayhem.value(card, 'OmnivampPerMissingPercentHP') * 100);
        },
        healthChanged(st, card, stats, recalc) {
            const raw = st.dead ? 0 : Math.min(0.8, Math.max(0, 1 - st.hp / Math.max(1, stats.hp)));
            const bucket = Math.round(raw * 20) / 20;
            const state = Mayhem.effectState(st, card);
            if (state.missingPct === bucket) return;
            state.missingPct = bucket;
            recalc();
        }
    },
    LonelyWarrior: {
        descVi: 'Nhận 15% Tốc Độ Đánh, 10 Giáp và 10 Kháng Phép với mỗi tướng địch trong phạm vi 600.',
        stats(st, card, add) {
            const n = Mayhem.effectState(st, card).nearby || 0;
            if (!n) return;
            add.as += n * 100 * Mayhem.value(card, 'ASPerEnemy');
            add.armor += n * Mayhem.value(card, 'ArmorPerEnemy');
            add.mr += n * Mayhem.value(card, 'MRPerEnemy');
        },
        tick(st, card, unit, units) {
            const range = Mayhem.value(card, 'ProximityRange');
            const count = units.filter(u => u.alive && u.team !== unit.team && dist(u, unit) <= range).length;
            const state = Mayhem.effectState(st, card);
            if (state.nearby === count) return;
            state.nearby = count;
            Mayhem.recalcUnit(st);
        }
    },
    ARAM_Homeguard: {
        descVi: 'Nhận 100% Tốc Độ Di Chuyển (75% với đánh xa). Bị vô hiệu hóa trong 6 giây sau khi chịu sát thương.',
        stats(st, card, add) {
            const state = Mayhem.effectState(st, card);
            if (state.active === false) return;
            const mult = isRanged(st) ? 0.75 : 1;
            add.msPct += 100 * Mayhem.value(card, 'MovementSpeed') * mult;
        },
        hurt(st, card) {
            const state = Mayhem.effectState(st, card);
            const wasActive = state.active !== false;
            state.disabledUntil = Game.time + Mayhem.value(card, 'DisableCooldown');
            state.active = false;
            if (wasActive) Mayhem.recalcUnit(st);
        },
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if (state.active === false && Game.time >= (state.disabledUntil || 0)) {
                state.active = true;
                Mayhem.recalcUnit(st);
            }
        }
    },
    KillSecured: {
        descVi: 'Nhận 60% Tốc Độ Di Chuyển khi có tướng địch dưới 40% Máu ở gần.',
        stats(st, card, add) {
            if (Mayhem.effectState(st, card).hunting) add.msPct += 100 * Mayhem.value(card, 'MovementSpeed');
        },
        tick(st, card, unit, units) {
            const threshold = Mayhem.value(card, 'HealthThreshold');
            const hunting = units.some(u => u.alive && u.team !== unit.team && dist(u, unit) <= 2000 && u.hp < u.maxHp * threshold);
            const state = Mayhem.effectState(st, card);
            if (!!state.hunting === hunting) return;
            state.hunting = hunting;
            Mayhem.recalcUnit(st);
        }
    },

    // --- Nhóm C: Điểm hồi kỹ năng & Hồi chiêu ---
    ARAM_BreadAndButter: {
        descVi: 'Kỹ năng Q nhận thêm 100 Điểm Hồi Kỹ Năng.',
        stats: (st, card, add) => { add.qHaste += Mayhem.value(card, 'QAbilityHaste'); }
    },
    ARAM_BreadAndJam: {
        descVi: 'Kỹ năng W nhận thêm 100 Điểm Hồi Kỹ Năng.',
        stats: (st, card, add) => { add.wHaste += Mayhem.value(card, 'WAbilityHaste'); }
    },
    ARAM_BreadAndCheese: {
        descVi: 'Kỹ năng E nhận thêm 100 Điểm Hồi Kỹ Năng.',
        stats: (st, card, add) => { add.eHaste += Mayhem.value(card, 'EAbilityHaste'); }
    },
    UltimateRecursion: {
        descVi: 'Nhận 50 Điểm Hồi Chiêu Cuối.',
        stats: (st, card, add) => { add.rHaste += 50; }
    },
    InfiniteRecursion: {
        descVi: 'Nhận 60 Điểm Hồi Kỹ Năng, cộng thêm 3 Điểm Hồi Kỹ Năng vĩnh viễn mỗi khi tham gia hạ gục.',
        stats(st, card, add) {
            const stacks = Mayhem.effectState(st, card).stacks || 0;
            add.haste += Mayhem.value(card, 'StartingHaste') + stacks * Mayhem.value(card, 'HastePerStack');
        },
        takedown(st, card) {
            const state = Mayhem.effectState(st, card);
            state.stacks = (state.stacks || 0) + 1;
            Mayhem.recalcUnit(st);
        }
    },
    ARAM_Archmage: {
        descVi: 'Khi tung kỹ năng, hoàn trả hồi chiêu của một kỹ năng ngẫu nhiên khác đang hồi bằng 30% hồi chiêu kỹ năng vừa dùng.',
        spellCast(st, card, key, cd) {
            if (!cd || cd <= 0) return;
            const others = ['Q', 'W', 'E', 'R'].filter(k => {
                if (k === key) return false;
                return st === Game.st ? Game.cdLeft(k) > 0 : (st.cds[k] || 0) > Game.time;
            });
            if (!others.length) return;
            const chosen = others[Math.floor(Math.random() * others.length)];
            Mayhem.reduceCooldown(st, chosen, cd * Mayhem.value(card, 'RefundPercent'));
        }
    },

    // --- Nhóm D: Hiệu ứng đòn đánh & Sát thương giao tranh ---
    ARAM_Firebrand: {
        descVi: 'Đòn đánh thường thiêu đốt mục tiêu, gây 2% Máu tối đa thành sát thương phép trong 5 giây (cộng dồn vô hạn).',
        attackHit(st, card, target, attack, effects) {
            if (effects?.augment || !target?.alive) return;
            const dur = Mayhem.value(card, 'BleedDuration');
            const pct = Mayhem.value(card, 'PercentMaxHPDamagePer5Seconds');
            Mayhem.addBurn(st, target, (target.maxHp * pct) / dur, dur);
        }
    },
    ARAM_LightemUp: {
        descVi: 'Mỗi đòn đánh thường thứ 4 bắn ra 4 hỏa tiễn gây sát thương phép (44–320 theo cấp + 140% SMCK cộng thêm + 76% SMPT).',
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.noSplit || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            state.hits = (state.hits || 0) + 1;
            if (state.hits < 4) {
                Mayhem.showAttackStacks(st, state.hits, 4);
                return;
            }
            state.hits = 0;
            const src = Mayhem.unitOf(st);
            const stats = Mayhem.statsOf(st);
            if (!src || !stats) return;
            const perMissile = (11 + 69 * levelFrac(st)) + stats.bonusAD * 0.35 + stats.ap * 0.19;
            for (let i = 0; i < 4; i++) {
                Mayhem.schedule(st, 0.08 * i, world => {
                    if (!target.alive) return;
                    const u = Mayhem.unitOf(st, world);
                    if (!u) return;
                    world.augmentFx({ type: 'dash', x: u.x, y: u.y, x2: target.x, y2: target.y, dur: 0.18, color: '#ff9640' });
                    world.dealDamage(u, target, perMissile, 'magic', false, false, { augment: true, onHit: false });
                });
            }
        }
    },
    ARAM_Typhoon: {
        descVi: 'Đòn đánh thường bắn thêm một tia đạn vào kẻ địch gần đó, gây 30% SMCK và kích hoạt hiệu ứng Trên Đòn Đánh.',
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.noSplit || effects?.augment) return;
            const world = window.World;
            const src = Mayhem.unitOf(st, world);
            const stats = Mayhem.statsOf(st);
            if (!world || !src || !stats) return;
            const extra = world.hitList(src.team)
                .filter(u => u !== target && u.alive && dist(u, src) <= stats.range + 180 && dist(u, target) <= 500)
                .sort((a, b) => dist(a, target) - dist(b, target))[0];
            if (!extra) return;
            world.augmentFx({ type: 'dash', x: src.x, y: src.y, x2: extra.x, y2: extra.y, dur: 0.2, color: '#7de4ff' });
            world.dealDamage(src, extra, stats.ad * Mayhem.value(card, 'ADRatio'), 'phys', false, false, { attack: 'basic', onHit: true, noSplit: true });
        }
    },
    ARAM_DualWield: {
        descVi: 'Tăng 10% tổng Tốc Độ Đánh. Mỗi đòn đánh thường bắn thêm một tia đạn sau 0,15 giây gây 40% SMCK và kích hoạt hiệu ứng Trên Đòn Đánh.',
        stats: (st, card, add) => { add.asMult *= 1 + Mayhem.value(card, 'AttackSpeed'); },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.noSplit || effects?.augment || !target?.alive) return;
            const delay = Mayhem.value(card, 'SecondMissileDelay');
            Mayhem.schedule(st, delay, world => {
                if (!target.alive) return;
                const src = Mayhem.unitOf(st, world);
                const stats = Mayhem.statsOf(st);
                if (!src || !stats) return;
                world.augmentFx({ type: 'dash', x: src.x, y: src.y, x2: target.x, y2: target.y, dur: 0.16, color: '#ffe07a' });
                world.dealDamage(src, target, stats.ad * Mayhem.value(card, 'AttackReduction'), 'phys', false, false, { attack: 'basic', onHit: true, noSplit: true });
            });
        }
    },
    HandsOffTheTalent: {
        descVi: 'Đòn đánh tung ra ở khoảng cách từ 75% Tầm Đánh tối đa trở lên gây thêm sát thương vật lý Trên Đòn Đánh (+15% SMCK cộng thêm + 20% tổng SMCK).',
        attackProc(st, card, stats, target) {
            const src = Mayhem.unitOf(st);
            if (!src || !target) return 0;
            if (dist(src, target) < stats.range * Mayhem.value(card, 'MaxDistanceProximity')) return 0;
            return stats.bonusAD * Mayhem.value(card, 'IncreasedDamage') + stats.ad * 0.20;
        }
    },
    ARAM_Juiced: {
        descVi: 'Đòn đánh thường gây thêm sát thương phép bằng 7% Năng Lượng tối đa (5,6% với đánh xa), sát thương này có thể Chí Mạng.',
        eligible: st => !st || st.resource === 'mana',
        attackHit(st, card, target, attack, effects) {
            if (effects?.augment || !target?.alive) return;
            const src = Mayhem.unitOf(st);
            const stats = Mayhem.statsOf(st);
            if (!src || !stats || stats.mp <= 0) return;
            const crit = Math.random() * 100 < stats.crit;
            const dmg = stats.mp * Mayhem.value(card, 'ManaPercentDamagePercent') * (isRanged(st) ? 0.8 : 1) * (crit ? (stats.critDamage || 1.75) : 1);
            window.World?.dealDamage(src, target, dmg, 'magic', crit, false, { augment: true, onHit: false });
        }
    },
    ThirdTimesTheHarm: {
        descVi: 'Mỗi đòn đánh thứ 3 liên tiếp lên tướng địch gây 6% Máu tối đa thành sát thương chuẩn (3% với đánh xa) và tăng vĩnh viễn sát thương hiệu ứng thêm 10 (5 với đánh xa).',
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.noSplit || effects?.augment || !target?.isChamp || !target.alive) return;
            const state = Mayhem.effectState(st, card);
            const dur = Mayhem.value(card, 'Mark_Duration');
            if (state.lastTarget !== target || Game.time > (state.until || 0)) {
                state.lastTarget = target;
                state.hits = 1;
            } else {
                state.hits = (state.hits || 0) + 1;
            }
            state.until = Game.time + dur;
            if (state.hits < 3) {
                Mayhem.showAttackStacks(st, state.hits, 3, target);
                return;
            }
            state.hits = 0;
            const rangedMod = isRanged(st) ? 0.5 : 1;
            const dmg = target.maxHp * 0.06 * rangedMod + (state.bonus || 0);
            state.bonus = (state.bonus || 0) + 10 * rangedMod;
            const src = Mayhem.unitOf(st);
            if (!src) return;
            window.World?.augmentFx({ type: 'circle', x: target.x, y: target.y, r: 90, dur: 0.28, kind: 'true', color: '#ffffff' });
            window.World?.dealDamage(src, target, dmg, 'true', false, false, { augment: true, onHit: false });
        }
    },
    ARAM_DontBlink: {
        descVi: 'Tăng 1% sát thương gây ra với mỗi 10 Tốc Độ Di Chuyển bạn có nhiều hơn mục tiêu.',
        damageScale(st, card, target, stats) {
            const targetMs = target?.ms ?? target?.s?.ms ?? 330;
            const diff = (stats?.ms || 0) - targetMs;
            return diff > 0 ? 1 + diff * Mayhem.value(card, 'BonusDamagePerMSDifference') : 1;
        }
    },
    ARAM_Erosion: {
        descVi: 'Gây sát thương lên kẻ địch sẽ giảm 1,5% Giáp và Kháng Phép trong 4 giây, cộng dồn tối đa 20 lần (30%).',
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || !target?.alive) return;
            Mayhem.applyResistShred(target, Mayhem.value(card, 'Shred'), Mayhem.value(card, 'ShredDuration'), Mayhem.value(card, 'MaxStacks'));
        }
    },
    ARAM_InfernalSoul: {
        descVi: 'Nhận Linh Hồn Rồng Lửa: mỗi 3 giây, đòn đánh hoặc kỹ năng tạo vụ nổ lửa quanh mục tiêu gây sát thương thích ứng diện rộng.',
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || !target?.alive) return;
            if (!Mayhem.startEffectCooldown(st, card, 3)) return;
            const world = window.World;
            const src = Mayhem.unitOf(st, world);
            if (!world || !src) return;
            const dmg = 80 + stats.bonusAD * 0.225 + stats.ap * 0.135;
            const kind = stats.ap > stats.bonusAD ? 'magic' : 'phys';
            world.augmentFx({ type: 'circle', x: target.x, y: target.y, r: 250, dur: 0.35, color: '#ff5d2a' });
            for (const u of world.hitList(src.team)) {
                if (u.alive && dist(u, target) <= 250 + (u.r || 0)) {
                    world.dealDamage(src, u, dmg, kind, false, true, { augment: true, onHit: false });
                }
            }
        }
    },

    // --- Nhóm E: Kỹ năng, Chiêu cuối, Hạ gục, Sinh tồn & Kinh tế ---
    ARAM_MagicMissile: {
        descVi: 'Gây sát thương kỹ năng bắn ra 3 hỏa tiễn, mỗi hỏa tiễn gây tối đa 1% Máu tối đa thành sát thương chuẩn theo khoảng cách bay (6 giây hồi).',
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic' || !target?.alive) return;
            if (!Mayhem.startEffectCooldown(st, card, Mayhem.value(card, 'Cooldown'))) return;
            const count = Mayhem.value(card, 'NumberOfMissiles') || 3;
            const maxDist = Mayhem.value(card, 'MaxRangeThreshold') || 1000;
            for (let i = 0; i < count; i++) {
                Mayhem.schedule(st, 0.12 * (i + 1), world => {
                    if (!target.alive) return;
                    const src = Mayhem.unitOf(st, world);
                    if (!src) return;
                    const factor = Math.max(0.35, Math.min(1, dist(src, target) / maxDist));
                    const dmg = target.maxHp * 0.01 * factor;
                    world.augmentFx({ type: 'dash', x: src.x, y: src.y, x2: target.x, y2: target.y, dur: 0.2, color: '#b48cff' });
                    world.dealDamage(src, target, dmg, 'true', false, false, { augment: true, onHit: false });
                });
            }
        }
    },
    ARAM_MasterofDuality: {
        descVi: 'Đòn đánh thường cho cộng dồn 6–18 SMPT trong 5 giây; kỹ năng gây sát thương cho cộng dồn 3–9 SMCK trong 5 giây.',
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment) return;
            const apPer = 6 + 12 * levelFrac(st);
            Mayhem.timedBuff(st, card, Mayhem.value(card, 'StackDuration'), stack => ({ ap: stack * apPer }), 30, '_ap');
        },
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic') return;
            const adPer = 3 + 6 * levelFrac(st);
            Mayhem.timedBuff(st, card, Mayhem.value(card, 'StackDuration'), stack => ({ ad: stack * adPer }), 30, '_ad');
        }
    },
    ARAM_PhenomenalEvil: {
        descVi: 'Nhận vĩnh viễn 1 SMPT khi đánh trúng tướng địch bằng kỹ năng (1 giây hồi). Bắt đầu với 40 SMPT nếu chọn làm Lõi thứ 2 trở đi.',
        activate(st, card) {
            const state = Mayhem.effectState(st, card);
            state.ap = st.augments.length >= 2 ? Mayhem.value(card, 'StartingAPIfSecondAugment') : 0;
        },
        stats(st, card, add) {
            add.ap += Mayhem.effectState(st, card).ap || 0;
        },
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic' || !target?.isChamp) return;
            if (!Mayhem.startEffectCooldown(st, card, Mayhem.value(card, 'ProcCooldown'))) return;
            const state = Mayhem.effectState(st, card);
            state.ap = (state.ap || 0) + Mayhem.value(card, 'APPerProc');
            Mayhem.recalcUnit(st);
        }
    },
    ARAM_DawnbringersResolve: {
        descVi: 'Khi giảm xuống dưới 50% Máu, hồi 35% Máu tối đa trong 3 giây (45 giây hồi, làm mới khi tử trận).',
        healthChanged(st, card, stats) {
            if (st.dead || st.hp >= stats.hp * Mayhem.value(card, 'HealthThreshold')) return;
            if (!Mayhem.startEffectCooldown(st, card, Mayhem.value(card, 'Cooldown'))) return;
            const total = stats.hp * Mayhem.value(card, 'HealAmount');
            const steps = 6;
            const dur = Mayhem.value(card, 'Duration') || 3;
            const u = Mayhem.unitOf(st);
            if (u) window.World?.augmentFx({ type: 'circle', x: u.x, y: u.y, r: 160, dur: 0.6, color: '#ffe57a' });
            for (let i = 1; i <= steps; i++) {
                Mayhem.schedule(st, (dur / steps) * i, () => Mayhem.healUnit(st, total / steps));
            }
        },
        death(st, card) { delete Mayhem.effectState(st, card).readyAt; }
    },
    ARAM_DiveBomber: {
        descVi: 'Phát nổ khi bị hạ gục, gây sát thương chuẩn bằng 20% Máu tối đa của kẻ địch trong phạm vi 500.',
        death(st, card) {
            const world = window.World;
            const src = Mayhem.unitOf(st, world);
            if (!world || !src) return;
            const r = Mayhem.value(card, 'ExplosionRadius');
            const pct = Mayhem.value(card, 'PercentMaxHPDamage');
            const pos = st === Game.st ? st.pos : st;
            world.augmentFx({ type: 'ult', x: pos.x, y: pos.y, r, dur: 0.55, color: '#ff4f2a' });
            for (const target of world.hitList(src.team)) {
                if (target.alive && dist(target, pos) <= r + (target.r || 0)) {
                    world.dealDamage(src, target, target.maxHp * pct, 'true', false, true, { augment: true, onHit: false });
                }
            }
        }
    },
    ARAM_GetExcited: {
        descVi: 'Tham gia hạ gục tăng 100% Tốc Độ Di Chuyển và 15% Tốc Độ Đánh trong 4 giây.',
        takedown(st, card) {
            Mayhem.timedBuff(st, card, Mayhem.value(card, 'BuffDuration'), () => ({
                msPct: 100 * Mayhem.value(card, 'MSBuff'),
                as: 100 * Mayhem.value(card, 'ASBuff')
            }));
        }
    },
    ARAM_TankEngine: {
        descVi: 'Tham gia hạ gục nhận 1 cộng dồn tăng 5% Máu tối đa. Mất 65% số cộng dồn khi tử trận.',
        derivedStats(st, card, add) {
            const stacks = Mayhem.effectState(st, card).stacks || 0;
            if (stacks > 0) add.hpMult *= 1 + stacks * Mayhem.value(card, 'MaxHPIncrement');
        },
        takedown(st, card) {
            const state = Mayhem.effectState(st, card);
            state.stacks = (state.stacks || 0) + 1;
            Mayhem.recalcUnit(st);
        },
        death(st, card) {
            const state = Mayhem.effectState(st, card);
            state.stacks = Math.floor((state.stacks || 0) * (1 - Mayhem.value(card, 'PercentOfStacksLost')));
            Mayhem.recalcUnit(st);
        }
    },
    ShrinkEngine: {
        descVi: 'Tham gia hạ gục nhận 1 cộng dồn tăng 8 Điểm Hồi Kỹ Năng và 1% Tốc Độ Di Chuyển. Mất 65% cộng dồn khi tử trận.',
        stats(st, card, add) {
            const stacks = Mayhem.effectState(st, card).stacks || 0;
            if (!stacks) return;
            add.haste += stacks * Mayhem.value(card, 'HastePerStack');
            add.msPct += stacks * 100 * Mayhem.value(card, 'MoveSpeedAmpPerStack');
        },
        takedown(st, card) {
            const state = Mayhem.effectState(st, card);
            state.stacks = (state.stacks || 0) + 1;
            Mayhem.recalcUnit(st);
        },
        death(st, card) {
            const state = Mayhem.effectState(st, card);
            state.stacks = Math.floor((state.stacks || 0) * (1 - Mayhem.value(card, 'PercentOfStacksLost')));
            Mayhem.recalcUnit(st);
        }
    },
    Donation: {
        descVi: 'Nhận ngay 1750 Vàng.',
        activate(st, card) { Mayhem.grantGold(st, Mayhem.value(card, 'GoldAmount')); }
    },
    FinalForm: {
        descVi: 'Sau khi dùng Chiêu Cuối, nhận Lá Chắn bằng 50% Máu tối đa, 20% Hút Máu Toàn Phần và 30% Tốc Độ Di Chuyển trong 10 giây (20 giây hồi).',
        spellCast(st, card, key) {
            if (key !== 'R' || !Mayhem.startEffectCooldown(st, card, Mayhem.value(card, 'Cooldown'))) return;
            const stats = Mayhem.statsOf(st);
            const dur = Mayhem.value(card, 'AugDuration');
            if (stats) Mayhem.addShield(st, stats.hp * Mayhem.value(card, 'MaxHealthShield'), dur);
            Mayhem.timedBuff(st, card, dur, () => ({
                omni: 100 * Mayhem.value(card, 'OmniVamp'),
                msPct: 100 * Mayhem.value(card, 'MSBonus')
            }));
            const u = Mayhem.unitOf(st);
            if (u) window.World?.augmentFx({ type: 'circle', x: u.x, y: u.y, r: 180, dur: 0.6, color: '#ff70d8' });
        }
    },

    /* ===== 30 Lõi Tự Chế Độc Quyền (10 Bạc · 10 Vàng · 10 Kim Cương) ===== */

    // --- 10 Lõi Bạc (Tier 1) ---
    Custom_IronStride: {
        stats(st, card, add) {
            add.armor += 18;
            add.mr += 18;
            add.msFlat += 20;
        }
    },
    Custom_QuickDraw: {
        mobility(st, card) {
            if (!Mayhem.startEffectCooldown(st, card, 6)) return;
            Mayhem.armNextHit(st, card, 'empoweredUntil', 4);
        },
        attackProc(st, card) {
            const state = Mayhem.effectState(st, card);
            if (!(state.empoweredUntil > Game.time)) return 0;
            state.empoweredUntil = 0;
            return 45 + 85 * levelFrac(st);
        }
    },
    Custom_BloodTax: {
        stats(st, card, add) {
            add.lifesteal += 6;
            add.omni += 6;
        },
        takedown(st) { Mayhem.grantGold(st, 100); }
    },
    Custom_FrostStep: {
        mobility(st, card, from, to) {
            if (!Mayhem.startEffectCooldown(st, card, 5)) return;
            const world = window.World;
            const src = Mayhem.unitOf(st, world);
            const stats = Mayhem.statsOf(st);
            if (!world || !src || !stats) return;
            const pos = to || (st === Game.st ? st.pos : st);
            const dmg = 40 + 70 * levelFrac(st) + stats.ap * 0.35;
            world.augmentFx({ type: 'circle', x: pos.x, y: pos.y, r: 280, dur: 0.38, color: '#7de6ff' });
            for (const target of world.hitList(src.team)) {
                if (target.alive && dist(target, pos) <= 280 + (target.r || 0)) {
                    world.dealDamage(src, target, dmg, 'magic', false, true, { augment: true, onHit: false });
                }
            }
        }
    },
    Custom_SharpenedEdge: {
        stats(st, card, add) {
            add.lethality += 14;
            add.mpen += 12;
            add.crit += 15;
        }
    },
    Custom_SecondWindPlus: {
        hurt(st, card) {
            if (st.dead || !Mayhem.startEffectCooldown(st, card, 4)) return;
            const stats = Mayhem.statsOf(st);
            if (!stats) return;
            const missing = Math.max(0, stats.hp - st.hp);
            if (missing <= 0) return;
            const total = missing * 0.04;
            for (let i = 1; i <= 4; i++) {
                Mayhem.schedule(st, 0.5 * i, () => Mayhem.healUnit(st, total / 4));
            }
        }
    },
    Custom_ManaForge: {
        eligible: st => !st || st.resource === 'mana',
        stats(st, card, add) {
            add.mp += 450;
            add.haste += 18;
            add.ap += 25;
        }
    },
    Custom_Scrapper: {
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.isChamp) return;
            Mayhem.timedBuff(st, card, 4, stack => ({ ad: stack * 4, as: stack * 5 }), 6);
        }
    },
    Custom_ShieldSpark: {
        mobility(st, card) {
            if (!Mayhem.startEffectCooldown(st, card, 7)) return;
            const stats = Mayhem.statsOf(st);
            if (!stats) return;
            const shield = 70 + 130 * levelFrac(st) + stats.ap * 0.4;
            Mayhem.addShield(st, shield, 2.5);
            const u = Mayhem.unitOf(st);
            if (u) window.World?.augmentFx({ type: 'circle', x: u.x, y: u.y, r: 120, dur: 0.35, color: '#9ee8ff' });
        }
    },
    Custom_BountyHunter: {
        activate(st) { Mayhem.grantGold(st, 400); },
        stats(st, card, add) {
            const stacks = Mayhem.effectState(st, card).stacks || 0;
            if (!stacks) return;
            add.ad += stacks * 4;
            add.ap += stacks * 7;
        },
        takedown(st, card) {
            const state = Mayhem.effectState(st, card);
            state.stacks = (state.stacks || 0) + 1;
            Mayhem.recalcUnit(st);
        }
    },

    // --- 10 Lõi Vàng (Tier 2) ---
    Custom_StormPulse: {
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 6; },
        tick(st, card, unit, units, world) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            if (!world.hitList(unit.team).some(t => t.alive && dist(t, unit) <= 420)) return;
            state.nextAt = Game.time + 6;
            const at = { x: unit.x, y: unit.y };
            world.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 360, dur: 1.0, color: '#6ec8ff' });
            Mayhem.schedule(st, 1.0, w => {
                const src = Mayhem.unitOf(st, w);
                const stats = Mayhem.statsOf(st);
                if (!src || !stats) return;
                const dmg = 60 + 110 * levelFrac(st) + stats.ap * 0.45 + stats.bonusAD * 0.55;
                w.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 360, dur: 0.35, color: '#a8e4ff' });
                for (const target of w.hitList(src.team)) {
                    if (target.alive && dist(target, at) <= 360 + (target.r || 0)) {
                        w.dealDamage(src, target, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
            });
        }
    },
    Custom_VampiricSurge: {
        stats(st, card, add) {
            add.omni += 12;
            if (Mayhem.effectState(st, card).low) {
                add.omni += 12;
                add.as += 20;
            }
        },
        healthChanged(st, card, stats, recalc) {
            const low = !st.dead && st.hp < stats.hp * 0.5;
            const state = Mayhem.effectState(st, card);
            if (!!state.low === low) return;
            state.low = low;
            recalc();
        }
    },
    Custom_SpellbladeOverdrive: {
        spellCast(st, card) {
            if (!Mayhem.startEffectCooldown(st, card, 2)) return;
            Mayhem.armNextHit(st, card, 'chargedUntil', 5);
        },
        attackHit(st, card, target, attack, effects) {
            if (effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            if (!(state.chargedUntil > Game.time)) return;
            state.chargedUntil = 0;
            const src = Mayhem.unitOf(st);
            const stats = Mayhem.statsOf(st);
            if (!src || !stats) return;
            const dmg = stats.baseAD * 1.2 + stats.ap * 0.45;
            window.World?.augmentFx({ type: 'circle', x: target.x, y: target.y, r: 95, dur: 0.25, kind: 'magic', color: '#78d5ff' });
            window.World?.dealDamage(src, target, dmg, 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_CrimsonReaper: {
        damageScale(st, card, target) {
            if (!target?.maxHp) return 1;
            return target.hp < target.maxHp * 0.45 ? 1.18 : 1;
        },
        takedown(st) {
            const stats = Mayhem.statsOf(st);
            if (stats) Mayhem.healUnit(st, stats.hp * 0.15);
        }
    },
    Custom_TempoBreaker: {
        stats(st, card, add) { add.crit += 20; },
        critical(st, card, basic) {
            if (!basic) return;
            for (const key of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, key, 0.75);
            Mayhem.timedBuff(st, card, 2, () => ({ msPct: 20 }));
        }
    },
    Custom_AegisCore: {
        stats(st, card, add) {
            add.hp += 350;
            add.armor += 25;
            add.mr += 25;
        },
        tick(st, card, unit) {
            if (!Mayhem.startEffectCooldown(st, card, 12)) return;
            const stats = Mayhem.statsOf(st);
            if (!stats) return;
            Mayhem.addShield(st, stats.hp * 0.14, 6);
            window.World?.augmentFx({ type: 'circle', x: unit.x, y: unit.y, r: 130, dur: 0.4, color: '#ffd978' });
        }
    },
    Custom_VenomFang: {
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            const cdMap = state.targets ||= new WeakMap();
            if ((cdMap.get(target) || 0) > Game.time) return;
            cdMap.set(target, Game.time + 2);
            const total = 30 + 60 * levelFrac(st) + stats.bonusAD * 0.25 + stats.ap * 0.2;
            Mayhem.addBurn(st, target, total / 3, 3);
            Mayhem.applyResistShred(target, 0.12, 4, 1);
        }
    },
    Custom_MomentumRush: {
        stats(st, card, add) { add.msFlat += 30; },
        mobility(st, card) {
            Mayhem.timedBuff(st, card, 4, () => ({ as: 40, haste: 25 }));
        }
    },
    Custom_ArcaneSurge: {
        spellCast(st, card) {
            Mayhem.timedBuff(st, card, 6, stack => ({ ap: stack * 12, haste: stack * 6 }), 8);
        }
    },
    Custom_ExecutionersPact: {
        stats(st, card, add) {
            add.lethality += 22;
            add.mpen += 18;
        },
        takedown(st, card) {
            for (const key of ['Q', 'W', 'E']) {
                const left = st === Game.st ? Game.cdLeft(key) : Math.max(0, (st.cds[key] || 0) - Game.time);
                if (left > 0) Mayhem.reduceCooldown(st, key, left * 0.35);
            }
            Mayhem.timedBuff(st, card, 3, () => ({ msPct: 35 }));
        }
    },

    // --- 10 Lõi Kim Cương / Lăng Kính (Tier 3) ---
    Custom_SolarNova: {
        spellCast(st, card, key) {
            if (key !== 'R' || !Mayhem.startEffectCooldown(st, card, 18)) return;
            const u0 = Mayhem.unitOf(st);
            if (!u0) return;
            const at = { x: u0.x, y: u0.y };
            window.World?.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 400, dur: 1.25, color: '#ffae42' });
            Mayhem.schedule(st, 1.25, world => {
                const src = Mayhem.unitOf(st, world);
                const s = Mayhem.statsOf(st);
                if (!src || !s) return;
                const dmg = 180 + 240 * levelFrac(st) + s.bonusAD * 0.9 + s.ap * 0.8;
                world.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 400, dur: 0.5, color: '#ffdd66' });
                for (const target of world.hitList(src.team)) {
                    if (target.alive && dist(target, at) <= 400 + (target.r || 0)) {
                        world.dealDamage(src, target, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
                Mayhem.healUnit(st, s.hp * 0.18);
            });
        }
    },
    Custom_PhantomTwin: {
        stats(st, card, add) { add.as += 45; },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.noSplit || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            state.hits = (state.hits || 0) + 1;
            if (state.hits < 3) {
                Mayhem.showAttackStacks(st, state.hits, 3);
                return;
            }
            state.hits = 0;
            for (let i = 1; i <= 2; i++) {
                Mayhem.schedule(st, 0.1 * i, world => {
                    if (!target.alive) return;
                    const src = Mayhem.unitOf(st, world);
                    const stats = Mayhem.statsOf(st);
                    if (!src || !stats) return;
                    world.augmentFx({ type: 'dash', x: src.x, y: src.y, x2: target.x, y2: target.y, dur: 0.18, color: '#d088ff' });
                    world.dealDamage(src, target, stats.ad * 0.55, 'phys', false, false, { attack: 'basic', onHit: true, noSplit: true });
                });
            }
        }
    },
    Custom_ChronoReset: {
        stats(st, card, add) { add.haste += 40; },
        takedown(st) {
            for (const key of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, key);
            const rLeft = st === Game.st ? Game.cdLeft('R') : Math.max(0, (st.cds.R || 0) - Game.time);
            if (rLeft > 0) Mayhem.reduceCooldown(st, 'R', rLeft * 0.5);
            const u = Mayhem.unitOf(st);
            if (u) window.World?.augmentFx({ type: 'circle', x: u.x, y: u.y, r: 190, dur: 0.45, color: '#80f5ff' });
        }
    },
    Custom_TitanFortress: {
        stats(st, card, add) {
            add.hp += 700;
            add.armor += 45;
            add.mr += 45;
        },
        derivedStats(st, card, add) { add.hpMult *= 1.20; },
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || !target?.alive) return;
            if (!Mayhem.startEffectCooldown(st, card, 3)) return;
            const src = Mayhem.unitOf(st);
            if (!src) return;
            window.World?.augmentFx({ type: 'circle', x: target.x, y: target.y, r: 120, dur: 0.3, color: '#8cff9e' });
            window.World?.dealDamage(src, target, stats.hp * 0.04, 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_GlassEmperor: {
        stats(st, card, add) { add.crit += 25; },
        derivedStats(st, card, add) {
            add.apMult *= 1.35;
            add.armor *= 0.5;
            add.mr *= 0.5;
        },
        adMultiplier: () => 1.35
    },
    Custom_VoidSiphon: {
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || !target?.isChamp || !target.alive) return;
            if (!Mayhem.startEffectCooldown(st, card, 5)) return;
            const src = Mayhem.unitOf(st);
            if (!src) return;
            const drain = target.maxHp * 0.05;
            window.World?.augmentFx({ type: 'dash', x: target.x, y: target.y, x2: src.x, y2: src.y, dur: 0.3, color: '#c45cff' });
            window.World?.dealDamage(src, target, drain, 'true', false, false, { augment: true, onHit: false });
            Mayhem.healUnit(st, drain);
        }
    },
    Custom_HyperCrit: {
        stats(st, card, add) {
            add.crit += 40;
            add.critDamage += 45;
        },
        critical(st, card, basic, damage, center) {
            if (!basic || damage <= 0 || !center) return;
            const world = window.World;
            const src = Mayhem.unitOf(st, world);
            if (!world || !src) return;
            world.augmentFx({ type: 'circle', x: center.x, y: center.y, r: 260, dur: 0.3, color: '#ff7b54' });
            for (const target of world.hitList(src.team)) {
                if (target !== center && target.alive && dist(target, center) <= 260 + (target.r || 0)) {
                    world.dealDamage(src, target, damage * 0.45, 'phys', false, true, { augment: true, onHit: false });
                }
            }
        }
    },
    Custom_ImmortalWill: {
        healthChanged(st, card, stats) {
            if (st.dead || st.hp >= stats.hp * 0.30) return;
            if (!Mayhem.startEffectCooldown(st, card, 40)) return;
            Mayhem.addShield(st, stats.hp * 0.65, 5);
            Mayhem.timedBuff(st, card, 6, () => ({ omni: 30, msPct: 40 }));
            const u = Mayhem.unitOf(st);
            if (u) window.World?.augmentFx({ type: 'ult', x: u.x, y: u.y, r: 220, dur: 0.5, color: '#fff08a' });
        },
        death(st, card) { delete Mayhem.effectState(st, card).readyAt; }
    },
    Custom_OverclockedCore: {
        stats(st, card, add) {
            const stacks = Mayhem.effectState(st, card).stacks || 0;
            add.cdrPct += 0.20;
            add.as += 40;
            add.msPct += 20;
            add.ad += stacks * 3;
            add.ap += stacks * 5;
        },
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.stacks || 0) >= 25 || (state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 4;
            state.stacks = Math.min(25, (state.stacks || 0) + 1);
            Mayhem.recalcUnit(st);
        },
        death(st, card) {
            const state = Mayhem.effectState(st, card);
            state.stacks = Math.floor((state.stacks || 0) * 0.5);
            Mayhem.recalcUnit(st);
        }
    },
    Custom_CelestialJudgment: {
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || !target?.isChamp || !target.alive) return;
            if (!Mayhem.startEffectCooldown(st, card, 8)) return;
            const at = { x: target.x, y: target.y };
            window.World?.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 270, dur: 1.25, color: '#ffd066' });
            Mayhem.schedule(st, 1.25, world => {
                const src = Mayhem.unitOf(st, world);
                const s = Mayhem.statsOf(st);
                if (!src || !s) return;
                world.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 270, dur: 0.45, color: '#ff9038' });
                for (const u of world.hitList(src.team)) {
                    if (!u.alive || dist(u, at) > 270 + (u.r || 0)) continue;
                    const missing = Math.max(0, (u.maxHp || 0) - (u.hp || 0));
                    const dmg = 130 + 170 * levelFrac(st) + s.bonusAD * 0.75 + s.ap * 0.70 + missing * 0.06;
                    world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                }
            });
        }
    },

    /* ===== 45 Lõi Tự Chế Mở Rộng (15 Bạc · 15 Vàng · 15 Kim Cương) ===== */

    // --- 15 Lõi Bạc (Tier 1) ---
    Custom_VanguardHeart: {
        stats(st, card, add) {
            add.hp += 280;
            add.tenacity = 100 * (1 - (1 - add.tenacity / 100) * 0.85);
        }
    },
    Custom_Featherweight: {
        stats(st, card, add) {
            add.msPct += 12;
            add.as += 18;
        }
    },
    Custom_ArcaneBolt: {
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic' || !target?.isChamp || !target.alive) return;
            if (!Mayhem.startEffectCooldown(st, card, 4)) return;
            const src = Mayhem.unitOf(st);
            if (!src) return;
            const dmg = 35 + 70 * levelFrac(st) + stats.ap * 0.25;
            window.World?.augmentFx({ type: 'dash', x: src.x, y: src.y, x2: target.x, y2: target.y, dur: 0.2, color: '#99d6ff' });
            window.World?.dealDamage(src, target, dmg, 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_GladiatorGrit: {
        stats(st, card, add) {
            const mult = Mayhem.effectState(st, card).empowered ? 2 : 1;
            add.ad += 14 * mult;
            add.armor += 14 * mult;
        },
        healthChanged(st, card, stats, recalc) {
            const empowered = !st.dead && st.hp < stats.hp * 0.6;
            const state = Mayhem.effectState(st, card);
            if (!!state.empowered === empowered) return;
            state.empowered = empowered;
            recalc();
        }
    },
    Custom_PocketMidas: {
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 10; },
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 10;
            Mayhem.grantGold(st, 45);
        }
    },
    Custom_SwiftStrike: {
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.isChamp) return;
            if (!Mayhem.startEffectCooldown(st, card, 3)) return;
            Mayhem.timedBuff(st, card, 2, () => ({ msPct: 15 }));
        }
    },
    Custom_SpellShielding: {
        spellCast(st, card) {
            if (!Mayhem.startEffectCooldown(st, card, 6)) return;
            const stats = Mayhem.statsOf(st);
            if (!stats) return;
            Mayhem.addShield(st, 45 + 80 * levelFrac(st) + stats.ap * 0.2, 2);
        }
    },
    Custom_HunterMark: {
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.isChamp || !target.alive) return;
            const state = Mayhem.effectState(st, card);
            const cdMap = state.targets ||= new WeakMap();
            if ((cdMap.get(target) || 0) > Game.time) return;
            cdMap.set(target, Game.time + 8);
            const src = Mayhem.unitOf(st);
            if (!src) return;
            const dmg = 50 + 90 * levelFrac(st);
            window.World?.dealDamage(src, target, dmg, 'phys', false, false, { augment: true, onHit: false });
        }
    },
    Custom_Meditation: {
        stats(st, card, add) {
            add.hpregenPct += 100;
            add.mpregenPct += 100;
            add.haste += 15;
        }
    },
    Custom_PiercingShot: {
        stats(st, card, add) {
            add.arpenPct += 10;
            add.mpenPct += 10;
            add.range += 50;
        }
    },
    Custom_BattleRhythm: {
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.noSplit || effects?.augment) return;
            const state = Mayhem.effectState(st, card);
            state.hits = (state.hits || 0) + 1;
            if (state.hits < 3) {
                Mayhem.showAttackStacks(st, state.hits, 3);
                return;
            }
            state.hits = 0;
            Mayhem.healUnit(st, 25 + 60 * levelFrac(st));
        }
    },
    Custom_SparkDash: {
        mobility(st, card) {
            if (!Mayhem.startEffectCooldown(st, card, 5)) return;
            Mayhem.reduceCooldown(st, 'Q', 1);
            Mayhem.reduceCooldown(st, 'W', 1);
        }
    },
    Custom_IronClad: {
        stats(st, card, add) { add.armor += 22; },
        hurt(st, card, damage, src) {
            const attacker = Mayhem.attackerUnit(src);
            if (!attacker?.alive || !Mayhem.startEffectCooldown(st, card, 2)) return;
            const unit = Mayhem.unitOf(st);
            const stats = Mayhem.statsOf(st);
            if (!unit || !stats) return;
            const dmg = 25 + 50 * levelFrac(st) + stats.armor * 0.15;
            window.World?.dealDamage(unit, attacker, dmg, 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_EssenceSip: {
        stats(st, card, add) {
            add.healShieldPower += 10;
            add.ap += 35;
        }
    },
    Custom_FrenziedStart: {
        stats(st, card, add) {
            add.as += 25;
            add.crit += 12;
        }
    },

    // --- 15 Lõi Vàng (Tier 2) ---
    Custom_ThunderChain: {
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.noSplit || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            state.hits = (state.hits || 0) + 1;
            if (state.hits < 3) {
                Mayhem.showAttackStacks(st, state.hits, 3);
                return;
            }
            state.hits = 0;
            const world = window.World;
            const src = Mayhem.unitOf(st, world);
            const stats = Mayhem.statsOf(st);
            if (!world || !src || !stats) return;
            const dmg = 55 + 110 * levelFrac(st) + stats.ap * 0.4 + stats.bonusAD * 0.45;
            const targets = [target, ...world.hitList(src.team)
                .filter(u => u !== target && u.alive && dist(u, target) <= 380)
                .sort((a, b) => dist(a, target) - dist(b, target)).slice(0, 2)];
            let prev = src;
            for (const u of targets) {
                world.augmentFx({ type: 'dash', x: prev.x, y: prev.y, x2: u.x, y2: u.y, dur: 0.22, color: '#ffe47a' });
                world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                prev = u;
            }
        }
    },
    Custom_BerserkerBlood: {
        stats(st, card, add) { add.ad += 20; },
        hurt(st, card) {
            if (st.dead) return;
            Mayhem.timedBuff(st, card, 5, stack => ({ ad: stack * 5, as: stack * 6 }), 8);
        }
    },
    Custom_FrostbiteAura: {
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 2; },
        tick(st, card, unit, units, world) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            const enemies = world.hitList(unit.team).filter(t => t.alive && dist(t, unit) <= 360 + (t.r || 0));
            if (!enemies.length) return;
            state.nextAt = Game.time + 2;
            const stats = Mayhem.statsOf(st);
            const dmg = 30 + 50 * levelFrac(st) + stats.hp * 0.02;
            world.augmentFx({ type: 'circle', x: unit.x, y: unit.y, r: 360, dur: 0.3, color: '#8ce6ff' });
            for (const t of enemies) if (t.alive) world.dealDamage(unit, t, dmg, 'magic', false, true, { augment: true, onHit: false });
        }
    },
    Custom_ManaDetonation: {
        eligible: st => !st || st.resource === 'mana',
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic' || !target?.isChamp || !target.alive) return;
            if (!Mayhem.startEffectCooldown(st, card, 4)) return;
            const world = window.World;
            const src = Mayhem.unitOf(st, world);
            if (!world || !src || stats.mp <= 0) return;
            const dmg = stats.mp * 0.06;
            world.augmentFx({ type: 'circle', x: target.x, y: target.y, r: 240, dur: 0.32, color: '#6ba8ff' });
            for (const u of world.hitList(src.team)) {
                if (u.alive && dist(u, target) <= 240 + (u.r || 0)) {
                    world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                }
            }
        }
    },
    Custom_ShadowStep: {
        stats(st, card, add) { add.lethality += 20; },
        mobility(st, card) {
            if (!Mayhem.startEffectCooldown(st, card, 5)) return;
            Mayhem.armNextHit(st, card, 'armedUntil', 4);
        },
        attackHit(st, card, target, attack, effects) {
            if (effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            if (!(state.armedUntil > Game.time)) return;
            state.armedUntil = 0;
            const src = Mayhem.unitOf(st);
            const stats = Mayhem.statsOf(st);
            if (!src || !stats) return;
            const dmg = 65 + 115 * levelFrac(st) + stats.bonusAD * 0.5;
            window.World?.dealDamage(src, target, dmg, 'phys', false, false, { augment: true, onHit: false });
            Mayhem.healUnit(st, Math.max(0, stats.hp - st.hp) * 0.10);
        }
    },
    Custom_GoldenHarvest: {
        stats(st, card, add) {
            add.hp += (Mayhem.effectState(st, card).stacks || 0) * 50;
        },
        takedown(st, card) {
            Mayhem.grantGold(st, 350);
            const state = Mayhem.effectState(st, card);
            state.stacks = (state.stacks || 0) + 1;
            Mayhem.recalcUnit(st);
        }
    },
    Custom_SpellVortex: {
        stats(st, card, add) {
            add.ap += 35;
            add.omni += 15;
        },
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic' || !target?.isChamp) return;
            if (!Mayhem.startEffectCooldown(st, card, 1.5)) return;
            for (const key of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, key, 0.5);
        }
    },
    Custom_CritOverload: {
        stats(st, card, add) { add.crit += 25; },
        critical(st, card, basic, damage, target) {
            if (!basic || !target?.alive) return;
            const stats = Mayhem.statsOf(st);
            if (!stats) return;
            const total = 40 + 80 * levelFrac(st) + stats.bonusAD * 0.3;
            Mayhem.addBurn(st, target, total / 3, 3);
        }
    },
    Custom_BastionGuard: {
        stats(st, card, add) {
            add.hp += 400;
            add.tenacity = 100 * (1 - (1 - add.tenacity / 100) * 0.75);
            if (Mayhem.effectState(st, card).fortified) {
                add.armor += 40;
                add.mr += 40;
            }
        },
        tick(st, card, unit, units) {
            const count = units.filter(u => u.alive && u.team !== unit.team && dist(u, unit) <= 650).length;
            const fortified = count >= 2;
            const state = Mayhem.effectState(st, card);
            if (!!state.fortified === fortified) return;
            state.fortified = fortified;
            Mayhem.recalcUnit(st);
        }
    },
    Custom_SniperFocus: {
        stats(st, card, add) { add.range += 100; },
        damageScale(st, card, target) {
            const src = Mayhem.unitOf(st);
            if (!src || !target) return 1;
            return dist(src, target) > 550 ? 1.15 : 1;
        }
    },
    Custom_WarDrum: {
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 8; },
        tick(st, card, unit, units) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            if (!units.some(u => u.alive && u.team !== unit.team && dist(u, unit) <= 1100)) return;
            state.nextAt = Game.time + 8;
            Mayhem.timedBuff(st, card, 4, () => ({ as: 30, msPct: 25, ad: 25 }));
            window.World?.augmentFx({ type: 'circle', x: unit.x, y: unit.y, r: 220, dur: 0.4, color: '#ffbe5c' });
        }
    },
    Custom_SoulBurn: {
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic' || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            const cdMap = state.targets ||= new WeakMap();
            if ((cdMap.get(target) || 0) > Game.time) return;
            cdMap.set(target, Game.time + 3);
            Mayhem.addBurn(st, target, (target.maxHp * 0.04) / 4, 4);
        }
    },
    Custom_AdaptiveArmor: {
        stats(st, card, add) {
            add.armor += 20;
            add.mr += 20;
        },
        hurt(st, card) {
            if (st.dead) return;
            Mayhem.timedBuff(st, card, 5, stack => ({ armor: stack * 5, mr: stack * 5 }), 10);
        }
    },
    Custom_DuelistEdge: {
        stats(st, card, add) {
            add.ad += 25;
            add.lifesteal += 15;
        },
        tick(st, card, unit, units) {
            const foes = units.filter(u => u.alive && u.team !== unit.team && dist(u, unit) <= 700);
            Mayhem.effectState(st, card).duelTarget = foes.length === 1 ? foes[0] : null;
        },
        damageScale(st, card, target) {
            return Mayhem.effectState(st, card).duelTarget === target ? 1.16 : 1;
        }
    },
    Custom_RuneEcho: {
        spellCast(st, card) {
            const state = Mayhem.effectState(st, card);
            state.casts = (state.casts || 0) + 1;
            if (state.casts < 3) return;
            state.casts = 0;
            const src0 = Mayhem.unitOf(st);
            if (!src0) return;
            const at = { x: src0.x, y: src0.y };
            window.World?.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 340, dur: 1.0, color: '#9c7dff' });
            Mayhem.schedule(st, 1.0, world => {
                const src = Mayhem.unitOf(st, world);
                const stats = Mayhem.statsOf(st);
                if (!src || !stats) return;
                const dmg = 75 + 135 * levelFrac(st) + stats.ap * 0.6;
                world.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 340, dur: 0.35, color: '#c4b0ff' });
                for (const u of world.hitList(src.team)) {
                    if (u.alive && dist(u, at) <= 340 + (u.r || 0)) {
                        world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
            });
        }
    },

    // --- 15 Lõi Kim Cương / Lăng Kính (Tier 3) ---
    Custom_Godslayer: {
        stats(st, card, add) {
            add.arpenPct += 30;
            add.mpenPct += 30;
        },
        damageScale(st, card, target, stats) {
            if (!target?.isChamp || !target.maxHp || !stats?.hp) return 1;
            return target.maxHp > stats.hp ? 1.20 : 1;
        }
    },
    Custom_SupernovaCore: {
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 8; },
        tick(st, card, unit, units, world) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            if (!world.hitList(unit.team).some(t => t.alive && dist(t, unit) <= 440)) return;
            state.nextAt = Game.time + 8;
            const at = { x: unit.x, y: unit.y };
            world.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 360, dur: 1.2, color: '#ff88e8' });
            Mayhem.schedule(st, 1.2, w => {
                const src = Mayhem.unitOf(st, w);
                const stats = Mayhem.statsOf(st);
                if (!src || !stats) return;
                const dmg = 130 + 170 * levelFrac(st) + stats.ap * 0.65 + stats.bonusAD * 0.70 + stats.hp * 0.045;
                w.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 360, dur: 0.45, color: '#ffc2f5' });
                for (const t of w.hitList(src.team)) {
                    if (t.alive && dist(t, at) <= 360 + (t.r || 0)) {
                        w.dealDamage(src, t, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
            });
        }
    },
    Custom_InfinityBlade: {
        stats(st, card, add) {
            add.ad += 40;
            add.crit += 30;
            add.critDamage += 40;
        }
    },
    Custom_ArchangelAscent: {
        stats(st, card, add) {
            add.ap += 90;
            add.haste += 35;
        },
        derivedStats(st, card, add) {
            if ((Mayhem.effectState(st, card).ascendUntil || 0) > Game.time) add.apMult *= 1.30;
        },
        spellCast(st, card, key) {
            if (key !== 'R' || !Mayhem.startEffectCooldown(st, card, 18)) return;
            Mayhem.effectState(st, card).ascendUntil = Game.time + 10;
            Mayhem.timedBuff(st, card, 10, () => ({ msPct: 30 }));
            const stats = Mayhem.statsOf(st);
            if (stats) Mayhem.healUnit(st, stats.hp * 0.25);
        },
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if (state.ascendUntil && Game.time >= state.ascendUntil) {
                state.ascendUntil = 0;
                Mayhem.recalcUnit(st);
            }
        }
    },
    Custom_JuggernautWrath: {
        stats(st, card, add) {
            add.hp += 1000;
            add.tenacity = 100 * (1 - (1 - add.tenacity / 100) * 0.75);
        },
        derivedStats(st, card, add, base) {
            const totalHp = (base.hp + Stats.growth(base.hpperlevel, st.level) + add.hp) * add.hpMult;
            add.ad += totalHp * 0.04;
        }
    },
    Custom_BloodMoonFrenzy: {
        stats(st, card, add) {
            add.omni += 30;
            add.as += 30;
        },
        takedown(st, card) {
            Mayhem.timedBuff(st, card, 6, () => ({ as: 50, msPct: 45 }));
            const stats = Mayhem.statsOf(st);
            if (stats) Mayhem.healUnit(st, stats.hp * 0.25);
        }
    },
    Custom_LightningGod: {
        stats(st, card, add) { add.as += 50; },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.noSplit || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            state.hits = (state.hits || 0) + 1;
            if (state.hits < 2) {
                Mayhem.showAttackStacks(st, state.hits, 2);
                return;
            }
            state.hits = 0;
            const world = window.World;
            const src = Mayhem.unitOf(st, world);
            const stats = Mayhem.statsOf(st);
            if (!world || !src || !stats) return;
            const dmg = 70 + 120 * levelFrac(st) + stats.bonusAD * 0.45 + stats.ap * 0.45;
            world.augmentFx({ type: 'circle', x: target.x, y: target.y, r: 220, dur: 0.26, color: '#8af0ff' });
            for (const u of world.hitList(src.team)) {
                if (u.alive && dist(u, target) <= 220 + (u.r || 0)) {
                    world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                }
            }
        }
    },
    Custom_DiamondAegis: {
        stats(st, card, add) {
            add.armor += 60;
            add.mr += 60;
            add.healShieldPower += 35;
        },
        tick(st, card, unit) {
            if (!Mayhem.startEffectCooldown(st, card, 10)) return;
            const stats = Mayhem.statsOf(st);
            if (!stats) return;
            Mayhem.addShield(st, stats.hp * 0.22, 5);
            window.World?.augmentFx({ type: 'circle', x: unit.x, y: unit.y, r: 150, dur: 0.45, color: '#9cf5ff' });
        }
    },
    Custom_TimeLord: {
        stats(st, card, add) {
            add.haste += 75;
            add.cdrPct += 0.15;
        },
        spellCast(st, card, key) {
            if (!Mayhem.startEffectCooldown(st, card, 2)) return;
            for (const k of ['Q', 'W', 'E', 'R']) {
                if (k !== key) Mayhem.reduceCooldown(st, k, 1);
            }
        }
    },
    Custom_ChaosCatalyst: {
        stats(st, card, add) {
            add.ad += 35;
            add.ap += 55;
            add.as += 35;
            add.haste += 35;
            add.hp += 350;
            add.msPct += 20;
        }
    },
    Custom_SoulHarvester: {
        activate(st, card) { Mayhem.effectState(st, card).stacks = 2; },
        stats(st, card, add) {
            const stacks = Mayhem.effectState(st, card).stacks ?? 2;
            add.ad += stacks * 12;
            add.ap += stacks * 20;
            add.hp += stacks * 120;
        },
        takedown(st, card) {
            const state = Mayhem.effectState(st, card);
            state.stacks = (state.stacks ?? 2) + 1;
            Mayhem.recalcUnit(st);
            if (!st.dead) Mayhem.augmentVisual(st, card, 'soulGain', st.pos, 115);
        }
    },
    Custom_StarfallBarrage: {
        spellCast(st, card, key) {
            if (key !== 'R' || !Mayhem.startEffectCooldown(st, card, 18)) return;
            for (let i = 0; i < 4; i++) {
                Mayhem.schedule(st, 0.45 * i, world => {
                    const src = Mayhem.unitOf(st, world);
                    if (!src) return;
                    const foe = world.hitList(src.team).filter(u => u.alive && u.isChamp && dist(u, src) <= 650).sort((a, b) => dist(a, src) - dist(b, src))[0];
                    const at = foe ? { x: foe.x, y: foe.y } : { x: src.x, y: src.y };
                    world.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 260, dur: 1.15, color: '#ff9ce6' });
                    Mayhem.schedule(st, 1.15, w => {
                        const u0 = Mayhem.unitOf(st, w);
                        const s = Mayhem.statsOf(st);
                        if (!u0 || !s) return;
                        const dmg = 85 + 105 * levelFrac(st) + s.ap * 0.45 + s.bonusAD * 0.5;
                        w.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 260, dur: 0.35, color: '#ffd0f5' });
                        for (const u of w.hitList(u0.team)) {
                            if (u.alive && dist(u, at) <= 260 + (u.r || 0)) {
                                w.dealDamage(u0, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                            }
                        }
                    });
                });
            }
        }
    },
    Custom_ApexPredator: {
        stats(st, card, add) {
            add.lethality += 35;
            add.mpen += 30;
            add.msPct += 25;
        },
        extraTrueDamage(st, card, target, damage) {
            if (!target?.maxHp) return 0;
            return target.hp < target.maxHp * 0.5 ? damage * 0.25 : 0;
        }
    },
    Custom_PhoenixRebirth: {
        healthChanged(st, card, stats) {
            if (st.dead || st.hp >= stats.hp * 0.20) return;
            if (!Mayhem.startEffectCooldown(st, card, 55)) return;
            const src0 = Mayhem.unitOf(st);
            Mayhem.healUnit(st, stats.hp * 0.35);
            Mayhem.addShield(st, stats.hp * 0.25, 4);
            if (!src0) return;
            const at = { x: src0.x, y: src0.y };
            window.World?.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 360, dur: 1.1, color: '#ff7038' });
            Mayhem.schedule(st, 1.1, world => {
                const src = Mayhem.unitOf(st, world);
                const s = Mayhem.statsOf(st);
                if (!src || !s) return;
                const dmg = 160 + 200 * levelFrac(st) + s.ap * 0.8 + s.bonusAD * 0.8;
                world.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 360, dur: 0.5, color: '#ffad66' });
                for (const u of world.hitList(src.team)) {
                    if (u.alive && dist(u, at) <= 360 + (u.r || 0)) {
                        world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
            });
        },
        death(st, card) { delete Mayhem.effectState(st, card).readyAt; }
    },
    Custom_QuantumStrike: {
        extraTrueDamage: (st, card, target, damage) => damage * 0.08,
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.noSplit || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            state.hits = (state.hits || 0) + 1;
            if (state.hits < 4) {
                Mayhem.showAttackStacks(st, state.hits, 4);
                return;
            }
            state.hits = 0;
            const at = { x: target.x, y: target.y };
            window.World?.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 240, dur: 1.0, color: '#a6ffea' });
            Mayhem.schedule(st, 1.0, world => {
                const src = Mayhem.unitOf(st, world);
                const stats = Mayhem.statsOf(st);
                if (!src || !stats) return;
                const dmg = 90 + 130 * levelFrac(st) + stats.bonusAD * 0.55 + stats.ap * 0.45;
                world.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 240, dur: 0.35, color: '#d4fff5' });
                for (const u of world.hitList(src.team)) {
                    if (u.alive && dist(u, at) <= 240 + (u.r || 0)) {
                        world.dealDamage(src, u, dmg, 'true', false, true, { augment: true, onHit: false });
                    }
                }
            });
        }
    },

    /* ===== 45 Lõi Tự Chế Đợt 3 (15 Bạc · 15 Vàng · 15 Kim Cương) ===== */

    // --- 15 Lõi Bạc (Tier 1) ---
    Custom_SteelPlating: {
        stats(st, card, add) {
            add.armor += 24;
            add.hp += 150;
        }
    },
    Custom_NullMantle: {
        stats(st, card, add) {
            add.mr += 24;
            add.hp += 150;
        }
    },
    Custom_NimbleFeet: {
        stats(st, card, add) {
            add.msFlat += 35;
            add.tenacity = 100 * (1 - (1 - add.tenacity / 100) * 0.85);
        }
    },
    Custom_SparkBlade: {
        attackHit(st, card, target, attack, effects) {
            if (effects?.augment || !target?.alive) return;
            const src = Mayhem.unitOf(st);
            if (!src) return;
            window.World?.dealDamage(src, target, 15 + 30 * levelFrac(st), 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_QuickMend: {
        spellCast(st, card, key) {
            if (key !== 'R' || !Mayhem.startEffectCooldown(st, card, 15)) return;
            const stats = Mayhem.statsOf(st);
            if (!stats) return;
            Mayhem.healUnit(st, Math.max(0, stats.hp - st.hp) * 0.12);
        }
    },
    Custom_LuckyCoin: {
        stats(st, card, add) { add.crit += 10; },
        critical(st, card, basic) {
            if (!basic || !Mayhem.startEffectCooldown(st, card, 2)) return;
            Mayhem.grantGold(st, 15);
        }
    },
    Custom_GaleForce: {
        mobility(st, card) {
            if (!Mayhem.startEffectCooldown(st, card, 4)) return;
            Mayhem.timedBuff(st, card, 2, () => ({ msPct: 25 }));
        }
    },
    Custom_BrutalForce: {
        stats(st, card, add) {
            add.ad += 22;
            add.lethality += 10;
        }
    },
    Custom_MysticFocus: {
        stats(st, card, add) {
            add.ap += 40;
            add.mpen += 12;
        }
    },
    Custom_RelentlessTempo: {
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.isChamp) return;
            Mayhem.timedBuff(st, card, 3, stack => ({ as: stack * 6 }), 5);
        }
    },
    Custom_GuardianPulse: {
        tick(st, card) {
            if (!Mayhem.startEffectCooldown(st, card, 10)) return;
            Mayhem.addShield(st, 60 + 110 * levelFrac(st), 4);
        }
    },
    Custom_SpellHasteMini: {
        stats(st, card, add) {
            add.haste += 22;
            add.msFlat += 15;
        }
    },
    Custom_SerratedFang: {
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic' || !target?.isChamp || !target.alive) return;
            Mayhem.applyResistShred(target, 0.06, 3, 2);
        }
    },
    Custom_LeechTouch: {
        stats(st, card, add) {
            add.lifesteal += 10;
            add.hp += 180;
        }
    },
    Custom_CinderSpark: {
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic' || !target?.isChamp || !target.alive) return;
            const state = Mayhem.effectState(st, card);
            const cdMap = state.targets ||= new WeakMap();
            if ((cdMap.get(target) || 0) > Game.time) return;
            cdMap.set(target, Game.time + 3);
            Mayhem.addBurn(st, target, (25 + 50 * levelFrac(st)) / 3, 3);
        }
    },

    // --- 15 Lõi Vàng (Tier 2) ---
    Custom_TempestStrike: {
        stats(st, card, add) { add.as += 30; },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.noSplit || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            state.hits = (state.hits || 0) + 1;
            if (state.hits < 4) {
                Mayhem.showAttackStacks(st, state.hits, 4);
                return;
            }
            state.hits = 0;
            const world = window.World;
            const src = Mayhem.unitOf(st, world);
            const stats = Mayhem.statsOf(st);
            if (!world || !src || !stats) return;
            const dmg = 65 + 120 * levelFrac(st) + stats.bonusAD * 0.5;
            world.augmentFx({ type: 'circle', x: target.x, y: target.y, r: 250, dur: 0.34, color: '#ffe59c' });
            for (const u of world.hitList(src.team)) {
                if (u.alive && dist(u, target) <= 250 + (u.r || 0)) {
                    world.dealDamage(src, u, dmg, 'phys', false, true, { augment: true, onHit: false });
                }
            }
        }
    },
    Custom_RunicBarrier: {
        stats(st, card, add) { add.ap += 40; },
        spellCast(st, card) {
            if (!Mayhem.startEffectCooldown(st, card, 8)) return;
            const stats = Mayhem.statsOf(st);
            if (!stats) return;
            Mayhem.addShield(st, 80 + 120 * levelFrac(st) + stats.ap * 0.35, 3);
        }
    },
    Custom_Bloodlust: {
        stats(st, card, add) {
            const stacks = Mayhem.effectState(st, card).stacks || 0;
            if (!stacks) return;
            add.omni += stacks * 3;
            add.ad += stacks * 6;
        },
        takedown(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.stacks || 0) >= 8) return;
            state.stacks = (state.stacks || 0) + 1;
            Mayhem.recalcUnit(st);
        }
    },
    Custom_ArcaneBarrage: {
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic' || !target?.isChamp || !target.alive) return;
            if (!Mayhem.startEffectCooldown(st, card, 6)) return;
            const dmg = 30 + 50 * levelFrac(st) + stats.ap * 0.2;
            for (let i = 1; i <= 3; i++) {
                Mayhem.schedule(st, 0.1 * i, world => {
                    if (!target.alive) return;
                    const src = Mayhem.unitOf(st, world);
                    if (!src) return;
                    world.augmentFx({ type: 'dash', x: src.x, y: src.y, x2: target.x, y2: target.y, dur: 0.18, color: '#9ed0ff' });
                    world.dealDamage(src, target, dmg, 'magic', false, false, { augment: true, onHit: false });
                });
            }
        }
    },
    Custom_IronWill: {
        stats(st, card, add) {
            add.armor += 35;
            add.mr += 35;
        },
        tick(st, card) {
            const stats = Mayhem.statsOf(st);
            if (!stats || st.hp >= stats.hp * 0.4) return;
            if (!Mayhem.startEffectCooldown(st, card, 8)) return;
            Mayhem.addShield(st, stats.hp * 0.10, 4);
        }
    },
    Custom_PhantomDash: {
        stats(st, card, add) { add.mobilityHaste += 35; },
        mobility(st, card) {
            Mayhem.timedBuff(st, card, 3, () => ({ crit: 25, msPct: 30 }));
        }
    },
    Custom_RiftShatter: {
        stats(st, card, add) {
            add.arpenPct += 20;
            add.mpenPct += 20;
        },
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic' || !target?.isChamp || !target.alive) return;
            if (!Mayhem.startEffectCooldown(st, card, 4)) return;
            const src = Mayhem.unitOf(st);
            if (!src) return;
            const missing = Math.max(0, (target.maxHp || 0) - (target.hp || 0));
            if (missing > 0) window.World?.dealDamage(src, target, missing * 0.04, 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_OverdriveHaste: {
        stats(st, card, add) { add.haste += 45; },
        spellCast(st, card, key) {
            if (key !== 'R') return;
            for (const k of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, k, 3);
        }
    },
    Custom_VampiricBlade: {
        stats(st, card, add) {
            add.ad += 25;
            add.lifesteal += 18;
        },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.isChamp) return;
            if (!Mayhem.startEffectCooldown(st, card, 3)) return;
            const stats = Mayhem.statsOf(st);
            if (stats) Mayhem.healUnit(st, stats.hp * 0.02);
        }
    },
    Custom_Stormcaller: {
        stats(st, card, add) { add.ap += 45; },
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || !target?.isChamp || !target.alive) return;
            if (!Mayhem.startEffectCooldown(st, card, 6)) return;
            const src = Mayhem.unitOf(st);
            if (!src) return;
            const dmg = 85 + 135 * levelFrac(st) + stats.ap * 0.55;
            window.World?.augmentFx({ type: 'circle', x: target.x, y: target.y, r: 120, dur: 0.28, color: '#fff2a0' });
            window.World?.dealDamage(src, target, dmg, 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_HeavyArmor: {
        stats(st, card, add) { add.hp += 500; },
        derivedStats(st, card, add) {
            const res = Math.max(0, add.armor) + Math.max(0, add.mr);
            add.ad += res * 0.10;
            add.ap += res * 0.10;
        }
    },
    Custom_CritSurge: {
        stats(st, card, add) {
            add.crit += 25;
            add.critDamage += 20;
        },
        critical(st, card, basic) {
            if (!basic) return;
            Mayhem.timedBuff(st, card, 3, stack => ({ as: stack * 15 }), 4);
        }
    },
    Custom_GoldRush: {
        activate(st) { Mayhem.grantGold(st, 800); },
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || !target?.isChamp) return;
            if (!Mayhem.startEffectCooldown(st, card, 4)) return;
            Mayhem.grantGold(st, 25);
        }
    },
    Custom_FrostNova: {
        hurt(st, card) {
            const stats = Mayhem.statsOf(st);
            if (st.dead || !stats || st.hp >= stats.hp * 0.65) return;
            if (!Mayhem.startEffectCooldown(st, card, 14)) return;
            Mayhem.addShield(st, stats.hp * 0.12, 3);
            const src0 = Mayhem.unitOf(st);
            if (!src0) return;
            const at = { x: src0.x, y: src0.y };
            window.World?.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 340, dur: 0.9, color: '#9ef0ff' });
            Mayhem.schedule(st, 0.9, world => {
                const src = Mayhem.unitOf(st, world);
                const s = Mayhem.statsOf(st);
                if (!src || !s) return;
                const dmg = 75 + 115 * levelFrac(st) + s.hp * 0.035;
                world.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 340, dur: 0.35, color: '#d0f8ff' });
                for (const u of world.hitList(src.team)) {
                    if (u.alive && dist(u, at) <= 340 + (u.r || 0)) {
                        world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
            });
        }
    },
    Custom_Spellweave: {
        spellCast(st, card) {
            Mayhem.armNextHit(st, card, 'armedUntil', 4);
        },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment) return;
            const state = Mayhem.effectState(st, card);
            if (!(state.armedUntil > Game.time) || !Mayhem.startEffectCooldown(st, card, 2.5)) return;
            state.armedUntil = 0;
            for (const k of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, k, 1.2);
        }
    },

    // --- 15 Lõi Kim Cương / Lăng Kính (Tier 3) ---
    Custom_DragonHeart: {
        stats(st, card, add) {
            add.hp += 600;
            add.ad += 35;
            add.ap += 55;
        },
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            const cdMap = state.targets ||= new WeakMap();
            if ((cdMap.get(target) || 0) > Game.time) return;
            cdMap.set(target, Game.time + 4);
            const total = 150 + 200 * levelFrac(st);
            for (let i = 1; i <= 3; i++) {
                Mayhem.schedule(st, i, world => {
                    if (!target.alive) return;
                    const src = Mayhem.unitOf(st, world);
                    if (src) world.dealDamage(src, target, total / 3, 'true', false, false, { augment: true, onHit: false });
                });
            }
        }
    },
    Custom_EclipseLord: {
        stats(st, card, add) {
            add.ad += 45;
            add.lethality += 25;
        },
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || !target?.isChamp || !target.alive) return;
            if (!Mayhem.startEffectCooldown(st, card, 5)) return;
            Mayhem.addShield(st, stats.hp * 0.18, 3);
            const src = Mayhem.unitOf(st);
            if (!src) return;
            window.World?.augmentFx({ type: 'circle', x: target.x, y: target.y, r: 140, dur: 0.3, color: '#ffc970' });
            window.World?.dealDamage(src, target, target.maxHp * 0.07, 'phys', false, false, { augment: true, onHit: false });
        }
    },
    Custom_AstralStorm: {
        stats(st, card, add) { add.ap += 65; },
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 5; },
        tick(st, card, unit, units, world) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            const champs = units.filter(u => u.alive && u.team !== unit.team && dist(u, unit) <= 650);
            if (!champs.length) return;
            state.nextAt = Game.time + 5;
            for (let i = 0; i < 3; i++) {
                const target = champs[Math.floor(Math.random() * champs.length)];
                const at = { x: target.x + (Math.random() - 0.5) * 90, y: target.y + (Math.random() - 0.5) * 90 };
                Mayhem.schedule(st, 0.25 * i, w => {
                    w.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 160, dur: 1.1, color: '#9cf5ff' });
                    Mayhem.schedule(st, 1.1, w2 => {
                        const src = Mayhem.unitOf(st, w2);
                        const stats = Mayhem.statsOf(st);
                        if (!src || !stats) return;
                        const dmg = 65 + 95 * levelFrac(st) + stats.ap * 0.40;
                        w2.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 160, dur: 0.3, color: '#d4fcff' });
                        for (const u of w2.hitList(src.team)) {
                            if (u.alive && dist(u, at) <= 160 + (u.r || 0)) {
                                w2.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                            }
                        }
                    });
                });
            }
        }
    },
    Custom_BerserkGod: {
        stats(st, card, add) {
            add.as += 45;
            add.lifesteal += 25;
            const pct = Mayhem.effectState(st, card).missingPct || 0;
            add.ad += pct * 100 * 1.5;
            add.omni += pct * 100 * 0.6;
        },
        healthChanged(st, card, stats, recalc) {
            const raw = st.dead ? 0 : Math.min(0.8, Math.max(0, 1 - st.hp / Math.max(1, stats.hp)));
            const bucket = Math.round(raw * 20) / 20;
            const state = Mayhem.effectState(st, card);
            if (state.missingPct === bucket) return;
            state.missingPct = bucket;
            recalc();
        }
    },
    Custom_RealityRift: {
        mobility(st, card, from, to) {
            if (!Mayhem.startEffectCooldown(st, card, 7)) return;
            const pos = to || (st === Game.st ? st.pos : st);
            const at = { x: pos.x, y: pos.y };
            window.World?.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 280, dur: 1.1, color: '#d480ff' });
            Mayhem.schedule(st, 1.1, world => {
                const src = Mayhem.unitOf(st, world);
                const stats = Mayhem.statsOf(st);
                if (!src || !stats) return;
                const dmg = 110 + 140 * levelFrac(st) + stats.bonusAD * 0.7 + stats.ap * 0.7;
                world.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 280, dur: 0.4, color: '#e8b8ff' });
                for (const u of world.hitList(src.team)) {
                    if (u.alive && dist(u, at) <= 280 + (u.r || 0)) {
                        world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
            });
        }
    },
    Custom_AetherCrown: {
        stats(st, card, add) {
            add.haste += 50;
            add.mpenPct += 25;
        },
        derivedStats(st, card, add) { add.apMult *= 1.25; }
    },
    Custom_ColossusSlam: {
        stats(st, card, add) { add.hp += 900; },
        derivedStats(st, card, add) { add.hpMult *= 1.15; },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.noSplit || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            state.hits = (state.hits || 0) + 1;
            if (state.hits < 3) {
                Mayhem.showAttackStacks(st, state.hits, 3);
                return;
            }
            state.hits = 0;
            const world = window.World;
            const src = Mayhem.unitOf(st, world);
            const stats = Mayhem.statsOf(st);
            if (!world || !src || !stats) return;
            const dmg = stats.hp * 0.06;
            world.augmentFx({ type: 'circle', x: target.x, y: target.y, r: 320, dur: 0.36, color: '#ffd480' });
            for (const u of world.hitList(src.team)) {
                if (u.alive && dist(u, target) <= 320 + (u.r || 0)) {
                    world.dealDamage(src, u, dmg, 'phys', false, true, { augment: true, onHit: false });
                }
            }
        }
    },
    Custom_HyperVelocity: {
        stats(st, card, add) {
            add.msPct += 25;
            add.msFlat += 40;
        },
        derivedStats(st, card, add, base) {
            const ms = (base.movespeed + add.msFlat) * (1 + add.msPct / 100);
            add.ad += ms * 0.10;
            add.ap += ms * 0.15;
        }
    },
    Custom_OmegaCrit: {
        stats(st, card, add) {
            add.crit += 35;
            add.critDamage += 25;
        },
        critical(st, card, basic, damage, target) {
            if (!basic || damage <= 0 || !target?.alive) return;
            const world = window.World;
            const src = Mayhem.unitOf(st, world);
            if (!world || !src) return;
            world.dealDamage(src, target, damage * 0.12, 'true', false, false, { augment: true, onHit: false });
        }
    },
    Custom_AbyssalDrain: {
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 4; },
        tick(st, card, unit, units, world) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            const enemies = world.hitList(unit.team).filter(t => t.alive && dist(t, unit) <= 360 + (t.r || 0));
            if (!enemies.length) return;
            state.nextAt = Game.time + 4;
            world.augmentFx({ type: 'circle', x: unit.x, y: unit.y, r: 360, dur: 0.4, color: '#b466ff' });
            let totalDealt = 0;
            for (const t of enemies) {
                if (!t.alive) continue;
                const dmg = 70 + 100 * levelFrac(st) + (t.maxHp || 0) * 0.035;
                totalDealt += world.dealDamage(unit, t, dmg, 'magic', false, true, { augment: true, onHit: false }) || 0;
            }
            if (totalDealt > 0) Mayhem.healUnit(st, totalDealt * 0.45);
        }
    },
    Custom_ArcaneOverlord: {
        stats(st, card, add) { add.ap += 100; },
        derivedStats(st, card, add) {
            const state = Mayhem.effectState(st, card);
            if ((state.until || 0) > Game.time && state.stacks > 0) add.apMult *= 1 + state.stacks * 0.15;
        },
        spellCast(st, card, key) {
            const state = Mayhem.effectState(st, card);
            state.stacks = Math.min(3, ((state.until || 0) > Game.time ? (state.stacks || 0) : 0) + 1);
            state.until = Game.time + 5;
            Mayhem.recalcUnit(st);
            if (key === 'R') {
                const stats = Mayhem.statsOf(st);
                if (stats) Mayhem.healUnit(st, Math.max(0, stats.hp - st.hp) * 0.15);
            }
        },
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if (state.until && Game.time >= state.until) {
                state.until = 0;
                state.stacks = 0;
                Mayhem.recalcUnit(st);
            }
        }
    },
    Custom_ShadowEmperor: {
        stats(st, card, add) {
            add.lethality += 45;
            add.arpenPct += 30;
        },
        takedown(st, card) {
            Mayhem.timedBuff(st, card, 4, () => ({ msPct: 60 }));
            Mayhem.reduceCooldown(st, 'E');
            const stats = Mayhem.statsOf(st);
            if (stats) Mayhem.healUnit(st, stats.hp * 0.20);
        }
    },
    Custom_StarlightShield: {
        stats(st, card, add) {
            add.hp += 500;
            add.armor += 50;
            add.mr += 50;
        },
        tick(st, card, unit, units, world) {
            if (!Mayhem.startEffectCooldown(st, card, 8)) return;
            const stats = Mayhem.statsOf(st);
            if (!stats) return;
            Mayhem.addShield(st, stats.hp * 0.25, 5);
            const dmg = 100 + 160 * levelFrac(st) + stats.hp * 0.05;
            world.augmentFx({ type: 'circle', x: unit.x, y: unit.y, r: 350, dur: 0.4, color: '#fff3a8' });
            for (const u of world.hitList(unit.team)) {
                if (u.alive && dist(u, unit) <= 350 + (u.r || 0)) {
                    world.dealDamage(unit, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                }
            }
        }
    },
    Custom_InfiniteArsenal: {
        activate(st) { Mayhem.grantGold(st, 1800); },
        derivedStats(st, card, add) { add.apMult *= 1.12; },
        adMultiplier: () => 1.12
    },
    Custom_CataclysmPulse: {
        spellCast(st, card, key) {
            if (key !== 'R' || !Mayhem.startEffectCooldown(st, card, 18)) return;
            const u0 = Mayhem.unitOf(st);
            if (!u0) return;
            const at = { x: u0.x, y: u0.y };
            for (let i = 0; i < 3; i++) {
                Mayhem.schedule(st, 0.7 * i, w0 => {
                    w0.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 400, dur: 1.1, color: '#78f5ff' });
                    Mayhem.schedule(st, 1.1, world => {
                        const src = Mayhem.unitOf(st, world);
                        const s = Mayhem.statsOf(st);
                        if (!src || !s) return;
                        const dmg = 100 + 130 * levelFrac(st) + s.bonusAD * 0.6 + s.ap * 0.6;
                        world.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 400, dur: 0.4, color: '#c4fbff' });
                        for (const u of world.hitList(src.team)) {
                            if (u.alive && dist(u, at) <= 400 + (u.r || 0)) {
                                Mayhem.applyResistShred(u, 0.15, 5, 1);
                                world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                            }
                        }
                    });
                });
            }
        }
    },

    /* ===== 45 Lõi Tự Chế Đợt 4 (15 Bạc · 15 Vàng · 15 Kim Cương) ===== */

    // --- 15 Lõi Bạc (Tier 1) ---
    Custom_BrawlerHands: {
        stats(st, card, add) {
            add.ad += 16;
            add.hp += 160;
        }
    },
    Custom_CrystalLens: {
        stats(st, card, add) {
            add.ap += 32;
            add.crit += 15;
        }
    },
    Custom_WindRunner: {
        stats(st, card, add) {
            add.msFlat += 28;
            add.as += 12;
        }
    },
    Custom_StoneSkin: {
        stats(st, card, add) {
            add.armor += 16;
            add.mr += 16;
            add.hp += 120;
        }
    },
    Custom_VenomTip: {
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            const cdMap = state.targets ||= new WeakMap();
            if ((cdMap.get(target) || 0) > Game.time) return;
            cdMap.set(target, Game.time + 3);
            Mayhem.addBurn(st, target, (20 + 40 * levelFrac(st)) / 3, 3);
        }
    },
    Custom_QuickCharge: {
        eligible: st => !st || st.resource === 'mana',
        stats(st, card, add) {
            add.mp += 350;
            add.mpregenPct += 150;
            add.haste += 12;
        }
    },
    Custom_AmbushStrike: {
        damageScale(st, card, target) {
            if (!target?.maxHp) return 1;
            return target.hp > target.maxHp * 0.8 ? 1.10 : 1;
        }
    },
    Custom_LastStandMini: {
        damageScale(st, card, target, stats) {
            if (!stats?.hp) return 1;
            return st.hp < stats.hp * 0.45 ? 1.12 : 1;
        }
    },
    Custom_SilverBullet: {
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.noSplit || effects?.augment || !target?.isChamp || !target.alive) return;
            const state = Mayhem.effectState(st, card);
            state.hits = (state.hits || 0) + 1;
            if (state.hits < 3) {
                Mayhem.showAttackStacks(st, state.hits, 3);
                return;
            }
            state.hits = 0;
            const src = Mayhem.unitOf(st);
            if (!src) return;
            window.World?.dealDamage(src, target, 25 + 50 * levelFrac(st), 'true', false, false, { augment: true, onHit: false });
        }
    },
    Custom_HealSpark: {
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 12; },
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 12;
            const stats = Mayhem.statsOf(st);
            if (stats) Mayhem.healUnit(st, Math.max(0, stats.hp - st.hp) * 0.06);
        }
    },
    Custom_DashGuard: {
        mobility(st, card) {
            Mayhem.timedBuff(st, card, 3, () => ({ armor: 20, mr: 20 }));
        }
    },
    Custom_SpellCritMini: {
        stats(st, card, add) {
            add.crit += 18;
            add.haste += 18;
        }
    },
    Custom_GoldDigger: {
        activate(st) { Mayhem.grantGold(st, 450); },
        stats(st, card, add) { add.msFlat += 10; }
    },
    Custom_SharpClaws: {
        stats(st, card, add) {
            add.lethality += 18;
            add.as += 10;
        }
    },
    Custom_ArcaneShielding: {
        stats(st, card, add) {
            add.healShieldPower += 15;
            add.mr += 20;
        }
    },

    // --- 15 Lõi Vàng (Tier 2) ---
    Custom_SolarFlare: {
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 7; },
        tick(st, card, unit, units, world) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            if (!world.hitList(unit.team).some(t => t.alive && dist(t, unit) <= 380)) return;
            state.nextAt = Game.time + 7;
            const at = { x: unit.x, y: unit.y };
            world.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 340, dur: 1.0, color: '#ffae42' });
            Mayhem.schedule(st, 1.0, w => {
                const src = Mayhem.unitOf(st, w);
                const stats = Mayhem.statsOf(st);
                if (!src || !stats) return;
                const dmg = 70 + 110 * levelFrac(st) + stats.ap * 0.45 + stats.bonusAD * 0.45;
                w.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 340, dur: 0.35, color: '#ffd080' });
                for (const t of w.hitList(src.team)) {
                    if (!t.alive || dist(t, at) > 340 + (t.r || 0)) continue;
                    w.dealDamage(src, t, dmg, 'magic', false, true, { augment: true, onHit: false });
                    Mayhem.addBurn(st, t, (dmg * 0.30) / 3, 3);
                }
            });
        }
    },
    Custom_ExecutionBlade: {
        stats(st, card, add) {
            add.ad += 30;
            add.lethality += 18;
        },
        damageScale(st, card, target) {
            if (!target?.maxHp) return 1;
            return target.hp < target.maxHp * 0.35 ? 1.20 : 1;
        }
    },
    Custom_ArcaneOverflow: {
        stats(st, card, add) {
            add.ap += 55;
            add.haste += 25;
        },
        spellCast(st, card) {
            if (!Mayhem.startEffectCooldown(st, card, 3)) return;
            const stats = Mayhem.statsOf(st);
            if (stats) Mayhem.healUnit(st, Math.max(0, stats.hp - st.hp) * 0.03);
        }
    },
    Custom_ThornCarapace: {
        stats(st, card, add) {
            add.armor += 45;
            add.hp += 300;
        },
        hurt(st, card, damage, src) {
            const attacker = Mayhem.attackerUnit(src);
            if (!attacker?.alive || !Mayhem.startEffectCooldown(st, card, 1.5)) return;
            const unit = Mayhem.unitOf(st);
            const stats = Mayhem.statsOf(st);
            if (!unit || !stats) return;
            const dmg = 40 + 70 * levelFrac(st) + stats.armor * 0.25;
            window.World?.dealDamage(unit, attacker, dmg, 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_TwinFury: {
        stats(st, card, add) { add.as += 35; },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.isChamp) return;
            Mayhem.timedBuff(st, card, 4, stack => ({ msPct: stack * 4, ad: stack * 5 }), 6);
        }
    },
    Custom_FrostSpear: {
        stats(st, card, add) {
            add.ap += 40;
            add.mpenPct += 18;
        },
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic' || !target?.isChamp || !target.alive) return;
            if (!Mayhem.startEffectCooldown(st, card, 4)) return;
            const src = Mayhem.unitOf(st);
            if (!src) return;
            const dmg = 50 + 100 * levelFrac(st) + stats.ap * 0.30;
            window.World?.augmentFx({ type: 'dash', x: src.x, y: src.y, x2: target.x, y2: target.y, dur: 0.2, color: '#94ecff' });
            window.World?.dealDamage(src, target, dmg, 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_BloodPact: {
        stats(st, card, add) {
            add.hp += 450 + (Mayhem.effectState(st, card).stacks || 0) * 80;
            add.omni += 18;
        },
        takedown(st, card) {
            const state = Mayhem.effectState(st, card);
            state.stacks = (state.stacks || 0) + 1;
            Mayhem.recalcUnit(st);
        }
    },
    Custom_CritAssassin: {
        stats(st, card, add) {
            add.crit += 25;
            add.lethality += 14;
        },
        critical(st, card, basic, damage, target) {
            if (basic && target?.alive) Mayhem.applyResistShred(target, 0.08, 4, 2);
        }
    },
    Custom_BlitzStep: {
        stats(st, card, add) { add.mobilityHaste += 40; },
        mobility(st, card, from, to) {
            if (!Mayhem.startEffectCooldown(st, card, 4)) return;
            const world = window.World;
            const src = Mayhem.unitOf(st, world);
            const stats = Mayhem.statsOf(st);
            if (!world || !src || !stats) return;
            const pos = to || (st === Game.st ? st.pos : st);
            const target = world.hitList(src.team).filter(u => u.alive && dist(u, pos) <= 450).sort((a, b) => dist(a, pos) - dist(b, pos))[0];
            if (!target) return;
            const dmg = 75 + 125 * levelFrac(st) + stats.bonusAD * 0.6 + stats.ap * 0.5;
            world.augmentFx({ type: 'dash', x: pos.x, y: pos.y, x2: target.x, y2: target.y, dur: 0.22, color: '#ffe57a' });
            world.dealDamage(src, target, dmg, 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_SoulBarrier: {
        stats(st, card, add) {
            add.hp += 350;
            add.healShieldPower += 25;
        },
        takedown(st) {
            const stats = Mayhem.statsOf(st);
            if (stats) Mayhem.addShield(st, stats.hp * 0.25, 5);
        }
    },
    Custom_BattleMage: {
        stats(st, card, add) {
            add.ap += 45;
            add.hp += 300;
            add.armor += 25;
            add.mr += 25;
        }
    },
    Custom_QuickSilver: {
        stats(st, card, add) {
            add.msPct += 25;
            add.tenacity = 100 * (1 - (1 - add.tenacity / 100) * 0.65);
            add.as += 25;
        }
    },
    Custom_SpellReaper: {
        damageScale(st, card, target) {
            if (!target?.isChamp || !target.maxHp) return 1;
            return target.hp < target.maxHp * 0.5 ? 1.18 : 1;
        },
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic' || !target?.isChamp || !target.maxHp) return;
            if (target.hp >= target.maxHp * 0.5 || !Mayhem.startEffectCooldown(st, card, 3)) return;
            for (const k of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, k, 1);
        }
    },
    Custom_GildedArmor: {
        activate(st) { Mayhem.grantGold(st, 600); },
        stats(st, card, add) {
            add.armor += 30;
            add.mr += 30;
        },
        takedown(st) { Mayhem.grantGold(st, 250); }
    },
    Custom_FuryBurst: {
        spellCast(st, card, key) {
            if (key !== 'R' || !Mayhem.startEffectCooldown(st, card, 15)) return;
            Mayhem.timedBuff(st, card, 6, () => ({ as: 45, ad: 35, msPct: 25 }));
        }
    },

    // --- 15 Lõi Kim Cương / Lăng Kính (Tier 3) ---
    Custom_VoidEmperor: {
        stats(st, card, add) {
            add.ap += 95;
            add.mpenPct += 35;
        },
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || effects?.attack === 'basic' || !target?.isChamp || !target.alive) return;
            if (!Mayhem.startEffectCooldown(st, card, 4)) return;
            const src = Mayhem.unitOf(st);
            if (!src) return;
            window.World?.augmentFx({ type: 'circle', x: target.x, y: target.y, r: 120, dur: 0.28, color: '#c466ff' });
            window.World?.dealDamage(src, target, target.maxHp * 0.06, 'true', false, false, { augment: true, onHit: false });
        }
    },
    Custom_SunfireTitan: {
        stats(st, card, add) {
            add.hp += 850;
            add.armor += 35;
            add.mr += 35;
        },
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 2.5; },
        tick(st, card, unit, units, world) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            const enemies = world.hitList(unit.team).filter(t => t.alive && dist(t, unit) <= 340 + (t.r || 0));
            if (!enemies.length) return;
            state.nextAt = Game.time + 2.5;
            const stats = Mayhem.statsOf(st);
            const dmg = 50 + 80 * levelFrac(st) + stats.hp * 0.025;
            world.augmentFx({ type: 'circle', x: unit.x, y: unit.y, r: 340, dur: 0.32, color: '#ff8a38' });
            for (const t of enemies) if (t.alive) world.dealDamage(unit, t, dmg, 'magic', false, true, { augment: true, onHit: false });
        }
    },
    Custom_PhantomAssassin: {
        stats(st, card, add) {
            add.ad += 40;
            add.lethality += 28;
            add.msPct += 20;
        },
        mobility(st, card) {
            if (!Mayhem.startEffectCooldown(st, card, 7)) return;
            Mayhem.armNextHit(st, card, 'armedUntil', 4);
        },
        attackHit(st, card, target, attack, effects) {
            if (effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            if (!(state.armedUntil > Game.time)) return;
            state.armedUntil = 0;
            const src = Mayhem.unitOf(st);
            const stats = Mayhem.statsOf(st);
            if (!src || !stats) return;
            const dmg = 110 + 150 * levelFrac(st) + stats.bonusAD * 0.65;
            window.World?.augmentFx({ type: 'circle', x: target.x, y: target.y, r: 120, dur: 0.28, color: '#ff70d8' });
            window.World?.dealDamage(src, target, dmg, 'phys', false, false, { augment: true, onHit: false });
        }
    },
    Custom_CosmicPulse: {
        stats(st, card, add) {
            add.haste += 45;
            add.ap += 55;
        },
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 7; },
        tick(st, card, unit, units, world) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            if (!world.hitList(unit.team).some(t => t.alive && dist(t, unit) <= 440)) return;
            state.nextAt = Game.time + 7;
            const at = { x: unit.x, y: unit.y };
            world.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 360, dur: 1.2, color: '#8af0ff' });
            Mayhem.schedule(st, 1.2, w => {
                const src = Mayhem.unitOf(st, w);
                const stats = Mayhem.statsOf(st);
                if (!src || !stats) return;
                const dmg = 110 + 150 * levelFrac(st) + stats.ap * 0.65;
                w.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 360, dur: 0.4, color: '#ccf8ff' });
                for (const t of w.hitList(src.team)) {
                    if (t.alive && dist(t, at) <= 360 + (t.r || 0)) {
                        w.dealDamage(src, t, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
                Mayhem.healUnit(st, stats.hp * 0.08);
            });
        }
    },
    Custom_BloodlordAscension: {
        stats(st, card, add) {
            add.omni += 35;
            add.hp += 600;
            add.ad += 40;
            add.ap += 60;
        },
        tick(st, card, unit) {
            if (!Mayhem.startEffectCooldown(st, card, 6)) return;
            const stats = Mayhem.statsOf(st);
            if (!stats) return;
            Mayhem.addShield(st, stats.hp * 0.20, 4);
            window.World?.augmentFx({ type: 'circle', x: unit.x, y: unit.y, r: 140, dur: 0.35, color: '#ff5c8a' });
        }
    },
    Custom_ThunderEmperor: {
        stats(st, card, add) {
            add.as += 45;
            add.msPct += 20;
        },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.noSplit || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            state.hits = (state.hits || 0) + 1;
            if (state.hits < 3) {
                Mayhem.showAttackStacks(st, state.hits, 3);
                return;
            }
            state.hits = 0;
            if (!Mayhem.startEffectCooldown(st, card, 3)) return;
            const at = { x: target.x, y: target.y };
            window.World?.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 250, dur: 1.1, color: '#9cf5ff' });
            Mayhem.schedule(st, 1.1, world => {
                const src = Mayhem.unitOf(st, world);
                const stats = Mayhem.statsOf(st);
                if (!src || !stats) return;
                const dmg = 110 + 150 * levelFrac(st) + stats.bonusAD * 0.65 + stats.ap * 0.65;
                world.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 250, dur: 0.35, color: '#d6fcff' });
                for (const u of world.hitList(src.team)) {
                    if (u.alive && dist(u, at) <= 250 + (u.r || 0)) {
                        world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
            });
        }
    },
    Custom_CritGod: {
        stats(st, card, add) {
            add.crit += 45;
            add.critDamage += 40;
            add.as += 20;
        }
    },
    Custom_EternalBastion: {
        stats(st, card, add) {
            add.hp += 800;
            add.armor += 70;
            add.mr += 70;
            add.tenacity = 100 * (1 - (1 - add.tenacity / 100) * 0.65);
        },
        hurt(st, card, damage, src) {
            const attacker = Mayhem.attackerUnit(src);
            if (!attacker?.alive || !Mayhem.startEffectCooldown(st, card, 1.5)) return;
            const unit = Mayhem.unitOf(st);
            const stats = Mayhem.statsOf(st);
            if (!unit || !stats) return;
            const dmg = 60 + 100 * levelFrac(st) + stats.armor * 0.30 + stats.mr * 0.30;
            window.World?.dealDamage(unit, attacker, dmg, 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_ChronoEmperor: {
        stats(st, card, add) {
            add.haste += 85;
            add.cdrPct += 0.20;
        },
        spellCast(st, card, key) {
            if (key !== 'R' || !Mayhem.startEffectCooldown(st, card, 15)) return;
            for (const k of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, k);
            Mayhem.timedBuff(st, card, 5, () => ({ msPct: 40 }));
        }
    },
    Custom_GoldEmperor: {
        activate(st, card) {
            Mayhem.grantGold(st, 2200);
            Mayhem.effectState(st, card).nextAt = Game.time + 10;
        },
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 10;
            Mayhem.grantGold(st, 80);
        },
        derivedStats(st, card, add) { add.apMult *= 1.08; },
        adMultiplier: () => 1.08
    },
    Custom_Starbreaker: {
        stats(st, card, add) {
            add.ad += 35;
            add.arpenPct += 25;
        },
        extraTrueDamage: (st, card, target, damage) => target?.isChamp ? damage * 0.10 : 0
    },
    Custom_FrostEmpress: {
        stats(st, card, add) {
            add.ap += 70;
            add.hp += 400;
        },
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 7; },
        tick(st, card, unit, units, world) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            if (!world.hitList(unit.team).some(t => t.alive && dist(t, unit) <= 440)) return;
            state.nextAt = Game.time + 7;
            const at = { x: unit.x, y: unit.y };
            world.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 360, dur: 1.2, color: '#9cf4ff' });
            Mayhem.schedule(st, 1.2, w => {
                const src = Mayhem.unitOf(st, w);
                const stats = Mayhem.statsOf(st);
                if (!src || !stats) return;
                const dmg = 120 + 160 * levelFrac(st) + stats.ap * 0.70;
                w.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 360, dur: 0.42, color: '#d4fcff' });
                for (const t of w.hitList(src.team)) {
                    if (t.alive && dist(t, at) <= 360 + (t.r || 0)) {
                        w.dealDamage(src, t, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
                Mayhem.addShield(st, stats.hp * 0.16, 4);
            });
        }
    },
    Custom_FuryIncarnate: {
        stats(st, card, add) {
            add.as += 40;
            add.lifesteal += 18;
        },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment) return;
            Mayhem.timedBuff(st, card, 4, stack => ({ ad: stack * 5, as: stack * 6 }), 8);
        }
    },
    Custom_SoulReaver: {
        takedown(st, card, victim) {
            const stats = Mayhem.statsOf(st);
            if (!stats) return;
            Mayhem.healUnit(st, stats.hp * 0.25);
            if (!victim) return;
            const pos = victim.pos || victim;
            const at = { x: pos.x, y: pos.y };
            window.World?.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 340, dur: 1.15, color: '#d478ff' });
            Mayhem.schedule(st, 1.15, world => {
                const src = Mayhem.unitOf(st, world);
                const s = Mayhem.statsOf(st);
                if (!src || !s) return;
                const dmg = 160 + 200 * levelFrac(st) + s.bonusAD * 0.8 + s.ap * 0.8;
                world.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 340, dur: 0.45, color: '#eec2ff' });
                for (const u of world.hitList(src.team)) {
                    if (u.alive && dist(u, at) <= 340 + (u.r || 0)) {
                        world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
            });
        }
    },
    Custom_OmniForce: {
        stats(st, card, add) { add.msPct += 15; },
        derivedStats(st, card, add) {
            add.hpMult *= 1.15;
            add.apMult *= 1.15;
            add.asMult *= 1.15;
        },
        adMultiplier: () => 1.15
    },
    Custom_QuestBladePolisher: {
        activate(st, card) { questSyncBuff(st, card, 0, 22, '+22 SMCK, +10% Xuyên Giáp', false); },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || !target?.isChamp || effects?.augment) return;
            questAdvance(st, card, 1, 22, '+22 SMCK, +10% Xuyên Giáp');
        },
        stats(st, card, add) { if (questDone(st, card)) { add.ad += 22; add.arpenPct += 10; } }
    },
    Custom_QuestSparkCollector: {
        activate(st, card) { questSyncBuff(st, card, 0, 20, '+38 SMPT, +18 Hồi Chiêu', false); },
        spellCast(st, card) { questAdvance(st, card, 1, 20, '+38 SMPT, +18 Hồi Chiêu'); },
        stats(st, card, add) { if (questDone(st, card)) { add.ap += 38; add.haste += 18; } }
    },
    Custom_QuestMarathoner: {
        activate(st, card) { questSyncBuff(st, card, 0, 12000, '+28 Tốc Chạy, +18% Tốc Đánh', false); },
        tick(st, card, unit) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            if (state.lx !== undefined) {
                const d = Math.hypot(unit.x - state.lx, unit.y - state.ly);
                if (d > 2 && d < 500) questAdvance(st, card, d, 12000, '+28 Tốc Chạy, +18% Tốc Đánh');
            }
            state.lx = unit.x; state.ly = unit.y;
        },
        stats(st, card, add) { if (questDone(st, card)) { add.msFlat += 28; add.as += 18; } }
    },
    Custom_QuestIronWall: {
        activate(st, card) { questSyncBuff(st, card, 0, 3000, '+320 Máu, +22 Giáp/KP', false); },
        hurt(st, card, damage) { questAdvance(st, card, damage, 3000, '+320 Máu, +22 Giáp/KP'); },
        stats(st, card, add) { if (questDone(st, card)) { add.hp += 320; add.armor += 22; add.mr += 22; } }
    },
    Custom_QuestCritInitiate: {
        activate(st, card) { questSyncBuff(st, card, 0, 16, '+25% Chí Mạng, +15% ST Chí Mạng', false); },
        critical(st, card) { questAdvance(st, card, 1, 16, '+25% Chí Mạng, +15% ST Chí Mạng'); },
        stats(st, card, add) {
            add.crit += 10;
            if (questDone(st, card)) { add.crit += 25; add.critDamage += 15; }
        }
    },
    Custom_QuestCoinScavenger: {
        activate(st, card) {
            Mayhem.effectState(st, card).baseGold = st.totalGold || 0;
            questSyncBuff(st, card, 0, 2200, '+700 Vàng, +15 SMCK, +25 SMPT', false);
        },
        tick(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            const earned = Math.max(0, (st.totalGold || 0) - (state.baseGold || 0));
            const delta = earned - (state.questProgress || 0);
            if (delta > 0) questAdvance(st, card, delta, 2200, '+700 Vàng, +15 SMCK, +25 SMPT', () => Mayhem.grantGold(st, 700));
        },
        stats(st, card, add) { if (questDone(st, card)) { add.ad += 15; add.ap += 25; } }
    },
    Custom_QuestDashAcrobat: {
        activate(st, card) { questSyncBuff(st, card, 0, 14, '+28 Hồi Lướt, +10% Tốc Chạy', false); },
        mobility(st, card) { questAdvance(st, card, 1, 14, '+28 Hồi Lướt, +10% Tốc Chạy'); },
        stats(st, card, add) { if (questDone(st, card)) { add.mobilityHaste += 28; add.msPct += 10; } }
    },
    Custom_QuestMinionButcher: {
        activate(st, card) {
            Mayhem.effectState(st, card).baseCs = st.cs || 0;
            questSyncBuff(st, card, 0, 22, '+240 Máu, +16 SMCK, +8% Hút Máu', false);
        },
        tick(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            const gained = Math.max(0, (st.cs || 0) - (state.baseCs || 0));
            const delta = gained - (state.questProgress || 0);
            if (delta > 0) questAdvance(st, card, delta, 22, '+240 Máu, +16 SMCK, +8% Hút Máu');
        },
        stats(st, card, add) { if (questDone(st, card)) { add.hp += 240; add.ad += 16; add.lifesteal += 8; } }
    },
    Custom_QuestSurvivor: {
        activate(st, card) {
            Mayhem.effectState(st, card).lastT = Game.time;
            questSyncBuff(st, card, 0, 90, '+300 Máu, +18 Giáp/KP, +15% Kháng CC', false);
        },
        tick(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            const dt = Math.max(0, Game.time - (state.lastT ?? Game.time));
            state.lastT = Game.time;
            if (dt > 0 && dt < 2) questAdvance(st, card, dt, 90, '+300 Máu, +18 Giáp/KP, +15% Kháng CC');
        },
        death(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            state.questProgress = 0; state.questShown = -1;
            questSyncBuff(st, card, 0, 90, '+300 Máu, +18 Giáp/KP, +15% Kháng CC', false);
        },
        stats(st, card, add) {
            if (!questDone(st, card)) return;
            add.hp += 300; add.armor += 18; add.mr += 18;
            add.tenacity = 100 * (1 - (1 - add.tenacity / 100) * 0.85);
        }
    },
    Custom_QuestFirstBloodHunter: {
        activate(st, card) { questSyncBuff(st, card, 0, 3, '+20 SMCK, +32 SMPT, +12% Tốc Đánh', false); },
        takedown(st, card) { questAdvance(st, card, 1, 3, '+20 SMCK, +32 SMPT, +12% Tốc Đánh'); },
        stats(st, card, add) { if (questDone(st, card)) { add.ad += 20; add.ap += 32; add.as += 12; } }
    },
    Custom_QuestBrawlDamage: {
        activate(st, card) { questSyncBuff(st, card, 0, 4500, '+18 Sát Lực, +12 Xuyên KP', false); },
        damageDealt(st, card, target, damage) {
            if (target?.isChamp && damage > 0) questAdvance(st, card, damage, 4500, '+18 Sát Lực, +12 Xuyên KP');
        },
        stats(st, card, add) { if (questDone(st, card)) { add.lethality += 18; add.mpen += 12; } }
    },
    Custom_QuestLevelSprinter: {
        activate(st, card) {
            Mayhem.effectState(st, card).baseLvl = st.level || 1;
            questSyncBuff(st, card, 0, 3, '+200 Máu, +15 Hồi Chiêu, +15% Tốc Đánh', false);
        },
        tick(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            const gained = Math.max(0, (st.level || 1) - (state.baseLvl || 1));
            const delta = gained - (state.questProgress || 0);
            if (delta > 0) questAdvance(st, card, delta, 3, '+200 Máu, +15 Hồi Chiêu, +15% Tốc Đánh');
        },
        stats(st, card, add) { if (questDone(st, card)) { add.hp += 200; add.haste += 15; add.as += 15; } }
    },
    Custom_LuckyDice: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 10;
            const rolls = [{ ad: 22 }, { ap: 35 }, { as: 22, msPct: 10 }, { armor: 22, mr: 22 }];
            const picked = rolls[Math.floor(Math.random() * rolls.length)];
            Mayhem.timedBuff(st, card, 8, () => picked);
        }
    },
    Custom_BronzePendulum: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            const phase = Math.floor(Game.time / 6) % 2;
            if (state.phase === phase) return;
            state.phase = phase;
            Mayhem.timedBuff(st, card, 6.2, () => phase === 0 ? { ad: 18, ap: 28 } : { armor: 22, mr: 22 });
        }
    },
    Custom_SentryStance: {
        tick(st, card, unit) {
            const state = Mayhem.effectState(st, card);
            const moved = state.lx !== undefined && Math.hypot(unit.x - state.lx, unit.y - state.ly) > 8;
            state.lx = unit.x; state.ly = unit.y;
            const prev = state.active;
            if (moved) { state.stillSince = Game.time; }
            else if (state.stillSince === undefined) { state.stillSince = Game.time; }
            if (Game.time - state.stillSince >= 1.5) state.until = Game.time + 1.5;
            state.active = (state.until || 0) > Game.time;
            if (state.active !== prev) Mayhem.recalcUnit(st);
        },
        stats(st, card, add) {
            if (!Mayhem.effectState(st, card).active) return;
            add.range += 45; add.armor += 18; add.mr += 18;
        }
    },
    Custom_LoneWolfSilver: {
        tick(st, card, unit, units) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 0.5;
            const alone = !units.some(u => u !== unit && u.alive && u.team === unit.team && dist(u, unit) <= 580);
            if (state.alone !== alone) { state.alone = alone; Mayhem.recalcUnit(st); }
        },
        stats(st, card, add) {
            if (!Mayhem.effectState(st, card).alone) return;
            add.ad += 18; add.ap += 28; add.omni += 8;
        }
    },
    Custom_PackTactics: {
        tick(st, card, unit, units) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 0.5;
            const count = Math.min(4, units.filter(u => u !== unit && u.alive && u.team === unit.team && dist(u, unit) <= 650).length);
            if (state.count !== count) { state.count = count; Mayhem.recalcUnit(st); }
        },
        stats(st, card, add) {
            const c = Mayhem.effectState(st, card).count || 0;
            if (!c) return;
            add.armor += c * 7; add.mr += c * 7; add.as += c * 5;
        }
    },
    Custom_StingyPouch: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            const tier = Math.min(6, Math.floor((st.gold || 0) / 300));
            if (state.tier !== tier) { state.tier = tier; Mayhem.recalcUnit(st); }
        },
        stats(st, card, add) {
            const tier = Math.min(6, Math.floor((st.gold || 0) / 300));
            add.ad += tier * 4; add.ap += tier * 6;
        }
    },
    Custom_FourthChime: {
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            state.hits = (state.hits || 0) + 1;
            if (state.hits < 4) {
                Mayhem.showAttackStacks(st, state.hits, 4);
                return;
            }
            state.hits = 0;
            const src = Mayhem.unitOf(st), stats = Mayhem.statsOf(st);
            if (!src || !stats) return;
            const dmg = 45 + 65 * levelFrac(st) + stats.bonusAD * 0.35;
            window.World?.dealDamage(src, target, dmg, 'magic', false, false, { augment: true, onHit: false });
            for (const k of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, k, 0.6);
        }
    },
    Custom_StepCharge: {
        tick(st, card, unit) {
            const state = Mayhem.effectState(st, card);
            if (state.lx !== undefined && !state.charged) {
                const d = Math.hypot(unit.x - state.lx, unit.y - state.ly);
                if (d > 1 && d < 450) {
                    state.dist = (state.dist || 0) + d;
                    if (state.dist >= 1000) {
                        state.dist = 0;
                        state.charged = true;
                        Mayhem.queueVisual('armed', st.pos, 122);
                    }
                }
            }
            state.lx = unit.x; state.ly = unit.y;
        },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            if (!state.charged) return;
            state.charged = false;
            const src = Mayhem.unitOf(st);
            if (!src) return;
            window.World?.dealDamage(src, target, 45 + 70 * levelFrac(st), 'magic', false, false, { augment: true, onHit: false });
            Mayhem.healUnit(st, 40 + 50 * levelFrac(st));
        }
    },
    Custom_MirrorShard: {
        hurt(st, card, damage) {
            if (damage <= 0) return;
            const state = Mayhem.effectState(st, card);
            const cap = 100 + 120 * levelFrac(st);
            if ((state.until || 0) <= Game.time) state.stored = 0;
            state.stored = Math.min(cap, (state.stored || 0) + damage * 0.18);
            state.until = Game.time + 3;
        },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            if (!state.stored || state.stored < 10 || (state.until || 0) <= Game.time) return;
            if (!Mayhem.startEffectCooldown(st, card, 4)) return;
            const dmg = state.stored; state.stored = 0;
            const src = Mayhem.unitOf(st);
            if (src) window.World?.dealDamage(src, target, dmg, 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_PaperKnife: {
        stats(st, card, add) { add.ad += 24; add.lethality += 12; },
        derivedStats(st, card, add) { add.hpMult *= 0.90; }
    },
    Custom_TurtleShell: {
        stats(st, card, add) { add.msPct -= 6; add.hp += 340; add.armor += 24; add.mr += 24; }
    },
    Custom_CloseQuarters: {
        stats(st, card, add) { add.hp += 100; },
        damageScale(st, card, target) {
            const u = Mayhem.unitOf(st);
            return u && target?.isChamp && dist(u, target) <= 300 ? 1.07 : 1;
        }
    },
    Custom_LongShotSilver: {
        stats(st, card, add) { add.range += 35; },
        damageScale(st, card, target) {
            const u = Mayhem.unitOf(st);
            return u && target?.isChamp && dist(u, target) >= 460 ? 1.07 : 1;
        }
    },
    Custom_OddSpell: {
        spellCast(st, card) {
            const state = Mayhem.effectState(st, card);
            state.casts = (state.casts || 0) + 1;
            if (state.casts < 3) return;
            state.casts = 0;
            if (!Mayhem.startEffectCooldown(st, card, 5)) return;
            const stats = Mayhem.statsOf(st);
            Mayhem.addShield(st, 75 + 105 * levelFrac(st) + (stats?.ap || 0) * 0.35, 2.5);
        }
    },
    Custom_MoonWax: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            const phase = Math.floor(Game.time / 8) % 2;
            if (state.phase === phase) return;
            state.phase = phase;
            Mayhem.timedBuff(st, card, 8.2, () => phase === 0 ? { msPct: 12, lethality: 10 } : { ap: 32, omni: 10 });
        }
    },
    Custom_BountyMarkSilver: {
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || !target?.isChamp || effects?.augment) return;
            const state = Mayhem.effectState(st, card);
            state.perTarget ||= new WeakMap();
            if ((state.perTarget.get(target) || 0) > Game.time) return;
            state.perTarget.set(target, Game.time + 15);
            const src = Mayhem.unitOf(st);
            if (src) window.World?.dealDamage(src, target, 40 + 55 * levelFrac(st), 'magic', false, false, { augment: true, onHit: false });
            Mayhem.grantGold(st, 35);
        }
    },
    Custom_OvercritEdge: {
        stats(st, card, add) { add.crit += 15; },
        derivedStats(st, card, add) {
            const mult = st.champ?.id === 'Yasuo' ? 2 : 1;
            const excess = Math.max(0, add.crit * mult - 100);
            add.lethality += Math.min(35, excess * 0.5);
            add.as += Math.min(42, excess * 0.6);
        }
    },
    Custom_HasteToArmor: {
        stats(st, card, add) { add.haste += 12; },
        derivedStats(st, card, add) {
            const bonus = Math.min(35, Math.max(0, add.haste) * 0.30);
            add.armor += bonus; add.mr += bonus;
        }
    },
    Custom_VengefulGrit: {
        healthChanged(st, card, stats, recalc) {
            const state = Mayhem.effectState(st, card);
            const missing = stats?.hp ? Math.min(8, Math.floor((1 - st.hp / stats.hp) * 10)) : 0;
            if (state.tier !== missing) { state.tier = missing; recalc(); }
        },
        stats(st, card, add) {
            const tier = Mayhem.effectState(st, card).tier || 0;
            add.hp += 120; add.armor += tier * 3.5; add.mr += tier * 3.5;
        }
    },
    Custom_HealthyOpening: {
        healthChanged(st, card, stats, recalc) {
            const state = Mayhem.effectState(st, card);
            const high = Boolean(stats?.hp && st.hp / stats.hp >= 0.75);
            if (state.high !== high) { state.high = high; recalc(); }
        },
        stats(st, card, add) {
            if (!Mayhem.effectState(st, card).high) return;
            add.ad += 16; add.ap += 26; add.as += 15;
        }
    },
    Custom_PocketAnvil: {
        activate(st) { grantAnvil(st, 1); },
        stats(st, card, add) { add.hp += 120; }
    },
    Custom_TrapMineSilver: {
        mobility(st, card, from) {
            if (!from || !Mayhem.startEffectCooldown(st, card, 6)) return;
            const at = { x: from.x, y: from.y };
            delayedBlast(st, at, 200, 1.05, '#a8d6f0', '#e3f5ff',
                s => 60 + 85 * levelFrac(st) + s.bonusAD * 0.45 + s.ap * 0.45, 'magic');
        }
    },
    Custom_EchoStep: {
        tick(st, card, unit) {
            const state = Mayhem.effectState(st, card);
            if (state.lx !== undefined) {
                const d = Math.hypot(unit.x - state.lx, unit.y - state.ly);
                if (d > 1 && d < 450) {
                    state.dist = (state.dist || 0) + d;
                    if (state.dist >= 1400) {
                        state.dist -= 1400;
                        for (const k of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, k, 1.2);
                        Mayhem.timedBuff(st, card, 2, () => ({ msPct: 10 }));
                    }
                }
            }
            state.lx = unit.x; state.ly = unit.y;
        }
    },
    Custom_RustyChain: {
        stats(st, card, add) { add.as += 10; },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            Mayhem.applyResistShred(target, 0.04, 4, 4);
        }
    },
    Custom_BloodCoin: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 8;
            if (st.hp > 60) st.hp = Math.max(1, st.hp * 0.96);
            Mayhem.grantGold(st, 40);
            Mayhem.timedBuff(st, card, 5, () => ({ ad: 12, ap: 18 }));
        }
    },
    Custom_WindChime: {
        stats(st, card, add) { add.msPct += 10; add.healShieldPower += 12; },
        healthChanged(st, card) {
            const state = Mayhem.effectState(st, card);
            if (state.lastHp !== undefined && st.hp - state.lastHp >= 50 && Mayhem.startEffectCooldown(st, card, 4)) {
                Mayhem.timedBuff(st, card, 3, () => ({ as: 15 }));
            }
            state.lastHp = st.hp;
        }
    },
    Custom_CounterSpark: {
        hurt(st, card) {
            const stats = Mayhem.statsOf(st);
            if (!stats?.hp || st.hp / stats.hp > 0.40) return;
            if (!Mayhem.startEffectCooldown(st, card, 18)) return;
            Mayhem.addShield(st, 90 + 120 * levelFrac(st), 3);
            Mayhem.timedBuff(st, card, 3, () => ({ msPct: 18 }));
        }
    },
    Custom_DuelistTax: {
        damageDealt(st, card, target, damage, stats, effects) {
            if (!target?.isChamp || effects?.augment || !target.alive) return;
            const unit = Mayhem.unitOf(st), world = window.World;
            if (!unit || !world) return;
            const foes = world.hitList(unit.team).filter(u => u.isChamp && u.alive && u !== target);
            if (foes.some(f => dist(f, target) <= 450)) return;
            if (!Mayhem.startEffectCooldown(st, card, 5)) return;
            world.dealDamage(unit, target, 50 + 70 * levelFrac(st), 'phys', false, false, { augment: true, onHit: false });
        }
    },
    Custom_SpellSip: {
        spellCast(st, card) {
            if (!Mayhem.startEffectCooldown(st, card, 2)) return;
            Mayhem.healUnit(st, 25 + 40 * levelFrac(st));
            Mayhem.timedBuff(st, card, 4, stack => ({ haste: stack * 8 }), 3);
        }
    },
    Custom_GlassPebble: {
        stats(st, card, add) { add.ap += 20; },
        derivedStats(st, card, add) {
            if (add.armor <= 0) return;
            const conv = add.armor * 0.30;
            add.armor -= conv;
            add.ap += conv * 1.2;
        }
    },
    Custom_HeavyGlove: {
        stats(st, card, add) { add.ad += 24; },
        derivedStats(st, card, add) { add.asMult *= 0.88; },
        attackProc: st => 20 + 35 * levelFrac(st)
    },
    Custom_NimbleGambler: {
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || !target?.isChamp || effects?.augment) return;
            if (Math.random() >= 0.22 || !Mayhem.startEffectCooldown(st, card, 4)) return;
            Mayhem.healUnit(st, 40 + 55 * levelFrac(st));
            Mayhem.grantGold(st, 25);
            Mayhem.timedBuff(st, card, 2, () => ({ msPct: 20 }));
        }
    },
    Custom_SlowBurner: {
        stats(st, card, add) { add.ap += 10; },
        damageDealt(st, card, target, damage, stats, effects) {
            if (!target?.alive || effects?.augment || !Mayhem.startEffectCooldown(st, card, 5)) return;
            Mayhem.addBurn(st, target, 14 + 18 * levelFrac(st), 3);
        }
    },
    Custom_TenacityForce: {
        stats(st, card, add) { add.tenacity = 100 * (1 - (1 - add.tenacity / 100) * 0.80); },
        derivedStats(st, card, add) {
            const bonus = Math.min(25, Math.max(0, add.tenacity) * 0.50);
            add.ad += bonus; add.ap += bonus;
        }
    },
    Custom_FountainBlessing: {
        tick(st, card, unit) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 1;
            const f = st === Game.st ? FOUNTAIN : st.fountain;
            if (f && dist(unit, f) <= 1350) {
                Mayhem.timedBuff(st, card, 14, () => ({ msPct: 22, ad: 15, ap: 24 }));
            }
        }
    },
    Custom_ScrapShield: {
        stats(st, card, add) { add.hp += 80; },
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            const cur = (st.cs || 0) + (st.kills || 0) + (st.assists || 0);
            if (state.last !== undefined && cur > state.last && Mayhem.startEffectCooldown(st, card, 4)) {
                Mayhem.addShield(st, 55 + 75 * levelFrac(st), 3.5);
            }
            state.last = cur;
        }
    },
    Custom_ItemSpark: {
        stats(st, card, add) {
            const n = Math.min(6, (st.items || []).filter(Boolean).length);
            add.ad += n * 4; add.ap += n * 6; add.hp += n * 30;
        }
    },
    Custom_ComebackHeart: {
        death(st, card) {
            const state = Mayhem.effectState(st, card);
            state.stacks = Math.min(6, (state.stacks || 0) + 1);
            Mayhem.recalcUnit(st);
        },
        stats(st, card, add) {
            const s = Mayhem.effectState(st, card).stacks || 0;
            add.hp += s * 60; add.ad += s * 4; add.ap += s * 6;
        }
    },
    Custom_QuestExecutioner: {
        activate(st, card) { questSyncBuff(st, card, 0, 5, '+40 SMCK, +18 Sát Lực, +10% Trảm', false); },
        takedown(st, card) { questAdvance(st, card, 1, 5, '+40 SMCK, +18 Sát Lực, +10% Trảm'); },
        stats(st, card, add) { if (questDone(st, card)) { add.ad += 40; add.lethality += 18; } },
        damageScale(st, card, target) {
            if (!questDone(st, card) || !target?.alive) return 1;
            const maxHp = target.isPlayer ? Game.s.hp : (target.s?.hp || target.maxHp || 1);
            return target.hp / maxHp < 0.40 ? 1.10 : 1;
        }
    },
    Custom_QuestArchmage: {
        activate(st, card) { questSyncBuff(st, card, 0, 35, '+75 SMPT, +30 Hồi Chiêu, +14% Xuyên KP', false); },
        spellCast(st, card) { questAdvance(st, card, 1, 35, '+75 SMPT, +30 Hồi Chiêu, +14% Xuyên KP'); },
        stats(st, card, add) { if (questDone(st, card)) { add.ap += 75; add.haste += 30; add.mpenPct += 14; } }
    },
    Custom_QuestJuggernaut: {
        activate(st, card) { questSyncBuff(st, card, 0, 6500, '+700 Máu, +38 Giáp/KP, Hồi Máu 8s', false); },
        hurt(st, card, damage) { questAdvance(st, card, damage, 6500, '+700 Máu, +38 Giáp/KP, Hồi Máu 8s'); },
        tick(st, card) {
            if (!questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            if ((state.nextHeal || 0) > Game.time) return;
            state.nextHeal = Game.time + 8;
            const stats = Mayhem.statsOf(st);
            if (stats?.hp) Mayhem.healUnit(st, Math.max(0, stats.hp - st.hp) * 0.05);
        },
        stats(st, card, add) { if (questDone(st, card)) { add.hp += 700; add.armor += 38; add.mr += 38; } }
    },
    Custom_QuestBladeMaster: {
        activate(st, card) { questSyncBuff(st, card, 0, 40, '+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh', false); },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || !target?.isChamp || effects?.augment) return;
            questAdvance(st, card, 1, 40, '+45% Tốc Đánh, +28 SMCK, Trên Đòn Đánh');
        },
        stats(st, card, add) { if (questDone(st, card)) { add.as += 45; add.ad += 28; } },
        attackProc: (st, card, stats) => questDone(st, card) ? 35 + (stats?.bonusAD || 0) * 0.20 : 0
    },
    Custom_QuestCritSovereign: {
        activate(st, card) { questSyncBuff(st, card, 0, 28, '+35% Chí Mạng, +30% ST CM, Hồi Máu', false); },
        critical(st, card) {
            questAdvance(st, card, 1, 28, '+35% Chí Mạng, +30% ST CM, Hồi Máu');
            if (questDone(st, card) && Mayhem.startEffectCooldown(st, card, 2)) {
                const stats = Mayhem.statsOf(st);
                if (stats?.hp) Mayhem.healUnit(st, stats.hp * 0.04);
            }
        },
        stats(st, card, add) {
            add.crit += 15;
            if (questDone(st, card)) { add.crit += 35; add.critDamage += 30; }
        }
    },
    Custom_QuestWindWalker: {
        activate(st, card) { questSyncBuff(st, card, 0, 24, '+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt', false); },
        mobility(st, card) {
            questAdvance(st, card, 1, 24, '+55 Hồi Lướt, +18% Tốc Chạy, Khiên Lướt');
            if (questDone(st, card) && Mayhem.startEffectCooldown(st, card, 4)) {
                Mayhem.addShield(st, 120 + 140 * levelFrac(st), 2.5);
            }
        },
        stats(st, card, add) { if (questDone(st, card)) { add.mobilityHaste += 55; add.msPct += 18; } }
    },
    Custom_QuestTycoon: {
        activate(st, card) {
            Mayhem.effectState(st, card).baseGold = st.totalGold || 0;
            questSyncBuff(st, card, 0, 4000, '+1200 Vàng, 1 Đe Vàng, +10% SMCK/SMPT', false);
        },
        tick(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            const earned = Math.max(0, (st.totalGold || 0) - (state.baseGold || 0));
            const delta = earned - (state.questProgress || 0);
            if (delta > 0) questAdvance(st, card, delta, 4000, '+1200 Vàng, 1 Đe Vàng, +10% SMCK/SMPT', () => {
                Mayhem.grantGold(st, 1200);
                grantAnvil(st, 2);
            });
        },
        derivedStats(st, card, add) { if (questDone(st, card)) add.apMult *= 1.10; },
        adMultiplier: (st, card) => questDone(st, card) ? 1.10 : 1
    },
    Custom_QuestSiegeLord: {
        activate(st, card) { questSyncBuff(st, card, 0, 10000, '+18% Xuyên Giáp/KP, +30 Hồi Chiêu', false); },
        damageDealt(st, card, target, damage) {
            if (target?.isChamp && damage > 0) questAdvance(st, card, damage, 10000, '+18% Xuyên Giáp/KP, +30 Hồi Chiêu');
        },
        stats(st, card, add) { if (questDone(st, card)) { add.arpenPct += 18; add.mpenPct += 18; add.haste += 30; } }
    },
    Custom_QuestUnbroken: {
        activate(st, card) {
            Mayhem.effectState(st, card).lastT = Game.time;
            questSyncBuff(st, card, 0, 120, '+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP', false);
        },
        tick(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            const dt = Math.max(0, Game.time - (state.lastT ?? Game.time));
            state.lastT = Game.time;
            if (dt > 0 && dt < 2) questAdvance(st, card, dt, 120, '+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP');
        },
        death(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            state.questProgress = 0; state.questShown = -1;
            questSyncBuff(st, card, 0, 120, '+550 Máu, +30 SMCK, +45 SMPT, +15% Hút Máu TP', false);
        },
        stats(st, card, add) { if (questDone(st, card)) { add.hp += 550; add.ad += 30; add.ap += 45; add.omni += 15; } }
    },
    Custom_QuestHarvestMaster: {
        activate(st, card) {
            Mayhem.effectState(st, card).baseCs = st.cs || 0;
            questSyncBuff(st, card, 0, 35, '+500 Máu, +35 SMCK, +50 SMPT, +12% Hút Máu', false);
        },
        tick(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            const gained = Math.max(0, (st.cs || 0) - (state.baseCs || 0));
            const delta = gained - (state.questProgress || 0);
            if (delta > 0) questAdvance(st, card, delta, 35, '+500 Máu, +35 SMCK, +50 SMPT, +12% Hút Máu');
        },
        stats(st, card, add) { if (questDone(st, card)) { add.hp += 500; add.ad += 35; add.ap += 50; add.lifesteal += 12; } }
    },
    Custom_QuestBerserkTrial: {
        activate(st, card) { questSyncBuff(st, card, 0, 20, '+18% Hút Máu TP, +35 SMCK, +35% Tốc Đánh', false); },
        damageDealt(st, card, target, damage, stats, effects) {
            if (questDone(st, card) || !target?.isChamp || effects?.augment || !stats?.hp) return;
            if (st.hp / stats.hp <= 0.55) questAdvance(st, card, 1, 20, '+18% Hút Máu TP, +35 SMCK, +35% Tốc Đánh');
        },
        stats(st, card, add) { if (questDone(st, card)) { add.omni += 18; add.ad += 35; add.as += 35; } }
    },
    Custom_QuestAnvilForger: {
        activate(st, card) {
            Mayhem.effectState(st, card).baseLvl = st.level || 1;
            questSyncBuff(st, card, 0, 4, '2 Đe Vàng, +25 Giáp/KP/Hồi Chiêu', false);
        },
        tick(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            const score = Math.max((st.items || []).filter(Boolean).length, (st.level || 1) - (state.baseLvl || 1));
            const delta = score - (state.questProgress || 0);
            if (delta > 0) questAdvance(st, card, delta, 4, '2 Đe Vàng, +25 Giáp/KP/Hồi Chiêu', () => {
                grantAnvil(st, 2); grantAnvil(st, 2);
            });
        },
        stats(st, card, add) { if (questDone(st, card)) { add.armor += 25; add.mr += 25; add.haste += 25; } }
    },
    Custom_ElementalWheel: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            const phase = Math.floor(Game.time / 7) % 4;
            if (state.phase === phase) return;
            state.phase = phase;
            if (phase === 0) Mayhem.timedBuff(st, card, 7.2, () => ({ ad: 25, ap: 40 }));
            else if (phase === 1) {
                Mayhem.timedBuff(st, card, 7.2, () => ({ armor: 35, mr: 35 }));
                const stats = Mayhem.statsOf(st);
                if (stats?.hp) Mayhem.addShield(st, stats.hp * 0.10, 4);
            } else if (phase === 2) Mayhem.timedBuff(st, card, 7.2, () => ({ as: 45 }));
            else Mayhem.timedBuff(st, card, 7.2, () => ({ msPct: 22, haste: 30 }));
        },
        damageDealt(st, card, target, damage, stats, effects) {
            const phase = Mayhem.effectState(st, card).phase;
            if (phase !== 0 || !target?.alive || effects?.augment || !Mayhem.startEffectCooldown(st, card, 3)) return;
            Mayhem.addBurn(st, target, 40 + 50 * levelFrac(st), 3);
        }
    },
    Custom_GoldPendulum: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            const phase = Math.floor(Game.time / 6) % 2;
            if (state.phase === phase) return;
            state.phase = phase;
            Mayhem.timedBuff(st, card, 6.2, () => phase === 0 ? { ad: 40, ap: 60, as: 25 } : { armor: 45, mr: 45, omni: 16 });
        }
    },
    Custom_GamblerJackpot: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 12;
            const r = Math.random();
            if (r < 0.20) {
                Mayhem.grantGold(st, 250);
                Mayhem.timedBuff(st, card, 9, () => ({ ad: 50, ap: 75, as: 35 }));
            } else if (r < 0.47) Mayhem.timedBuff(st, card, 9, () => ({ ad: 28, ap: 42 }));
            else if (r < 0.74) Mayhem.timedBuff(st, card, 9, () => ({ as: 45, msPct: 20 }));
            else Mayhem.timedBuff(st, card, 9, () => ({ armor: 45, mr: 45 }));
        }
    },
    Custom_KineticBattery: {
        tick(st, card, unit) {
            const state = Mayhem.effectState(st, card);
            if (state.lx !== undefined && !state.charged) {
                const d = Math.hypot(unit.x - state.lx, unit.y - state.ly);
                if (d > 1 && d < 450) {
                    state.dist = (state.dist || 0) + d;
                    if (state.dist >= 1100) {
                        state.dist = 0;
                        state.charged = true;
                        Mayhem.queueVisual('armed', st.pos, 122);
                    }
                }
            }
            state.lx = unit.x; state.ly = unit.y;
        },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            if (!state.charged) return;
            state.charged = false;
            const at = { x: target.x, y: target.y };
            const stats = Mayhem.statsOf(st);
            if (stats?.hp) Mayhem.healUnit(st, Math.max(0, stats.hp - st.hp) * 0.08);
            delayedBlast(st, at, 240, 0.95, '#f2d06b', '#fff1b8',
                s => 100 + 120 * levelFrac(st) + s.bonusAD * 0.60 + s.ap * 0.60, 'magic');
        }
    },
    Custom_MirrorAegis: {
        hurt(st, card, damage) {
            if (damage <= 0) return;
            const state = Mayhem.effectState(st, card);
            const cap = 200 + 220 * levelFrac(st);
            if ((state.until || 0) <= Game.time) state.stored = 0;
            state.stored = Math.min(cap, (state.stored || 0) + damage * 0.24);
            state.until = Game.time + 3.5;
        },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || !target?.isChamp || effects?.augment) return;
            const state = Mayhem.effectState(st, card);
            if (!state.stored || state.stored < 25 || (state.until || 0) <= Game.time) return;
            if (!Mayhem.startEffectCooldown(st, card, 6)) return;
            const dmg = state.stored; state.stored = 0;
            delayedBlast(st, { x: target.x, y: target.y }, 260, 1.0, '#ffd88a', '#fff4d4', () => dmg, 'magic');
        }
    },
    Custom_BloodAlchemy: {
        stats(st, card, add) { add.as += 30; },
        derivedStats(st, card, add) {
            if (add.ap <= 0) return;
            const conv = add.ap * 0.35;
            add.ap -= conv;
            add.ad += conv * 0.65;
        }
    },
    Custom_ArcaneBladeCraft: {
        stats(st, card, add) { add.haste += 28; },
        derivedStats(st, card, add) {
            if (add.ad <= 0) return;
            const conv = add.ad * 0.35;
            add.ad -= conv;
            add.ap += conv * 1.65;
        }
    },
    Custom_FortressOfStone: {
        tick(st, card, unit) {
            const state = Mayhem.effectState(st, card);
            const moved = state.lx !== undefined && Math.hypot(unit.x - state.lx, unit.y - state.ly) > 8;
            state.lx = unit.x; state.ly = unit.y;
            const prev = state.active;
            if (moved) state.stillSince = Game.time;
            else if (state.stillSince === undefined) state.stillSince = Game.time;
            if (Game.time - state.stillSince >= 1.2) state.until = Game.time + 1.5;
            state.active = (state.until || 0) > Game.time;
            if (state.active !== prev) Mayhem.recalcUnit(st);
        },
        stats(st, card, add) {
            if (!Mayhem.effectState(st, card).active) return;
            add.range += 80; add.armor += 40; add.mr += 40;
        },
        damageScale: (st, card) => Mayhem.effectState(st, card).active ? 1.12 : 1
    },
    Custom_SolarLunarCycle: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            const phase = Math.floor(Game.time / 8) % 2;
            if (state.phase === phase) return;
            state.phase = phase;
            Mayhem.timedBuff(st, card, 8.2, () => phase === 0 ? { ad: 35, arpenPct: 20 } : { ap: 65, omni: 18, haste: 25 });
        }
    },
    Custom_RhythmOfFour: {
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            state.hits = (state.hits || 0) + 1;
            if (state.hits < 4) {
                Mayhem.showAttackStacks(st, state.hits, 4);
                return;
            }
            state.hits = 0;
            const src = Mayhem.unitOf(st), stats = Mayhem.statsOf(st);
            if (!src || !stats) return;
            const maxHp = target.isPlayer ? Game.s.hp : (target.s?.hp || target.maxHp || target.hp);
            const miss = Math.max(0, maxHp - target.hp);
            const dmg = 75 + 105 * levelFrac(st) + stats.bonusAD * 0.55 + Math.min(320, miss * 0.08);
            window.World?.dealDamage(src, target, dmg, 'phys', false, false, { augment: true, onHit: false });
            Mayhem.timedBuff(st, card, 2, () => ({ msPct: 25 }));
        }
    },
    Custom_TriSpellNova: {
        spellCast(st, card) {
            const state = Mayhem.effectState(st, card);
            state.casts = (state.casts || 0) + 1;
            if (state.casts < 3) return;
            state.casts = 0;
            if (!Mayhem.startEffectCooldown(st, card, 4)) return;
            const unit = Mayhem.unitOf(st), world = window.World;
            if (!unit || !world) return;
            const foes = world.hitList(unit.team).filter(u => u.alive && dist(u, unit) <= 850);
            foes.sort((a, b) => (b.isChamp ? 1 : 0) - (a.isChamp ? 1 : 0) || dist(a, unit) - dist(b, unit));
            const t = foes[0];
            if (!t) return;
            delayedBlast(st, { x: t.x, y: t.y }, 250, 1.05, '#f4c76b', '#fff0be',
                s => 110 + 130 * levelFrac(st) + s.ap * 0.65 + s.bonusAD * 0.55, 'magic');
        }
    },
    Custom_HoarderKing: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            const tier = Math.min(8, Math.floor((st.gold || 0) / 400));
            if (state.tier !== tier) { state.tier = tier; Mayhem.recalcUnit(st); }
        },
        stats(st, card, add) {
            const tier = Math.min(8, Math.floor((st.gold || 0) / 400));
            add.ad += tier * 7; add.ap += tier * 11; add.hp += tier * 35;
        }
    },
    Custom_GlassCanonGold: {
        stats(st, card, add) { add.as += 25; },
        derivedStats(st, card, add) { add.hpMult *= 0.84; },
        damageScale: () => 1.15
    },
    Custom_ColossusPact: {
        stats(st, card, add) { add.armor += 35; add.mr += 35; },
        derivedStats(st, card, add) { add.hpMult *= 1.22; },
        damageScale: () => 0.90
    },
    Custom_OvercritFury: {
        stats(st, card, add) { add.crit += 25; },
        derivedStats(st, card, add) {
            const mult = st.champ?.id === 'Yasuo' ? 2 : 1;
            const excess = Math.max(0, add.crit * mult - 100);
            add.ad += Math.min(75, excess * 0.9);
            add.lifesteal += Math.min(35, excess * 0.7);
        }
    },
    Custom_SpeedDemonConvert: {
        stats(st, card, add) { add.msPct += 14; },
        derivedStats(st, card, add, base) {
            const ms = (base.movespeed + add.msFlat) * (1 + add.msPct / 100);
            add.ad += Math.min(95, ms * 0.12);
        },
        attackProc: (st, card, stats) => Math.min(80, (stats?.ms || 0) * 0.09)
    },
    Custom_ArmorToMight: {
        stats(st, card, add) { add.armor += 35; },
        derivedStats(st, card, add, base) {
            const totalArmor = base.armor + Stats.growth(base.armorperlevel, st.level) + add.armor;
            add.ad += Math.min(70, Math.max(0, totalArmor) * 0.28);
        }
    },
    Custom_MrToArcane: {
        stats(st, card, add) { add.mr += 35; },
        derivedStats(st, card, add, base) {
            const totalMr = base.spellblock + Stats.growth(base.spellblockperlevel, st.level) + add.mr;
            add.ap += Math.min(110, Math.max(0, totalMr) * 0.55);
        }
    },
    Custom_HasteToHealth: {
        stats(st, card, add) { add.haste += 30; },
        derivedStats(st, card, add) { add.hp += Math.min(800, Math.max(0, add.haste) * 8); }
    },
    Custom_LoneDuelistGold: {
        tick(st, card, unit, units) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 0.5;
            const alone = !units.some(u => u !== unit && u.alive && u.team === unit.team && dist(u, unit) <= 560);
            if (state.alone !== alone) { state.alone = alone; Mayhem.recalcUnit(st); }
        },
        stats(st, card, add) {
            if (!Mayhem.effectState(st, card).alone) return;
            add.ad += 35; add.ap += 55; add.armor += 25; add.mr += 25; add.omni += 12;
        }
    },
    Custom_CrowdBrawler: {
        tick(st, card, unit, units) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 0.5;
            const foes = Math.min(5, units.filter(u => u.alive && u.team !== unit.team && dist(u, unit) <= 600).length);
            if (state.foes !== foes) { state.foes = foes; Mayhem.recalcUnit(st); }
        },
        stats(st, card, add) {
            const n = Mayhem.effectState(st, card).foes || 0;
            add.armor += n * 14; add.mr += n * 14;
        },
        damageScale: (st, card) => 1 + (Mayhem.effectState(st, card).foes || 0) * 0.05
    },
    Custom_VampireContract: {
        stats(st, card, add) { add.hpregenPct -= 50; add.omni += 20; add.ad += 30; add.ap += 45; }
    },
    Custom_TimeBombDash: {
        mobility(st, card, from) {
            if (!from || !Mayhem.startEffectCooldown(st, card, 5)) return;
            delayedBlast(st, { x: from.x, y: from.y }, 240, 1.05, '#f2c166', '#ffeaad',
                s => 105 + 125 * levelFrac(st) + s.bonusAD * 0.65 + s.ap * 0.65, 'magic',
                hits => { if (hits > 0) for (const k of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, k, 1.5); });
        }
    },
    Custom_CheatDeathGold: {
        hurt(st, card) {
            const stats = Mayhem.statsOf(st);
            if (!stats?.hp || st.hp / stats.hp > 0.22) return;
            if (!Mayhem.startEffectCooldown(st, card, 45)) return;
            Mayhem.addShield(st, stats.hp * 0.25, 3.5);
            Mayhem.timedBuff(st, card, 3.5, () => ({ msPct: 35 }));
            for (const k of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, k, 3);
        }
    },
    Custom_StreakAscendant: {
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 12; },
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 12;
            if ((state.stacks || 0) < 8) { state.stacks = (state.stacks || 0) + 1; Mayhem.recalcUnit(st); }
        },
        death(st, card) {
            const state = Mayhem.effectState(st, card);
            state.stacks = Math.floor((state.stacks || 0) / 2);
            Mayhem.recalcUnit(st);
        },
        stats(st, card, add) {
            const s = Mayhem.effectState(st, card).stacks || 0;
            add.ad += s * 5; add.ap += s * 8; add.hp += s * 50;
        }
    },
    Custom_SniperContract: {
        stats(st, card, add) { add.range += 95; add.armor -= 10; },
        damageScale(st, card, target) {
            const u = Mayhem.unitOf(st);
            return u && target && dist(u, target) >= 450 ? 1.11 : 1;
        }
    },
    Custom_AssassinContract: {
        stats(st, card, add) { add.lethality += 20; add.msPct += 10; },
        damageScale(st, card, target) {
            const u = Mayhem.unitOf(st);
            return u && target?.isChamp && dist(u, target) <= 320 ? 1.12 : 1;
        }
    },
    Custom_ChainBounty: {
        damageDealt(st, card, target, damage, stats, effects) {
            if (!target?.isChamp || effects?.augment || !target.alive) return;
            const state = Mayhem.effectState(st, card);
            state.perTarget ||= new WeakMap();
            if ((state.perTarget.get(target) || 0) > Game.time) return;
            state.perTarget.set(target, Game.time + 14);
            const src = Mayhem.unitOf(st);
            if (src) window.World?.dealDamage(src, target, 75 + 95 * levelFrac(st), 'magic', false, false, { augment: true, onHit: false });
            Mayhem.grantGold(st, 60);
            Mayhem.timedBuff(st, card, 2.5, () => ({ msPct: 18 }));
        }
    },
    Custom_BloodFuel: {
        stats(st, card, add) { add.omni += 10; },
        spellCast(st, card) {
            if (st.hp > 60) st.hp = Math.max(1, st.hp * 0.97);
            Mayhem.effectState(st, card).until = Game.time + 4;
            Mayhem.timedBuff(st, card, 4, () => ({ haste: 25 }));
        },
        damageScale: (st, card) => (Mayhem.effectState(st, card).until || 0) > Game.time ? 1.12 : 1
    },
    Custom_ShieldReforge: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextShield || 0) <= Game.time) {
                state.nextShield = Game.time + 10;
                const stats = Mayhem.statsOf(st);
                const bonusHp = Math.max(0, (stats?.hp || 0) - (st.champ?.stats?.hp || 600));
                Mayhem.addShield(st, 120 + 140 * levelFrac(st) + bonusHp * 0.10, 4);
            }
            const hasShield = Game.shieldTotal(st) > 5;
            if (state.hasShield !== hasShield) { state.hasShield = hasShield; Mayhem.recalcUnit(st); }
        },
        stats(st, card, add) {
            add.healShieldPower += 25;
            if (Mayhem.effectState(st, card).hasShield) { add.ad += 28; add.ap += 45; }
        }
    },
    Custom_VenomBloom: {
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            state.marks ||= new WeakMap();
            const count = (state.marks.get(target) || 0) + 1;
            if (count < 4) { state.marks.set(target, count); return; }
            state.marks.set(target, 0);
            if (!Mayhem.startEffectCooldown(st, card, 5)) return;
            const at = { x: target.x, y: target.y };
            delayedBlast(st, at, 230, 1.0, '#99e66b', '#d2ff9c',
                s => 95 + 115 * levelFrac(st) + s.bonusAD * 0.55 + s.ap * 0.55, 'magic',
                (hits, s, src, world) => {
                    for (const u of world.hitList(src.team)) if (u.alive && dist(u, at) <= 230 + (u.r || 0)) Mayhem.addBurn(st, u, 35, 3);
                });
        }
    },
    Custom_DoubleAnvilGold: {
        activate(st) { grantAnvil(st, 2); grantAnvil(st, 2); },
        stats(st, card, add) { add.hp += 180; }
    },
    Custom_SpellRecycle: {
        stats(st, card, add) { add.haste += 20; },
        spellCast(st, card, key, cd) {
            if (!['Q', 'W', 'E'].includes(key) || Math.random() >= 0.35 || !Mayhem.startEffectCooldown(st, card, 3)) return;
            Mayhem.reduceCooldown(st, key, Math.max(0.8, (cd || 4) * 0.40));
            Mayhem.healUnit(st, 60 + 80 * levelFrac(st));
        }
    },
    Custom_ShredMaster: {
        stats(st, card, add) { add.ad += 18; add.ap += 28; },
        damageDealt(st, card, target, damage, stats, effects) {
            if (!target?.alive || effects?.augment) return;
            Mayhem.applyResistShred(target, 0.06, 5, 5);
        }
    },
    Custom_ItemMasteryGold: {
        stats(st, card, add) {
            const n = Math.min(6, (st.items || []).filter(Boolean).length);
            add.ad += n * 8; add.ap += n * 13; add.hp += n * 60; add.haste += n * 5;
        }
    },
    Custom_FrenzyTrade: {
        derivedStats(st, card, add) { add.ad *= 0.85; add.asMult *= 1.32; },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const src = Mayhem.unitOf(st);
            if (src) window.World?.dealDamage(src, target, 35 + 55 * levelFrac(st), 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_TitanTrade: {
        derivedStats(st, card, add) { add.asMult *= 0.82; },
        adMultiplier: () => 1.18,
        attackProc(st, card, stats) {
            return Mayhem.startEffectCooldown(st, card, 1.5) ? (stats?.hp || 0) * 0.05 : 0;
        }
    },
    Custom_PhoenixEmber: {
        death(st, card) {
            const state = Mayhem.effectState(st, card);
            state.stacks = Math.min(6, (state.stacks || 0) + 1);
            const unit = Mayhem.unitOf(st);
            if (unit) {
                const at = { x: unit.x, y: unit.y };
                window.World?.augmentFx({ type: 'circle', x: at.x, y: at.y, r: 320, dur: 1.1, color: '#ffae52' });
                Mayhem.schedule(st, 1.1, world => {
                    const src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
                    if (!src || !s) return;
                    const dmg = 150 + 170 * levelFrac(st) + s.bonusAD * 0.75 + s.ap * 0.75;
                    world.augmentFx({ type: 'ult', x: at.x, y: at.y, r: 320, dur: 0.4, color: '#ffe1a3' });
                    for (const u of world.hitList(src.team)) {
                        if (u.alive && dist(u, at) <= 320 + (u.r || 0)) {
                            world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                        }
                    }
                }, true);
            }
            Mayhem.recalcUnit(st);
        },
        stats(st, card, add) {
            const s = Mayhem.effectState(st, card).stacks || 0;
            add.hp += s * 90; add.ad += s * 8; add.ap += s * 12;
        }
    },
    Custom_QuestGodBlade: {
        activate(st, card) { questSyncBuff(st, card, 0, 15000, '+65 SMCK, +25% Xuyên Giáp, +9% ST Chuẩn', false); },
        damageDealt(st, card, target, damage) {
            if (target?.isChamp && damage > 0) questAdvance(st, card, damage, 15000, '+65 SMCK, +25% Xuyên Giáp, +9% ST Chuẩn');
        },
        stats(st, card, add) { if (questDone(st, card)) { add.ad += 65; add.arpenPct += 25; } },
        extraTrueDamage: (st, card, target, damage) => (questDone(st, card) && target?.isChamp) ? damage * 0.09 : 0
    },
    Custom_QuestArcaneAscension: {
        activate(st, card) { questSyncBuff(st, card, 0, 45, '+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng', false); },
        spellCast(st, card, key) {
            if (['Q', 'W', 'E', 'R'].includes(key)) questAdvance(st, card, 1, 45, '+140 SMPT, +55 Hồi Chiêu, Chí Mạng Kỹ Năng');
        },
        stats(st, card, add) { if (questDone(st, card)) { add.ap += 140; add.haste += 55; add.crit += 25; } },
        abilityCrit: (st, card, stats) => (questDone(st, card) && Math.random() * 100 < (stats?.crit || 0)) ? 1.40 : 1
    },
    Custom_QuestImmortalColossus: {
        activate(st, card) { questSyncBuff(st, card, 0, 10000, '+1250 Máu, +65 Giáp/KP, Khiên 14% mỗi 6s', false); },
        hurt(st, card, damage) { questAdvance(st, card, damage, 10000, '+1250 Máu, +65 Giáp/KP, Khiên 14% mỗi 6s'); },
        tick(st, card) {
            if (!questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            if ((state.nextShield || 0) > Game.time) return;
            state.nextShield = Game.time + 6;
            const stats = Mayhem.statsOf(st);
            if (stats?.hp) Mayhem.addShield(st, stats.hp * 0.14, 3.5);
        },
        stats(st, card, add) { if (questDone(st, card)) { add.hp += 1250; add.armor += 65; add.mr += 65; } }
    },
    Custom_QuestTempestDuelist: {
        activate(st, card) { questSyncBuff(st, card, 0, 55, '+75% Tốc Đánh, +45 SMCK, Giảm Hồi 0,8s', false); },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment) return;
            if (target?.isChamp) questAdvance(st, card, 1, 55, '+75% Tốc Đánh, +45 SMCK, Giảm Hồi 0,8s');
            if (questDone(st, card)) for (const k of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, k, 0.8);
        },
        stats(st, card, add) { if (questDone(st, card)) { add.as += 75; add.ad += 45; add.msPct += 15; } }
    },
    Custom_QuestCritOverlord: {
        activate(st, card) { questSyncBuff(st, card, 0, 40, '+50% Chí Mạng, +50% ST CM, +8% ST Chuẩn', false); },
        critical(st, card) {
            questAdvance(st, card, 1, 40, '+50% Chí Mạng, +50% ST CM, +8% ST Chuẩn');
            Mayhem.effectState(st, card).critAt = Game.time;
        },
        stats(st, card, add) {
            add.crit += 20;
            if (questDone(st, card)) { add.crit += 50; add.critDamage += 50; }
        },
        extraTrueDamage: (st, card, target, damage) => (questDone(st, card) && Math.abs(Game.time - (Mayhem.effectState(st, card).critAt || -9)) < 0.05) ? damage * 0.08 : 0
    },
    Custom_QuestPhantomDancer: {
        activate(st, card) { questSyncBuff(st, card, 0, 32, '+90 Hồi Lướt, +24% Tốc Chạy, Sét Lướt', false); },
        mobility(st, card, from, to) {
            questAdvance(st, card, 1, 32, '+90 Hồi Lướt, +24% Tốc Chạy, Sét Lướt');
            if (!questDone(st, card) || !to || !Mayhem.startEffectCooldown(st, card, 3)) return;
            delayedBlast(st, { x: to.x, y: to.y }, 240, 0.95, '#99f3ff', '#e0fcff',
                s => 140 + 160 * levelFrac(st) + s.bonusAD * 0.70 + s.ap * 0.70, 'magic');
        },
        stats(st, card, add) { if (questDone(st, card)) { add.mobilityHaste += 90; add.msPct += 24; } }
    },
    Custom_QuestGoldenEmperor: {
        activate(st, card) {
            Mayhem.effectState(st, card).baseGold = st.totalGold || 0;
            questSyncBuff(st, card, 0, 5500, '+2200 Vàng, 2 Đe Kim Cương, +15% Toàn Diện', false);
        },
        tick(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            const earned = Math.max(0, (st.totalGold || 0) - (state.baseGold || 0));
            const delta = earned - (state.questProgress || 0);
            if (delta > 0) questAdvance(st, card, delta, 5500, '+2200 Vàng, 2 Đe Kim Cương, +15% Toàn Diện', () => {
                Mayhem.grantGold(st, 2200);
                grantAnvil(st, 3); grantAnvil(st, 3);
            });
        },
        derivedStats(st, card, add) { if (questDone(st, card)) { add.hpMult *= 1.15; add.apMult *= 1.15; } },
        adMultiplier: (st, card) => questDone(st, card) ? 1.15 : 1
    },
    Custom_QuestReaperLord: {
        activate(st, card) { questSyncBuff(st, card, 0, 7, '+55 SMCK, +90 SMPT, +22% Hút Máu, Reset 60%', false); },
        takedown(st, card) {
            questAdvance(st, card, 1, 7, '+55 SMCK, +90 SMPT, +22% Hút Máu, Reset 60%');
            if (!questDone(st, card)) return;
            for (const k of ['Q', 'W', 'E', 'R']) {
                const left = st === Game.st ? Game.cdLeft(k) : Math.max(0, (st.cds?.[k] || 0) - Game.time);
                if (left > 0) Mayhem.reduceCooldown(st, k, left * 0.60);
            }
        },
        stats(st, card, add) { if (questDone(st, card)) { add.ad += 55; add.ap += 90; add.omni += 22; } }
    },
    Custom_QuestUndyingLegend: {
        activate(st, card) {
            Mayhem.effectState(st, card).lastT = Game.time;
            questSyncBuff(st, card, 0, 150, '+20% Máu, +50 Giáp/KP, +45 SMCK, +70 SMPT', false);
        },
        tick(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            const dt = Math.max(0, Game.time - (state.lastT ?? Game.time));
            state.lastT = Game.time;
            if (dt > 0 && dt < 2) questAdvance(st, card, dt, 150, '+20% Máu, +50 Giáp/KP, +45 SMCK, +70 SMPT');
        },
        death(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            state.questProgress = 0; state.questShown = -1;
            questSyncBuff(st, card, 0, 150, '+20% Máu, +50 Giáp/KP, +45 SMCK, +70 SMPT', false);
        },
        stats(st, card, add) {
            if (!questDone(st, card)) return;
            add.armor += 50; add.mr += 50; add.ad += 45; add.ap += 70;
            add.tenacity = 100 * (1 - (1 - add.tenacity / 100) * 0.70);
        },
        derivedStats(st, card, add) { if (questDone(st, card)) add.hpMult *= 1.20; }
    },
    Custom_QuestMinionEmperor: {
        activate(st, card) {
            Mayhem.effectState(st, card).baseCs = st.cs || 0;
            questSyncBuff(st, card, 0, 45, '+1400 Vàng, +850 Máu, +55 SMCK, +85 SMPT', false);
        },
        tick(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            const gained = Math.max(0, (st.cs || 0) - (state.baseCs || 0));
            const delta = gained - (state.questProgress || 0);
            if (delta > 0) questAdvance(st, card, delta, 45, '+1400 Vàng, +850 Máu, +55 SMCK, +85 SMPT', () => Mayhem.grantGold(st, 1400));
        },
        stats(st, card, add) { if (questDone(st, card)) { add.hp += 850; add.ad += 55; add.ap += 85; add.as += 30; } }
    },
    Custom_QuestBloodSaint: {
        activate(st, card) { questSyncBuff(st, card, 0, 30, '+28% Hút Máu TP, +45% Tốc Đánh, +18% ST Cận Tử', false); },
        damageDealt(st, card, target, damage, stats, effects) {
            if (questDone(st, card) || !target?.isChamp || effects?.augment || !stats?.hp) return;
            if (st.hp / stats.hp <= 0.55) questAdvance(st, card, 1, 30, '+28% Hút Máu TP, +45% Tốc Đánh, +18% ST Cận Tử');
        },
        stats(st, card, add) { if (questDone(st, card)) { add.omni += 28; add.as += 45; } },
        damageScale(st, card, target, stats) {
            return (questDone(st, card) && stats?.hp && st.hp / stats.hp <= 0.35) ? 1.18 : 1;
        }
    },
    Custom_QuestForgeGod: {
        activate(st, card) {
            Mayhem.effectState(st, card).baseLvl = st.level || 1;
            questSyncBuff(st, card, 0, 5, '1 Đe Kim Cương + 2 Đe Vàng, +12% Toàn Diện', false);
        },
        tick(st, card) {
            if (questDone(st, card)) return;
            const state = Mayhem.effectState(st, card);
            const score = Math.max((st.items || []).filter(Boolean).length, (st.level || 1) - (state.baseLvl || 1));
            const delta = score - (state.questProgress || 0);
            if (delta > 0) questAdvance(st, card, delta, 5, '1 Đe Kim Cương + 2 Đe Vàng, +12% Toàn Diện', () => {
                grantAnvil(st, 3); grantAnvil(st, 2); grantAnvil(st, 2);
            });
        },
        derivedStats(st, card, add) { if (questDone(st, card)) { add.hpMult *= 1.12; add.apMult *= 1.12; add.asMult *= 1.12; } },
        adMultiplier: (st, card) => questDone(st, card) ? 1.12 : 1
    },
    Custom_PrismaticRoulette: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 9;
            const r = Math.floor(Math.random() * 5);
            if (r === 0) Mayhem.timedBuff(st, card, 8.5, () => ({ ad: 85, arpenPct: 25 }));
            else if (r === 1) Mayhem.timedBuff(st, card, 8.5, () => ({ ap: 140, haste: 60 }));
            else if (r === 2) Mayhem.timedBuff(st, card, 8.5, () => ({ as: 80, msPct: 30 }));
            else if (r === 3) {
                Mayhem.timedBuff(st, card, 8.5, () => ({ armor: 90, mr: 90 }));
                const stats = Mayhem.statsOf(st);
                if (stats?.hp) Mayhem.addShield(st, stats.hp * 0.20, 5);
            } else {
                Mayhem.grantGold(st, 400);
                Mayhem.timedBuff(st, card, 8.5, () => ({ ad: 45, ap: 70, as: 40, msPct: 15, armor: 45, mr: 45, haste: 30 }));
            }
        }
    },
    Custom_PrismaticPendulum: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            const phase = Math.floor(Game.time / 6) % 2;
            if (state.phase === phase) return;
            state.phase = phase;
            if (phase === 0) Mayhem.timedBuff(st, card, 6.2, () => ({ ad: 70, ap: 110, as: 45 }));
            else {
                Mayhem.timedBuff(st, card, 6.2, () => ({ armor: 80, mr: 80, omni: 26 }));
                const stats = Mayhem.statsOf(st);
                if (stats?.hp) Mayhem.addShield(st, stats.hp * 0.14, 4);
            }
        },
        damageScale: (st, card) => Mayhem.effectState(st, card).phase === 0 ? 1.12 : 1
    },
    Custom_QuantumConversionAD: {
        derivedStats(st, card, add) {
            if (add.ap > 0) {
                add.ad += add.ap * 0.75;
                add.ap = 0;
            }
        },
        adMultiplier: () => 1.18
    },
    Custom_QuantumConversionAP: {
        derivedStats(st, card, add) {
            if (add.ad > 0) {
                add.ap += add.ad * 1.75;
                add.ad = 0;
            }
            add.apMult *= 1.18;
        }
    },
    Custom_FortressCitadel: {
        tick(st, card, unit) {
            const state = Mayhem.effectState(st, card);
            const moved = state.lx !== undefined && Math.hypot(unit.x - state.lx, unit.y - state.ly) > 8;
            state.lx = unit.x; state.ly = unit.y;
            const prev = state.active;
            if (moved) state.stillSince = Game.time;
            else if (state.stillSince === undefined) state.stillSince = Game.time;
            if (Game.time - state.stillSince >= 1.0) state.until = Game.time + 1.8;
            state.active = (state.until || 0) > Game.time;
            if (state.active !== prev) Mayhem.recalcUnit(st);
        },
        stats(st, card, add) {
            if (!Mayhem.effectState(st, card).active) return;
            add.range += 140; add.armor += 70; add.mr += 70; add.as += 35;
        },
        damageScale: (st, card) => Mayhem.effectState(st, card).active ? 1.18 : 1
    },
    Custom_GravitySingularity: {
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 6; },
        tick(st, card, unit, units, world) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            if (!world.hitList(unit.team).some(t => t.alive && dist(t, unit) <= 480)) return;
            state.nextAt = Game.time + 8;
            delayedBlast(st, { x: unit.x, y: unit.y }, 350, 1.2, '#c08cff', '#ead6ff',
                s => 150 + 180 * levelFrac(st) + s.bonusAD * 0.75 + s.ap * 0.75, 'magic',
                (hits, s) => {
                    if (hits <= 0) return;
                    Mayhem.addShield(st, s.hp * Math.min(0.32, hits * 0.08), 4);
                    for (const k of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, k, Math.min(4.5, hits * 1.5));
                });
        }
    },
    Custom_MirrorDimension: {
        stats(st, card, add) { add.hp += 400; },
        hurt(st, card, damage) {
            if (damage <= 0) return;
            const state = Mayhem.effectState(st, card);
            const cap = 300 + 350 * levelFrac(st);
            if ((state.until || 0) <= Game.time) state.stored = 0;
            state.stored = Math.min(cap, (state.stored || 0) + damage * 0.30);
            state.until = Game.time + 3;
        },
        damageDealt(st, card, target, damage, stats, effects) {
            if (!target?.isChamp || effects?.augment) return;
            const state = Mayhem.effectState(st, card);
            if (!state.stored || state.stored < 40 || (state.until || 0) <= Game.time) return;
            if (!Mayhem.startEffectCooldown(st, card, 7)) return;
            const dmg = state.stored; state.stored = 0;
            Mayhem.healUnit(st, dmg * 0.35);
            delayedBlast(st, { x: target.x, y: target.y }, 300, 1.05, '#9cf5ff', '#f0cfff', () => dmg, 'magic');
        }
    },
    Custom_ElementalAvatar: {
        stats(st, card, add) { add.ad += 35; add.ap += 55; add.hp += 300; },
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            const phase = Math.floor(Game.time / 6) % 5;
            if (state.phase === phase) return;
            state.phase = phase;
            if (phase === 0) Mayhem.timedBuff(st, card, 6.2, () => ({ ad: 35, ap: 55 }));
            else if (phase === 1) {
                Mayhem.timedBuff(st, card, 6.2, () => ({ armor: 55, mr: 55 }));
                const stats = Mayhem.statsOf(st);
                if (stats?.hp) Mayhem.addShield(st, stats.hp * 0.15, 4.5);
            } else if (phase === 2) Mayhem.timedBuff(st, card, 6.2, () => ({ as: 70 }));
            else if (phase === 3) Mayhem.timedBuff(st, card, 6.2, () => ({ msPct: 30, haste: 50 }));
            else Mayhem.timedBuff(st, card, 6.2, () => ({ arpenPct: 25, mpenPct: 25 }));
        },
        damageDealt(st, card, target, damage, stats, effects) {
            if (Mayhem.effectState(st, card).phase !== 0 || !target?.alive || effects?.augment || !Mayhem.startEffectCooldown(st, card, 2.5)) return;
            Mayhem.addBurn(st, target, 65 + 75 * levelFrac(st), 3);
        }
    },
    Custom_MidasCrown: {
        activate(st) { Mayhem.grantGold(st, 1500); },
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            const tier = Math.min(8, Math.floor((st.gold || 0) / 500));
            if (state.tier !== tier) { state.tier = tier; Mayhem.recalcUnit(st); }
        },
        stats(st, card, add) {
            const tier = Math.min(8, Math.floor((st.gold || 0) / 500));
            add.ad += tier * 11; add.ap += tier * 18; add.hp += tier * 60;
        }
    },
    Custom_OvercritApocalypse: {
        stats(st, card, add) { add.crit += 40; },
        derivedStats(st, card, add) {
            const mult = st.champ?.id === 'Yasuo' ? 2 : 1;
            const excess = Math.max(0, add.crit * mult - 100);
            add.critDamage += Math.min(100, excess * 1.1);
            add.ad += Math.min(100, excess * 1.1);
        }
    },
    Custom_SonicVelocity: {
        stats(st, card, add) { add.msPct += 25; },
        derivedStats(st, card, add, base) {
            const ms = (base.movespeed + add.msFlat) * (1 + add.msPct / 100);
            add.ad += Math.min(130, ms * 0.20);
            add.as += Math.min(160, ms * 0.26);
        }
    },
    Custom_BastionOfThorns: {
        stats(st, card, add) { add.hp += 650; add.armor += 65; add.mr += 65; },
        derivedStats(st, card, add, base) {
            const totalAr = base.armor + Stats.growth(base.armorperlevel, st.level) + add.armor;
            add.ad += Math.min(85, Math.max(0, totalAr) * 0.20);
        },
        hurt(st, card, damage, src) {
            const attacker = Mayhem.attackerUnit(src);
            if (!attacker?.alive || !Mayhem.startEffectCooldown(st, card, 1.2)) return;
            const unit = Mayhem.unitOf(st), stats = Mayhem.statsOf(st);
            if (!unit || !stats) return;
            const dmg = (stats.armor + stats.mr) * 0.45;
            const dealt = window.World?.dealDamage(unit, attacker, dmg, 'magic', false, false, { augment: true, onHit: false });
            if (dealt > 0) Mayhem.augmentVisual(st, card, 'shield', st.pos, 112);
        }
    },
    Custom_ChronoEchoPrism: {
        stats(st, card, add) { add.haste += 65; },
        spellCast(st, card) {
            const state = Mayhem.effectState(st, card);
            state.casts = (state.casts || 0) + 1;
            if (state.casts < 3) return;
            state.casts = 0;
            if (!Mayhem.startEffectCooldown(st, card, 5)) return;
            const unit = Mayhem.unitOf(st), world = window.World;
            if (!unit || !world) return;
            const foes = world.hitList(unit.team).filter(u => u.alive && dist(u, unit) <= 900);
            foes.sort((a, b) => (b.isChamp ? 1 : 0) - (a.isChamp ? 1 : 0) || dist(a, unit) - dist(b, unit));
            const t = foes[0];
            if (!t) return;
            delayedBlast(st, { x: t.x, y: t.y }, 280, 1.05, '#96f2ff', '#f3c6ff',
                s => 140 + 180 * levelFrac(st) + s.ap * 0.75 + s.bonusAD * 0.75, 'magic',
                () => { for (const k of ['Q', 'W', 'E', 'R']) Mayhem.reduceCooldown(st, k, 2); });
        }
    },
    Custom_FourHorsemen: {
        stats(st, card, add) { add.as += 30; },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            state.hits = (state.hits || 0) + 1;
            if (state.hits < 4) {
                Mayhem.showAttackStacks(st, state.hits, 4);
                return;
            }
            state.hits = 0;
            const src = Mayhem.unitOf(st), stats = Mayhem.statsOf(st);
            if (!src || !stats) return;
            const maxHp = target.isPlayer ? Game.s.hp : (target.s?.hp || target.maxHp || target.hp);
            const miss = Math.max(0, maxHp - target.hp);
            const dmg = 110 + 140 * levelFrac(st) + stats.bonusAD * 0.70 + Math.min(420, miss * 0.10);
            window.World?.dealDamage(src, target, dmg, 'magic', false, false, { augment: true, onHit: false });
            Mayhem.healUnit(st, Math.max(0, stats.hp - st.hp) * 0.08);
            Mayhem.timedBuff(st, card, 2.5, () => ({ msPct: 30 }));
        }
    },
    Custom_GlassTitan: {
        stats(st, card, add) { add.as += 45; add.omni += 20; },
        derivedStats(st, card, add) { add.hpMult *= 0.78; },
        damageScale: () => 1.24
    },
    Custom_EternalJuggernaut: {
        stats(st, card, add) { add.armor += 60; add.mr += 60; },
        derivedStats(st, card, add) { add.hpMult *= 1.35; },
        damageScale: () => 0.88,
        tick(st, card, unit, units) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 1;
            if (!units.some(u => u.alive && u.team !== unit.team && dist(u, unit) <= 650)) return;
            const stats = Mayhem.statsOf(st);
            if (stats?.hp) Mayhem.healUnit(st, stats.hp * 0.025);
        }
    },
    Custom_LoneEmperor: {
        tick(st, card, unit, units) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 0.5;
            const alone = !units.some(u => u !== unit && u.alive && u.team === unit.team && dist(u, unit) <= 550);
            if (state.alone !== alone) { state.alone = alone; Mayhem.recalcUnit(st); }
        },
        stats(st, card, add) {
            if (!Mayhem.effectState(st, card).alone) return;
            add.ad += 60; add.ap += 95; add.armor += 45; add.mr += 45; add.as += 35; add.omni += 18;
        }
    },
    Custom_ArenaGladiator: {
        tick(st, card, unit, units) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 0.5;
            const foes = Math.min(5, units.filter(u => u.alive && u.team !== unit.team && dist(u, unit) <= 650).length);
            if (state.foes !== foes) { state.foes = foes; Mayhem.recalcUnit(st); }
        },
        stats(st, card, add) {
            const n = Mayhem.effectState(st, card).foes || 0;
            add.armor += n * 22; add.mr += n * 22; add.omni += n * 8;
        },
        damageScale: (st, card) => 1 + (Mayhem.effectState(st, card).foes || 0) * 0.06
    },
    Custom_SecondLifePrism: {
        hurt(st, card) {
            const stats = Mayhem.statsOf(st);
            if (!stats?.hp || st.hp / stats.hp > 0.20) return;
            if (!Mayhem.startEffectCooldown(st, card, 50)) return;
            Mayhem.addShield(st, stats.hp * 0.35, 4);
            Mayhem.healUnit(st, stats.hp * 0.22);
            for (const k of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, k);
            Mayhem.timedBuff(st, card, 4, () => ({ msPct: 45 }));
        }
    },
    Custom_BloodPactOverlord: {
        stats(st, card, add) { add.ad += 45; add.ap += 70; add.omni += 24; },
        spellCast(st, card) {
            if (st.hp > 80) st.hp = Math.max(1, st.hp * 0.96);
            Mayhem.effectState(st, card).until = Game.time + 4;
            Mayhem.timedBuff(st, card, 4, () => ({ haste: 45 }));
        },
        damageScale: (st, card) => (Mayhem.effectState(st, card).until || 0) > Game.time ? 1.18 : 1
    },
    Custom_DashTempest: {
        stats(st, card, add) { add.mobilityHaste += 75; },
        mobility(st, card, from) {
            if (!from || !Mayhem.startEffectCooldown(st, card, 3.5)) return;
            Mayhem.addShield(st, 140 + 160 * levelFrac(st), 3);
            delayedBlast(st, { x: from.x, y: from.y }, 240, 1.0, '#96f2ff', '#ffe29c',
                s => 125 + 155 * levelFrac(st) + s.bonusAD * 0.70 + s.ap * 0.70, 'magic');
        }
    },
    Custom_AnvilKing: {
        activate(st) { grantAnvil(st, 3); grantAnvil(st, 2); grantAnvil(st, 2); },
        stats(st, card, add) { add.hp += 250; add.msPct += 15; }
    },
    Custom_LivingArsenal: {
        stats(st, card, add) {
            const n = Math.min(6, (st.items || []).filter(Boolean).length);
            add.ad += n * 14; add.ap += n * 22; add.hp += n * 110; add.as += n * 8; add.haste += n * 8;
        }
    },
    Custom_UndyingStreak: {
        activate(st, card) { Mayhem.effectState(st, card).nextAt = Game.time + 10; },
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextAt || 0) > Game.time) return;
            state.nextAt = Game.time + 10;
            if ((state.stacks || 0) < 10) { state.stacks = (state.stacks || 0) + 1; Mayhem.recalcUnit(st); }
        },
        death(st, card) {
            const state = Mayhem.effectState(st, card);
            state.stacks = Math.floor((state.stacks || 0) * 0.6);
            Mayhem.recalcUnit(st);
        },
        stats(st, card, add) {
            const s = Mayhem.effectState(st, card).stacks || 0;
            add.ad += s * 8; add.ap += s * 13; add.hp += s * 75; add.armor += s * 5; add.mr += s * 5;
        }
    },
    Custom_SniperGod: {
        stats(st, card, add) { add.range += 155; add.as += 35; add.armor -= 15; },
        damageScale(st, card, target) {
            const u = Mayhem.unitOf(st);
            return u && target && dist(u, target) >= 450 ? 1.18 : 1;
        }
    },
    Custom_ShadowExecutioner: {
        stats(st, card, add) { add.lethality += 32; add.msPct += 18; },
        damageScale(st, card, target) {
            const u = Mayhem.unitOf(st);
            if (!u || !target?.isChamp) return 1;
            const maxHp = target.isPlayer ? Game.s.hp : (target.s?.hp || target.maxHp || 1);
            return (dist(u, target) <= 330 || target.hp / maxHp <= 0.45) ? 1.18 : 1;
        }
    },
    Custom_KineticMeteor: {
        tick(st, card, unit) {
            const state = Mayhem.effectState(st, card);
            if (state.lx !== undefined && !state.charged) {
                const d = Math.hypot(unit.x - state.lx, unit.y - state.ly);
                if (d > 1 && d < 450) {
                    state.dist = (state.dist || 0) + d;
                    if (state.dist >= 1200) {
                        state.dist = 0;
                        state.charged = true;
                        Mayhem.queueVisual('armed', st.pos, 122);
                    }
                }
            }
            state.lx = unit.x; state.ly = unit.y;
        },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            if (!state.charged) return;
            state.charged = false;
            const stats = Mayhem.statsOf(st);
            if (stats?.hp) Mayhem.healUnit(st, Math.max(0, stats.hp - st.hp) * 0.12);
            delayedBlast(st, { x: target.x, y: target.y }, 280, 1.05, '#ff99e6', '#fff2b8',
                s => 150 + 190 * levelFrac(st) + s.bonusAD * 0.80 + s.ap * 0.80, 'magic');
        }
    },
    Custom_HasteAscendant: {
        stats(st, card, add) { add.haste += 60; add.cdrPct += 0.15; },
        derivedStats(st, card, add) {
            const h = Math.max(0, add.haste);
            add.ad += Math.min(90, h * 0.60);
            add.ap += Math.min(135, h * 0.90);
        }
    },
    Custom_CritSpellLord: {
        stats(st, card, add) { add.crit += 35; add.ap += 75; },
        abilityCrit: (st, card, stats) => Math.random() * 100 < (stats?.crit || 0) ? 1.45 : 1,
        critical(st, card) {
            if (!Mayhem.startEffectCooldown(st, card, 0.5)) return;
            for (const k of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, k, 0.9);
        }
    },
    Custom_TrueShredder: {
        stats(st, card, add) { add.ad += 40; add.arpenPct += 25; add.mpenPct += 25; },
        damageDealt(st, card, target, damage, stats, effects) {
            if (!target?.alive || effects?.augment) return;
            Mayhem.applyResistShred(target, 0.08, 5, 5);
        }
    },
    Custom_VampiricEmperor: {
        stats(st, card, add) { add.omni += 28; add.hp += 450; },
        damage(st, card, damage, stats) {
            if (!stats?.hp || st.hp / stats.hp < 0.90 || damage <= 0) return;
            if (!Mayhem.startEffectCooldown(st, card, 1)) return;
            const cap = stats.hp * 0.25;
            const cur = Game.shieldTotal(st);
            if (cur < cap) Mayhem.addShield(st, Math.min(cap - cur, damage * 0.18), 5);
        }
    },
    Custom_ChainJackpot: {
        damageDealt(st, card, target, damage, stats, effects) {
            if (!target?.isChamp || effects?.augment || !target.alive) return;
            const state = Mayhem.effectState(st, card);
            state.perTarget ||= new WeakMap();
            if ((state.perTarget.get(target) || 0) > Game.time) return;
            state.perTarget.set(target, Game.time + 12);
            Mayhem.grantGold(st, 110);
            if (stats?.hp) Mayhem.healUnit(st, Math.max(0, stats.hp - st.hp) * 0.10);
            delayedBlast(st, { x: target.x, y: target.y }, 230, 1.0, '#ffe27a', '#fff9d6',
                s => 120 + 150 * levelFrac(st) + s.bonusAD * 0.65 + s.ap * 0.65, 'magic');
        }
    },
    Custom_HeavyTitansHammer: {
        derivedStats(st, card, add) { add.asMult *= 0.80; },
        adMultiplier: () => 1.26,
        attackProc: (st, card, stats) => Mayhem.startEffectCooldown(st, card, 1.2) ? (stats?.hp || 0) * 0.065 : 0
    },
    Custom_HyperFrenzyBlades: {
        stats(st, card, add) { add.msPct += 15; },
        derivedStats(st, card, add) { add.ad *= 0.85; add.asMult *= 1.48; },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const src = Mayhem.unitOf(st);
            if (src) window.World?.dealDamage(src, target, 55 + 70 * levelFrac(st), 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_ShieldOverlord: {
        tick(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.nextShield || 0) <= Game.time) {
                state.nextShield = Game.time + 8;
                const stats = Mayhem.statsOf(st);
                if (stats?.hp) Mayhem.addShield(st, stats.hp * 0.18, 4.5);
            }
            const hasShield = Game.shieldTotal(st) > 5;
            if (state.hasShield !== hasShield) { state.hasShield = hasShield; Mayhem.recalcUnit(st); }
        },
        stats(st, card, add) {
            add.healShieldPower += 40;
            if (Mayhem.effectState(st, card).hasShield) add.as += 35;
        },
        damageScale: (st, card) => Mayhem.effectState(st, card).hasShield ? 1.16 : 1
    },
    Custom_TenacityTitan: {
        stats(st, card, add) {
            add.hp += 550;
            add.tenacity = 100 * (1 - (1 - add.tenacity / 100) * 0.55);
        },
        derivedStats(st, card, add) {
            const t = Math.max(0, add.tenacity);
            add.armor += Math.min(75, t);
            add.mr += Math.min(75, t);
            add.ad += Math.min(70, t * 0.80);
        }
    },
    Custom_AbyssalPlague: {
        damageDealt(st, card, target, damage, stats, effects) {
            if (!target?.alive || effects?.augment) return;
            const state = Mayhem.effectState(st, card);
            state.marks ||= new WeakMap();
            const count = (state.marks.get(target) || 0) + 1;
            if (count < 4) { state.marks.set(target, count); return; }
            state.marks.set(target, 0);
            if (!Mayhem.startEffectCooldown(st, card, 4)) return;
            const at = { x: target.x, y: target.y };
            delayedBlast(st, at, 270, 1.05, '#c678ff', '#a8ff9e',
                s => 140 + 180 * levelFrac(st) + s.bonusAD * 0.75 + s.ap * 0.75, 'magic',
                (hits, s, src, world) => {
                    for (const u of world.hitList(src.team)) if (u.alive && dist(u, at) <= 270 + (u.r || 0)) Mayhem.addBurn(st, u, 55, 4);
                });
        }
    },
    Custom_CosmicReset: {
        stats(st, card, add) { add.haste += 45; add.ad += 40; add.ap += 65; },
        spellCast(st, card, key, cd) {
            if (!['Q', 'W', 'E', 'R'].includes(key) || !Mayhem.startEffectCooldown(st, card, 14)) return;
            const left = st === Game.st ? Game.cdLeft(key) : Math.max(0, (st.cds?.[key] || 0) - Game.time);
            const refund = Math.max(left, cd || 0) * 0.65;
            if (refund > 0) Mayhem.reduceCooldown(st, key, refund);
            Mayhem.timedBuff(st, card, 3, () => ({ msPct: 30 }));
        }
    },

    /* ===== Học Thuật Làm Hề (ARAM_ClownCollege) — Chính thức ===== */
    ARAM_ClownCollege: {
        descVi: 'Nhận Phép Bổ Trợ <b>Lừa Gạt</b> (hồi gốc 50s, tầm 400): Dịch chuyển và <b>Tàng Hình</b> trong 3 giây; đòn đánh phá tàng hình gây thêm 85 (+120% SMCK cộng thêm + 45% SMPT) sát thương vật lý (chí mạng 150% nếu đánh từ sau lưng).<br><br><b>Đâm Lén (Nội tại):</b> Đánh từ sau lưng gây thêm 20–35 (+45% SMCK cộng thêm + 30% SMPT) sát thương vật lý (hồi 3s/mục tiêu).<br><br><b>Phân Thân Hy Sinh:</b> Khi nằm xuống, phát nổ bán kính 350 gây <b>20% Máu tối đa thành Sát Thương Chuẩn</b> (tối đa 800) và <b>Hoảng Sợ</b> kẻ địch xung quanh trong 1,25 giây.',
        spell: {
            name: 'Lừa Gạt', nameEn: 'Deceive', cooldown: 50, range: 400, shape: 'circle', keepStealth: true, aiHint: 'stealth',
            sound: 'aug_stealth', layerSound: 'SummonerFlash',
            desc: 'Dịch chuyển tới vị trí chỉ định và trở nên <b>Tàng Hình</b> trong 3 giây. Đòn đánh kế tiếp khi đang tàng hình gây thêm sát thương vật lý lớn (chắc chắn chí mạng nếu Đâm Lén từ sau lưng).'
        },
        castSpell(st, card, aim, world) {
            const from = { ...st.pos };
            world?.augmentFx({ type: 'circle', phase: 'decoy', x: from.x, y: from.y, r: 120, dur: 1.0, color: '#b45cff' });
            spellBlink(st, aim, 400, world, '#a855f7');
            const state = Mayhem.effectState(st, card);
            state.deceiveUntil = Game.time + 3.5;
            state.presenceUntil = Game.time + 3.5;
            Mayhem.grantStealth(st, 3.0, () => { state.deceiveUntil = Math.max(state.deceiveUntil || 0, Game.time + 0.5); });
            Mayhem.timedBuff(st, card, 3.0, () => ({ msPct: 18 }), 1, '_dec');
            return true;
        },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const world = window.World, src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
            if (!world || !src || !s) return;
            const state = Mayhem.effectState(st, card);
            const behind = Mayhem.isBehind(src, target);
            const brokeStealth = (state.deceiveUntil || 0) > Game.time && (Mayhem.isStealthed(src) || (Game.time - (st.lastStealthBreakAt || -99)) <= 0.45);
            if (brokeStealth) {
                state.deceiveUntil = 0;
                state.presenceUntil = 0;
                let bonus = 85 + s.bonusAD * 1.20 + s.ap * 0.45;
                if (behind) bonus *= 1.50;
                world.gameSound('aug_slash', target, src.team);
                world.augmentFx({ type: 'circle', phase: 'burst', x: target.x, y: target.y, r: 170, dur: 0.45, color: behind ? '#ff4da6' : '#c066ff' });
                world.dealDamage(src, target, bonus, 'phys', behind, false, { augment: true, onHit: false });
            }
            if (behind) {
                const cdMap = state.backstabCd ||= new WeakMap();
                if ((cdMap.get(target) || 0) <= Game.time) {
                    cdMap.set(target, Game.time + 3);
                    const bs = 20 + 15 * levelFrac(st) + s.bonusAD * 0.45 + s.ap * 0.30;
                    world.gameSound('aug_slash', target, src.team);
                    world.augmentFx({ type: 'circle', phase: 'strike', x: target.x, y: target.y, r: 115, dur: 0.32, color: '#ff6ec7' });
                    world.dealDamage(src, target, bs, 'phys', false, false, { augment: true, onHit: false });
                }
            }
        },
        death(st, card) {
            const world = window.World, src = Mayhem.unitOf(st, world);
            if (!world || !src) return;
            const at = { x: st.pos.x, y: st.pos.y };
            world.augmentFx({ type: 'circle', phase: 'decoy', x: at.x, y: at.y, r: 140, dur: 0.55, color: '#ff4da6' });
            Mayhem.schedule(st, 0.35, w => {
                w.gameSound('aug_fire', at, src.team);
                w.gameSound('aug_fear', at, src.team);
                w.augmentFx({ type: 'ult', phase: 'burst', x: at.x, y: at.y, r: 350, dur: 0.65, color: '#ff3b8e' });
                for (const u of w.hitList(src.team)) {
                    if (!u.alive || dist(u, at) > 350 + (u.r || 0)) continue;
                    const dmg = Math.min(800, (u.maxHp || 1500) * 0.20);
                    w.dealDamage(src, u, dmg, 'true', false, true, { augment: true, onHit: false });
                    Mayhem.applyCC(src, u, 'fear', 1.25, at);
                }
            }, true);
        }
    },

    /* ===== 45 LÕI BỔ TRỢ CHỦ ĐỘNG TỰ CHẾ (90316..90360: 15 Bạc · 15 Vàng · 15 Kim Cương) ===== */

    // -------------------- 15 LÕI BẠC (Tier 1: 90316..90330) --------------------
    Custom_SpellSmokeVeil: {
        spell: {
            name: 'Bom Khói', nameEn: 'Smoke Bomb', cooldown: 55, range: 420, shape: 'circle', keepStealth: true, aiHint: 'stealth',
            sound: 'aug_stealth', layerSound: 'SummonerGhost',
            desc: 'Tạo màn khói bán kính 280 trong 3,5 giây giúp bạn Tàng Hình và +25% Tốc Chạy khi đứng trong khói.'
        },
        castSpell(st, card, aim, world) {
            const at = spellClampPoint(st.pos, aim, 420);
            world?.augmentFx({ type: 'circle', phase: 'stealth', x: at.x, y: at.y, r: 280, dur: 0.75, color: '#8f9bff' });
            Mayhem.addZone(st, {
                x: at.x, y: at.y, r: 280, dur: 3.5, interval: 0.35, fxInterval: 0.75, phase: 'stealth', color: '#838eff',
                onTick: z => {
                    const u = Mayhem.unitOf(st, world);
                    if (!u?.alive || dist(u, z) > z.r) return;
                    if (Game.time - (st.lastStealthBreakAt || -99) > 0.7) {
                        st.stealthUntil = Math.max(st.stealthUntil || 0, Game.time + 0.55);
                        Mayhem.effectState(st, card).armedUntil = Game.time + 1.2;
                    }
                    Mayhem.timedBuff(st, card, 0.7, () => ({ msPct: 25 }), 1, '_smoke');
                }
            });
            return true;
        },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            if ((state.armedUntil || 0) <= Game.time) return;
            state.armedUntil = 0;
            const src = Mayhem.unitOf(st), s = Mayhem.statsOf(st);
            if (!src || !s) return;
            window.World?.gameSound?.('aug_slash', target, src.team);
            window.World?.dealDamage(src, target, 35 + 60 * levelFrac(st) + s.bonusAD * 0.35, 'phys', false, false, { augment: true, onHit: false });
        }
    },
    Custom_SpellRocketBelt: {
        stats(st, card, add) { add.haste += 15; },
        spell: {
            name: 'Xung Kích Tên Lửa', nameEn: 'Rocket Surge', cooldown: 48, range: 360, shape: 'arrow', width: 90, aiHint: 'dash',
            sound: 'aug_fire',
            desc: 'Lướt nhanh 360 đơn vị về hướng chỉ định và bắn 5 tia lửa hình quạt gây sát thương phép.'
        },
        castSpell(st, card, aim, world) {
            const ang = Math.atan2(aim.y - st.pos.y, aim.x - st.pos.x);
            const dest = spellClampPoint(st.pos, aim, 360);
            Mayhem.startMotion(st, {
                to: dest, dur: 0.20, kind: 'dash', trailColor: '#ff7733',
                onEnd: (pos, w) => {
                    const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!src || !s) return;
                    const dmg = 55 + 70 * levelFrac(st) + s.ap * 0.25 + s.bonusAD * 0.35;
                    const hitSet = new Set();
                    for (const spread of [-0.36, -0.18, 0, 0.18, 0.36]) {
                        const a = ang + spread;
                        const x2 = pos.x + Math.cos(a) * 520, y2 = pos.y + Math.sin(a) * 520;
                        w.augmentFx({ type: 'dash', phase: 'missile', x: pos.x, y: pos.y, x2, y2, dur: 0.34, color: '#ff883d' });
                        for (const u of spellLineHits(src, pos, a, 520, 60, w)) {
                            if (hitSet.has(u)) continue;
                            hitSet.add(u);
                            w.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                        }
                    }
                }
            });
            return true;
        }
    },
    Custom_SpellArcaneCleanse: {
        stats(st, card, add) { add.tenacity += 15; },
        spell: {
            name: 'Giải Trừ', nameEn: 'Purify', cooldown: 68, range: 260, shape: 'self', usableWhileCC: true, aiHint: 'cleanse',
            sound: 'aug_sanctuary', layerSound: 'SummonerBarrier',
            desc: 'Dùng được cả khi bị khống chế: xóa lập tức mọi khống chế & thiêu đốt, nhận Lá Chắn và +35% Tốc Chạy trong 2,5 giây.'
        },
        castSpell(st, card, aim, world) {
            Mayhem.cleanse(st);
            Mayhem.addShield(st, 80 + 120 * levelFrac(st), 2.5);
            Mayhem.timedBuff(st, card, 2.5, () => ({ msPct: 35 }));
            world?.augmentFx({ type: 'circle', phase: 'restore', follow: 1, x: st.pos.x, y: st.pos.y, r: 185, dur: 0.85, color: '#7dffcf' });
            return true;
        }
    },
    Custom_SpellFrostNova: {
        spell: {
            name: 'Bùng Nổ Hàn Băng', nameEn: 'Frost Nova', cooldown: 54, range: 330, shape: 'self', aiHint: 'cc',
            sound: 'aug_frost', layerSound: 'snowballHit',
            desc: 'Tỏa sóng băng bán kính 330 quanh bản thân, gây sát thương phép, Trói Chân 1 giây và Làm Chậm 2 giây.'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
            if (!src || !s) return true;
            const dmg = 65 + 85 * levelFrac(st) + s.ap * 0.40;
            world.augmentFx({ type: 'ult', phase: 'burst', x: st.pos.x, y: st.pos.y, r: 330, dur: 0.5, color: '#70e8ff' });
            for (const u of world.hitList(src.team)) {
                if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, st.pos) > 330 + (u.r || 0)) continue;
                world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                Mayhem.applyCC(src, u, 'root', 1.0, st.pos);
                Mayhem.applyCC(src, u, 'slow', 2.0, st.pos);
            }
            return true;
        },
        damageScale(st, card, target) {
            const tSt = Mayhem.stateOf(target);
            return tSt && ((tSt.rootUntil || 0) > Game.time || (tSt.slowUntil || 0) > Game.time) ? 1.06 : 1;
        }
    },
    Custom_SpellPhantomStep: {
        spell: {
            name: 'Tốc Biến Ngắn', nameEn: 'Short Blink', cooldown: 45, range: 320, shape: 'circle', aiHint: 'dash',
            sound: 'aug_swap', layerSound: 'SummonerFlash',
            desc: 'Dịch chuyển nhanh 320 đơn vị về hướng chỉ định và nhận +25% Tốc Đánh trong 3 giây.'
        },
        castSpell(st, card, aim, world) {
            spellBlink(st, aim, 320, world, '#9e88ff');
            Mayhem.timedBuff(st, card, 3.0, () => ({ as: 25 }));
            return true;
        },
        takedown(st, card) {
            const slot = Mayhem.spellSlotKeyOf(st, card.key);
            const left = st === Game.st ? Game.cdLeft(slot) : Math.max(0, (st.cds?.[slot] || 0) - Game.time);
            if (left > 0) Mayhem.reduceCooldown(st, slot, left * 0.35);
        }
    },
    Custom_SpellShockwavePush: {
        stats(st, card, add) { add.armor += 18; add.mr += 18; },
        spell: {
            name: 'Sóng Đẩy', nameEn: 'Repel Pulse', cooldown: 52, range: 320, shape: 'self', aiHint: 'defensive',
            sound: 'aug_wind',
            desc: 'Phát sóng xung kích đẩy lùi kẻ địch quanh bạn ra xa 280 đơn vị và gây sát thương phép.'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
            if (!src || !s) return true;
            const dmg = 60 + 85 * levelFrac(st) + s.ap * 0.35 + s.bonusAD * 0.40;
            world.augmentFx({ type: 'ult', phase: 'burst', x: st.pos.x, y: st.pos.y, r: 320, dur: 0.45, color: '#9cf0ff' });
            for (const u of world.hitList(src.team)) {
                if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, st.pos) > 320 + (u.r || 0)) continue;
                world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                const ang = Math.atan2(u.y - st.pos.y, u.x - st.pos.x);
                spellSmoothPull(u, u.x + Math.cos(ang) * 280, u.y + Math.sin(ang) * 280, world, 0.22);
            }
            return true;
        }
    },
    Custom_SpellHealingTotem: {
        stats(st, card, add) { add.healShieldPower += 12; },
        spell: {
            name: 'Trụ Hồi Sinh', nameEn: 'Vitality Totem', cooldown: 65, range: 500, shape: 'circle', aiHint: 'defensive',
            sound: 'aug_sanctuary', layerSound: 'SummonerHeal',
            desc: 'Đặt Cọc Sinh Mệnh tồn tại 5 giây (bán kính 320), hồi Máu mỗi giây cho bạn và đồng minh trong vùng.'
        },
        castSpell(st, card, aim, world) {
            const at = spellClampPoint(st.pos, aim, 500);
            world?.augmentFx({ type: 'circle', phase: 'decoy', x: at.x, y: at.y, r: 100, dur: 5.0, color: '#5effb0' });
            Mayhem.addZone(st, {
                x: at.x, y: at.y, r: 320, dur: 5.0, interval: 1.0, fxInterval: 1.0, phase: 'restore', color: '#5effb0',
                onTick: z => {
                    const team = st === Game.st ? 'order' : st.team;
                    for (const ally of Bots.champsOf(team)) {
                        if (!ally.alive || dist(ally, z) > z.r) continue;
                        const aSt = Mayhem.stateOf(ally);
                        const aStats = Mayhem.statsOf(aSt);
                        const amt = 25 + 35 * levelFrac(st) + (aStats?.hp || 1500) * 0.022;
                        Mayhem.healUnit(aSt, amt, st);
                    }
                }
            });
            return true;
        }
    },
    Custom_SpellArcaneSnare: {
        stats(st, card, add) { add.ap += 25; },
        spell: {
            name: 'Trói Ma Pháp', nameEn: 'Arcane Bind', cooldown: 50, range: 850, shape: 'arrow', width: 70, aiHint: 'cc',
            sound: 'aug_hook',
            desc: 'Bắn tia xích ma pháp xuyên lính, Trói Chân tướng địch đầu tiên trúng phải trong 1,3 giây và gây sát thương phép.'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world);
            if (!src) return true;
            const ang = Math.atan2(aim.y - st.pos.y, aim.x - st.pos.x);
            st.facing = ang;
            const startPos = { x: st.pos.x, y: st.pos.y };
            const vx = Math.cos(ang), vy = Math.sin(ang);
            world.spawnProjectile({
                team: src.team, x: startPos.x, y: startPos.y, vx, vy, range: 850, speed: 2100, color: '#b488ff', size: 28, championsOnly: true,
                onHit: d => {
                    if (!d.isChamp || !Mayhem.sameRealm(src, d)) return;
                    Mayhem.withContext(st, card, () => {
                        const s = Mayhem.statsOf(st);
                        const dmg = 70 + 85 * levelFrac(st) + (s?.ap || 0) * 0.45;
                        world.gameSound('aug_hookHit', d, src.team);
                        world.augmentFx({ type: 'dash', phase: 'link', x: st.pos.x, y: st.pos.y, x2: d.x, y2: d.y, dur: 0.4, color: '#a87cff' });
                        world.dealDamage(src, d, dmg, 'magic', false, false, { augment: true, onHit: false });
                        Mayhem.applyCC(src, d, 'root', 1.3, st.pos);
                    });
                }
            });
            world.augmentFx({ type: 'dash', phase: 'trail', x: startPos.x, y: startPos.y, x2: startPos.x + vx * 850, y2: startPos.y + vy * 850, dur: 0.35, color: '#9c78ff' });
            return true;
        }
    },
    Custom_SpellIronAegis: {
        stats(st, card, add) { add.hp += 180; },
        spell: {
            name: 'Bật Giáp Thép', nameEn: 'Iron Bulwark', cooldown: 58, range: 220, shape: 'self', aiHint: 'defensive',
            sound: 'aug_parry', layerSound: 'SummonerBarrier',
            desc: 'Nhận Lá Chắn dày theo Máu tối đa và tăng +25 Giáp, +25 Kháng Phép trong 3 giây.'
        },
        castSpell(st, card, aim, world) {
            const s = Mayhem.statsOf(st);
            Mayhem.addShield(st, 110 + 130 * levelFrac(st) + (s?.hp || 1500) * 0.10, 3.0);
            Mayhem.timedBuff(st, card, 3.0, () => ({ armor: 25, mr: 25 }));
            world?.augmentFx({ type: 'circle', phase: 'shield', follow: 1, x: st.pos.x, y: st.pos.y, r: 155, dur: 3.0, color: '#68c8ff' });
            return true;
        }
    },
    Custom_SpellVenomFlask: {
        spell: {
            name: 'Ném Độc Dược', nameEn: 'Acid Flask', cooldown: 48, range: 650, shape: 'circle', aiHint: 'zone',
            sound: 'aug_venom',
            desc: 'Ném bình độc tạo vùng bán kính 250 trong 4 giây gây sát thương phép mỗi giây, giảm 15% Giáp/KP và Làm Chậm.'
        },
        castSpell(st, card, aim, world) {
            const at = spellClampPoint(st.pos, aim, 650);
            world?.augmentFx({ type: 'dash', phase: 'missile', x: st.pos.x, y: st.pos.y, x2: at.x, y2: at.y, dur: 0.28, color: '#6be04f' });
            Mayhem.addZone(st, {
                x: at.x, y: at.y, r: 250, dur: 4.0, interval: 0.5, fxInterval: 0.9, phase: 'burn', color: '#64df48',
                onTick: (z, w) => {
                    const u0 = Mayhem.unitOf(st, w);
                    if (!u0) return;
                    const dps = 30 + 40 * levelFrac(st);
                    for (const u of w.hitList(u0.team)) {
                        if (!u.alive || !Mayhem.sameRealm(u0, u) || dist(u, z) > z.r + (u.r || 0)) continue;
                        Mayhem.applyResistShred(u, 0.15, 2.0, 1);
                        Mayhem.applyCC(u0, u, 'slow', 0.9, z);
                        w.dealDamage(u0, u, dps * 0.5, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
            });
            return true;
        },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            if (Mayhem.resistShred(target) <= 0) return;
            const src = Mayhem.unitOf(st);
            if (src) window.World?.dealDamage(src, target, 15 + 20 * levelFrac(st), 'magic', false, false, { augment: true, onHit: false });
        }
    },
    Custom_SpellWindGust: {
        stats(st, card, add) { add.msFlat += 20; },
        spell: {
            name: 'Gió Lốc Đẩy', nameEn: 'Gale Blast', cooldown: 52, range: 700, shape: 'arrow', width: 110, aiHint: 'cc',
            sound: 'aug_wind',
            desc: 'Phóng luồng gió đẩy lùi và Hất Tung 0,65 giây kẻ địch dọc đường bay, gây sát thương vật lý.'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world);
            if (!src) return true;
            const ang = Math.atan2(aim.y - st.pos.y, aim.x - st.pos.x);
            st.facing = ang;
            const origin = { x: st.pos.x, y: st.pos.y };
            const hitSet = new Set();
            world.augmentFx({ type: 'dash', phase: 'missile', x: origin.x, y: origin.y, x2: origin.x + Math.cos(ang) * 700, y2: origin.y + Math.sin(ang) * 700, w: 120, dur: 0.42, color: '#8ef5eb' });
            for (let step = 0; step < 4; step++) {
                Mayhem.schedule(st, step * 0.08, w => {
                    const u0 = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!u0 || !s) return;
                    const dmg = 65 + 80 * levelFrac(st) + s.bonusAD * 0.40;
                    const center = { x: origin.x + Math.cos(ang) * (160 + step * 175), y: origin.y + Math.sin(ang) * (160 + step * 175) };
                    for (const u of w.hitList(u0.team)) {
                        if (!u.alive || hitSet.has(u) || !Mayhem.sameRealm(u0, u) || dist(u, center) > 135 + (u.r || 0)) continue;
                        hitSet.add(u);
                        w.dealDamage(u0, u, dmg, 'phys', false, true, { augment: true, onHit: false });
                        Mayhem.applyCC(u0, u, 'air', 0.65, origin);
                        spellSmoothPull(u, u.x + Math.cos(ang) * 180, u.y + Math.sin(ang) * 180, w, 0.2);
                    }
                });
            }
            return true;
        }
    },
    Custom_SpellGoldMagnet: {
        activate(st) { Mayhem.grantGold(st, 250); },
        spell: {
            name: 'Đánh Dấu Tiền Thưởng', nameEn: 'Bounty Mark', cooldown: 60, range: 700, shape: 'target', aiHint: 'burst',
            sound: 'aug_gold', layerSound: 'gold',
            desc: 'Đánh dấu 1 tướng địch trong 5 giây gây sát thương phép; mỗi đòn đánh cướp 15 Vàng (tối đa 5 lần), hạ gục thưởng 120 Vàng!'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world);
            const target = spellTargetEnemy(src, aim, 700, world);
            if (!target) return false;
            const state = Mayhem.effectState(st, card);
            state.bountyTarget = target;
            state.bountyUntil = Game.time + 5.0;
            state.bountyHits = 0;
            world.augmentFx({ type: 'dash', phase: 'link', x: st.pos.x, y: st.pos.y, x2: target.x, y2: target.y, dur: 0.4, color: '#ffd54f' });
            world.augmentFx({ type: 'circle', phase: 'reward', x: target.x, y: target.y, r: 120, dur: 1.0, color: '#ffd54f' });
            world.dealDamage(src, target, 50 + 65 * levelFrac(st), 'magic', false, false, { augment: true, onHit: false });
            return true;
        },
        damageDealt(st, card, target, damage, stats, effects) {
            if (effects?.augment || !target) return;
            const state = Mayhem.effectState(st, card);
            if (state.bountyTarget === target && state.bountyUntil > Game.time && (state.bountyHits || 0) < 5) {
                state.bountyHits = (state.bountyHits || 0) + 1;
                Mayhem.grantGold(st, 15);
            }
        },
        takedown(st, card, victim) {
            const state = Mayhem.effectState(st, card);
            if (state.bountyTarget === victim && state.bountyUntil > Game.time - 2) {
                state.bountyUntil = 0;
                Mayhem.grantGold(st, 120);
            }
        }
    },
    Custom_SpellSparkDash: {
        stats(st, card, add) { add.as += 12; },
        spell: {
            name: 'Xung Điện Lướt', nameEn: 'Volt Dash', cooldown: 50, range: 420, shape: 'arrow', width: 85, aiHint: 'dash',
            sound: 'aug_thunder',
            desc: 'Lướt nhanh xuyên 420 đơn vị, giật sét mọi kẻ địch chạm phải gây sát thương phép và +25% Tốc Đánh trong 3 giây.'
        },
        castSpell(st, card, aim, world) {
            const dest = spellClampPoint(st.pos, aim, 420);
            Mayhem.startMotion(st, {
                to: dest, dur: 0.22, kind: 'dash', trailColor: '#49c8ff',
                onStep: (k, pos, w, m) => {
                    const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!src || !s) return;
                    const dmg = 65 + 90 * levelFrac(st) + s.ap * 0.40 + s.bonusAD * 0.45;
                    for (const u of w.hitList(src.team)) {
                        if (!u.alive || m.hitSet.has(u) || !Mayhem.sameRealm(src, u) || dist(u, pos) > 120 + (u.r || 0)) continue;
                        m.hitSet.add(u);
                        w.augmentFx({ type: 'circle', phase: 'strike', x: u.x, y: u.y, r: 105, dur: 0.3, color: '#7ce8ff' });
                        w.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                },
                onEnd: () => { Mayhem.timedBuff(st, card, 3.0, () => ({ as: 25 })); }
            });
            return true;
        }
    },
    Custom_SpellBloodPactActive: {
        stats(st, card, add) { add.lifesteal += 8; },
        spell: {
            name: 'Khát Máu', nameEn: 'Bloodlust', cooldown: 55, range: 240, shape: 'self', aiHint: 'self',
            sound: 'aug_blood', layerSound: 'SummonerGhost',
            desc: 'Hiến tế 8% Máu hiện tại để nhận +25% Hút Máu Toàn Phần, +22% Tốc Chạy và +18–45 SMCK trong 4,5 giây.'
        },
        castSpell(st, card, aim, world) {
            st.hp = Math.max(1, st.hp * 0.92);
            const adGain = Math.round(18 + 27 * levelFrac(st));
            Mayhem.timedBuff(st, card, 4.5, () => ({ omni: 25, msPct: 22, ad: adGain }));
            Mayhem.effectState(st, card).presenceUntil = Game.time + 4.5;
            world?.augmentFx({ type: 'circle', phase: 'burst', follow: 1, x: st.pos.x, y: st.pos.y, r: 175, dur: 0.65, color: '#ff3668' });
            return true;
        }
    },
    Custom_SpellFlashBomb: {
        stats(st, card, add) { add.haste += 15; add.msFlat += 12; },
        spell: {
            name: 'Quả Cầu Mù', nameEn: 'Flashbang', cooldown: 56, range: 650, shape: 'circle', aiHint: 'cc',
            sound: 'aug_prism',
            desc: 'Ném quả cầu ánh sáng nổ sau 0,65 giây (bán kính 260), gây sát thương phép, Hoảng Sợ 0,9 giây và Làm Chậm 2 giây.'
        },
        castSpell(st, card, aim, world) {
            const at = spellClampPoint(st.pos, aim, 650);
            world?.augmentFx({ type: 'dash', phase: 'missile', x: st.pos.x, y: st.pos.y, x2: at.x, y2: at.y, dur: 0.25, color: '#ffe570' });
            delayedBlast(st, at, 260, 0.65, '#ffe570', '#fff7bd',
                s => 65 + 85 * levelFrac(st) + s.ap * 0.40, 'magic',
                (hits, s, src, w) => {
                    w.gameSound('aug_prism', at, src.team);
                    for (const u of w.hitList(src.team)) {
                        if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, at) > 260 + (u.r || 0)) continue;
                        Mayhem.applyCC(src, u, 'fear', 0.9, at);
                        Mayhem.applyCC(src, u, 'slow', 2.0, at);
                    }
                });
            return true;
        }
    },

    // -------------------- 15 LÕI VÀNG (Tier 2: 90331..90345) --------------------
    Custom_SpellGoldenStasis: {
        stats(st, card, add) { add.armor += 25; add.mr += 25; },
        spell: {
            name: 'Ngưng Đọng Vàng', nameEn: 'Golden Stasis', cooldown: 95, range: 300, shape: 'self', aiHint: 'stasis',
            sound: 'aug_stasis',
            desc: 'Hóa tượng vàng đông cứng Bất Khả Xâm Phạm & Không Thể Bị Chọn Mục Tiêu trong 2,2 giây. Khi hết, nổ sóng vàng gây sát thương phép và hồi 10% Máu đã mất.'
        },
        castSpell(st, card, aim, world) {
            st.stasisUntil = Game.time + 2.2;
            Mayhem.lockAction(st, 2.2);
            Mayhem.effectState(st, card).presenceUntil = Game.time + 2.2;
            world?.augmentFx({ type: 'circle', phase: 'stasis', follow: 1, x: st.pos.x, y: st.pos.y, r: 145, dur: 2.2, color: '#ffdf5c' });
            Mayhem.schedule(st, 2.2, w => {
                const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                if (!src || !s) return;
                w.gameSound('aug_prism', st.pos, src.team);
                Mayhem.healUnit(st, Math.max(0, s.hp - st.hp) * 0.10);
                const dmg = 90 + 105 * levelFrac(st) + s.ap * 0.45 + s.bonusAD * 0.45;
                w.augmentFx({ type: 'ult', phase: 'burst', x: st.pos.x, y: st.pos.y, r: 300, dur: 0.5, color: '#ffe57a' });
                for (const u of w.hitList(src.team)) {
                    if (u.alive && Mayhem.sameRealm(src, u) && dist(u, st.pos) <= 300 + (u.r || 0)) {
                        w.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
            });
            return true;
        }
    },
    Custom_SpellCastleSwap: {
        stats(st, card, add) { add.hp += 250; add.healShieldPower += 15; },
        spell: {
            name: 'Nhập Thành', nameEn: 'Castle', cooldown: 72, range: 950, shape: 'circle', aiHint: 'ally',
            sound: 'aug_swap', layerSound: 'SummonerFlash',
            desc: 'Hoán đổi vị trí tức thời với tướng đồng minh gần con trỏ nhất! Cả hai nhận Lá Chắn lớn và +30% Tốc Chạy trong 3 giây.'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
            if (!src || !s) return true;
            const ally = spellTargetAlly(src, aim, 950);
            const shieldAmt = 130 + 160 * levelFrac(st) + s.hp * 0.10;
            if (ally) {
                const p1 = { x: st.pos.x, y: st.pos.y }, p2 = { x: ally.x, y: ally.y };
                const aSt = Mayhem.stateOf(ally);
                world.augmentFx({ type: 'dash', phase: 'link', x: p1.x, y: p1.y, x2: p2.x, y2: p2.y, dur: 0.55, color: '#78e0ff' });
                st.pos.x = p2.x; st.pos.y = p2.y;
                if (aSt?.pos) { aSt.pos.x = p1.x; aSt.pos.y = p1.y; }
                Mayhem.onMobility(st, p1, st.pos);
                Mayhem.addShield(st, shieldAmt, 3.0);
                Mayhem.timedBuff(st, card, 3.0, () => ({ msPct: 30 }));
                if (aSt) {
                    Mayhem.addShield(aSt, shieldAmt, 3.0);
                    Mayhem.timedBuff(aSt, card, 3.0, () => ({ msPct: 30 }));
                }
                world.augmentFx({ type: 'circle', phase: 'shield', x: p1.x, y: p1.y, r: 150, dur: 0.65, color: '#8ef5ff' });
                world.augmentFx({ type: 'circle', phase: 'shield', x: p2.x, y: p2.y, r: 150, dur: 0.65, color: '#8ef5ff' });
            } else {
                spellBlink(st, aim, 450, world, '#78e0ff');
                Mayhem.addShield(st, shieldAmt, 3.0);
                Mayhem.timedBuff(st, card, 3.0, () => ({ msPct: 30 }));
            }
            return true;
        }
    },
    Custom_SpellShadowClone: {
        stats(st, card, add) { add.lethality += 18; },
        spell: {
            name: 'Ảnh Phân Thân', nameEn: 'Shadow Decoy', cooldown: 68, range: 480, shape: 'circle', keepStealth: true, aiHint: 'stealth',
            sound: 'aug_stealth', recastSound: 'aug_swap',
            desc: 'Lướt nhanh về trước, để lại Phân Thân Ảnh tồn tại 3,5 giây và Tàng Hình 1,5 giây. Tái kích hoạt để đổi chỗ về Phân Thân và kích nổ gây sát thương phép!'
        },
        castSpell(st, card, aim, world, ctx) {
            const state = Mayhem.effectState(st, card);
            const detonateAt = (at) => {
                const src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
                if (!src || !s) return;
                const dmg = 95 + 115 * levelFrac(st) + s.bonusAD * 0.55 + s.ap * 0.50;
                world.gameSound('aug_fire', at, src.team);
                world.augmentFx({ type: 'ult', phase: 'burst', x: at.x, y: at.y, r: 280, dur: 0.5, color: '#b466ff' });
                for (const u of world.hitList(src.team)) {
                    if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, at) > 280 + (u.r || 0)) continue;
                    world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    Mayhem.applyCC(src, u, 'slow', 1.8, at);
                }
            };
            if (ctx?.recasting && state.clonePos) {
                const from = { ...st.pos };
                const targetPos = { ...state.clonePos };
                state.recastUntil = 0;
                state.clonePos = null;
                state.presenceUntil = 0;
                if (state.cloneFx) { world.stopAugmentEffect(state.cloneFx); state.cloneFx = null; }
                world.augmentFx({ type: 'dash', phase: 'echo', x: from.x, y: from.y, x2: targetPos.x, y2: targetPos.y, dur: 0.45, color: '#c47dff' });
                st.pos.x = targetPos.x; st.pos.y = targetPos.y;
                Mayhem.clampToRealm(Mayhem.unitOf(st, world), st.pos);
                Mayhem.onMobility(st, from, st.pos);
                detonateAt(from);
                return { cd: 68 };
            }
            const origin = { x: st.pos.x, y: st.pos.y };
            const dest = spellClampPoint(origin, aim, 480);
            Mayhem.startMotion(st, { to: dest, dur: 0.18, kind: 'dash', trailColor: '#9c5cff' });
            Mayhem.grantStealth(st, 1.5);
            state.clonePos = origin;
            state.recastUntil = Game.time + 3.5;
            state.presenceUntil = Game.time + 3.5;
            const fxObj = { type: 'circle', phase: 'decoy', x: origin.x, y: origin.y, r: 120, dur: 3.5, color: '#b466ff' };
            world.augmentFx(fxObj);
            state.cloneFx = fxObj;
            Mayhem.schedule(st, 3.5, () => {
                if (!state.clonePos) return;
                const pos = state.clonePos;
                state.clonePos = null;
                state.recastUntil = 0;
                state.cloneFx = null;
                detonateAt(pos);
                const slot = Mayhem.spellSlotKeyOf(st, card.key);
                if (st === Game.st) Game.startCd(slot, 64.5);
                else st.kit?.a?.startCd(slot, 64.5);
            });
            return 'recast';
        }
    },
    Custom_SpellSpiritHook: {
        spell: {
            name: 'Bàn Tay Ma Ám', nameEn: 'Spectral Hook', cooldown: 68, range: 950, shape: 'arrow', width: 80, aiHint: 'cc',
            sound: 'aug_hook',
            desc: 'Phóng móc linh hồn bay nhanh kéo tướng địch đầu tiên trúng phải thẳng về trước mặt bạn, Choáng 0,9 giây và gây sát thương phép.'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world);
            if (!src) return true;
            const ang = Math.atan2(aim.y - st.pos.y, aim.x - st.pos.x);
            Mayhem.lockAction(st, 0.22, ang);
            const startPos = { x: st.pos.x, y: st.pos.y };
            const vx = Math.cos(ang), vy = Math.sin(ang);
            world.spawnProjectile({
                team: src.team, x: startPos.x, y: startPos.y, vx, vy, range: 950, speed: 2050, color: '#5effd2', size: 32, championsOnly: true,
                onHit: first => {
                    if (!first.isChamp || !Mayhem.sameRealm(src, first)) return;
                    Mayhem.withContext(st, card, () => {
                        const s = Mayhem.statsOf(st);
                        world.gameSound('aug_hookHit', first, src.team);
                        world.augmentFx({ type: 'dash', phase: 'link', x: st.pos.x, y: st.pos.y, x2: first.x, y2: first.y, dur: 0.45, color: '#5effd2' });
                        const pullX = st.pos.x + Math.cos(ang) * 140, pullY = st.pos.y + Math.sin(ang) * 140;
                        spellSmoothPull(first, pullX, pullY, world, 0.22);
                        const dmg = 90 + 115 * levelFrac(st) + (s?.ap || 0) * 0.50 + (s?.bonusAD || 0) * 0.50;
                        world.dealDamage(src, first, dmg, 'magic', false, false, { augment: true, onHit: false });
                        Mayhem.applyCC(src, first, 'stun', 0.9, st.pos);
                        const state = Mayhem.effectState(st, card);
                        state.hookTarget = first;
                        state.hookUntil = Game.time + 3.0;
                    });
                }
            });
            world.augmentFx({ type: 'dash', phase: 'trail', x: startPos.x, y: startPos.y, x2: startPos.x + vx * 950, y2: startPos.y + vy * 950, dur: 0.4, color: '#5effd2' });
            return true;
        },
        damageScale(st, card, target) {
            const state = Mayhem.effectState(st, card);
            return state.hookTarget === target && state.hookUntil > Game.time ? 1.12 : 1;
        }
    },
    Custom_SpellWindSanctuary: {
        stats(st, card, add) { add.haste += 20; },
        spell: {
            name: 'Vòm Chắn Đạn', nameEn: 'Tempest Dome', cooldown: 78, range: 330, shape: 'self', aiHint: 'zone',
            sound: 'aug_wind', layerSound: 'SummonerBarrier',
            desc: 'Dựng vòm gió bán kính 330 trong 3,5 giây — liên tục tạo Lá Chắn cho đồng minh và +30% Tốc Đánh, +25% Tốc Chạy khi đứng trong vòm.'
        },
        castSpell(st, card, aim, world) {
            const at = { x: st.pos.x, y: st.pos.y };
            Mayhem.addZone(st, {
                x: at.x, y: at.y, r: 330, dur: 3.5, interval: 0.7, fxInterval: 0.85, phase: 'shield', color: '#8af5e8',
                onTick: z => {
                    const team = st === Game.st ? 'order' : st.team;
                    for (const ally of Bots.champsOf(team)) {
                        if (!ally.alive || dist(ally, z) > z.r) continue;
                        const aSt = Mayhem.stateOf(ally);
                        Mayhem.addShield(aSt, 50 + 70 * levelFrac(st), 1.4);
                        Mayhem.timedBuff(aSt, card, 1.0, () => ({ as: 30, msPct: 25 }));
                    }
                }
            });
            return true;
        }
    },
    Custom_SpellGravityWell: {
        stats(st, card, add) { add.ap += 35; add.ad += 20; },
        spell: {
            name: 'Triệu Hồi Hố Đen', nameEn: 'Gravity Well', cooldown: 80, range: 750, shape: 'circle', aiHint: 'cc',
            sound: 'aug_gravity',
            desc: 'Tạo vùng trọng lực bán kính 310 (cảnh báo 0,9 giây) kéo toàn bộ kẻ địch vào tâm, Choáng 1,1 giây và gây sát thương phép!'
        },
        castSpell(st, card, aim, world) {
            const at = spellClampPoint(st.pos, aim, 750);
            delayedBlast(st, at, 310, 0.9, '#9f66ff', '#d59cff',
                s => 105 + 125 * levelFrac(st) + s.ap * 0.55 + s.bonusAD * 0.50, 'magic',
                (hits, s, src, w) => {
                    w.gameSound('aug_gravity', at, src.team);
                    for (const u of w.hitList(src.team)) {
                        if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, at) > 310 + (u.r || 0)) continue;
                        spellSmoothPull(u, at.x + (u.x - at.x) * 0.22, at.y + (u.y - at.y) * 0.22, w, 0.22);
                        Mayhem.applyCC(src, u, 'stun', 1.1, at);
                    }
                });
            return true;
        }
    },
    Custom_SpellMirrorParry: {
        stats(st, card, add) { add.ad += 25; add.tenacity += 15; },
        spell: {
            name: 'Tư Thế Phản Kích', nameEn: 'Riposte', cooldown: 68, range: 320, shape: 'self', aiHint: 'defensive',
            sound: 'aug_parry',
            desc: 'Vào thế thủ đứng yên tại chỗ 1,25 giây (miễn khống chế & chặn 75% sát thương), rồi quét kiếm bán kính 320 gây sát thương vật lý + 55% sát thương đã chặn và Choáng 1,1 giây!'
        },
        castSpell(st, card, aim, world) {
            const ang = Math.atan2((aim?.y ?? st.pos.y) - st.pos.y, (aim?.x ?? st.pos.x + 1) - st.pos.x);
            st.parryUntil = Game.time + 1.25;
            st.parryMitigation = 0.75;
            st.parryBlocked = 0;
            st.ccImmuneUntil = Math.max(st.ccImmuneUntil || 0, Game.time + 1.25);
            Mayhem.lockAction(st, 1.25, ang);
            Mayhem.effectState(st, card).presenceUntil = Game.time + 1.25;
            world?.augmentFx({ type: 'circle', phase: 'shield', follow: 1, x: st.pos.x, y: st.pos.y, r: 165, dur: 1.25, color: '#e6f4ff' });
            Mayhem.schedule(st, 1.25, w => {
                const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                if (!src || !s) return;
                const blocked = st.parryBlocked || 0;
                st.parryBlocked = 0;
                const dmg = 90 + 105 * levelFrac(st) + blocked * 0.55;
                w.gameSound('aug_slash', st.pos, src.team);
                w.augmentFx({ type: 'ult', phase: 'burst', x: st.pos.x, y: st.pos.y, r: 320, dur: 0.45, color: blocked > 10 ? '#ffe680' : '#cceeff' });
                for (const u of w.hitList(src.team)) {
                    if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, st.pos) > 320 + (u.r || 0)) continue;
                    w.dealDamage(src, u, dmg, 'phys', blocked > 10, true, { augment: true, onHit: false });
                    if (blocked > 10) Mayhem.applyCC(src, u, 'stun', 1.1, st.pos);
                }
            });
            return true;
        }
    },
    Custom_SpellThunderCall: {
        spell: {
            name: 'Gọi Sét Trời', nameEn: 'Storm Call', cooldown: 72, range: 850, shape: 'circle', aiHint: 'burst',
            sound: 'aug_thunder',
            desc: 'Đánh dấu vùng bán kính 280 (cảnh báo 0,9 giây) rồi giáng 3 tia sét liên tiếp gây sát thương phép, bào mòn 20% Giáp/KP và giảm hồi chiêu Q/W/E.'
        },
        castSpell(st, card, aim, world) {
            const at = spellClampPoint(st.pos, aim, 850);
            world?.augmentFx({ type: 'circle', phase: 'warning', x: at.x, y: at.y, r: 280, dur: 0.9, color: '#58d4ff' });
            for (let i = 0; i < 3; i++) {
                Mayhem.schedule(st, 0.9 + i * 0.42, w => {
                    const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!src || !s) return;
                    const dmg = 50 + 65 * levelFrac(st) + s.ap * 0.28 + s.bonusAD * 0.30;
                    w.gameSound('aug_thunder', at, src.team);
                    w.augmentFx({ type: 'bolt', phase: 'burst', x: at.x, y: at.y, r: 280, dur: 0.4, color: '#9cf5ff' });
                    let hitChamp = false;
                    for (const u of w.hitList(src.team)) {
                        if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, at) > 280 + (u.r || 0)) continue;
                        Mayhem.applyResistShred(u, 0.20, 4.0, 1);
                        w.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                        if (u.isChamp) hitChamp = true;
                    }
                    if (hitChamp) {
                        for (const k of ['Q', 'W', 'E']) {
                            const left = st === Game.st ? Game.cdLeft(k) : Math.max(0, (st.cds?.[k] || 0) - Game.time);
                            if (left > 0) Mayhem.reduceCooldown(st, k, left * 0.15);
                        }
                    }
                });
            }
            return true;
        }
    },
    Custom_SpellClownBox: {
        spell: {
            name: 'Đặt Hộp Hề', nameEn: 'Jack-in-the-Box', cooldown: 58, range: 480, shape: 'circle', aiHint: 'zone',
            sound: 'aug_stealth',
            desc: 'Đặt Hộp Hề ẩn hình (tồn tại 14 giây). Khi kẻ địch bước vào bán kính 235, Hộp bật dậy gây Hoảng Sợ 1,2 giây và nổ sát thương phép!'
        },
        castSpell(st, card, aim, world) {
            const at = spellClampPoint(st.pos, aim, 480);
            world?.augmentFx({ type: 'circle', phase: 'decoy', x: at.x, y: at.y, r: 105, dur: 1.1, color: '#c45cff' });
            Mayhem.addZone(st, {
                x: at.x, y: at.y, r: 110, dur: 14.0, interval: 1.5, fxInterval: 1.8, phase: 'decoy', color: '#a84fff',
                triggerRadius: 235, oneShot: true, persistOnDeath: true,
                onTrigger: (z, hit, w) => {
                    const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!src || !s) return;
                    const dmg = 105 + 130 * levelFrac(st) + s.ap * 0.60 + s.bonusAD * 0.50;
                    w.gameSound('aug_fire', z, src.team);
                    w.gameSound('aug_fear', z, src.team);
                    w.augmentFx({ type: 'ult', phase: 'burst', x: z.x, y: z.y, r: 270, dur: 0.55, color: '#ff52b8' });
                    for (const u of w.hitList(src.team)) {
                        if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, z) > 270 + (u.r || 0)) continue;
                        w.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                        Mayhem.applyCC(src, u, 'fear', 1.2, z);
                    }
                }
            });
            return true;
        },
        extraTrueDamage(st, card, target, damage) {
            const tSt = Mayhem.stateOf(target);
            return tSt && (tSt.fearUntil || 0) > Game.time ? damage * 0.15 : 0;
        }
    },
    Custom_SpellBerserkCharge: {
        stats(st, card, add) { add.hp += 300; },
        spell: {
            name: 'Húc Đổ Chiến Tuyến', nameEn: 'Vanguard Charge', cooldown: 72, range: 650, shape: 'arrow', width: 120, aiHint: 'dash',
            sound: 'aug_charge',
            desc: 'Xóa làm chậm và lao xung phong xuyên qua mặt đất tới vị trí chỉ định (tầm 650), Hất Tung kẻ địch dọc đường 0,9 giây, gây sát thương vật lý và nhận Lá Chắn!'
        },
        castSpell(st, card, aim, world) {
            st.slowUntil = 0;
            const dest = spellClampPoint(st.pos, aim, 650);
            Mayhem.startMotion(st, {
                to: dest, dur: 0.34, kind: 'dash', trailColor: '#e69b50',
                onStep: (k, pos, w, m) => {
                    const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!src || !s) return;
                    const dmg = 100 + 125 * levelFrac(st) + s.bonusAD * 0.65 + s.hp * 0.05;
                    for (const u of w.hitList(src.team)) {
                        if (!u.alive || m.hitSet.has(u) || !Mayhem.sameRealm(src, u) || dist(u, pos) > 155 + (u.r || 0)) continue;
                        m.hitSet.add(u);
                        w.dealDamage(src, u, dmg, 'phys', false, true, { augment: true, onHit: false });
                        Mayhem.applyCC(src, u, 'air', 0.9, pos);
                    }
                },
                onEnd: (pos, w, m) => {
                    const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!src || !s) return;
                    w.gameSound('aug_fire', pos, src.team);
                    w.augmentFx({ type: 'ult', phase: 'burst', x: pos.x, y: pos.y, r: 245, dur: 0.45, color: '#ffb866' });
                    const dmg = 100 + 125 * levelFrac(st) + s.bonusAD * 0.65 + s.hp * 0.05;
                    for (const u of w.hitList(src.team)) {
                        if (!u.alive || m.hitSet.has(u) || !Mayhem.sameRealm(src, u) || dist(u, pos) > 245 + (u.r || 0)) continue;
                        m.hitSet.add(u);
                        w.dealDamage(src, u, dmg, 'phys', false, true, { augment: true, onHit: false });
                        Mayhem.applyCC(src, u, 'air', 0.9, pos);
                    }
                    Mayhem.addShield(st, s.hp * (m.hitSet.size > 0 ? 0.13 : 0.09), 3.5);
                }
            });
            return true;
        }
    },
    Custom_SpellSoulTether: {
        stats(st, card, add) { add.omni += 12; },
        spell: {
            name: 'Nối Mệnh', nameEn: 'Soul Tether', cooldown: 70, range: 620, shape: 'target', aiHint: 'burst',
            sound: 'aug_gravity',
            desc: 'Nối xích linh hồn vào tướng địch trong 3 giây, hút Máu liên tục. Sau 3 giây nếu không thoát tầm 680, mục tiêu bị Trói Chân 1,4 giây và nổ sát thương phép!'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world);
            const target = spellTargetEnemy(src, aim, 620, world);
            if (!target) return false;
            const state = Mayhem.effectState(st, card);
            state.tetherTarget = target;
            state.tetherEnd = Game.time + 3.0;
            for (let i = 0; i < 3; i++) {
                Mayhem.schedule(st, i * 1.0, w => {
                    const u0 = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!u0 || !s || !target.alive || !Mayhem.sameRealm(u0, target) || dist(u0, target) > 680) {
                        state.tetherTarget = null;
                        return;
                    }
                    w.augmentFx({ type: 'dash', phase: 'drain', x: target.x, y: target.y, x2: u0.x, y2: u0.y, dur: 0.95, color: '#64f5d2' });
                    const tickDmg = 40 + 50 * levelFrac(st) + s.ap * 0.22;
                    const dealt = w.dealDamage(u0, target, tickDmg, 'magic', false, false, { augment: true, onHit: false }) || 0;
                    if (dealt > 0) Mayhem.healUnit(st, dealt * 0.70);
                });
            }
            Mayhem.schedule(st, 3.0, w => {
                const u0 = Mayhem.unitOf(st, w);
                if (!u0 || state.tetherTarget !== target || !target.alive || !Mayhem.sameRealm(u0, target) || dist(u0, target) > 680) return;
                state.tetherTarget = null;
                w.gameSound('aug_hookHit', target, u0.team);
                w.augmentFx({ type: 'circle', phase: 'burst', x: target.x, y: target.y, r: 170, dur: 0.5, color: '#78ffe0' });
                w.dealDamage(u0, target, 100 + 115 * levelFrac(st), 'magic', false, false, { augment: true, onHit: false });
                Mayhem.applyCC(u0, target, 'root', 1.4, u0);
            });
            return true;
        }
    },
    Custom_SpellFrostTomb: {
        stats(st, card, add) { add.ap += 35; add.hp += 200; },
        spell: {
            name: 'Đóng Băng Mục Tiêu', nameEn: 'Glacial Tomb', cooldown: 85, range: 620, shape: 'target', aiHint: 'cc',
            sound: 'aug_frost',
            desc: 'Đông cứng 1 tướng địch trong khối băng — Choáng 1,4 giây và tỏa sóng băng bán kính 300 gây sát thương phép + Làm Chậm 2,5 giây xung quanh!'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
            const target = spellTargetEnemy(src, aim, 620, world);
            if (!target || !s) return false;
            const dmg = 100 + 125 * levelFrac(st) + s.ap * 0.55;
            const applied = Mayhem.applyCC(src, target, 'stun', 1.4, st.pos);
            const tSt = Mayhem.stateOf(target);
            if (tSt && applied > 0) tSt.frostTombUntil = Math.max(tSt.frostTombUntil || 0, Game.time + applied);
            world.augmentFx({ type: 'circle', phase: 'stasis', x: target.x, y: target.y, r: 130, dur: Math.max(0.8, applied || 1.4), color: '#7cf0ff' });
            world.augmentFx({ type: 'ult', phase: 'burst', x: target.x, y: target.y, r: 300, dur: 0.6, color: '#b5f8ff' });
            for (const u of world.hitList(src.team)) {
                if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, target) > 300 + (u.r || 0)) continue;
                world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                if (u !== target) Mayhem.applyCC(src, u, 'slow', 2.5, target);
            }
            return true;
        }
    },
    Custom_SpellSunfireNova: {
        stats(st, card, add) { add.hp += 350; },
        spell: {
            name: 'Bùng Cháy Toàn Thân', nameEn: 'Solar Ignition', cooldown: 70, range: 320, shape: 'self', aiHint: 'self',
            sound: 'aug_fire',
            desc: 'Kích hoạt Hào Quang Thái Dương bám theo thân tướng trong 5 giây (bán kính 320), thiêu đốt kẻ địch mỗi giây, tăng +35 Giáp/KP và nổ lớn khi kết thúc!'
        },
        castSpell(st, card, aim, world) {
            Mayhem.timedBuff(st, card, 5.0, () => ({ armor: 35, mr: 35 }));
            Mayhem.effectState(st, card).presenceUntil = Game.time + 5.0;
            for (let i = 0; i < 5; i++) {
                Mayhem.schedule(st, i * 1.0, w => {
                    const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!src || !s) return;
                    const dmg = 40 + 55 * levelFrac(st) + s.hp * 0.03;
                    w.augmentFx({ type: 'circle', phase: 'burn', follow: 1, x: st.pos.x, y: st.pos.y, r: 320, dur: 0.95, color: '#ff8829' });
                    for (const u of w.hitList(src.team)) {
                        if (u.alive && Mayhem.sameRealm(src, u) && dist(u, st.pos) <= 320 + (u.r || 0)) {
                            w.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                        }
                    }
                });
            }
            Mayhem.schedule(st, 5.0, w => {
                const src = Mayhem.unitOf(st, w);
                if (!src) return;
                w.gameSound('aug_fire', st.pos, src.team);
                w.augmentFx({ type: 'ult', phase: 'burst', x: st.pos.x, y: st.pos.y, r: 340, dur: 0.5, color: '#ffc252' });
                const boom = 85 + 100 * levelFrac(st);
                for (const u of w.hitList(src.team)) {
                    if (u.alive && Mayhem.sameRealm(src, u) && dist(u, st.pos) <= 340 + (u.r || 0)) {
                        w.dealDamage(src, u, boom, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
            });
            return true;
        }
    },
    Custom_SpellExecutionDash: {
        spell: {
            name: 'Ám Sát Sau Lưng', nameEn: 'Phantom Cut', cooldown: 65, range: 600, shape: 'target', aiHint: 'burst',
            sound: 'aug_slash', layerSound: 'SummonerFlash',
            desc: 'Dịch chuyển ra sau lưng tướng địch gần con trỏ nhất, chém sát thương vật lý mạnh (+40% nếu mục tiêu dưới 40% Máu) và nhận +35% Tốc Chạy.'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
            const target = spellTargetEnemy(src, aim, 600, world);
            if (!target || !s) return false;
            const from = { ...st.pos };
            const ang = Math.atan2(target.y - st.pos.y, target.x - st.pos.x);
            const behindPt = Mode.clampToLane({ x: target.x + Math.cos(ang) * 110, y: target.y + Math.sin(ang) * 110 });
            Mayhem.clampToRealm(src, behindPt);
            st.pos.x = behindPt.x; st.pos.y = behindPt.y;
            const faceAng = Math.atan2(target.y - st.pos.y, target.x - st.pos.x);
            Mayhem.lockAction(st, 0.16, faceAng);
            Mayhem.onMobility(st, from, st.pos);
            world.augmentFx({ type: 'dash', phase: 'echo', x: from.x, y: from.y, x2: st.pos.x, y2: st.pos.y, dur: 0.4, color: '#ff3d6e' });
            const exec = target.hp < (target.maxHp || 1) * 0.40;
            const dmg = (95 + 120 * levelFrac(st) + s.bonusAD * 0.70) * (exec ? 1.40 : 1);
            world.augmentFx({ type: 'circle', phase: 'burst', x: target.x, y: target.y, r: 165, dur: 0.4, color: exec ? '#ff2457' : '#ff7096' });
            world.dealDamage(src, target, dmg, 'phys', exec, false, { augment: true, onHit: false });
            Mayhem.timedBuff(st, card, 2.0, () => ({ msPct: 35 }));
            return true;
        },
        damageScale(st, card, target) {
            const src = Mayhem.unitOf(st);
            return src && Mayhem.isBehind(src, target) ? 1.12 : 1;
        }
    },
    Custom_SpellTimeAnchor: {
        stats(st, card, add) { add.haste += 22; },
        spell: {
            name: 'Ghim Thời Gian', nameEn: 'Chrono Anchor', cooldown: 85, range: 280, shape: 'self', aiHint: 'defensive',
            sound: 'aug_chrono', recastSound: 'aug_chrono',
            desc: 'Ghim vị trí & Máu hiện tại trong 4,5 giây. Tái kích hoạt (hoặc tự tua ngược khi sắp tử vong!) để quay về Mỏ Neo, hồi 50% Máu đã mất và phát nổ sát thương phép!'
        },
        castSpell(st, card, aim, world, ctx) {
            const state = Mayhem.effectState(st, card);
            const triggerRewind = () => {
                if (!state.anchorPos) return false;
                const pos = state.anchorPos, savedHp = state.anchorHp || st.hp;
                state.anchorPos = null;
                state.recastUntil = 0;
                state.presenceUntil = 0;
                st.onFatalSave = null;
                if (state.anchorFx) { world.stopAugmentEffect(state.anchorFx); state.anchorFx = null; }
                const from = { ...st.pos };
                st.pos.x = pos.x; st.pos.y = pos.y;
                Mayhem.clampToRealm(Mayhem.unitOf(st, world), st.pos);
                Mayhem.onMobility(st, from, st.pos);
                const heal = Math.max(80, (savedHp - Math.max(0, st.hp)) * 0.50);
                Mayhem.healUnit(st, heal);
                const src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
                world.gameSound('aug_chrono', pos, src?.team);
                world.augmentFx({ type: 'dash', phase: 'echo', x: from.x, y: from.y, x2: pos.x, y2: pos.y, dur: 0.45, color: '#60f5e8' });
                world.augmentFx({ type: 'ult', phase: 'burst', x: pos.x, y: pos.y, r: 280, dur: 0.5, color: '#8effea' });
                if (src && s) {
                    const dmg = 90 + 110 * levelFrac(st) + s.ap * 0.50;
                    for (const u of world.hitList(src.team)) {
                        if (u.alive && Mayhem.sameRealm(src, u) && dist(u, pos) <= 280 + (u.r || 0)) {
                            world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                        }
                    }
                }
                const slot = Mayhem.spellSlotKeyOf(st, card.key);
                if (st === Game.st) Game.startCd(slot, 85);
                else st.kit?.a?.startCd(slot, 85);
                return true;
            };
            if (ctx?.recasting && state.anchorPos) {
                triggerRewind();
                return { cd: 85 };
            }
            state.anchorPos = { x: st.pos.x, y: st.pos.y };
            state.anchorHp = st.hp;
            state.recastUntil = Game.time + 4.5;
            state.presenceUntil = Game.time + 4.5;
            st.onFatalSave = () => {
                if (!state.anchorPos || state.recastUntil <= Game.time) return false;
                Mayhem.withContext(st, card, () => triggerRewind());
                return true;
            };
            const fxObj = { type: 'circle', phase: 'decoy', x: st.pos.x, y: st.pos.y, r: 125, dur: 4.5, color: '#60f5e8' };
            world.augmentFx(fxObj);
            state.anchorFx = fxObj;
            Mayhem.schedule(st, 4.5, () => {
                if (!state.anchorPos) return;
                state.anchorPos = null;
                state.recastUntil = 0;
                state.anchorFx = null;
                st.onFatalSave = null;
                const slot = Mayhem.spellSlotKeyOf(st, card.key);
                if (st === Game.st) Game.startCd(slot, 80.5);
                else st.kit?.a?.startCd(slot, 80.5);
            });
            return 'recast';
        }
    },

    // -------------------- 15 LÕI KIM CƯƠNG / LĂNG KÍNH (Tier 3: 90346..90360) --------------------
    Custom_SpellDeathRealm: {
        spell: {
            name: 'Kéo Vào Vương Quốc', nameEn: 'Realm of Death', cooldown: 125, range: 680, shape: 'target', aiHint: 'duel',
            sound: 'aug_realm',
            desc: 'Sau 0,3 giây kết nối, kéo 1 tướng địch vào <b>Chiều Không Gian Tử Vong</b> (bán kính 560) trong <b>5,5 giây</b>! Cô lập hoàn toàn, cướp 12% chỉ số đối thủ (+15% Tốc Chạy). Hạ gục bên trong giữ chỉ số thêm 10 giây và hồi 25% Máu tối đa!'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world);
            const target = spellTargetEnemy(src, aim, 680, world);
            if (!target) return false;
            const ang = Math.atan2(target.y - st.pos.y, target.x - st.pos.x);
            Mayhem.lockAction(st, 0.28, ang);
            world.augmentFx({ type: 'dash', phase: 'link', x: st.pos.x, y: st.pos.y, x2: target.x, y2: target.y, dur: 0.6, color: '#38f5cf' });
            Mayhem.schedule(st, 0.28, w => {
                const u0 = Mayhem.unitOf(st, w);
                if (!u0?.alive || !target?.alive) return;
                const tStats = target.isPlayer ? Game.s : (target.s || { ad: 120, ap: 0, armor: target.armor || 60, mr: target.mr || 45, as: 1, hp: target.maxHp || 2400 });
                const stolen = {
                    ad: Math.max(12, Math.round((tStats.ad || 100) * 0.12)),
                    ap: Math.round((tStats.ap || 0) * 0.12),
                    armor: Math.max(10, Math.round((tStats.armor || 50) * 0.12)),
                    mr: Math.max(8, Math.round((tStats.mr || 40) * 0.12)),
                    as: Math.max(12, Math.round((tStats.as || 1) * 12)),
                    hp: Math.max(150, Math.round((tStats.hp || target.maxHp || 2000) * 0.12)),
                    msPct: 15
                };
                const debuff = { ad: -stolen.ad, ap: -stolen.ap, armor: -stolen.armor, mr: -stolen.mr };
                const state = Mayhem.effectState(st, card);
                state.presenceUntil = Game.time + 5.5;
                Mayhem.timedBuff(st, card, 5.5, () => stolen, 1, '_realm');
                if (!target.practiceDummy) {
                    const tSt = Mayhem.stateOf(target);
                    if (tSt) Mayhem.timedBuff(tSt, card, 5.5, () => debuff, 1, '_realm_debuff');
                }
                Mayhem.startRealm(st, target, {
                    r: 560, dur: 5.5, color: '#1de8b8', edgeColor: '#9b6bff',
                    onKill: (winner) => {
                        if (winner !== u0) return;
                        state.presenceUntil = Game.time + 10.0;
                        Mayhem.timedBuff(st, card, 10.0, () => stolen, 1, '_realm_win');
                        const s = Mayhem.statsOf(st);
                        if (s) Mayhem.healUnit(st, s.hp * 0.25);
                        if (st === Game.st) Chat.sys('★ Chiến thắng Vương Quốc Tử Vong — giữ toàn bộ chỉ số cướp được trong 10 giây!', 'team');
                    }
                });
            });
            return true;
        },
        damageScale(st) {
            const u = Mayhem.unitOf(st);
            return u && Mayhem.realmOf(u) ? 1.10 : 1;
        }
    },
    Custom_SpellBladeWaltz: {
        stats(st, card, add) { add.ad += 25; add.as += 20; },
        spell: {
            name: 'Liên Hoàn Kiếm Vũ', nameEn: 'Blade Waltz', cooldown: 110, range: 650, shape: 'target', aiHint: 'burst',
            sound: 'aug_slash',
            desc: 'Trở nên Không Thể Bị Chọn Mục Tiêu trong 1,8 giây, tự động lướt chém 6 nhát chớp nhoáng qua các kẻ địch xung quanh mục tiêu!'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world);
            const first = spellTargetEnemy(src, aim, 650, world);
            if (!first) return false;
            st.untargetableUntil = Game.time + 1.85;
            st.invulnUntil = Math.max(st.invulnUntil || 0, Game.time + 1.85);
            Mayhem.lockAction(st, 1.85);
            Mayhem.effectState(st, card).presenceUntil = Game.time + 1.85;
            const anchor = { x: first.x, y: first.y };
            const poses = ['Attack1', 'Attack2', 'Attack3', 'Attack4'];
            for (let i = 0; i < 6; i++) {
                Mayhem.schedule(st, i * 0.28, w => {
                    const u0 = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!u0 || !s) return;
                    const pool = w.hitList(u0.team).filter(e => e.alive && !Mayhem.isUntargetable(e) && Mayhem.sameRealm(u0, e) && dist(e, anchor) <= 520);
                    const tgt = (i === 0 && first.alive) ? first : (pool.length ? pool[i % pool.length] : (first.alive ? first : null));
                    if (!tgt) return;
                    const from = { ...st.pos };
                    const ang = (i * 1.15) + Math.random() * 0.5;
                    const spot = Mode.clampToLane({ x: tgt.x + Math.cos(ang) * 95, y: tgt.y + Math.sin(ang) * 95 });
                    Mayhem.clampToRealm(u0, spot);
                    st.pos.x = spot.x; st.pos.y = spot.y;
                    st.facing = Math.atan2(tgt.y - st.pos.y, tgt.x - st.pos.x);
                    const kit = st === Game.st ? w.kit : st.kit;
                    kit?.play?.(poses[i % poses.length], { once: true, speed: 2.1, fade: 0.03 });
                    w.gameSound('aug_slash', tgt, u0.team);
                    w.augmentFx({ type: 'dash', phase: 'echo', x: from.x, y: from.y, x2: st.pos.x, y2: st.pos.y, dur: 0.34, color: '#ff8ad8' });
                    w.augmentFx({ type: 'circle', phase: 'strike', x: tgt.x, y: tgt.y, r: 120, dur: 0.3, color: '#ffd9f5' });
                    const crit = Math.random() * 100 < s.crit;
                    const dmg = (50 + 60 * levelFrac(st) + s.bonusAD * 0.48 + s.ap * 0.30) * (crit ? (s.critDamage || 1.75) : 1);
                    w.dealDamage(u0, tgt, dmg, 'phys', crit, false, { augment: true, onHit: true, attack: 'basic' });
                });
            }
            return true;
        }
    },
    Custom_SpellChronoRewind: {
        stats(st, card, add) { add.ap += 35; add.ad += 25; add.haste += 25; },
        spell: {
            name: 'Phá Vỡ Dòng Thời Gian', nameEn: 'Chronobreak', cooldown: 115, range: 360, shape: 'self', aiHint: 'defensive',
            sound: 'aug_chrono', layerSound: 'SummonerFlash',
            desc: 'Bay ngược thời gian về Ảnh Bóng cách 3 giây trước, hồi Máu theo lượng sát thương vừa chịu và phát nổ sóng thời gian bán kính 360!'
        },
        tick(st, card, unit, units, world) {
            const state = Mayhem.effectState(st, card);
            const hist = state.hist ||= [];
            const now = Game.time;
            if (!hist.length || now - hist[hist.length - 1].t >= 0.25) {
                hist.push({ t: now, x: st.pos.x, y: st.pos.y, hp: st.hp });
                while (hist.length > 2 && now - hist[0].t > 3.4) hist.shift();
                if (hist.length >= 2 && now >= (state.nextGhostFx || 0)) {
                    state.nextGhostFx = now + 0.9;
                    world.augmentFx({ type: 'circle', phase: 'decoy', x: hist[0].x, y: hist[0].y, r: 78, dur: 0.95, color: '#63f5e4' });
                }
            }
        },
        hurt(st, card, dmg) {
            const state = Mayhem.effectState(st, card);
            const log = state.dmgHist ||= [];
            log.push({ t: Game.time, dmg });
            while (log.length && Game.time - log[0].t > 3.2) log.shift();
        },
        castSpell(st, card, aim, world) {
            const state = Mayhem.effectState(st, card);
            const snap = state.hist?.[0] || { x: st.pos.x, y: st.pos.y };
            const from = { ...st.pos };
            const recentDmg = (state.dmgHist || []).filter(e => Game.time - e.t <= 3.1).reduce((a, b) => a + b.dmg, 0);
            st.invulnUntil = Math.max(st.invulnUntil || 0, Game.time + 0.45);
            const dest = Mode.clampToLane({ x: snap.x, y: snap.y });
            Mayhem.clampToRealm(Mayhem.unitOf(st, world), dest);
            st.pos.x = dest.x; st.pos.y = dest.y;
            Mayhem.onMobility(st, from, st.pos);
            Mayhem.healUnit(st, 200 + 220 * levelFrac(st) + recentDmg * 0.55);
            const src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
            world.gameSound('aug_prism', dest, src?.team);
            world.augmentFx({ type: 'dash', phase: 'echo', x: from.x, y: from.y, x2: dest.x, y2: dest.y, dur: 0.5, color: '#68ffe8' });
            world.augmentFx({ type: 'ult', phase: 'burst', x: dest.x, y: dest.y, r: 360, dur: 0.6, color: '#8effef' });
            if (src && s) {
                const dmg = 160 + 170 * levelFrac(st) + s.ap * 0.80 + s.bonusAD * 0.75;
                for (const u of world.hitList(src.team)) {
                    if (u.alive && Mayhem.sameRealm(src, u) && dist(u, dest) <= 360 + (u.r || 0)) {
                        world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
            }
            return true;
        }
    },
    Custom_SpellOrbitalLaser: {
        stats(st, card, add) { add.haste += 20; add.arpenPct += 15; add.mpenPct += 15; },
        spell: {
            name: 'Tia Hủy Diệt Quỹ Đạo', nameEn: 'Orbital Laser', cooldown: 120, range: 1250, shape: 'circle', aiHint: 'burst',
            sound: 'aug_chrono',
            desc: 'Chỉ định tọa độ từ xa (cảnh báo 1,25 giây), giáng chùm tia quỹ đạo bán kính 340 gây sát thương phép lớn + 10% Máu tối đa (35% Sát Thương Chuẩn ở tâm)!'
        },
        castSpell(st, card, aim, world) {
            const at = spellClampPoint(st.pos, aim, 1250);
            world?.augmentFx({ type: 'circle', phase: 'warning', x: at.x, y: at.y, r: 340, dur: 1.25, color: '#8f7aff' });
            for (let i = 0; i < 3; i++) {
                Mayhem.schedule(st, 1.25 + i * 0.45, w => {
                    const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!src || !s) return;
                    w.gameSound('aug_laser', at, src.team);
                    w.augmentFx({ type: 'bolt', phase: 'burst', x: at.x, y: at.y, r: 340, dur: 0.5, color: '#b5a8ff' });
                    for (const u of w.hitList(src.team)) {
                        if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, at) > 340 + (u.r || 0)) continue;
                        const total = (190 + 200 * levelFrac(st) + s.ap * 0.75 + s.bonusAD * 0.75 + (u.maxHp || 1500) * 0.10) / 3;
                        const inCore = dist(u, at) <= 170;
                        if (inCore) {
                            w.dealDamage(src, u, total * 0.65, 'magic', false, true, { augment: true, onHit: false });
                            w.dealDamage(src, u, total * 0.35, 'true', false, true, { augment: true, onHit: false });
                        } else {
                            w.dealDamage(src, u, total, 'magic', false, true, { augment: true, onHit: false });
                        }
                    }
                });
            }
            return true;
        }
    },
    Custom_SpellImmortalSanctuary: {
        stats(st, card, add) { add.hp += 350; add.healShieldPower += 25; },
        spell: {
            name: 'Vùng Bất Tử', nameEn: 'Sanctuary', cooldown: 140, range: 380, shape: 'self', aiHint: 'defensive',
            sound: 'aug_sanctuary', layerSound: 'SummonerHeal',
            desc: 'Tạo Thánh Địa bán kính 380 trong 3,5 giây — đồng minh bên trong không thể xuống dưới 15% Máu! Kết thúc hồi máu lớn và đẩy lùi kẻ địch.'
        },
        castSpell(st, card, aim, world) {
            const at = { x: st.pos.x, y: st.pos.y };
            Mayhem.effectState(st, card).presenceUntil = Game.time + 3.5;
            Mayhem.addZone(st, {
                x: at.x, y: at.y, r: 380, dur: 3.5, interval: 0.25, fxInterval: 0.85, phase: 'restore', color: '#78ffd6',
                onTick: z => {
                    const team = st === Game.st ? 'order' : st.team;
                    for (const ally of Bots.champsOf(team)) {
                        if (!ally.alive || dist(ally, z) > z.r) continue;
                        const aSt = Mayhem.stateOf(ally);
                        if (aSt) { aSt.unkillableUntil = Game.time + 0.4; aSt.unkillableFloor = 0.15; }
                    }
                },
                onEnd: (z, w) => {
                    const team = st === Game.st ? 'order' : st.team;
                    w.gameSound('aug_sanctuary', z, team);
                    w.augmentFx({ type: 'ult', phase: 'restore', x: z.x, y: z.y, r: z.r, dur: 0.65, color: '#9effe0' });
                    for (const ally of Bots.champsOf(team)) {
                        if (!ally.alive || dist(ally, z) > z.r) continue;
                        const aSt = Mayhem.stateOf(ally), aStats = Mayhem.statsOf(aSt);
                        Mayhem.healUnit(aSt, 180 + 220 * levelFrac(st) + (aStats?.hp || 1800) * 0.10, st);
                    }
                    const src = Mayhem.unitOf(st, w);
                    if (!src) return;
                    const dmg = 110 + 100 * levelFrac(st);
                    for (const u of w.hitList(src.team)) {
                        if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, z) > z.r + (u.r || 0)) continue;
                        w.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                        const ang = Math.atan2(u.y - z.y, u.x - z.x);
                        spellSmoothPull(u, u.x + Math.cos(ang) * 260, u.y + Math.sin(ang) * 260, w, 0.22);
                    }
                }
            });
            return true;
        }
    },
    Custom_SpellAstralArena: {
        stats(st, card, add) { add.ap += 35; add.ad += 25; },
        spell: {
            name: 'Vương Quốc Ánh Sao', nameEn: 'Astral Colosseum', cooldown: 125, range: 720, shape: 'target', aiHint: 'duel',
            sound: 'aug_realm',
            desc: 'Kéo 1 tướng địch vào <b>Chiều Không Gian Tinh Tú</b> (bán kính 580) trong <b>5 giây</b>, gọi mưa sao băng mỗi 1,25 giây và buff +35 Hồi KN, +25% SMPT/SMCK, +20% Hút Máu TP!'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
            const target = spellTargetEnemy(src, aim, 720, world);
            if (!target || !s) return false;
            const ang = Math.atan2(target.y - st.pos.y, target.x - st.pos.x);
            Mayhem.lockAction(st, 0.28, ang);
            world.augmentFx({ type: 'dash', phase: 'link', x: st.pos.x, y: st.pos.y, x2: target.x, y2: target.y, dur: 0.55, color: '#a88cff' });
            Mayhem.schedule(st, 0.28, w => {
                const u0 = Mayhem.unitOf(st, w), sNow = Mayhem.statsOf(st);
                if (!u0?.alive || !target?.alive || !sNow) return;
                const state = Mayhem.effectState(st, card);
                state.presenceUntil = Game.time + 5.0;
                const bonusAd = Math.round(sNow.ad * 0.25), bonusAp = Math.round(sNow.ap * 0.25);
                Mayhem.timedBuff(st, card, 5.0, () => ({ haste: 35, ad: bonusAd, ap: bonusAp, omni: 20 }), 1, '_astral');
                Mayhem.startRealm(st, target, {
                    r: 580, dur: 5.0, interval: 1.25, color: '#9c78ff', edgeColor: '#6ef0ff',
                    onTick: (rm, w2) => {
                        if (!rm.b?.alive) return;
                        const at = { x: rm.b.x, y: rm.b.y };
                        delayedBlast(st, at, 195, 0.75, '#a89cff', '#e2ffff',
                            stNow => 90 + 105 * levelFrac(st) + stNow.ap * 0.50, 'magic',
                            (hits, stNow, s0, w3) => { w3.gameSound('aug_prism', at, s0.team); });
                    }
                });
            });
            return true;
        }
    },
    Custom_SpellShadowSovereign: {
        spell: {
            name: 'Chúa Tể Hư Ảnh', nameEn: 'Shadow Sovereign', cooldown: 105, range: 680, shape: 'circle', keepStealth: true, aiHint: 'stealth',
            sound: 'aug_stealth', recastSound: 'aug_slash',
            desc: 'Tàng Hình 3,5 giây (+40% Tốc Chạy). Tái kích hoạt hoặc tấn công để lao xuyên mục tiêu gây Hoảng Sợ 1,2 giây, sát thương phép và gắn Tử Ấn nổ thành Sát Thương Chuẩn!'
        },
        castSpell(st, card, aim, world, ctx) {
            const state = Mayhem.effectState(st, card);
            const strikeNow = (target) => {
                const src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
                if (!src || !s) return;
                state.recastUntil = 0;
                state.sovereignArmed = false;
                Mayhem.breakStealth(st, 'spell');
                const from = { ...st.pos };
                const dest = target ? { x: target.x, y: target.y } : spellClampPoint(st.pos, aim, 680);
                spellBlink(st, dest, 680, world, '#b45cff');
                world.gameSound('aug_slash', st.pos, src.team);
                world.augmentFx({ type: 'dash', phase: 'echo', x: from.x, y: from.y, x2: st.pos.x, y2: st.pos.y, dur: 0.45, color: '#d480ff' });
                world.augmentFx({ type: 'ult', phase: 'burst', x: st.pos.x, y: st.pos.y, r: 300, dur: 0.55, color: '#c466ff' });
                const dmg = 140 + 155 * levelFrac(st) + s.bonusAD * 0.80 + s.ap * 0.65;
                let marked = target;
                for (const u of world.hitList(src.team)) {
                    if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, st.pos) > 300 + (u.r || 0)) continue;
                    world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    Mayhem.applyCC(src, u, 'fear', 1.2, st.pos);
                    if (!marked && u.isChamp) marked = u;
                }
                if (marked?.alive) {
                    state.markTarget = marked;
                    state.markStored = dmg;
                    state.markEnd = Game.time + 2.5;
                    world.augmentFx({ type: 'circle', phase: 'warning', x: marked.x, y: marked.y, r: 120, dur: 2.5, color: '#ff52b8' });
                    Mayhem.schedule(st, 2.5, w => {
                        const u0 = Mayhem.unitOf(st, w);
                        if (!u0 || !marked.alive || state.markTarget !== marked) return;
                        const pop = (state.markStored || 0) * 0.30;
                        state.markTarget = null;
                        if (pop > 1) {
                            w.gameSound('aug_fire', marked, u0.team);
                            w.augmentFx({ type: 'ult', phase: 'burst', x: marked.x, y: marked.y, r: 185, dur: 0.45, color: '#ff3898' });
                            w.dealDamage(u0, marked, pop, 'true', true, false, { augment: true, onHit: false });
                        }
                    });
                }
            };
            if (ctx?.recasting && state.sovereignArmed) {
                const src = Mayhem.unitOf(st, world);
                const tgt = spellTargetEnemy(src, aim, 680, world);
                strikeNow(tgt);
                return { cd: 105 };
            }
            state.sovereignArmed = true;
            state.recastUntil = Game.time + 3.5;
            state.presenceUntil = Game.time + 3.5;
            Mayhem.grantStealth(st, 3.5);
            Mayhem.timedBuff(st, card, 3.5, () => ({ msPct: 40 }));
            world.augmentFx({ type: 'circle', phase: 'decoy', x: st.pos.x + 85, y: st.pos.y, r: 90, dur: 2.2, color: '#b45cff' });
            world.augmentFx({ type: 'circle', phase: 'decoy', x: st.pos.x - 85, y: st.pos.y, r: 90, dur: 2.2, color: '#b45cff' });
            Mayhem.schedule(st, 3.5, () => {
                if (!state.sovereignArmed) return;
                state.sovereignArmed = false;
                state.recastUntil = 0;
                const slot = Mayhem.spellSlotKeyOf(st, card.key);
                if (st === Game.st) Game.startCd(slot, 101.5);
                else st.kit?.a?.startCd(slot, 101.5);
            });
            return 'recast';
        },
        damageDealt(st, card, target, damage, stats, effects) {
            const state = Mayhem.effectState(st, card);
            if (!effects?.augment && state.markTarget === target && state.markEnd > Game.time) {
                state.markStored = (state.markStored || 0) + damage;
            }
            if (!effects?.augment && state.sovereignArmed && target?.isChamp) {
                state.sovereignArmed = false;
                state.recastUntil = 0;
                const src = Mayhem.unitOf(st), s = Mayhem.statsOf(st);
                if (src && s) {
                    const burst = 140 + 155 * levelFrac(st) + s.bonusAD * 0.80 + s.ap * 0.65;
                    window.World?.gameSound?.('aug_slash', target, src.team);
                    window.World?.augmentFx({ type: 'ult', phase: 'burst', x: target.x, y: target.y, r: 280, dur: 0.5, color: '#c466ff' });
                    window.World?.dealDamage(src, target, burst, 'magic', false, false, { augment: true, onHit: false });
                    Mayhem.applyCC(src, target, 'fear', 1.2, src);
                }
                const slot = Mayhem.spellSlotKeyOf(st, card.key);
                if (st === Game.st) Game.startCd(slot, 105);
                else st.kit?.a?.startCd(slot, 105);
            }
        },
        death(st) {
            const world = window.World, src = Mayhem.unitOf(st, world);
            if (!world || !src) return;
            const at = { x: st.pos.x, y: st.pos.y };
            world.gameSound('aug_fire', at, src.team);
            world.augmentFx({ type: 'ult', phase: 'burst', x: at.x, y: at.y, r: 320, dur: 0.6, color: '#a84fff' });
            for (const u of world.hitList(src.team)) {
                if (!u.alive || dist(u, at) > 320 + (u.r || 0)) continue;
                world.dealDamage(src, u, Math.min(650, (u.maxHp || 1500) * 0.15), 'magic', false, true, { augment: true, onHit: false });
                Mayhem.applyCC(src, u, 'fear', 1.0, at);
            }
        }
    },
    Custom_SpellDivineAscension: {
        stats(st, card, add) { add.ad += 30; add.ap += 45; add.armor += 20; add.mr += 20; },
        spell: {
            name: 'Bất Bại Thánh Quang', nameEn: 'Divine Judgment', cooldown: 135, range: 380, shape: 'self', aiHint: 'defensive',
            sound: 'aug_sanctuary', layerSound: 'SummonerBarrier',
            desc: 'Trở nên Bất Tử (miễn nhiễm mọi sát thương) trong 2,5 giây kèm +35% Tốc Chạy, +35% Tốc Đánh. Khi hết, kiếm thánh giáng xuống bán kính 380 quanh bạn gây sát thương phép lớn!'
        },
        castSpell(st, card, aim, world) {
            st.invulnUntil = Math.max(st.invulnUntil || 0, Game.time + 2.5);
            Mayhem.timedBuff(st, card, 2.5, () => ({ msPct: 35, as: 35 }));
            Mayhem.effectState(st, card).presenceUntil = Game.time + 2.5;
            world?.augmentFx({ type: 'circle', phase: 'stasis', follow: 1, x: st.pos.x, y: st.pos.y, r: 175, dur: 2.5, color: '#ffe87c' });
            Mayhem.schedule(st, 2.5, w => {
                const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                if (!src || !s) return;
                w.gameSound('aug_thunder', st.pos, src.team);
                const dmg = 160 + 190 * levelFrac(st) + s.bonusAD * 0.75 + s.ap * 0.75;
                w.augmentFx({ type: 'bolt', phase: 'burst', x: st.pos.x, y: st.pos.y, r: 380, dur: 0.65, color: '#fff0a0' });
                for (const u of w.hitList(src.team)) {
                    if (u.alive && Mayhem.sameRealm(src, u) && dist(u, st.pos) <= 380 + (u.r || 0)) {
                        w.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    }
                }
            });
            return true;
        }
    },
    Custom_SpellSoulSwap: {
        stats(st, card, add) { add.hp += 400; add.armor += 25; add.mr += 25; },
        spell: {
            name: 'Đổi Xác Địch', nameEn: 'Fate Swap', cooldown: 105, range: 850, shape: 'target', aiHint: 'cc',
            sound: 'aug_swap', layerSound: 'SummonerFlash',
            desc: 'Hoán đổi vị trí trực tiếp với 1 tướng địch! Đối thủ bị Choáng 1,2 giây và giảm 25% Giáp/KP; bạn nhận Lá Chắn lớn và +40% Tốc Chạy.'
        },
        castSpell(st, card, aim, world) {
            const src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
            const target = spellTargetEnemy(src, aim, 850, world);
            if (!target || !s) return false;
            const p1 = { x: st.pos.x, y: st.pos.y }, p2 = { x: target.x, y: target.y };
            world.augmentFx({ type: 'dash', phase: 'link', x: p1.x, y: p1.y, x2: p2.x, y2: p2.y, dur: 0.55, color: '#5effd8' });
            st.pos.x = p2.x; st.pos.y = p2.y;
            Mayhem.clampToRealm(src, st.pos);
            Mayhem.displace(target, p1.x, p1.y, world);
            Mayhem.onMobility(st, p1, st.pos);
            Mayhem.applyCC(src, target, 'stun', 1.2, st.pos);
            Mayhem.applyResistShred(target, 0.25, 4.0, 1);
            Mayhem.addShield(st, 200 + 220 * levelFrac(st) + s.hp * 0.14, 3.5);
            Mayhem.timedBuff(st, card, 3.0, () => ({ msPct: 40 }));
            world.augmentFx({ type: 'circle', phase: 'burst', x: p1.x, y: p1.y, r: 160, dur: 0.5, color: '#80ffe8' });
            world.augmentFx({ type: 'circle', phase: 'shield', follow: 1, x: p2.x, y: p2.y, r: 160, dur: 0.75, color: '#80ffe8' });
            return true;
        }
    },
    Custom_SpellMeteorCataclysm: {
        stats(st, card, add) { add.hp += 300; add.ad += 30; },
        spell: {
            name: 'Gọi Đại Thiên Thạch', nameEn: 'Meteor Dive', cooldown: 115, range: 1100, shape: 'circle', aiHint: 'burst',
            sound: 'aug_charge',
            desc: 'Nhảy vọt lên không trung (bất khả xâm phạm 0,95 giây) rồi lao xuống bán kính 360, Hất Tung 1,2 giây, gây sát thương vật lý lớn và nhận Lá Chắn theo số tướng trúng!'
        },
        castSpell(st, card, aim, world) {
            const at = spellClampPoint(st.pos, aim, 1100);
            st.untargetableUntil = Game.time + 0.95;
            st.invulnUntil = Math.max(st.invulnUntil || 0, Game.time + 0.95);
            world?.augmentFx({ type: 'circle', phase: 'warning', x: at.x, y: at.y, r: 360, dur: 0.95, color: '#ff6e38' });
            Mayhem.startMotion(st, {
                to: at, dur: 0.95, peak: 540, kind: 'leap', trailColor: '#ff7b38',
                onEnd: (dest, w) => {
                    const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!src || !s) return;
                    w.gameSound('aug_fire', dest, src.team);
                    w.gameSound('aug_thunder', dest, src.team);
                    const dmg = 170 + 190 * levelFrac(st) + s.bonusAD * 0.85 + s.ap * 0.80;
                    w.augmentFx({ type: 'ult', phase: 'burst', x: dest.x, y: dest.y, r: 360, dur: 0.65, color: '#ff9642' });
                    let champsHit = 0;
                    for (const u of w.hitList(src.team)) {
                        if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, dest) > 360 + (u.r || 0)) continue;
                        w.dealDamage(src, u, dmg, 'phys', false, true, { augment: true, onHit: false });
                        Mayhem.applyCC(src, u, 'air', 1.2, dest);
                        if (u.isChamp) champsHit++;
                    }
                    if (champsHit > 0) Mayhem.addShield(st, s.hp * 0.10 * champsHit, 4.0);
                }
            });
            return true;
        }
    },
    Custom_SpellVoidRiftGate: {
        stats(st, card, add) { add.haste += 30; add.ap += 35; },
        spell: {
            name: 'Xé Rách Không Gian', nameEn: 'Void Gate', cooldown: 95, range: 1050, shape: 'circle', aiHint: 'dash',
            sound: 'aug_gravity', layerSound: 'SummonerFlash', recastSound: 'aug_swap',
            desc: 'Dịch chuyển tức thời xa tới 1050 đơn vị, mở cổng quay về trong 4 giây (tái kích hoạt để nhảy ngược về). Điểm đi & điểm đến đều phát nổ gây sát thương phép và Trói Chân 1 giây!'
        },
        castSpell(st, card, aim, world, ctx) {
            const state = Mayhem.effectState(st, card);
            const explode = (pt) => {
                const src = Mayhem.unitOf(st, world), s = Mayhem.statsOf(st);
                if (!src || !s) return;
                const dmg = 130 + 150 * levelFrac(st) + s.ap * 0.65 + s.bonusAD * 0.65;
                world.augmentFx({ type: 'ult', phase: 'burst', x: pt.x, y: pt.y, r: 280, dur: 0.5, color: '#c47dff' });
                for (const u of world.hitList(src.team)) {
                    if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, pt) > 280 + (u.r || 0)) continue;
                    world.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    Mayhem.applyCC(src, u, 'root', 1.0, pt);
                }
            };
            if (ctx?.recasting && state.gateOrigin) {
                const from = { ...st.pos }, back = { ...state.gateOrigin };
                state.gateOrigin = null; state.recastUntil = 0; state.presenceUntil = 0;
                if (state.gateFx) { world.stopAugmentEffect(state.gateFx); state.gateFx = null; }
                world.augmentFx({ type: 'dash', phase: 'link', x: from.x, y: from.y, x2: back.x, y2: back.y, dur: 0.45, color: '#d08eff' });
                st.pos.x = back.x; st.pos.y = back.y;
                Mayhem.clampToRealm(Mayhem.unitOf(st, world), st.pos);
                Mayhem.onMobility(st, from, st.pos);
                explode(back);
                return { cd: 95 };
            }
            const from = { x: st.pos.x, y: st.pos.y };
            const to = spellBlink(st, aim, 1050, world, '#b366ff');
            world.augmentFx({ type: 'dash', phase: 'link', x: from.x, y: from.y, x2: to.x, y2: to.y, dur: 0.55, color: '#c47dff' });
            const fxObj = { type: 'circle', phase: 'decoy', x: from.x, y: from.y, r: 110, dur: 4.0, color: '#c47dff' };
            world.augmentFx(fxObj);
            state.gateFx = fxObj;
            explode(from);
            explode(to);
            state.gateOrigin = from;
            state.recastUntil = Game.time + 4.0;
            state.presenceUntil = Game.time + 4.0;
            Mayhem.schedule(st, 4.0, () => {
                if (!state.gateOrigin) return;
                state.gateOrigin = null; state.recastUntil = 0; state.gateFx = null;
                const slot = Mayhem.spellSlotKeyOf(st, card.key);
                if (st === Game.st) Game.startCd(slot, 91);
                else st.kit?.a?.startCd(slot, 91);
            });
            return 'recast';
        }
    },
    Custom_SpellBloodEclipse: {
        stats(st, card, add) {
            const s = Mayhem.statsOf(st);
            if (s?.hp && st.hp < s.hp * 0.40) add.omni += 18;
        },
        healthChanged(st, card, stats, recalc) {
            const low = !st.dead && st.hp < (stats?.hp || 1) * 0.40;
            const state = Mayhem.effectState(st, card);
            if (state.lowHp === low) return;
            state.lowHp = low;
            recalc();
        },
        adMultiplier(st, card) {
            return (Mayhem.effectState(st, card).eclipseUntil || 0) > Game.time ? 1.25 : 1;
        },
        spell: {
            name: 'Hóa Quỷ Huyết Nguyệt', nameEn: 'Blood Eclipse', cooldown: 115, range: 360, shape: 'self', aiHint: 'self',
            sound: 'aug_blood',
            desc: 'Hóa thân Huyết Nguyệt 6 giây: +25% SMCK, +25% Hút Máu Toàn Phần, +35% Tốc Chạy và tỏa sóng máu Hoảng Sợ kẻ địch xung quanh! Hạ gục kéo dài thêm 3 giây & hồi 20% Máu.'
        },
        castSpell(st, card, aim, world) {
            const state = Mayhem.effectState(st, card);
            state.eclipseUntil = Game.time + 6.0;
            state.presenceUntil = Game.time + 6.0;
            Mayhem.timedBuff(st, card, 6.0, () => ({ omni: 25, msPct: 35 }));
            Mayhem.recalcUnit(st);
            const src = Mayhem.unitOf(st, world);
            world.augmentFx({ type: 'ult', phase: 'burst', follow: 1, x: st.pos.x, y: st.pos.y, r: 360, dur: 0.6, color: '#ff2b60' });
            if (src) {
                for (const u of world.hitList(src.team)) {
                    if (u.alive && Mayhem.sameRealm(src, u) && dist(u, st.pos) <= 360 + (u.r || 0)) {
                        Mayhem.applyCC(src, u, 'fear', 1.0, st.pos);
                    }
                }
            }
            return true;
        },
        takedown(st, card) {
            const state = Mayhem.effectState(st, card);
            if ((state.eclipseUntil || 0) <= Game.time) return;
            state.eclipseUntil += 3.0;
            state.presenceUntil = state.eclipseUntil;
            const rem = Math.max(0.5, state.eclipseUntil - Game.time);
            Mayhem.timedBuff(st, card, rem, () => ({ omni: 25, msPct: 35 }));
            const s = Mayhem.statsOf(st);
            if (s) Mayhem.healUnit(st, s.hp * 0.20);
        }
    },
    Custom_SpellTempestVortex: {
        stats(st, card, add) { add.as += 35; add.msFlat += 25; },
        spell: {
            name: 'Triệu Hồi Siêu Bão', nameEn: 'Tempest Vortex', cooldown: 110, range: 780, shape: 'circle', aiHint: 'zone',
            sound: 'aug_wind',
            desc: 'Tạo siêu bão bán kính 350 tồn tại 3,5 giây, hút kẻ địch vào tâm bão, gây sát thương phép mỗi giây và Hất Tung 1,1 giây khi cơn bão kết thúc!'
        },
        castSpell(st, card, aim, world) {
            const at = spellClampPoint(st.pos, aim, 780);
            Mayhem.addZone(st, {
                x: at.x, y: at.y, r: 350, dur: 3.5, interval: 0.5, fxInterval: 0.75, phase: 'warning', color: '#58d4ff',
                onTick: (z, w) => {
                    const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!src || !s) return;
                    const tickDmg = (65 + 80 * levelFrac(st) + s.ap * 0.35 + s.bonusAD * 0.35) * 0.5;
                    for (const u of w.hitList(src.team)) {
                        if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, z) > z.r + (u.r || 0)) continue;
                        w.dealDamage(src, u, tickDmg, 'magic', false, true, { augment: true, onHit: false });
                        const d = dist(u, z);
                        if (d > 45) Mayhem.displace(u, u.x + (z.x - u.x) * 0.20, u.y + (z.y - u.y) * 0.20, w);
                    }
                },
                onEnd: (z, w) => {
                    const src = Mayhem.unitOf(st, w), s = Mayhem.statsOf(st);
                    if (!src || !s) return;
                    w.gameSound('aug_thunder', z, src.team);
                    w.augmentFx({ type: 'ult', phase: 'burst', x: z.x, y: z.y, r: z.r, dur: 0.55, color: '#a8f8ff' });
                    const boom = 100 + 115 * levelFrac(st) + s.ap * 0.40 + s.bonusAD * 0.40;
                    for (const u of w.hitList(src.team)) {
                        if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, z) > z.r + (u.r || 0)) continue;
                        w.dealDamage(src, u, boom, 'magic', false, true, { augment: true, onHit: false });
                        Mayhem.applyCC(src, u, 'air', 1.1, z);
                    }
                }
            });
            return true;
        }
    },
    Custom_SpellRagnarokFury: {
        stats(st, card, add) { add.tenacity += 25; add.hp += 350; },
        spell: {
            name: 'Bất Khả Kháng Cự', nameEn: 'Ragnarok', cooldown: 110, range: 260, shape: 'self', usableWhileCC: true, aiHint: 'cleanse',
            sound: 'aug_charge', layerSound: 'SummonerGhost',
            desc: 'Dùng được cả khi bị khống chế: xóa mọi CC và Miễn Nhiễm Khống Chế trong 5 giây, nhận +45 SMCK, +35% Tốc Đánh, +40% Tốc Chạy, +30 Giáp/KP và Sát Thương Chuẩn trên đòn đánh!'
        },
        castSpell(st, card, aim, world) {
            Mayhem.cleanse(st);
            const state = Mayhem.effectState(st, card);
            state.ragUntil = Game.time + 5.0;
            state.ragExt = 0;
            state.presenceUntil = state.ragUntil;
            st.ccImmuneUntil = Math.max(st.ccImmuneUntil || 0, state.ragUntil);
            Mayhem.timedBuff(st, card, 5.0, () => ({ ad: 45, as: 35, msPct: 40, armor: 30, mr: 30 }));
            world?.augmentFx({ type: 'ult', phase: 'burst', follow: 1, x: st.pos.x, y: st.pos.y, r: 230, dur: 0.6, color: '#ff7b38' });
            return true;
        },
        attackHit(st, card, target, attack, effects) {
            if (attack !== 'basic' || effects?.augment || !target?.alive) return;
            const state = Mayhem.effectState(st, card);
            if ((state.ragUntil || 0) <= Game.time) return;
            const src = Mayhem.unitOf(st);
            if (src) window.World?.dealDamage(src, target, 45 + 60 * levelFrac(st), 'true', false, false, { augment: true, onHit: false });
            if (target.isChamp && (state.ragExt || 0) < 3.0) {
                state.ragExt = (state.ragExt || 0) + 0.5;
                state.ragUntil += 0.5;
                state.presenceUntil = state.ragUntil;
                st.ccImmuneUntil = Math.max(st.ccImmuneUntil || 0, state.ragUntil);
                Mayhem.timedBuff(st, card, Math.max(0.5, state.ragUntil - Game.time), () => ({ ad: 45, as: 35, msPct: 40, armor: 30, mr: 30 }));
            }
        }
    },
    Custom_SpellPrismOverdrive: {
        stats(st, card, add) { add.ad += 25; add.ap += 40; add.haste += 25; },
        spell: {
            name: 'Bùng Nổ Lăng Kính', nameEn: 'Prismatic Nova', cooldown: 125, range: 420, shape: 'self', aiHint: 'burst',
            sound: 'aug_prism',
            desc: 'Tích năng lượng theo thân tướng 1 giây (nhận Lá Chắn 18% Máu tối đa & +30% Tốc Chạy), rồi nổ cầu vồng bán kính 420 gây sát thương phép lớn, Choáng 1,1 giây, làm mới Q/W/E và nhận buff Lăng Kính!'
        },
        castSpell(st, card, aim, world) {
            const s = Mayhem.statsOf(st);
            Mayhem.addShield(st, (s?.hp || 1800) * 0.18, 3.0);
            Mayhem.timedBuff(st, card, 1.2, () => ({ msPct: 30 }), 1, '_chg');
            Mayhem.effectState(st, card).presenceUntil = Game.time + 7.0;
            world?.augmentFx({ type: 'circle', phase: 'warning', follow: 1, x: st.pos.x, y: st.pos.y, r: 420, dur: 1.0, color: '#d480ff' });
            Mayhem.schedule(st, 1.0, w => {
                const src = Mayhem.unitOf(st, w), sNow = Mayhem.statsOf(st);
                if (!src || !sNow) return;
                w.gameSound('aug_laser', st.pos, src.team);
                const dmg = 175 + 195 * levelFrac(st) + sNow.ap * 0.75 + sNow.bonusAD * 0.75;
                w.augmentFx({ type: 'ult', phase: 'omega', x: st.pos.x, y: st.pos.y, r: 420, dur: 0.7, color: '#8ef5ff' });
                for (const u of w.hitList(src.team)) {
                    if (!u.alive || !Mayhem.sameRealm(src, u) || dist(u, st.pos) > 420 + (u.r || 0)) continue;
                    w.dealDamage(src, u, dmg, 'magic', false, true, { augment: true, onHit: false });
                    Mayhem.applyCC(src, u, 'stun', 1.1, st.pos);
                }
                for (const k of ['Q', 'W', 'E']) Mayhem.reduceCooldown(st, k);
                const roll = Math.floor(Math.random() * 3);
                const buff = roll === 0 ? { crit: 35, critDamage: 20 } : roll === 1 ? { omni: 35, msPct: 25 } : { as: 40, ad: 40, ap: 60 };
                Mayhem.timedBuff(st, card, 6.0, () => buff, 1, '_prism');
            });
            return true;
        }
    }
};

function addScopedRange(st, card, add) {
    const field = st.champ.stats.attackrange < 300 ? 'MeleeRangeIncrease' : 'RangedRangeIncrease';
    add.range += Mayhem.value(card, field);
}
function levelFrac(st) { return Math.min(1, Math.max(0, ((st?.level || 1) - 1) / 17)); }
function isRanged(st) { return (st?.champ?.stats?.attackrange || 0) >= 300; }
function drawSwordScale(range) { return 1 + Math.max(0, Math.min(1, (range - 500) / 150)) * 0.35; }

function questSyncBuff(st, card, progress, goal, rewardDesc, done) {
    const state = Mayhem.effectState(st, card);
    state.questGoal = goal;
    state.questReward = rewardDesc;
    const id = 'quest_' + card.id;
    const shown = Math.min(goal, Math.floor(progress));
    const desc = done ? `★ Hoàn thành: ${rewardDesc}` : `Nhiệm vụ: ${shown}/${goal} → ${rewardDesc}`;
    const b = { id, dur: 99999, stack: done ? 1 : shown, fromAugment: true, icon: card.iconSmall, title: card.name, desc };
    if (st === Game.st) {
        st.buffs = st.buffs.filter(x => x.id !== id);
        b.start = Game.time;
        b.end = Game.time + b.dur;
        st.buffs.push(b);
        if (window.HUD) HUD.dirty = true;
    } else {
        st.buffs = st.buffs.filter(x => x.id !== id);
        st.buffs.push({ ...b, start: Game.time, end: Game.time + b.dur });
    }
}
function questAdvance(st, card, delta, goal, rewardDesc, onComplete) {
    const state = Mayhem.effectState(st, card);
    if (state.questDone || delta <= 0) return false;
    state.questProgress = (state.questProgress || 0) + delta;
    if (state.questProgress >= goal) {
        state.questProgress = goal;
        state.questDone = true;
        questSyncBuff(st, card, goal, goal, rewardDesc, true);
        if (onComplete) onComplete(state);
        Mayhem.recalcUnit(st);
        if (!st.dead) Mayhem.augmentVisual(st, card, 'questComplete', st.pos, 200);
        if (st === Game.st) {
            window.Chat?.sys(`★ Hoàn thành nhiệm vụ [${card.name}]: ${rewardDesc}`);
            window.Sfx?.play('level');
        }
        return true;
    }
    const prevInt = state.questShown ?? -1;
    const curInt = Math.floor(state.questProgress);
    if (curInt !== prevInt) {
        state.questShown = curInt;
        questSyncBuff(st, card, state.questProgress, goal, rewardDesc, false);
    }
    return false;
}
function questDone(st, card) { return Boolean(Mayhem.effectState(st, card).questDone); }
function grantAnvil(st, tier) {
    if (!st) return;
    st.anvils ||= [];
    st.anvils.push(tier);
    if (st.isBot && !st.onlineId) {
        if (window.Anvils?.consumeBot) Anvils.consumeBot(st);
    } else if (st === Game.st && window.HUD) {
        HUD.dirty = true;
    }
}
function delayedBlast(st, at, radius, delay, warnColor, boomColor, dmgFn, dmgKind = 'magic', onDetonate = null) {
    window.World?.augmentFx({ type: 'circle', phase: 'warning', x: at.x, y: at.y, r: radius, dur: delay, color: warnColor });
    Mayhem.schedule(st, delay, world => {
        const src = Mayhem.unitOf(st, world);
        const stats = Mayhem.statsOf(st);
        if (!src || !stats) return;
        const dmg = dmgFn(stats, src);
        world.augmentFx({ type: 'ult', phase: 'burst', x: at.x, y: at.y, r: radius, dur: 0.5, color: boomColor });
        let hits = 0;
        for (const u of world.hitList(src.team)) {
            if (u.alive && Mayhem.sameRealm(src, u) && dist(u, at) <= radius + (u.r || 0)) {
                world.dealDamage(src, u, dmg, dmgKind, false, true, { augment: true, onHit: false });
                hits++;
            }
        }
        if (onDetonate) onDetonate(hits, stats, src, world);
    });
}
function spellClampPoint(origin, aim, maxRange) {
    const dx = (aim?.x ?? origin.x) - origin.x;
    const dy = (aim?.y ?? origin.y) - origin.y;
    const d = Math.hypot(dx, dy);
    const len = Math.min(maxRange, d);
    const pt = d > 1 ? { x: origin.x + dx / d * len, y: origin.y + dy / d * len } : { x: origin.x, y: origin.y };
    return Mode.clampToLane(pt);
}
function spellBlink(st, aim, maxRange, world, color = '#c4a8ff') {
    const from = { x: st.pos.x, y: st.pos.y };
    const unit = Mayhem.unitOf(st, world);
    const dest = spellClampPoint(from, aim, maxRange);
    if (unit) Mayhem.clampToRealm(unit, dest);
    world?.augmentFx({ type: 'circle', phase: 'trail', x: from.x, y: from.y, r: 95, dur: 0.35, color });
    st.pos.x = dest.x; st.pos.y = dest.y;
    if (dist(from, st.pos) > 2) {
        st.facing = Math.atan2(st.pos.y - from.y, st.pos.x - from.x);
        if (st === Game.st) { world?.kit?.onFlash?.(from); st.dest = null; }
        else { st.dest = null; st.route = null; }
        Mayhem.onMobility(st, from, st.pos);
    }
    world?.augmentFx({ type: 'circle', phase: 'impact', x: st.pos.x, y: st.pos.y, r: 105, dur: 0.38, color });
    return { x: st.pos.x, y: st.pos.y };
}
function spellTargetEnemy(src, aim, range, world = window.World) {
    if (!src || !world) return null;
    const enemies = world.hitList(src.team).filter(u =>
        u.alive && u.isChamp && !Mayhem.isUntargetable(u) && Mayhem.sameRealm(src, u) &&
        world.visibleTo(u, src.team) && dist(src, u) <= range + (u.r || 0)
    );
    if (!enemies.length) return null;
    const pt = aim || src;
    enemies.sort((a, b) => dist(a, pt) - dist(b, pt));
    return enemies[0];
}
function spellTargetAlly(src, aim, range) {
    if (!src || !window.Bots) return null;
    const allies = Bots.champsOf(src.team).filter(a => a !== src && a.alive && !a.onlineGone && !Mayhem.isUntargetable(a) && Mayhem.sameRealm(src, a) && dist(src, a) <= range);
    if (!allies.length) return null;
    const pt = aim || src;
    allies.sort((a, b) => dist(a, pt) - dist(b, pt));
    return allies[0];
}
function spellLineHits(src, origin, ang, length, halfWidth, world = window.World) {
    if (!src || !world) return [];
    const cos = Math.cos(ang), sin = Math.sin(ang);
    const out = [];
    for (const u of world.hitList(src.team)) {
        if (!u.alive || Mayhem.isUntargetable(u) || !Mayhem.sameRealm(src, u)) continue;
        const dx = u.x - origin.x, dy = u.y - origin.y;
        const along = dx * cos + dy * sin;
        const perp = Math.abs(-dx * sin + dy * cos);
        if (along >= -20 && along <= length + (u.r || 0) && perp <= halfWidth + (u.r || 0)) {
            out.push({ u, along });
        }
    }
    out.sort((a, b) => a.along - b.along);
    return out.map(x => x.u);
}

function spellSmoothPull(target, toX, toY, world = window.World, dur = 0.22) {
    if (!target?.alive || target.kind || target.practiceDummy || Mayhem.isImmuneCC(target)) return false;
    const st = Mayhem.stateOf(target);
    if (!st?.pos) return false;
    const clamped = Mode.clampToLane(Nav.ready ? Nav.fix({ x: toX, y: toY }, 52) : { x: toX, y: toY });
    Mayhem.clampToRealm(target, clamped);
    Mayhem.startMotion(st, { to: clamped, dur, kind: 'pull', keepFacing: true, triggerMobility: false, lock: true });
    return true;
}
