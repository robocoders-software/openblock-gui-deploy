/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: Sharp GP2Y0A* distance sensors, measured on the board (it averages 25 readings).
function registerLive ({OPCODES, device}) {
    const MODELS = {GP2Y0A21YK0F: 1080, GP2Y0A02YK0F: 20150, GP2Y0A710K0F: 100500};
    const index = no => Math.max(0, Math.min(3, (Number(no) || 1) - 1));
    return {
        sharpIR_init: args => {
            const m = MODELS[args.MODEL] || 1080;
            return device().command(OPCODES.SHARPIR_INIT,
                [index(args.NO), device().parsePin(String(args.PIN)), m & 255, (m >> 8) & 255, (m >> 16) & 255, (m >>> 24) & 255],
                {reply: false});
        },
        sharpIR_readDistance: async args => {
            const r = await device().command(OPCODES.SHARPIR_READ, [index(args.NO)], {timeout: 3000});
            return r && r.length >= 2 ? r[0] | (r[1] << 8) : 0;
        }
    };
}

exports = registerLive;
