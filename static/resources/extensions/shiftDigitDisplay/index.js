const shiftDigitDisplay = formatMessage => ({
    name: formatMessage({
        id: 'shiftDigitDisplay.name',
        default: 'Shift Digit Display'
    }),
    extensionId: 'shiftDigitDisplay',
    version: '1.0.0',
    supportDevice: ['arduinoUno', 'arduinoNano', 'arduinoLeonardo', 'arduinoMega2560',
        'arduinoEsp8266', 'arduinoEsp32', 'arduinoEsp32S3', 'arduinoUnoR4Minima',
        'arduinoUnoR4Wifi', 'arduinoRaspberryPiPico', 'arduinoRaspberryPiPicoW', 'arduinoRaspberryPiPico2',
        'arduinoRaspberryPiPico2W'],
    author: 'ArthurZheng',
    iconURL: `assets/shiftDigitDisplay.png`,
    description: formatMessage({
        id: 'shiftDigitDisplay.description',
        default: 'Digital dislapy based on 74HC595 with dynamic scanning display.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    live: 'live.js',
    toolbox: 'toolbox.js',
    translations: 'translations.js',
    library: 'lib',
    official: true,
    tags: ['display'],
    helpLink: 'https://wiki.openblock.cc'
});

module.exports = shiftDigitDisplay;
