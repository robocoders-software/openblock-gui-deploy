/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: PS2 gamepad. "read data" polls the controller; the button and stick blocks answer from that reading.
function registerLive ({OPCODES, device}) {
    const MASKS = {PSB_SELECT: 0x1, PSB_L3: 0x2, PSB_R3: 0x4, PSB_START: 0x8, PSB_PAD_UP: 0x10, PSB_PAD_RIGHT: 0x20,
        PSB_PAD_DOWN: 0x40, PSB_PAD_LEFT: 0x80, PSB_L2: 0x100, PSB_R2: 0x200, PSB_L1: 0x400, PSB_R1: 0x800,
        PSB_TRIANGLE: 0x1000, PSB_CIRCLE: 0x2000, PSB_CROSS: 0x4000, PSB_SQUARE: 0x8000};
    const STICKS = {PSS_RX: 2, PSS_RY: 3, PSS_LX: 4, PSS_LY: 5};
    let state = new Uint8Array(6).fill(0);
    return {
        ps2_init: args => device().command(OPCODES.PS2_INIT,
            [Number(args.CLK), Number(args.DOUT), Number(args.CS), Number(args.DIN)], {timeout: 3000}),
        ps2_readData: async () => {
            const r = await device().command(OPCODES.PS2_READ, [], {timeout: 2000});
            if (r && r.length >= 6) state = r;
        },
        ps2_getButton: args => !!((state[0] | (state[1] << 8)) & (MASKS[args.BUTTON] || 0)),
        ps2_GetJoystick: args => state[STICKS[args.JOYSTICK] || 2]
    };
}

exports = registerLive;
