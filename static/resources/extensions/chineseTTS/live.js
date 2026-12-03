/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: serial Chinese speech module (UART2 on the board). Text goes out in GBK, built here from the browser's own
// GBK table, so Chinese and English both work.
function registerLive ({OPCODES, device}) {
    let table = null;
    const gbk = text => {
        if (!table) {
            table = new Map();
            const dec = new TextDecoder('gbk');
            for (let hi = 0x81; hi <= 0xfe; hi++) {
                for (let lo = 0x40; lo <= 0xfe; lo++) {
                    const ch = dec.decode(Uint8Array.of(hi, lo));
                    if (ch.length === 1 && ch !== '\ufffd' && !table.has(ch)) table.set(ch, [hi, lo]);
                }
            }
        }
        const out = [];
        for (const ch of String(text)) {
            if (ch.charCodeAt(0) < 0x80) out.push(ch.charCodeAt(0));
            else if (table.has(ch)) out.push(...table.get(ch));
        }
        return out;
    };
    // Pieces of at most 60 bytes that never split a two byte character.
    const pieces = bytes => {
        const out = [];
        for (let i = 0; i < bytes.length;) {
            let end = Math.min(bytes.length, i + 60);
            if (end < bytes.length && bytes[end - 1] >= 0x81) end -= 1; // do not end in the middle of a character
            out.push(bytes.slice(i, end));
            i = end;
        }
        return out.length ? out : [[]];
    };
    const say = async (text, wait) => {
        const parts = pieces(gbk(text));
        for (let i = 0; i < parts.length; i++) {
            // eslint-disable-next-line no-await-in-loop
            await send(OPCODES.TTS_SAY, [wait && i === parts.length - 1 ? 1 : 0, parts[i].length, ...parts[i]], wait && i === parts.length - 1);
        }
    };
    const send = (opcode, bytes, wait) => device().command(opcode, bytes, {timeout: wait ? 20000 : 4000});
    return {
        chineseTTS_init: args => send(OPCODES.TTS_INIT, [Number(args.TX), Number(args.RX)]),
        chineseTTS_say: args => say(args.TEXT, false),
        chineseTTS_sayUntillFinish: args => say(args.TEXT, true),
        chineseTTS_playSound: args => send(OPCODES.TTS_SOUND, [0, Number(args.NO) || 0]),
        chineseTTS_playSoundUntillFinish: args => send(OPCODES.TTS_SOUND, [1, Number(args.NO) || 0], true),
        chineseTTS_setVolume: args => send(OPCODES.TTS_VOLUME, [Number(args.VOLUME) || 0]),
        chineseTTS_setSpeechRate: args => send(OPCODES.TTS_RATE, [Number(args.RATE) || 0]),
        chineseTTS_setPowerOnPrompt: args => send(OPCODES.TTS_PROMPT, [Number(args.NO) || 0])
    };
}

exports = registerLive;
