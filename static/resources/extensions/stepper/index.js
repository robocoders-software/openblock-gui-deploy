const stepper = formatMessage => ({
    name: formatMessage({
        id: 'stepper.name',
        default: 'Stepper Motor'
    }),
    extensionId: 'stepper',
    version: '1.0.0',
    supportDevice: ['arduinoUno', 'arduinoNano', 'arduinoLeonardo', 'arduinoMega2560',
        'arduinoEsp32', 'arduinoEsp32S3', 'arduinoEsp8266', 'arduinoUnoR4Minima',
        'arduinoUnoR4Wifi', 'arduinoRaspberryPiPico', 'arduinoRaspberryPiPicoW', 'arduinoRaspberryPiPico2',
        'arduinoRaspberryPiPico2W'],
    author: 'RoboCoders',
    iconURL: `assets/stepper.png`,
    description: formatMessage({
        id: 'stepper.description',
        default: 'Stepper motors: 28BYJ-48 with a ULN2003 board, or any motor behind a STEP/DIR driver (A4988, DRV8825).'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    live: 'live.js',
    toolbox: 'toolbox.js',
    translations: 'translations.js',
    official: true,
    tags: ['actuator'],
    helpLink: 'https://wiki.openblock.cc'
});

module.exports = stepper;
