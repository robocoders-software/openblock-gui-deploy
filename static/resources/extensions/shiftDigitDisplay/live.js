/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: 74HC595 digit display. "show" keeps the board refreshing the digits for that many ms (at most 2000).
function registerLive ({OPCODES, device, util}) {
    const {f32, latin1} = util;
    const send = (opcode, bytes, options) => device().command(opcode, bytes, options || {reply: false});
    const text = s => latin1(s, 30);
    return {
        shiftDigitDisplay_init: args => send(OPCODES.SHIFT_INIT,
            [Number(args.RCLK), Number(args.SCLK), Number(args.DIO), Number(args.LEN) || 4]),
        shiftDigitDisplay_displayNumber: args => {
            return send(OPCODES.SHIFT_NUMBER, [...f32(args.NUM), Math.max(0, Math.min(6, Number(args.DECIMAL) || 0))]);
        },
        shiftDigitDisplay_displayString: args => send(OPCODES.SHIFT_TEXT, text(args.DATA)),
        shiftDigitDisplay_show: args => {
            const ms = Math.max(0, Math.min(2000, Number(args.TIME) || 0));
            return send(OPCODES.SHIFT_SHOW, [ms & 255, ms >> 8], {timeout: ms + 3000});
        }
    };
}

exports = registerLive;
