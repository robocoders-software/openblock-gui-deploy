/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: NEC infrared remote. "data available" asks the board for a new code and remembers its command.
function registerLive ({OPCODES, device}) {
    let command = 0;
    return {
        irRemoteReceiver_init: args => device().command(OPCODES.IR_INIT, [Number(args.PIN)], {reply: false}),
        irRemoteReceiver_dataAvailable: async () => {
            const r = await device().command(OPCODES.IR_DECODE, [], {timeout: 2000});
            if (!r || !r[0]) return false;
            command = r[1];
            return true;
        },
        irRemoteReceiver_recivedCommand: () => command,
        irRemoteReceiver_resume: () => {} // the board re-arms itself after every code
    };
}

exports = registerLive;
