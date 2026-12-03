/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const color = '#B8651B';
    const secondaryColour = '#8F4E15';

    const digitalPins = Blockly.Device.getPinOptions('arduino_pin_setDigitalOutput');

    Blockly.Blocks.stepper_init = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.STEPPER_INIT, // init stepper %1 pins %2 %3 %4 %5 steps per turn %6
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'MODE',
                        options: [
                            [Blockly.Msg.STEPPER_MODE_ULN2003, '0'],
                            [Blockly.Msg.STEPPER_MODE_DRIVER, '1']
                        ]
                    },
                    {
                        type: 'field_dropdown',
                        name: 'PIN1',
                        options: digitalPins
                    },
                    {
                        type: 'field_dropdown',
                        name: 'PIN2',
                        options: digitalPins
                    },
                    {
                        type: 'field_dropdown',
                        name: 'PIN3',
                        options: digitalPins
                    },
                    {
                        type: 'field_dropdown',
                        name: 'PIN4',
                        options: digitalPins
                    },
                    {
                        type: 'input_value',
                        name: 'REV'
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.stepper_move = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.STEPPER_MOVE, // stepper move %1 steps at %2 rpm
                args0: [
                    {
                        type: 'input_value',
                        name: 'STEPS'
                    },
                    {
                        type: 'input_value',
                        name: 'RPM'
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.stepper_release = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.STEPPER_RELEASE,
                args0: [],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    return Blockly;
}

exports = registerBlocks;
