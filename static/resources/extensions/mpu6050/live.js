/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: MPU6050. "read data" fetches all seven values at once; the reporters answer from that reading.
function registerLive ({OPCODES, device}) {
    const AR = ['MPU6050_RANGE_2_G', 'MPU6050_RANGE_4_G', 'MPU6050_RANGE_8_G', 'MPU6050_RANGE_16_G'];
    const GR = ['MPU6050_RANGE_250_DEG', 'MPU6050_RANGE_500_DEG', 'MPU6050_RANGE_1000_DEG', 'MPU6050_RANGE_2000_DEG'];
    const FB = ['MPU6050_BAND_260_HZ', 'MPU6050_BAND_184_HZ', 'MPU6050_BAND_94_HZ', 'MPU6050_BAND_44_HZ',
        'MPU6050_BAND_21_HZ', 'MPU6050_BAND_10_HZ', 'MPU6050_BAND_5_HZ'];
    const idx = (list, v) => Math.max(0, list.indexOf(v));
    let v = [0, 0, 0, 0, 0, 0, 0];
    const axis = a => ({x: 0, y: 1, z: 2}[String(a).toLowerCase()] || 0);
    return {
        mpu6050_init: args => device().command(OPCODES.MPU6050_INIT,
            [idx(AR, args.AR), idx(GR, args.GR), idx(FB, args.FB)], {timeout: 3000}),
        mpu6050_readData: async () => {
            const r = await device().command(OPCODES.MPU6050_READ, [], {timeout: 2000});
            if (r && r.length >= 28) {
                const d = new DataView(r.buffer, r.byteOffset, 28);
                v = Array.from({length: 7}, (_, i) => d.getFloat32(i * 4, true));
            }
        },
        mpu6050_acceleration: args => v[axis(args.AXIS)],
        mpu6050_gyro: args => v[3 + axis(args.AXIS)],
        mpu6050_temperature: () => v[6]
    };
}

exports = registerLive;
