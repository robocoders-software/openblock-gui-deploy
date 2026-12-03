/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: play notes on the board's tone output. Note names are "note_C3", "note_Db3"... (flat = b).
function registerLive ({OPCODES, device}) {
    let pin = null;
    let beatTime = 60 / 120;
    const SEMITONE = {C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11};
    const RINGTONES = ['R_connection', 'R_disconnection', 'R_buttonPushed', 'R_mode1', 'R_mode2', 'R_mode3',
        'R_surprise', 'R_OhOoh', 'R_OhOoh2', 'R_cuddly', 'R_sleeping', 'R_happy', 'R_superHappy', 'R_happy_short',
        'R_sad', 'R_confused', 'R_fart1', 'R_fart2', 'R_fart3'];
    const frequency = name => {
        const m = /^note_([A-G])(b?)(\d)$/.exec(name);
        if (!m) return Number(name) || 0;
        const midi = 12 * (Number(m[3]) + 1) + SEMITONE[m[1]] - (m[2] ? 1 : 0);
        return Math.round(440 * Math.pow(2, (midi - 69) / 12));
    };
    return {
        passiveBuzzer_init: args => {
            pin = Number(args.PIN);
            return device().command(OPCODES.BUZZER_INIT, [pin], {reply: false});
        },
        passiveBuzzer_setTempo: args => {
            beatTime = 60 / Math.max(1, Number(args.BPM) || 120);
        },
        // The board plays the whole melody before it answers (up to a few seconds).
        passiveBuzzer_playRingtone: args => device().command(OPCODES.BUZZER_RINGTONE,
            [Math.max(0, RINGTONES.indexOf(args.NO))], {timeout: 12000}),
        passiveBuzzer_playToneForBeat: async args => {
            if (pin === null) return;
            const ms = Math.round(Number(args.TIME) * 1000 * beatTime);
            const freq = frequency(args.FREQ);
            await device().command(OPCODES.TONE, [pin, freq & 255, freq >> 8, ms & 255, ms >> 8], {reply: false});
            await new Promise(resolve => setTimeout(resolve, ms)); // like the Arduino Buzzer library, wait it out
        }
    };
}

exports = registerLive;
