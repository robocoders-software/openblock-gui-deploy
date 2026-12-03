/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerGenerators (Blockly) {
    // No library: the motor is driven by a small routine added to the program (same timing as the live firmware).
    const ROUTINE = `uint8_t stepper_mode = 0, stepper_pin[4] = {0, 0, 0, 0}, stepper_phase = 0;
uint16_t stepper_perRev = 2048;
const uint8_t stepper_seq[4][4] = {{1, 0, 1, 0}, {0, 1, 1, 0}, {0, 1, 0, 1}, {1, 0, 0, 1}};

void stepper_release() {
  if (stepper_mode == 0) {
    for (uint8_t i = 0; i < 4; i++) digitalWrite(stepper_pin[i], LOW);
  }
}

void stepper_setup(uint8_t mode, uint8_t p1, uint8_t p2, uint8_t p3, uint8_t p4, uint16_t perRev) {
  stepper_mode = mode;
  stepper_pin[0] = p1; stepper_pin[1] = p2; stepper_pin[2] = p3; stepper_pin[3] = p4;
  stepper_perRev = perRev;
  for (uint8_t i = 0; i < (mode == 0 ? 4 : 2); i++) pinMode(stepper_pin[i], OUTPUT);
  stepper_release();
}

void stepper_move(long steps, int rpm) {
  unsigned long interval = 60000000UL / ((unsigned long)stepper_perRev * (rpm < 1 ? 1 : rpm));
  if (interval < 1000UL) interval = 1000UL;
  long left = steps;
  while (left != 0) {
    if (stepper_mode == 0) {
      stepper_phase = (stepper_phase + (left > 0 ? 1 : 3)) & 3;
      for (uint8_t i = 0; i < 4; i++) digitalWrite(stepper_pin[i], stepper_seq[stepper_phase][i]);
    } else {
      digitalWrite(stepper_pin[1], left > 0 ? HIGH : LOW);
      digitalWrite(stepper_pin[0], HIGH);
      delayMicroseconds(5);
      digitalWrite(stepper_pin[0], LOW);
    }
    left += left > 0 ? -1 : 1;
    delayMicroseconds(interval);
  }
  stepper_release();
}`;

    Blockly.Arduino.stepper_init = function (block) {
        const mode = block.getFieldValue('MODE');
        const pins = ['PIN1', 'PIN2', 'PIN3', 'PIN4'].map(n => block.getFieldValue(n));
        const rev = Blockly.Arduino.valueToCode(block, 'REV', Blockly.Arduino.ORDER_ATOMIC) || '2048';

        Blockly.Arduino.definitions_.stepper_init = ROUTINE;
        return `stepper_setup(${mode}, ${pins.join(', ')}, ${rev});\n`;
    };

    Blockly.Arduino.stepper_move = function (block) {
        const steps = Blockly.Arduino.valueToCode(block, 'STEPS', Blockly.Arduino.ORDER_ATOMIC) || '0';
        const rpm = Blockly.Arduino.valueToCode(block, 'RPM', Blockly.Arduino.ORDER_ATOMIC) || '10';

        Blockly.Arduino.definitions_.stepper_init = ROUTINE;
        return `stepper_move(${steps}, ${rpm});\n`;
    };

    Blockly.Arduino.stepper_release = function () {
        Blockly.Arduino.definitions_.stepper_init = ROUTINE;
        return `stepper_release();\n`;
    };

    return Blockly;
}

exports = registerGenerators;
