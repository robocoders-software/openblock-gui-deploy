/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: MAX7219 8x8 LED matrix (one module). Drawing changes the board's buffer; "refresh" shows it.
function registerLive ({OPCODES, device, util}) {
    const {i16} = util;
    const send = (opcode, bytes) => device().command(opcode, bytes, {reply: false});
    const on = c => (c === 'HIGH' ? 1 : 0);
    return {
        eitghtTimesEightMatirxDisplay_init: args => send(OPCODES.MATRIX_INIT, [Number(args.CS)]),
        eitghtTimesEightMatirxDisplay_drawPixel: args => send(OPCODES.MATRIX_PIXEL,
            [...i16(args.X), ...i16(args.Y), on(args.COLOUR)]),
        eitghtTimesEightMatirxDisplay_drawLine: args => send(OPCODES.MATRIX_LINE,
            [...i16(args.X0), ...i16(args.Y0), ...i16(args.X1), ...i16(args.Y1), on(args.COLOUR)]),
        eitghtTimesEightMatirxDisplay_showChar: args => send(OPCODES.MATRIX_CHAR,
            [String(args.TEXT).charCodeAt(0) & 255, on(args.COLOUR)]),
        eitghtTimesEightMatirxDisplay_showNumber: args => send(OPCODES.MATRIX_CHAR,
            [(48 + (Number(args.NUMBER) || 0)) & 255, on(args.COLOUR)]),
        eitghtTimesEightMatirxDisplay_fill: args => send(OPCODES.MATRIX_FILL, [on(args.COLOUR)]),
        eitghtTimesEightMatirxDisplay_refresh: () => send(OPCODES.MATRIX_REFRESH, []),
        eitghtTimesEightMatirxDisplay_setBrightness: args => send(OPCODES.MATRIX_BRIGHTNESS,
            [Math.max(0, Math.min(15, Number(args.BRT) || 0))]),
        eitghtTimesEightMatirxDisplay_brightnessNumber: args => Number(args.NUM),
        eitghtTimesEightMatirxDisplay_setRotation: args => send(OPCODES.MATRIX_ROTATION, [Number(args.ROTATION) || 0])
    };
}

exports = registerLive;
