/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: read the distance on the board (HC-SR04) and answer in cm or inch.
function registerLive ({OPCODES, device}) {
    return {
        ultrasonic_readDistance: async args => {
            const reply = await device().command(OPCODES.HC_SR04_READ,
                [Number(args.TRIG), Number(args.ECHO)], {timeout: 4000});
            const cm = reply && reply.length >= 2 ? reply[0] | (reply[1] << 8) : 0;
            return args.UNIT === 'INC' ? Math.round(cm / 2.54 * 10) / 10 : cm;
        }
    };
}

exports = registerLive;
