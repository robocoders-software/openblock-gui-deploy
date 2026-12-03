/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    return `
<category name="%{BKY_STEPPER_CATEGORY}" id="STEPPER_CATEGORY" colour="#B8651B" secondaryColour="#8F4E15">
    <block type="stepper_init" id="stepper_init">
        <field name="MODE">0</field>
        <field name="PIN1">8</field>
        <field name="PIN2">9</field>
        <field name="PIN3">10</field>
        <field name="PIN4">11</field>
        <value name="REV">
            <shadow type="math_number">
                <field name="NUM">2048</field>
            </shadow>
        </value>
    </block>
    <block type="stepper_move" id="stepper_move">
        <value name="STEPS">
            <shadow type="math_number">
                <field name="NUM">512</field>
            </shadow>
        </value>
        <value name="RPM">
            <shadow type="math_number">
                <field name="NUM">10</field>
            </shadow>
        </value>
    </block>
    <block type="stepper_release" id="stepper_release"></block>
</category>`;
}

exports = registerToolboxs;
