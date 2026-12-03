/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
// Live mode: nRF24L01 radio. Received data is read into the board first ("read data"), then the reporters ask for it.
function registerLive ({OPCODES, device, util}) {
    const {f32, latin1} = util;
    const text = latin1;
    const send = (opcode, bytes) => device().command(opcode, bytes, {timeout: 3000});
    const flag = async (opcode, bytes) => {
        const r = await send(opcode, bytes);
        return !!(r && r[0]);
    };
    const float = async (opcode, bytes) => {
        const r = await send(opcode, bytes);
        return r && r.length >= 4 ? new DataView(r.buffer, r.byteOffset, 4).getFloat32(0, true) : 0;
    };
    return {
        nrf24l01_init: args => send(OPCODES.NRF_INIT, [Number(args.ID) || 0, Number(args.CE), Number(args.CSN)]),
        nrf24l01_sendNumber: args => send(OPCODES.NRF_SEND_NUMBER, [Number(args.ID) || 0, ...f32(args.DATA)]),
        nrf24l01_sendString: args => send(OPCODES.NRF_SEND_STRING, [Number(args.ID) || 0, ...text(args.DATA, 30)]),
        nrf24l01_sendValue: args => send(OPCODES.NRF_SEND_VALUE,
            [Number(args.ID) || 0, ...f32(args.DATA), ...text(args.NAME, 20)]),
        nrf24l01_hasData: () => flag(OPCODES.NRF_HAS_DATA, []),
        nrf24l01_readData: () => send(OPCODES.NRF_READ_DATA, []),
        nrf24l01_parseNumber: () => float(OPCODES.NRF_GET_NUMBER, []),
        nrf24l01_parseString: async () => {
            const r = await send(OPCODES.NRF_GET_STRING, []);
            return r && r.length ? String.fromCharCode(...r.slice(1, 1 + r[0])) : '';
        },
        nrf24l01_valueAvailable: args => flag(OPCODES.NRF_VALUE_AVAILABLE, text(args.NAME, 20)),
        nrf24l01_parseValue: args => float(OPCODES.NRF_GET_VALUE, text(args.NAME, 20))
    };
}

exports = registerLive;
