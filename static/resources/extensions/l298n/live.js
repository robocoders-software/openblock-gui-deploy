/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: L298N motor driver, done with plain pin commands (no extra firmware needed).
function registerLive ({OPCODES, device}) {
    const channels = {};
    const out = (opcode, bytes) => device().command(opcode, bytes, {reply: false});
    const pin = p => device().parsePin(String(p));
    return {
        l298n_init: args => {
            const c = {en: pin(args.EN), in1: pin(args.IN1), in2: pin(args.IN2)};
            channels[args.CH] = c;
            [c.en, c.in1, c.in2].forEach(p => out(OPCODES.PIN_MODE, [p, 1]));
        },
        l298n_run: args => {
            const c = channels[args.CH];
            if (!c) return;
            let direction = args.DIR === 'L298N_FORWARD' ? -1 : 1;
            let speed = Number(args.SPEED) || 0;
            if (speed <= 0) {
                speed = -speed;
                direction = -direction;
            }
            const forward = direction === -1;
            out(OPCODES.DIGITAL_WRITE, [c.in1, forward ? 1 : 0]);
            out(OPCODES.DIGITAL_WRITE, [c.in2, forward ? 0 : 1]);
            out(OPCODES.ANALOG_WRITE, [c.en, Math.max(0, Math.min(255, Math.round(speed)))]);
        },
        l298n_stop: args => {
            const c = channels[args.CH];
            if (!c) return;
            out(OPCODES.DIGITAL_WRITE, [c.in1, 0]);
            out(OPCODES.DIGITAL_WRITE, [c.in2, 0]);
            out(OPCODES.ANALOG_WRITE, [c.en, 255]);
        }
    };
}

exports = registerLive;
