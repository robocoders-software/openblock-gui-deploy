/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: the board moves the motor on its own (so a long move does not block the link); the block waits until the
// board says the move is done, like the uploaded program does.
function registerLive ({OPCODES, device, util}) {
    const {i32, sleep} = util;
    let perRev = 2048;
    return {
        stepper_init: args => {
            perRev = Math.max(1, Math.min(65535, Math.round(Number(args.REV) || 2048)));
            return device().command(OPCODES.STEPPER_INIT, [Number(args.MODE), Number(args.PIN1), Number(args.PIN2),
                Number(args.PIN3), Number(args.PIN4), perRev & 255, perRev >> 8], {reply: false});
        },
        stepper_move: async args => {
            const steps = Math.round(Number(args.STEPS) || 0);
            const rpm = Math.max(1, Math.min(1000, Math.round(Number(args.RPM) || 10)));
            if (!steps) return;
            await device().command(OPCODES.STEPPER_MOVE, [...i32(steps), rpm & 255, rpm >> 8], {timeout: 3000});
            const intervalMs = Math.max(1, 60000 / (perRev * rpm));
            await sleep(Math.min(Math.abs(steps) * intervalMs, 600000));
            // Wait out what is left (the estimate is a little short on a slow link).
            for (let i = 0; i < 600; i++) {
                const r = await device().command(OPCODES.STEPPER_LEFT, [], {timeout: 2000}); // eslint-disable-line no-await-in-loop
                if (!r || r.length < 4 || new DataView(r.buffer, r.byteOffset, 4).getInt32(0, true) === 0) return;
                await sleep(100); // eslint-disable-line no-await-in-loop
            }
        },
        stepper_release: () => device().command(OPCODES.STEPPER_STOP, [], {reply: false})
    };
}

exports = registerLive;
