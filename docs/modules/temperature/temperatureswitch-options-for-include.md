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
                Turn this instance on. This creates a new TemperatureSwitch module instance, which monitors the temperature of a TemperatureControl module and controls a Switch module from the configured threshold and trigger. You can configure several instances at the same time: each one needs its own name (for example hotend, bed, chamber). The module does nothing unless it is enabled and has a valid designator and switch.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.designator"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.designator"></setting></td>
            <td class="description-cell">
                Use the first letter of the <a href="/temperaturecontrol">temperature controller</a> designator, with the same case. If several controllers match, Smoothie uses the highest reading. Old V1 configs named <raw>temperatureswitch.hotend</raw> default to <raw>T</raw> if you leave it out (deprecated). Matching is case-sensitive: <raw>T</raw> and <raw>t</raw> are different designators. An empty designator makes the temperature switch invalid, and it will not work. The temperature is read at the intervals set by <raw>heatup_poll</raw> and <raw>cooldown_poll</raw>.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.switch"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.switch"></setting></td>
            <td class="description-cell">
                Use the name of an enabled <a href="/switch">output switch</a>, such as the one that powers your fan. Set the output pin and type in the Switch module: the switch must exist and be configured with <raw>output_pin</raw> and <raw>output_type</raw> before it can be controlled. It typically controls one of the small MOSFETs on the Smoothieboard. The switch is only changed while the temperature switch is armed (always armed if <raw>arm_mcode</raw> is 0, otherwise armed with an M-code).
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
                The temperature in °C at which the state changes. A reading at this value or above counts as hot. Choose the value for the part you need to cool. In <raw>level</raw> mode the switch turns on above this temperature and off below it. In <raw>rising</raw> mode it triggers when the temperature crosses up through the threshold, and in <raw>falling</raw> mode when it crosses down. For a typical hotend cooling fan, set it 10-20°C below the hotend operating temperature. The threshold is the same whether or not the switch is inverted, since inversion only reverses the final output.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.heatup_poll"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.heatup_poll"></setting></td>
            <td class="description-cell">
                Seconds between readings while the temperature is below the threshold. Start with the default of 15 seconds and shorten it if the output needs to respond sooner. Lower values (for example 5-10 seconds) respond quicker but use more processing time, and higher values (for example 20-30 seconds) use less but may delay the switch. The first check is made immediately, and once the temperature crosses the threshold polling changes to <raw>cooldown_poll</raw>. Polling happens on the second tick, so the actual timing can vary by about 1 second.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.cooldown_poll"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.cooldown_poll"></setting></td>
            <td class="description-cell">
                Seconds between readings while the temperature is at or above the threshold. The default is 60 seconds. A longer interval uses less processing while the temperature stays high, and is fine when the switch stays on for long periods. When the temperature falls below the threshold, polling goes back to <raw>heatup_poll</raw>. The timing can vary by about 1 second.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.trigger"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.trigger"></setting></td>
            <td class="description-cell">
                With <raw>level</raw> (the default), Smoothie requests on when hot and off when cold, on the first reading and when the state changes. <raw>rising</raw> requests on when the temperature crosses up through the threshold. <raw>falling</raw> requests off when it drops below. Use <raw>inverted</raw> to reverse the requested output. Changes of state only happen when the temperature crosses the threshold, not while it is stable. An invalid trigger value falls back to <raw>level</raw>. In level mode the switch follows the temperature state continuously, and stays active as long as it is armed. In the edge modes (<raw>rising</raw> and <raw>falling</raw>) the switch acts only on the transition, requires arming with the arming M-code (see <raw>arm_mcode</raw>) for each cycle, and automatically disarms after triggering. Inversion is applied after the trigger logic has decided the switch state.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.inverted"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.inverted"></setting></td>
            <td class="description-cell">
                Reverse the output chosen by the trigger. In level mode, that means off when hot and on when cold (normally it is on at or above the threshold, off below). It is applied last, after the trigger logic, so it works with all trigger modes. It is useful for a device that should turn on during cooling, for example an emergency cooling system that starts when the temperature drops too low. It is also useful for controlling a heating element that should turn off when the target temperature is reached. Normal mode (false): temperature at or above the threshold turns the switch on, below it turns the switch off. Inverted mode (true): temperature at or above the threshold turns the switch off, below it turns the switch on. The threshold comparison itself is unchanged; only the final switch output is inverted (in the firmware this happens in the <raw>set_switch()</raw> function). The inverted option reverses the on/off logic for a device that should activate during cooling rather than heating.
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="temperatureswitch.{name}.arm_mcode"></setting></td>
            <td><setting no-version v2="temperature switch.{name}.arm_mcode"></setting></td>
            <td class="description-cell">
                This is a custom M-code that must be sent to arm the temperature switch before it can trigger. It gives you manual control over when the temperature switch is active, prevents unwanted activation, and acts as a safety mechanism for critical temperature-dependent operations. Leave this at <raw>0</raw> to disable the arming requirement, so that the switch is always armed and operates automatically. If you set an M-code (the switch then starts disarmed), for example <raw>1100</raw>, send <raw>M1100 S1</raw> to arm it or <raw>M1100 S0</raw> to disarm it. With an arming command configured, edge triggers disarm after acting once. Disarmed switches do not control their switch. In level mode the switch keeps working while it is armed, and the edge modes disarm it after it triggers once. When set to 0 the module does not register for G-code events at all. V2 can start armed with <raw>start_armed = true</raw> for that instance.
            </td>
        </tr>
    </tbody>
</table>
{:/nomarkdown}
