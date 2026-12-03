/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: the DHT blocks send commands to the board instead of generating code.
function registerLive ({OPCODES, device}) {
    const sensors = {}; // instance number -> {pin, model}
    const read = async (no, what) => {
        const s = sensors[no];
        const reply = s && await device().command(OPCODES.DHT_READ, [s.pin, s.model, what], {timeout: 4000});
        if (!reply || reply.length < 4) return 0;
        const value = new DataView(reply.buffer, reply.byteOffset, 4).getFloat32(0, true);
        return Number.isNaN(value) ? 0 : Math.round(value * 10) / 10;
    };
    return {
        dht_init: args => {
            sensors[args.NO] = {pin: Number(args.PIN), model: Number(args.MODEL)};
        },
        dht_readHumidity: args => read(args.NO, 1),
        dht_readTemperature: async args => {
            const c = await read(args.NO, 0);
            return args.UNIT === 'true' ? Math.round((c * 9 / 5 + 32) * 10) / 10 : c;
        }
    };
}

exports = registerLive;
