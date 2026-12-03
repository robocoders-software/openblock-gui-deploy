/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: TCS3200 colour sensor, calibrated and measured on the board.
function registerLive ({OPCODES, device}) {
    const COLOURS = {TCS3200_RED: 0, TCS3200_GREEN: 1, TCS3200_BLUE: 2, TCS3200_RGB: 3};
    const slow = {timeout: 8000}; // calibration and measuring take a moment
    return {
        tcs3200_init: args => device().command(OPCODES.TCS3200_INIT,
            [Number(args.S2), Number(args.S3), Number(args.S0), Number(args.S1), Number(args.OE)], slow),
        tcs3200_calibrateWhite: () => device().command(OPCODES.TCS3200_CAL_WHITE, [], slow),
        tcs3200_calibrateBlack: () => device().command(OPCODES.TCS3200_CAL_BLACK, [], slow),
        tcs3200_measureColor: () => device().command(OPCODES.TCS3200_MEASURE, [], slow),
        tcs3200_getColorValue: async args => {
            const r = await device().command(OPCODES.TCS3200_GET, [COLOURS[args.COLOUR] || 0], {timeout: 3000});
            return r && r.length >= 4 ? new DataView(r.buffer, r.byteOffset, 4).getUint32(0, true) : 0;
        }
    };
}

exports = registerLive;
