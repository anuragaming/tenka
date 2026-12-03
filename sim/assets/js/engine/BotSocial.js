import { HideOnBush } from './HideOnBush.js?v=20261203-bush-roadmap-wave7';

const SHOP_RESET_JOKES = ['Shop xa quá, nhờ trụ đưa về.', 'Mua được đồ rồi. Phí vận chuyển hơi đau.', 'Đi bộ về lâu quá, mình đi đường tắt.'];

const PERSONALITIES = [
    { chance: .8, emote: 1, start: ['Chào cả đội!', 'Vào cầu thôi nào.'], kill: ['Đẹp!', 'Hay, dọn lính rồi đẩy tiếp.'],
        death: ['Pha đó mình đứng hơi cao.', 'Đợi mình hồi sinh nhé.'], reply: ['Chào bạn, chúc chơi vui!', 'Cảm ơn nhé.'] },
    { chance: .62, emote: 4, start: ['Cây cầu hôm nay đông vui ghê.', 'Ai nhặt hồi máu nhớ chừa mình với.'], kill: ['Suýt nữa hụt kiếm rồi.', 'Pha này vừa đủ máu luôn.'],
        death: ['Lần sau mình nhìn trụ trước đã.', 'Mình trả học phí pha đó.'], reply: ['Có mặt!', 'Chơi tiếp thôi.'] },
    { chance: .52, emote: 5, start: ['Đi cùng đợt lính nhé.', 'Giữ nhịp, đợi đủ người.'], kill: ['Đẩy khi còn lính.', 'Lùi lại chờ hồi chiêu.'],
        death: ['Đừng vào lẻ.', 'Chờ đợt lính sau.'], reply: ['Rõ.', 'Đi cùng nhau nhé.'] },
    { chance: .45, emote: 3, start: ['Ra cầu nào!', 'Chúc chơi vui.'], kill: ['Đánh tiếp nào.', 'Còn một nhịp để đẩy.'],
        death: ['Giao tranh hay đấy.', 'Lần sau đánh lại.'], reply: ['Tới luôn.', 'GG!'] },
];

export const BotSocial = {
    reset() {
        this.pending = [];
        this.nextChat = 0;
        this.nextReply = 0;
    },

    personality(bot) {
        if (bot.rival) return bot.rivalStyle || HideOnBush.personality;
        const seed = Array.from(bot.name).reduce((sum, char) => sum + char.codePointAt(0), bot.slot);
        return PERSONALITIES[seed % PERSONALITIES.length];
    },

    schedule(bot, event, force = false) {
        if (!bot || bot.onlineId || Game.result || bot.nextChat > Game.time) return;
        const profile = this.personality(bot);
        if (event !== 'gg' && !profile[event]?.length) return;
        const pending = this.pending.findIndex(entry => entry.bot === bot);
        if (pending !== -1 && !force) return;
        if (!force && Math.random() > profile.chance) return;
        if (pending !== -1) this.pending.splice(pending, 1);
        const delay = event === 'reply' || event === 'gg' ? 1.2 + Math.random() * 1.3
            : force && bot.rival ? .65 + Math.random() * .6 : 1.3 + Math.random() * 1.8;
        this.pending.push({ bot, event, urgent: force && bot.rival, time: Game.time + delay, expires: Game.time + delay + 5 });
    },

    shopReset(bot) {
        if (Game.result) return;
        this.pending = this.pending.filter(entry => entry.bot !== bot);
        Chat.bot(bot, pick(this.personality(bot).shopReset || SHOP_RESET_JOKES));
        this.nextChat = Game.time + 6;
        bot.nextChat = Game.time + 30;
    },

    respond(text, bots) {
        if (Game.time >= this.nextReply && /^(?:solo|ra đây|dám đấu)(?:[\s!.?]|$)/iu.test(text)) {
            const rival = bots.find(b => b.rival && b.team === 'chaos' && b.alive && !(b.nextChat > Game.time));
            if (rival) {
                this.nextReply = Game.time + 22;
                this.schedule(rival, 'challenge', true);
                return;
            }
        }
        if (Game.time < this.nextReply || !/^(gg|hi|hello|chào|chao)(?:[\s!.?]|$)/iu.test(text)) return;
        const candidates = bots.filter(b => b.alive && b.team === 'order' && !(b.nextChat > Game.time));
        if (!candidates.length && !/^gg\b/i.test(text)) return;
        const pool = candidates.length ? candidates : bots.filter(b => b.alive && !(b.nextChat > Game.time));
        if (!pool.length) return;
        this.nextReply = Game.time + 22;
        this.schedule(pick(pool), /^gg\b/i.test(text) ? 'gg' : 'reply', true);
    },

    update(bots) {
        if (Game.result) return;
        for (const bot of bots) {
            if (bot.greeted || Game.time < 3 + bot.slot * 1.8) continue;
            bot.greeted = true;
            this.schedule(bot, 'start');
        }
        const now = Game.time;
        this.pending = this.pending.filter(entry => entry.expires > now);
        if (now < this.nextChat) return;
        const canSpeak = entry => entry.time <= now && (entry.bot.dead || now - (entry.bot.championHitAt ?? -Infinity) > .95 ||
            ['playerKill', 'double', 'triple', 'quadra', 'penta'].includes(entry.event));
        const urgent = this.pending.findIndex(entry => entry.urgent && canSpeak(entry));
        const index = urgent >= 0 ? urgent : this.pending.findIndex(canSpeak);
        if (index < 0) return;
        const [{ bot, event }] = this.pending.splice(index, 1);
        const profile = this.personality(bot);
        const lines = event === 'gg' ? ['gg'] : profile[event];
        const fresh = lines.filter(line => line !== bot.lastChatLine);
        bot.lastChatLine = pick(fresh.length ? fresh : lines);
        Chat.bot(bot, bot.lastChatLine);
        this.nextChat = now + 6;
        bot.nextChat = now + (bot.rival ? 15 + Math.random() * 5 : 25 + Math.random() * 10);
    },

    emote(bot, safe) {
        const now = Game.time;
        if (bot.emoteUntil > now) {
            if (safe) return true;
            bot.emoteUntil = 0;
            bot.kit.stopEmote();
        } else if (bot.emoteUntil) {
            bot.emoteUntil = 0;
            bot.kit.stopEmote();
        }
        if (bot.emoteReady && now >= bot.emoteReady) {
            bot.emoteReady = 0;
            bot.rivalEmote = null;
        }
        if (!safe || !bot.emoteReady || bot.nextEmote > now) return false;
        const profile = this.personality(bot);
        const queued = bot.rivalEmote;
        if (!queued && Math.random() > profile.chance * .75) {
            bot.emoteReady = 0;
            return false;
        }
        if (!bot.kit.emote(queued || profile.emote)) return false;
        bot.rivalEmote = null;
        bot.emoteReady = 0;
        bot.nextEmote = now + 30;
        bot.emoteUntil = now + 1.1;
        return true;
    },
};
