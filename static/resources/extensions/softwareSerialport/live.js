/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: software serial ports on the board (two at a time: number 1 and 2).
function registerLive ({OPCODES, device, util}) {
    const {latin1, pieces} = util;
    const port = no => Math.max(0, Math.min(1, (Number(no) || 1) - 1));
    const send = (opcode, bytes) => device().command(opcode, bytes, {timeout: 3000});
    return {
        softwareSerial_begin: args => {
            const baud = Number(args.BAUD) || 9600;
            return send(OPCODES.SSERIAL_BEGIN, [port(args.NO), Number(args.RX), Number(args.TX),
                baud & 255, (baud >> 8) & 255, (baud >> 16) & 255, (baud >>> 24) & 255]);
        },
        // Long text goes out in pieces of 36 characters; only the last piece ends the line.
        softwareSerial_print: async args => {
            const parts = pieces(args.DATA, 36);
            for (let i = 0; i < parts.length; i++) {
                const end = i === parts.length - 1 && args.EOL === '0' ? 1 : 0;
                // eslint-disable-next-line no-await-in-loop
                await send(OPCODES.SSERIAL_PRINT, [port(args.NO), end, ...latin1(parts[i], 36)]);
            }
        },
        softwareSerial_available: async args => {
            const r = await send(OPCODES.SSERIAL_AVAILABLE, [port(args.NO)]);
            return r && r.length >= 2 ? r[0] | (r[1] << 8) : 0;
        },
        softwareSerial_readAByte: async args => {
            const r = await send(OPCODES.SSERIAL_READ, [port(args.NO)]);
            return r && r.length >= 2 ? ((r[0] | (r[1] << 8)) << 16) >> 16 : -1;
        }
    };
}

exports = registerLive;
