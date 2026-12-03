/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: MAX7219 8-digit display.
function registerLive ({OPCODES, device}) {
    const send = (opcode, bytes) => device().command(opcode, bytes, {reply: false});
    return {
        eightDigitDisplay_init: args => send(OPCODES.DIGITS_INIT, [Number(args.DIN), Number(args.CS), Number(args.CLK)]),
        eightDigitDisplay_displayNumber: args => {
            const b = new Uint8Array(5);
            new DataView(b.buffer).setInt32(0, Math.round(Number(args.NUM) || 0), true);
            b[4] = Math.max(0, Math.min(7, Number(args.DECIMAL) || 0));
            return send(OPCODES.DIGITS_NUMBER, Array.from(b));
        },
        eightDigitDisplay_setBrightness: args => send(OPCODES.DIGITS_BRIGHTNESS,
            [Math.max(0, Math.min(15, Number(args.BRT) || 0))]),
        eightDigitDisplay_brightnessNumber: args => Number(args.NUM),
        eightDigitDisplay_clear: () => send(OPCODES.DIGITS_CLEAR, [])
    };
}

exports = registerLive;
