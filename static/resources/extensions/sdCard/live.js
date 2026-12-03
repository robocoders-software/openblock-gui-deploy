/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: SD card on the board's SPI pins. One file is open at a time, like the uploaded code.
function registerLive ({OPCODES, device, util}) {
    const {latin1, pieces} = util;
    const text = latin1;
    const send = (opcode, bytes) => device().command(opcode, bytes, {timeout: 4000});
    return {
        sdCard_init: args => send(OPCODES.SD_INIT, [Number(args.CS)]),
        sdCard_openFile: args => send(OPCODES.SD_OPEN, [args.MODE === 'FILE_WRITE' ? 1 : 0, ...text(args.NAME, 40)]),
        sdCard_closeFile: () => send(OPCODES.SD_CLOSE, []),
        // Long text goes out in pieces of 90 characters; only the last piece ends the line.
        sdCard_print: async args => {
            const parts = pieces(args.DATA, 90);
            for (let i = 0; i < parts.length; i++) {
                const end = i === parts.length - 1 && args.EOL === 'warp' ? 1 : 0;
                await send(OPCODES.SD_PRINT, [end, ...text(parts[i], 90)]); // eslint-disable-line no-await-in-loop
            }
        },
        sdCard_fileDataAvailable: async () => {
            const r = await send(OPCODES.SD_AVAILABLE, []);
            return r && r.length >= 4 ? new DataView(r.buffer, r.byteOffset, 4).getUint32(0, true) : 0;
        },
        sdCard_readFileData: async () => {
            const r = await send(OPCODES.SD_READ, []);
            return r && r.length >= 2 ? (r[0] | (r[1] << 8)) << 16 >> 16 : -1;
        },
        sdCard_isFileExists: async args => {
            const r = await send(OPCODES.SD_EXISTS, text(args.NAME, 40));
            return !!(r && r[0]);
        },
        sdCard_createFile: args => send(OPCODES.SD_CREATE, text(args.NAME, 40)),
        sdCard_deleteFile: args => send(OPCODES.SD_DELETE, text(args.NAME, 40))
    };
}

exports = registerLive;
