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
            <td><setting no-version v1="on_boot_gcode_enable"></setting></td>
            <td><setting no-version v2="player.on_boot_gcode_enable"></setting></td>
            <td class="description-cell">Plays the startup file if it is present. See <a href="/on-boot-gcode">startup G-code</a> for how to test it.</td>
        </tr>
        <tr>
            <td><setting no-version v1="on_boot_gcode"></setting></td>
            <td><setting no-version v2="player.on_boot_gcode"></setting></td>
            <td class="description-cell">
                <p>Path to the startup file. The default is <code>/sd/on_boot.gcode</code>.</p>
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="after_suspend_gcode"></setting></td>
            <td><setting no-version v2="player.after_suspend_gcode"></setting></td>
            <td class="description-cell">
                <p>Runs after the motion queue has emptied and the job state has been saved. Use underscores in place of spaces. If you park the nozzle here, test where it moves before using it on a print.</p>
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="before_resume_gcode"></setting></td>
            <td><setting no-version v2="player.before_resume_gcode"></setting></td>
            <td class="description-cell">
                <p>Runs while resuming, before Smoothie returns to the saved position. Use underscores in place of spaces. Leave this empty if you only need Smoothie to restore the saved state.</p>
            </td>
        </tr>
        <tr>
            <td><setting no-version v1="leave_heaters_on_suspend"></setting></td>
            <td><setting no-version v2="player.leave_heaters_on_suspend"></setting></td>
            <td class="description-cell">
                <p>Controls heater behavior during suspend.</p>
                <ul>
                    <li>false (default): heaters turn OFF on suspend and back ON on resume.</li>
                    <li>true: heaters remain ON during suspend.</li>
                </ul>
            </td>
        </tr>
    </tbody>
</table>
{:/nomarkdown}
