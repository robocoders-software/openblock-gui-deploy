/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: DS18B20 probes. "read all" measures (about 750 ms); each temperature reads one probe from the board.
function registerLive ({OPCODES, device}) {
    return {
        ds18b20_init: args => device().command(OPCODES.DS18B20_INIT, [Number(args.PIN), Number(args.QUANTITY) || 1],
            {timeout: 4000}),
        ds18b20_readAllTemperatures: () => device().command(OPCODES.DS18B20_REQUEST, [], {timeout: 4000}),
        ds18b20_temperature: async args => {
            const r = await device().command(OPCODES.DS18B20_READ, [(Number(args.NO) || 1) - 1], {timeout: 2000});
            if (!r || r.length < 4) return 0;
            const c = new DataView(r.buffer, r.byteOffset, 4).getFloat32(0, true);
            return args.UNIT === 'F' ? c * 1.8 + 32 : c;
        }
    };
}

exports = registerLive;
