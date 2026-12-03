/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: TM1637 4-digit display.
function registerLive ({OPCODES, device, util}) {
    const {latin1} = util;
    const send = (opcode, bytes) => device().command(opcode, bytes, {reply: false});
    const text = s => latin1(s, 8);
    return {
        fourDigitClockDisplay_init: args => send(OPCODES.TM1637_INIT, [Number(args.CLK), Number(args.DIO)]),
        fourDigitClockDisplay_setBrightness: args => send(OPCODES.TM1637_BRIGHTNESS,
            [Math.max(0, Math.min(7, Number(args.BRT) || 0))]),
        fourDigitClockDisplay_brightnessNumber: args => Number(args.NUM),
        fourDigitClockDisplay_displayNumber: args => {
            const v = Math.max(-32768, Math.min(32767, Math.round(Number(args.DATA) || 0)));
            return send(OPCODES.TM1637_NUMBER, [v & 255, (v >> 8) & 255]);
        },
        fourDigitClockDisplay_displayString: args => send(OPCODES.TM1637_TEXT, text(args.DATA)),
        fourDigitClockDisplay_display: args => send(OPCODES.TM1637_DIGIT,
            [Number(args.POS) || 0, (Number(args.DATA) || 0) & 255]),
        fourDigitClockDisplay_setPoint: args => send(OPCODES.TM1637_POINT, [args.STA === 'true' ? 1 : 0]),
        fourDigitClockDisplay_clear: () => send(OPCODES.TM1637_CLEAR, [])
    };
}

exports = registerLive;
