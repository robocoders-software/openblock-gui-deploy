// Block texts of the stepper extension (English; other languages fall back to it).
/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */
function getInterfaceTranslations () {
    return {
        "en": {
            "stepper.name": "Stepper Motor",
            "stepper.description": "Stepper motors: 28BYJ-48 with a ULN2003 board, or any motor behind a STEP/DIR driver (A4988, DRV8825)."
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    Object.assign(Blockly.ScratchMsgs.locales["en"],
        {
            "STEPPER_CATEGORY": "Stepper",
            "STEPPER_INIT": "init stepper %1 pins %2 %3 %4 %5 steps per turn %6",
            "STEPPER_MODE_ULN2003": "ULN2003 (4 wires)",
            "STEPPER_MODE_DRIVER": "STEP/DIR driver",
            "STEPPER_MOVE": "stepper move %1 steps at %2 rpm",
            "STEPPER_RELEASE": "stepper release"
        }
    );

    return Blockly;
}

if (typeof module !== 'undefined') {
    module.exports = {getInterfaceTranslations};
}
exports = registerScratchExtensionTranslations;
exports = registerBlocksMessages;
