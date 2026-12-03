/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: WS2812 / NeoPixel strip. Pixels are numbered from 1 in the blocks.
function registerLive ({OPCODES, device}) {
    // A colour is "#rrggbb" from the colour picker, or a number from the colour block (0xRRGGBB).
    const rgb = value => {
        const n = typeof value === 'string' ? parseInt(value.replace('#', ''), 16) : Number(value);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    };
    const u16 = v => [v & 255, (v >> 8) & 255];
    const send = (opcode, bytes) => device().command(opcode, bytes, {reply: false});
    return {
        rgbLedStrip_init: args => send(OPCODES.NEOPIXEL_INIT, [Number(args.PIN), ...u16(Number(args.LEN))]),
        rgbLedStrip_setPixelColor: args =>
            send(OPCODES.NEOPIXEL_SET, [...u16(Math.max(0, Number(args.NO) - 1)), ...rgb(args.COLOR)]),
        rgbLedStrip_fill: args => send(OPCODES.NEOPIXEL_FILL,
            [...u16(Math.max(0, Number(args.FIRST) - 1)), ...u16(Number(args.COUNT)), ...rgb(args.COLOR)]),
        rgbLedStrip_color: args => {
            const [r, g, b] = [args.R, args.G, args.B].map(v => Math.max(0, Math.min(255, Number(v) || 0)));
            return (r << 16) | (g << 8) | b;
        },
        rgbLedStrip_setBrightness: args =>
            send(OPCODES.NEOPIXEL_BRIGHTNESS, [Math.max(0, Math.min(255, Number(args.BRT) || 0))]),
        rgbLedStrip_clear: () => send(OPCODES.NEOPIXEL_CLEAR, []),
        rgbLedStrip_show: () => send(OPCODES.NEOPIXEL_SHOW, [])
    };
}

exports = registerLive;
