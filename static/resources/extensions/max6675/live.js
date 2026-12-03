/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: MAX6675 thermocouple amplifier.
function registerLive ({OPCODES, device}) {
    return {
        max6675_init: args => device().command(OPCODES.MAX6675_INIT,
            [Number(args.CLK), Number(args.CS), Number(args.DO)], {reply: false}),
        max6675_readTemperature: async args => {
            const r = await device().command(OPCODES.MAX6675_READ, [], {timeout: 2000});
            if (!r || r.length < 4) return 0;
            const c = new DataView(r.buffer, r.byteOffset, 4).getFloat32(0, true);
            return args.UNIT === 'true' ? c * 1.8 + 32 : c;
        }
    };
}

exports = registerLive;
