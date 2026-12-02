{::nomarkdown}
<table class="config-options-table">
    <thead>
        <tr>
            <th style="width: 25%;">V1 Setting</th>
            <th style="width: 25%;">V2 Setting</th>
            <th style="width: 50%;">Description</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.enable"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.enable"></setting></td>
            <td class="description-cell">
                Turn this instance on. Give each instance its own name and set both the temperature designator and the output switch.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.designator"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.designator"></setting></td>
            <td class="description-cell">
                Use the first letter of the <a href="/temperaturecontrol">temperature controller</a> designator, with the same case. If several controllers match, Smoothie uses the highest reading. Old V1 configs named <raw>temperatureswitch.hotend</raw> default to <raw>T</raw> if you leave it out.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.switch"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.switch"></setting></td>
            <td class="description-cell">
                Use the name of an enabled <a href="/switch">output switch</a>, such as the one that powers your fan. Set the output pin and type in the Switch module.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.type"></setting></td>
            <td><em>V1 only</em></td>
            <td class="description-cell">
                Old V1 configs can use <raw>type</raw> as a fallback for <raw>switch</raw>. Use <raw>switch</raw> in new configs.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.threshold_temp"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.threshold_temp"></setting></td>
            <td class="description-cell">
                The temperature in °C at which the state changes. A reading at this value or above counts as hot. Choose the value for the part you need to cool.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.heatup_poll"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.heatup_poll"></setting></td>
            <td class="description-cell">
                Seconds between readings while the temperature is below the threshold. Start with the default of 15 seconds and shorten it if the output needs to respond sooner.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.cooldown_poll"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.cooldown_poll"></setting></td>
            <td class="description-cell">
                Seconds between readings while the temperature is at or above the threshold. The default is 60 seconds.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.trigger"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.trigger"></setting></td>
            <td class="description-cell">
                With <raw>level</raw> (the default), Smoothie requests on when hot and off when cold, on the first reading and when the state changes. <raw>rising</raw> requests on when the temperature crosses up through the threshold. <raw>falling</raw> requests off when it drops below. Use <raw>inverted</raw> to reverse the requested output.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.inverted"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.inverted"></setting></td>
            <td class="description-cell">
                Reverse the output chosen by the trigger. In level mode, that means off when hot and on when cold.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.arm_mcode"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.arm_mcode"></setting></td>
            <td class="description-cell">
                Leave this at <raw>0</raw> to keep the switch armed. If you set an M-code, for example <raw>1100</raw>, send <raw>M1100 S1</raw> to arm it or <raw>M1100 S0</raw> to disarm it. With an arming command configured, edge triggers disarm after acting once. V2 can start armed with <raw>start_armed = true</raw> for that instance.
            </td>
        </tr>
    </tbody>
</table>
{:/nomarkdown}
