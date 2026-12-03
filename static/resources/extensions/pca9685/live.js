/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: PCA9685 16-channel PWM / servo driver. Servo angles use the same 123-491 pulse range as the uploaded code.
function registerLive ({OPCODES, device, util}) {
    const {u16} = util;
    const send = (opcode, bytes) => device().command(opcode, bytes, {reply: false});
    const pwmForAngle = angle => 123 + Math.round((Math.max(0, Math.min(180, Number(angle) || 0)) / 180) * (491 - 123));
    return {
        pca9685_init: args => send(OPCODES.PCA9685_INIT, [Number(args.ADDR) || 0x40]),
        pca9685_addressNumber: args => Number(args.NUM),
        pca9685_setToServoMode: () => send(OPCODES.PCA9685_SERVO_MODE, []),
        pca9685_setServoAngle: args => send(OPCODES.PCA9685_CHANNEL, [Number(args.CH) || 0, ...u16(pwmForAngle(args.ANGLE))]),
        pca9685_setAllServoAngle: args => send(OPCODES.PCA9685_ALL, u16(pwmForAngle(args.ANGLE))),
        pca9685_setPWMFrequency: args => send(OPCODES.PCA9685_FREQ, u16(args.FREQ)),
        pca9685_setPWMFrequencyNumber: args => Number(args.NUM),
        pca9685_setChannelPWM: args => send(OPCODES.PCA9685_CHANNEL, [Number(args.CH) || 0, ...u16(args.VALUE)]),
        pca9685_setAllChannelPWM: args => send(OPCODES.PCA9685_ALL, u16(args.VALUE)),
        pca9685_setPWMValueNumber: args => Number(args.NUM)
    };
}

exports = registerLive;
