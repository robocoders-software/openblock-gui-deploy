/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: SSD1306 OLED drawn on the board. Drawing calls change the frame buffer; "refresh" shows it.
function registerLive ({OPCODES, device, util}) {
    const {i16, pieces, latin1} = util;
    const send = (opcode, bytes) => device().command(opcode, bytes, {reply: false});
    const colours = {SSD1306_BLACK: 0, SSD1306_WHITE: 1, SSD1306_INVERSE: 2};
    const shape = (id, names) => args => send(OPCODES.OLED_SHAPE,
        [id, colours[args.COLOUR] === undefined ? 1 : colours[args.COLOUR], ...names.flatMap(k => i16(args[k]))]);
    const scrolls = {0: 0, 1: 1, 2: 2, 3: 3};
    return {
        oled_init: args => send(OPCODES.OLED_INIT,
            [parseInt(args.ADDR, 16) || 0x3c, Number(args.W) || 128, Number(args.H) || 64]),
        oled_drawLine: shape(0, ['X0', 'Y0', 'X1', 'Y1']),
        oled_drawRect: shape(1, ['X', 'Y', 'W', 'H']),
        oled_fillRect: shape(2, ['X', 'Y', 'W', 'H']),
        oled_drawCircle: shape(3, ['X', 'Y', 'R']),
        oled_fillCircle: shape(4, ['X', 'Y', 'R']),
        oled_drawRoundRect: shape(5, ['X', 'Y', 'W', 'H', 'R']),
        oled_fillRoundRect: shape(6, ['X', 'Y', 'W', 'H', 'R']),
        oled_drawTriangle: shape(7, ['X0', 'Y0', 'X1', 'Y1', 'X2', 'Y2']),
        oled_fillTriangle: shape(8, ['X0', 'Y0', 'X1', 'Y1', 'X2', 'Y2']),
        oled_setText: args => send(OPCODES.OLED_TEXT, [Number(args.SIZE) || 1,
            colours[args.COLOUR] === undefined ? 1 : colours[args.COLOUR],
            colours[args.BGCOLOR] === undefined ? 0 : colours[args.BGCOLOR]]),
        oled_setCursor: args => send(OPCODES.OLED_CURSOR, [...i16(args.X), ...i16(args.Y)]),
        // Long text goes out in pieces of 60 characters; only the last piece ends the line.
        // Long text goes out in pieces of 60 characters; only the last piece ends the line.
        oled_print: async args => {
            const parts = pieces(args.DATA, 60);
            for (let i = 0; i < parts.length; i++) {
                const end = i === parts.length - 1 && args.EOL === 'warp' ? 1 : 0;
                await send(OPCODES.OLED_PRINT, [end, ...latin1(parts[i], 60)]); // eslint-disable-line no-await-in-loop
            }
        },
        oled_clear: () => send(OPCODES.OLED_CLEAR, []),
        oled_refresh: () => send(OPCODES.OLED_REFRESH, []),
        oled_startScroll: args => send(OPCODES.OLED_SCROLL,
            [scrolls[args.TYPE] === undefined ? 0 : scrolls[args.TYPE],
                parseInt(args.Y0, 16) || 0, parseInt(args.Y1, 16) || 0]),
        oled_stopScroll: () => send(OPCODES.OLED_SCROLL, [255, 0, 0])
    };
}

exports = registerLive;
