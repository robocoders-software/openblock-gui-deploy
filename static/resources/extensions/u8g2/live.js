/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: u8g2 graphic displays (ST7920 128x64, SSD1306 128x64 / 128x32). Drawing changes the board's buffer;
// "refresh" shows it. The Chinese fonts live on boards with a big flash (ESP32); elsewhere choosing one keeps the old font.
function registerLive ({OPCODES, device, util}) {
    const {i16, utf8, pieces} = util;
    const send = (opcode, bytes) => device().command(opcode, bytes, {reply: false});
    const parts = {U8G2_DRAW_UPPER_RIGHT: 1, U8G2_DRAW_UPPER_LEFT: 2, U8G2_DRAW_LOWER_LEFT: 4, U8G2_DRAW_LOWER_RIGHT: 8,
        U8G2_DRAW_ALL: 15};
    const part = p => parts[p] || 15;
    const FONTS = ['4x6', '5x7', '5x8', '6x10', '6x12', '6x13', '7x13', '7x14', '8x13', '9x15', '9x18', '10x20']
        .map(f => `u8g2_font_${f}_mf`)
        .concat(['wqy12', 'wqy13', 'wqy14', 'wqy15', 'wqy16'].map(f => `u8g2_font_${f}_t_chinese2`));
    const shape = (id, names, filledId) => args => send(OPCODES.U8G2_SHAPE,
        [filledId !== undefined && args.STYLE !== 'no-filled' ? filledId : id, part(args.PART),
            ...names.flatMap(k => i16(args[k]))]);
    const text = s => utf8(s, 56);
    return {
        u8g2_12864LCD_init: args => send(OPCODES.U8G2_INIT, [0, Number(args.E), Number(args['R/W']), Number(args.RS)]),
        u8g2_12864Oled_init: args => send(OPCODES.U8G2_INIT, [1, Number(args.SCL), Number(args.SDA), 0]),
        u8g2_12832oled_init: args => send(OPCODES.U8G2_INIT, [2, Number(args.SCL), Number(args.SDA), 0]),
        u8g2_setDrawColor: args => send(OPCODES.U8G2_COLOR, [Number(args.COLOR) ? 1 : 0]),
        u8g2_drawPixel: shape(0, ['X', 'Y']),
        u8g2_drawVHLine: args => shape(args.STYLE === 'vertical' ? 1 : 2, ['X', 'Y', 'LEN'])(args),
        u8g2_drawLine: shape(3, ['X0', 'Y0', 'X1', 'Y1']),
        u8g2_drawRectangle: shape(4, ['X', 'Y', 'W', 'H'], 5),
        u8g2_drawRoundRectangle: shape(6, ['X', 'Y', 'W', 'H', 'R'], 7),
        u8g2_drawCircle: shape(8, ['X', 'Y', 'R'], 9),
        u8g2_drawEllipse: shape(10, ['X', 'Y', 'W', 'H'], 11),
        u8g2_drawTriangle: shape(12, ['X0', 'Y0', 'X1', 'Y1', 'X2', 'Y2']),
        u8g2_setFont: args => FONTS.indexOf(args.FONT) === -1 ? undefined :
            send(OPCODES.U8G2_FONT, [FONTS.indexOf(args.FONT), Number(args.DIR) || 0]),
        u8g2_drawString: args => send(OPCODES.U8G2_STRING, [...i16(args.X), ...i16(args.Y), ...text(args.STR)]),
        u8g2_setCursor: args => send(OPCODES.U8G2_CURSOR, [...i16(args.X), ...i16(args.Y)]),
        // Long text goes out in pieces; print continues at the cursor, so the pieces join up.
        u8g2_print: async args => {
            for (const piece of pieces(args.STR, 30)) {
                await send(OPCODES.U8G2_PRINT, text(piece)); // eslint-disable-line no-await-in-loop
            }
        },
        u8g2_clear: () => send(OPCODES.U8G2_CLEAR, []),
        u8g2_refresh: () => send(OPCODES.U8G2_REFRESH, []),
        u8g2_setDisplayRotation: args => send(OPCODES.U8G2_ROTATION, [Number(String(args.DIR).slice(-1)) || 0])
    };
}

exports = registerLive;
