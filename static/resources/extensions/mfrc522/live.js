/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: RC522 card reader. Reads the card id and type; block read/write and keys stay Upload-only.
function registerLive ({OPCODES, device}) {
    const keyBytes = value => {
        const key = (0xffffffffffff - (Number(value) || 0)).toString(16).padStart(12, '0');
        return Array.from({length: 6}, (_, i) => parseInt(key.slice(i * 2, i * 2 + 2), 16));
    };
    let card = {uid: 0, type: ''};
    let block = new Uint8Array(16);
    return {
        mfrc522_init: args => device().command(OPCODES.RFID_INIT, [Number(args.SDA), Number(args.RST)],
            {reply: false}),
        mfrc522_isNewCardPresent: async () => {
            const r = await device().command(OPCODES.RFID_NEW_CARD, [], {timeout: 2000});
            return !!(r && r[0]);
        },
        mfrc522_readCardSerial: async () => {
            const r = await device().command(OPCODES.RFID_READ_SERIAL, [], {timeout: 2000});
            if (!r || !r[0]) return false;
            card = {
                uid: ((r[1] << 24) | (r[2] << 16) | (r[3] << 8) | r[4]) >>> 0,
                type: String.fromCharCode(...r.slice(6, 6 + r[5]))
            };
            return true;
        },
        mfrc522_getCardTypeName: () => card.type,
        mfrc522_getCardUid: () => card.uid,
        mfrc522_numberToHexString: args => (Number(args.NUM) >>> 0).toString(16),
        mfrc522_blockNumber: args => Number(args.NUM),
        mfrc522_sectorNumber: args => Number(args.NUM),
        mfrc522_verificationKey: async args => {
            const r = await device().command(OPCODES.RFID_AUTH, [Number(args.BLOCK) || 0], {timeout: 3000});
            return !!(r && r[0]);
        },
        mfrc522_readBlockData: async args => {
            const r = await device().command(OPCODES.RFID_READ_BLOCK, [Number(args.BLOCK) || 0], {timeout: 3000});
            if (!r || !r[0] || r.length < 17) return false;
            block = r.slice(1, 17);
            return true;
        },
        // Like the uploaded program: a number is a 4 byte float, text is the bytes up to the first zero.
        mfrc522_getBlockData: args => {
            if (args.TYPE === 'number') return new DataView(block.buffer, block.byteOffset, 16).getFloat32(0, true);
            const end = block.indexOf(0);
            return String.fromCharCode(...block.slice(0, end === -1 ? 16 : end));
        },
        mfrc522_writeBlockData: async args => {
            const data = new Uint8Array(16);
            if (args.TYPE === 'number') {
                new DataView(data.buffer).setFloat32(0, Number(args.DATA) || 0, true);
            } else {
                Array.from(String(args.DATA).slice(0, 15), c => c.charCodeAt(0) & 255).forEach((v, i) => {
                    data[i] = v;
                });
            }
            await device().command(OPCODES.RFID_WRITE_BLOCK, [Number(args.BLOCK) || 0, ...data], {timeout: 3000});
        },
        // The key block holds 0xffffffffffff minus the number, as in the uploaded program.
        mfrc522_setKey: args => device().command(OPCODES.RFID_SET_KEY, keyBytes(args.KEY), {reply: false}),
        mfrc522_writeKeyToSector: args => device().command(OPCODES.RFID_WRITE_KEY,
            [Number(args.SECTOR) || 0, ...keyBytes(args.KEY)], {timeout: 3000}),
        mfrc522_printSectorData: () => {}, // prints on the board's serial port: Upload mode only
        mfrc522_halt: () => device().command(OPCODES.RFID_HALT, [], {reply: false})
    };
}

exports = registerLive;
