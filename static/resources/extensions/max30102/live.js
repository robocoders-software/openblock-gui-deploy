/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: MAX30102 pulse sensor. "get data" reads the infrared level and heart rate; the reporters answer from it.
function registerLive ({OPCODES, device}) {
    let ir = 0;
    let bpm = 0;
    return {
        max30102_init: () => device().command(OPCODES.MAX30102_INIT, [], {timeout: 3000}),
        max30102_getData: async () => {
            const r = await device().command(OPCODES.MAX30102_READ, [], {timeout: 2000});
            if (r && r.length >= 8) {
                const d = new DataView(r.buffer, r.byteOffset, 8);
                ir = d.getUint32(0, true);
                bpm = d.getFloat32(4, true);
            }
        },
        max30102_irValue: () => ir,
        max30102_heartBeat: () => bpm,
        max30102_isTouched: () => ir > 50000
    };
}

exports = registerLive;
