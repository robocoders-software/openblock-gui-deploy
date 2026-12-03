/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: 16x2 I2C LCD driven from the board.
function registerLive ({OPCODES, device, util}) {
    const {latin1, pieces} = util;
    const send = (opcode, bytes) => device().command(opcode, bytes, {reply: false});
    return {
        lcd_init: args => send(OPCODES.LCD_INIT, [parseInt(args.ADDR, 16) || 0x27]),
        lcd_setCursorPosition: args => send(OPCODES.LCD_CURSOR, [Number(args.X) || 0, Number(args.Y) || 0]),
        // Long text goes out in pieces of 32 characters (the screen continues where the last piece ended).
        lcd_print: async args => {
            for (const piece of pieces(args.DATA, 32)) {
                await send(OPCODES.LCD_PRINT, latin1(piece, 32)); // eslint-disable-line no-await-in-loop
            }
        },
        lcd_clear: () => send(OPCODES.LCD_CLEAR, []),
        lcd_setBackLight: args => send(OPCODES.LCD_BACKLIGHT, [args.STATE === 'on' ? 1 : 0]),
        lcd_setCursorStyle: args => send(OPCODES.LCD_CURSOR_STYLE,
            [args.STATE === 'display' ? 1 : 0, args.STYLE === 'blink' ? 1 : 0])
    };
}

exports = registerLive;
