/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: APDS9960 gesture and proximity sensor.
function registerLive ({OPCODES, device}) {
    const GESTURES = {GESTURE_UP: 0, GESTURE_DOWN: 1, GESTURE_LEFT: 2, GESTURE_RIGHT: 3};
    let gesture = -1;
    const flag = async opcode => {
        const r = await device().command(opcode, [], {timeout: 2000});
        return !!(r && r[0]);
    };
    return {
        apds9960_init: () => device().command(OPCODES.APDS9960_INIT, [], {timeout: 3000}),
        apds9960_isGestureAvailable: () => flag(OPCODES.APDS9960_GESTURE_AVAILABLE),
        apds9960_readGesture: async () => {
            const r = await device().command(OPCODES.APDS9960_READ_GESTURE, [], {timeout: 2000});
            gesture = r && r.length ? (r[0] << 24) >> 24 : -1;
        },
        apds9960_isGesture: args => gesture === GESTURES[args.GESTURE],
        apds9960_isProximityAvailable: () => flag(OPCODES.APDS9960_PROXIMITY_AVAILABLE),
        apds9960_readProximity: async () => {
            const r = await device().command(OPCODES.APDS9960_READ_PROXIMITY, [], {timeout: 2000});
            return r && r.length ? r[0] : 255;
        }
    };
}

exports = registerLive;
