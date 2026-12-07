---
layout: default
title: Error Messages Reference
permalink: /error-messages
---

<style>
.error-messages-table td:first-child {
    position: relative;
    padding-bottom: 2.5rem;
}
.error-messages-table .error-code {
    display: block;
    margin-bottom: 0.5rem;
}
.error-messages-table .github-link-wrapper {
    position: absolute;
    bottom: 0.5rem;
    right: 0.5rem;
    transform: scale(0.8);
    transform-origin: bottom right;
}
</style>

## Error Messages Reference

Search for part of the message you saw and check the table for your firmware version. Each entry points to the source that prints it. If you are still finding out why the machine stopped, start with [Troubleshooting](/troubleshooting).

### V1 Error Messages

<table class="error-messages-table">
<colgroup>
    <col style="width: 33%;">
    <col style="width: 67%;">
</colgroup>
<thead>
<tr>
    <th>Error Message</th>
    <th>Description</th>
</tr>
</thead>
<tbody>
<tr>
    <td>
        <div class="error-code"><code>ERROR: config file line %s has no value</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigSource.cpp#L28" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ConfigSource.cpp:28</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a configuration file line has a key but no value after the whitespace separator. For example, &quot;setting.name &quot; with nothing after it, or if the value position is a comment character &#039;#&#039;. This indicates incomplete configuration entries.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING Watchdog is disabled</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/main.cpp#L219" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:219</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning is displayed when the watchdog timer is disabled (<raw>watchdog_timeout</raw> config <raw>value is</raw> <raw>0.1</raw> or less). The watchdog is a safety feature that resets the system if it becomes unresponsive. Disabling it means the system won&#039;t automatically recover from hangs or crashes, which could be dangerous in <raw>CNC</raw> applications.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>pinmap not found for peripheral</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/capi/pinmap_common.c#L57" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>pinmap_common.c:57</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This fatal error occurs when looking up which peripheral corresponds to a given pin, but the pin is not found in the peripheral map table. This indicates an attempt to use a pin with a peripheral it doesn&#039;t support, or an invalid pin number. System halts after this error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unable to find included config file: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigSources/FileConfigSource.cpp#L112" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>FileConfigSource.cpp:112</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when an `include` directive in a configuration file references a file that cannot be found. The system attempts to locate the included file in multiple locations (current path, /sd, /local), and if none succeed, this error message is displayed with the filename that could not be found.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: no config file found\r\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigSources/FileConfigSource.cpp#L240" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>FileConfigSource.cpp:240</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>get_config_file</raw>() method is called but no valid configuration file has been found. This typically happens during initialization if the expected config file doesn&#039;t exist in any of the searched locations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>could not find config setting, please see http://smoothieware.org/configuring-smoothie\r\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigValue.cpp#L61" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ConfigValue.cpp:61</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a configuration value is marked as required (by calling the <raw>required</raw>() method) but was not found in the configuration file. The error directs users to the configuration documentation website for help.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config setting with value &#039;%s&#039; and checksums[%04X,%04X,%04X] is not a valid number, please see http://smoothieware.org/configuring-smoothie\r\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigValue.cpp#L76" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ConfigValue.cpp:76</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when trying to convert a configuration value to a float using <raw>as_number</raw>(), but the value cannot be parsed as a valid number. The error message includes the invalid value and the checksums identifying the config setting, directing users to the documentation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config setting with value &#039;%s&#039; and checksums[%04X,%04X,%04X] is not a valid int, please see http://smoothieware.org/configuring-smoothie\r\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigValue.cpp#L92" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ConfigValue.cpp:92</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when trying to convert a configuration value to an integer using <raw>as_int</raw>(), but the value cannot be parsed as a valid integer. The error message includes the invalid value and the checksums identifying the config setting, directing users to the documentation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Network not started due to errors in config</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L139" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:139</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is printed when network initialization fails due to invalid configuration. It appears after specific configuration errors (invalid <raw>MAC</raw> address, IP address, netmask, or gateway). Network functionality will not be available.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Network not started due to errors in config</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L186" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:186</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is printed when network initialization fails due to one or more invalid IP configuration parameters (IP address, netmask, or gateway). Network functionality will not be available when this error occurs.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: duplicate config line replaced</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigCache.cpp#L46" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ConfigCache.cpp:46</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when a configuration value with the same checksum (meaning the same configuration key) already exists in the config cache and is being replaced with a new value. This typically happens when the config file contains duplicate entries for the same setting. The old value is freed and replaced with the new one.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: calling value after config cache has been cleared</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Config.cpp#L111" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Config.cpp:111</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This critical error occurs when code attempts to read a configuration value after the config cache has been cleared. The config cache is loaded during initialization and cleared afterward to save memory. Any module trying to access config values after this point will trigger this error and receive a <raw>NULL</raw> pointer, which will likely cause a crash. This indicates a programming error where config access is happening too late in the initialization sequence.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No disk, or could not put SD card in to SPI idle state</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L212" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:212</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <raw>SD</raw> card initialization when the card fails to respond correctly to the <raw>CMD0</raw> (<raw>GO_IDLE_STATE</raw>) command. This could mean no <raw>SD</raw> card is inserted, the card is damaged, there&#039;s a connection problem, or the card doesn&#039;t support <raw>SPI</raw> mode. The firmware was unable to initialize the <raw>SD</raw> card into <raw>SPI</raw> idle state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not in idle state after sending CMD8 (not an SD card?)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L223" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:223</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>SD</raw> card&#039;s response to <raw>CMD8</raw> (<raw>SEND_IF_COND</raw>) is unexpected. <raw>CMD8</raw> is used to determine if the card is <raw>SD</raw> v2.x or v1.x. If the response doesn&#039;t match either expected value, it suggests the inserted card may not be a valid <raw>SD</raw> card or is malfunctioning.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>load config failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/testframework/unittests/tools/temperatureswitch/TEST_TemperatureSwitch.cpp#L168" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_TemperatureSwitch.cpp:168</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during unit testing when the TemperatureSwitch module fails to load its configuration. The test expects a valid TemperatureSwitch object after calling <raw>load_config</raw>(), and if it receives <raw>nullptr</raw>, the configuration loading has failed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>load config failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/testframework/unittests/tools/temperatureswitch/TEST_TemperatureSwitch.cpp#L216" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_TemperatureSwitch.cpp:216</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs in a different test case when the TemperatureSwitch module fails to load its configuration for the edge trigger test. Similar to the previous error, it indicates that the configuration loading returned <raw>nullptr</raw> instead of a valid object.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c, ERROR: Overtemperature shutdown</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/DRV8711/drv8711.cpp#L335" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>drv8711.cpp:335</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>DRV8711</raw> motor driver chip detects an overtemperature condition and has shut down to protect itself. The error is only reported once until the condition clears. This indicates the driver is too hot and cooling is needed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c - WARNING: Overtemperature Prewarning!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/TMC26X/TMC26X.cpp#L973" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:973</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when the <raw>TMC26X</raw> motor driver chip detects that it is approaching an overtemperature condition. The chip is still working but some parameters may be degraded. Action should be taken to improve cooling before a full shutdown occurs.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c - ERROR: Overtemperature Shutdown!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/TMC26X/TMC26X.cpp#L980" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:980</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>TMC26X</raw> motor driver chip is too hot and has shut down to prevent damage. The driver will not work until it cools down. This indicates a serious thermal management issue that must be addressed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Could not open directory %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L335" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:335</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;ls&#039; command attempts to list a directory that cannot be opened. This typically happens when the specified directory path doesn&#039;t exist, is invalid, or there are <raw>SD</raw> card access issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Could not open directory %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L382" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:382</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;cd&#039; command attempts to change to a directory that cannot be opened. This happens when the specified directory doesn&#039;t exist or is not accessible.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>File not found: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L430" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:430</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;cat&#039; command attempts to open a file that doesn&#039;t exist or cannot be accessed for reading. The filename parameter is displayed to help identify which file was not found.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>File not found: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L567" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:567</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;load&#039; command attempts to load a configuration override file that doesn&#039;t exist or cannot be opened. The specified filename is displayed in the error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%s is not a known temperature device</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L814" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:814</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to get temperature for a device name that is not recognized or not configured. The device name must match a configured temperature control module (e.g., &quot;hotend&quot;, &quot;bed&quot;).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%s is not a known temperature device</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L916" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:916</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to set temperature for a device name that is not recognized or not configured. The device name must match a configured temperature control module.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>File not found: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1025" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1025</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;md5sum&#039; command attempts to open a file that doesn&#039;t exist or cannot be accessed. The filename is displayed in the error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: axis is out of range</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1182" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1182</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the specified axis is beyond the number of motors configured on the robot. For example, specifying axis C when only 3 motors (X, Y, Z) are configured.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:axis out of range %c</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1328" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1328</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the jog command specifies an axis that is beyond the number of configured motors. For example, trying to jog axis A when only 3 axes (<raw>XYZ</raw>) are configured.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:no endstop module found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/rotarydeltacalibration/RotaryDeltaCalibration.cpp#L45" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaCalibration.cpp:45</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>M206</gcode> command processing when the endstop module cannot be found or accessed. The rotary delta calibration requires the endstop module to retrieve and set homing offsets. If the endstop module is not loaded or accessible via PublicData, this error is returned.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Nothing set as probe failed or not run</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/rotarydeltacalibration/RotaryDeltaCalibration.cpp#L82" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaCalibration.cpp:82</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <mcode>M306</mcode> L1 command processing when no valid probe position is available. This happens if <gcode>G30</gcode> probe command has not been run yet or if the last probe operation failed. The <mcode>M306</mcode> L1 command requires a successful probe to determine the angle offset.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:no endstop module found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/rotarydeltacalibration/RotaryDeltaCalibration.cpp#L93" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaCalibration.cpp:93</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <mcode>M306</mcode> command processing when the endstop module cannot be found or accessed. Similar to the <gcode>M206</gcode> error, the <mcode>M306</mcode> calibration command requires access to the endstop module to retrieve and update homing offsets for rotary delta calibration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ZProbe pin not configured.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L263" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:263</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>G29</gcode>-<gcode>G32</gcode> processing when the ZProbe pin has not been configured or connected. The probe pin must be properly defined in the configuration before any probing operations can be performed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ZProbe triggered before move, aborting command.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L271" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:271</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the Z probe is already triggered before starting a probing move. This indicates either the probe is already touching the bed, there&#039;s a wiring issue, or the probe logic is inverted. The command is aborted to prevent damage.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ZProbe not triggered</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L300" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:300</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a <gcode>G30</gcode> probe operation completes without the probe being triggered. This means the probe traveled the maximum allowed distance without detecting the bed surface. Check probe wiring, <raw>max_z</raw> settings, and initial height.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:ZProbe not connected.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L338" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:338</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>G38</gcode> probe command processing when the ZProbe pin is not configured. The probe must be connected and defined before <gcode>G38</gcode> probing can be used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:ZProbe triggered before move, aborting command.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L452" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:452</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs in <gcode>G38</gcode> probe operations when the probe is already triggered before the move begins. The command is aborted to prevent errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Probe fail</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L488" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:488</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This critical error occurs during <gcode>G38</gcode>.2 or <gcode>G38</gcode>.4 probe operations when the probe is not triggered. These subcodes are &quot;error&quot; versions that halt the system if probing fails. The system enters <raw>HALT</raw> state and requires reset or <mcode>M999</mcode>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unable to save grid with size different from configured</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L243" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:243</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to save a grid that was created with different dimensions than configured. The current grid size must match the configured grid size for saving.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: MINTEMP or MAXTEMP triggered on %s. Check your temperature sensors!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L124" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:124</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This critical error occurs when the temperature reading is outside the configured <raw>min_temp</raw> or <raw>max_temp</raw> range. This indicates a sensor failure, disconnected thermistor, shorted wiring, or actual dangerous temperature condition. The system halts to prevent damage.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Temperature took too long to be reached on %s, HALT asserted, TURN POWER OFF IMMEDIATELY - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L584" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:584</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This critical thermal runaway protection error occurs when the temperature takes too long to reach the target. This indicates a heater failure, insufficient power, or serious configuration error. System halts and power must be turned off immediately.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Temperature runaway on %s (delta temp %f), HALT asserted, TURN POWER OFF IMMEDIATELY - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L600" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:600</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This critical thermal runaway error occurs when the temperature drifts too far from the target after initially reaching it. This indicates a serious problem like heater stuck on, thermal sensor failure, or insufficient cooling. System halts immediately for safety.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error in config need 6 numbers for Steinhart-Hart</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/Thermistor.cpp#L147" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:147</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This configuration error occurs when setting up a thermistor with Steinhart-Hart coefficients from temperature/resistance pairs. The <raw>rt_curve</raw> configuration must contain exactly 6 numbers (T1,R1,T2,R2,T3,R3). Having a different number indicates a configuration syntax error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error in config need 3 Steinhart-Hart coefficients</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/Thermistor.cpp#L163" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:163</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This configuration error occurs when the thermistor coefficients setting doesn&#039;t contain exactly 3 values. Steinhart-Hart requires three coefficients (C1, C2, C3). This indicates a configuration syntax error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error in config need rt_curve, coefficients, beta or a valid predefined thermistor defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/Thermistor.cpp#L178" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:178</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This configuration error occurs when a thermistor is configured without any of the required parameters. At least one of <raw>rt_curve</raw>, coefficients, beta, or a predefined thermistor must be specified for the thermistor to work.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: The config is bad for this temperature sensor</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/Thermistor.cpp#L250" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:250</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when attempting to use a thermistor that has been flagged as having a bad configuration. The <raw>bad_config</raw> flag is set when various configuration errors are detected during initialization.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:grid size is different read %d - config %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L200" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:200</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when loading a grid file that was created with a different grid size than currently configured. The grid size in the file must match the configured grid size.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Probe failed to complete, check the initial probe height and/or initial_height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L330" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:330</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when delta grid probing fails to complete successfully. This usually indicates the <raw>initial_height</raw> setting is too high, the bed is too low, or there are probe connection issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Calibration failed to complete, check the initial probe height and/or initial_height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaCalibrationStrategy.cpp#L56" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaCalibrationStrategy.cpp:56</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when delta endstop calibration fails. The probe may not be triggering, the <raw>initial_height</raw> may be wrong, or there are mechanical issues with the delta.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Calibration failed to complete, check the initial probe height and/or initial_height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaCalibrationStrategy.cpp#L62" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaCalibrationStrategy.cpp:62</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when delta radius calibration fails, usually due to probe height issues or mechanical problems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Calibration failed to complete, check the initial probe height and/or initial_height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaCalibrationStrategy.cpp#L72" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaCalibrationStrategy.cpp:72</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when <gcode>G29</gcode> delta probe point probing fails, indicating probe or configuration issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>unable to set trim, is endstops enabled?</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaCalibrationStrategy.cpp#L402" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaCalibrationStrategy.cpp:402</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to set trim values but the endstops module is not accessible. The endstops module must be enabled for trim adjustment to work.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Probe failed to complete, probe not triggered or other error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ThreePointStrategy.cpp#L121" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:121</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>G29</gcode> three-point leveling test when probing fails. The probe may not have triggered at one or more points.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Probe failed to complete, probe not triggered or other error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ThreePointStrategy.cpp#L144" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:144</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>G32</gcode> three-point leveling when probing fails at one or more of the three probe points.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>unable to set trim, is endstops enabled?</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/scaracal/SCARAcal.cpp#L93" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SCARAcal.cpp:93</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <raw>SCARA</raw> calibration when attempting to set trim but the endstops module is not available.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: endstop %d is greater than number of defined motors. Endstops disabled</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L282" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:282</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This critical error occurs when an endstop is configured for an axis/motor that doesn&#039;t exist. For example, configuring a Z endstop when only X and Y motors are defined. All endstops are disabled when this occurs.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Homing cycle failed - check the max_travel settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L897" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:897</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a homing cycle fails, usually because the endstop was not triggered before reaching <raw>max_travel</raw> distance. This indicates mechanical issues, disconnected endstops, or incorrect <raw>max_travel</raw> settings.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Homing fail</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L899" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:899</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is the <raw>GRBL</raw>-mode version of the homing failure error. Same meaning as the previous error but formatted for <raw>GRBL</raw> compatibility.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Axis X must be homed before setting Homing offset</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L1001" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:1001</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to set X homing offset (<gcode>M206</gcode> X) before the X axis has been homed. Homing must be done first.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Axis Y must be homed before setting Homing offset</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L1009" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:1009</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to set Y homing offset before Y axis has been homed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Axis Z must be homed before setting Homing offset</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L1017" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:1017</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to set Z homing offset before Z axis has been homed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>I2C pin mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/i2c_api.c#L134" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>i2c_api.c:134</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when <raw>I2C</raw> <raw>SDA</raw> and <raw>SCL</raw> pins cannot be mapped to the same <raw>I2C</raw> peripheral, or invalid pins are specified.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SPI pinout mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/spi_api.c#L107" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>spi_api.c:107</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when <raw>SPI</raw> pins (<raw>MOSI</raw>, <raw>MISO</raw>, <raw>SCLK</raw>) cannot all be mapped to the same <raw>SPI</raw> peripheral.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SPI format error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/spi_api.c#L159" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>spi_api.c:159</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when an invalid <raw>SPI</raw> format configuration is specified (bits per frame or mode).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Couldn&#039;t setup requested SPI frequency</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/spi_api.c#L227" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>spi_api.c:227</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when the requested <raw>SPI</raw> frequency cannot be configured, typically when hz parameter is 0 or an achievable frequency cannot be generated.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Serial pinout mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/serial_api.c#L89" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>serial_api.c:89</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when <raw>UART</raw> TX and RX pins cannot be mapped to the same <raw>UART</raw> peripheral.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>serial_baud</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/serial_api.c#L179" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>serial_api.c:179</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when an unsupported baud rate is specified for serial communication. Only predefined baud rates are supported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid number of bits (%d) in serial format, should be 5..8</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/serial_api.c#L266" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>serial_api.c:266</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when serial data bits are configured outside the valid range of <raw>5-8</raw> bits.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid serial parity setting</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/serial_api.c#L279" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>serial_api.c:279</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when an invalid parity setting is specified (not None, Odd, Even, Forced1, or Forced0).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: Discarded ethernet frame that is too big: %08lX, %d - %d\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/Drivers/LPC17XX_Ethernet.cpp#L393" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LPC17XX_Ethernet.cpp:393</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when an incoming Ethernet frame is larger than the provided receive buffer. The frame information, actual length, and buffer size are printed. The frame is discarded to prevent buffer overflow. This could indicate a configuration mismatch or receipt of jumbo frames when not expected.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Abort during cycle\r\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/telnetd/telnetd.cpp#L215" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>telnetd.cpp:215</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error message is displayed when the user presses <raw>CTRL</raw>-X in <raw>GRBL</raw> mode to halt the system. It indicates that an emergency stop has been triggered during a motion cycle. The message follows <raw>GRBL</raw>-compatible alarm formatting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unknown ethernet packet type %04X\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L492" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:492</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the Ethernet driver receives a frame with an EtherType value that is not IP (<raw>0x0800</raw>) or <raw>ARP</raw> (<raw>0x0806</raw>). The unknown EtherType is printed in hexadecimal format, and the packet is discarded. This could indicate network traffic that Smoothie doesn&#039;t support or corrupted frames.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- Unknown command\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L101" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:101</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned to the <raw>SFTP</raw> client when an unrecognized command is sent. The <raw>SFTP</raw> daemon only supports <raw>USER</raw>, <raw>KILL</raw>, <raw>DONE</raw>, and <raw>STOR</raw> commands. Any other command triggers this error response.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Abort during cycle</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBSerial/USBSerial.cpp#L308" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>USBSerial.cpp:308</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the user sends a halt command (Ctrl+X, <raw>ASCII</raw> <raw>0x18</raw>) during <raw>GRBL</raw> mode operation. It indicates that the current machining cycle has been aborted. This is sent to the <raw>USB</raw> serial port to inform the host that an emergency stop has been triggered.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: LinearDelta illegal move. HALTED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/robot/arm_solutions/LinearDeltaSolution.cpp#L82" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LinearDeltaSolution.cpp:82</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the linear delta kinematics calculation results in NaN (Not a Number) for any actuator position. This happens when trying to move to a position that is mathematically impossible for the delta robot to reach - typically when the requested <raw>XYZ</raw> position is outside the physical range of the delta arms. The system halts to prevent damage.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>//ERROR: Delta calculation fail!  Unable to move to:</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/robot/arm_solutions/RotaryDeltaSolution.cpp#L177" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaSolution.cpp:177</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This debug error message is printed when the rotary delta kinematics calculation fails (returns status -1). This occurs when the requested cartesian position cannot be reached by the rotary delta mechanism, typically due to the position being outside the workspace or at a singularity point. The error provides detailed position information for debugging.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: RotaryDelta illegal move. reset or $X or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/robot/arm_solutions/RotaryDeltaSolution.cpp#L186" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaSolution.cpp:186</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a rotary delta move calculation fails and <raw>halt_on_error</raw> is enabled. The actuator positions are set to zero (safe home position) and the system halts. The user must reset the system or use $X (unlock) or <mcode>M999</mcode> (reset) commands to clear the halt state before continuing.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad SPI channel for external SDCard</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/panel/Panel.cpp#L683" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Panel.cpp:683</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when an invalid <raw>SPI</raw> channel number is specified in the configuration for the external <raw>SD</raw> card on the panel. The supported <raw>SPI</raw> channels are 0 or 1. If any other channel is specified, the external <raw>SD</raw> card feature is disabled and this error is reported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MotorDriverControl ERROR: axis not defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L79" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:79</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when configuring a motor driver control instance and neither the &#039;axis&#039; nor the deprecated &#039;designator&#039; configuration parameter has been specified. The axis/designator is required to identify which motor axis the driver controls.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MotorDriverControl ERROR: axis must be one of XYZABC</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L85" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:85</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the specified axis is not one of the valid axis identifiers (X, Y, Z, A, B, or C). The axis specification must be a single character from this set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MotorDriverControl %c ERROR: chip select not defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L91" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:91</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>SPI</raw> chip select pin for the motor driver is not defined or is set to &quot;nc&quot; (not connected). A valid chip select pin is required for <raw>SPI</raw> communication with the motor driver chip.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MotorDriverControl %c ERROR: chip type not defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L99" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:99</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the chip type for the motor driver is not specified in the configuration. The chip type (e.g., <raw>DRV8711</raw> or <raw>TMC2660</raw>) must be defined to properly initialize the driver.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MotorDriverControl %c ERROR: Unknown chip type: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L116" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:116</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the specified chip type is not recognized. Currently supported chip types are &quot;<raw>DRV8711</raw>&quot; and &quot;<raw>TMC2660</raw>&quot;. Any other chip type specified in the configuration will trigger this error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MotorDriverControl %c ERROR: Unknown SPI Channel: %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L131" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:131</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when an invalid <raw>SPI</raw> channel number is specified. Only <raw>SPI</raw> channels 0 and 1 are supported on the board. The <raw>SPI</raw> channel determines which pins are used for <raw>SPI</raw> communication.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Motor Driver alarm - reset or M999 required to continue</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L250" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:250</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a motor driver chip reports an alarm condition (such as overtemperature, overcurrent, or fault) and the <raw>halt_on_alarm</raw> configuration option is enabled. The system halts and requires a reset or <mcode>M999</mcode> command to clear the error state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No network detected</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L656" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:656</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;net&#039; command is used but no network interface has been detected or initialized. This typically means the network module is not enabled or has failed to initialize.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>unknown switch %s.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L996" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:996</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to get or set the state of a switch that is not recognized or configured. The switch name must match a configured switch device.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%s is not a known switch device</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1013" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1013</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to set the state of a switch device that is not recognized or configured. This is reported after attempting to set the switch value and having the operation fail.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Need axis distance iterations</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1058" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1058</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;test jog&#039; command is used without all required parameters. The command requires axis, distance, and iteration count parameters to execute the jog test.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Need axis steps steps/sec</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1166" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1166</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;test raw&#039; or &#039;test acc&#039; command is used without all required parameters. These commands require axis, number of steps, and steps per second parameters.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: axis must be x, y, z, a, b, c</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1177" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1177</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when an invalid axis is specified for the &#039;test raw&#039; or &#039;test acc&#039; command. Only the standard axis identifiers (X, Y, Z, A, B, C) are valid.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Need axis [iterations]</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1214" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1214</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;test pulse&#039; command is used without specifying an axis. An axis parameter is required, while iterations is optional.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:bad axis %c</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1322" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1322</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the jog command ($J) specifies an invalid axis. Only axes X, Y, Z, A, B, C are valid.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:no delta jog specified</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1348" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1348</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the jog command is parsed but no actual axis movements were specified. At least one axis must have a non-zero delta value.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: No valid spindle VFD type defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/SpindleMaker.cpp#L50" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SpindleMaker.cpp:50</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the spindle type is configured as &quot;modbus&quot; but the <raw>VFD</raw> (Variable Frequency Drive) type is not set to a recognized value. Currently, only &quot;huanyang&quot; is supported as a valid <raw>VFD</raw> type for modbus spindles. The configuration must specify a valid <raw>vfd_type</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: No valid spindle type defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/SpindleMaker.cpp#L54" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SpindleMaker.cpp:54</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the configured spindle type is not recognized. Valid spindle types are &quot;pwm&quot;, &quot;analog&quot;, and &quot;modbus&quot;. Any other value in the spindle.type configuration will trigger this error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Spindle PWM pin must be P2.0-2.5 or other PWM pin</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/PWMSpindleControl.cpp#L79" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>PWMSpindleControl.cpp:79</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the configured <raw>PWM</raw> spindle pin cannot be used for hardware <raw>PWM</raw> output. The pin must be one of P2.<raw>0-2</raw>.5 or another pin that supports hardware <raw>PWM</raw>. If an invalid pin is specified, the spindle module fails to initialize.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Spindle feedback pin has to be on P0 or P2.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/PWMSpindleControl.cpp#L101" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>PWMSpindleControl.cpp:101</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the spindle feedback pin (used to measure actual <raw>RPM</raw> via interrupts) is not on port 0 or port 2. Only pins on these ports support the interrupt functionality required for feedback monitoring. The spindle module fails to initialize if an invalid feedback pin is configured.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Spindle PWM pin must be P2.0-2.5 or other PWM pin</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/AnalogSpindleControl.cpp#L44" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>AnalogSpindleControl.cpp:44</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the configured <raw>PWM</raw> pin for analog spindle control cannot be used for hardware <raw>PWM</raw> output. The pin must be one of P2.<raw>0-2</raw>.5 or another pin that supports hardware <raw>PWM</raw>. This is the same error as in PWMSpindleControl but for the analog spindle variant.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Spindle PWM pin must be P2.0-2.5 or other PWM pin</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/PWMSpindleControl.cpp#L79" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>PWMSpindleControl.cpp:79</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the configured spindle <raw>PWM</raw> pin is not a valid hardware <raw>PWM</raw> pin. The <raw>PWM</raw> spindle control requires specific pins that support hardware <raw>PWM</raw> functionality (<raw>P2.0</raw>-<raw>P2.5</raw> or other designated <raw>PWM</raw> pins). If the configured pin cannot be used for hardware <raw>PWM</raw>, this error is displayed and the module deletes itself.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Spindle feedback pin has to be on P0 or P2.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/PWMSpindleControl.cpp#L101" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>PWMSpindleControl.cpp:101</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the configured spindle feedback pin is not on port 0 or port 2. The feedback pin must support external interrupts, which are only available on ports P0 and P2 on the LPC17xx microcontroller. If an invalid port is configured, the module displays this error and deletes itself.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: is_square has been removed, please use the new rectangular_grid strategy instead</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L322" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:322</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the deprecated <raw>is_square</raw> configuration option is used. Users should migrate to the <raw>rectangular_grid</raw> strategy instead of using <raw>is_square</raw> with <raw>delta_grid</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Laser cannot use P%d.%d (P2.0 - P2.5, P1.18, P1.20, P1.21, P1.23, P1.24, P1.26, P3.25, P3.26 only). Laser module disabled.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/laser/Laser.cpp#L70" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Laser.cpp:70</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the laser pin is configured to use a pin that doesn&#039;t support hardware <raw>PWM</raw>. The laser requires specific <raw>PWM</raw>-capable pins. The module disables itself if an invalid pin is configured.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Spindle PWM pin must be P2.0-2.5 or other PWM pin</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/AnalogSpindleControl.cpp#L44" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>AnalogSpindleControl.cpp:44</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs in analog spindle control when the configured <raw>PWM</raw> pin doesn&#039;t support hardware <raw>PWM</raw>. Same requirement as other spindle modules.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: No valid spindle VFD type defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/SpindleMaker.cpp#L50" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SpindleMaker.cpp:50</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to create a <raw>VFD</raw> spindle but no valid <raw>VFD</raw> type is specified in configuration. Valid types must be defined.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: No valid spindle type defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/SpindleMaker.cpp#L54" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SpindleMaker.cpp:54</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when no valid spindle type (pwm, analog, modbus, etc.) is defined in the configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>// Failed to get switch state.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperatureswitch/TemperatureSwitch.cpp#L231" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureSwitch.cpp:231</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the temperature switch cannot retrieve the state of its associated switch, usually because the switch is not configured or not accessible.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>// Failed changing switch state.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperatureswitch/TemperatureSwitch.cpp#L239" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureSwitch.cpp:239</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the temperature switch cannot change the state of its associated switch.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Alarm lock</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L172" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:172</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the system is in <raw>HALT</raw> state and the user tries to execute a Gcode command that is not in the allowed list of M-codes. In <raw>GRBL</raw> mode, it returns &quot;error:Alarm lock&quot;, otherwise it returns &quot;!!&quot;. Only specific M-codes like <mcode>M105</mcode> (get temp), <mcode>M114</mcode> (get pos), <mcode>M119</mcode> (get endstops), <mcode>M999</mcode> (clear halt) are allowed during <raw>HALT</raw> state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CCLKCFG: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L361" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:361</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>CPU</raw> clock divider value must be in the range <raw>0-255</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/core_cm0.h#L107" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:107</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Same as <raw>LPC1768</raw> but for the <raw>LPC11U24</raw> (<raw>Cortex</raw>-M0) device. The <raw>TASKING</raw> compiler is configured to generate <raw>FPU</raw> instructions for a device that doesn&#039;t have an <raw>FPU</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Please use ARM Compiler Toolchain V4.0.677 or later!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/core_cmInstr.h#L38" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cmInstr.h:38</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Same toolchain version check for <raw>LPC11U24</raw> device.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Please use ARM Compiler Toolchain V4.0.677 or later!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/core_cmFunc.h#L38" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cmFunc.h:38</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Another instance of the <raw>ARM</raw> Compiler version check in the function definitions header.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SYSPLLCLKSEL: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L177" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:177</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> System <raw>PLL</raw> clock source selection value must be in range <raw>0-3</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SYSAHBCLKDIV: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L189" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:189</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> System <raw>AHB</raw> clock divider must be in range <raw>0-255</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>USBPLLCLKSEL: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L193" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:193</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>USB</raw> <raw>PLL</raw> clock source selection must be in range <raw>0-3</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>USBCLKSEL: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L201" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:201</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>USB</raw> clock source selection must be in range <raw>0-3</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>USBCLKDIV: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L205" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:205</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>USB</raw> clock divider must be in range <raw>0-255</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MAINCLKSEL: WDT Oscillator selected but FREQSEL is undefined!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L277" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:277</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> When the watchdog oscillator is selected as main clock source, the frequency selection bits (<raw>FREQSEL</raw>) must be defined.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC pin mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/analogin_api.c#L76" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>analogin_api.c:76</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when attempting to initialize an <raw>ADC</raw> on a pin that doesn&#039;t support <raw>ADC</raw> functionality. This occurs when an invalid pin is passed to the analog input initialization.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>OpenDrain not supported on LPC2368</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/pinmap.c#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>pinmap.c:63</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when trying to configure a pin in OpenDrain mode on the <raw>LPC2368</raw>, which doesn&#039;t support this pin mode.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CAN pin mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/can_api.c#L162" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>can_api.c:162</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when <raw>CAN</raw> RD and TD pins cannot be mapped to the same <raw>CAN</raw> peripheral, or when invalid pins are specified for <raw>CAN</raw> communication.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>DAC pin mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/analogout_api.c#L32" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>analogout_api.c:32</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when attempting to initialize a <raw>DAC</raw> on a pin that doesn&#039;t support <raw>DAC</raw> functionality.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid stop bits specified</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/serial_api.c#L285" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>serial_api.c:285</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when stop bits are not 1 or 2.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PwmOut pin mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/pwmout_api.c#L114" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>pwmout_api.c:114</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when attempting to initialize <raw>PWM</raw> on a pin that doesn&#039;t support <raw>PWM</raw> functionality.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>pins on this port cannot generate interrupts\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/gpio_irq_api.c#L124" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>gpio_irq_api.c:124</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when trying to set up <raw>GPIO</raw> interrupts on a pin/port that doesn&#039;t support external interrupts.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/ethernet_api.c#L466" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ethernet_api.c:466</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>PHY</raw> (Physical Layer) reset fails. This happens in two conditions: (1) when the <raw>PHY</raw> read operation returns a negative value indicating a read error, or (2) when the timeout counter expires waiting for the <raw>PHY</raw> reset to complete. The function returns -1 to indicate failure.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid frame, ignore it and free buffer.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/ethernet_api.c#L688" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ethernet_api.c:688</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error condition occurs when an ethernet frame is received with errors or exceeds the <raw>MTU</raw> size. The <raw>RINFO_ERR_MASK</raw> checks for multiple error flags including <raw>CRC</raw> errors, symbol errors, length errors, alignment errors, and receive overrun. When detected, the frame is discarded and the buffer is freed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid flags</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/cpp/LocalFileSystem.cpp#L89-90" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LocalFileSystem.cpp:89-90</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when file open flags don&#039;t match any valid combination. When <raw>OPEN_INVALID</raw> is returned, the file open operation fails and returns <raw>NULL</raw>. This typically happens when unsupported flag combinations are passed to the file open function.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Copy RAM to Flash command: cannot write to Sector 0.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/IAR/startup_LPC17xx.s#L359" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>startup_LPC17xx.s:359</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a documentation comment describing Code Read Protection (<raw>CRP</raw>) level 1 limitations on the LPC17xx. When <raw>CRP1</raw> is enabled, the Copy <raw>RAM</raw> to Flash command is restricted and cannot write to Sector 0 of the flash memory. This is a security feature to prevent unauthorized firmware modification.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PLL_INVALID_FREQ</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/power_api.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>power_api.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Error code returned when the specified <raw>PLL</raw> frequency is out of the acceptable range. This applies to both input and output frequencies for the main <raw>PLL</raw> setup.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PLL_INVALID_MODE</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/power_api.h#L61" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>power_api.h:61</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Error code returned when an invalid <raw>PLL</raw> mode is specified. Valid modes are <raw>CPU_FREQ_EQU</raw> (0), <raw>CPU_FREQ_LTE</raw> (1), <raw>CPU_FREQ_GTE</raw> (2), and <raw>CPU_FREQ_APPROX</raw> (3).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PLL_FREQ_NOT_FOUND</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/power_api.h#L62" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>power_api.h:62</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Error code returned when the specified frequency cannot be achieved under the specified conditions (mode).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PLL_NOT_LOCKED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/power_api.h#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>power_api.h:63</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Error code returned when the <raw>PLL</raw> fails to lock. When this occurs, no changes are made to the <raw>PLL</raw> setup to maintain system stability.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PARAM_INVALID_FREQ</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/power_api.h#L72" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>power_api.h:72</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Error code for power parameter setup when the specified frequency is out of range. Valid range is greater than 0 and up to <raw>50</raw> MHz.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PARAM_INVALID_MODE</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/power_api.h#L73" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>power_api.h:73</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Error code when an invalid power parameter mode is specified. Valid modes are <raw>PARAM_DEFAULT</raw> (0), <raw>PARAM_CPU_PERFORMANCE</raw> (1), <raw>PARAM_EFFICIENCY</raw> (2), and <raw>PARAM_LOW_CURRENT</raw> (3).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: config file line %s is invalid, no key value pair found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigSource.cpp#L22" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ConfigSource.cpp:22</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when parsing a configuration file line that doesn&#039;t contain a proper key-value pair separated by whitespace. The parser expects format like &quot;key value&quot; but found a line with only a key and no whitespace separator. This happens when a config line is malformed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SDCard failed to initialize</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/main.cpp#L107" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:107</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error message is displayed when the <raw>SD</raw> card initialization fails. The <raw>disk_initialize</raw>() function returns non-zero on failure. This can happen if the <raw>SD</raw> card is not inserted, is damaged, has connection issues, or is improperly formatted. This is a critical error as Smoothieware relies on the <raw>SD</raw> card for configuration files and G-code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MSD is disabled</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/main.cpp#L123" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:123</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is an informational message (though labeled as error in context) indicating that <raw>USB</raw> Mass Storage Device (<raw>MSD</raw>) functionality has been disabled either via the <raw>DISABLEMSD</raw> compile flag or through the <raw>msd_disable</raw> configuration option. This means the <raw>SD</raw> card won&#039;t be accessible as a <raw>USB</raw> drive when connected to a computer.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>could not pinout</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/capi/pinmap_common.c#L30" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>pinmap_common.c:30</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This fatal error occurs when attempting to configure a pin that is not found in the pinmap table for the requested peripheral function. This means the code is trying to use a pin for a function it doesn&#039;t support. The <raw>error</raw>() macro will print the message via <raw>USB</raw> serial and halt execution with &quot;blue lights of death&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>pinmap mis-match</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/capi/pinmap_common.c#L42" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>pinmap_common.c:42</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This fatal error occurs when trying to merge two peripheral pin mappings that are incompatible (neither is NC and they&#039;re not equal). This typically happens during peripheral initialization when two conflicting pin assignments are detected. The system will halt after printing this error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>pins on this port cannot generate interrupts\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/gpio_irq_api.c#L124" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>gpio_irq_api.c:124</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This fatal error occurs on <raw>LPC1768</raw>/<raw>LPC2368</raw> when trying to configure a <raw>GPIO</raw> interrupt on a port other than <raw>GPIO0</raw> or <raw>GPIO2</raw>. The LPC17xx hardware only supports interrupts on these two ports. Attempting to use pins on <raw>GPIO1</raw>, <raw>GPIO3</raw>, or <raw>GPIO4</raw> for interrupt purposes will trigger this error and halt the system.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PwmOut pin mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/pwmout_api.c#L114" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>pwmout_api.c:114</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This fatal error occurs when trying to initialize <raw>PWM</raw> output on a pin that doesn&#039;t support <raw>PWM</raw> functionality. The <raw>pinmap_peripheral</raw>() lookup returns NC (Not Connected) when the pin isn&#039;t in the PinMap_PWM table, indicating the pin cannot be used for <raw>PWM</raw>. This will halt the system after printing the error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Truncated long line %d in: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigSources/FileConfigSource.cpp#L39" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>FileConfigSource.cpp:39</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when reading a configuration file and a line exceeds the buffer size of 132 characters (131 + <raw>null</raw> terminator). If the line is not a comment (doesn&#039;t contain &#039;#&#039;), this warning is printed with the line number and filename. The excess characters are discarded until the next newline or end of file.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>write PHY %lu %04X failed!\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/Drivers/LPC17XX_Ethernet.cpp#L42" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LPC17XX_Ethernet.cpp:42</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to write to an Ethernet <raw>PHY</raw> register times out. The operation waits for <raw>EMAC_MII_WR_TOUT</raw> iterations for the <raw>PHY</raw> to become not busy, and if this timeout is exceeded, the write operation fails. This indicates a hardware communication problem with the Ethernet <raw>PHY</raw> chip.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>read PHY %lu failed!\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/Drivers/LPC17XX_Ethernet.cpp#L71" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LPC17XX_Ethernet.cpp:71</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to read from an Ethernet <raw>PHY</raw> register times out. Similar to the write operation, it waits for <raw>EMAC_MII_RD_TOUT</raw> iterations for the <raw>PHY</raw> to become not busy. If the timeout is exceeded, the read operation fails, indicating a hardware communication problem with the Ethernet <raw>PHY</raw> chip.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PHY reports id %04lX %04lX - not an SMSC 8720A\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/Drivers/LPC17XX_Ethernet.cpp#L147" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LPC17XX_Ethernet.cpp:147</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the Ethernet <raw>PHY</raw> chip identification does not match the expected <raw>SMSC</raw> 8720A chip ID. The firmware reads the <raw>PHY</raw> ID registers and compares them to the expected value. If they don&#039;t match, it means either the wrong <raw>PHY</raw> chip is installed, there&#039;s a hardware problem, or the <raw>PHY</raw> is not responding correctly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ETH: PHY TIMEOUT\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/Drivers/LPC17XX_Ethernet.cpp#L335" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LPC17XX_Ethernet.cpp:335</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during Ethernet <raw>MAC</raw> initialization when waiting for the <raw>PHY</raw> chip hardware reset to complete. The code waits for <raw>EMAC_PHY_RESP_TOUT</raw> iterations for the reset and power-down flags to clear. If the timeout expires, it indicates the <raw>PHY</raw> chip is not responding to the reset command, suggesting a hardware failure or communication problem.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>HALTED, M999 or $X to exit HALT state\r\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/telnetd/telnetd.cpp#L217" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>telnetd.cpp:217</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This message is displayed when the user presses <raw>CTRL</raw>-X in non-<raw>GRBL</raw> mode to halt the system. It informs the user that the system is halted and provides instructions to exit the halted state using either <mcode>M999</mcode> or $X commands.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid MAC address: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L138" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:138</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>MAC</raw> address specified in the configuration file (network.<raw>mac_override</raw>) is not in the correct format. The <raw>MAC</raw> address must be exactly 17 characters in the format XX:XX:XX:XX:XX:XX with hexadecimal values. Network initialization is aborted if this error occurs.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid hostname: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L165" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:165</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the hostname specified in the configuration for <raw>DHCP</raw> is invalid. A valid hostname must be 63 characters or less, start with a letter, contain only letters/numbers/hyphens, and not end with a hyphen. The network will still attempt to start but without the hostname.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid IP address: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L172" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:172</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the IP address specified in the configuration (network.<raw>ip_address</raw>) cannot be parsed. A valid IP address must be in dotted-decimal format (e.g., <raw>192.168</raw>.<raw>1.100</raw>). If this error occurs along with other IP configuration errors, network initialization is aborted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid IP Mask: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L177" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:177</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the IP netmask specified in the configuration (network.<raw>ip_mask</raw>) cannot be parsed. A valid netmask must be in dotted-decimal format (e.g., <raw>255.255</raw>.<raw>255.0</raw>). If this error occurs along with other IP configuration errors, network initialization is aborted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid IP gateway: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L182" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:182</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the IP gateway address specified in the configuration (network.<raw>ip_gateway</raw>) cannot be parsed. A valid gateway must be in dotted-decimal format (e.g., <raw>192.168</raw>.<raw>1.1</raw>). If this error occurs along with other IP configuration errors, network initialization is aborted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>unknown app for port: %d\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L433" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:433</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a <raw>TCP</raw> connection is received on a port that doesn&#039;t have a registered handler. The firmware supports specific ports (80 for <raw>HTTP</raw>, 23 for Telnet, 564 for Plan9, 115 for <raw>SFTP</raw>), and any other port triggers this error message indicating an unexpected connection attempt.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- incomplete KILL command\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L58" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:58</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned to the <raw>SFTP</raw> client when a <raw>KILL</raw> (delete file) command is sent without specifying a filename. The command requires at least 6 characters (<raw>KILL</raw> + space + filename), and anything shorter is rejected as incomplete.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- delete failed\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:63</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned to the <raw>SFTP</raw> client when the file deletion operation fails. This can occur if the file doesn&#039;t exist, is in use, is read-only, or there are permission issues. The underlying filesystem&#039;s <raw>remove</raw>() function returned a non-zero error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- incomplete STOR command\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L72" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:72</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned to the <raw>SFTP</raw> client when a <raw>STOR</raw> (store file) command is sent without complete parameters. The command requires at least 11 characters (<raw>STOR</raw> + space + mode + space + filename), and anything shorter is rejected as incomplete.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- failed\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L85" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:85</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned to the <raw>SFTP</raw> client when opening a file for writing fails. This can occur if the filesystem is read-only, there&#039;s insufficient space, the path is invalid, or there are permission issues. This message appears for both <raw>OLD</raw> (overwrite) and <raw>APP</raw> (append) modes.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- Only OLD|APP supported\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L96" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:96</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned to the <raw>SFTP</raw> client when a <raw>STOR</raw> command specifies a mode other than <raw>OLD</raw> (overwrite) or <raw>APP</raw> (append). The <raw>SFTP</raw> protocol supports other modes like <raw>NEW</raw>, but Smoothie&#039;s implementation only supports these two modes.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- Expected size\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L108" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:108</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>SFTP</raw> client sends something other than a <raw>SIZE</raw> command after a <raw>STOR</raw> command. The protocol requires the file size to be specified before the file data is sent. If this expected <raw>SIZE</raw> command is missing or malformed, the file operation is aborted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- bad filesize\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L119" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:119</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>SIZE</raw> command specifies a filesize of <raw>0</raw> or less, or the size cannot be parsed as a valid integer. The file operation is aborted and the connection returns to the normal command state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- Error saving file\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L146" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:146</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when writing data to the file fails during an <raw>SFTP</raw> upload. The <raw>fwrite</raw>() function returns fewer bytes than requested, indicating a write error such as disk full, filesystem error, or I/O failure. The file is closed and the upload is aborted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>fid unknown or out of range</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L29" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:29</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs in the Plan9 network filesystem protocol when a file identifier (fid) being referenced is not known to the system or exceeds the valid range. The fid is used to track open files and directories in the 9P protocol. This error is triggered when operations attempt to use an fid that was never created or has already been closed, or when the fid number exceeds the maximum allowed value.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>fid already in use</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L30" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:30</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to create or assign a file identifier (fid) that is already in use by another file or directory reference in the Plan9 filesystem protocol. Each fid must be unique within a session, and this error prevents duplicate assignments that would cause conflicts.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad message</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L31" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:31</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error indicates that a malformed or invalid 9P protocol message was received. This can occur when message size is incorrect, required fields are missing, or the message structure doesn&#039;t conform to the 9P protocol specification. The <raw>CHECK</raw> macro throughout the code uses this error for various message validation failures.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>File exists</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L32" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:32</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to create a file or directory that already exists in the filesystem. This is typically returned from the Tcreate operation when <raw>mkdir</raw>() fails because the target directory name is already taken, or when a file creation is attempted at a path that already exists.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad address</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L33" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:33</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error indicates a bad memory address or invalid pointer reference in the 9P protocol implementation. It&#039;s used when stat buffer operations fail or when pointer arithmetic exceeds expected bounds during message processing.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Function not implemented</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L34" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:34</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned when an unsupported or unimplemented 9P protocol operation is requested. It&#039;s also used when operations with unsupported permission bits are attempted (such as certain <raw>DMDIR</raw> flags that aren&#039;t supported by the implementation).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Directory not empty</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L35" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:35</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to remove a directory that still contains files or subdirectories. The <raw>remove</raw>() operation in the Tremove handler will fail with this error if the directory is not empty.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Too many open files</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L36" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:36</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned when the system has reached its maximum limit for open files or file identifiers. The Plan9 implementation has limits defined as <raw>MAXFIDS</raw> (32 fids) and <raw>MAXENTRIES</raw> (32 entries), and this error prevents exceeding these limits to avoid resource exhaustion.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No such file or directory</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L27" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:27</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to access a file or directory that doesn&#039;t exist in the filesystem. This is commonly returned during walk operations when a path component cannot be found, or when operations reference non-existent files.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Input/output error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L28" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:28</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a general I/O error used when file operations fail. It&#039;s returned when file open, read, write, or seek operations fail, or when directory operations encounter errors. This is used extensively throughout the Plan9 code for filesystem operation failures.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC Warning: ADC CCLK clock divider must be 1, 2, 4 or 8. %u supplied.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L43" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:43</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning is displayed when the <raw>ADC</raw> is initialized with an invalid clock divider value. The LPC17xx <raw>ADC</raw> only supports clock dividers of 1, 2, 4, or 8. If any other value is provided, the system warns the user and defaults to using a divider of 1. This ensures the <raw>ADC</raw> continues to function even with incorrect configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Defaulting to 1.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L45" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:45</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a continuation of the previous warning, informing the user that after detecting an invalid <raw>ADC</raw> clock divider, the system is defaulting to a divider value of 1. This allows the <raw>ADC</raw> to continue operating with safe default settings.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC Warning: Clock division is %u which is above 255 limit. Re-Setting at limit.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L53" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:53</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when the calculated <raw>ADC</raw> clock division value exceeds the maximum allowed value of 255 (<raw>0xFF</raw>). The LPC17xx <raw>ADC</raw> has an 8-bit clock divider field, so values above 255 cannot be used. The system clamps the value to 255 to prevent overflow and ensures the <raw>ADC</raw> operates at a valid (though potentially slower than requested) rate.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC Warning: Clock division is 0. Re-Setting to 1.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L57" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:57</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning is displayed when the calculated <raw>ADC</raw> clock divider is 0, which would be invalid (division by zero in the hardware). This can occur if the requested sample rate is extremely high relative to the peripheral clock. The system corrects this by setting the divider to the minimum valid value of 1.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC Warning: Actual ADC sample rate of %u which is above %u limit</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:63</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning is issued when the actual <raw>ADC</raw> sample rate exceeds the maximum recommended rate (<raw>MAX_ADC_CLOCK</raw> which is 13MHz, resulting in about 203kHz sample rate). Operating above this rate may result in inaccurate <raw>ADC</raw> readings. The warning includes both the actual rate and the maximum allowed rate.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC Warning: Maximum recommended sample rate is %u</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L66" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:66</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a follow-up to the previous warning, informing the user of the maximum recommended sample rate based on the current clock configuration. This helps users adjust their configuration to stay within safe operating parameters for accurate <raw>ADC</raw> readings.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC channel %u is outside range available to MBED pins.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L156" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:156</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is printed to stderr when attempting to convert an <raw>ADC</raw> channel number to a pin name, but the channel number is outside the valid range of <raw>0-5</raw>. The <raw>LPC1768</raw> only has 6 <raw>ADC</raw> channels available on the mbed pinout (p15-p20). Despite the error, the function still returns a value using a bitmask to prevent array out-of-bounds access.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC channel %u is outside range available to MBED pins.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L165" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:165</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Similar to the previous error, this is displayed when converting <raw>ADC</raw> channel numbers to pin numbers and the channel is outside the valid range of <raw>0-5</raw>. This validation prevents access to non-existent <raw>ADC</raw> channels.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC Warning. startmode is %u. Must be 0 for burst mode.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L298" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:298</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning is issued when attempting to enable burst mode while the <raw>ADC</raw> startmode is not set to 0. In burst mode, the <raw>ADC</raw> continuously samples all enabled channels. However, burst mode is incompatible with other start modes (edge-triggered, etc.). The warning alerts the user to this configuration conflict, though burst mode is still enabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad message received %lu</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L473" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:473</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This debug message (only shown when <raw>DEBUG_PRINTF</raw> is enabled) indicates that a 9P protocol message was received with a size larger than the maximum negotiated message size (msize). This is a protocol violation and causes the connection to be closed. This prevents buffer overflows and ensures protocol compliance.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>HALTED, M999 or $X to exit HALT state</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBSerial/USBSerial.cpp#L310" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>USBSerial.cpp:310</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This message is displayed when the system is halted (via Ctrl+X) in non-<raw>GRBL</raw> mode. It informs the user how to exit the halt state by either sending <mcode>M999</mcode> G-code command or the $X command. The receive buffer is flushed to clear any pending commands.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Attemt to read beyond end of disk! Read LBA %lu &gt; Disk LBAs %lu</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/USBMSD.cpp#L645" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>USBMSD.cpp:645</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>USB</raw> Mass Storage Device receives a read request for a Logical Block Address (<raw>LBA</raw>) that exceeds the total block count of the disk. This typically happens if the host system has incorrect information about the disk size, or if there&#039;s a communication error. Note: &quot;Attemt&quot; is a typo for &quot;Attempt&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Timeout waiting for v1.x card</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L236" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:236</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to initialize an <raw>SD</raw> v1.x card. The <raw>ACMD41</raw> (<raw>SD_SEND_OP_COND</raw>) command is sent repeatedly to initialize the card, but the card never reports as initialized within the timeout period (5000 iterations). This indicates a faulty or incompatible <raw>SD</raw> v1.x card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Timeout waiting for v2.x card</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L254" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:254</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Similar to the v1.x timeout, this error occurs when an <raw>SD</raw> v2.x card fails to initialize within the timeout period. The <raw>ACMD41</raw> command with high capacity flag is sent repeatedly, but the card never completes initialization. This suggests a faulty or incompatible <raw>SD</raw> v2.x/<raw>SDHC</raw> card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Set 512-byte block timed out</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L275" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:275</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs after successful card initialization when attempting to set the block size to 512 bytes using <raw>CMD16</raw>. Standard capacity cards require this step, while high capacity cards have a fixed 512-byte block size. A timeout here suggests communication issues with the <raw>SD</raw> card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Didn&#039;t get a response from the disk</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L529" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:529</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when reading the Card Specific Data (<raw>CSD</raw>) register using <raw>CMD9</raw>. The <raw>CSD</raw> contains information about the card&#039;s capacity and access parameters. Failure to get a response indicates communication failure or a damaged card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Couldn&#039;t read csd response from disk</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L535" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:535</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs after successfully sending <raw>CMD9</raw> but failing to read the 16-byte <raw>CSD</raw> data block that should follow. This indicates a communication error during the data transfer phase.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SDHC card with regular SD descriptor!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L550" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:550</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error indicates an inconsistency where a card was detected as <raw>SDHC</raw> (high capacity) but has a <raw>CSD</raw> structure version 0, which is only valid for standard capacity cards. This suggests a malformed or corrupted card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SD V1 or V2 card with SDHC descriptor!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L570" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:570</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error indicates the opposite inconsistency - a card was detected as standard capacity (V1 or V2) but has a <raw>CSD</raw> structure version 1, which is only valid for <raw>SDHC</raw> cards. This also suggests a malformed or corrupted card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>This disk tastes funny! (%d) I only know about type 0 or 1 CSD structures</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L578" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:578</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This humorous error message occurs when the <raw>CSD</raw> structure version is neither 0 nor 1, which are the only two valid values according to the <raw>SD</raw> specification. The %d placeholder shows the invalid structure version number. This indicates a corrupted or non-compliant <raw>SD</raw> card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Couldn&#039;t create %s in FATFileSystem::FATFileSystem</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ChaNFS/FATFileSystem.cpp#L55" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>FATFileSystem.cpp:55</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when trying to create a new <raw>FAT</raw> filesystem instance but all available drive slots (_DRIVES) are already in use. The system supports a limited number of mounted filesystems simultaneously, and this error means that limit has been exceeded.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unexpected error occured</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/testframework/easyunit/testcase.cpp#L166" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>testcase.cpp:166</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when an unexpected exception is thrown during test execution that is not a standard exception. This is a catch-all handler that captures any exception type not previously caught. The test framework marks the test as having an error and continues execution.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: ESTOP is still latched, unlatch ESTOP to clear HALT</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/killbutton/KillButton.cpp#L59" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>KillButton.cpp:59</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when the emergency stop (<raw>ESTOP</raw>) button is still being held down after the system has been halted. The system detects that the halt state was cleared (perhaps manually) but the physical <raw>ESTOP</raw> button is still latched/pressed, so it warns the user to unlatch the <raw>ESTOP</raw> before attempting to continue.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Kill button pressed - reset, $X or M999 to clear HALT</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/killbutton/KillButton.cpp#L62" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>KillButton.cpp:62</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This alarm is triggered when the kill/emergency stop button is pressed. The system immediately halts all motion and requires the user to reset the system or use the $X (unlock) or <mcode>M999</mcode> (reset) commands to clear the halt state and resume operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>first one seems to fail, but works next time</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/panel/Panel.cpp#L696" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Panel.cpp:696</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a comment indicating a known issue where the first <raw>disk_initialize</raw>() call to the external <raw>SD</raw> card may fail, but subsequent calls work correctly. This is likely due to timing issues or the <raw>SD</raw> card needing multiple initialization attempts. The code calls it once knowing it might fail, expecting the next access to succeed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c, ERROR: Channel A over current shutdown</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/DRV8711/drv8711.cpp#L344" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>drv8711.cpp:344</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>DRV8711</raw> motor driver chip detects an overcurrent condition on Channel A and has shut down that channel. This can be caused by a short circuit, wiring issue, or excessive current draw from the motor.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c, ERROR: Channel B over current shutdown</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/DRV8711/drv8711.cpp#L353" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>drv8711.cpp:353</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>DRV8711</raw> motor driver chip detects an overcurrent condition on Channel B and has shut down that channel. This can be caused by a short circuit, wiring issue, or excessive current draw from the motor.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c, ERROR: Channel A predriver fault</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/DRV8711/drv8711.cpp#L361" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>drv8711.cpp:361</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>DRV8711</raw> motor driver chip detects a fault in the Channel A predriver circuitry. This typically indicates a hardware fault in the driver chip or associated circuitry.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c, ERROR: Channel B predriver fault</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/DRV8711/drv8711.cpp#L370" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>drv8711.cpp:370</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>DRV8711</raw> motor driver chip detects a fault in the Channel B predriver circuitry. This typically indicates a hardware fault in the driver chip or associated circuitry.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c - ERROR: SHORT to ground on channel A!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/TMC26X/TMC26X.cpp#L988" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:988</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>TMC26X</raw> motor driver detects that channel A is shorted to ground. This indicates a wiring problem or motor fault that must be corrected before operation can resume.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c - ERROR: SHORT to ground on channel B!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/TMC26X/TMC26X.cpp#L996" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:996</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>TMC26X</raw> motor driver detects that channel B is shorted to ground. This indicates a wiring problem or motor fault that must be corrected before operation can resume.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c - ERROR: Channel A seems to be unconnected!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/TMC26X/TMC26X.cpp#L1005" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1005</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>TMC26X</raw> motor driver detects that channel A appears to be open/unconnected (no load detected). This can indicate a disconnected motor wire or a motor that is not drawing current. Note: The comment indicates these can be <raw>false</raw> positives during movement.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c - ERROR: Channel B seems to be unconnected!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/TMC26X/TMC26X.cpp#L1013" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1013</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>TMC26X</raw> motor driver detects that channel B appears to be open/unconnected (no load detected). This can indicate a disconnected motor wire or a motor that is not drawing current. Note: The comment indicates these can be <raw>false</raw> positives during movement.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: Using E is deprecated, use A and B for channels 3 and 4</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/currentcontrol/CurrentControl.cpp#L87" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CurrentControl.cpp:87</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when the <gcode>M907</gcode> command is used with the old &#039;E&#039; parameter format for setting motor currents. The old format mapped E to channel 3 (now A) and A to channel 4 (now B). Users should update their configuration to use the new format.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Could not delete %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L352" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:352</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;rm&#039; command fails to delete a file. This can happen if the file doesn&#039;t exist, is write-protected, is currently in use, or there are <raw>SD</raw> card access issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Could not rename %s to %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L361" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:361</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;mv&#039; command fails to rename/move a file. This can happen if the source file doesn&#039;t exist, the destination already exists, paths are invalid, or there are <raw>SD</raw> card access issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>could not create directory %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L370" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:370</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;mkdir&#039; command fails to create a directory. This can happen if the directory already exists, the parent path is invalid, there&#039;s no write permission, or <raw>SD</raw> card issues prevent directory creation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>upload not allowed while printing or busy</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L471" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:471</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;upload&#039; command is attempted while the machine is printing or busy executing other operations. File uploads block all operations and must only be done when the system is idle.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed to open file: %s.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L481" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:481</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;upload&#039; command cannot open the destination file for writing. This can happen due to invalid filename, write protection, <raw>SD</raw> card full, or <raw>SD</raw> card access issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error reading input, aborting</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L496" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:496</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during file upload when there is an error reading input from the stream. A return value of -1 indicates a read error, possibly due to communication timeout or connection loss.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error writing to file. ignoring all characters until EOF</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L511" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:511</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during file upload when writing to the destination file fails. This typically indicates the <raw>SD</raw> card is full, has been removed, or has encountered a write error. The upload continues reading input but discards data until <raw>EOF</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>NOTICE: This MCU is deprecated, and cannot guarantee proper function</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L675" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:675</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This notice occurs when the firmware detects it is running on an <raw>LPC1768</raw> <raw>MCU</raw> (rather than <raw>LPC1769</raw>). The <raw>LPC1768</raw> is deprecated and may not function properly with current firmware versions. Users should upgrade to <raw>LPC1769</raw>-based boards.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:usage: get [fk|ik] [-m] x[,y,z]</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L828" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:828</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;get fk&#039; or &#039;get ik&#039; command is used with incorrect or missing parameters. The command requires at least an x coordinate value and optionally y and z coordinates for forward/inverse kinematics calculations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:unknown option %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L901" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:901</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;get&#039; command is used with an unrecognized option. Valid options include temp, fk, ik, pos, wcs, state, and status. Any other option will trigger this error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: tests are not allowed while printing or busy</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1044" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1044</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when any test command is attempted while the machine is printing or busy executing other operations. Tests require the system to be idle to safely execute movement commands.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Need radius iterations</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1083" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1083</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;test circle&#039; command is used without required parameters. The command needs radius and iteration count to draw test circles.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Need size iterations</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1123" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1123</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;test square&#039; command is used without required parameters. The command needs square size and iteration count to draw test squares.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:illegal option %c</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1301" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1301</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the jog command ($J) is used with an unrecognized option flag. Valid options are -C (continuous mode) and -R (send ok when done).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Invalid statement</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L264" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:264</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a <raw>GRBL</raw>-style $ command is used with an unrecognized command character. Valid $ commands include $G, $I, $X, $#, $H, $S, and $J.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unsupported command - %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L294" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:294</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a console command is entered that is not recognized by the command parser. The unrecognized command name is displayed in the error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Filament Detector has detected a bulge in the filament</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/filamentdetector/FilamentDetector.cpp#L202" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>FilamentDetector.cpp:202</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This message occurs when the bulge detector pin is triggered, indicating that the filament has an abnormal bulge that could cause printing issues. The bulge detector is an optional sensor that monitors filament diameter irregularities.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Filament Detector has detected a filament jam</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/filamentdetector/FilamentDetector.cpp#L205" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>FilamentDetector.cpp:205</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This message occurs when the filament encoder detects that the extruder has moved but the filament has not moved through the detector (no pulses received). This indicates a filament jam, where the extruder is trying to push filament but it&#039;s stuck or jammed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No strategy found to handle G%d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L311" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:311</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a leveling G-code (<gcode>G29</gcode>, <gcode>G31</gcode>, <gcode>G32</gcode>) is issued but no leveling strategy is configured or enabled to handle it. A leveling strategy must be configured in the config file (delta calibration, three-point, delta grid, or cart grid).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>strategy #%d did not handle G%d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L319" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:319</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a specific leveling strategy (selected with P parameter) exists but doesn&#039;t recognize or handle the G-code command. This usually indicates the wrong strategy was selected for the operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>strategy #%d is not loaded</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L324" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:324</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to use a leveling strategy by index (P parameter) that doesn&#039;t exist. The index is out of range of the loaded strategies.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Only G38.2 to G38.5 are supported</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L332" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:332</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when using <gcode>G38</gcode> probe commands with an invalid subcode. Only <gcode>G38</gcode>.2, <gcode>G38</gcode>.3, <gcode>G38</gcode>.4, and <gcode>G38</gcode>.5 are supported for probing operations. Other subcodes are not implemented.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:at least one of X Y or Z must be specified, and be &gt; or &lt; 0</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L441" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:441</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>G38</gcode> probe command when no axis movement is specified or all movements are zero. At least one axis must have a non-zero movement for the probe to work.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:No move detected or too small</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L464" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:464</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the requested probe move is too small to execute or cannot be performed. The move distance might be below the minimum threshold for the robot to execute.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Invalid config, x_size and y_size must be defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L173" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:173</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during CartGridStrategy configuration when <raw>x_size</raw> or <raw>y_size</raw> is not defined or is zero. The rectangular grid leveling strategy requires both <raw>x_size</raw> and <raw>y_size</raw> to be specified in the configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unable to save grid in only_by_two_corners mode</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L233" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:233</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to save a grid (<gcode>M374</gcode>) while in two-corners mode. Grids cannot be saved in this mode because the grid dimensions and positions vary based on the two-corner parameters.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:No grid to save</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L238" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:238</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to save a grid (<gcode>M374</gcode>) that hasn&#039;t been created yet. A grid must be generated first using <gcode>G31</gcode>/<gcode>G32</gcode> before it can be saved.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid file %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L251" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:251</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the system cannot open the grid file for writing. This is usually due to <raw>SD</raw> card not being present, not mounted, write-protected, or full.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid y size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L264" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:264</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when writing the grid Y size to the file fails in the new file format. Indicates a disk write error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: negative coefficient in calculate_steinhart_hart_coefficients. Something may be wrong with the measurements</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/Thermistor.cpp#L219" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:219</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when calculating Steinhart-Hart coefficients from temperature/resistance pairs results in a negative coefficient. This indicates the measurements or configuration values are incorrect or don&#039;t make physical sense for a thermistor.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: beta cannot be 0</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/Thermistor.cpp#L232" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:232</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the thermistor beta value is configured as zero. Beta is the thermistor coefficient and cannot be zero. This is a configuration error that makes the thermistor unusable.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:No grid to save</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L147" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:147</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to save a delta grid (<gcode>M374</gcode>) that hasn&#039;t been probed yet. A grid must be created using <gcode>G31</gcode> before it can be saved.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid file %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L153" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:153</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the delta grid file cannot be opened for writing, usually due to <raw>SD</raw> card issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L158" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:158</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when writing the grid size to file fails, indicating a disk write error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid radius</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L164" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:164</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when writing the grid radius to file fails, indicating a disk write error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L172" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:172</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when writing grid data to file fails, indicating a disk write error while saving the probe grid.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L186" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:186</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to load a delta grid (<gcode>M375</gcode>) but the file cannot be opened, usually because it doesn&#039;t exist or <raw>SD</raw> card is not mounted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L194" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:194</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when reading the grid size from file fails, indicating file corruption or read error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid radius</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L206" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:206</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when reading the grid radius from file fails, indicating file corruption or read error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L219" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:219</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when reading grid data from file fails, indicating file corruption or read error while loading the probe grid.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Finding bed failed, check the maxz and initial height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L453" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:453</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>findBed</raw>() operation fails, usually because the probe doesn&#039;t trigger before reaching <raw>max_z</raw> distance or the <raw>initial_height</raw> is set incorrectly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>T%d invalid tool</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/toolmanager/ToolManager.cpp#L51" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ToolManager.cpp:51</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to select a tool (T command) that doesn&#039;t exist or is invalid. The system halts with this error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error:invalid tool: %u</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/toolmanager/ToolManager.cpp#L85" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ToolManager.cpp:85</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during M6 tool change when the specified tool number is invalid or the tool is <raw>null</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unsupported command</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L1124" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:1124</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when an unsupported M command related to endstops is issued.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ok - Invalid G53</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L191" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:191</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when <gcode>G53</gcode> (machine coordinate mode) command is used but the last modal command was not G0, G1, G2, or G3. <gcode>G53</gcode> makes the next movement command use machine coordinates, but it requires a valid movement command. If the last modal command was greater than G3, it&#039;s invalid.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ok - Invalid G53</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L205" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:205</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when <gcode>G53</gcode> is followed by a command that is not G0 or G1. <gcode>G53</gcode> must be used with linear movement commands (G0 or G1) to specify machine coordinates. If the following command is not a G0 or G1, or if there is no G command at all, the <gcode>G53</gcode> is considered invalid.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>open failed, File: %s.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L238" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:238</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>M28</gcode> (start upload) command when the system fails to open the specified file for writing. This could happen if the <raw>SD</raw> card is not present, write-protected, the path is invalid, or there&#039;s insufficient space. The filename is extracted from the <gcode>M28</gcode> command line.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L388" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:388</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is the error prefix output when a Gcode command has been marked as having an error (gcode-&gt;<raw>is_error</raw> is <raw>true</raw>). In <raw>GRBL</raw> mode it outputs &quot;error:&quot; while in normal mode it outputs &quot;Error: &quot;. The actual error message follows this prefix from gcode-&gt;<raw>txt_after_ok</raw>, or &quot;unknown&quot; if no specific error text was set. After reporting the error, the system enters <raw>HALT</raw>/Alarm state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error:</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L390" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:390</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is the error prefix output in non-<raw>GRBL</raw> mode when a Gcode command encounters an error. The actual error description follows this prefix. This is part of the same error reporting mechanism as line 388, but for non-<raw>GRBL</raw> mode systems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>unknown</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L398" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:398</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error message is output when a Gcode command is marked as having an error (<raw>is_error</raw> flag set) but no specific error description was provided in the <raw>txt_after_ok</raw> field. This indicates an error occurred but the handler didn&#039;t set a descriptive error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Entering Alarm/Halt state</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L402" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:402</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This message is output immediately after any Gcode error is reported, indicating that the system is entering a halted state for safety. Once in <raw>HALT</raw> state, most commands are ignored except for specific allowed M-codes and <mcode>M999</mcode> (which clears the halt). This prevents further potentially dangerous operations after an error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error:error writing to file.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L450" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:450</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during file upload (<gcode>M28</gcode>/<gcode>M29</gcode> sequence) when writing data to the file fails. This typically happens when the <raw>SD</raw> card becomes full, is removed during upload, encounters a hardware error, or becomes write-protected. The upload is aborted and the file handle is closed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>E01</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/mri/mri.h#L28" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>mri.h:28</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a <raw>GDB</raw> protocol error code returned by the <raw>MRI</raw> (Monitor for Remote Inspection) debugger when it encounters an error parsing command arguments from <raw>GDB</raw>. This occurs when <raw>GDB</raw> sends a malformed command or the arguments cannot be parsed correctly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>E03</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/mri/mri.h#L29" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>mri.h:29</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>GDB</raw> protocol error code returned when <raw>MRI</raw> cannot access the requested memory address. This occurs when <raw>GDB</raw> tries to read or write to an invalid or protected memory location during debugging operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>E04</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/mri/mri.h#L30" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>mri.h:30</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>GDB</raw> protocol error code returned when <raw>MRI</raw>&#039;s internal input or output buffer overflows. This occurs when a command or response exceeds the buffer size allocated for communication between <raw>MRI</raw> and <raw>GDB</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>E05</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/mri/mri.h#L31" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>mri.h:31</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>GDB</raw> protocol error code returned when there are no free <raw>FPB</raw> (Flash Patch and Breakpoint) hardware breakpoint comparator slots available. The <raw>ARM</raw> <raw>Cortex</raw>-M series has a limited number of hardware breakpoints (typically 6), and this error occurs when trying to set more breakpoints than the hardware supports.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>calculating baud rate divisors will fail</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/mri/mri.h#L64" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>mri.h:64</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a warning/note indicating a limitation of the <raw>MRI</raw> debugger on LPC176x chips. If the core clock runs faster than 128MHz, the baud rate divisor calculation will fail because the divisor values would overflow or be out of range. The maximum supported baud rate is 3Mbaud.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Exception</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/cpp/stdio.cpp#L385" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stdio.cpp:385</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error called when an assertion fails. This is the <raw>ARM</raw> <raw>EABI</raw> assertion handler.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Exception</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/cpp/stdio.cpp#L385" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stdio.cpp:385</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is triggered when an unhandled C++ exception occurs in <raw>GCC</raw> toolchain builds. The `__verbose_terminate_handler` is called by the C++ runtime when <raw>terminate</raw>() is invoked, typically due to an uncaught exception. This will print &quot;Exception&quot; and halt the system with the <raw>error</raw>() macro (which displays the message via <raw>USB</raw> serial and stops execution).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Telnetd: ERROR Null instance or rport is wrong: %p - %u, %d\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/telnetd/telnetd.cpp#L392" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>telnetd.cpp:392</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the Telnet daemon receives a callback for a connection but the stored instance pointer is <raw>NULL</raw> or the remote port doesn&#039;t match the expected value. This is a sanity check that indicates corrupted connection state, possibly due to memory corruption or race conditions. The connection is aborted when this occurs.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Not enough memory to run continuous mode</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1408" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1408</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when continuous jog mode is requested but there is insufficient memory to allocate the required buffers. Continuous mode requires extra memory to maintain the movement queue.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Not enough memory</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L221" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:221</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the system cannot allocate enough memory in the <raw>AHB0</raw> memory pool for the grid array. This happens when the grid size is too large for available memory or memory is fragmented.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Not enough memory</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L135" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:135</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the system cannot allocate enough memory in the <raw>AHB0</raw> memory pool for the delta grid array. The grid size might be too large for available memory.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid x size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L256" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:256</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when writing the grid X size to the file fails. This indicates a disk write error, possibly due to <raw>SD</raw> card being full or hardware failure.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/core_cm3.h#L116" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:116</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a compile-time error that occurs when the <raw>TASKING</raw> compiler is configured to generate <raw>FPU</raw> (Floating Point Unit) instructions but the target device (<raw>LPC1768</raw> with <raw>Cortex</raw>-M3) doesn&#039;t have an <raw>FPU</raw>. The developer needs to check that __FPU_PRESENT is set correctly in their build configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Please use ARM Compiler Toolchain V4.0.677 or later!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/core_cmInstr.h#L38" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cmInstr.h:38</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This compile-time error occurs when using an <raw>ARM</raw> Compiler Toolchain older than version <raw>4.0</raw>.677. The <raw>CMSIS</raw> library requires this minimum version for proper functionality.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SCS: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L339" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:339</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Compile-time validation error that occurs when the <raw>SCS</raw> (System Control and Status) register configuration has invalid values in reserved bit positions. Reserved bits must be 0 or 1 only.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CLKSRCSEL: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L343" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:343</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Compile-time error when the clock source selection value is outside the valid range (<raw>0-2</raw>). This validates the main clock source selection configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PLL0CFG: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L347" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:347</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Compile-time validation that <raw>PLL0</raw> configuration register doesn&#039;t have any reserved bits set. Reserved bits must remain at their default values.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PLL1CFG: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L351" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:351</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Compile-time validation that <raw>PLL1</raw> configuration register doesn&#039;t have any reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CCLKCFG: CCLKSEL must be greater then 1 if PLL0 is used!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L356" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:356</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Compile-time error when <raw>PLL0</raw> is enabled but the <raw>CPU</raw> clock divider (<raw>CCLKSEL</raw>) is configured incorrectly. When using <raw>PLL0</raw>, <raw>CCLKSEL</raw> must be between 1 and 255.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>USBCLKCFG: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L365" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:365</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>USB</raw> clock configuration has invalid reserved bit values.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PCLKSEL0: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L369" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:369</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Peripheral clock selection register 0 has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PCLKSEL1: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L373" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:373</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Peripheral clock selection register 1 has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PCONP: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L377" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:377</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Power control for peripherals register has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CLKOUTCFG: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L381" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:381</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Clock output configuration register has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FLASHCFG: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L386" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:386</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Flash accelerator configuration register has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SYSOSCCTRL: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L169" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:169</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> System oscillator control register configuration has invalid reserved bits set for <raw>LPC11U24</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WDTOSCCTRL: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L173" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:173</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Watchdog oscillator control register has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SYSPLLCTRL: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L181" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:181</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> System <raw>PLL</raw> control register has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MAINCLKSEL: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L185" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:185</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Main clock source selection register has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>USBPLLCTRL: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L197" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:197</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>USB</raw> <raw>PLL</raw> control register has invalid reserved bits set.
    </td>
</tr>
</tbody>
</table>

<div style="margin-top: 3rem;"></div>

### V2 Error Messages

<table class="error-messages-table">
<colgroup>
    <col style="width: 33%;">
    <col style="width: 67%;">
</colgroup>
<thead>
<tr>
    <th>Error Message</th>
    <th>Description</th>
</tr>
</thead>
<tbody>
<tr>
    <td>
        <div class="error-code"><code>WARNING: load_config_override: this line was not handled: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L102" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:102</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when loading the config-override file and a line in the file cannot be processed by any handler. The unhandled line is displayed so the user can identify configuration that isn&#039;t being applied.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed to load configuration override</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L248" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:248</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error message is sent in response to <mcode>M501</mcode> command when the configuration override file cannot be loaded. The file may not exist or may not be readable.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: opening file: /sd/config.ini</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L693" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:693</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the main configuration file (<raw>config.ini</raw>) cannot be opened from the <raw>SD</raw> card. Without this file, the system cannot configure modules and will enter an error state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Configuring robot failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L733" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:733</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the robot/motion system configuration fails. This is typically due to invalid kinematics settings, missing required parameters, or unsupported arm solution types in the config file.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Configure failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L851" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:851</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error message is displayed when configuration fails at any point during startup. The system enters a limited mode where only basic shell commands and <raw>SD</raw> card access are available, allowing the user to fix the <raw>config.ini</raw> file.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>There was a fatal error in the config.ini this must be fixed to continue\nOnly some shell commands are allowed and sdcard access</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L852" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:852</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the detailed error message stored and displayed to users when configuration fails. It informs users that the <raw>config.ini</raw> must be fixed and that only limited functionality is available.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: configure-planner: no planner section found. defaults loaded</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Planner.cpp#L46" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Planner.cpp:46</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs during configuration when the planner section is missing from the configuration file. The system will use default values for <raw>junction_deviation</raw>, <raw>z_junction_deviation</raw>, <raw>minimum_planner_speed</raw>, and <raw>planner_queue_size</raw>. This is a non-fatal error but indicates incomplete configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config_tmc2660: no tmc2660 section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L219" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:219</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during <raw>TMC2660</raw> stepper driver configuration when the configuration file lacks a &quot;tmc2660&quot; section. This prevents the <raw>TMC2660</raw> driver from being configured properly and is a critical error for boards using <raw>TMC2660</raw> drivers (PrimeAlpha board).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config_tmc2660: no tmc2660 %s entry found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L225" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:225</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>TMC2660</raw> configuration section exists but doesn&#039;t contain an entry for the specific actuator being configured (e.g., &quot;alpha&quot;, &quot;beta&quot;, &quot;gamma&quot;). Each motor axis needs its own <raw>TMC2660</raw> configuration subsection.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config_tmc2660: spi cs pin is invalid for: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L235" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:235</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>SPI</raw> chip select pin specified in the <raw>TMC2660</raw> configuration is invalid or cannot be initialized. The chip select pin is required for <raw>SPI</raw> communication with the <raw>TMC2660</raw> driver chip. An invalid pin name or unavailable pin will cause this error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Overtemperature Prewarning</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L1061" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1061</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the <raw>TMC2660</raw> stepper driver chip detects that its temperature is getting too high. This is a pre-warning level indicating the chip is warm but still functional. Action should be taken to reduce current or improve cooling before it reaches shutdown temperature.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Overtemperature Shutdown</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L1068" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1068</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical warning occurs when the <raw>TMC2660</raw> driver chip has reached its thermal shutdown threshold and has shut down to prevent damage. The motor will not operate until the chip cools down. This indicates a serious thermal management problem that must be addressed (reduce current, improve heat sinking, check for shorts).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed to configure Player</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L42" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:42</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs during system initialization when the Player module fails to configure properly from the configuration file. The Player is responsible for playing G-code files from <raw>SD</raw> card. Configuration failure is non-fatal but player functionality will not be available.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-player: no player section found, defaults used</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L69" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:69</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the configuration file doesn&#039;t contain a &quot;player&quot; section. The Player module will use default values for all settings. This is non-fatal.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>File not found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L279" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:279</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the play command cannot open the specified G-code file. The file path may be incorrect or the <raw>SD</raw> card may not be properly mounted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-endstop: no section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L130" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:130</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the configuration file doesn&#039;t contain an &quot;endstops&quot; section. Endstops will not be configured and homing will not work.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-endstop: no pin defined for %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L146" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:146</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when an endstop configuration entry doesn&#039;t specify a valid pin. That particular endstop will be skipped.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-endstop: no axis defined for %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L154" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:154</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when an endstop configuration doesn&#039;t specify which axis it belongs to. The axis parameter is required for each endstop.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-endstop: not a known axis</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L168" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:168</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the axis specified for an endstop is not X, Y, Z, A, B, or C. Only these axes are recognized.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-endstop: Too many endstops defined for the number of axis</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L188" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:188</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to configure an endstop for an axis that doesn&#039;t have a corresponding motor configured. The number of endstops cannot exceed the number of configured motors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-endstop: no common settings found. Using defaults</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L305" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:305</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the endstops configuration section doesn&#039;t contain a &quot;common&quot; subsection for shared settings. Default values will be used for debounce time, homing order, trim values, etc.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Homing cycle failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L751" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:751</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the homing cycle is interrupted by a halt condition (kill button, limit trigger, etc.). All homed flags are cleared and homing must be restarted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Homing fail</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L753" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:753</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>GRBL</raw> mode version of the homing cycle failed error. The system enters alarm state and homing must be restarted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Axis must be homed before setting Homing offset</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L855" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:855</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attempting to set a homing offset (<mcode>M306</mcode>) for an axis that hasn&#039;t been homed yet. The axis must be homed first so the system knows its current position.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-zprobe: no zprobe section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L66" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:66</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during configuration when there is no &quot;zprobe&quot; section in the configuration file. Z-probe functionality will not be available. This is a normal condition if the user doesn&#039;t have a Z-probe installed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-zprobe: no pin defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L77" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:77</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the zprobe section exists but no valid probe pin is defined. A probe pin must be specified for the zprobe to function.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-zprobe: Unknown leveling stratagy: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L99" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:99</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when an unrecognized leveling strategy is specified in the configuration. Valid strategies are &quot;three point&quot;, &quot;delta grid&quot;, and &quot;cartesian grid&quot;. Note: there&#039;s a typo in the error message - &quot;stratagy&quot; should be &quot;strategy&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-zprobe: failed to load %s leveling strategy</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L106" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:106</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a recognized leveling strategy fails to configure properly. The strategy object was created but its configuration failed. Check the specific strategy&#039;s configuration requirements.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-zprobe: Unknown calibration stratagy: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L120" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:120</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when an unrecognized calibration strategy is specified. Currently only &quot;delta&quot; is supported. Note: typo &quot;stratagy&quot; should be &quot;strategy&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-zprobe: failed to load %s calibration strategy</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L127" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:127</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the delta calibration strategy fails to configure properly. Check the delta calibration strategy configuration requirements.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ZProbe triggered before move, aborting command.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L271" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:271</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attempting to execute a probe command (<gcode>G29</gcode>-<gcode>G32</gcode>) but the probe is already triggered. The probe must not be triggered at the start of a probing operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ZProbe not triggered</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L298" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:298</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a <gcode>G30</gcode> probe command completes but the probe was never triggered. This indicates the probe moved the full travel distance without detecting the bed, which could mean the probe is malfunctioning, not wired correctly, or the bed is too far away.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:ZProbe triggered before move, aborting command.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L350" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:350</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the <gcode>G38</gcode>-specific version of the probe-already-triggered error. Occurs when attempting a <gcode>G38</gcode>.2 or <gcode>G38</gcode>.3 straight probe command but the probe is already triggered at the start.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Z cannot be probed at the same time as X or Y</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L372" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:372</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a <gcode>G38</gcode> probe command tries to probe in Z axis combined with X or Y axes. Z probing must be done separately from XY probing. You can probe XY together, or Z alone, but not Z+X or Z+Y or Z+X+Y.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Illegal combination of probe axis</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L437" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:437</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the axis parameter passed to probe_XYZ has an invalid value. This is an internal error that shouldn&#039;t occur under normal circumstances as the axis validation happens earlier in the code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Probe fail</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L460" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:460</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical alarm occurs when a <gcode>G38</gcode>.2 straight probe command completes without triggering the probe. <gcode>G38</gcode>.2 is the &quot;with error&quot; variant, so failing to trigger is an error condition. This puts the system into halt/alarm state and requires reset.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-current-control: Failed to set current for %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/currentcontrol/CurrentControl.cpp#L108" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CurrentControl.cpp:108</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the system successfully read a valid current setting from configuration but failed to actually set it on the hardware. This could indicate a problem with the <raw>PWM</raw> pin, the <raw>SPI</raw> driver, or the actuator not supporting current control.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: could not find axis %c</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/currentcontrol/CurrentControl.cpp#L166" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CurrentControl.cpp:166</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when <gcode>M906</gcode> (set current in mA) is issued with an axis letter that doesn&#039;t have a corresponding name mapping. Valid axes are X, Y, Z, A, B, C which map to alpha, beta, gamma, delta, epsilon, zeta.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING:config-RotaryDeltaSolution: No rotary delta section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/arm_solutions/RotaryDeltaSolution.cpp#L29" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaSolution.cpp:29</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a rotary delta arm solution is selected but there&#039;s no &quot;rotary delta&quot; section in the configuration file. Default values will be used for all rotary delta parameters (end effector length, base length, carbon rod length, servo horn length, etc.). This is acceptable if defaults are appropriate but users should verify the defaults match their hardware.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING:config-LinearDeltaSolution: No linear delta section found, defaults used</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/arm_solutions/LinearDeltaSolution.cpp#L39" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LinearDeltaSolution.cpp:39</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a linear delta arm solution is selected but there&#039;s no &quot;linear delta&quot; section in the configuration file. Default values will be used for <raw>arm_length</raw> (250.0mm), <raw>arm_radius</raw> (124.0mm), and all tower offsets/angles (<raw>0.0</raw>). Users must add proper configuration or the delta will not move correctly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING:configure-robot: no &#039;motion control&#039; section found, defaults used</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L140" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:140</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the configuration file doesn&#039;t contain a &quot;motion control&quot; section. Default values will be used for motion control parameters like acceleration, junction deviation, etc. This is non-fatal but the user should add proper configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Warning:configure-robot: g92_offset config is bad</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L204" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:204</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the <raw>g92_offset</raw> configuration value cannot be parsed as three numbers (X, Y, Z). The <raw>g92_offset</raw> setting will not be applied.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR:configure-robot-actuator: no actuator section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L211" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:211</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when there is no &quot;actuator&quot; section in the configuration file. Without actuators configured, the robot cannot move. This causes Robot configuration to fail.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING:configure-robot: %s.microstepping settings needs two numbers 1,1 - SET to default</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L268" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:268</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the microstepping configuration for a stepper driver (like <raw>A4988</raw>) is not formatted as two numbers. Default microstepping will be used (both pins set high). This is for boards with <raw>MS1</raw>/<raw>MS2</raw> pins.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING:configure-robot: %s.microstepping settings needs three numbers 1,1,1 - SET to default</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L293" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:293</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the microstepping configuration for a stepper driver (like <raw>A5984</raw>) with three microstepping pins is not formatted as three numbers. Default 1/32 microstepping will be used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FATAL:configure-robot: setup_tmc2660 failed for %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L308" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:308</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This fatal error occurs when <raw>TMC2660</raw> driver configuration fails for an actuator on the PrimeAlpha board. This causes robot configuration to fail completely. Check <raw>TMC2660</raw> configuration settings and <raw>SPI</raw> communication.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unable to save grid with size different from configured</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L204" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:204</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the probed grid size doesn&#039;t match the configured grid size, indicating a configuration mismatch or corrupted grid data.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:grid size x is different read %d - config %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L277" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:277</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the grid X size in the saved file doesn&#039;t match the configured grid X size. This prevents loading the grid as it wouldn&#039;t match the current configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:grid size y is different read %d - config %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L292" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:292</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the grid Y size in the saved file doesn&#039;t match the configured grid Y size.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:bed dimensions changed read (%f, %f) - config (%f,%f)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L311" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:311</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the bed dimensions in the saved grid file don&#039;t match the currently configured bed dimensions. This prevents loading the grid as it was probed for a different bed size.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-delta-grid: no delta grid leveling strategy section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L108" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:108</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the delta grid leveling strategy section is not found in the configuration file. This happens during configuration loading if the user hasn&#039;t defined the delta grid leveling strategy section in their config.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: config-deltagrid: Not enough memory for grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L135" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:135</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when there&#039;s insufficient memory in <raw>RAM2</raw> to allocate the grid array for delta leveling. The grid size is determined by the configuration (default 7x7 = 49 points), and if that amount of float memory cannot be allocated from <raw>RAM2</raw>, this error is triggered.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:grid size is different read %d - config %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L215" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:215</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the grid size stored in the saved grid file doesn&#039;t match the current configuration. For example, if the grid was saved with a 7x7 configuration but the config now specifies 9x9, this error will be triggered.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>warning:grid radius is different read %f - config %f, overriding config</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L227" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:227</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the saved grid radius differs from the configured radius. Unlike grid size, the system allows this and overrides the configuration with the saved value.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Probe failed to complete, check the initial probe height and/or initial_height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L331" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:331</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <gcode>G31</gcode> probing command fails to complete. This could be due to incorrect <raw>initial_height</raw> settings, probe not triggering, or the probe hitting the configured <raw>max_travel</raw> before finding the bed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-zprobe: no three point leveling strategy section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ThreePointStrategy.cpp#L95" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:95</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the three point leveling strategy section is not found in the configuration file during module initialization.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Probe failed to complete, probe not triggered or other error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ThreePointStrategy.cpp#L135" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:135</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <gcode>G29</gcode> test probe points command fails. This happens when the probe doesn&#039;t trigger at any of the three test points or encounters other errors during the probing process.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Probe failed to complete, probe not triggered or other error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ThreePointStrategy.cpp#L158" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:158</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <gcode>G32</gcode> three-point probing command fails. Similar to the <gcode>G29</gcode> error, this happens when the probe doesn&#039;t trigger properly or encounters errors during the three-point leveling calibration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: only 3 probe points allowed P0-P2</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ThreePointStrategy.cpp#L184" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:184</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to set a probe point with an invalid index. The three-point strategy only supports points P0, P1, and P2 (indices 0, 1, 2).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: probe is not within tolerance: %f &gt; %f</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ThreePointStrategy.cpp#L320" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:320</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the first probe point&#039;s Z value is not within the configured tolerance. Ideally, the first point should be at Z=0 (as it&#039;s used as the reference), and if it&#039;s off by more than the tolerance (default 0.03mm), this warning is issued.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-switch: no switch section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/switch/Switch.cpp#L41" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Switch.cpp:41</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when no switch section is found in the configuration file. This is not necessarily a critical error, as switches are optional modules.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-switch: failed to configure switch %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/switch/Switch.cpp#L55" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Switch.cpp:55</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a specific switch fails to configure properly, usually due to invalid pin specifications or other configuration errors. The switch is deleted and not loaded.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-switch: Selected sigmadelta pin invalid - disabled</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/switch/Switch.cpp#L100" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Switch.cpp:100</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a switch is configured to use a sigmadelta <raw>PWM</raw> output pin that is invalid or not connected. The switch&#039;s output is disabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-switch: Selected digital pin invalid - disabled</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/switch/Switch.cpp#L117" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Switch.cpp:117</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a switch is configured to use a digital output pin that is invalid or not connected. The switch&#039;s output is disabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-switch: Selected Switch PWM output pin is not PWM capable - disabled</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/switch/Switch.cpp#L132" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Switch.cpp:132</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a switch is configured to use hardware <raw>PWM</raw> on a pin that doesn&#039;t support <raw>PWM</raw> functionality. The switch&#039;s output is disabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: switch config: output pin has no known type: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/switch/Switch.cpp#L142" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Switch.cpp:142</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a switch output pin is specified but the output type is not recognized. Valid types are &quot;sigmadeltapwm&quot;, &quot;digital&quot;, and &quot;hwpwm&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-thermistor: Thermistor pin not created</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L117" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:117</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>ADC</raw> pin for the thermistor cannot be created, typically due to <raw>ADC</raw> initialization failures or system resource limitations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-thermistor: no thermistor pin defined, or invalid ADC pin or bad format</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L124" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:124</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the thermistor pin specification in the config is missing, invalid, or in an incorrect format. Valid formats include &quot;ADC0_n&quot; (where n is <raw>0-7</raw>) or pin specifications like &quot;<raw>P7.5</raw>&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-thermistor: Thermistor pin not initialized</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L129" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:129</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the thermistor <raw>ADC</raw> pin specification was parsed successfully but the pin failed to initialize/connect properly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-thermistor: Error in config need 6 numbers for Steinhart-Hart</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L151" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:151</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when using the <raw>rt_curve</raw> configuration option (resistance-temperature curve) but not providing exactly 6 numbers. The format requires three temp/resistance pairs (T1,R1,T2,R2,T3,R3).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-thermistor: Error in config need 3 Steinhart-Hart coefficients</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L166" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:166</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when using the coefficients configuration option but not providing exactly 3 Steinhart-Hart coefficients (C1, C2, C3).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-thermistor: Error in config need rt_curve, coefficients, beta or a valid predefined thermistor defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L180" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:180</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when thermistor configuration is incomplete - none of the required configuration methods (<raw>rt_curve</raw>, coefficients, beta values, or predefined thermistor name) were provided.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature control: no section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L80" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:80</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when no temperature control sections are found in the configuration file. This is not necessarily critical for machines that don&#039;t need temperature control (like <raw>CNC</raw> mills).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature control: failed to configure temperature control %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L101" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:101</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a specific temperature controller (like hotend or bed) fails to configure properly. This could be due to invalid sensor configuration, pin errors, or other configuration issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature: %s sensor %s failed to configure</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L191" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:191</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the temperature sensor (thermistor, thermocouple, etc.) fails to configure properly. This is usually due to sensor-specific configuration errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature: ERROR Fast Ticker was not set (Too slow?)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L214" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:214</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attempting to attach a heater <raw>PWM</raw> callback to the FastTicker at a specified frequency fails. This happens when the frequency is too slow for the FastTicker (below its minimum frequency).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature: ERROR Slow Ticker was not set (Too fast?)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L220" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:220</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attempting to attach a heater <raw>PWM</raw> callback to the SlowTicker at a specified frequency fails. This happens when the frequency is too fast for the SlowTicker (above its maximum frequency).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Temperature reading is unreliable on %s HALT asserted - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L440" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:440</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when temperature readings return infinity values during a heat-and-wait command (<mcode>M109</mcode>/<mcode>M190</mcode>). This indicates a sensor failure or disconnection, and the system halts to prevent damage.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Wait on temperature aborted by kill</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L450" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:450</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This message occurs when a heat-and-wait operation (<mcode>M109</mcode>/<mcode>M190</mcode>) is aborted by pressing the kill button or by the system entering halt state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: MINTEMP or MAXTEMP triggered on %s. Check your temperature sensors!\nHALT asserted - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L542" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:542</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when temperature readings fall outside the configured <raw>min_temp</raw>/<raw>max_temp</raw> range or return infinity. This indicates sensor failure, disconnection, or actual thermal runaway. The system immediately turns off the heater and enters halt state for safety.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Temperature took too long to be reached on %s, HALT asserted, TURN POWER OFF IMMEDIATELY - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L649" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:649</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when thermal runaway detection determines that the heater is taking too long to reach the target temperature. This could indicate insufficient power, heater failure, or misconfigured <raw>PID</raw> values. The default timeout is <raw>900</raw> seconds (15 minutes) for heating and can be configured for cooling as well.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Temperature runaway on %s (delta temp %f), HALT asserted, TURN POWER OFF IMMEDIATELY - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L668" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:668</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the temperature deviates from the target by more than the configured <raw>runaway_range</raw> (default 20°C) for <raw>more than</raw> <raw>8</raw> seconds after reaching target temperature. This indicates thermal runaway or sensor failure. On PrimeAlpha boards, all MOSFETs are turned off as a safety measure.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: laser-config: Specified pin is not a valid PWM pin.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/laser/Laser.cpp#L66" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Laser.cpp:66</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the laser <raw>PWM</raw> pin specified in the configuration is not a valid <raw>PWM</raw>-capable pin. The laser module will not be loaded.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature: WARNING update frequency is fast enough that ramfunc needs to be used</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/laser/Laser.cpp#L112" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Laser.cpp:112</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the laser power update frequency is high enough (&gt;= 1kHz) that the code should be placed in <raw>RAM</raw> for performance, but currently it&#039;s not. This could affect laser power modulation accuracy.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature: ERROR Fast Ticker was not set (Too slow?)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/laser/Laser.cpp#L115" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Laser.cpp:115</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attaching the laser power update callback to the FastTicker fails because the frequency is too slow for FastTicker.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature: ERROR Slow Ticker was not set (Too fast?)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/laser/Laser.cpp#L121" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Laser.cpp:121</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attaching the laser power update callback to the SlowTicker fails because the frequency is too fast for SlowTicker.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-extruder: no extuder section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/extruder/Extruder.cpp#L57" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Extruder.cpp:57</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when no extruder sections are found in the configuration file. Note the typo &quot;extuder&quot; in the error message (should be &quot;extruder&quot;).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature-switch: no temperature switch section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperatureswitch/TemperatureSwitch.cpp#L43" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureSwitch.cpp:43</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when no temperature switch sections are found in the configuration file. Temperature switches are optional modules used to control cooling fans or other temperature-dependent switches.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature-switch: WARNING: requires a designator</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperatureswitch/TemperatureSwitch.cpp#L74" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureSwitch.cpp:74</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a temperature switch is configured without a designator. The designator specifies which temperature controller (T for hotend, B for bed, etc.) the switch should monitor.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature-switch: WARNING no switch specified</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperatureswitch/TemperatureSwitch.cpp#L85" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureSwitch.cpp:85</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a temperature switch is configured without specifying which switch to control. The <raw>switch_key</raw> parameter must reference a defined switch module.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>TemperatureSwitch: ERROR: named switch %s does not exist</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperatureswitch/TemperatureSwitch.cpp#L232" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureSwitch.cpp:232</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during runtime when the temperature switch tries to control a switch that doesn&#039;t exist. This happens if the referenced switch name in the config doesn&#039;t match any loaded switch modules.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__Vendor_SysTickConfig not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L165" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:165</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the vendor SysTick configuration flag is not defined. The default of 0 (use standard <raw>CMSIS</raw> SysTick config) is used instead of vendor-specific implementation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__Vendor_SysTickConfig not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L204" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:204</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Warning when vendor SysTick configuration flag is not defined for <raw>Cortex</raw>-M4. Default of 0 (standard config) is used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_I2C_NAK</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L143" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:143</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>I2C</raw> communication error indicating a <raw>NAK</raw> (Not Acknowledge) was received from the slave device. This occurs when the addressed <raw>I2C</raw> device doesn&#039;t respond or can&#039;t accept data.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_I2C_LOSS_OF_ARBRITRATION</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L146" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:146</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>I2C</raw> communication error indicating loss of arbitration on a multi-master <raw>I2C</raw> bus. This occurs when multiple masters try to transmit simultaneously and this master lost the arbitration (another master had a higher priority signal).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FATAL: UART setup failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/main.cpp#L346" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:346</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>UART</raw> (Universal Asynchronous Receiver/Transmitter) hardware setup fails during system initialization in test mode. The system halts with a breakpoint when this critical communication interface cannot be initialized.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unsupported command - %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L171" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:171</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a lowercase command (not starting with &#039;$&#039;) is not recognized by any registered command handler. The command name is included in the error message to help the user identify the problem.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: UART3/RPI setup failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L878" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:878</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>UART3</raw> port (typically used for Raspberry Pi communication) fails to initialize. This is only attempted if <raw>rpi_port</raw> is enabled in configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FATAL: UART setup failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L925" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:925</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs very early in <raw>main</raw>() when the primary <raw>UART</raw> hardware initialization fails. This prevents debug output and serial communication, making the system very difficult to diagnose or use.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Currently printing, abort print first</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L266" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:266</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a user tries to start a new print while a print is already in progress or suspended. The current print must be aborted before a new one can start.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Limit switch was hit - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L407" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:407</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when a limit switch is triggered during normal movement (not homing). The system enters a halt state and requires a reset or <mcode>M999</mcode> command to clear. This indicates the machine has moved beyond its safe travel limits.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>//ERROR: Delta calculation fail!  Unable to move to:</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/arm_solutions/RotaryDeltaSolution.cpp#L172-178" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaSolution.cpp:172-178</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the rotary delta inverse kinematics calculation fails (returns -1), indicating the requested cartesian position is unreachable by the delta mechanism. This happens when a position is outside the robot&#039;s working envelope. The system resets actuators to home position (0,0,0) as a fallback. This error only prints when <raw>debug_flag</raw> is enabled. This indicates the user is trying to move to an impossible position given the delta geometry.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid motor number</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L1180" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:1180</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the setregs command is given a motor number that exceeds the number of configured motors. Motor numbers start at 0.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Extruder motor has not been defined in Robot (delta and/or epsilon)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/extruder/Extruder.cpp#L117" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Extruder.cpp:117</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the extruder motor has not been defined in the Robot configuration (delta/epsilon axes). The extruder expects the motor to be registered at actuator index <raw>A_AXIS</raw>+<raw>tool_id</raw>. This typically means the user forgot to define the appropriate delta/epsilon axis in the config.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cmsis_43xx.h should not be included directly use cmsis.h instead</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_43xx.h#L36" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx.h:36</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Duplicate of the same error from <raw>config_43xx</raw>/<raw>cmsis_43xx</raw>.h. This header should not be included directly by user code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>programming error in lwIP and the developer should be notified</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/sys.h#L365" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sys.h:365</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Function documentation warning that negative return values indicate programming errors in lwIP itself, not user code errors. These should be reported to lwIP developers.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: SPI channel %d, already inited</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/Spi.cpp#L16" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Spi.cpp:16</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when attempting to initialize an <raw>SPI</raw> channel that has already been initialized. The code maintains a static boolean array `<raw>channel_init</raw>[]` to track which <raw>SPI</raw> channels (0 or 1) have been initialized, and this message is displayed if you try to initialize the same channel twice.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>interrupts in FLASH can&#039;t fire while we are setting up SPIFI</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/spifi-winbond.cpp#L84" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>spifi-winbond.cpp:84</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This comment explains why interrupts must be disabled during <raw>SPIFI</raw> (Serial Peripheral Flash Interface) setup. Since the code itself is running from <raw>FLASH</raw> via <raw>SPIFI</raw>, and <raw>SPIFI</raw> memory mode must be disabled during configuration, any interrupt handlers stored in <raw>FLASH</raw> cannot execute during this period. If an interrupt fired while <raw>SPIFI</raw> was being configured, it would cause a hard fault when trying to fetch the interrupt vector or handler code from inaccessible <raw>FLASH</raw> memory.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_FAILED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L49" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:49</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> General failure error code (-1) returned by Boot <raw>ROM</raw> drivers and library functions when an operation fails for unspecified reasons. This is the most generic error code in the LPC43xx error system.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_TIME_OUT</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L50" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:50</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> General timeout error code (-2) returned when an operation takes longer than expected to complete. Used across all peripheral subsystems when a timeout condition occurs.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_BUSY</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L51" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:51</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> General busy error code (-3) returned when a requested resource is currently busy and cannot be accessed. Used when a peripheral or subsystem is already in use.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_ISP_INVALID_COMMAND</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L55" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:55</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>ISP</raw> (In-System Programming) error indicating an invalid or unrecognized <raw>ISP</raw> command was sent. This occurs when the bootloader receives a command it doesn&#039;t support or that is malformed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_ISP_SRC_ADDR_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L56" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:56</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>ISP</raw> error indicating the source address for a copy/program operation is not aligned on a word boundary (4 bytes). Flash operations require word-aligned addresses for proper operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_ISP_DST_ADDR_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L57" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:57</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>ISP</raw> error indicating the destination address is not properly aligned on a word boundary or 256-byte boundary (depending on the operation). Flash programming requires specific alignment.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_ISP_SECTOR_NOT_BLANK</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L62" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:62</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>ISP</raw> error returned during blank check operation when a flash sector contains non-<raw>0xFF</raw> data. This typically occurs when trying to verify a sector is erased before programming, but it still contains data.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_ISP_SECTOR_NOT_PREPARED_FOR_WRITE_OPERATION</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:63</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>ISP</raw> error indicating a flash sector must be prepared before it can be written. The &quot;Prepare sector for write operation&quot; <raw>ISP</raw> command must be called before programming flash sectors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_USBD_INVALID_REQ</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L118" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:118</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>USB</raw> device stack error indicating an invalid request was received from the <raw>USB</raw> host. This occurs when the host sends a control transfer request that is not supported or is malformed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_USBD_BAD_DESC</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L123" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:123</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>USB</raw> device stack error indicating a malformed or invalid <raw>USB</raw> descriptor was provided. Descriptors must follow the <raw>USB</raw> specification format exactly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SD_INVALID_APP_CMD</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L149" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:149</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw> card enum value indicating an invalid <raw>SD</raw> application command. <raw>SD</raw> application commands (<raw>ACMD</raw>) must be preceded by <raw>CMD55</raw>, and this value represents an application command that is not recognized or supported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_ADDRESS_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L294" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:294</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating an address error. This bit is set when a misaligned address is used for a command (erx = detected during execution, c = cleared by read).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_BLOCK_LEN_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L295" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:295</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating a block length error. This occurs when the transferred block length doesn&#039;t match the block length set by the <raw>SET_BLOCKLEN</raw> command (er = detected in response, c = cleared by read).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_ERASE_SEQ_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L296" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:296</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating an error in the sequence of erase commands. This occurs when an erase command is not part of a valid erase sequence (must set start and end addresses before erase).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_LOCK_UNLOCK_FAILED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L300" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:300</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating a card lock/unlock operation failed. This occurs when the password provided for card lock/unlock is incorrect or the operation cannot be completed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_COM_CRC_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L301" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:301</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating a <raw>CRC</raw> check failed on the previous command. This indicates communication errors between the host and card (er = detected in response, b = cleared by next command).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_CARD_ECC_FAILED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L303" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:303</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating the card&#039;s internal <raw>ECC</raw> (Error Correction Code) failed to correct a data error. This indicates data corruption that the card&#039;s <raw>ECC</raw> couldn&#039;t fix (ex = detected during execution, c = cleared by read).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_CC_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L304" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:304</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating a card controller error. This is an internal card error that prevented the command from completing successfully.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L305" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:305</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating a general error occurred. This is a catch-all error bit for errors that don&#039;t fit other specific categories.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_INVALID_COMMAND</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L61" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:61</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> (In-Application Programming) status code indicating an invalid or unrecognized <raw>IAP</raw> command was called. This occurs when the <raw>IAP</raw> command code passed to the <raw>IAP</raw> entry point is not one of the supported commands.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_SRC_ADDR_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L62" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:62</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating the source address provided for a copy or compare operation is not aligned on a word boundary (4 bytes). <raw>IAP</raw> flash operations require word-aligned addresses.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_DST_ADDR_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:63</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating the destination address is not on the correct boundary. Different flash operations may require different alignment (word boundary or 256-byte boundary).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_COUNT_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L66" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:66</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating the byte count parameter is invalid - either not a multiple of 4 or exceeds the permitted range for the operation. Flash operations must work with word-aligned sizes.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_INVALID_SECTOR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L67" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:67</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating the sector number is out of range or the end sector is less than the start sector. Flash sectors are numbered sequentially and range checks must pass.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_COMPARE_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L70" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:70</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code returned by the Compare command when the source and destination data are not equal. Used to verify flash programming was successful by comparing written data with source data.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_PARAM_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L72" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:72</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating insufficient parameters were provided or a parameter value is invalid for the requested <raw>IAP</raw> command. Note the typo in the comment (&quot;nsufficient&quot; should be &quot;insufficient&quot;).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_ADDR_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L73" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:73</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating an address parameter is not aligned on a word boundary. This is similar to <raw>SRC_ADDR_ERROR</raw> and <raw>DST_ADDR_ERROR</raw> but for operations with a single address parameter.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_INVALID_CODE</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L76" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:76</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating an invalid unlock code was provided. Some <raw>IAP</raw> operations require a specific unlock code (typically <raw>0x0000ABCD</raw>) as a safety mechanism to prevent accidental flash modification.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_INVALID_BAUD_RATE</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L77" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:77</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating an invalid baud rate was specified for <raw>UART</raw> configuration via <raw>IAP</raw>. The baud rate must be within the supported range for the system clock frequency.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_INVALID_STOP_BIT</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L78" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:78</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating an invalid stop bit setting was specified for <raw>UART</raw> configuration via <raw>IAP</raw>. Valid stop bit settings are typically 1 or 2 stop bits.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>LCD_INTMSK_BERIM</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/lcd_18xx_43xx.h#L114" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>lcd_18xx_43xx.h:114</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>LCD</raw> controller interrupt mask bit for <raw>AHB</raw> master error interrupts. This enables interrupt generation when the <raw>LCD</raw> controller&#039;s <raw>AHB</raw> master encounters a bus error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: SlowTicker did not start</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/main.cpp#L360" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:360</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning appears when the SlowTicker timer system fails to start during test initialization. SlowTicker is used for lower-frequency periodic tasks. Tests may not function correctly if this system doesn&#039;t start.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: failed to create dispatch queue</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/main.cpp#L370" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:370</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the FreeRTOS message queue for dispatching command lines cannot be created, likely due to insufficient memory. The system halts execution as this queue is essential for communication between tasks.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Button was invalid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_pin.cpp#L26" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_pin.cpp:26</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during pin testing when a <raw>GPIO</raw> pin configured as a button input fails to initialize properly. The pin specification may be incorrect or the hardware may not support the requested configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed to allocate pin</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_pin.cpp#L46" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_pin.cpp:46</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a <raw>GPIO</raw> pin cannot be configured as an output during <raw>LED</raw> testing. This typically happens if the pin is already in use, the pin designation is invalid, or there&#039;s a hardware configuration problem.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L65" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:65</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when disk initialization fails in the low-level disk I/O test. The <raw>STA_NOINIT</raw> flag indicates the storage device could not be initialized, possibly due to no card present, card not formatted, or hardware issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L78" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:78</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the disk I/O control command to get sector count fails. This indicates the storage device is not responding properly to commands.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed: Insufficient drive size to test</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L82" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:82</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the storage device has fewer than 128 sectors, making it too small to perform comprehensive disk I/O tests.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L95" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:95</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the disk I/O control command to get sector size fails. The device may not support this query or is malfunctioning.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L110" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:110</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the disk I/O control command to get erase block size fails. This is a non-fatal error as block size information may not be available on all devices.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed: Read data differs from the data written</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L151" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:151</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when data read back from the storage device doesn&#039;t match what was written. This indicates data corruption, faulty storage media, or communication errors with the device.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Sorry the function/compatibility test failed. (rc=%d)\nFatFs will not work with this disk driver</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L306" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:306</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error is displayed when any of the disk I/O compatibility tests fail. The return code indicates which specific test failed, and the message warns that the FatFs filesystem will not work with the current disk driver.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Invalid statement</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L169" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:169</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error is sent when a command starting with &#039;$&#039; (a special system command) is not recognized or cannot be dispatched. This indicates an invalid special command was entered.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Abort during cycle</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L316" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:316</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This alarm is triggered when the user sends a Ctrl+X (<raw>ASCII</raw> 24) character, which is the emergency stop command. It halts all motion and operations immediately. This is a safety feature for aborting potentially dangerous operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Discarding long line</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L334" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:334</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when an input line exceeds the maximum allowed line length (<raw>MAX_LINE_LENGTH</raw>). Long lines are discarded to prevent buffer overflows. This typically happens with malformed G-code or excessively long commands.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: opening file: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L237" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:237</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <mcode>M500</mcode> command tries to open the config-override file for writing but fails. This could be due to <raw>SD</raw> card not mounted, write protection, or filesystem errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: override will NOT be loaded on boot</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L280" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:280</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning is displayed after <mcode>M500</mcode> (save settings) when the <raw>config_override</raw> setting is disabled in the main config. The settings are saved but won&#039;t be automatically loaded on next boot unless <raw>config_override</raw> is enabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: setting up sdmmc</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L678" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:678</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during system startup when the <raw>SD</raw>/<raw>MMC</raw> (<raw>SD</raw> card) hardware interface cannot be initialized. This prevents access to configuration files and other data stored on the <raw>SD</raw> card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: mounting: /sd: %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L686" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:686</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>FAT</raw> filesystem on the <raw>SD</raw> card cannot be mounted. The error code from FatFs is included. This could indicate no card is present, card is not formatted, or filesystem corruption.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: ADC failed to setup</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L768" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:768</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>ADC</raw> (Analog to Digital Converter) system fails to initialize. Without <raw>ADC</raw>, temperature sensors and other analog inputs cannot be read, preventing temperature control functionality.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: Failed to create %s voltage monitor</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L797" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:797</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a configured voltage monitor cannot be created, typically due to an invalid pin specification in the configuration. The voltage monitor name is included in the message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: failed to start SlowTicker</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L835" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:835</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the SlowTicker timer system fails to start after configuration. SlowTicker provides periodic callbacks for modules and is essential for many time-based operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: failed to start FastTicker (maybe nothing is using it?)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L839" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:839</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the FastTicker timer system fails to start. This is usually not critical as it may simply mean no modules have attached to it. FastTicker provides high-frequency periodic callbacks.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: failed to start StepTicker</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L843" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:843</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the StepTicker (stepper motor pulse generator) fails to start. Without StepTicker, the system cannot generate step pulses for stepper motors, making motion impossible.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: failed to start ADC</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L847" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:847</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>ADC</raw> system fails to start its sampling process. Temperature sensors and other analog inputs will not be read.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: failed to create comms i/o queue</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L860" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:860</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the FreeRTOS queue for communication I/O cannot be created, likely due to insufficient memory. This prevents buffering of incoming commands from <raw>USB</raw>/<raw>UART</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Insufficient work area to run program</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L55" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:55</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the disk I/O test program doesn&#039;t have enough buffer space allocated to perform the tests. The buffer must be at least <raw>FF_MAX_SS</raw> + 4 bytes.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed to create dispatch queue</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/libs/MessageQueue.cpp#L14" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MessageQueue.cpp:14</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during system initialization when the FreeRTOS queue creation for the message dispatch system fails. This is a critical error that indicates the system has run out of memory or heap space to allocate the queue. The queue is used to dispatch commands from multiple sources (<raw>USB</raw> serial, <raw>UART</raw> serial, Network, SDCard player thread) to the command processor.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>stepticker is not accurate</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/StepTicker.cpp#L61" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>StepTicker.cpp:61</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the timer setup completes but the actual frequency achieved doesn&#039;t match the requested frequency. The `permod` value indicates the deviation. This could affect motion accuracy but is not fatal. The system continues to run but step timing may not be perfectly accurate.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cannot set stepticker frequency after it has been started</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/StepTicker.cpp#L86" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>StepTicker.cpp:86</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when code attempts to change the step ticker frequency after it has already been started. The frequency must be set during initialization only, before the ticker starts running. Attempting to change it after startup is not supported and this error prevents that invalid operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cannot set stepticker unstep delay after it has been started</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/StepTicker.cpp#L97" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>StepTicker.cpp:97</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when code attempts to change the unstep delay time after the step ticker has already been started. The unstep delay (time between step pulse and unstep pulse) must be configured during initialization before the ticker starts. This prevents runtime changes that could cause timing issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cannot set stepticker unstep delay greater than or equal to step ticker period</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/StepTicker.cpp#L105" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>StepTicker.cpp:105</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the unstep delay time is configured to be greater than or equal to the step ticker period. The unstep pulse must occur within the step ticker period, so the delay must be less than the period. This prevents invalid timing configurations that would cause the unstep pulse to occur after the next step pulse.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SHORT to ground on channel A</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L1076" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1076</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the <raw>TMC2660</raw> driver detects a short circuit to ground on motor channel A (one of the two motor coils). This indicates a wiring problem or motor failure. The driver will shut down the affected channel to protect itself.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SHORT to ground on channel B</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L1084" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1084</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the <raw>TMC2660</raw> driver detects a short circuit to ground on motor channel B (the second motor coil). This indicates a wiring problem or motor failure. The driver will shut down the affected channel to protect itself.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Channel A seems to be unconnected</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L1094" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1094</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the <raw>TMC2660</raw> driver detects an open load (disconnected motor) on channel A while the motor is standing still. This indicates the motor may not be properly connected or has a broken wire. Note: This is only checked when the motor is not moving as it can give <raw>false</raw> positives during motion.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Channel B seems to be unconnected</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L1102" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1102</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the <raw>TMC2660</raw> driver detects an open load (disconnected motor) on channel B while the motor is standing still. This indicates the motor may not be properly connected or has a broken wire. Note: This is only checked when the motor is not moving as it can give <raw>false</raw> positives during motion.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>file.open failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L143" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:143</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when <mcode>M23</mcode> (select file for printing) fails to open the specified file. The file may not exist, may be inaccessible, or the <raw>SD</raw> card may not be mounted properly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Could not get file size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L305" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:305</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the system cannot determine the size of the G-code file being played. This prevents progress reporting but doesn&#039;t prevent the file from being played. This could indicate filesystem issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>xTaskCreate failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L317" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:317</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when FreeRTOS fails to create the player thread due to insufficient memory or system resources. This is a critical error that prevents file playback from starting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No file loaded</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L206" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:206</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when <mcode>M26</mcode> (reset print) is issued but no file is currently loaded for printing. A file must be selected with <mcode>M23</mcode> before it can be reset.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>rx not allowed while printing or busy</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/CommandShell.cpp#L1163" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CommandShell.cpp:1163</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to initiate an xmodem receive while the system is busy executing commands or printing. The system must be idle to perform file transfers.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ry not allowed while printing or busy</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/CommandShell.cpp#L1210" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CommandShell.cpp:1210</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to initiate a ymodem receive while the system is busy. File transfers require an idle system.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Hard limit was hit - $X needed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L411" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:411</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the <raw>GRBL</raw> mode equivalent of the limit switch error. The machine has hit a hard limit and requires the $X command to clear the alarm state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No strategy found to handle G%d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L313" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:313</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a G-code command (<gcode>G29</gcode>-<gcode>G32</gcode>, except <gcode>G30</gcode>) is issued but no configured strategy (leveling or calibration) can handle it. This could mean no strategy is configured or the configured strategy doesn&#039;t support that particular G-code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Only P0 and P1 supported</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L332" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:332</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a G-code probe command uses the P parameter to select a strategy, but specifies a value other than 0 (leveling) or 1 (calibration). Only these two strategy indexes are supported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>strategy #%d did not handle G%d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L336" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:336</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a specific strategy was selected with the P parameter, but that strategy didn&#039;t handle the G-code command. The strategy exists but doesn&#039;t support that particular operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Only G38.2 and G38.3 are supported</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L345" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:345</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a <gcode>G38</gcode> probe command is issued with an unsupported subcode. Only <gcode>G38</gcode>.2 (straight probe with error) and <gcode>G38</gcode>.3 (straight probe without error) are implemented. Other <gcode>G38</gcode> variants (<gcode>G38</gcode>.4, <gcode>G38</gcode>.5) are not supported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:at least one of X Y or Z must be specified</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L369" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:369</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a <gcode>G38</gcode> probe command is issued without specifying any axis to probe along. At least one of X, Y, or Z parameters must be provided.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Alarm lock</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Dispatcher.cpp#L58" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Dispatcher.cpp:58</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the system is in <raw>HALT</raw>/Alarm state and a command is issued that is not in the allowed list. In <raw>GRBL</raw> mode, this error message is shown. Only specific M-codes (like <mcode>M999</mcode>, <mcode>M105</mcode>, <mcode>M114</mcode>, <mcode>M119</mcode>) are allowed while halted. This prevents unsafe operations when the system is in an error state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Dispatcher.cpp#L85-94" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Dispatcher.cpp:85-94</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a generic error handler that reports any error set in the GCode object. The error message format depends on whether <raw>GRBL</raw> mode is enabled. After reporting the error, the system enters <raw>HALT</raw>/Alarm state. If the GCode object has an error but no error message string, it prints &quot;unknown&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid ip address: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Network.cpp#L293" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:293</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the IP address configured in the network section is not a valid IP address format. The `<raw>ipaddr_aton</raw>` function failed to parse the string.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid ip netmask: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Network.cpp#L296" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:296</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the network mask configured in the network section is not a valid netmask format. The `<raw>ipaddr_aton</raw>` function failed to parse the netmask string.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid ip gateway: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Network.cpp#L299" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:299</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the gateway IP address configured in the network section is not a valid IP address format.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-current-control: %s - invalid current</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/currentcontrol/CurrentControl.cpp#L80" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CurrentControl.cpp:80</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a current control channel is configured with an invalid (zero or negative) current value. Current must be a positive number in amps. That channel will be skipped.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>write_page: Failed to open: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L72" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:72</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs in the <raw>HTTP</raw> server when it fails to open a file for serving via <raw>HTTP</raw>. The file path is specified but the file cannot be accessed, possibly due to it not existing, permissions issues, or <raw>SD</raw> card problems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>write_page: got write error: %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L92" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:92</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>HTTP</raw> server encounters an error writing data to the network connection. The error code from <raw>netconn_write</raw> is printed. This could indicate network issues or the client disconnecting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>websocket_read: pbuf_copy_partial failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L211" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:211</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when copying data from the network buffer (pbuf) fails during WebSocket reading. This indicates a buffer management issue in the <raw>LWIP</raw> stack.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>websocket_read: WARNING FIN bit not set</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L217" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:217</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a WebSocket frame is received without the <raw>FIN</raw> (final) bit set, indicating fragmented messages. Fragmented WebSocket messages are not currently supported by this implementation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>websocket_write: error writing: %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L321" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:321</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing data to a WebSocket connection fails. The <raw>LWIP</raw> error code is printed. This could indicate network issues or the client disconnecting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>handle_incoming_websocket: base64 encode failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L348" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:348</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during WebSocket handshake when base64 encoding of the accept key fails. This is part of the WebSocket protocol upgrade process and indicates a crypto/encoding issue.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>handle_upload: failed to open file for write</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L431" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:431</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>HTTP</raw> server receives a file upload but cannot open the destination file for writing. This could be due to <raw>SD</raw> card issues, permissions, or filesystem problems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>handle_upload: failed to write to file</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L442" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:442</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing uploaded file data to the filesystem fails. This indicates <raw>SD</raw> card errors or filesystem corruption.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>handle_upload: state error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L469" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:469</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the upload handler encounters an unexpected state, indicating a protocol or state machine error in the upload process.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>parse_headers: methbuf pbuf_copy_partial failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L533" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:533</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when copying the <raw>HTTP</raw> method (<raw>GET</raw>, <raw>POST</raw>, etc.) from the network buffer fails during header parsing.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>parse_headers: reqbuf pbuf_copy_partial failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L553" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:553</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when copying the <raw>HTTP</raw> request <raw>URI</raw> from the network buffer fails during header parsing.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>parse_headers: hdrbuf pbuf_copy_partial failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L588" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:588</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when copying <raw>HTTP</raw> headers from the network buffer fails during header parsing.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>parse_headers: bad header</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L597" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:597</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when an <raw>HTTP</raw> header cannot be parsed correctly, indicating malformed <raw>HTTP</raw> requests from the client.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>http_server_netconn_serve: parse_headers failed with err: %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L617" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:617</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>HTTP</raw> header parsing fails, with the specific error code printed. This is a higher-level indication that the <raw>HTTP</raw> request could not be processed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>http_server_netconn_serve: badly formatted websocket request</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L649" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:649</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a WebSocket upgrade request is malformed or missing required headers (like the WebSocket key).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>http_server_thread: netconn_accept received error %d, shutting down</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L730" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:730</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the <raw>HTTP</raw> server fails to accept a new connection. This causes the <raw>HTTP</raw> server thread to shut down, making the web interface unavailable.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: actuator %d rate exceeds base_stepping_frequency * ..._steps_per_mm: %f, setting to %f</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L648" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:648</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when an actuator&#039;s configured maximum rate (feedrate * <raw>steps_per_mm</raw>) exceeds the base stepping frequency. The max rate is automatically reduced to a safe value. This indicates the user configured too high a max rate for the stepping frequency.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: G53 with args is not supported</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L875" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:875</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when <gcode>G53</gcode> (move in machine coordinate system) is used with arguments directly (like &quot;<gcode>G53</gcode> <raw>X10</raw>&quot;). The correct usage is &quot;<gcode>G53</gcode>&quot; followed by a separate move command like &quot;G1 <raw>X10</raw>&quot;. The direct form is not supported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid - 5 registers required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L1197" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:1197</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the setregs command doesn&#039;t provide exactly 5 register values. The <raw>TMC2660</raw> driver requires 5 register values to be set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid no registers</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L1200" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:1200</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the setregs command is called without any register values.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>shell: write_back: ERROR magic was bad</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Shell.cpp#L46" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Shell.cpp:46</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs in the network shell when the magic number check fails, indicating corrupted data or protocol error in the shell communication.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>shell: write_back: error writing</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Shell.cpp#L52" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Shell.cpp:52</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the network shell fails to write data back to the client, indicating network issues or the client disconnecting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>shell_thread: ERROR: Failed to start the timer</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Shell.cpp#L127" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Shell.cpp:127</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the shell thread fails to start its timer, which is needed for periodic operations. This indicates a system resource issue.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>shell: accept socket error: %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Shell.cpp#L183" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Shell.cpp:183</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the network shell fails to accept a new socket connection. The errno value is printed to help diagnose network issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-cart-grid: Invalid config, x_size and y_size must be defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L149" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:149</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the cartesian grid bed leveling strategy is configured but <raw>x_size</raw> and <raw>y_size</raw> parameters are not defined. These parameters define the physical bed dimensions and are required for grid leveling.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unable to save grid in only_by_two_corners mode</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L194" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:194</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to save the grid data while in &quot;<raw>only_by_two_corners</raw>&quot; mode. Grid saving is not supported in this mode.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:No grid to save</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L199" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:199</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to save grid data but no grid has been probed yet. A grid must be created via <gcode>G29</gcode> before it can be saved.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid file %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L210" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:210</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the system cannot open the grid file for writing. This could indicate <raw>SD</raw> card issues or filesystem problems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid x size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L215" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:215</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the grid X size to the file fails, indicating <raw>SD</raw> card write error or filesystem corruption.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid y size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L223" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:223</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the grid Y size to the file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write x_size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L230" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:230</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the physical bed X dimension to the grid file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write y_size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L236" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:236</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the physical bed Y dimension to the grid file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L244" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:244</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the actual grid height data to the file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unable to load grid in only_by_two_corners mode</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L257" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:257</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to load a saved grid while in &quot;<raw>only_by_two_corners</raw>&quot; mode. Grid loading is not supported in this mode.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L263" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:263</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the system cannot open the grid file for reading. The file may not exist or there could be <raw>SD</raw> card issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L271" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:271</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading the grid size from the file fails, indicating file corruption or read error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid x size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L299" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:299</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading the physical bed X dimension from the grid file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid y size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L305" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:305</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading the physical bed Y dimension from the grid file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L319" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:319</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading the actual grid height data from the file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:No grid to save</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L162" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:162</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attempting to save a grid (<gcode>M374</gcode>) that hasn&#039;t been populated with probe data yet. The grid is initialized with very large negative numbers (-1e6F) to indicate unallocated/unprobed points, and if the first element is still negative, it means no probing has been done.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid file %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L168" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:168</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the system cannot open the grid file (/sd/delta.grid) for writing. This typically happens when the <raw>SD</raw> card is not mounted, is write-protected, or there&#039;s a filesystem error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L173" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:173</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the grid size parameter to the file fails. This could happen due to <raw>SD</raw> card errors, disk full, or hardware issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid radius</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L179" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:179</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the grid radius parameter to the file fails, similar to the grid size write error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L187" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:187</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the grid data points to the file fails during the save operation. This happens if any of the grid point values cannot be written to disk.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L201" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:201</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attempting to load a grid file (<gcode>M375</gcode>) that doesn&#039;t exist or cannot be opened for reading from the <raw>SD</raw> card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L209" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:209</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading the grid size from the saved file fails, typically due to a corrupted file or <raw>SD</raw> card read error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid radius</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L221" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:221</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading the grid radius from the saved file fails, similar to the grid size read error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L234" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:234</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading grid point data from the saved file fails, typically due to file corruption or incomplete file.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Finding bed failed, check the max_travel and initial height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L450" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:450</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the initial bed-finding operation fails during grid probing. This typically happens when the probe doesn&#039;t trigger within the <raw>max_travel</raw> distance, indicating either incorrect settings or a malfunctioning probe.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Arguments P, X, Y are required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ThreePointStrategy.cpp#L174" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:174</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when using <gcode>M557</gcode> to set probe points without providing all required parameters. The command requires P (point index <raw>0-2</raw>), X (x coordinate), and Y (y coordinate) arguments.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>// WARNING: Autopid did not resolve within %d cycles, these results are probably innacurate</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/PID_Autotuner.cpp#L98" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>PID_Autotuner.cpp:98</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when <raw>PID</raw> autotuning doesn&#039;t stabilize within the requested number of heating/cooling cycles (default 8). The results may be inaccurate and should be verified.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: negative coefficient in calculate_steinhart_hart_coefficients. Something may be wrong with the measurements</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L221" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:221</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when calculating Steinhart-Hart coefficients from temperature/resistance pairs results in a negative C coefficient, which is physically incorrect. This usually indicates errors in the input measurements. The code corrects it by using the absolute value.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: beta cannot be 0</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L234" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:234</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the beta value for thermistor calculations is 0 or negative, which would cause division by zero. Beta is required for thermistor temperature calculations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unable to properly set sensor settings, make sure you specify all required values</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L334" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:334</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when using <mcode>M305</mcode> to set sensor-specific optional parameters fails. This happens when not all required parameters for the sensor type are provided, or when invalid parameter combinations are specified.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Nothing set NOTE Usage is M143 S0 P300 where &lt;S&gt; is the hotend index and &lt;P&gt; is the maximum temp to set</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L370" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:370</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This informational message occurs when using <mcode>M143</mcode> to set maximum temperature without providing the P parameter. It reminds the user of the correct usage.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ignored while in ALARM state</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/laser/Laser.cpp#L136" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Laser.cpp:136</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This message occurs when trying to manually fire the laser while the system is in <raw>ALARM</raw>/<raw>HALT</raw> state. The command is ignored for safety.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not supported compiler type</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_43xx.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Duplicate of the same error from <raw>config_43xx</raw>/<raw>cmsis_43xx</raw>.h. Triggered when using an unsupported compiler.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cmsis_43xx.h should not be included directly use cmsis.h instead</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_43xx_m0sub.h#L36" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx_m0sub.h:36</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs in the M0 subsystem variant of the <raw>CMSIS</raw> header. Like the other variants, this header should only be included through <raw>cmsis.h</raw>, not directly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not supported compiler type</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_43xx_m0sub.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx_m0sub.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when compiling the M0 subsystem code with an unsupported compiler type.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CORE_M3 should be defined as part of your compiler define list</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc18xx.h#L41" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc18xx.h:41</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the second part of the error message providing guidance on how to fix the missing <raw>CORE_M3</raw> definition. The developer should add -<raw>DCORE_M3</raw> to their compiler flags or Makefile.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CHIP_LPC18XX is not defined!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc18xx.h#L46" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc18xx.h:46</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the second part of the error message indicating that <raw>CHIP_LPC18XX</raw> must be defined when using the <raw>LPC18XX</raw> chip headers. The developer should add -<raw>DCHIP_LPC18XX</raw> to their compiler flags.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CORE_M4 or CORE_M0 should be defined as part of your compiler define list</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc43xx.h#L41" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc43xx.h:41</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the second part of the error providing guidance on fixing the missing core definition. The developer should add either -<raw>DCORE_M4</raw> or -<raw>DCORE_M0</raw> to their compiler flags depending on which processor they are targeting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CHIP_LPC43XX is not defined!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc43xx.h#L46" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc43xx.h:46</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the second part of the error message requiring <raw>CHIP_LPC43XX</raw> to be defined. The developer should add -<raw>DCHIP_LPC43XX</raw> to their compiler flags when building for the <raw>LPC43XX</raw> chip.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cmsis_43xx.h should not be included directly use cmsis.h instead</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_43xx_m0app.h#L36" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx_m0app.h:36</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when <raw>cmsis_43xx_m0app</raw>.h (the M0 application processor variant) is included directly instead of through <raw>cmsis.h</raw>. The error message says &quot;<raw>cmsis_43xx</raw>.h&quot; but this applies to all the <raw>LPC43XX</raw> <raw>CMSIS</raw> variants including the <raw>M0APP</raw> variant.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not supported compiler type</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_43xx_m0app.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx_m0app.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when compiling the M0 application processor code with an unsupported compiler type. Only recognized compilers (<raw>ARM</raw>, <raw>GCC</raw>, <raw>IAR</raw>, etc.) are supported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L116" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:116</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when using <raw>IAR</raw> Compiler with <raw>FPU</raw> enabled for <raw>Cortex</raw>-M3. Same issue as <raw>ARM</raw> Compiler - M3 has no <raw>FPU</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L121" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:121</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when using Texas Instruments <raw>TMS470</raw> compiler with <raw>VFP</raw> (Vector Floating Point) support enabled for <raw>Cortex</raw>-M3. The M3 core lacks hardware <raw>FPU</raw> support.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L126" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:126</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when using <raw>GCC</raw> with hardware <raw>FPU</raw> code generation for <raw>Cortex</raw>-M3. The check ensures <raw>VFP</raw> is enabled and software floating point is not explicitly selected.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__CM3_REV not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L150" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:150</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the <raw>Cortex</raw>-M3 revision number is not defined in the device header. A default value of <raw>0x0200</raw> (revision 2) is used, which may not match the actual silicon.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__MPU_PRESENT not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L155" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:155</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when __MPU_PRESENT (Memory Protection Unit presence flag) is not defined. The default value of 0 (no <raw>MPU</raw>) is used. Some <raw>Cortex</raw>-M3 variants include an <raw>MPU</raw>, so this may be incorrect.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__NVIC_PRIO_BITS not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L160" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:160</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the number of <raw>NVIC</raw> priority bits is not defined. The default of 4 bits (16 priority levels) is used, which is typical for <raw>Cortex</raw>-M3 but may vary by vendor implementation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L112,124,136,148" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:112,124,136,148</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> These warnings occur in <raw>Cortex</raw>-M4 headers when <raw>FPU</raw> code generation is enabled but __FPU_PRESENT is set to 0. Unlike <raw>Cortex</raw>-M3, the M4 can optionally include an <raw>FPU</raw>, so this warning alerts when the device configuration indicates no <raw>FPU</raw> but the compiler is generating <raw>FPU</raw> instructions. This appears for <raw>ARM</raw> Compiler (line 112), <raw>IAR</raw> (line 124), TI (line 136), and <raw>GCC</raw> (line 148).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__CM4_REV not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L184" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:184</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Warning when <raw>Cortex</raw>-M4 revision number is not defined. Default <raw>0x0000</raw> is used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__FPU_PRESENT not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L189" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:189</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Warning when <raw>FPU</raw> presence flag is not defined for <raw>Cortex</raw>-M4. Since M4 can have optional <raw>FPU</raw>, this is an important configuration parameter. Default of 0 (no <raw>FPU</raw>) is used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__MPU_PRESENT not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L194" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:194</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Warning when Memory Protection Unit presence is not defined for <raw>Cortex</raw>-M4. Default of 0 (no <raw>MPU</raw>) is used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__NVIC_PRIO_BITS not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L199" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:199</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Warning when <raw>NVIC</raw> priority bits count is not defined for <raw>Cortex</raw>-M4. Default of 4 bits is used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Buffer error.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L83" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:83</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_BUF</raw> (-2) error code. It indicates a problem with network buffers, such as buffer overflow, underflow, or corruption.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Timeout.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L84" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:84</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_TIMEOUT</raw> (-3) error code. It indicates that a network operation timed out waiting for a response or completion.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Routing problem.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L85" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:85</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_RTE</raw> (-4) error code. It indicates that the network stack cannot find a route to the destination address.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Operation in progress.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L86" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:86</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_INPROGRESS</raw> (-5) error code. It indicates that an asynchronous operation is still in progress and has not yet completed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Illegal value.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L87" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:87</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_VAL</raw> (-6) error code. It indicates that an illegal or invalid value was passed to a function, such as an out-of-range parameter.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Operation would block.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L88" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:88</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_WOULDBLOCK</raw> (-7) error code. It indicates that the operation cannot complete immediately and would block waiting for resources or completion. This is typically used in non-blocking socket operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Address in use.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L89" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:89</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_USE</raw> (-8) error code. It indicates that the requested address (IP and/or port) is already in use by another connection or socket.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Already connecting.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L90" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:90</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_ALREADY</raw> (-9) error code. It indicates that a connection is already in progress and cannot be initiated again.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Already connected.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L91" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:91</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_ISCONN</raw> (-10) error code. It indicates that the socket/connection is already established and the requested operation cannot be performed on an already-connected socket.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not connected.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L92" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:92</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_CONN</raw> (-11) error code. It indicates that the socket is not connected and the requested operation requires an active connection.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Connection aborted.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L94" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:94</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_ABRT</raw> (-13) error code. It indicates that the connection was aborted, typically by the local application or stack due to an error condition.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Connection reset.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L95" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:95</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_RST</raw> (-14) error code. It indicates that the connection was reset by the remote peer, typically via a <raw>TCP</raw> <raw>RST</raw> packet.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Connection closed.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L96" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:96</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_CLSD</raw> (-15) error code. It indicates that the connection has been closed, either gracefully by the remote peer or locally.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Illegal argument.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L97" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:97</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_ARG</raw> (-16) error code. It indicates that an illegal or invalid argument was passed to a function.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unknown error.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L110" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:110</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when <raw>lwip_strerr</raw>() is called with an error code that is out of range (positive or beyond the known error codes). It indicates an undefined or unexpected error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Buffer error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/err.h#L59" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.h:59</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a lwIP error code definition (<raw>ERR_BUF</raw> = -2) indicating issues with network packet buffers, such as buffer too small, buffer unavailable, or buffer corruption.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Routing problem</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/err.h#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.h:63</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a lwIP error code definition (<raw>ERR_RTE</raw> = -4) indicating network routing failures. This error occurs when the network stack cannot find a route to the destination address or when the routing table is misconfigured.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Illegal value</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/err.h#L67" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.h:67</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a lwIP error code definition (<raw>ERR_VAL</raw> = -6) indicating invalid parameter values passed to network functions. This error occurs when a function receives a parameter that is out of range or inappropriate for the requested operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Low-level netif error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/err.h#L79" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.h:79</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a lwIP error code definition (<raw>ERR_IF</raw> = -12) indicating low-level network interface errors. This error occurs when there are hardware-level issues with the network interface, such as driver errors or interface not ready.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>I/O error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L52" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:52</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for I/O errors. This error occurs when read/write operations to hardware devices fail due to hardware problems or device unavailability.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Exec format error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L55" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:55</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for executable format errors. Not typically used in embedded contexts but defined for <raw>POSIX</raw> compatibility.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad file number</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L56" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:56</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for invalid file descriptor. This error occurs when operations are performed on an invalid or closed file descriptor or socket.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad address</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L61" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:61</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for bad memory address. This error occurs when a pointer passed to a function points to invalid memory.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid argument</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L69" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:69</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for invalid argument. This is one of the most common errors, occurring when function parameters are invalid, out of range, or inappropriate for the requested operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid exchange</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L99" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:99</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for invalid exchange. This is a Linux-specific error code not commonly used in embedded systems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid request descriptor</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L100" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:100</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for invalid request descriptor. This is a Linux-specific error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid request code</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L103" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:103</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for invalid request code. This is a Linux-specific error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid slot</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L104" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:104</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for invalid slot. This is a Linux-specific error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad font file format</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L108" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:108</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for bad font file format. Not relevant in embedded firmware context but defined for <raw>POSIX</raw> compatibility.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Advertise error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L117" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:117</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for <raw>RFS</raw> (Remote File Sharing) advertise error. Linux-specific error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Srmount error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L118" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:118</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for <raw>RFS</raw> srmount error. Linux-specific error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Communication error on send</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L119" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:119</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for communication errors during send operations. This error occurs when data transmission fails due to communication protocol issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Protocol error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L120" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:120</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for protocol errors. This error occurs when there are violations of communication protocol specifications or unexpected protocol states.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>RFS specific error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L122" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:122</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for Remote File Sharing specific error. Linux-specific error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>File descriptor in bad state</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L126" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:126</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for file descriptor in bad state. This error occurs when operations are attempted on a file descriptor that is in an invalid state for that operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Accessing a corrupted shared library</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L129" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:129</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for corrupted shared library access. Not relevant in embedded firmware but defined for <raw>POSIX</raw> compatibility.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Cannot exec a shared library directly</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L132" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:132</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for attempting to execute a shared library directly. Not relevant in embedded firmware.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Streams pipe error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L135" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:135</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for <raw>STREAMS</raw> pipe errors. This is for System V <raw>STREAMS</raw>, not commonly used in embedded systems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Protocol wrong type for socket</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L140" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:140</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for protocol type mismatch. This error occurs when attempting to use a protocol with a socket type that doesn&#039;t support it (e.g., using <raw>TCP</raw> protocol with a datagram socket).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Cannot assign requested address</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L148" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:148</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for address assignment failures. This error occurs when attempting to bind to an IP address that is not available on any local network interface.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Remote I/O error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L170" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:170</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for remote I/O errors. This error occurs when I/O operations to remote systems fail.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Checksum error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L69" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:69</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for network packet checksum errors. This tracks packets that have invalid checksums, indicating corruption during transmission.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid length error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L70" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:70</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for packets with invalid length fields. This tracks packets where the length field doesn&#039;t match the actual packet size or is out of valid range.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Routing error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L72" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:72</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for routing errors. This tracks packets that cannot be routed to their destination due to missing routes or routing table issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Protocol error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L73" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:73</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for protocol-level errors. This tracks packets with protocol violations or unexpected protocol states.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error in options</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L74" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:74</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for errors in protocol options (e.g., IP options, <raw>TCP</raw> options). This tracks packets with malformed or invalid option fields.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Misc error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L75" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:75</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for miscellaneous errors that don&#039;t fit into other categories. This is a catch-all for various error conditions.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>bad checksums</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/debug.h#L54" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>debug.h:54</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Debug level comment describing the type of warnings that should be logged at the <raw>WARNING</raw> level, including bad checksums and dropped packets.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Try to post a message to an mbox - may fail if full</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/sys.h#L297" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sys.h:297</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Function documentation indicating that <raw>sys_mbox_trypost</raw>() may fail if the mailbox is full, returning <raw>ERR_MEM</raw>. This is used for non-blocking message posting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>An error code if there has been an error accepting</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/tcp.h#L66" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>tcp.h:66</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>TCP</raw> accept callback parameter documentation. The err parameter indicates if there was an error accepting the new connection. Special note about only returning <raw>ERR_ABRT</raw> if <raw>tcp_abort</raw> was called.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>An error code if there has been an error receiving</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/tcp.h#L78" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>tcp.h:78</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>TCP</raw> receive callback parameter documentation. The err parameter indicates if there was an error receiving data. Special note about only returning <raw>ERR_ABRT</raw> if <raw>tcp_abort</raw> was called.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error code to indicate why the pcb has been closed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/tcp.h#L116" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>tcp.h:116</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>TCP</raw> error callback parameter documentation. The err parameter explains why the connection was closed (<raw>ERR_ABRT</raw> for aborted, <raw>ERR_RST</raw> for reset).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>When a connection attempt fails, the error callback is currently called!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/tcp.h#L132" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>tcp.h:132</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Documentation note indicating that when <raw>tcp_connect</raw>() fails, the error callback (not connected callback) is invoked. This is important for proper error handling in <raw>TCP</raw> client code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>tcp_close failed to enqueue the FIN</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/tcp.h#L255" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>tcp.h:255</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>TCP</raw> flag definition comment explaining that <raw>TF_CLOSEPEND</raw> indicates <raw>tcp_close</raw>() couldn&#039;t enqueue the <raw>FIN</raw> packet and will retry in the <raw>TCP</raw> timer. This happens when memory is low.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>authentication failure</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp.h#L93-94" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp.h:93-94</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> generic trap definition for authentication failures. This trap is sent when <raw>SNMP</raw> authentication fails (wrong community string or credentials).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unknown error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/smtp.h#L19" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>smtp.h:19</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SMTP</raw> result code for unknown errors during email sending. This is a catch-all error when the specific failure reason cannot be determined.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Connection to server failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/smtp.h#L21-23" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>smtp.h:21-23</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SMTP</raw> result code indicating that the <raw>TCP</raw> connection to the mail server could not be established (server unreachable, refused connection, or network down).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed to resolve server hostname</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/smtp.h#L23" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>smtp.h:23</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SMTP</raw> result code indicating <raw>DNS</raw> resolution failure for the mail server hostname. This occurs when the <raw>DNS</raw> lookup cannot resolve the mail server name to an IP address.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error codes predefined by SNMP prot.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L101" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:101</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Comment introducing the <raw>SNMP</raw> protocol error codes enumeration. These are standard error codes defined by the <raw>SNMP</raw> protocol specification.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_NOERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L103" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:103</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating no error (success). This is the standard success return value for <raw>SNMP</raw> operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_GENERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L110" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:110</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> general error code (5) for errors that don&#039;t fit other categories. This is used when a specific error type cannot be determined.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_WRONGTYPE</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L112" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:112</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating wrong data type. This error occurs when <raw>SET</raw> operations specify a value with incorrect data type for the <raw>OID</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_WRONGLENGTH</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L113" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:113</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating wrong length for the value. This error occurs when <raw>SET</raw> operations specify a value with incorrect length for the <raw>OID</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_WRONGENCODING</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L114" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:114</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating wrong encoding. This error occurs when the value encoding doesn&#039;t match the expected format for the <raw>OID</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_WRONGVALUE</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L115" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:115</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating wrong value. This error occurs when <raw>SET</raw> operations specify a value that is out of range or inappropriate for the <raw>OID</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_COMMITFAILED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L119" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:119</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating commit operation failed. This error occurs during multi-phase <raw>SET</raw> operations when the commit phase fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_UNDOFAILED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L120" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:120</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating undo operation failed. This error occurs during multi-phase <raw>SET</raw> operations when the undo/rollback phase fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>inbound packets which were chosen to be discarded even though no errors had</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L195-196" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:195-196</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>MIB</raw>-II statistics documentation describing ifindiscards counter. This tracks packets discarded intentionally even when valid, typically due to buffer exhaustion.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>For packet-oriented interfaces, the number of inbound packets that contained errors</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L199-203" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:199-203</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>MIB</raw>-II statistics documentation describing ifinerrors counter. This tracks inbound packets/frames that had errors preventing delivery to higher protocol layers.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>The number of outbound packets which were chosen to be discarded even though no errors had</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L221-222" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:221-222</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>MIB</raw>-II statistics documentation describing ifoutdiscards counter. This tracks outbound packets discarded intentionally even when valid, typically due to buffer or resource constraints.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>because of errors</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L226-228" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:226-228</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>MIB</raw>-II statistics documentation describing ifouterrors counter. This tracks outbound packets/frames that could not be transmitted due to errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed DAD test, not valid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/ip6_addr.h#L295" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ip6_addr.h:295</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> IPv6 address state definition indicating the address failed Duplicate Address Detection (<raw>DAD</raw>) and cannot be used. This occurs when another host on the network is already using the same IPv6 address.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IPv6 zone check failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/ip6_zone.h#L281" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ip6_zone.h:281</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Assertion macro to verify IPv6 address zone validity. This check fails if a scoped IPv6 address (link-local, site-local) doesn&#039;t have a zone identifier when required, or has one when not appropriate.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IPv6 netif zone check failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/ip6_zone.h#L285" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ip6_zone.h:285</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Assertion macro to verify IPv6 address zone matches the network interface. This check fails if a scoped IPv6 address has a zone that doesn&#039;t correspond to the given netif.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>show error pages when parsing a request fails</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/httpd_opts.h#L232" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd_opts.h:232</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Configuration option to enable error page generation in the <raw>HTTP</raw> server when request parsing fails. When disabled, the server just closes the connection on parse errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unknown error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/http_client.h#L77" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>http_client.h:77</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>HTTP</raw> client result code for unknown errors. This is a catch-all error when the specific failure reason cannot be determined during <raw>HTTP</raw> client operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Connection to server failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/http_client.h#L79" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>http_client.h:79</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>HTTP</raw> client result code indicating <raw>TCP</raw> connection to the <raw>HTTP</raw> server failed (server unreachable, refused connection, or network down).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed to resolve server hostname</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/http_client.h#L81" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>http_client.h:81</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>HTTP</raw> client result code indicating <raw>DNS</raw> resolution failure for the server hostname. This occurs when the <raw>DNS</raw> lookup cannot resolve the server name to an IP address.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Server responded with an error code</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/http_client.h#L87" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>http_client.h:87</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>HTTP</raw> client result code indicating the server returned an <raw>HTTP</raw> error status code (4xx or 5xx response codes).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Local error lead to test abort</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/lwiperf.h#L56-58" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>lwiperf.h:56-58</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> lwIPerf (network performance testing tool) result code indicating the test was aborted due to a local error condition.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Data check error lead to test abort</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/lwiperf.h#L59" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>lwiperf.h:59</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> lwIPerf result code indicating the test was aborted due to data verification errors (received data doesn&#039;t match expected pattern).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Transmit error lead to test abort</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/lwiperf.h#L60-61" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>lwiperf.h:60-61</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> lwIPerf result code indicating the test was aborted due to transmission errors (failure to send data).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ppp_ierrors</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L181" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:181</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> statistics structure member tracking receive errors. This counter increments for various <raw>PPP</raw> layer receive errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ppp_oerrors</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L184" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:184</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> statistics structure member tracking transmit errors. This counter increments for various <raw>PPP</raw> layer transmission errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>vjs_errorin</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L195" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:195</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Van Jacobson header compression statistics member tracking inbound packets with unknown type. This indicates malformed or corrupted compressed headers.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>inbound packets tossed because of error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L196" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:196</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Van Jacobson header compression statistics member tracking packets discarded due to decompression errors or other processing failures.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ppp_error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L621" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:621</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> logging function declaration for error messages. This function is used throughout the <raw>PPP</raw> stack to log error-level messages.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>log an error message and die(1)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L622" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:622</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> logging function declaration for fatal errors. This function logs an error message and terminates the <raw>PPP</raw> connection or process. Used for unrecoverable errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>peer failed to authenticate itself</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L565" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:565</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> authentication function comment. This callback is invoked when the remote peer fails authentication (wrong username/password).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>we failed to authenticate ourselves</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L570" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:570</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> authentication function comment. This callback is invoked when we (the local side) fail to authenticate to the remote peer.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Called when link failed to setup</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L405" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:405</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> function comment indicating this callback is invoked when the <raw>PPP</raw> link establishment fails (<raw>LCP</raw> negotiation failure, authentication failure, etc.).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: GPIO%d[%d] has already been allocated</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/Pin.cpp#L462" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Pin.cpp:462</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning is displayed when attempting to allocate a <raw>GPIO</raw> pin that has already been allocated to another function. The system uses a bitset to track which <raw>GPIO</raw> port/pin combinations are in use to prevent conflicts. This occurs when the `<raw>set_allocated</raw>()` function returns <raw>false</raw>, indicating the pin is already in use.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: PLL1 is notr sourced by xtal</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/get-clk.cpp#L14" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>get-clk.cpp:14</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning (note the typo &quot;notr&quot; instead of &quot;not&quot;) occurs when <raw>PLL1</raw> is not sourced by the crystal oscillator (xtal). The code checks bits <raw>24-28</raw> of the <raw>PLL1</raw> register and expects the value to be <raw>0x06</raw>, indicating crystal source. If it&#039;s not, the function returns 0 and displays this warning. This indicates an unexpected clock configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Want to handle any errors? Do it here.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/uart3_comms.c#L34" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>uart3_comms.c:34</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a comment indicating where error handling code should be added in the <raw>UART3</raw> interrupt handler. It&#039;s not an actual error message but a placeholder for developers to add custom error handling for <raw>UART</raw> errors (such as overrun, framing errors, parity errors, etc.) before the default ring buffer handler processes the data.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Want to handle any errors? Do it here.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/uart_comms.c#L64" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>uart_comms.c:64</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Same as above, but for the main <raw>UART</raw> (not <raw>UART3</raw>). This is a comment placeholder in the <raw>UART</raw> interrupt handler where custom error handling code should be added if needed. The comment appears before the default ring buffer handler is called.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cannot call any RTOS stuff from this IRQ</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/i2c.cpp#L53" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>i2c.cpp:53</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a comment explaining that the <raw>I2C</raw> interrupt priority is set to 1, which is higher (lower value = higher priority) than the maximum syscall interrupt priority for FreeRTOS. This means <raw>RTOS</raw> functions (like semaphores, queues, task notifications) cannot be safely called from within this <raw>ISR</raw> because it can preempt the <raw>RTOS</raw> itself. It&#039;s a warning to developers not to use FreeRTOS <raw>API</raw> calls in this interrupt handler.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cannot call any RTOS stuff from this IRQ</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/tmr-setup.c#L78" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>tmr-setup.c:78</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Similar to the <raw>I2C</raw> case above, this comment indicates that <raw>TIMER0</raw> interrupt has priority 0 (highest priority), which is above the <raw>RTOS</raw> maximum syscall interrupt priority. Therefore, FreeRTOS <raw>API</raw> functions cannot be called from the <raw>TIMER0</raw> <raw>IRQ</raw> handler. The commented-out code shows that someone considered using `configLIBRARY_MAX_SYSCALL_INTERRUPT_PRIORITY<raw>-1</raw>` but chose priority 0 instead, likely for precise timing requirements.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>NOTE we cannot create these once ADC is running</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/Adc.cpp#L43" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Adc.cpp:43</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This comment warns that <raw>ADC</raw> objects cannot be created after the <raw>ADC</raw> system has started running. The constructor checks both that there&#039;s room for more instances (`ninstances &lt; Adc::<raw>num_channels</raw>`) and that the <raw>ADC</raw> is not running (`!running`). Creating <raw>ADC</raw> instances while the <raw>ADC</raw> is active could cause conflicts or undefined behavior in the interrupt handlers and sampling routines.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>we can&#039;t use interrupts in burst mode</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/Adc.cpp#L87" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Adc.cpp:87</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This comment explains a design decision: due to high <raw>IRQ</raw> overhead at 70KHz sampling rate, interrupts cannot be used with the <raw>ADC</raw> in burst mode. Instead, the <raw>ADC</raw> runs in burst mode (continuously sampling) and the values are polled by a slow timer. This avoids overwhelming the system with interrupt requests while still maintaining adequate sampling for thermistor readings.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>not_ready_error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/Adc.cpp#L265" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Adc.cpp:265</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This counter is incremented when an <raw>ADC</raw> channel is sampled but the data is not ready (<raw>ADC_DR_DONE_STAT</raw> not set) or the read operation fails. The comment notes this is primarily meaningful in polled mode (burst mode) rather than interrupt mode, since interrupt mode only fires when data is ready. This error tracking can help debug timing issues or <raw>ADC</raw> configuration problems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FATAL: CDC setup failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L372" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:372</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when <raw>USB</raw> <raw>CDC</raw> (Communications Device Class) setup fails. The <raw>USB</raw> communication interface cannot be initialized, preventing <raw>USB</raw> serial communication with the host computer.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FATAL: planner failed to initialize, out of memory?</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L817" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:817</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the motion planner cannot allocate the block queue, typically due to insufficient memory. The system cannot function without the planner and will enter error mode.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FATAL: malloc/sbrk out of memory</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L1023" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:1023</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This fatal error is sent directly to <raw>UART</raw> when the system runs out of heap memory and malloc fails. This is a FreeRTOS hook function that is called when memory allocation fails. The system cannot use printf here as that might allocate memory.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>out of memory</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/CommandShell.cpp#L1187" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CommandShell.cpp:1187</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when there is insufficient memory to initialize the xmodem transfer buffer. This is a critical error that prevents file transfers.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Assertion \&quot;%s\&quot; failed at line %d in %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/arch.h#L92" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>arch.h:92</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a lwIP assertion fails. The macro prints which assertion failed, at what line number, and in which file, then aborts the program. This is a critical error indicating a programming error or internal inconsistency in the network stack.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Out of memory error.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L82" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:82</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string is returned by <raw>lwip_strerr</raw>() when <raw>ERR_MEM</raw> (-1) error code is encountered. It indicates that the network stack has run out of memory for buffers, packets, or other dynamic allocations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Out of memory error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/err.h#L57" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.h:57</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a lwIP error code definition (<raw>ERR_MEM</raw> = -1) indicating memory allocation failures in the network stack. This error occurs when the network stack runs out of memory for buffers, control blocks, or other network-related structures.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Out of memory error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L71" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:71</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for memory allocation failures during packet processing. This tracks when the network stack cannot allocate memory for incoming packets or internal structures.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>memory allocation failures</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/debug.h#L56" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>debug.h:56</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Debug level comment describing the type of errors that should be logged at the <raw>SERIOUS</raw> level, primarily memory allocation failures.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>other error will provide a hint what went wrong, but except for assertions, no real error handling is implemented</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/sys.h#L131-132" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sys.h:131-132</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Comment indicating that mutex creation may fail but there is minimal error handling beyond assertions. Programmers should expect crashes on mutex creation failure rather than graceful degradation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Set this to 1 to call tcp_abort when tcp_close fails with memory error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/httpd_opts.h#L299" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd_opts.h:299</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Configuration option to forcibly abort <raw>TCP</raw> connections when <raw>tcp_close</raw>() fails due to memory shortage. This prevents memory exhaustion when the <raw>HTTP</raw> server has lower priority than other protocols.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Local memory error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/http_client.h#L89" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>http_client.h:89</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>HTTP</raw> client result code indicating local memory allocation failure during <raw>HTTP</raw> client operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L127" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:127</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a disk write operation fails during testing. The storage device may be write-protected, full, or experiencing hardware failures. Multiple similar error messages appear throughout the disk I/O test at different return codes (<raw>6-24</raw>).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>tmr0 setup failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/StepTicker.cpp#L57" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>StepTicker.cpp:57</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the hardware timer (<raw>TMR0</raw>) setup fails during StepTicker initialization. This is a critical error that prevents the step generation system from working. Without this timer, the stepper motors cannot be controlled. This could indicate a hardware failure or incorrect timer configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Net interface failed to initialize</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Network.cpp#L312" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:312</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the network interface fails to initialize. This could be due to hardware failure, driver issues, or <raw>LWIP</raw> stack problems. Network functionality will not be available.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Low-level netif error.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L93" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:93</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_IF</raw> (-12) error code. It indicates a low-level error in the network interface layer, such as hardware failure or driver issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unknown compiler</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/arm_math.h#L390" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>arm_math.h:390</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when the <raw>ARM</raw> math library header is compiled with an unsupported compiler. The code checks for specific compiler toolchains (__CC_ARM for <raw>ARM</raw> Compiler, __GNUC__ for <raw>GCC</raw>, __ICCARM__ for <raw>IAR</raw>) and fails if none are detected. This ensures the library is only built with tested, compatible compilers.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L131" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:131</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling for the <raw>Cortex</raw>-M3 core with the <raw>TASKING</raw> compiler configured to generate <raw>FPU</raw> (Floating Point Unit) instructions, but the target device does not have an <raw>FPU</raw>. The <raw>Cortex</raw>-M3 core does not include an <raw>FPU</raw>, so this configuration is invalid. The developer needs to disable <raw>FPU</raw> code generation or target a different core (like <raw>Cortex</raw>-M4 with <raw>FPU</raw>).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CHIP_LPC18XX or CHIP_LPC43XX must be defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip.h#L42" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip.h:42</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when neither <raw>CHIP_LPC18XX</raw> nor <raw>CHIP_LPC43XX</raw> preprocessor symbols are defined during compilation. The <raw>chip.h</raw> header needs to know which specific <raw>NXP</raw> <raw>LPC</raw> microcontroller family is being targeted to include the correct chip-specific definitions. This should be defined in the project build configuration or Makefile.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L160" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:160</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling for <raw>Cortex</raw>-M4 with the <raw>TASKING</raw> compiler configured to generate <raw>FPU</raw> instructions, but __FPU_PRESENT is set to indicate no <raw>FPU</raw> is available on the target device. This is a configuration mismatch - either the device definition needs to indicate <raw>FPU</raw> presence, or <raw>FPU</raw> code generation should be disabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>LPC43XX_CORE_M0APP or LPC43XX_CORE_M0SUB must be defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis.h#L49" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis.h:49</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling for the <raw>LPC43XX</raw> chip with <raw>CORE_M0</raw> defined, but neither <raw>LPC43XX_CORE_M0APP</raw> nor <raw>LPC43XX_CORE_M0SUB</raw> is specified. The <raw>LPC43XX</raw> has multiple <raw>Cortex</raw>-M0 cores (<raw>M0APP</raw> for application and <raw>M0SUB</raw> for subsystem), and the build system needs to know which one is being targeted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CORE_M0 or CORE_M4 must be defined for CHIP_LPC43XX</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis.h#L53" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis.h:53</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when <raw>CHIP_LPC43XX</raw> is defined but neither <raw>CORE_M0</raw> nor <raw>CORE_M4</raw> is specified. The <raw>LPC43XX</raw> is a multi-core chip with both <raw>Cortex</raw>-M4 and <raw>Cortex</raw>-M0 processors, and the compiler needs to know which core is being built for. This should be defined in the project configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No CHIP_* definition is defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when no chip family definition (like <raw>CHIP_LPC43XX</raw> or <raw>CHIP_LPC18XX</raw>) is provided. The <raw>CMSIS</raw> header files need to know which <raw>NXP</raw> microcontroller chip family is being targeted to include the correct peripheral definitions and memory maps. This must be defined in the build system.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0plus.h#L122" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0plus.h:122</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling for <raw>Cortex</raw>-M0+ core with the <raw>TASKING</raw> compiler configured to generate <raw>FPU</raw> instructions. The <raw>Cortex</raw>-M0+ core does not have an <raw>FPU</raw>, so this is an invalid configuration. The compiler&#039;s <raw>FPU</raw> code generation must be disabled for this target.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_sc300.h#L122" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_sc300.h:122</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling for SecurCore <raw>SC300</raw> core with the <raw>TASKING</raw> compiler configured to generate <raw>FPU</raw> instructions. The <raw>SC300</raw> core does not include an <raw>FPU</raw>, so this configuration is invalid. <raw>FPU</raw> code generation must be disabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cmsis_43xx.h should not be included directly use cmsis.h instead</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/config_43xx/cmsis_43xx.h#L36" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx.h:36</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when <raw>cmsis_43xx</raw>.h is included directly in user code instead of through the generic <raw>cmsis.h</raw> wrapper. The <raw>cmsis.h</raw> file provides proper chip selection and configuration logic before including the chip-specific header. Direct inclusion bypasses this logic and can cause configuration errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not supported compiler type</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/config_43xx/cmsis_43xx.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling with a compiler that is not recognized by the <raw>CMSIS</raw> headers for <raw>LPC43XX</raw>. The supported compilers are checked earlier in the file, and if none match, this error is triggered. The developer needs to use a supported compiler (<raw>ARM</raw>, <raw>GCC</raw>, <raw>IAR</raw>, etc.).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CORE_M3 is not defined for the LPC18xx architecture</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc18xx.h#L40" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc18xx.h:40</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling code for the <raw>LPC18XX</raw> chip without defining <raw>CORE_M3</raw>. The <raw>LPC18XX</raw> family exclusively uses the <raw>Cortex</raw>-M3 core, so this symbol must be defined in the build system or compiler flags. This is the first of a two-part error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>The LPC18XX Chip include path is used for this build, but</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc18xx.h#L45" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc18xx.h:45</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the first part of a two-part compile-time error that occurs when <raw>chip_lpc18xx</raw>.h is being used (indicating <raw>LPC18XX</raw> chip selection) but the <raw>CHIP_LPC18XX</raw> preprocessor symbol is not defined. This indicates a build configuration mismatch.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CORE_M4 or CORE_M0 is not defined for the LPC43xx architecture</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc43xx.h#L40" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc43xx.h:40</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling for the <raw>LPC43XX</raw> chip without specifying which core is being targeted. The <raw>LPC43XX</raw> is a dual-core chip with both <raw>Cortex</raw>-M4 and <raw>Cortex</raw>-M0 processors, so either <raw>CORE_M4</raw> or <raw>CORE_M0</raw> must be defined to indicate which core the code is being compiled for.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>The LPC43XX Chip include path is used for this build, but</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc43xx.h#L45" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc43xx.h:45</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the first part of a two-part compile-time error indicating that the <raw>LPC43XX</raw> chip headers are being used but the <raw>CHIP_LPC43XX</raw> symbol is not defined. This is a build configuration error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cmsis_18xx.h should not be included directly use cmsis.h instead</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_18xx.h#L36" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_18xx.h:36</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when user code includes <raw>cmsis_18xx</raw>.h directly instead of through the generic <raw>cmsis.h</raw> wrapper. The <raw>cmsis.h</raw> file handles chip selection and proper configuration before including chip-specific headers. Direct inclusion bypasses these safety checks.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not supported compiler type</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_18xx.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_18xx.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when attempting to compile the <raw>LPC18XX</raw> <raw>CMSIS</raw> headers with an unsupported or unrecognized compiler. The supported compilers include <raw>ARM</raw> Compiler, <raw>GCC</raw>, <raw>IAR</raw>, and others checked earlier in the file.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L107" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:107</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when using <raw>ARM</raw> Compiler (armcc) with <raw>FPU</raw> code generation enabled for a <raw>Cortex</raw>-M0 device that has no <raw>FPU</raw>. This is a warning rather than an error for this compiler, allowing the build to continue but alerting the developer to a likely performance issue (software <raw>FPU</raw> emulation will be used).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L112" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:112</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when using <raw>IAR</raw> Compiler with <raw>FPU</raw> code generation enabled for a <raw>Cortex</raw>-M0 device. Like the <raw>ARM</raw> Compiler variant, this is a warning allowing the build to proceed while alerting to the configuration issue.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L117" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:117</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when using <raw>GCC</raw> with hardware <raw>FPU</raw> code generation (__VFP_FP__ defined and __SOFTFP__ not defined) for a <raw>Cortex</raw>-M0 device. The condition checks that both hardware <raw>FPU</raw> is enabled and software floating point is not explicitly requested.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L122" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:122</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error (not warning) occurs when using <raw>TASKING</raw> compiler with <raw>FPU</raw> code generation for a <raw>Cortex</raw>-M0. Unlike other compilers which issue warnings, <raw>TASKING</raw> treats this as a hard error, preventing the build from completing.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__CM0_REV not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L141" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:141</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when __CHECK_DEVICE_DEFINES is enabled and the device header file does not define __CM0_REV (the <raw>Cortex</raw>-M0 revision number). The code provides a default value of <raw>0x0000</raw> but warns that this may not match the actual silicon revision.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__NVIC_PRIO_BITS not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L146" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:146</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when __NVIC_PRIO_BITS is not defined in the device header. This constant specifies how many bits are used for interrupt priority levels in the <raw>NVIC</raw> (Nested Vectored Interrupt Controller). The default value of 2 is used, which may not be correct for all devices.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__Vendor_SysTickConfig not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L151" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:151</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when __Vendor_SysTickConfig is not defined. This flag indicates whether the vendor provides a custom SysTick configuration function (value 1) or if the standard <raw>CMSIS</raw> function should be used (value 0). The default of 0 is used if not specified.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L111" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:111</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when using <raw>ARM</raw> Compiler with <raw>FPU</raw> code generation for a <raw>Cortex</raw>-M3 device. The <raw>Cortex</raw>-M3 core does not include an <raw>FPU</raw>, so this configuration will result in software emulation with performance penalties.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP stack can use only one of the APIs {raw, netconn}</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_opts.h#L79" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_opts.h:79</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Compile-time error check ensuring <raw>SNMP</raw> is configured to use exactly one <raw>API</raw> (either raw or netconn, not both). This prevents configuration conflicts.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP stack needs a receive API and UDP {raw, netconn}</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_opts.h#L83" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_opts.h:83</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Compile-time error check ensuring <raw>SNMP</raw> has a receive <raw>API</raw> configured (either raw or netconn). <raw>SNMP</raw> cannot function without one of these APIs enabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Board needs to define which UART to use (USE_UART[0|1|2])</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/uart_comms.c#L54" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>uart_comms.c:54</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a compile-time error that occurs when the board type and <raw>UART</raw> selection macros are not properly defined. The code requires both a board type (<raw>BOARD_BAMBINO</raw>, <raw>BOARD_MINIALPHA</raw>, or <raw>BOARD_PRIMEALPHA</raw>) and a <raw>UART</raw> selection (<raw>USE_UART0</raw>, <raw>USE_UART1</raw>, or <raw>USE_UART2</raw>) to be defined. If none of the conditional compilation branches match, this error is triggered to prevent compilation with an undefined <raw>UART</raw> configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Redlib does not support C++</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/cr_startup_lpc43xx.cpp#L34" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cr_startup_lpc43xx.cpp:34</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a compile-time error that prevents the use of Red Suite&#039;s Redlib library with C++ code. Redlib is a lightweight C library that doesn&#039;t include C++ support. This error is triggered when both `__cplusplus` (indicating C++ compilation) and `__REDLIB__` (indicating Redlib library usage) are defined. The code enforces the use of Newlib or another C++ compatible library when compiling C++ code.
    </td>
</tr>
</tbody>
</table>

<div style="margin-top: 3rem;"></div>

### All Errors (Alphabetical)

<table class="error-messages-table">
<colgroup>
    <col style="width: 33%;">
    <col style="width: 67%;">
</colgroup>
<thead>
<tr>
    <th>Error Message</th>
    <th>Description</th>
</tr>
</thead>
<tbody>
<tr>
    <td>
        <div class="error-code"><code>__CM0_REV not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L141" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:141</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when __CHECK_DEVICE_DEFINES is enabled and the device header file does not define __CM0_REV (the <raw>Cortex</raw>-M0 revision number). The code provides a default value of <raw>0x0000</raw> but warns that this may not match the actual silicon revision.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__CM3_REV not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L150" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:150</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the <raw>Cortex</raw>-M3 revision number is not defined in the device header. A default value of <raw>0x0200</raw> (revision 2) is used, which may not match the actual silicon.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__CM4_REV not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L184" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:184</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Warning when <raw>Cortex</raw>-M4 revision number is not defined. Default <raw>0x0000</raw> is used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__FPU_PRESENT not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L189" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:189</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Warning when <raw>FPU</raw> presence flag is not defined for <raw>Cortex</raw>-M4. Since M4 can have optional <raw>FPU</raw>, this is an important configuration parameter. Default of 0 (no <raw>FPU</raw>) is used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__MPU_PRESENT not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L155" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:155</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when __MPU_PRESENT (Memory Protection Unit presence flag) is not defined. The default value of 0 (no <raw>MPU</raw>) is used. Some <raw>Cortex</raw>-M3 variants include an <raw>MPU</raw>, so this may be incorrect.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__MPU_PRESENT not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L194" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:194</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Warning when Memory Protection Unit presence is not defined for <raw>Cortex</raw>-M4. Default of 0 (no <raw>MPU</raw>) is used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__NVIC_PRIO_BITS not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L160" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:160</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the number of <raw>NVIC</raw> priority bits is not defined. The default of 4 bits (16 priority levels) is used, which is typical for <raw>Cortex</raw>-M3 but may vary by vendor implementation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__NVIC_PRIO_BITS not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L199" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:199</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Warning when <raw>NVIC</raw> priority bits count is not defined for <raw>Cortex</raw>-M4. Default of 4 bits is used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__NVIC_PRIO_BITS not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L146" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:146</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when __NVIC_PRIO_BITS is not defined in the device header. This constant specifies how many bits are used for interrupt priority levels in the <raw>NVIC</raw> (Nested Vectored Interrupt Controller). The default value of 2 is used, which may not be correct for all devices.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__Vendor_SysTickConfig not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L165" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:165</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the vendor SysTick configuration flag is not defined. The default of 0 (use standard <raw>CMSIS</raw> SysTick config) is used instead of vendor-specific implementation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__Vendor_SysTickConfig not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L204" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:204</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Warning when vendor SysTick configuration flag is not defined for <raw>Cortex</raw>-M4. Default of 0 (standard config) is used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>__Vendor_SysTickConfig not defined in device header file; using default!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L151" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:151</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when __Vendor_SysTickConfig is not defined. This flag indicates whether the vendor provides a custom SysTick configuration function (value 1) or if the standard <raw>CMSIS</raw> function should be used (value 0). The default of 0 is used if not specified.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- bad filesize\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L119" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:119</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>SIZE</raw> command specifies a filesize of <raw>0</raw> or less, or the size cannot be parsed as a valid integer. The file operation is aborted and the connection returns to the normal command state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- delete failed\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:63</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned to the <raw>SFTP</raw> client when the file deletion operation fails. This can occur if the file doesn&#039;t exist, is in use, is read-only, or there are permission issues. The underlying filesystem&#039;s <raw>remove</raw>() function returned a non-zero error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- Error saving file\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L146" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:146</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when writing data to the file fails during an <raw>SFTP</raw> upload. The <raw>fwrite</raw>() function returns fewer bytes than requested, indicating a write error such as disk full, filesystem error, or I/O failure. The file is closed and the upload is aborted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- Expected size\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L108" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:108</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>SFTP</raw> client sends something other than a <raw>SIZE</raw> command after a <raw>STOR</raw> command. The protocol requires the file size to be specified before the file data is sent. If this expected <raw>SIZE</raw> command is missing or malformed, the file operation is aborted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- failed\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L85" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:85</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned to the <raw>SFTP</raw> client when opening a file for writing fails. This can occur if the filesystem is read-only, there&#039;s insufficient space, the path is invalid, or there are permission issues. This message appears for both <raw>OLD</raw> (overwrite) and <raw>APP</raw> (append) modes.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- incomplete KILL command\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L58" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:58</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned to the <raw>SFTP</raw> client when a <raw>KILL</raw> (delete file) command is sent without specifying a filename. The command requires at least 6 characters (<raw>KILL</raw> + space + filename), and anything shorter is rejected as incomplete.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- incomplete STOR command\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L72" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:72</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned to the <raw>SFTP</raw> client when a <raw>STOR</raw> (store file) command is sent without complete parameters. The command requires at least 11 characters (<raw>STOR</raw> + space + mode + space + filename), and anything shorter is rejected as incomplete.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- Only OLD|APP supported\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L96" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:96</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned to the <raw>SFTP</raw> client when a <raw>STOR</raw> command specifies a mode other than <raw>OLD</raw> (overwrite) or <raw>APP</raw> (append). The <raw>SFTP</raw> protocol supports other modes like <raw>NEW</raw>, but Smoothie&#039;s implementation only supports these two modes.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>- Unknown command\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/sftp/sftpd.cpp#L101" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sftpd.cpp:101</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned to the <raw>SFTP</raw> client when an unrecognized command is sent. The <raw>SFTP</raw> daemon only supports <raw>USER</raw>, <raw>KILL</raw>, <raw>DONE</raw>, and <raw>STOR</raw> commands. Any other command triggers this error response.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>// Failed changing switch state.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperatureswitch/TemperatureSwitch.cpp#L239" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureSwitch.cpp:239</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the temperature switch cannot change the state of its associated switch.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>// Failed to get switch state.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperatureswitch/TemperatureSwitch.cpp#L231" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureSwitch.cpp:231</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the temperature switch cannot retrieve the state of its associated switch, usually because the switch is not configured or not accessible.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>// WARNING: Autopid did not resolve within %d cycles, these results are probably innacurate</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/PID_Autotuner.cpp#L98" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>PID_Autotuner.cpp:98</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when <raw>PID</raw> autotuning doesn&#039;t stabilize within the requested number of heating/cooling cycles (default 8). The results may be inaccurate and should be verified.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>//ERROR: Delta calculation fail!  Unable to move to:</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/robot/arm_solutions/RotaryDeltaSolution.cpp#L177" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaSolution.cpp:177</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This debug error message is printed when the rotary delta kinematics calculation fails (returns status -1). This occurs when the requested cartesian position cannot be reached by the rotary delta mechanism, typically due to the position being outside the workspace or at a singularity point. The error provides detailed position information for debugging.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>//ERROR: Delta calculation fail!  Unable to move to:</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/arm_solutions/RotaryDeltaSolution.cpp#L172-178" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaSolution.cpp:172-178</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the rotary delta inverse kinematics calculation fails (returns -1), indicating the requested cartesian position is unreachable by the delta mechanism. This happens when a position is outside the robot&#039;s working envelope. The system resets actuators to home position (0,0,0) as a fallback. This error only prints when <raw>debug_flag</raw> is enabled. This indicates the user is trying to move to an impossible position given the delta geometry.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c - ERROR: Channel A seems to be unconnected!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/TMC26X/TMC26X.cpp#L1005" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1005</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>TMC26X</raw> motor driver detects that channel A appears to be open/unconnected (no load detected). This can indicate a disconnected motor wire or a motor that is not drawing current. Note: The comment indicates these can be <raw>false</raw> positives during movement.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c - ERROR: Channel B seems to be unconnected!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/TMC26X/TMC26X.cpp#L1013" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1013</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>TMC26X</raw> motor driver detects that channel B appears to be open/unconnected (no load detected). This can indicate a disconnected motor wire or a motor that is not drawing current. Note: The comment indicates these can be <raw>false</raw> positives during movement.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c - ERROR: Overtemperature Shutdown!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/TMC26X/TMC26X.cpp#L980" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:980</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>TMC26X</raw> motor driver chip is too hot and has shut down to prevent damage. The driver will not work until it cools down. This indicates a serious thermal management issue that must be addressed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c - ERROR: SHORT to ground on channel A!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/TMC26X/TMC26X.cpp#L988" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:988</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>TMC26X</raw> motor driver detects that channel A is shorted to ground. This indicates a wiring problem or motor fault that must be corrected before operation can resume.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c - ERROR: SHORT to ground on channel B!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/TMC26X/TMC26X.cpp#L996" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:996</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>TMC26X</raw> motor driver detects that channel B is shorted to ground. This indicates a wiring problem or motor fault that must be corrected before operation can resume.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c - WARNING: Overtemperature Prewarning!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/TMC26X/TMC26X.cpp#L973" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:973</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when the <raw>TMC26X</raw> motor driver chip detects that it is approaching an overtemperature condition. The chip is still working but some parameters may be degraded. Action should be taken to improve cooling before a full shutdown occurs.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c, ERROR: Channel A over current shutdown</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/DRV8711/drv8711.cpp#L344" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>drv8711.cpp:344</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>DRV8711</raw> motor driver chip detects an overcurrent condition on Channel A and has shut down that channel. This can be caused by a short circuit, wiring issue, or excessive current draw from the motor.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c, ERROR: Channel A predriver fault</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/DRV8711/drv8711.cpp#L361" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>drv8711.cpp:361</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>DRV8711</raw> motor driver chip detects a fault in the Channel A predriver circuitry. This typically indicates a hardware fault in the driver chip or associated circuitry.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c, ERROR: Channel B over current shutdown</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/DRV8711/drv8711.cpp#L353" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>drv8711.cpp:353</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>DRV8711</raw> motor driver chip detects an overcurrent condition on Channel B and has shut down that channel. This can be caused by a short circuit, wiring issue, or excessive current draw from the motor.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c, ERROR: Channel B predriver fault</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/DRV8711/drv8711.cpp#L370" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>drv8711.cpp:370</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>DRV8711</raw> motor driver chip detects a fault in the Channel B predriver circuitry. This typically indicates a hardware fault in the driver chip or associated circuitry.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%c, ERROR: Overtemperature shutdown</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/drivers/DRV8711/drv8711.cpp#L335" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>drv8711.cpp:335</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>DRV8711</raw> motor driver chip detects an overtemperature condition and has shut down to protect itself. The error is only reported once until the condition clears. This indicates the driver is too hot and cooling is needed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%s is not a known switch device</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1013" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1013</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to set the state of a switch device that is not recognized or configured. This is reported after attempting to set the switch value and having the operation fail.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%s is not a known temperature device</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L814" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:814</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to get temperature for a device name that is not recognized or not configured. The device name must match a configured temperature control module (e.g., &quot;hotend&quot;, &quot;bed&quot;).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>%s is not a known temperature device</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L916" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:916</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to set temperature for a device name that is not recognized or not configured. The device name must match a configured temperature control module.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Accessing a corrupted shared library</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L129" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:129</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for corrupted shared library access. Not relevant in embedded firmware but defined for <raw>POSIX</raw> compatibility.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC channel %u is outside range available to MBED pins.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L156" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:156</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is printed to stderr when attempting to convert an <raw>ADC</raw> channel number to a pin name, but the channel number is outside the valid range of <raw>0-5</raw>. The <raw>LPC1768</raw> only has 6 <raw>ADC</raw> channels available on the mbed pinout (p15-p20). Despite the error, the function still returns a value using a bitmask to prevent array out-of-bounds access.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC channel %u is outside range available to MBED pins.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L165" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:165</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Similar to the previous error, this is displayed when converting <raw>ADC</raw> channel numbers to pin numbers and the channel is outside the valid range of <raw>0-5</raw>. This validation prevents access to non-existent <raw>ADC</raw> channels.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC pin mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/analogin_api.c#L76" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>analogin_api.c:76</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when attempting to initialize an <raw>ADC</raw> on a pin that doesn&#039;t support <raw>ADC</raw> functionality. This occurs when an invalid pin is passed to the analog input initialization.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC Warning: Actual ADC sample rate of %u which is above %u limit</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:63</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning is issued when the actual <raw>ADC</raw> sample rate exceeds the maximum recommended rate (<raw>MAX_ADC_CLOCK</raw> which is 13MHz, resulting in about 203kHz sample rate). Operating above this rate may result in inaccurate <raw>ADC</raw> readings. The warning includes both the actual rate and the maximum allowed rate.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC Warning: ADC CCLK clock divider must be 1, 2, 4 or 8. %u supplied.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L43" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:43</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning is displayed when the <raw>ADC</raw> is initialized with an invalid clock divider value. The LPC17xx <raw>ADC</raw> only supports clock dividers of 1, 2, 4, or 8. If any other value is provided, the system warns the user and defaults to using a divider of 1. This ensures the <raw>ADC</raw> continues to function even with incorrect configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC Warning: Clock division is %u which is above 255 limit. Re-Setting at limit.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L53" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:53</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when the calculated <raw>ADC</raw> clock division value exceeds the maximum allowed value of 255 (<raw>0xFF</raw>). The LPC17xx <raw>ADC</raw> has an 8-bit clock divider field, so values above 255 cannot be used. The system clamps the value to 255 to prevent overflow and ensures the <raw>ADC</raw> operates at a valid (though potentially slower than requested) rate.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC Warning: Clock division is 0. Re-Setting to 1.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L57" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:57</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning is displayed when the calculated <raw>ADC</raw> clock divider is 0, which would be invalid (division by zero in the hardware). This can occur if the requested sample rate is extremely high relative to the peripheral clock. The system corrects this by setting the divider to the minimum valid value of 1.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC Warning: Maximum recommended sample rate is %u</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L66" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:66</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a follow-up to the previous warning, informing the user of the maximum recommended sample rate based on the current clock configuration. This helps users adjust their configuration to stay within safe operating parameters for accurate <raw>ADC</raw> readings.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ADC Warning. startmode is %u. Must be 0 for burst mode.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L298" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:298</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning is issued when attempting to enable burst mode while the <raw>ADC</raw> startmode is not set to 0. In burst mode, the <raw>ADC</raw> continuously samples all enabled channels. However, burst mode is incompatible with other start modes (edge-triggered, etc.). The warning alerts the user to this configuration conflict, though burst mode is still enabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Address in use.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L89" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:89</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_USE</raw> (-8) error code. It indicates that the requested address (IP and/or port) is already in use by another connection or socket.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Advertise error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L117" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:117</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for <raw>RFS</raw> (Remote File Sharing) advertise error. Linux-specific error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Abort during cycle</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBSerial/USBSerial.cpp#L308" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>USBSerial.cpp:308</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the user sends a halt command (Ctrl+X, <raw>ASCII</raw> <raw>0x18</raw>) during <raw>GRBL</raw> mode operation. It indicates that the current machining cycle has been aborted. This is sent to the <raw>USB</raw> serial port to inform the host that an emergency stop has been triggered.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Abort during cycle</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L316" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:316</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This alarm is triggered when the user sends a Ctrl+X (<raw>ASCII</raw> 24) character, which is the emergency stop command. It halts all motion and operations immediately. This is a safety feature for aborting potentially dangerous operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Abort during cycle\r\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/telnetd/telnetd.cpp#L215" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>telnetd.cpp:215</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error message is displayed when the user presses <raw>CTRL</raw>-X in <raw>GRBL</raw> mode to halt the system. It indicates that an emergency stop has been triggered during a motion cycle. The message follows <raw>GRBL</raw>-compatible alarm formatting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Hard limit was hit - $X needed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L411" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:411</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the <raw>GRBL</raw> mode equivalent of the limit switch error. The machine has hit a hard limit and requires the $X command to clear the alarm state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Homing fail</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L899" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:899</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is the <raw>GRBL</raw>-mode version of the homing failure error. Same meaning as the previous error but formatted for <raw>GRBL</raw> compatibility.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Homing fail</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L753" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:753</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>GRBL</raw> mode version of the homing cycle failed error. The system enters alarm state and homing must be restarted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Kill button pressed - reset, $X or M999 to clear HALT</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/killbutton/KillButton.cpp#L62" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>KillButton.cpp:62</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This alarm is triggered when the kill/emergency stop button is pressed. The system immediately halts all motion and requires the user to reset the system or use the $X (unlock) or <mcode>M999</mcode> (reset) commands to clear the halt state and resume operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Probe fail</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L488" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:488</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This critical error occurs during <gcode>G38</gcode>.2 or <gcode>G38</gcode>.4 probe operations when the probe is not triggered. These subcodes are &quot;error&quot; versions that halt the system if probing fails. The system enters <raw>HALT</raw> state and requires reset or <mcode>M999</mcode>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ALARM: Probe fail</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L460" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:460</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical alarm occurs when a <gcode>G38</gcode>.2 straight probe command completes without triggering the probe. <gcode>G38</gcode>.2 is the &quot;with error&quot; variant, so failing to trigger is an error condition. This puts the system into halt/alarm state and requires reset.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Already connected.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L91" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:91</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_ISCONN</raw> (-10) error code. It indicates that the socket/connection is already established and the requested operation cannot be performed on an already-connected socket.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Already connecting.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L90" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:90</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_ALREADY</raw> (-9) error code. It indicates that a connection is already in progress and cannot be initiated again.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>An error code if there has been an error accepting</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/tcp.h#L66" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>tcp.h:66</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>TCP</raw> accept callback parameter documentation. The err parameter indicates if there was an error accepting the new connection. Special note about only returning <raw>ERR_ABRT</raw> if <raw>tcp_abort</raw> was called.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>An error code if there has been an error receiving</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/tcp.h#L78" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>tcp.h:78</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>TCP</raw> receive callback parameter documentation. The err parameter indicates if there was an error receiving data. Special note about only returning <raw>ERR_ABRT</raw> if <raw>tcp_abort</raw> was called.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Assertion \&quot;%s\&quot; failed at line %d in %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/arch.h#L92" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>arch.h:92</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a lwIP assertion fails. The macro prints which assertion failed, at what line number, and in which file, then aborts the program. This is a critical error indicating a programming error or internal inconsistency in the network stack.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Attemt to read beyond end of disk! Read LBA %lu &gt; Disk LBAs %lu</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/USBMSD.cpp#L645" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>USBMSD.cpp:645</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>USB</raw> Mass Storage Device receives a read request for a Logical Block Address (<raw>LBA</raw>) that exceeds the total block count of the disk. This typically happens if the host system has incorrect information about the disk size, or if there&#039;s a communication error. Note: &quot;Attemt&quot; is a typo for &quot;Attempt&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>authentication failure</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp.h#L93-94" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp.h:93-94</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> generic trap definition for authentication failures. This trap is sent when <raw>SNMP</raw> authentication fails (wrong community string or credentials).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Axis must be homed before setting Homing offset</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L855" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:855</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attempting to set a homing offset (<mcode>M306</mcode>) for an axis that hasn&#039;t been homed yet. The axis must be homed first so the system knows its current position.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad address</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L33" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:33</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error indicates a bad memory address or invalid pointer reference in the 9P protocol implementation. It&#039;s used when stat buffer operations fail or when pointer arithmetic exceeds expected bounds during message processing.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad address</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L61" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:61</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for bad memory address. This error occurs when a pointer passed to a function points to invalid memory.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>bad checksums</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/debug.h#L54" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>debug.h:54</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Debug level comment describing the type of warnings that should be logged at the <raw>WARNING</raw> level, including bad checksums and dropped packets.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad file number</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L56" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:56</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for invalid file descriptor. This error occurs when operations are performed on an invalid or closed file descriptor or socket.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad font file format</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L108" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:108</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for bad font file format. Not relevant in embedded firmware context but defined for <raw>POSIX</raw> compatibility.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad message</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L31" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:31</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error indicates that a malformed or invalid 9P protocol message was received. This can occur when message size is incorrect, required fields are missing, or the message structure doesn&#039;t conform to the 9P protocol specification. The <raw>CHECK</raw> macro throughout the code uses this error for various message validation failures.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad message received %lu</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L473" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:473</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This debug message (only shown when <raw>DEBUG_PRINTF</raw> is enabled) indicates that a 9P protocol message was received with a size larger than the maximum negotiated message size (msize). This is a protocol violation and causes the connection to be closed. This prevents buffer overflows and ensures protocol compliance.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Bad SPI channel for external SDCard</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/panel/Panel.cpp#L683" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Panel.cpp:683</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when an invalid <raw>SPI</raw> channel number is specified in the configuration for the external <raw>SD</raw> card on the panel. The supported <raw>SPI</raw> channels are 0 or 1. If any other channel is specified, the external <raw>SD</raw> card feature is disabled and this error is reported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>because of errors</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L226-228" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:226-228</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>MIB</raw>-II statistics documentation describing ifouterrors counter. This tracks outbound packets/frames that could not be transmitted due to errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Board needs to define which UART to use (USE_UART[0|1|2])</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/uart_comms.c#L54" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>uart_comms.c:54</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a compile-time error that occurs when the board type and <raw>UART</raw> selection macros are not properly defined. The code requires both a board type (<raw>BOARD_BAMBINO</raw>, <raw>BOARD_MINIALPHA</raw>, or <raw>BOARD_PRIMEALPHA</raw>) and a <raw>UART</raw> selection (<raw>USE_UART0</raw>, <raw>USE_UART1</raw>, or <raw>USE_UART2</raw>) to be defined. If none of the conditional compilation branches match, this error is triggered to prevent compilation with an undefined <raw>UART</raw> configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Buffer error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/err.h#L59" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.h:59</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a lwIP error code definition (<raw>ERR_BUF</raw> = -2) indicating issues with network packet buffers, such as buffer too small, buffer unavailable, or buffer corruption.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Buffer error.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L83" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:83</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_BUF</raw> (-2) error code. It indicates a problem with network buffers, such as buffer overflow, underflow, or corruption.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Button was invalid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_pin.cpp#L26" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_pin.cpp:26</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during pin testing when a <raw>GPIO</raw> pin configured as a button input fails to initialize properly. The pin specification may be incorrect or the hardware may not support the requested configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>calculating baud rate divisors will fail</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/mri/mri.h#L64" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>mri.h:64</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a warning/note indicating a limitation of the <raw>MRI</raw> debugger on LPC176x chips. If the core clock runs faster than 128MHz, the baud rate divisor calculation will fail because the divisor values would overflow or be out of range. The maximum supported baud rate is 3Mbaud.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Calibration failed to complete, check the initial probe height and/or initial_height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaCalibrationStrategy.cpp#L56" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaCalibrationStrategy.cpp:56</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when delta endstop calibration fails. The probe may not be triggering, the <raw>initial_height</raw> may be wrong, or there are mechanical issues with the delta.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Calibration failed to complete, check the initial probe height and/or initial_height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaCalibrationStrategy.cpp#L62" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaCalibrationStrategy.cpp:62</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when delta radius calibration fails, usually due to probe height issues or mechanical problems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Calibration failed to complete, check the initial probe height and/or initial_height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaCalibrationStrategy.cpp#L72" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaCalibrationStrategy.cpp:72</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when <gcode>G29</gcode> delta probe point probing fails, indicating probe or configuration issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Called when link failed to setup</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L405" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:405</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> function comment indicating this callback is invoked when the <raw>PPP</raw> link establishment fails (<raw>LCP</raw> negotiation failure, authentication failure, etc.).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CAN pin mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/can_api.c#L162" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>can_api.c:162</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when <raw>CAN</raw> RD and TD pins cannot be mapped to the same <raw>CAN</raw> peripheral, or when invalid pins are specified for <raw>CAN</raw> communication.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Cannot assign requested address</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L148" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:148</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for address assignment failures. This error occurs when attempting to bind to an IP address that is not available on any local network interface.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cannot call any RTOS stuff from this IRQ</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/i2c.cpp#L53" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>i2c.cpp:53</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a comment explaining that the <raw>I2C</raw> interrupt priority is set to 1, which is higher (lower value = higher priority) than the maximum syscall interrupt priority for FreeRTOS. This means <raw>RTOS</raw> functions (like semaphores, queues, task notifications) cannot be safely called from within this <raw>ISR</raw> because it can preempt the <raw>RTOS</raw> itself. It&#039;s a warning to developers not to use FreeRTOS <raw>API</raw> calls in this interrupt handler.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cannot call any RTOS stuff from this IRQ</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/tmr-setup.c#L78" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>tmr-setup.c:78</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Similar to the <raw>I2C</raw> case above, this comment indicates that <raw>TIMER0</raw> interrupt has priority 0 (highest priority), which is above the <raw>RTOS</raw> maximum syscall interrupt priority. Therefore, FreeRTOS <raw>API</raw> functions cannot be called from the <raw>TIMER0</raw> <raw>IRQ</raw> handler. The commented-out code shows that someone considered using `configLIBRARY_MAX_SYSCALL_INTERRUPT_PRIORITY<raw>-1</raw>` but chose priority 0 instead, likely for precise timing requirements.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Cannot exec a shared library directly</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L132" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:132</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for attempting to execute a shared library directly. Not relevant in embedded firmware.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cannot set stepticker frequency after it has been started</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/StepTicker.cpp#L86" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>StepTicker.cpp:86</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when code attempts to change the step ticker frequency after it has already been started. The frequency must be set during initialization only, before the ticker starts running. Attempting to change it after startup is not supported and this error prevents that invalid operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cannot set stepticker unstep delay after it has been started</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/StepTicker.cpp#L97" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>StepTicker.cpp:97</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when code attempts to change the unstep delay time after the step ticker has already been started. The unstep delay (time between step pulse and unstep pulse) must be configured during initialization before the ticker starts. This prevents runtime changes that could cause timing issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cannot set stepticker unstep delay greater than or equal to step ticker period</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/StepTicker.cpp#L105" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>StepTicker.cpp:105</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the unstep delay time is configured to be greater than or equal to the step ticker period. The unstep pulse must occur within the step ticker period, so the delay must be less than the period. This prevents invalid timing configurations that would cause the unstep pulse to occur after the next step pulse.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CCLKCFG: CCLKSEL must be greater then 1 if PLL0 is used!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L356" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:356</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Compile-time error when <raw>PLL0</raw> is enabled but the <raw>CPU</raw> clock divider (<raw>CCLKSEL</raw>) is configured incorrectly. When using <raw>PLL0</raw>, <raw>CCLKSEL</raw> must be between 1 and 255.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CCLKCFG: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L361" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:361</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>CPU</raw> clock divider value must be in the range <raw>0-255</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Channel A seems to be unconnected</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L1094" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1094</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the <raw>TMC2660</raw> driver detects an open load (disconnected motor) on channel A while the motor is standing still. This indicates the motor may not be properly connected or has a broken wire. Note: This is only checked when the motor is not moving as it can give <raw>false</raw> positives during motion.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Channel B seems to be unconnected</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L1102" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1102</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the <raw>TMC2660</raw> driver detects an open load (disconnected motor) on channel B while the motor is standing still. This indicates the motor may not be properly connected or has a broken wire. Note: This is only checked when the motor is not moving as it can give <raw>false</raw> positives during motion.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Checksum error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L69" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:69</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for network packet checksum errors. This tracks packets that have invalid checksums, indicating corruption during transmission.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CHIP_LPC18XX is not defined!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc18xx.h#L46" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc18xx.h:46</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the second part of the error message indicating that <raw>CHIP_LPC18XX</raw> must be defined when using the <raw>LPC18XX</raw> chip headers. The developer should add -<raw>DCHIP_LPC18XX</raw> to their compiler flags.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CHIP_LPC18XX or CHIP_LPC43XX must be defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip.h#L42" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip.h:42</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when neither <raw>CHIP_LPC18XX</raw> nor <raw>CHIP_LPC43XX</raw> preprocessor symbols are defined during compilation. The <raw>chip.h</raw> header needs to know which specific <raw>NXP</raw> <raw>LPC</raw> microcontroller family is being targeted to include the correct chip-specific definitions. This should be defined in the project build configuration or Makefile.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CHIP_LPC43XX is not defined!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc43xx.h#L46" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc43xx.h:46</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the second part of the error message requiring <raw>CHIP_LPC43XX</raw> to be defined. The developer should add -<raw>DCHIP_LPC43XX</raw> to their compiler flags when building for the <raw>LPC43XX</raw> chip.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CLKOUTCFG: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L381" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:381</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Clock output configuration register has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CLKSRCSEL: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L343" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:343</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Compile-time error when the clock source selection value is outside the valid range (<raw>0-2</raw>). This validates the main clock source selection configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cmsis_18xx.h should not be included directly use cmsis.h instead</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_18xx.h#L36" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_18xx.h:36</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when user code includes <raw>cmsis_18xx</raw>.h directly instead of through the generic <raw>cmsis.h</raw> wrapper. The <raw>cmsis.h</raw> file handles chip selection and proper configuration before including chip-specific headers. Direct inclusion bypasses these safety checks.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cmsis_43xx.h should not be included directly use cmsis.h instead</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_43xx.h#L36" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx.h:36</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Duplicate of the same error from <raw>config_43xx</raw>/<raw>cmsis_43xx</raw>.h. This header should not be included directly by user code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cmsis_43xx.h should not be included directly use cmsis.h instead</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_43xx_m0sub.h#L36" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx_m0sub.h:36</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs in the M0 subsystem variant of the <raw>CMSIS</raw> header. Like the other variants, this header should only be included through <raw>cmsis.h</raw>, not directly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cmsis_43xx.h should not be included directly use cmsis.h instead</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_43xx_m0app.h#L36" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx_m0app.h:36</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when <raw>cmsis_43xx_m0app</raw>.h (the M0 application processor variant) is included directly instead of through <raw>cmsis.h</raw>. The error message says &quot;<raw>cmsis_43xx</raw>.h&quot; but this applies to all the <raw>LPC43XX</raw> <raw>CMSIS</raw> variants including the <raw>M0APP</raw> variant.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>cmsis_43xx.h should not be included directly use cmsis.h instead</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/config_43xx/cmsis_43xx.h#L36" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx.h:36</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when <raw>cmsis_43xx</raw>.h is included directly in user code instead of through the generic <raw>cmsis.h</raw> wrapper. The <raw>cmsis.h</raw> file provides proper chip selection and configuration logic before including the chip-specific header. Direct inclusion bypasses this logic and can cause configuration errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Communication error on send</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L119" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:119</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for communication errors during send operations. This error occurs when data transmission fails due to communication protocol issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/core_cm0.h#L107" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:107</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Same as <raw>LPC1768</raw> but for the <raw>LPC11U24</raw> (<raw>Cortex</raw>-M0) device. The <raw>TASKING</raw> compiler is configured to generate <raw>FPU</raw> instructions for a device that doesn&#039;t have an <raw>FPU</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/core_cm3.h#L116" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:116</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a compile-time error that occurs when the <raw>TASKING</raw> compiler is configured to generate <raw>FPU</raw> (Floating Point Unit) instructions but the target device (<raw>LPC1768</raw> with <raw>Cortex</raw>-M3) doesn&#039;t have an <raw>FPU</raw>. The developer needs to check that __FPU_PRESENT is set correctly in their build configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L116" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:116</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when using <raw>IAR</raw> Compiler with <raw>FPU</raw> enabled for <raw>Cortex</raw>-M3. Same issue as <raw>ARM</raw> Compiler - M3 has no <raw>FPU</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L121" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:121</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when using Texas Instruments <raw>TMS470</raw> compiler with <raw>VFP</raw> (Vector Floating Point) support enabled for <raw>Cortex</raw>-M3. The M3 core lacks hardware <raw>FPU</raw> support.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L126" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:126</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when using <raw>GCC</raw> with hardware <raw>FPU</raw> code generation for <raw>Cortex</raw>-M3. The check ensures <raw>VFP</raw> is enabled and software floating point is not explicitly selected.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L112,124,136,148" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:112,124,136,148</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> These warnings occur in <raw>Cortex</raw>-M4 headers when <raw>FPU</raw> code generation is enabled but __FPU_PRESENT is set to 0. Unlike <raw>Cortex</raw>-M3, the M4 can optionally include an <raw>FPU</raw>, so this warning alerts when the device configuration indicates no <raw>FPU</raw> but the compiler is generating <raw>FPU</raw> instructions. This appears for <raw>ARM</raw> Compiler (line 112), <raw>IAR</raw> (line 124), TI (line 136), and <raw>GCC</raw> (line 148).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L131" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:131</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling for the <raw>Cortex</raw>-M3 core with the <raw>TASKING</raw> compiler configured to generate <raw>FPU</raw> (Floating Point Unit) instructions, but the target device does not have an <raw>FPU</raw>. The <raw>Cortex</raw>-M3 core does not include an <raw>FPU</raw>, so this configuration is invalid. The developer needs to disable <raw>FPU</raw> code generation or target a different core (like <raw>Cortex</raw>-M4 with <raw>FPU</raw>).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm4.h#L160" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm4.h:160</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling for <raw>Cortex</raw>-M4 with the <raw>TASKING</raw> compiler configured to generate <raw>FPU</raw> instructions, but __FPU_PRESENT is set to indicate no <raw>FPU</raw> is available on the target device. This is a configuration mismatch - either the device definition needs to indicate <raw>FPU</raw> presence, or <raw>FPU</raw> code generation should be disabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0plus.h#L122" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0plus.h:122</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling for <raw>Cortex</raw>-M0+ core with the <raw>TASKING</raw> compiler configured to generate <raw>FPU</raw> instructions. The <raw>Cortex</raw>-M0+ core does not have an <raw>FPU</raw>, so this is an invalid configuration. The compiler&#039;s <raw>FPU</raw> code generation must be disabled for this target.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_sc300.h#L122" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_sc300.h:122</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling for SecurCore <raw>SC300</raw> core with the <raw>TASKING</raw> compiler configured to generate <raw>FPU</raw> instructions. The <raw>SC300</raw> core does not include an <raw>FPU</raw>, so this configuration is invalid. <raw>FPU</raw> code generation must be disabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L107" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:107</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when using <raw>ARM</raw> Compiler (armcc) with <raw>FPU</raw> code generation enabled for a <raw>Cortex</raw>-M0 device that has no <raw>FPU</raw>. This is a warning rather than an error for this compiler, allowing the build to continue but alerting the developer to a likely performance issue (software <raw>FPU</raw> emulation will be used).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L112" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:112</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when using <raw>IAR</raw> Compiler with <raw>FPU</raw> code generation enabled for a <raw>Cortex</raw>-M0 device. Like the <raw>ARM</raw> Compiler variant, this is a warning allowing the build to proceed while alerting to the configuration issue.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L117" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:117</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when using <raw>GCC</raw> with hardware <raw>FPU</raw> code generation (__VFP_FP__ defined and __SOFTFP__ not defined) for a <raw>Cortex</raw>-M0 device. The condition checks that both hardware <raw>FPU</raw> is enabled and software floating point is not explicitly requested.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm0.h#L122" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm0.h:122</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error (not warning) occurs when using <raw>TASKING</raw> compiler with <raw>FPU</raw> code generation for a <raw>Cortex</raw>-M0. Unlike other compilers which issue warnings, <raw>TASKING</raw> treats this as a hard error, preventing the build from completing.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Compiler generates FPU instructions for a device without an FPU (check __FPU_PRESENT)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/core_cm3.h#L111" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cm3.h:111</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time warning occurs when using <raw>ARM</raw> Compiler with <raw>FPU</raw> code generation for a <raw>Cortex</raw>-M3 device. The <raw>Cortex</raw>-M3 core does not include an <raw>FPU</raw>, so this configuration will result in software emulation with performance penalties.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config setting with value &#039;%s&#039; and checksums[%04X,%04X,%04X] is not a valid int, please see http://smoothieware.org/configuring-smoothie\r\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigValue.cpp#L92" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ConfigValue.cpp:92</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when trying to convert a configuration value to an integer using <raw>as_int</raw>(), but the value cannot be parsed as a valid integer. The error message includes the invalid value and the checksums identifying the config setting, directing users to the documentation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config setting with value &#039;%s&#039; and checksums[%04X,%04X,%04X] is not a valid number, please see http://smoothieware.org/configuring-smoothie\r\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigValue.cpp#L76" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ConfigValue.cpp:76</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when trying to convert a configuration value to a float using <raw>as_number</raw>(), but the value cannot be parsed as a valid number. The error message includes the invalid value and the checksums identifying the config setting, directing users to the documentation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config_tmc2660: no tmc2660 %s entry found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L225" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:225</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>TMC2660</raw> configuration section exists but doesn&#039;t contain an entry for the specific actuator being configured (e.g., &quot;alpha&quot;, &quot;beta&quot;, &quot;gamma&quot;). Each motor axis needs its own <raw>TMC2660</raw> configuration subsection.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config_tmc2660: no tmc2660 section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L219" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:219</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during <raw>TMC2660</raw> stepper driver configuration when the configuration file lacks a &quot;tmc2660&quot; section. This prevents the <raw>TMC2660</raw> driver from being configured properly and is a critical error for boards using <raw>TMC2660</raw> drivers (PrimeAlpha board).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config_tmc2660: spi cs pin is invalid for: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L235" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:235</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>SPI</raw> chip select pin specified in the <raw>TMC2660</raw> configuration is invalid or cannot be initialized. The chip select pin is required for <raw>SPI</raw> communication with the <raw>TMC2660</raw> driver chip. An invalid pin name or unavailable pin will cause this error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-thermistor: Error in config need 3 Steinhart-Hart coefficients</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L166" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:166</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when using the coefficients configuration option but not providing exactly 3 Steinhart-Hart coefficients (C1, C2, C3).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-thermistor: Error in config need 6 numbers for Steinhart-Hart</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L151" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:151</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when using the <raw>rt_curve</raw> configuration option (resistance-temperature curve) but not providing exactly 6 numbers. The format requires three temp/resistance pairs (T1,R1,T2,R2,T3,R3).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-thermistor: Error in config need rt_curve, coefficients, beta or a valid predefined thermistor defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L180" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:180</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when thermistor configuration is incomplete - none of the required configuration methods (<raw>rt_curve</raw>, coefficients, beta values, or predefined thermistor name) were provided.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-thermistor: no thermistor pin defined, or invalid ADC pin or bad format</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L124" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:124</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the thermistor pin specification in the config is missing, invalid, or in an incorrect format. Valid formats include &quot;ADC0_n&quot; (where n is <raw>0-7</raw>) or pin specifications like &quot;<raw>P7.5</raw>&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-thermistor: Thermistor pin not created</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L117" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:117</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>ADC</raw> pin for the thermistor cannot be created, typically due to <raw>ADC</raw> initialization failures or system resource limitations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-thermistor: Thermistor pin not initialized</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L129" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:129</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the thermistor <raw>ADC</raw> pin specification was parsed successfully but the pin failed to initialize/connect properly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-zprobe: failed to load %s calibration strategy</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L127" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:127</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the delta calibration strategy fails to configure properly. Check the delta calibration strategy configuration requirements.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-zprobe: failed to load %s leveling strategy</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L106" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:106</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a recognized leveling strategy fails to configure properly. The strategy object was created but its configuration failed. Check the specific strategy&#039;s configuration requirements.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-zprobe: no pin defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L77" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:77</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the zprobe section exists but no valid probe pin is defined. A probe pin must be specified for the zprobe to function.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-zprobe: Unknown calibration stratagy: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L120" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:120</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when an unrecognized calibration strategy is specified. Currently only &quot;delta&quot; is supported. Note: typo &quot;stratagy&quot; should be &quot;strategy&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>config-zprobe: Unknown leveling stratagy: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L99" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:99</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when an unrecognized leveling strategy is specified in the configuration. Valid strategies are &quot;three point&quot;, &quot;delta grid&quot;, and &quot;cartesian grid&quot;. Note: there&#039;s a typo in the error message - &quot;stratagy&quot; should be &quot;strategy&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-cart-grid: Invalid config, x_size and y_size must be defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L149" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:149</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the cartesian grid bed leveling strategy is configured but <raw>x_size</raw> and <raw>y_size</raw> parameters are not defined. These parameters define the physical bed dimensions and are required for grid leveling.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-current-control: %s - invalid current</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/currentcontrol/CurrentControl.cpp#L80" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CurrentControl.cpp:80</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a current control channel is configured with an invalid (zero or negative) current value. Current must be a positive number in amps. That channel will be skipped.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-current-control: Failed to set current for %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/currentcontrol/CurrentControl.cpp#L108" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CurrentControl.cpp:108</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the system successfully read a valid current setting from configuration but failed to actually set it on the hardware. This could indicate a problem with the <raw>PWM</raw> pin, the <raw>SPI</raw> driver, or the actuator not supporting current control.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-delta-grid: no delta grid leveling strategy section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L108" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:108</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the delta grid leveling strategy section is not found in the configuration file. This happens during configuration loading if the user hasn&#039;t defined the delta grid leveling strategy section in their config.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-endstop: no axis defined for %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L154" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:154</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when an endstop configuration doesn&#039;t specify which axis it belongs to. The axis parameter is required for each endstop.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-endstop: no common settings found. Using defaults</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L305" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:305</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the endstops configuration section doesn&#039;t contain a &quot;common&quot; subsection for shared settings. Default values will be used for debounce time, homing order, trim values, etc.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-endstop: no pin defined for %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L146" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:146</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when an endstop configuration entry doesn&#039;t specify a valid pin. That particular endstop will be skipped.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-endstop: no section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L130" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:130</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the configuration file doesn&#039;t contain an &quot;endstops&quot; section. Endstops will not be configured and homing will not work.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-endstop: not a known axis</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L168" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:168</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the axis specified for an endstop is not X, Y, Z, A, B, or C. Only these axes are recognized.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-endstop: Too many endstops defined for the number of axis</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L188" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:188</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to configure an endstop for an axis that doesn&#039;t have a corresponding motor configured. The number of endstops cannot exceed the number of configured motors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-extruder: no extuder section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/extruder/Extruder.cpp#L57" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Extruder.cpp:57</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when no extruder sections are found in the configuration file. Note the typo &quot;extuder&quot; in the error message (should be &quot;extruder&quot;).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-player: no player section found, defaults used</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L69" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:69</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the configuration file doesn&#039;t contain a &quot;player&quot; section. The Player module will use default values for all settings. This is non-fatal.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-switch: failed to configure switch %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/switch/Switch.cpp#L55" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Switch.cpp:55</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a specific switch fails to configure properly, usually due to invalid pin specifications or other configuration errors. The switch is deleted and not loaded.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-switch: no switch section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/switch/Switch.cpp#L41" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Switch.cpp:41</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when no switch section is found in the configuration file. This is not necessarily a critical error, as switches are optional modules.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-switch: Selected digital pin invalid - disabled</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/switch/Switch.cpp#L117" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Switch.cpp:117</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a switch is configured to use a digital output pin that is invalid or not connected. The switch&#039;s output is disabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-switch: Selected sigmadelta pin invalid - disabled</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/switch/Switch.cpp#L100" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Switch.cpp:100</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a switch is configured to use a sigmadelta <raw>PWM</raw> output pin that is invalid or not connected. The switch&#039;s output is disabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-switch: Selected Switch PWM output pin is not PWM capable - disabled</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/switch/Switch.cpp#L132" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Switch.cpp:132</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a switch is configured to use hardware <raw>PWM</raw> on a pin that doesn&#039;t support <raw>PWM</raw> functionality. The switch&#039;s output is disabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature control: failed to configure temperature control %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L101" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:101</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a specific temperature controller (like hotend or bed) fails to configure properly. This could be due to invalid sensor configuration, pin errors, or other configuration issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature control: no section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L80" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:80</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when no temperature control sections are found in the configuration file. This is not necessarily critical for machines that don&#039;t need temperature control (like <raw>CNC</raw> mills).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature-switch: no temperature switch section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperatureswitch/TemperatureSwitch.cpp#L43" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureSwitch.cpp:43</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when no temperature switch sections are found in the configuration file. Temperature switches are optional modules used to control cooling fans or other temperature-dependent switches.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature-switch: WARNING no switch specified</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperatureswitch/TemperatureSwitch.cpp#L85" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureSwitch.cpp:85</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a temperature switch is configured without specifying which switch to control. The <raw>switch_key</raw> parameter must reference a defined switch module.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature-switch: WARNING: requires a designator</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperatureswitch/TemperatureSwitch.cpp#L74" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureSwitch.cpp:74</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a temperature switch is configured without a designator. The designator specifies which temperature controller (T for hotend, B for bed, etc.) the switch should monitor.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature: %s sensor %s failed to configure</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L191" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:191</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the temperature sensor (thermistor, thermocouple, etc.) fails to configure properly. This is usually due to sensor-specific configuration errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature: ERROR Fast Ticker was not set (Too slow?)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L214" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:214</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attempting to attach a heater <raw>PWM</raw> callback to the FastTicker at a specified frequency fails. This happens when the frequency is too slow for the FastTicker (below its minimum frequency).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature: ERROR Fast Ticker was not set (Too slow?)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/laser/Laser.cpp#L115" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Laser.cpp:115</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attaching the laser power update callback to the FastTicker fails because the frequency is too slow for FastTicker.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature: ERROR Slow Ticker was not set (Too fast?)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L220" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:220</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attempting to attach a heater <raw>PWM</raw> callback to the SlowTicker at a specified frequency fails. This happens when the frequency is too fast for the SlowTicker (above its maximum frequency).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature: ERROR Slow Ticker was not set (Too fast?)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/laser/Laser.cpp#L121" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Laser.cpp:121</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attaching the laser power update callback to the SlowTicker fails because the frequency is too fast for SlowTicker.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-temperature: WARNING update frequency is fast enough that ramfunc needs to be used</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/laser/Laser.cpp#L112" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Laser.cpp:112</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the laser power update frequency is high enough (&gt;= 1kHz) that the code should be placed in <raw>RAM</raw> for performance, but currently it&#039;s not. This could affect laser power modulation accuracy.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-zprobe: no three point leveling strategy section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ThreePointStrategy.cpp#L95" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:95</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the three point leveling strategy section is not found in the configuration file during module initialization.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>configure-zprobe: no zprobe section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L66" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:66</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during configuration when there is no &quot;zprobe&quot; section in the configuration file. Z-probe functionality will not be available. This is a normal condition if the user doesn&#039;t have a Z-probe installed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Connection aborted.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L94" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:94</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_ABRT</raw> (-13) error code. It indicates that the connection was aborted, typically by the local application or stack due to an error condition.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Connection closed.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L96" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:96</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_CLSD</raw> (-15) error code. It indicates that the connection has been closed, either gracefully by the remote peer or locally.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Connection reset.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L95" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:95</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_RST</raw> (-14) error code. It indicates that the connection was reset by the remote peer, typically via a <raw>TCP</raw> <raw>RST</raw> packet.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Connection to server failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/smtp.h#L21-23" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>smtp.h:21-23</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SMTP</raw> result code indicating that the <raw>TCP</raw> connection to the mail server could not be established (server unreachable, refused connection, or network down).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Connection to server failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/http_client.h#L79" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>http_client.h:79</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>HTTP</raw> client result code indicating <raw>TCP</raw> connection to the <raw>HTTP</raw> server failed (server unreachable, refused connection, or network down).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Copy RAM to Flash command: cannot write to Sector 0.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/IAR/startup_LPC17xx.s#L359" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>startup_LPC17xx.s:359</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a documentation comment describing Code Read Protection (<raw>CRP</raw>) level 1 limitations on the LPC17xx. When <raw>CRP1</raw> is enabled, the Copy <raw>RAM</raw> to Flash command is restricted and cannot write to Sector 0 of the flash memory. This is a security feature to prevent unauthorized firmware modification.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CORE_M0 or CORE_M4 must be defined for CHIP_LPC43XX</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis.h#L53" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis.h:53</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when <raw>CHIP_LPC43XX</raw> is defined but neither <raw>CORE_M0</raw> nor <raw>CORE_M4</raw> is specified. The <raw>LPC43XX</raw> is a multi-core chip with both <raw>Cortex</raw>-M4 and <raw>Cortex</raw>-M0 processors, and the compiler needs to know which core is being built for. This should be defined in the project configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CORE_M3 is not defined for the LPC18xx architecture</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc18xx.h#L40" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc18xx.h:40</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling code for the <raw>LPC18XX</raw> chip without defining <raw>CORE_M3</raw>. The <raw>LPC18XX</raw> family exclusively uses the <raw>Cortex</raw>-M3 core, so this symbol must be defined in the build system or compiler flags. This is the first of a two-part error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CORE_M3 should be defined as part of your compiler define list</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc18xx.h#L41" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc18xx.h:41</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the second part of the error message providing guidance on how to fix the missing <raw>CORE_M3</raw> definition. The developer should add -<raw>DCORE_M3</raw> to their compiler flags or Makefile.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CORE_M4 or CORE_M0 is not defined for the LPC43xx architecture</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc43xx.h#L40" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc43xx.h:40</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling for the <raw>LPC43XX</raw> chip without specifying which core is being targeted. The <raw>LPC43XX</raw> is a dual-core chip with both <raw>Cortex</raw>-M4 and <raw>Cortex</raw>-M0 processors, so either <raw>CORE_M4</raw> or <raw>CORE_M0</raw> must be defined to indicate which core the code is being compiled for.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>CORE_M4 or CORE_M0 should be defined as part of your compiler define list</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc43xx.h#L41" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc43xx.h:41</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the second part of the error providing guidance on fixing the missing core definition. The developer should add either -<raw>DCORE_M4</raw> or -<raw>DCORE_M0</raw> to their compiler flags depending on which processor they are targeting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>could not create directory %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L370" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:370</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;mkdir&#039; command fails to create a directory. This can happen if the directory already exists, the parent path is invalid, there&#039;s no write permission, or <raw>SD</raw> card issues prevent directory creation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Could not delete %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L352" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:352</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;rm&#039; command fails to delete a file. This can happen if the file doesn&#039;t exist, is write-protected, is currently in use, or there are <raw>SD</raw> card access issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>could not find config setting, please see http://smoothieware.org/configuring-smoothie\r\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigValue.cpp#L61" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ConfigValue.cpp:61</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a configuration value is marked as required (by calling the <raw>required</raw>() method) but was not found in the configuration file. The error directs users to the configuration documentation website for help.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Could not get file size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L305" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:305</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the system cannot determine the size of the G-code file being played. This prevents progress reporting but doesn&#039;t prevent the file from being played. This could indicate filesystem issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Could not open directory %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L335" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:335</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;ls&#039; command attempts to list a directory that cannot be opened. This typically happens when the specified directory path doesn&#039;t exist, is invalid, or there are <raw>SD</raw> card access issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Could not open directory %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L382" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:382</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;cd&#039; command attempts to change to a directory that cannot be opened. This happens when the specified directory doesn&#039;t exist or is not accessible.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>could not pinout</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/capi/pinmap_common.c#L30" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>pinmap_common.c:30</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This fatal error occurs when attempting to configure a pin that is not found in the pinmap table for the requested peripheral function. This means the code is trying to use a pin for a function it doesn&#039;t support. The <raw>error</raw>() macro will print the message via <raw>USB</raw> serial and halt execution with &quot;blue lights of death&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Could not rename %s to %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L361" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:361</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;mv&#039; command fails to rename/move a file. This can happen if the source file doesn&#039;t exist, the destination already exists, paths are invalid, or there are <raw>SD</raw> card access issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Couldn&#039;t create %s in FATFileSystem::FATFileSystem</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ChaNFS/FATFileSystem.cpp#L55" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>FATFileSystem.cpp:55</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when trying to create a new <raw>FAT</raw> filesystem instance but all available drive slots (_DRIVES) are already in use. The system supports a limited number of mounted filesystems simultaneously, and this error means that limit has been exceeded.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Couldn&#039;t read csd response from disk</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L535" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:535</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs after successfully sending <raw>CMD9</raw> but failing to read the 16-byte <raw>CSD</raw> data block that should follow. This indicates a communication error during the data transfer phase.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Couldn&#039;t setup requested SPI frequency</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/spi_api.c#L227" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>spi_api.c:227</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when the requested <raw>SPI</raw> frequency cannot be configured, typically when hz parameter is 0 or an achievable frequency cannot be generated.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Currently printing, abort print first</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L266" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:266</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a user tries to start a new print while a print is already in progress or suspended. The current print must be aborted before a new one can start.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>DAC pin mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/analogout_api.c#L32" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>analogout_api.c:32</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when attempting to initialize a <raw>DAC</raw> on a pin that doesn&#039;t support <raw>DAC</raw> functionality.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Data check error lead to test abort</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/lwiperf.h#L59" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>lwiperf.h:59</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> lwIPerf result code indicating the test was aborted due to data verification errors (received data doesn&#039;t match expected pattern).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Defaulting to 1.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ADC/adc.cpp#L45" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>adc.cpp:45</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a continuation of the previous warning, informing the user that after detecting an invalid <raw>ADC</raw> clock divider, the system is defaulting to a divider value of 1. This allows the <raw>ADC</raw> to continue operating with safe default settings.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Didn&#039;t get a response from the disk</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L529" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:529</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when reading the Card Specific Data (<raw>CSD</raw>) register using <raw>CMD9</raw>. The <raw>CSD</raw> contains information about the card&#039;s capacity and access parameters. Failure to get a response indicates communication failure or a damaged card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Directory not empty</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L35" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:35</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to remove a directory that still contains files or subdirectories. The <raw>remove</raw>() operation in the Tremove handler will fail with this error if the directory is not empty.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>E01</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/mri/mri.h#L28" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>mri.h:28</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a <raw>GDB</raw> protocol error code returned by the <raw>MRI</raw> (Monitor for Remote Inspection) debugger when it encounters an error parsing command arguments from <raw>GDB</raw>. This occurs when <raw>GDB</raw> sends a malformed command or the arguments cannot be parsed correctly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>E03</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/mri/mri.h#L29" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>mri.h:29</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>GDB</raw> protocol error code returned when <raw>MRI</raw> cannot access the requested memory address. This occurs when <raw>GDB</raw> tries to read or write to an invalid or protected memory location during debugging operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>E04</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/mri/mri.h#L30" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>mri.h:30</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>GDB</raw> protocol error code returned when <raw>MRI</raw>&#039;s internal input or output buffer overflows. This occurs when a command or response exceeds the buffer size allocated for communication between <raw>MRI</raw> and <raw>GDB</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>E05</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/mri/mri.h#L31" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>mri.h:31</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>GDB</raw> protocol error code returned when there are no free <raw>FPB</raw> (Flash Patch and Breakpoint) hardware breakpoint comparator slots available. The <raw>ARM</raw> <raw>Cortex</raw>-M series has a limited number of hardware breakpoints (typically 6), and this error occurs when trying to set more breakpoints than the hardware supports.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Entering Alarm/Halt state</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L402" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:402</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This message is output immediately after any Gcode error is reported, indicating that the system is entering a halted state for safety. Once in <raw>HALT</raw> state, most commands are ignored except for specific allowed M-codes and <mcode>M999</mcode> (which clears the halt). This prevents further potentially dangerous operations after an error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_BUSY</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L51" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:51</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> General busy error code (-3) returned when a requested resource is currently busy and cannot be accessed. Used when a peripheral or subsystem is already in use.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_FAILED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L49" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:49</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> General failure error code (-1) returned by Boot <raw>ROM</raw> drivers and library functions when an operation fails for unspecified reasons. This is the most generic error code in the LPC43xx error system.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_I2C_LOSS_OF_ARBRITRATION</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L146" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:146</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>I2C</raw> communication error indicating loss of arbitration on a multi-master <raw>I2C</raw> bus. This occurs when multiple masters try to transmit simultaneously and this master lost the arbitration (another master had a higher priority signal).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_I2C_NAK</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L143" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:143</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>I2C</raw> communication error indicating a <raw>NAK</raw> (Not Acknowledge) was received from the slave device. This occurs when the addressed <raw>I2C</raw> device doesn&#039;t respond or can&#039;t accept data.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_ISP_DST_ADDR_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L57" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:57</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>ISP</raw> error indicating the destination address is not properly aligned on a word boundary or 256-byte boundary (depending on the operation). Flash programming requires specific alignment.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_ISP_INVALID_COMMAND</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L55" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:55</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>ISP</raw> (In-System Programming) error indicating an invalid or unrecognized <raw>ISP</raw> command was sent. This occurs when the bootloader receives a command it doesn&#039;t support or that is malformed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_ISP_SECTOR_NOT_BLANK</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L62" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:62</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>ISP</raw> error returned during blank check operation when a flash sector contains non-<raw>0xFF</raw> data. This typically occurs when trying to verify a sector is erased before programming, but it still contains data.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_ISP_SECTOR_NOT_PREPARED_FOR_WRITE_OPERATION</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:63</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>ISP</raw> error indicating a flash sector must be prepared before it can be written. The &quot;Prepare sector for write operation&quot; <raw>ISP</raw> command must be called before programming flash sectors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_ISP_SRC_ADDR_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L56" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:56</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>ISP</raw> error indicating the source address for a copy/program operation is not aligned on a word boundary (4 bytes). Flash operations require word-aligned addresses for proper operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_TIME_OUT</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L50" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:50</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> General timeout error code (-2) returned when an operation takes longer than expected to complete. Used across all peripheral subsystems when a timeout condition occurs.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_USBD_BAD_DESC</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L123" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:123</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>USB</raw> device stack error indicating a malformed or invalid <raw>USB</raw> descriptor was provided. Descriptors must follow the <raw>USB</raw> specification format exactly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERR_USBD_INVALID_REQ</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/error.h#L118" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>error.h:118</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>USB</raw> device stack error indicating an invalid request was received from the <raw>USB</raw> host. This occurs when the host sends a control transfer request that is not supported or is malformed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/ethernet_api.c#L466" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ethernet_api.c:466</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>PHY</raw> (Physical Layer) reset fails. This happens in two conditions: (1) when the <raw>PHY</raw> read operation returns a negative value indicating a read error, or (2) when the timeout counter expires waiting for the <raw>PHY</raw> reset to complete. The function returns -1 to indicate failure.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error code to indicate why the pcb has been closed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/tcp.h#L116" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>tcp.h:116</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>TCP</raw> error callback parameter documentation. The err parameter explains why the connection was closed (<raw>ERR_ABRT</raw> for aborted, <raw>ERR_RST</raw> for reset).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error codes predefined by SNMP prot.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L101" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:101</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Comment introducing the <raw>SNMP</raw> protocol error codes enumeration. These are standard error codes defined by the <raw>SNMP</raw> protocol specification.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error in config need 3 Steinhart-Hart coefficients</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/Thermistor.cpp#L163" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:163</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This configuration error occurs when the thermistor coefficients setting doesn&#039;t contain exactly 3 values. Steinhart-Hart requires three coefficients (C1, C2, C3). This indicates a configuration syntax error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error in config need 6 numbers for Steinhart-Hart</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/Thermistor.cpp#L147" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:147</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This configuration error occurs when setting up a thermistor with Steinhart-Hart coefficients from temperature/resistance pairs. The <raw>rt_curve</raw> configuration must contain exactly 6 numbers (T1,R1,T2,R2,T3,R3). Having a different number indicates a configuration syntax error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error in config need rt_curve, coefficients, beta or a valid predefined thermistor defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/Thermistor.cpp#L178" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:178</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This configuration error occurs when a thermistor is configured without any of the required parameters. At least one of <raw>rt_curve</raw>, coefficients, beta, or a predefined thermistor must be specified for the thermistor to work.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error in options</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L74" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:74</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for errors in protocol options (e.g., IP options, <raw>TCP</raw> options). This tracks packets with malformed or invalid option fields.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error reading input, aborting</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L496" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:496</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during file upload when there is an error reading input from the stream. A return value of -1 indicates a read error, possibly due to communication timeout or connection loss.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error writing to file. ignoring all characters until EOF</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L511" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:511</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during file upload when writing to the destination file fails. This typically indicates the <raw>SD</raw> card is full, has been removed, or has encountered a write error. The upload continues reading input but discards data until <raw>EOF</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L388" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:388</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is the error prefix output when a Gcode command has been marked as having an error (gcode-&gt;<raw>is_error</raw> is <raw>true</raw>). In <raw>GRBL</raw> mode it outputs &quot;error:&quot; while in normal mode it outputs &quot;Error: &quot;. The actual error message follows this prefix from gcode-&gt;<raw>txt_after_ok</raw>, or &quot;unknown&quot; if no specific error text was set. After reporting the error, the system enters <raw>HALT</raw>/Alarm state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error:</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L390" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:390</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is the error prefix output in non-<raw>GRBL</raw> mode when a Gcode command encounters an error. The actual error description follows this prefix. This is part of the same error reporting mechanism as line 388, but for non-<raw>GRBL</raw> mode systems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Dispatcher.cpp#L85-94" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Dispatcher.cpp:85-94</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a generic error handler that reports any error set in the GCode object. The error message format depends on whether <raw>GRBL</raw> mode is enabled. After reporting the error, the system enters <raw>HALT</raw>/Alarm state. If the GCode object has an error but no error message string, it prints &quot;unknown&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: ADC failed to setup</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L768" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:768</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>ADC</raw> (Analog to Digital Converter) system fails to initialize. Without <raw>ADC</raw>, temperature sensors and other analog inputs cannot be read, preventing temperature control functionality.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Arguments P, X, Y are required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ThreePointStrategy.cpp#L174" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:174</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when using <gcode>M557</gcode> to set probe points without providing all required parameters. The command requires P (point index <raw>0-2</raw>), X (x coordinate), and Y (y coordinate) arguments.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: axis is out of range</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1182" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1182</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the specified axis is beyond the number of motors configured on the robot. For example, specifying axis C when only 3 motors (X, Y, Z) are configured.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: axis must be x, y, z, a, b, c</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1177" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1177</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when an invalid axis is specified for the &#039;test raw&#039; or &#039;test acc&#039; command. Only the standard axis identifiers (X, Y, Z, A, B, C) are valid.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Axis X must be homed before setting Homing offset</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L1001" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:1001</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to set X homing offset (<gcode>M206</gcode> X) before the X axis has been homed. Homing must be done first.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Axis Y must be homed before setting Homing offset</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L1009" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:1009</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to set Y homing offset before Y axis has been homed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Axis Z must be homed before setting Homing offset</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L1017" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:1017</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to set Z homing offset before Z axis has been homed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: calling value after config cache has been cleared</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Config.cpp#L111" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Config.cpp:111</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This critical error occurs when code attempts to read a configuration value after the config cache has been cleared. The config cache is loaded during initialization and cleared afterward to save memory. Any module trying to access config values after this point will trigger this error and receive a <raw>NULL</raw> pointer, which will likely cause a crash. This indicates a programming error where config access is happening too late in the initialization sequence.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: config file line %s has no value</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigSource.cpp#L28" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ConfigSource.cpp:28</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a configuration file line has a key but no value after the whitespace separator. For example, &quot;setting.name &quot; with nothing after it, or if the value position is a comment character &#039;#&#039;. This indicates incomplete configuration entries.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: config file line %s is invalid, no key value pair found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigSource.cpp#L22" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ConfigSource.cpp:22</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when parsing a configuration file line that doesn&#039;t contain a proper key-value pair separated by whitespace. The parser expects format like &quot;key value&quot; but found a line with only a key and no whitespace separator. This happens when a config line is malformed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: config-deltagrid: Not enough memory for grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L135" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:135</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when there&#039;s insufficient memory in <raw>RAM2</raw> to allocate the grid array for delta leveling. The grid size is determined by the configuration (default 7x7 = 49 points), and if that amount of float memory cannot be allocated from <raw>RAM2</raw>, this error is triggered.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Configure failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L851" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:851</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error message is displayed when configuration fails at any point during startup. The system enters a limited mode where only basic shell commands and <raw>SD</raw> card access are available, allowing the user to fix the <raw>config.ini</raw> file.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Configuring robot failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L733" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:733</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the robot/motion system configuration fails. This is typically due to invalid kinematics settings, missing required parameters, or unsupported arm solution types in the config file.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: endstop %d is greater than number of defined motors. Endstops disabled</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L282" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:282</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This critical error occurs when an endstop is configured for an axis/motor that doesn&#039;t exist. For example, configuring a Z endstop when only X and Y motors are defined. All endstops are disabled when this occurs.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Extruder motor has not been defined in Robot (delta and/or epsilon)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/extruder/Extruder.cpp#L117" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Extruder.cpp:117</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the extruder motor has not been defined in the Robot configuration (delta/epsilon axes). The extruder expects the motor to be registered at actuator index <raw>A_AXIS</raw>+<raw>tool_id</raw>. This typically means the user forgot to define the appropriate delta/epsilon axis in the config.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: failed to create comms i/o queue</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L860" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:860</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the FreeRTOS queue for communication I/O cannot be created, likely due to insufficient memory. This prevents buffering of incoming commands from <raw>USB</raw>/<raw>UART</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: failed to create dispatch queue</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/main.cpp#L370" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:370</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the FreeRTOS message queue for dispatching command lines cannot be created, likely due to insufficient memory. The system halts execution as this queue is essential for communication between tasks.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: failed to start ADC</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L847" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:847</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>ADC</raw> system fails to start its sampling process. Temperature sensors and other analog inputs will not be read.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: failed to start SlowTicker</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L835" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:835</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the SlowTicker timer system fails to start after configuration. SlowTicker provides periodic callbacks for modules and is essential for many time-based operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: failed to start StepTicker</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L843" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:843</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the StepTicker (stepper motor pulse generator) fails to start. Without StepTicker, the system cannot generate step pulses for stepper motors, making motion impossible.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Homing cycle failed - check the max_travel settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L897" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:897</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a homing cycle fails, usually because the endstop was not triggered before reaching <raw>max_travel</raw> distance. This indicates mechanical issues, disconnected endstops, or incorrect <raw>max_travel</raw> settings.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Invalid config, x_size and y_size must be defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L173" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:173</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during CartGridStrategy configuration when <raw>x_size</raw> or <raw>y_size</raw> is not defined or is zero. The rectangular grid leveling strategy requires both <raw>x_size</raw> and <raw>y_size</raw> to be specified in the configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: is_square has been removed, please use the new rectangular_grid strategy instead</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L322" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:322</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the deprecated <raw>is_square</raw> configuration option is used. Users should migrate to the <raw>rectangular_grid</raw> strategy instead of using <raw>is_square</raw> with <raw>delta_grid</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Laser cannot use P%d.%d (P2.0 - P2.5, P1.18, P1.20, P1.21, P1.23, P1.24, P1.26, P3.25, P3.26 only). Laser module disabled.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/laser/Laser.cpp#L70" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Laser.cpp:70</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the laser pin is configured to use a pin that doesn&#039;t support hardware <raw>PWM</raw>. The laser requires specific <raw>PWM</raw>-capable pins. The module disables itself if an invalid pin is configured.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: laser-config: Specified pin is not a valid PWM pin.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/laser/Laser.cpp#L66" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Laser.cpp:66</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the laser <raw>PWM</raw> pin specified in the configuration is not a valid <raw>PWM</raw>-capable pin. The laser module will not be loaded.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: LinearDelta illegal move. HALTED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/robot/arm_solutions/LinearDeltaSolution.cpp#L82" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LinearDeltaSolution.cpp:82</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the linear delta kinematics calculation results in NaN (Not a Number) for any actuator position. This happens when trying to move to a position that is mathematically impossible for the delta robot to reach - typically when the requested <raw>XYZ</raw> position is outside the physical range of the delta arms. The system halts to prevent damage.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: MINTEMP or MAXTEMP triggered on %s. Check your temperature sensors!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L124" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:124</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This critical error occurs when the temperature reading is outside the configured <raw>min_temp</raw> or <raw>max_temp</raw> range. This indicates a sensor failure, disconnected thermistor, shorted wiring, or actual dangerous temperature condition. The system halts to prevent damage.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: MINTEMP or MAXTEMP triggered on %s. Check your temperature sensors!\nHALT asserted - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L542" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:542</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when temperature readings fall outside the configured <raw>min_temp</raw>/<raw>max_temp</raw> range or return infinity. This indicates sensor failure, disconnection, or actual thermal runaway. The system immediately turns off the heater and enters halt state for safety.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Motor Driver alarm - reset or M999 required to continue</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L250" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:250</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a motor driver chip reports an alarm condition (such as overtemperature, overcurrent, or fault) and the <raw>halt_on_alarm</raw> configuration option is enabled. The system halts and requires a reset or <mcode>M999</mcode> command to clear the error state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: mounting: /sd: %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L686" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:686</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>FAT</raw> filesystem on the <raw>SD</raw> card cannot be mounted. The error code from FatFs is included. This could indicate no card is present, card is not formatted, or filesystem corruption.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Need axis [iterations]</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1214" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1214</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;test pulse&#039; command is used without specifying an axis. An axis parameter is required, while iterations is optional.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Need axis distance iterations</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1058" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1058</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;test jog&#039; command is used without all required parameters. The command requires axis, distance, and iteration count parameters to execute the jog test.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Need axis steps steps/sec</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1166" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1166</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;test raw&#039; or &#039;test acc&#039; command is used without all required parameters. These commands require axis, number of steps, and steps per second parameters.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Need radius iterations</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1083" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1083</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;test circle&#039; command is used without required parameters. The command needs radius and iteration count to draw test circles.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: Need size iterations</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1123" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1123</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;test square&#039; command is used without required parameters. The command needs square size and iteration count to draw test squares.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: no config file found\r\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigSources/FileConfigSource.cpp#L240" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>FileConfigSource.cpp:240</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>get_config_file</raw>() method is called but no valid configuration file has been found. This typically happens during initialization if the expected config file doesn&#039;t exist in any of the searched locations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: No valid spindle type defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/SpindleMaker.cpp#L54" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SpindleMaker.cpp:54</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the configured spindle type is not recognized. Valid spindle types are &quot;pwm&quot;, &quot;analog&quot;, and &quot;modbus&quot;. Any other value in the spindle.type configuration will trigger this error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: No valid spindle type defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/SpindleMaker.cpp#L54" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SpindleMaker.cpp:54</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when no valid spindle type (pwm, analog, modbus, etc.) is defined in the configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: No valid spindle VFD type defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/SpindleMaker.cpp#L50" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SpindleMaker.cpp:50</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the spindle type is configured as &quot;modbus&quot; but the <raw>VFD</raw> (Variable Frequency Drive) type is not set to a recognized value. Currently, only &quot;huanyang&quot; is supported as a valid <raw>VFD</raw> type for modbus spindles. The configuration must specify a valid <raw>vfd_type</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: No valid spindle VFD type defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/SpindleMaker.cpp#L50" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SpindleMaker.cpp:50</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to create a <raw>VFD</raw> spindle but no valid <raw>VFD</raw> type is specified in configuration. Valid types must be defined.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Not enough memory</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L221" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:221</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the system cannot allocate enough memory in the <raw>AHB0</raw> memory pool for the grid array. This happens when the grid size is too large for available memory or memory is fragmented.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Not enough memory</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L135" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:135</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the system cannot allocate enough memory in the <raw>AHB0</raw> memory pool for the delta grid array. The grid size might be too large for available memory.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: only 3 probe points allowed P0-P2</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ThreePointStrategy.cpp#L184" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:184</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to set a probe point with an invalid index. The three-point strategy only supports points P0, P1, and P2 (indices 0, 1, 2).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: opening file: /sd/config.ini</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L693" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:693</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the main configuration file (<raw>config.ini</raw>) cannot be opened from the <raw>SD</raw> card. Without this file, the system cannot configure modules and will enter an error state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: opening file: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L237" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:237</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <mcode>M500</mcode> command tries to open the config-override file for writing but fails. This could be due to <raw>SD</raw> card not mounted, write protection, or filesystem errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: RotaryDelta illegal move. reset or $X or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/robot/arm_solutions/RotaryDeltaSolution.cpp#L186" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaSolution.cpp:186</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a rotary delta move calculation fails and <raw>halt_on_error</raw> is enabled. The actuator positions are set to zero (safe home position) and the system halts. The user must reset the system or use $X (unlock) or <mcode>M999</mcode> (reset) commands to clear the halt state before continuing.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: setting up sdmmc</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L678" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:678</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during system startup when the <raw>SD</raw>/<raw>MMC</raw> (<raw>SD</raw> card) hardware interface cannot be initialized. This prevents access to configuration files and other data stored on the <raw>SD</raw> card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Spindle feedback pin has to be on P0 or P2.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/PWMSpindleControl.cpp#L101" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>PWMSpindleControl.cpp:101</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the spindle feedback pin (used to measure actual <raw>RPM</raw> via interrupts) is not on port 0 or port 2. Only pins on these ports support the interrupt functionality required for feedback monitoring. The spindle module fails to initialize if an invalid feedback pin is configured.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Spindle feedback pin has to be on P0 or P2.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/PWMSpindleControl.cpp#L101" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>PWMSpindleControl.cpp:101</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the configured spindle feedback pin is not on port 0 or port 2. The feedback pin must support external interrupts, which are only available on ports P0 and P2 on the LPC17xx microcontroller. If an invalid port is configured, the module displays this error and deletes itself.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Spindle PWM pin must be P2.0-2.5 or other PWM pin</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/PWMSpindleControl.cpp#L79" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>PWMSpindleControl.cpp:79</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the configured <raw>PWM</raw> spindle pin cannot be used for hardware <raw>PWM</raw> output. The pin must be one of P2.<raw>0-2</raw>.5 or another pin that supports hardware <raw>PWM</raw>. If an invalid pin is specified, the spindle module fails to initialize.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Spindle PWM pin must be P2.0-2.5 or other PWM pin</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/AnalogSpindleControl.cpp#L44" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>AnalogSpindleControl.cpp:44</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the configured <raw>PWM</raw> pin for analog spindle control cannot be used for hardware <raw>PWM</raw> output. The pin must be one of P2.<raw>0-2</raw>.5 or another pin that supports hardware <raw>PWM</raw>. This is the same error as in PWMSpindleControl but for the analog spindle variant.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Spindle PWM pin must be P2.0-2.5 or other PWM pin</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/PWMSpindleControl.cpp#L79" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>PWMSpindleControl.cpp:79</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the configured spindle <raw>PWM</raw> pin is not a valid hardware <raw>PWM</raw> pin. The <raw>PWM</raw> spindle control requires specific pins that support hardware <raw>PWM</raw> functionality (<raw>P2.0</raw>-<raw>P2.5</raw> or other designated <raw>PWM</raw> pins). If the configured pin cannot be used for hardware <raw>PWM</raw>, this error is displayed and the module deletes itself.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error: Spindle PWM pin must be P2.0-2.5 or other PWM pin</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/spindle/AnalogSpindleControl.cpp#L44" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>AnalogSpindleControl.cpp:44</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs in analog spindle control when the configured <raw>PWM</raw> pin doesn&#039;t support hardware <raw>PWM</raw>. Same requirement as other spindle modules.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Temperature runaway on %s (delta temp %f), HALT asserted, TURN POWER OFF IMMEDIATELY - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L600" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:600</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This critical thermal runaway error occurs when the temperature drifts too far from the target after initially reaching it. This indicates a serious problem like heater stuck on, thermal sensor failure, or insufficient cooling. System halts immediately for safety.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Temperature runaway on %s (delta temp %f), HALT asserted, TURN POWER OFF IMMEDIATELY - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L668" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:668</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the temperature deviates from the target by more than the configured <raw>runaway_range</raw> (default 20°C) for <raw>more than</raw> <raw>8</raw> seconds after reaching target temperature. This indicates thermal runaway or sensor failure. On PrimeAlpha boards, all MOSFETs are turned off as a safety measure.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Temperature took too long to be reached on %s, HALT asserted, TURN POWER OFF IMMEDIATELY - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L584" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:584</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This critical thermal runaway protection error occurs when the temperature takes too long to reach the target. This indicates a heater failure, insufficient power, or serious configuration error. System halts and power must be turned off immediately.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: Temperature took too long to be reached on %s, HALT asserted, TURN POWER OFF IMMEDIATELY - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L649" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:649</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when thermal runaway detection determines that the heater is taking too long to reach the target temperature. This could indicate insufficient power, heater failure, or misconfigured <raw>PID</raw> values. The default timeout is <raw>900</raw> seconds (15 minutes) for heating and can be configured for cooling as well.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error: tests are not allowed while printing or busy</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1044" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1044</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when any test command is attempted while the machine is printing or busy executing other operations. Tests require the system to be idle to safely execute movement commands.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR: UART3/RPI setup failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L878" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:878</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>UART3</raw> port (typically used for Raspberry Pi communication) fails to initialize. This is only attempted if <raw>rpi_port</raw> is enabled in configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Alarm lock</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L172" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:172</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the system is in <raw>HALT</raw> state and the user tries to execute a Gcode command that is not in the allowed list of M-codes. In <raw>GRBL</raw> mode, it returns &quot;error:Alarm lock&quot;, otherwise it returns &quot;!!&quot;. Only specific M-codes like <mcode>M105</mcode> (get temp), <mcode>M114</mcode> (get pos), <mcode>M119</mcode> (get endstops), <mcode>M999</mcode> (clear halt) are allowed during <raw>HALT</raw> state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Alarm lock</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Dispatcher.cpp#L58" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Dispatcher.cpp:58</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the system is in <raw>HALT</raw>/Alarm state and a command is issued that is not in the allowed list. In <raw>GRBL</raw> mode, this error message is shown. Only specific M-codes (like <mcode>M999</mcode>, <mcode>M105</mcode>, <mcode>M114</mcode>, <mcode>M119</mcode>) are allowed while halted. This prevents unsafe operations when the system is in an error state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:at least one of X Y or Z must be specified</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L369" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:369</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a <gcode>G38</gcode> probe command is issued without specifying any axis to probe along. At least one of X, Y, or Z parameters must be provided.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:at least one of X Y or Z must be specified, and be &gt; or &lt; 0</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L441" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:441</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>G38</gcode> probe command when no axis movement is specified or all movements are zero. At least one axis must have a non-zero movement for the probe to work.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:axis out of range %c</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1328" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1328</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the jog command specifies an axis that is beyond the number of configured motors. For example, trying to jog axis A when only 3 axes (<raw>XYZ</raw>) are configured.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:bad axis %c</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1322" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1322</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the jog command ($J) specifies an invalid axis. Only axes X, Y, Z, A, B, C are valid.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:bed dimensions changed read (%f, %f) - config (%f,%f)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L311" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:311</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the bed dimensions in the saved grid file don&#039;t match the currently configured bed dimensions. This prevents loading the grid as it was probed for a different bed size.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ERROR:configure-robot-actuator: no actuator section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L211" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:211</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when there is no &quot;actuator&quot; section in the configuration file. Without actuators configured, the robot cannot move. This causes Robot configuration to fail.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Discarding long line</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L334" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:334</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when an input line exceeds the maximum allowed line length (<raw>MAX_LINE_LENGTH</raw>). Long lines are discarded to prevent buffer overflows. This typically happens with malformed G-code or excessively long commands.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error:error writing to file.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L450" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:450</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during file upload (<gcode>M28</gcode>/<gcode>M29</gcode> sequence) when writing data to the file fails. This typically happens when the <raw>SD</raw> card becomes full, is removed during upload, encounters a hardware error, or becomes write-protected. The upload is aborted and the file handle is closed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L186" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:186</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to load a delta grid (<gcode>M375</gcode>) but the file cannot be opened, usually because it doesn&#039;t exist or <raw>SD</raw> card is not mounted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L263" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:263</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the system cannot open the grid file for reading. The file may not exist or there could be <raw>SD</raw> card issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L201" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:201</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attempting to load a grid file (<gcode>M375</gcode>) that doesn&#039;t exist or cannot be opened for reading from the <raw>SD</raw> card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid file %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L251" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:251</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the system cannot open the grid file for writing. This is usually due to <raw>SD</raw> card not being present, not mounted, write-protected, or full.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid file %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L153" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:153</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the delta grid file cannot be opened for writing, usually due to <raw>SD</raw> card issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid file %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L210" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:210</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the system cannot open the grid file for writing. This could indicate <raw>SD</raw> card issues or filesystem problems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to open grid file %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L168" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:168</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the system cannot open the grid file (/sd/delta.grid) for writing. This typically happens when the <raw>SD</raw> card is not mounted, is write-protected, or there&#039;s a filesystem error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L219" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:219</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when reading grid data from file fails, indicating file corruption or read error while loading the probe grid.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L319" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:319</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading the actual grid height data from the file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L234" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:234</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading grid point data from the saved file fails, typically due to file corruption or incomplete file.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid radius</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L206" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:206</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when reading the grid radius from file fails, indicating file corruption or read error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid radius</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L221" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:221</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading the grid radius from the saved file fails, similar to the grid size read error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L194" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:194</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when reading the grid size from file fails, indicating file corruption or read error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L271" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:271</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading the grid size from the file fails, indicating file corruption or read error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L209" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:209</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading the grid size from the saved file fails, typically due to a corrupted file or <raw>SD</raw> card read error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid x size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L299" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:299</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading the physical bed X dimension from the grid file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to read grid y size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L305" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:305</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when reading the physical bed Y dimension from the grid file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L172" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:172</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when writing grid data to file fails, indicating a disk write error while saving the probe grid.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L244" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:244</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the actual grid height data to the file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L187" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:187</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the grid data points to the file fails during the save operation. This happens if any of the grid point values cannot be written to disk.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid radius</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L164" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:164</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when writing the grid radius to file fails, indicating a disk write error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid radius</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L179" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:179</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the grid radius parameter to the file fails, similar to the grid size write error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L158" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:158</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when writing the grid size to file fails, indicating a disk write error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L173" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:173</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the grid size parameter to the file fails. This could happen due to <raw>SD</raw> card errors, disk full, or hardware issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid x size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L256" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:256</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when writing the grid X size to the file fails. This indicates a disk write error, possibly due to <raw>SD</raw> card being full or hardware failure.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid x size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L215" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:215</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the grid X size to the file fails, indicating <raw>SD</raw> card write error or filesystem corruption.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid y size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L264" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:264</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when writing the grid Y size to the file fails in the new file format. Indicates a disk write error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write grid y size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L223" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:223</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the grid Y size to the file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write x_size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L230" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:230</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the physical bed X dimension to the grid file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Failed to write y_size</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L236" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:236</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing the physical bed Y dimension to the grid file fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:grid size is different read %d - config %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L200" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:200</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when loading a grid file that was created with a different grid size than currently configured. The grid size in the file must match the configured grid size.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:grid size is different read %d - config %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L215" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:215</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the grid size stored in the saved grid file doesn&#039;t match the current configuration. For example, if the grid was saved with a 7x7 configuration but the config now specifies 9x9, this error will be triggered.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:grid size x is different read %d - config %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L277" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:277</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the grid X size in the saved file doesn&#039;t match the configured grid X size. This prevents loading the grid as it wouldn&#039;t match the current configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:grid size y is different read %d - config %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L292" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:292</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the grid Y size in the saved file doesn&#039;t match the configured grid Y size.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Illegal combination of probe axis</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L437" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:437</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the axis parameter passed to probe_XYZ has an invalid value. This is an internal error that shouldn&#039;t occur under normal circumstances as the axis validation happens earlier in the code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:illegal option %c</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1301" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1301</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the jog command ($J) is used with an unrecognized option flag. Valid options are -C (continuous mode) and -R (send ok when done).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Invalid statement</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L264" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:264</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a <raw>GRBL</raw>-style $ command is used with an unrecognized command character. Valid $ commands include $G, $I, $X, $#, $H, $S, and $J.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Invalid statement</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L169" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:169</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error is sent when a command starting with &#039;$&#039; (a special system command) is not recognized or cannot be dispatched. This indicates an invalid special command was entered.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Error:invalid tool: %u</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/toolmanager/ToolManager.cpp#L85" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ToolManager.cpp:85</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during M6 tool change when the specified tool number is invalid or the tool is <raw>null</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:no delta jog specified</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1348" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1348</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the jog command is parsed but no actual axis movements were specified. At least one axis must have a non-zero delta value.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:no endstop module found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/rotarydeltacalibration/RotaryDeltaCalibration.cpp#L45" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaCalibration.cpp:45</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>M206</gcode> command processing when the endstop module cannot be found or accessed. The rotary delta calibration requires the endstop module to retrieve and set homing offsets. If the endstop module is not loaded or accessible via PublicData, this error is returned.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:no endstop module found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/rotarydeltacalibration/RotaryDeltaCalibration.cpp#L93" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaCalibration.cpp:93</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <mcode>M306</mcode> command processing when the endstop module cannot be found or accessed. Similar to the <gcode>M206</gcode> error, the <mcode>M306</mcode> calibration command requires access to the endstop module to retrieve and update homing offsets for rotary delta calibration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:No grid to save</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L238" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:238</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to save a grid (<gcode>M374</gcode>) that hasn&#039;t been created yet. A grid must be generated first using <gcode>G31</gcode>/<gcode>G32</gcode> before it can be saved.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:No grid to save</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L147" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:147</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to save a delta grid (<gcode>M374</gcode>) that hasn&#039;t been probed yet. A grid must be created using <gcode>G31</gcode> before it can be saved.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:No grid to save</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L199" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:199</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to save grid data but no grid has been probed yet. A grid must be created via <gcode>G29</gcode> before it can be saved.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:No grid to save</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L162" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:162</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attempting to save a grid (<gcode>M374</gcode>) that hasn&#039;t been populated with probe data yet. The grid is initialized with very large negative numbers (-1e6F) to indicate unallocated/unprobed points, and if the first element is still negative, it means no probing has been done.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:No move detected or too small</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L464" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:464</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the requested probe move is too small to execute or cannot be performed. The move distance might be below the minimum threshold for the robot to execute.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Not enough memory to run continuous mode</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1408" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1408</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when continuous jog mode is requested but there is insufficient memory to allocate the required buffers. Continuous mode requires extra memory to maintain the movement queue.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Nothing set as probe failed or not run</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/rotarydeltacalibration/RotaryDeltaCalibration.cpp#L82" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaCalibration.cpp:82</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <mcode>M306</mcode> L1 command processing when no valid probe position is available. This happens if <gcode>G30</gcode> probe command has not been run yet or if the last probe operation failed. The <mcode>M306</mcode> L1 command requires a successful probe to determine the angle offset.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Only G38.2 and G38.3 are supported</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L345" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:345</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a <gcode>G38</gcode> probe command is issued with an unsupported subcode. Only <gcode>G38</gcode>.2 (straight probe with error) and <gcode>G38</gcode>.3 (straight probe without error) are implemented. Other <gcode>G38</gcode> variants (<gcode>G38</gcode>.4, <gcode>G38</gcode>.5) are not supported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Only G38.2 to G38.5 are supported</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L332" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:332</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when using <gcode>G38</gcode> probe commands with an invalid subcode. Only <gcode>G38</gcode>.2, <gcode>G38</gcode>.3, <gcode>G38</gcode>.4, and <gcode>G38</gcode>.5 are supported for probing operations. Other subcodes are not implemented.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unable to load grid in only_by_two_corners mode</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L257" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:257</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to load a saved grid while in &quot;<raw>only_by_two_corners</raw>&quot; mode. Grid loading is not supported in this mode.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unable to save grid in only_by_two_corners mode</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L233" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:233</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to save a grid (<gcode>M374</gcode>) while in two-corners mode. Grids cannot be saved in this mode because the grid dimensions and positions vary based on the two-corner parameters.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unable to save grid in only_by_two_corners mode</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L194" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:194</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to save the grid data while in &quot;<raw>only_by_two_corners</raw>&quot; mode. Grid saving is not supported in this mode.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unable to save grid with size different from configured</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/CartGridStrategy.cpp#L243" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:243</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to save a grid that was created with different dimensions than configured. The current grid size must match the configured grid size for saving.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unable to save grid with size different from configured</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/CartGridStrategy.cpp#L204" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CartGridStrategy.cpp:204</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the probed grid size doesn&#039;t match the configured grid size, indicating a configuration mismatch or corrupted grid data.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:unknown option %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L901" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:901</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;get&#039; command is used with an unrecognized option. Valid options include temp, fk, ik, pos, wcs, state, and status. Any other option will trigger this error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unsupported command</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/endstops/Endstops.cpp#L1124" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:1124</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when an unsupported M command related to endstops is issued.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unsupported command - %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L294" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:294</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a console command is entered that is not recognized by the command parser. The unrecognized command name is displayed in the error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Unsupported command - %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L171" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:171</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a lowercase command (not starting with &#039;$&#039;) is not recognized by any registered command handler. The command name is included in the error message to help the user identify the problem.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:usage: get [fk|ik] [-m] x[,y,z]</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L828" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:828</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;get fk&#039; or &#039;get ik&#039; command is used with incorrect or missing parameters. The command requires at least an x coordinate value and optionally y and z coordinates for forward/inverse kinematics calculations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:Z cannot be probed at the same time as X or Y</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L372" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:372</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a <gcode>G38</gcode> probe command tries to probe in Z axis combined with X or Y axes. Z probing must be done separately from XY probing. You can probe XY together, or Z alone, but not Z+X or Z+Y or Z+X+Y.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:ZProbe not connected.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L338" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:338</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>G38</gcode> probe command processing when the ZProbe pin is not configured. The probe must be connected and defined before <gcode>G38</gcode> probing can be used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:ZProbe triggered before move, aborting command.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L452" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:452</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs in <gcode>G38</gcode> probe operations when the probe is already triggered before the move begins. The command is aborted to prevent errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>error:ZProbe triggered before move, aborting command.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L350" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:350</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the <gcode>G38</gcode>-specific version of the probe-already-triggered error. Occurs when attempting a <gcode>G38</gcode>.2 or <gcode>G38</gcode>.3 straight probe command but the probe is already triggered at the start.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ETH: PHY TIMEOUT\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/Drivers/LPC17XX_Ethernet.cpp#L335" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LPC17XX_Ethernet.cpp:335</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during Ethernet <raw>MAC</raw> initialization when waiting for the <raw>PHY</raw> chip hardware reset to complete. The code waits for <raw>EMAC_PHY_RESP_TOUT</raw> iterations for the reset and power-down flags to clear. If the timeout expires, it indicates the <raw>PHY</raw> chip is not responding to the reset command, suggesting a hardware failure or communication problem.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Exception</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/cpp/stdio.cpp#L385" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stdio.cpp:385</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error called when an assertion fails. This is the <raw>ARM</raw> <raw>EABI</raw> assertion handler.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Exception</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/cpp/stdio.cpp#L385" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stdio.cpp:385</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is triggered when an unhandled C++ exception occurs in <raw>GCC</raw> toolchain builds. The `__verbose_terminate_handler` is called by the C++ runtime when <raw>terminate</raw>() is invoked, typically due to an uncaught exception. This will print &quot;Exception&quot; and halt the system with the <raw>error</raw>() macro (which displays the message via <raw>USB</raw> serial and stops execution).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Exec format error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L55" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:55</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for executable format errors. Not typically used in embedded contexts but defined for <raw>POSIX</raw> compatibility.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L65" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:65</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when disk initialization fails in the low-level disk I/O test. The <raw>STA_NOINIT</raw> flag indicates the storage device could not be initialized, possibly due to no card present, card not formatted, or hardware issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L78" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:78</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the disk I/O control command to get sector count fails. This indicates the storage device is not responding properly to commands.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L95" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:95</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the disk I/O control command to get sector size fails. The device may not support this query or is malfunctioning.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L110" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:110</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the disk I/O control command to get erase block size fails. This is a non-fatal error as block size information may not be available on all devices.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L127" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:127</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a disk write operation fails during testing. The storage device may be write-protected, full, or experiencing hardware failures. Multiple similar error messages appear throughout the disk I/O test at different return codes (<raw>6-24</raw>).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed DAD test, not valid</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/ip6_addr.h#L295" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ip6_addr.h:295</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> IPv6 address state definition indicating the address failed Duplicate Address Detection (<raw>DAD</raw>) and cannot be used. This occurs when another host on the network is already using the same IPv6 address.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed to allocate pin</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_pin.cpp#L46" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_pin.cpp:46</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a <raw>GPIO</raw> pin cannot be configured as an output during <raw>LED</raw> testing. This typically happens if the pin is already in use, the pin designation is invalid, or there&#039;s a hardware configuration problem.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed to configure Player</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L42" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:42</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs during system initialization when the Player module fails to configure properly from the configuration file. The Player is responsible for playing G-code files from <raw>SD</raw> card. Configuration failure is non-fatal but player functionality will not be available.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed to create dispatch queue</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/libs/MessageQueue.cpp#L14" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MessageQueue.cpp:14</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during system initialization when the FreeRTOS queue creation for the message dispatch system fails. This is a critical error that indicates the system has run out of memory or heap space to allocate the queue. The queue is used to dispatch commands from multiple sources (<raw>USB</raw> serial, <raw>UART</raw> serial, Network, SDCard player thread) to the command processor.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed to load configuration override</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L248" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:248</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error message is sent in response to <mcode>M501</mcode> command when the configuration override file cannot be loaded. The file may not exist or may not be readable.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>failed to open file: %s.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L481" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:481</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;upload&#039; command cannot open the destination file for writing. This can happen due to invalid filename, write protection, <raw>SD</raw> card full, or <raw>SD</raw> card access issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed to resolve server hostname</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/smtp.h#L23" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>smtp.h:23</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SMTP</raw> result code indicating <raw>DNS</raw> resolution failure for the mail server hostname. This occurs when the <raw>DNS</raw> lookup cannot resolve the mail server name to an IP address.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed to resolve server hostname</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/http_client.h#L81" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>http_client.h:81</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>HTTP</raw> client result code indicating <raw>DNS</raw> resolution failure for the server hostname. This occurs when the <raw>DNS</raw> lookup cannot resolve the server name to an IP address.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed: Insufficient drive size to test</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L82" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:82</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the storage device has fewer than 128 sectors, making it too small to perform comprehensive disk I/O tests.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Failed: Read data differs from the data written</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L151" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:151</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when data read back from the storage device doesn&#039;t match what was written. This indicates data corruption, faulty storage media, or communication errors with the device.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FATAL: CDC setup failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L372" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:372</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when <raw>USB</raw> <raw>CDC</raw> (Communications Device Class) setup fails. The <raw>USB</raw> communication interface cannot be initialized, preventing <raw>USB</raw> serial communication with the host computer.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FATAL: malloc/sbrk out of memory</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L1023" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:1023</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This fatal error is sent directly to <raw>UART</raw> when the system runs out of heap memory and malloc fails. This is a FreeRTOS hook function that is called when memory allocation fails. The system cannot use printf here as that might allocate memory.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FATAL: planner failed to initialize, out of memory?</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L817" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:817</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the motion planner cannot allocate the block queue, typically due to insufficient memory. The system cannot function without the planner and will enter error mode.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FATAL: UART setup failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/main.cpp#L346" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:346</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>UART</raw> (Universal Asynchronous Receiver/Transmitter) hardware setup fails during system initialization in test mode. The system halts with a breakpoint when this critical communication interface cannot be initialized.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FATAL: UART setup failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L925" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:925</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs very early in <raw>main</raw>() when the primary <raw>UART</raw> hardware initialization fails. This prevents debug output and serial communication, making the system very difficult to diagnose or use.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FATAL:configure-robot: setup_tmc2660 failed for %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L308" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:308</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This fatal error occurs when <raw>TMC2660</raw> driver configuration fails for an actuator on the PrimeAlpha board. This causes robot configuration to fail completely. Check <raw>TMC2660</raw> configuration settings and <raw>SPI</raw> communication.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>fid already in use</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L30" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:30</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to create or assign a file identifier (fid) that is already in use by another file or directory reference in the Plan9 filesystem protocol. Each fid must be unique within a session, and this error prevents duplicate assignments that would cause conflicts.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>fid unknown or out of range</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L29" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:29</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs in the Plan9 network filesystem protocol when a file identifier (fid) being referenced is not known to the system or exceeds the valid range. The fid is used to track open files and directories in the 9P protocol. This error is triggered when operations attempt to use an fid that was never created or has already been closed, or when the fid number exceeds the maximum allowed value.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Filament Detector has detected a bulge in the filament</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/filamentdetector/FilamentDetector.cpp#L202" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>FilamentDetector.cpp:202</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This message occurs when the bulge detector pin is triggered, indicating that the filament has an abnormal bulge that could cause printing issues. The bulge detector is an optional sensor that monitors filament diameter irregularities.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Filament Detector has detected a filament jam</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/filamentdetector/FilamentDetector.cpp#L205" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>FilamentDetector.cpp:205</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This message occurs when the filament encoder detects that the extruder has moved but the filament has not moved through the detector (no pulses received). This indicates a filament jam, where the extruder is trying to push filament but it&#039;s stuck or jammed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>File descriptor in bad state</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L126" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:126</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for file descriptor in bad state. This error occurs when operations are attempted on a file descriptor that is in an invalid state for that operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>File exists</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L32" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:32</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to create a file or directory that already exists in the filesystem. This is typically returned from the Tcreate operation when <raw>mkdir</raw>() fails because the target directory name is already taken, or when a file creation is attempted at a path that already exists.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>File not found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L279" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:279</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the play command cannot open the specified G-code file. The file path may be incorrect or the <raw>SD</raw> card may not be properly mounted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>File not found: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L430" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:430</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;cat&#039; command attempts to open a file that doesn&#039;t exist or cannot be accessed for reading. The filename parameter is displayed to help identify which file was not found.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>File not found: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L567" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:567</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;load&#039; command attempts to load a configuration override file that doesn&#039;t exist or cannot be opened. The specified filename is displayed in the error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>File not found: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L1025" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:1025</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;md5sum&#039; command attempts to open a file that doesn&#039;t exist or cannot be accessed. The filename is displayed in the error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>file.open failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L143" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:143</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when <mcode>M23</mcode> (select file for printing) fails to open the specified file. The file may not exist, may be inaccessible, or the <raw>SD</raw> card may not be mounted properly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Finding bed failed, check the max_travel and initial height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L450" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:450</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the initial bed-finding operation fails during grid probing. This typically happens when the probe doesn&#039;t trigger within the <raw>max_travel</raw> distance, indicating either incorrect settings or a malfunctioning probe.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Finding bed failed, check the maxz and initial height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L453" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:453</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>findBed</raw>() operation fails, usually because the probe doesn&#039;t trigger before reaching <raw>max_z</raw> distance or the <raw>initial_height</raw> is set incorrectly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>first one seems to fail, but works next time</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/panel/Panel.cpp#L696" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Panel.cpp:696</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a comment indicating a known issue where the first <raw>disk_initialize</raw>() call to the external <raw>SD</raw> card may fail, but subsequent calls work correctly. This is likely due to timing issues or the <raw>SD</raw> card needing multiple initialization attempts. The code calls it once knowing it might fail, expecting the next access to succeed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>FLASHCFG: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L386" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:386</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Flash accelerator configuration register has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>For packet-oriented interfaces, the number of inbound packets that contained errors</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L199-203" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:199-203</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>MIB</raw>-II statistics documentation describing ifinerrors counter. This tracks inbound packets/frames that had errors preventing delivery to higher protocol layers.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Function not implemented</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L34" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:34</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned when an unsupported or unimplemented 9P protocol operation is requested. It&#039;s also used when operations with unsupported permission bits are attempted (such as certain <raw>DMDIR</raw> flags that aren&#039;t supported by the implementation).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>HALTED, M999 or $X to exit HALT state</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBSerial/USBSerial.cpp#L310" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>USBSerial.cpp:310</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This message is displayed when the system is halted (via Ctrl+X) in non-<raw>GRBL</raw> mode. It informs the user how to exit the halt state by either sending <mcode>M999</mcode> G-code command or the $X command. The receive buffer is flushed to clear any pending commands.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>HALTED, M999 or $X to exit HALT state\r\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/telnetd/telnetd.cpp#L217" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>telnetd.cpp:217</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This message is displayed when the user presses <raw>CTRL</raw>-X in non-<raw>GRBL</raw> mode to halt the system. It informs the user that the system is halted and provides instructions to exit the halted state using either <mcode>M999</mcode> or $X commands.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>handle_incoming_websocket: base64 encode failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L348" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:348</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during WebSocket handshake when base64 encoding of the accept key fails. This is part of the WebSocket protocol upgrade process and indicates a crypto/encoding issue.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>handle_upload: failed to open file for write</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L431" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:431</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>HTTP</raw> server receives a file upload but cannot open the destination file for writing. This could be due to <raw>SD</raw> card issues, permissions, or filesystem problems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>handle_upload: failed to write to file</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L442" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:442</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing uploaded file data to the filesystem fails. This indicates <raw>SD</raw> card errors or filesystem corruption.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>handle_upload: state error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L469" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:469</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the upload handler encounters an unexpected state, indicating a protocol or state machine error in the upload process.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Homing cycle failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L751" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:751</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the homing cycle is interrupted by a halt condition (kill button, limit trigger, etc.). All homed flags are cleared and homing must be restarted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>http_server_netconn_serve: badly formatted websocket request</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L649" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:649</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a WebSocket upgrade request is malformed or missing required headers (like the WebSocket key).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>http_server_netconn_serve: parse_headers failed with err: %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L617" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:617</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>HTTP</raw> header parsing fails, with the specific error code printed. This is a higher-level indication that the <raw>HTTP</raw> request could not be processed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>http_server_thread: netconn_accept received error %d, shutting down</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L730" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:730</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the <raw>HTTP</raw> server fails to accept a new connection. This causes the <raw>HTTP</raw> server thread to shut down, making the web interface unavailable.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>I/O error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L52" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:52</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for I/O errors. This error occurs when read/write operations to hardware devices fail due to hardware problems or device unavailability.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>I2C pin mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/i2c_api.c#L134" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>i2c_api.c:134</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when <raw>I2C</raw> <raw>SDA</raw> and <raw>SCL</raw> pins cannot be mapped to the same <raw>I2C</raw> peripheral, or invalid pins are specified.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_ADDR_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L73" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:73</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating an address parameter is not aligned on a word boundary. This is similar to <raw>SRC_ADDR_ERROR</raw> and <raw>DST_ADDR_ERROR</raw> but for operations with a single address parameter.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_COMPARE_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L70" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:70</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code returned by the Compare command when the source and destination data are not equal. Used to verify flash programming was successful by comparing written data with source data.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_COUNT_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L66" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:66</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating the byte count parameter is invalid - either not a multiple of 4 or exceeds the permitted range for the operation. Flash operations must work with word-aligned sizes.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_DST_ADDR_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:63</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating the destination address is not on the correct boundary. Different flash operations may require different alignment (word boundary or 256-byte boundary).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_INVALID_BAUD_RATE</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L77" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:77</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating an invalid baud rate was specified for <raw>UART</raw> configuration via <raw>IAP</raw>. The baud rate must be within the supported range for the system clock frequency.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_INVALID_CODE</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L76" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:76</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating an invalid unlock code was provided. Some <raw>IAP</raw> operations require a specific unlock code (typically <raw>0x0000ABCD</raw>) as a safety mechanism to prevent accidental flash modification.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_INVALID_COMMAND</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L61" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:61</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> (In-Application Programming) status code indicating an invalid or unrecognized <raw>IAP</raw> command was called. This occurs when the <raw>IAP</raw> command code passed to the <raw>IAP</raw> entry point is not one of the supported commands.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_INVALID_SECTOR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L67" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:67</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating the sector number is out of range or the end sector is less than the start sector. Flash sectors are numbered sequentially and range checks must pass.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_INVALID_STOP_BIT</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L78" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:78</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating an invalid stop bit setting was specified for <raw>UART</raw> configuration via <raw>IAP</raw>. Valid stop bit settings are typically 1 or 2 stop bits.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_PARAM_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L72" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:72</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating insufficient parameters were provided or a parameter value is invalid for the requested <raw>IAP</raw> command. Note the typo in the comment (&quot;nsufficient&quot; should be &quot;insufficient&quot;).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IAP_SRC_ADDR_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/iap_18xx_43xx.h#L62" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>iap_18xx_43xx.h:62</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>IAP</raw> status code indicating the source address provided for a copy or compare operation is not aligned on a word boundary (4 bytes). <raw>IAP</raw> flash operations require word-aligned addresses.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ignored while in ALARM state</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/laser/Laser.cpp#L136" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Laser.cpp:136</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This message occurs when trying to manually fire the laser while the system is in <raw>ALARM</raw>/<raw>HALT</raw> state. The command is ignored for safety.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Illegal argument.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L97" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:97</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_ARG</raw> (-16) error code. It indicates that an illegal or invalid argument was passed to a function.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Illegal value</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/err.h#L67" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.h:67</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a lwIP error code definition (<raw>ERR_VAL</raw> = -6) indicating invalid parameter values passed to network functions. This error occurs when a function receives a parameter that is out of range or inappropriate for the requested operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Illegal value.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L87" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:87</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_VAL</raw> (-6) error code. It indicates that an illegal or invalid value was passed to a function, such as an out-of-range parameter.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>inbound packets tossed because of error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L196" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:196</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Van Jacobson header compression statistics member tracking packets discarded due to decompression errors or other processing failures.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>inbound packets which were chosen to be discarded even though no errors had</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L195-196" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:195-196</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>MIB</raw>-II statistics documentation describing ifindiscards counter. This tracks packets discarded intentionally even when valid, typically due to buffer exhaustion.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Input/output error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L28" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:28</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is a general I/O error used when file operations fail. It&#039;s returned when file open, read, write, or seek operations fail, or when directory operations encounter errors. This is used extensively throughout the Plan9 code for filesystem operation failures.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Insufficient work area to run program</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L55" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:55</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the disk I/O test program doesn&#039;t have enough buffer space allocated to perform the tests. The buffer must be at least <raw>FF_MAX_SS</raw> + 4 bytes.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>interrupts in FLASH can&#039;t fire while we are setting up SPIFI</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/spifi-winbond.cpp#L84" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>spifi-winbond.cpp:84</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This comment explains why interrupts must be disabled during <raw>SPIFI</raw> (Serial Peripheral Flash Interface) setup. Since the code itself is running from <raw>FLASH</raw> via <raw>SPIFI</raw>, and <raw>SPIFI</raw> memory mode must be disabled during configuration, any interrupt handlers stored in <raw>FLASH</raw> cannot execute during this period. If an interrupt fired while <raw>SPIFI</raw> was being configured, it would cause a hard fault when trying to fetch the interrupt vector or handler code from inaccessible <raw>FLASH</raw> memory.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid - 5 registers required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L1197" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:1197</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the setregs command doesn&#039;t provide exactly 5 register values. The <raw>TMC2660</raw> driver requires 5 register values to be set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid argument</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L69" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:69</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for invalid argument. This is one of the most common errors, occurring when function parameters are invalid, out of range, or inappropriate for the requested operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid exchange</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L99" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:99</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for invalid exchange. This is a Linux-specific error code not commonly used in embedded systems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid flags</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/cpp/LocalFileSystem.cpp#L89-90" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LocalFileSystem.cpp:89-90</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when file open flags don&#039;t match any valid combination. When <raw>OPEN_INVALID</raw> is returned, the file open operation fails and returns <raw>NULL</raw>. This typically happens when unsupported flag combinations are passed to the file open function.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid frame, ignore it and free buffer.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/ethernet_api.c#L688" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ethernet_api.c:688</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error condition occurs when an ethernet frame is received with errors or exceeds the <raw>MTU</raw> size. The <raw>RINFO_ERR_MASK</raw> checks for multiple error flags including <raw>CRC</raw> errors, symbol errors, length errors, alignment errors, and receive overrun. When detected, the frame is discarded and the buffer is freed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid hostname: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L165" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:165</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the hostname specified in the configuration for <raw>DHCP</raw> is invalid. A valid hostname must be 63 characters or less, start with a letter, contain only letters/numbers/hyphens, and not end with a hyphen. The network will still attempt to start but without the hostname.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid ip address: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Network.cpp#L293" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:293</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the IP address configured in the network section is not a valid IP address format. The `<raw>ipaddr_aton</raw>` function failed to parse the string.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid IP address: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L172" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:172</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the IP address specified in the configuration (network.<raw>ip_address</raw>) cannot be parsed. A valid IP address must be in dotted-decimal format (e.g., <raw>192.168</raw>.<raw>1.100</raw>). If this error occurs along with other IP configuration errors, network initialization is aborted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid ip gateway: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Network.cpp#L299" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:299</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the gateway IP address configured in the network section is not a valid IP address format.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid IP gateway: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L182" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:182</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the IP gateway address specified in the configuration (network.<raw>ip_gateway</raw>) cannot be parsed. A valid gateway must be in dotted-decimal format (e.g., <raw>192.168</raw>.<raw>1.1</raw>). If this error occurs along with other IP configuration errors, network initialization is aborted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid IP Mask: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L177" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:177</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the IP netmask specified in the configuration (network.<raw>ip_mask</raw>) cannot be parsed. A valid netmask must be in dotted-decimal format (e.g., <raw>255.255</raw>.<raw>255.0</raw>). If this error occurs along with other IP configuration errors, network initialization is aborted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid ip netmask: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Network.cpp#L296" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:296</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the network mask configured in the network section is not a valid netmask format. The `<raw>ipaddr_aton</raw>` function failed to parse the netmask string.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid length error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L70" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:70</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for packets with invalid length fields. This tracks packets where the length field doesn&#039;t match the actual packet size or is out of valid range.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid MAC address: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L138" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:138</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>MAC</raw> address specified in the configuration file (network.<raw>mac_override</raw>) is not in the correct format. The <raw>MAC</raw> address must be exactly 17 characters in the format XX:XX:XX:XX:XX:XX with hexadecimal values. Network initialization is aborted if this error occurs.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid motor number</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L1180" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:1180</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the setregs command is given a motor number that exceeds the number of configured motors. Motor numbers start at 0.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>invalid no registers</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L1200" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:1200</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the setregs command is called without any register values.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid number of bits (%d) in serial format, should be 5..8</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/serial_api.c#L266" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>serial_api.c:266</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when serial data bits are configured outside the valid range of <raw>5-8</raw> bits.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid request code</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L103" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:103</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for invalid request code. This is a Linux-specific error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid request descriptor</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L100" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:100</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for invalid request descriptor. This is a Linux-specific error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid serial parity setting</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/serial_api.c#L279" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>serial_api.c:279</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when an invalid parity setting is specified (not None, Odd, Even, Forced1, or Forced0).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid slot</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L104" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:104</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for invalid slot. This is a Linux-specific error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Invalid stop bits specified</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/serial_api.c#L285" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>serial_api.c:285</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when stop bits are not 1 or 2.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IPv6 netif zone check failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/ip6_zone.h#L285" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ip6_zone.h:285</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Assertion macro to verify IPv6 address zone matches the network interface. This check fails if a scoped IPv6 address has a zone that doesn&#039;t correspond to the given netif.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>IPv6 zone check failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/ip6_zone.h#L281" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ip6_zone.h:281</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Assertion macro to verify IPv6 address zone validity. This check fails if a scoped IPv6 address (link-local, site-local) doesn&#039;t have a zone identifier when required, or has one when not appropriate.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>LCD_INTMSK_BERIM</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/lcd_18xx_43xx.h#L114" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>lcd_18xx_43xx.h:114</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>LCD</raw> controller interrupt mask bit for <raw>AHB</raw> master error interrupts. This enables interrupt generation when the <raw>LCD</raw> controller&#039;s <raw>AHB</raw> master encounters a bus error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Limit switch was hit - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/endstops/Endstops.cpp#L407" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Endstops.cpp:407</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when a limit switch is triggered during normal movement (not homing). The system enters a halt state and requires a reset or <mcode>M999</mcode> command to clear. This indicates the machine has moved beyond its safe travel limits.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>load config failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/testframework/unittests/tools/temperatureswitch/TEST_TemperatureSwitch.cpp#L168" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_TemperatureSwitch.cpp:168</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during unit testing when the TemperatureSwitch module fails to load its configuration. The test expects a valid TemperatureSwitch object after calling <raw>load_config</raw>(), and if it receives <raw>nullptr</raw>, the configuration loading has failed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>load config failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/testframework/unittests/tools/temperatureswitch/TEST_TemperatureSwitch.cpp#L216" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_TemperatureSwitch.cpp:216</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs in a different test case when the TemperatureSwitch module fails to load its configuration for the edge trigger test. Similar to the previous error, it indicates that the configuration loading returned <raw>nullptr</raw> instead of a valid object.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Local error lead to test abort</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/lwiperf.h#L56-58" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>lwiperf.h:56-58</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> lwIPerf (network performance testing tool) result code indicating the test was aborted due to a local error condition.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Local memory error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/http_client.h#L89" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>http_client.h:89</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>HTTP</raw> client result code indicating local memory allocation failure during <raw>HTTP</raw> client operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>log an error message and die(1)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L622" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:622</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> logging function declaration for fatal errors. This function logs an error message and terminates the <raw>PPP</raw> connection or process. Used for unrecoverable errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Low-level netif error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/err.h#L79" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.h:79</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a lwIP error code definition (<raw>ERR_IF</raw> = -12) indicating low-level network interface errors. This error occurs when there are hardware-level issues with the network interface, such as driver errors or interface not ready.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Low-level netif error.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L93" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:93</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_IF</raw> (-12) error code. It indicates a low-level error in the network interface layer, such as hardware failure or driver issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>LPC43XX_CORE_M0APP or LPC43XX_CORE_M0SUB must be defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis.h#L49" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis.h:49</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling for the <raw>LPC43XX</raw> chip with <raw>CORE_M0</raw> defined, but neither <raw>LPC43XX_CORE_M0APP</raw> nor <raw>LPC43XX_CORE_M0SUB</raw> is specified. The <raw>LPC43XX</raw> has multiple <raw>Cortex</raw>-M0 cores (<raw>M0APP</raw> for application and <raw>M0SUB</raw> for subsystem), and the build system needs to know which one is being targeted.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MAINCLKSEL: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L185" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:185</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Main clock source selection register has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MAINCLKSEL: WDT Oscillator selected but FREQSEL is undefined!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L277" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:277</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> When the watchdog oscillator is selected as main clock source, the frequency selection bits (<raw>FREQSEL</raw>) must be defined.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>memory allocation failures</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/debug.h#L56" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>debug.h:56</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Debug level comment describing the type of errors that should be logged at the <raw>SERIOUS</raw> level, primarily memory allocation failures.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Misc error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L75" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:75</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for miscellaneous errors that don&#039;t fit into other categories. This is a catch-all for various error conditions.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MotorDriverControl %c ERROR: chip select not defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L91" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:91</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>SPI</raw> chip select pin for the motor driver is not defined or is set to &quot;nc&quot; (not connected). A valid chip select pin is required for <raw>SPI</raw> communication with the motor driver chip.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MotorDriverControl %c ERROR: chip type not defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L99" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:99</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the chip type for the motor driver is not specified in the configuration. The chip type (e.g., <raw>DRV8711</raw> or <raw>TMC2660</raw>) must be defined to properly initialize the driver.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MotorDriverControl %c ERROR: Unknown chip type: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L116" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:116</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the specified chip type is not recognized. Currently supported chip types are &quot;<raw>DRV8711</raw>&quot; and &quot;<raw>TMC2660</raw>&quot;. Any other chip type specified in the configuration will trigger this error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MotorDriverControl %c ERROR: Unknown SPI Channel: %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L131" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:131</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when an invalid <raw>SPI</raw> channel number is specified. Only <raw>SPI</raw> channels 0 and 1 are supported on the board. The <raw>SPI</raw> channel determines which pins are used for <raw>SPI</raw> communication.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MotorDriverControl ERROR: axis must be one of XYZABC</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L85" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:85</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the specified axis is not one of the valid axis identifiers (X, Y, Z, A, B, or C). The axis specification must be a single character from this set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MotorDriverControl ERROR: axis not defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/motordrivercontrol/MotorDriverControl.cpp#L79" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>MotorDriverControl.cpp:79</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when configuring a motor driver control instance and neither the &#039;axis&#039; nor the deprecated &#039;designator&#039; configuration parameter has been specified. The axis/designator is required to identify which motor axis the driver controls.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>MSD is disabled</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/main.cpp#L123" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:123</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This is an informational message (though labeled as error in context) indicating that <raw>USB</raw> Mass Storage Device (<raw>MSD</raw>) functionality has been disabled either via the <raw>DISABLEMSD</raw> compile flag or through the <raw>msd_disable</raw> configuration option. This means the <raw>SD</raw> card won&#039;t be accessible as a <raw>USB</raw> drive when connected to a computer.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Net interface failed to initialize</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Network.cpp#L312" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:312</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the network interface fails to initialize. This could be due to hardware failure, driver issues, or <raw>LWIP</raw> stack problems. Network functionality will not be available.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Network not started due to errors in config</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L139" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:139</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is printed when network initialization fails due to invalid configuration. It appears after specific configuration errors (invalid <raw>MAC</raw> address, IP address, netmask, or gateway). Network functionality will not be available.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Network not started due to errors in config</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L186" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:186</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is printed when network initialization fails due to one or more invalid IP configuration parameters (IP address, netmask, or gateway). Network functionality will not be available when this error occurs.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No CHIP_* definition is defined</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when no chip family definition (like <raw>CHIP_LPC43XX</raw> or <raw>CHIP_LPC18XX</raw>) is provided. The <raw>CMSIS</raw> header files need to know which <raw>NXP</raw> microcontroller chip family is being targeted to include the correct peripheral definitions and memory maps. This must be defined in the build system.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No disk, or could not put SD card in to SPI idle state</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L212" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:212</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <raw>SD</raw> card initialization when the card fails to respond correctly to the <raw>CMD0</raw> (<raw>GO_IDLE_STATE</raw>) command. This could mean no <raw>SD</raw> card is inserted, the card is damaged, there&#039;s a connection problem, or the card doesn&#039;t support <raw>SPI</raw> mode. The firmware was unable to initialize the <raw>SD</raw> card into <raw>SPI</raw> idle state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No file loaded</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L206" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:206</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when <mcode>M26</mcode> (reset print) is issued but no file is currently loaded for printing. A file must be selected with <mcode>M23</mcode> before it can be reset.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No network detected</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L656" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:656</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;net&#039; command is used but no network interface has been detected or initialized. This typically means the network module is not enabled or has failed to initialize.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No strategy found to handle G%d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L311" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:311</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a leveling G-code (<gcode>G29</gcode>, <gcode>G31</gcode>, <gcode>G32</gcode>) is issued but no leveling strategy is configured or enabled to handle it. A leveling strategy must be configured in the config file (delta calibration, three-point, delta grid, or cart grid).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No strategy found to handle G%d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L313" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:313</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a G-code command (<gcode>G29</gcode>-<gcode>G32</gcode>, except <gcode>G30</gcode>) is issued but no configured strategy (leveling or calibration) can handle it. This could mean no strategy is configured or the configured strategy doesn&#039;t support that particular G-code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>No such file or directory</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L27" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:27</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to access a file or directory that doesn&#039;t exist in the filesystem. This is commonly returned during walk operations when a path component cannot be found, or when operations reference non-existent files.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not connected.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L92" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:92</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_CONN</raw> (-11) error code. It indicates that the socket is not connected and the requested operation requires an active connection.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not in idle state after sending CMD8 (not an SD card?)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L223" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:223</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the <raw>SD</raw> card&#039;s response to <raw>CMD8</raw> (<raw>SEND_IF_COND</raw>) is unexpected. <raw>CMD8</raw> is used to determine if the card is <raw>SD</raw> v2.x or v1.x. If the response doesn&#039;t match either expected value, it suggests the inserted card may not be a valid <raw>SD</raw> card or is malfunctioning.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not supported compiler type</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_43xx.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Duplicate of the same error from <raw>config_43xx</raw>/<raw>cmsis_43xx</raw>.h. Triggered when using an unsupported compiler.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not supported compiler type</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_43xx_m0sub.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx_m0sub.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when compiling the M0 subsystem code with an unsupported compiler type.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not supported compiler type</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_43xx_m0app.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx_m0app.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when compiling the M0 application processor code with an unsupported compiler type. Only recognized compilers (<raw>ARM</raw>, <raw>GCC</raw>, <raw>IAR</raw>, etc.) are supported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not supported compiler type</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/config_43xx/cmsis_43xx.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_43xx.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when compiling with a compiler that is not recognized by the <raw>CMSIS</raw> headers for <raw>LPC43XX</raw>. The supported compilers are checked earlier in the file, and if none match, this error is triggered. The developer needs to use a supported compiler (<raw>ARM</raw>, <raw>GCC</raw>, <raw>IAR</raw>, etc.).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Not supported compiler type</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/cmsis_18xx.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cmsis_18xx.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when attempting to compile the <raw>LPC18XX</raw> <raw>CMSIS</raw> headers with an unsupported or unrecognized compiler. The supported compilers include <raw>ARM</raw> Compiler, <raw>GCC</raw>, <raw>IAR</raw>, and others checked earlier in the file.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>not_ready_error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/Adc.cpp#L265" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Adc.cpp:265</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This counter is incremented when an <raw>ADC</raw> channel is sampled but the data is not ready (<raw>ADC_DR_DONE_STAT</raw> not set) or the read operation fails. The comment notes this is primarily meaningful in polled mode (burst mode) rather than interrupt mode, since interrupt mode only fires when data is ready. This error tracking can help debug timing issues or <raw>ADC</raw> configuration problems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>NOTE we cannot create these once ADC is running</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/Adc.cpp#L43" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Adc.cpp:43</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This comment warns that <raw>ADC</raw> objects cannot be created after the <raw>ADC</raw> system has started running. The constructor checks both that there&#039;s room for more instances (`ninstances &lt; Adc::<raw>num_channels</raw>`) and that the <raw>ADC</raw> is not running (`!running`). Creating <raw>ADC</raw> instances while the <raw>ADC</raw> is active could cause conflicts or undefined behavior in the interrupt handlers and sampling routines.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Nothing set NOTE Usage is M143 S0 P300 where &lt;S&gt; is the hotend index and &lt;P&gt; is the maximum temp to set</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L370" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:370</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This informational message occurs when using <mcode>M143</mcode> to set maximum temperature without providing the P parameter. It reminds the user of the correct usage.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>NOTICE: This MCU is deprecated, and cannot guarantee proper function</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L675" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:675</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This notice occurs when the firmware detects it is running on an <raw>LPC1768</raw> <raw>MCU</raw> (rather than <raw>LPC1769</raw>). The <raw>LPC1768</raw> is deprecated and may not function properly with current firmware versions. Users should upgrade to <raw>LPC1769</raw>-based boards.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ok - Invalid G53</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L191" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:191</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when <gcode>G53</gcode> (machine coordinate mode) command is used but the last modal command was not G0, G1, G2, or G3. <gcode>G53</gcode> makes the next movement command use machine coordinates, but it requires a valid movement command. If the last modal command was greater than G3, it&#039;s invalid.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ok - Invalid G53</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L205" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:205</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when <gcode>G53</gcode> is followed by a command that is not G0 or G1. <gcode>G53</gcode> must be used with linear movement commands (G0 or G1) to specify machine coordinates. If the following command is not a G0 or G1, or if there is no G command at all, the <gcode>G53</gcode> is considered invalid.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Only P0 and P1 supported</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L332" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:332</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a G-code probe command uses the P parameter to select a strategy, but specifies a value other than 0 (leveling) or 1 (calibration). Only these two strategy indexes are supported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>open failed, File: %s.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L238" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:238</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>M28</gcode> (start upload) command when the system fails to open the specified file for writing. This could happen if the <raw>SD</raw> card is not present, write-protected, the path is invalid, or there&#039;s insufficient space. The filename is extracted from the <gcode>M28</gcode> command line.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>OpenDrain not supported on LPC2368</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/pinmap.c#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>pinmap.c:63</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when trying to configure a pin in OpenDrain mode on the <raw>LPC2368</raw>, which doesn&#039;t support this pin mode.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Operation in progress.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L86" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:86</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_INPROGRESS</raw> (-5) error code. It indicates that an asynchronous operation is still in progress and has not yet completed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Operation would block.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L88" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:88</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_WOULDBLOCK</raw> (-7) error code. It indicates that the operation cannot complete immediately and would block waiting for resources or completion. This is typically used in non-blocking socket operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>other error will provide a hint what went wrong, but except for assertions, no real error handling is implemented</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/sys.h#L131-132" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sys.h:131-132</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Comment indicating that mutex creation may fail but there is minimal error handling beyond assertions. Programmers should expect crashes on mutex creation failure rather than graceful degradation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>out of memory</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/CommandShell.cpp#L1187" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CommandShell.cpp:1187</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when there is insufficient memory to initialize the xmodem transfer buffer. This is a critical error that prevents file transfers.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Out of memory error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/err.h#L57" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.h:57</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a lwIP error code definition (<raw>ERR_MEM</raw> = -1) indicating memory allocation failures in the network stack. This error occurs when the network stack runs out of memory for buffers, control blocks, or other network-related structures.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Out of memory error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L71" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:71</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for memory allocation failures during packet processing. This tracks when the network stack cannot allocate memory for incoming packets or internal structures.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Out of memory error.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L82" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:82</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string is returned by <raw>lwip_strerr</raw>() when <raw>ERR_MEM</raw> (-1) error code is encountered. It indicates that the network stack has run out of memory for buffers, packets, or other dynamic allocations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Overtemperature Prewarning</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L1061" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1061</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the <raw>TMC2660</raw> stepper driver chip detects that its temperature is getting too high. This is a pre-warning level indicating the chip is warm but still functional. Action should be taken to reduce current or improve cooling before it reaches shutdown temperature.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Overtemperature Shutdown</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L1068" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1068</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical warning occurs when the <raw>TMC2660</raw> driver chip has reached its thermal shutdown threshold and has shut down to prevent damage. The motor will not operate until the chip cools down. This indicates a serious thermal management problem that must be addressed (reduce current, improve heat sinking, check for shorts).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PARAM_INVALID_FREQ</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/power_api.h#L72" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>power_api.h:72</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Error code for power parameter setup when the specified frequency is out of range. Valid range is greater than 0 and up to <raw>50</raw> MHz.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PARAM_INVALID_MODE</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/power_api.h#L73" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>power_api.h:73</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Error code when an invalid power parameter mode is specified. Valid modes are <raw>PARAM_DEFAULT</raw> (0), <raw>PARAM_CPU_PERFORMANCE</raw> (1), <raw>PARAM_EFFICIENCY</raw> (2), and <raw>PARAM_LOW_CURRENT</raw> (3).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>parse_headers: bad header</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L597" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:597</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when an <raw>HTTP</raw> header cannot be parsed correctly, indicating malformed <raw>HTTP</raw> requests from the client.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>parse_headers: hdrbuf pbuf_copy_partial failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L588" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:588</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when copying <raw>HTTP</raw> headers from the network buffer fails during header parsing.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>parse_headers: methbuf pbuf_copy_partial failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L533" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:533</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when copying the <raw>HTTP</raw> method (<raw>GET</raw>, <raw>POST</raw>, etc.) from the network buffer fails during header parsing.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>parse_headers: reqbuf pbuf_copy_partial failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L553" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:553</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when copying the <raw>HTTP</raw> request <raw>URI</raw> from the network buffer fails during header parsing.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PCLKSEL0: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L369" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:369</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Peripheral clock selection register 0 has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PCLKSEL1: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L373" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:373</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Peripheral clock selection register 1 has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PCONP: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L377" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:377</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Power control for peripherals register has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>peer failed to authenticate itself</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L565" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:565</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> authentication function comment. This callback is invoked when the remote peer fails authentication (wrong username/password).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PHY reports id %04lX %04lX - not an SMSC 8720A\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/Drivers/LPC17XX_Ethernet.cpp#L147" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LPC17XX_Ethernet.cpp:147</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the Ethernet <raw>PHY</raw> chip identification does not match the expected <raw>SMSC</raw> 8720A chip ID. The firmware reads the <raw>PHY</raw> ID registers and compares them to the expected value. If they don&#039;t match, it means either the wrong <raw>PHY</raw> chip is installed, there&#039;s a hardware problem, or the <raw>PHY</raw> is not responding correctly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>pinmap mis-match</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/capi/pinmap_common.c#L42" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>pinmap_common.c:42</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This fatal error occurs when trying to merge two peripheral pin mappings that are incompatible (neither is NC and they&#039;re not equal). This typically happens during peripheral initialization when two conflicting pin assignments are detected. The system will halt after printing this error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>pinmap not found for peripheral</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/capi/pinmap_common.c#L57" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>pinmap_common.c:57</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This fatal error occurs when looking up which peripheral corresponds to a given pin, but the pin is not found in the peripheral map table. This indicates an attempt to use a pin with a peripheral it doesn&#039;t support, or an invalid pin number. System halts after this error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>pins on this port cannot generate interrupts\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/gpio_irq_api.c#L124" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>gpio_irq_api.c:124</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when trying to set up <raw>GPIO</raw> interrupts on a pin/port that doesn&#039;t support external interrupts.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>pins on this port cannot generate interrupts\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/gpio_irq_api.c#L124" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>gpio_irq_api.c:124</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This fatal error occurs on <raw>LPC1768</raw>/<raw>LPC2368</raw> when trying to configure a <raw>GPIO</raw> interrupt on a port other than <raw>GPIO0</raw> or <raw>GPIO2</raw>. The LPC17xx hardware only supports interrupts on these two ports. Attempting to use pins on <raw>GPIO1</raw>, <raw>GPIO3</raw>, or <raw>GPIO4</raw> for interrupt purposes will trigger this error and halt the system.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Please use ARM Compiler Toolchain V4.0.677 or later!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/core_cmInstr.h#L38" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cmInstr.h:38</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Same toolchain version check for <raw>LPC11U24</raw> device.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Please use ARM Compiler Toolchain V4.0.677 or later!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/core_cmFunc.h#L38" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cmFunc.h:38</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Another instance of the <raw>ARM</raw> Compiler version check in the function definitions header.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Please use ARM Compiler Toolchain V4.0.677 or later!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/core_cmInstr.h#L38" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>core_cmInstr.h:38</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This compile-time error occurs when using an <raw>ARM</raw> Compiler Toolchain older than version <raw>4.0</raw>.677. The <raw>CMSIS</raw> library requires this minimum version for proper functionality.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PLL_FREQ_NOT_FOUND</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/power_api.h#L62" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>power_api.h:62</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Error code returned when the specified frequency cannot be achieved under the specified conditions (mode).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PLL_INVALID_FREQ</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/power_api.h#L60" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>power_api.h:60</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Error code returned when the specified <raw>PLL</raw> frequency is out of the acceptable range. This applies to both input and output frequencies for the main <raw>PLL</raw> setup.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PLL_INVALID_MODE</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/power_api.h#L61" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>power_api.h:61</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Error code returned when an invalid <raw>PLL</raw> mode is specified. Valid modes are <raw>CPU_FREQ_EQU</raw> (0), <raw>CPU_FREQ_LTE</raw> (1), <raw>CPU_FREQ_GTE</raw> (2), and <raw>CPU_FREQ_APPROX</raw> (3).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PLL_NOT_LOCKED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/power_api.h#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>power_api.h:63</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Error code returned when the <raw>PLL</raw> fails to lock. When this occurs, no changes are made to the <raw>PLL</raw> setup to maintain system stability.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PLL0CFG: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L347" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:347</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Compile-time validation that <raw>PLL0</raw> configuration register doesn&#039;t have any reserved bits set. Reserved bits must remain at their default values.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PLL1CFG: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L351" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:351</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Compile-time validation that <raw>PLL1</raw> configuration register doesn&#039;t have any reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ppp_error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L621" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:621</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> logging function declaration for error messages. This function is used throughout the <raw>PPP</raw> stack to log error-level messages.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ppp_ierrors</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L181" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:181</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> statistics structure member tracking receive errors. This counter increments for various <raw>PPP</raw> layer receive errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ppp_oerrors</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L184" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:184</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> statistics structure member tracking transmit errors. This counter increments for various <raw>PPP</raw> layer transmission errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Probe failed to complete, check the initial probe height and/or initial_height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L330" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:330</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when delta grid probing fails to complete successfully. This usually indicates the <raw>initial_height</raw> setting is too high, the bed is too low, or there are probe connection issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Probe failed to complete, check the initial probe height and/or initial_height settings</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L331" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:331</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <gcode>G31</gcode> probing command fails to complete. This could be due to incorrect <raw>initial_height</raw> settings, probe not triggering, or the probe hitting the configured <raw>max_travel</raw> before finding the bed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Probe failed to complete, probe not triggered or other error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ThreePointStrategy.cpp#L121" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:121</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>G29</gcode> three-point leveling test when probing fails. The probe may not have triggered at one or more points.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Probe failed to complete, probe not triggered or other error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ThreePointStrategy.cpp#L144" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:144</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>G32</gcode> three-point leveling when probing fails at one or more of the three probe points.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Probe failed to complete, probe not triggered or other error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ThreePointStrategy.cpp#L135" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:135</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <gcode>G29</gcode> test probe points command fails. This happens when the probe doesn&#039;t trigger at any of the three test points or encounters other errors during the probing process.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Probe failed to complete, probe not triggered or other error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ThreePointStrategy.cpp#L158" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:158</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <gcode>G32</gcode> three-point probing command fails. Similar to the <gcode>G29</gcode> error, this happens when the probe doesn&#039;t trigger properly or encounters errors during the three-point leveling calibration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>programming error in lwIP and the developer should be notified</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/sys.h#L365" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sys.h:365</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Function documentation warning that negative return values indicate programming errors in lwIP itself, not user code errors. These should be reported to lwIP developers.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Protocol error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L120" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:120</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for protocol errors. This error occurs when there are violations of communication protocol specifications or unexpected protocol states.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Protocol error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L73" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:73</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for protocol-level errors. This tracks packets with protocol violations or unexpected protocol states.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Protocol wrong type for socket</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L140" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:140</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for protocol type mismatch. This error occurs when attempting to use a protocol with a socket type that doesn&#039;t support it (e.g., using <raw>TCP</raw> protocol with a datagram socket).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PwmOut pin mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/pwmout_api.c#L114" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>pwmout_api.c:114</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when attempting to initialize <raw>PWM</raw> on a pin that doesn&#039;t support <raw>PWM</raw> functionality.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>PwmOut pin mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/pwmout_api.c#L114" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>pwmout_api.c:114</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This fatal error occurs when trying to initialize <raw>PWM</raw> output on a pin that doesn&#039;t support <raw>PWM</raw> functionality. The <raw>pinmap_peripheral</raw>() lookup returns NC (Not Connected) when the pin isn&#039;t in the PinMap_PWM table, indicating the pin cannot be used for <raw>PWM</raw>. This will halt the system after printing the error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_ADDRESS_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L294" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:294</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating an address error. This bit is set when a misaligned address is used for a command (erx = detected during execution, c = cleared by read).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_BLOCK_LEN_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L295" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:295</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating a block length error. This occurs when the transferred block length doesn&#039;t match the block length set by the <raw>SET_BLOCKLEN</raw> command (er = detected in response, c = cleared by read).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_CARD_ECC_FAILED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L303" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:303</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating the card&#039;s internal <raw>ECC</raw> (Error Correction Code) failed to correct a data error. This indicates data corruption that the card&#039;s <raw>ECC</raw> couldn&#039;t fix (ex = detected during execution, c = cleared by read).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_CC_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L304" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:304</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating a card controller error. This is an internal card error that prevented the command from completing successfully.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_COM_CRC_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L301" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:301</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating a <raw>CRC</raw> check failed on the previous command. This indicates communication errors between the host and card (er = detected in response, b = cleared by next command).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_ERASE_SEQ_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L296" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:296</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating an error in the sequence of erase commands. This occurs when an erase command is not part of a valid erase sequence (must set start and end addresses before erase).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_ERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L305" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:305</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating a general error occurred. This is a catch-all error bit for errors that don&#039;t fit other specific categories.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>R1_LOCK_UNLOCK_FAILED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L300" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:300</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw>/<raw>MMC</raw> card R1 response status bit indicating a card lock/unlock operation failed. This occurs when the password provided for card lock/unlock is incorrect or the operation cannot be completed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>read PHY %lu failed!\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/Drivers/LPC17XX_Ethernet.cpp#L71" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LPC17XX_Ethernet.cpp:71</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to read from an Ethernet <raw>PHY</raw> register times out. Similar to the write operation, it waits for <raw>EMAC_MII_RD_TOUT</raw> iterations for the <raw>PHY</raw> to become not busy. If the timeout is exceeded, the read operation fails, indicating a hardware communication problem with the Ethernet <raw>PHY</raw> chip.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Redlib does not support C++</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/cr_startup_lpc43xx.cpp#L34" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>cr_startup_lpc43xx.cpp:34</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a compile-time error that prevents the use of Red Suite&#039;s Redlib library with C++ code. Redlib is a lightweight C library that doesn&#039;t include C++ support. This error is triggered when both `__cplusplus` (indicating C++ compilation) and `__REDLIB__` (indicating Redlib library usage) are defined. The code enforces the use of Newlib or another C++ compatible library when compiling C++ code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Remote I/O error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L170" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:170</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for remote I/O errors. This error occurs when I/O operations to remote systems fail.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>RFS specific error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L122" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:122</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for Remote File Sharing specific error. Linux-specific error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Routing error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L72" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:72</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Statistics counter for routing errors. This tracks packets that cannot be routed to their destination due to missing routes or routing table issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Routing problem</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/err.h#L63" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.h:63</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a lwIP error code definition (<raw>ERR_RTE</raw> = -4) indicating network routing failures. This error occurs when the network stack cannot find a route to the destination address or when the routing table is misconfigured.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Routing problem.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L85" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:85</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_RTE</raw> (-4) error code. It indicates that the network stack cannot find a route to the destination address.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>rx not allowed while printing or busy</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/CommandShell.cpp#L1163" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CommandShell.cpp:1163</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to initiate an xmodem receive while the system is busy executing commands or printing. The system must be idle to perform file transfers.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ry not allowed while printing or busy</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/CommandShell.cpp#L1210" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CommandShell.cpp:1210</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when trying to initiate a ymodem receive while the system is busy. File transfers require an idle system.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SCS: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L339" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:339</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Compile-time validation error that occurs when the <raw>SCS</raw> (System Control and Status) register configuration has invalid values in reserved bit positions. Reserved bits must be 0 or 1 only.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SD V1 or V2 card with SDHC descriptor!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L570" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:570</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error indicates the opposite inconsistency - a card was detected as standard capacity (V1 or V2) but has a <raw>CSD</raw> structure version 1, which is only valid for <raw>SDHC</raw> cards. This also suggests a malformed or corrupted card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SD_INVALID_APP_CMD</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/inc/sdmmc.h#L149" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sdmmc.h:149</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SD</raw> card enum value indicating an invalid <raw>SD</raw> application command. <raw>SD</raw> application commands (<raw>ACMD</raw>) must be preceded by <raw>CMD55</raw>, and this value represents an application command that is not recognized or supported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SDCard failed to initialize</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/main.cpp#L107" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:107</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error message is displayed when the <raw>SD</raw> card initialization fails. The <raw>disk_initialize</raw>() function returns non-zero on failure. This can happen if the <raw>SD</raw> card is not inserted, is damaged, has connection issues, or is improperly formatted. This is a critical error as Smoothieware relies on the <raw>SD</raw> card for configuration files and G-code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SDHC card with regular SD descriptor!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L550" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:550</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error indicates an inconsistency where a card was detected as <raw>SDHC</raw> (high capacity) but has a <raw>CSD</raw> structure version 0, which is only valid for standard capacity cards. This suggests a malformed or corrupted card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Serial pinout mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/serial_api.c#L89" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>serial_api.c:89</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when <raw>UART</raw> TX and RX pins cannot be mapped to the same <raw>UART</raw> peripheral.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>serial_baud</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/serial_api.c#L179" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>serial_api.c:179</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when an unsupported baud rate is specified for serial communication. Only predefined baud rates are supported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Server responded with an error code</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/http_client.h#L87" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>http_client.h:87</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>HTTP</raw> client result code indicating the server returned an <raw>HTTP</raw> error status code (4xx or 5xx response codes).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Set 512-byte block timed out</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L275" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:275</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs after successful card initialization when attempting to set the block size to 512 bytes using <raw>CMD16</raw>. Standard capacity cards require this step, while high capacity cards have a fixed 512-byte block size. A timeout here suggests communication issues with the <raw>SD</raw> card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Set this to 1 to call tcp_abort when tcp_close fails with memory error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/httpd_opts.h#L299" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd_opts.h:299</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Configuration option to forcibly abort <raw>TCP</raw> connections when <raw>tcp_close</raw>() fails due to memory shortage. This prevents memory exhaustion when the <raw>HTTP</raw> server has lower priority than other protocols.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>shell_thread: ERROR: Failed to start the timer</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Shell.cpp#L127" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Shell.cpp:127</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the shell thread fails to start its timer, which is needed for periodic operations. This indicates a system resource issue.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>shell: accept socket error: %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Shell.cpp#L183" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Shell.cpp:183</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the network shell fails to accept a new socket connection. The errno value is printed to help diagnose network issues.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>shell: write_back: ERROR magic was bad</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Shell.cpp#L46" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Shell.cpp:46</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs in the network shell when the magic number check fails, indicating corrupted data or protocol error in the shell communication.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>shell: write_back: error writing</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/Shell.cpp#L52" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Shell.cpp:52</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the network shell fails to write data back to the client, indicating network issues or the client disconnecting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SHORT to ground on channel A</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L1076" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1076</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the <raw>TMC2660</raw> driver detects a short circuit to ground on motor channel A (one of the two motor coils). This indicates a wiring problem or motor failure. The driver will shut down the affected channel to protect itself.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SHORT to ground on channel B</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/drivers/TMC26X.cpp#L1084" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TMC26X.cpp:1084</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when the <raw>TMC2660</raw> driver detects a short circuit to ground on motor channel B (the second motor coil). This indicates a wiring problem or motor failure. The driver will shut down the affected channel to protect itself.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>show error pages when parsing a request fails</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/httpd_opts.h#L232" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd_opts.h:232</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Configuration option to enable error page generation in the <raw>HTTP</raw> server when request parsing fails. When disabled, the server just closes the connection on parse errors.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP stack can use only one of the APIs {raw, netconn}</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_opts.h#L79" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_opts.h:79</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Compile-time error check ensuring <raw>SNMP</raw> is configured to use exactly one <raw>API</raw> (either raw or netconn, not both). This prevents configuration conflicts.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP stack needs a receive API and UDP {raw, netconn}</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_opts.h#L83" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_opts.h:83</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Compile-time error check ensuring <raw>SNMP</raw> has a receive <raw>API</raw> configured (either raw or netconn). <raw>SNMP</raw> cannot function without one of these APIs enabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_COMMITFAILED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L119" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:119</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating commit operation failed. This error occurs during multi-phase <raw>SET</raw> operations when the commit phase fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_GENERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L110" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:110</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> general error code (5) for errors that don&#039;t fit other categories. This is used when a specific error type cannot be determined.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_NOERROR</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L103" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:103</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating no error (success). This is the standard success return value for <raw>SNMP</raw> operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_UNDOFAILED</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L120" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:120</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating undo operation failed. This error occurs during multi-phase <raw>SET</raw> operations when the undo/rollback phase fails.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_WRONGENCODING</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L114" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:114</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating wrong encoding. This error occurs when the value encoding doesn&#039;t match the expected format for the <raw>OID</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_WRONGLENGTH</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L113" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:113</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating wrong length for the value. This error occurs when <raw>SET</raw> operations specify a value with incorrect length for the <raw>OID</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_WRONGTYPE</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L112" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:112</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating wrong data type. This error occurs when <raw>SET</raw> operations specify a value with incorrect data type for the <raw>OID</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SNMP_ERR_WRONGVALUE</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/snmp_core.h#L115" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>snmp_core.h:115</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SNMP</raw> error code indicating wrong value. This error occurs when <raw>SET</raw> operations specify a value that is out of range or inappropriate for the <raw>OID</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Sorry the function/compatibility test failed. (rc=%d)\nFatFs will not work with this disk driver</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/TEST_diskio.cpp#L306" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TEST_diskio.cpp:306</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error is displayed when any of the disk I/O compatibility tests fail. The return code indicates which specific test failed, and the message warns that the FatFs filesystem will not work with the current disk driver.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SPI format error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/spi_api.c#L159" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>spi_api.c:159</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when an invalid <raw>SPI</raw> format configuration is specified (bits per frame or mode).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SPI pinout mapping failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/capi/spi_api.c#L107" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>spi_api.c:107</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Runtime error when <raw>SPI</raw> pins (<raw>MOSI</raw>, <raw>MISO</raw>, <raw>SCLK</raw>) cannot all be mapped to the same <raw>SPI</raw> peripheral.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Srmount error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L118" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:118</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for <raw>RFS</raw> srmount error. Linux-specific error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>stepticker is not accurate</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/StepTicker.cpp#L61" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>StepTicker.cpp:61</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the timer setup completes but the actual frequency achieved doesn&#039;t match the requested frequency. The `permod` value indicates the deviation. This could affect motion accuracy but is not fatal. The system continues to run but step timing may not be perfectly accurate.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>strategy #%d did not handle G%d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L319" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:319</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a specific leveling strategy (selected with P parameter) exists but doesn&#039;t recognize or handle the G-code command. This usually indicates the wrong strategy was selected for the operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>strategy #%d did not handle G%d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L336" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:336</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a specific strategy was selected with the P parameter, but that strategy didn&#039;t handle the G-code command. The strategy exists but doesn&#039;t support that particular operation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>strategy #%d is not loaded</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L324" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:324</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to use a leveling strategy by index (P parameter) that doesn&#039;t exist. The index is out of range of the loaded strategies.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Streams pipe error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/errno.h#L135" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>errno.h:135</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>POSIX</raw> errno definition for <raw>STREAMS</raw> pipe errors. This is for System V <raw>STREAMS</raw>, not commonly used in embedded systems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SYSAHBCLKDIV: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L189" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:189</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> System <raw>AHB</raw> clock divider must be in range <raw>0-255</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SYSOSCCTRL: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L169" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:169</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> System oscillator control register configuration has invalid reserved bits set for <raw>LPC11U24</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SYSPLLCLKSEL: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L177" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:177</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> System <raw>PLL</raw> clock source selection value must be in range <raw>0-3</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>SYSPLLCTRL: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L181" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:181</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> System <raw>PLL</raw> control register has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>T%d invalid tool</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/toolmanager/ToolManager.cpp#L51" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ToolManager.cpp:51</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to select a tool (T command) that doesn&#039;t exist or is invalid. The system halts with this error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>tcp_close failed to enqueue the FIN</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/tcp.h#L255" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>tcp.h:255</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>TCP</raw> flag definition comment explaining that <raw>TF_CLOSEPEND</raw> indicates <raw>tcp_close</raw>() couldn&#039;t enqueue the <raw>FIN</raw> packet and will retry in the <raw>TCP</raw> timer. This happens when memory is low.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Telnetd: ERROR Null instance or rport is wrong: %p - %u, %d\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/telnetd/telnetd.cpp#L392" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>telnetd.cpp:392</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the Telnet daemon receives a callback for a connection but the stored instance pointer is <raw>NULL</raw> or the remote port doesn&#039;t match the expected value. This is a sanity check that indicates corrupted connection state, possibly due to memory corruption or race conditions. The connection is aborted when this occurs.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Temperature reading is unreliable on %s HALT asserted - reset or M999 required</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L440" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:440</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This critical error occurs when temperature readings return infinity values during a heat-and-wait command (<mcode>M109</mcode>/<mcode>M190</mcode>). This indicates a sensor failure or disconnection, and the system halts to prevent damage.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>TemperatureSwitch: ERROR: named switch %s does not exist</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperatureswitch/TemperatureSwitch.cpp#L232" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureSwitch.cpp:232</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs during runtime when the temperature switch tries to control a switch that doesn&#039;t exist. This happens if the referenced switch name in the config doesn&#039;t match any loaded switch modules.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>The LPC18XX Chip include path is used for this build, but</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc18xx.h#L45" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc18xx.h:45</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the first part of a two-part compile-time error that occurs when <raw>chip_lpc18xx</raw>.h is being used (indicating <raw>LPC18XX</raw> chip selection) but the <raw>CHIP_LPC18XX</raw> preprocessor symbol is not defined. This indicates a build configuration mismatch.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>The LPC43XX Chip include path is used for this build, but</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/chip_lpc43xx.h#L45" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>chip_lpc43xx.h:45</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the first part of a two-part compile-time error indicating that the <raw>LPC43XX</raw> chip headers are being used but the <raw>CHIP_LPC43XX</raw> symbol is not defined. This is a build configuration error.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>The number of outbound packets which were chosen to be discarded even though no errors had</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/stats.h#L221-222" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>stats.h:221-222</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>MIB</raw>-II statistics documentation describing ifoutdiscards counter. This tracks outbound packets discarded intentionally even when valid, typically due to buffer or resource constraints.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>There was a fatal error in the config.ini this must be fixed to continue\nOnly some shell commands are allowed and sdcard access</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L852" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:852</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is the detailed error message stored and displayed to users when configuration fails. It informs users that the <raw>config.ini</raw> must be fixed and that only limited functionality is available.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>This disk tastes funny! (%d) I only know about type 0 or 1 CSD structures</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L578" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:578</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This humorous error message occurs when the <raw>CSD</raw> structure version is neither 0 nor 1, which are the only two valid values according to the <raw>SD</raw> specification. The %d placeholder shows the invalid structure version number. This indicates a corrupted or non-compliant <raw>SD</raw> card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Timeout waiting for v1.x card</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L236" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:236</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to initialize an <raw>SD</raw> v1.x card. The <raw>ACMD41</raw> (<raw>SD_SEND_OP_COND</raw>) command is sent repeatedly to initialize the card, but the card never reports as initialized within the timeout period (5000 iterations). This indicates a faulty or incompatible <raw>SD</raw> v1.x card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Timeout waiting for v2.x card</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/USBDevice/USBMSD/SDCard.cpp#L254" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SDCard.cpp:254</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Similar to the v1.x timeout, this error occurs when an <raw>SD</raw> v2.x card fails to initialize within the timeout period. The <raw>ACMD41</raw> command with high capacity flag is sent repeatedly, but the card never completes initialization. This suggests a faulty or incompatible <raw>SD</raw> v2.x/<raw>SDHC</raw> card.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Timeout.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L84" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:84</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error string corresponds to <raw>ERR_TIMEOUT</raw> (-3) error code. It indicates that a network operation timed out waiting for a response or completion.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>tmr0 setup failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/StepTicker.cpp#L57" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>StepTicker.cpp:57</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the hardware timer (<raw>TMR0</raw>) setup fails during StepTicker initialization. This is a critical error that prevents the step generation system from working. Without this timer, the stepper motors cannot be controlled. This could indicate a hardware failure or incorrect timer configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Too many open files</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/plan9/plan9.cpp#L36" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>plan9.cpp:36</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error is returned when the system has reached its maximum limit for open files or file identifiers. The Plan9 implementation has limits defined as <raw>MAXFIDS</raw> (32 fids) and <raw>MAXENTRIES</raw> (32 entries), and this error prevents exceeding these limits to avoid resource exhaustion.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Transmit error lead to test abort</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/lwiperf.h#L60-61" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>lwiperf.h:60-61</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> lwIPerf result code indicating the test was aborted due to transmission errors (failure to send data).
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Truncated long line %d in: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigSources/FileConfigSource.cpp#L39" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>FileConfigSource.cpp:39</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when reading a configuration file and a line exceeds the buffer size of 132 characters (131 + <raw>null</raw> terminator). If the line is not a comment (doesn&#039;t contain &#039;#&#039;), this warning is printed with the line number and filename. The excess characters are discarded until the next newline or end of file.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Try to post a message to an mbox - may fail if full</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/sys.h#L297" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>sys.h:297</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Function documentation indicating that <raw>sys_mbox_trypost</raw>() may fail if the mailbox is full, returning <raw>ERR_MEM</raw>. This is used for non-blocking message posting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unable to find included config file: %s\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigSources/FileConfigSource.cpp#L112" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>FileConfigSource.cpp:112</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when an `include` directive in a configuration file references a file that cannot be found. The system attempts to locate the included file in multiple locations (current path, /sd, /local), and if none succeed, this error message is displayed with the filename that could not be found.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unable to properly set sensor settings, make sure you specify all required values</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L334" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:334</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when using <mcode>M305</mcode> to set sensor-specific optional parameters fails. This happens when not all required parameters for the sensor type are provided, or when invalid parameter combinations are specified.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>unable to set trim, is endstops enabled?</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/DeltaCalibrationStrategy.cpp#L402" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaCalibrationStrategy.cpp:402</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to set trim values but the endstops module is not accessible. The endstops module must be enabled for trim adjustment to work.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>unable to set trim, is endstops enabled?</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/scaracal/SCARAcal.cpp#L93" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SCARAcal.cpp:93</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <raw>SCARA</raw> calibration when attempting to set trim but the endstops module is not available.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unexpected error occured</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/testframework/easyunit/testcase.cpp#L166" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>testcase.cpp:166</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when an unexpected exception is thrown during test execution that is not a standard exception. This is a catch-all handler that captures any exception type not previously caught. The test framework marks the test as having an error and continues execution.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>unknown</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/communication/GcodeDispatch.cpp#L398" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>GcodeDispatch.cpp:398</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error message is output when a Gcode command is marked as having an error (<raw>is_error</raw> flag set) but no specific error description was provided in the <raw>txt_after_ok</raw> field. This indicates an error occurred but the handler didn&#039;t set a descriptive error message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>unknown app for port: %d\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L433" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:433</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a <raw>TCP</raw> connection is received on a port that doesn&#039;t have a registered handler. The firmware supports specific ports (80 for <raw>HTTP</raw>, 23 for Telnet, 564 for Plan9, 115 for <raw>SFTP</raw>), and any other port triggers this error message indicating an unexpected connection attempt.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unknown compiler</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/lpc_chip_43xx/inc/arm_math.h#L390" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>arm_math.h:390</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This compile-time error occurs when the <raw>ARM</raw> math library header is compiled with an unsupported compiler. The code checks for specific compiler toolchains (__CC_ARM for <raw>ARM</raw> Compiler, __GNUC__ for <raw>GCC</raw>, __ICCARM__ for <raw>IAR</raw>) and fails if none are detected. This ensures the library is only built with tested, compatible compilers.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unknown error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/smtp.h#L19" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>smtp.h:19</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>SMTP</raw> result code for unknown errors during email sending. This is a catch-all error when the specific failure reason cannot be determined.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unknown error</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/apps/http_client.h#L77" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>http_client.h:77</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>HTTP</raw> client result code for unknown errors. This is a catch-all error when the specific failure reason cannot be determined during <raw>HTTP</raw> client operations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unknown error.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/api/err.c#L110" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>err.c:110</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when <raw>lwip_strerr</raw>() is called with an error code that is out of range (positive or beyond the known error codes). It indicates an undefined or unexpected error code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Unknown ethernet packet type %04X\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/uip/Network.cpp#L492" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Network.cpp:492</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the Ethernet driver receives a frame with an EtherType value that is not IP (<raw>0x0800</raw>) or <raw>ARP</raw> (<raw>0x0806</raw>). The unknown EtherType is printed in hexadecimal format, and the packet is discarded. This could indicate network traffic that Smoothie doesn&#039;t support or corrupted frames.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>unknown switch %s.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L996" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:996</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to get or set the state of a switch that is not recognized or configured. The switch name must match a configured switch device.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>upload not allowed while printing or busy</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/simpleshell/SimpleShell.cpp#L471" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>SimpleShell.cpp:471</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the &#039;upload&#039; command is attempted while the machine is printing or busy executing other operations. File uploads block all operations and must only be done when the system is idle.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>USBCLKCFG: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC1768/system_LPC17xx.c#L365" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC17xx.c:365</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>USB</raw> clock configuration has invalid reserved bit values.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>USBCLKDIV: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L205" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:205</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>USB</raw> clock divider must be in range <raw>0-255</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>USBCLKSEL: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L201" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:201</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>USB</raw> clock source selection must be in range <raw>0-3</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>USBPLLCLKSEL: Value out of range!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L193" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:193</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>USB</raw> <raw>PLL</raw> clock source selection must be in range <raw>0-3</raw>.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>USBPLLCTRL: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L197" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:197</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> <raw>USB</raw> <raw>PLL</raw> control register has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>vjs_errorin</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L195" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:195</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Van Jacobson header compression statistics member tracking inbound packets with unknown type. This indicates malformed or corrupted compressed headers.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Wait on temperature aborted by kill</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/TemperatureControl.cpp#L450" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>TemperatureControl.cpp:450</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This message occurs when a heat-and-wait operation (<mcode>M109</mcode>/<mcode>M190</mcode>) is aborted by pressing the kill button or by the system entering halt state.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Want to handle any errors? Do it here.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/uart3_comms.c#L34" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>uart3_comms.c:34</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This is a comment indicating where error handling code should be added in the <raw>UART3</raw> interrupt handler. It&#039;s not an actual error message but a placeholder for developers to add custom error handling for <raw>UART</raw> errors (such as overrun, framing errors, parity errors, etc.) before the default ring buffer handler processes the data.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Want to handle any errors? Do it here.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/uart_comms.c#L64" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>uart_comms.c:64</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Same as above, but for the main <raw>UART</raw> (not <raw>UART3</raw>). This is a comment placeholder in the <raw>UART</raw> interrupt handler where custom error handling code should be added if needed. The comment appears before the default ring buffer handler is called.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING Watchdog is disabled</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/main.cpp#L219" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:219</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning is displayed when the watchdog timer is disabled (<raw>watchdog_timeout</raw> config <raw>value is</raw> <raw>0.1</raw> or less). The watchdog is a safety feature that resets the system if it becomes unresponsive. Disabling it means the system won&#039;t automatically recover from hangs or crashes, which could be dangerous in <raw>CNC</raw> applications.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: actuator %d rate exceeds base_stepping_frequency * ..._steps_per_mm: %f, setting to %f</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L648" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:648</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when an actuator&#039;s configured maximum rate (feedrate * <raw>steps_per_mm</raw>) exceeds the base stepping frequency. The max rate is automatically reduced to a safe value. This indicates the user configured too high a max rate for the stepping frequency.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: beta cannot be 0</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/Thermistor.cpp#L232" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:232</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the thermistor beta value is configured as zero. Beta is the thermistor coefficient and cannot be zero. This is a configuration error that makes the thermistor unusable.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: beta cannot be 0</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L234" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:234</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the beta value for thermistor calculations is 0 or negative, which would cause division by zero. Beta is required for thermistor temperature calculations.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: configure-planner: no planner section found. defaults loaded</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Planner.cpp#L46" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Planner.cpp:46</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs during configuration when the planner section is missing from the configuration file. The system will use default values for <raw>junction_deviation</raw>, <raw>z_junction_deviation</raw>, <raw>minimum_planner_speed</raw>, and <raw>planner_queue_size</raw>. This is a non-fatal error but indicates incomplete configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: could not find axis %c</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/currentcontrol/CurrentControl.cpp#L166" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CurrentControl.cpp:166</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when <gcode>M906</gcode> (set current in mA) is issued with an axis letter that doesn&#039;t have a corresponding name mapping. Valid axes are X, Y, Z, A, B, C which map to alpha, beta, gamma, delta, epsilon, zeta.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: Discarded ethernet frame that is too big: %08lX, %d - %d\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/Drivers/LPC17XX_Ethernet.cpp#L393" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LPC17XX_Ethernet.cpp:393</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when an incoming Ethernet frame is larger than the provided receive buffer. The frame information, actual length, and buffer size are printed. The frame is discarded to prevent buffer overflow. This could indicate a configuration mismatch or receipt of jumbo frames when not expected.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: duplicate config line replaced</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/ConfigCache.cpp#L46" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ConfigCache.cpp:46</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when a configuration value with the same checksum (meaning the same configuration key) already exists in the config cache and is being replaced with a new value. This typically happens when the config file contains duplicate entries for the same setting. The old value is freed and replaced with the new one.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: ESTOP is still latched, unlatch ESTOP to clear HALT</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/killbutton/KillButton.cpp#L59" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>KillButton.cpp:59</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when the emergency stop (<raw>ESTOP</raw>) button is still being held down after the system has been halted. The system detects that the halt state was cleared (perhaps manually) but the physical <raw>ESTOP</raw> button is still latched/pressed, so it warns the user to unlatch the <raw>ESTOP</raw> before attempting to continue.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: Failed to create %s voltage monitor</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L797" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:797</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a configured voltage monitor cannot be created, typically due to an invalid pin specification in the configuration. The voltage monitor name is included in the message.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: failed to start FastTicker (maybe nothing is using it?)</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L839" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:839</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the FastTicker timer system fails to start. This is usually not critical as it may simply mean no modules have attached to it. FastTicker provides high-frequency periodic callbacks.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: G53 with args is not supported</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L875" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:875</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when <gcode>G53</gcode> (move in machine coordinate system) is used with arguments directly (like &quot;<gcode>G53</gcode> <raw>X10</raw>&quot;). The correct usage is &quot;<gcode>G53</gcode>&quot; followed by a separate move command like &quot;G1 <raw>X10</raw>&quot;. The direct form is not supported.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: GPIO%d[%d] has already been allocated</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/Pin.cpp#L462" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Pin.cpp:462</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning is displayed when attempting to allocate a <raw>GPIO</raw> pin that has already been allocated to another function. The system uses a bitset to track which <raw>GPIO</raw> port/pin combinations are in use to prevent conflicts. This occurs when the `<raw>set_allocated</raw>()` function returns <raw>false</raw>, indicating the pin is already in use.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: load_config_override: this line was not handled: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L102" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:102</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when loading the config-override file and a line in the file cannot be processed by any handler. The unhandled line is displayed so the user can identify configuration that isn&#039;t being applied.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: negative coefficient in calculate_steinhart_hart_coefficients. Something may be wrong with the measurements</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/Thermistor.cpp#L219" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:219</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when calculating Steinhart-Hart coefficients from temperature/resistance pairs results in a negative coefficient. This indicates the measurements or configuration values are incorrect or don&#039;t make physical sense for a thermistor.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: negative coefficient in calculate_steinhart_hart_coefficients. Something may be wrong with the measurements</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/temperaturecontrol/Thermistor.cpp#L221" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:221</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when calculating Steinhart-Hart coefficients from temperature/resistance pairs results in a negative C coefficient, which is physically incorrect. This usually indicates errors in the input measurements. The code corrects it by using the absolute value.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: override will NOT be loaded on boot</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/main.cpp#L280" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:280</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning is displayed after <mcode>M500</mcode> (save settings) when the <raw>config_override</raw> setting is disabled in the main config. The settings are saved but won&#039;t be automatically loaded on next boot unless <raw>config_override</raw> is enabled.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: PLL1 is notr sourced by xtal</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/get-clk.cpp#L14" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>get-clk.cpp:14</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning (note the typo &quot;notr&quot; instead of &quot;not&quot;) occurs when <raw>PLL1</raw> is not sourced by the crystal oscillator (xtal). The code checks bits <raw>24-28</raw> of the <raw>PLL1</raw> register and expects the value to be <raw>0x06</raw>, indicating crystal source. If it&#039;s not, the function returns 0 and displays this warning. This indicates an unexpected clock configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: probe is not within tolerance: %f &gt; %f</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ThreePointStrategy.cpp#L320" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ThreePointStrategy.cpp:320</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the first probe point&#039;s Z value is not within the configured tolerance. Ideally, the first point should be at Z=0 (as it&#039;s used as the reference), and if it&#039;s off by more than the tolerance (default 0.03mm), this warning is issued.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: SlowTicker did not start</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/TestUnits/main.cpp#L360" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>main.cpp:360</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning appears when the SlowTicker timer system fails to start during test initialization. SlowTicker is used for lower-frequency periodic tasks. Tests may not function correctly if this system doesn&#039;t start.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: SPI channel %d, already inited</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/Spi.cpp#L16" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Spi.cpp:16</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when attempting to initialize an <raw>SPI</raw> channel that has already been initialized. The code maintains a static boolean array `<raw>channel_init</raw>[]` to track which <raw>SPI</raw> channels (0 or 1) have been initialized, and this message is displayed if you try to initialize the same channel twice.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: switch config: output pin has no known type: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/switch/Switch.cpp#L142" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Switch.cpp:142</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a switch output pin is specified but the output type is not recognized. Valid types are &quot;sigmadeltapwm&quot;, &quot;digital&quot;, and &quot;hwpwm&quot;.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: The config is bad for this temperature sensor</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/temperaturecontrol/Thermistor.cpp#L250" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Thermistor.cpp:250</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when attempting to use a thermistor that has been flagged as having a bad configuration. The <raw>bad_config</raw> flag is set when various configuration errors are detected during initialization.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING: Using E is deprecated, use A and B for channels 3 and 4</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/utils/currentcontrol/CurrentControl.cpp#L87" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>CurrentControl.cpp:87</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This warning occurs when the <gcode>M907</gcode> command is used with the old &#039;E&#039; parameter format for setting motor currents. The old format mapped E to channel 3 (now A) and A to channel 4 (now B). Users should update their configuration to use the new format.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING:config-LinearDeltaSolution: No linear delta section found, defaults used</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/arm_solutions/LinearDeltaSolution.cpp#L39" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LinearDeltaSolution.cpp:39</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a linear delta arm solution is selected but there&#039;s no &quot;linear delta&quot; section in the configuration file. Default values will be used for <raw>arm_length</raw> (250.0mm), <raw>arm_radius</raw> (124.0mm), and all tower offsets/angles (<raw>0.0</raw>). Users must add proper configuration or the delta will not move correctly.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING:config-RotaryDeltaSolution: No rotary delta section found</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/arm_solutions/RotaryDeltaSolution.cpp#L29" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>RotaryDeltaSolution.cpp:29</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a rotary delta arm solution is selected but there&#039;s no &quot;rotary delta&quot; section in the configuration file. Default values will be used for all rotary delta parameters (end effector length, base length, carbon rod length, servo horn length, etc.). This is acceptable if defaults are appropriate but users should verify the defaults match their hardware.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING:configure-robot: %s.microstepping settings needs three numbers 1,1,1 - SET to default</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L293" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:293</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the microstepping configuration for a stepper driver (like <raw>A5984</raw>) with three microstepping pins is not formatted as three numbers. Default 1/32 microstepping will be used.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING:configure-robot: %s.microstepping settings needs two numbers 1,1 - SET to default</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L268" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:268</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the microstepping configuration for a stepper driver (like <raw>A4988</raw>) is not formatted as two numbers. Default microstepping will be used (both pins set high). This is for boards with <raw>MS1</raw>/<raw>MS2</raw> pins.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>Warning:configure-robot: g92_offset config is bad</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L204" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:204</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the <raw>g92_offset</raw> configuration value cannot be parsed as three numbers (X, Y, Z). The <raw>g92_offset</raw> setting will not be applied.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WARNING:configure-robot: no &#039;motion control&#039; section found, defaults used</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/Robot.cpp#L140" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Robot.cpp:140</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the configuration file doesn&#039;t contain a &quot;motion control&quot; section. Default values will be used for motion control parameters like acceleration, junction deviation, etc. This is non-fatal but the user should add proper configuration.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>warning:grid radius is different read %f - config %f, overriding config</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/DeltaGridStrategy.cpp#L227" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>DeltaGridStrategy.cpp:227</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when the saved grid radius differs from the configured radius. Unlike grid size, the system allows this and overrides the configuration with the saved value.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>WDTOSCCTRL: Invalid values of reserved bits!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/libs/mbed/vendor/NXP/cmsis/LPC11U24/system_LPC11Uxx.c#L173" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>system_LPC11Uxx.c:173</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> Watchdog oscillator control register has invalid reserved bits set.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>we can&#039;t use interrupts in burst mode</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/src/Adc.cpp#L87" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Adc.cpp:87</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This comment explains a design decision: due to high <raw>IRQ</raw> overhead at 70KHz sampling rate, interrupts cannot be used with the <raw>ADC</raw> in burst mode. Instead, the <raw>ADC</raw> runs in burst mode (continuously sampling) and the values are polled by a slow timer. This avoids overwhelming the system with interrupt requests while still maintaining adequate sampling for thermistor readings.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>we failed to authenticate ourselves</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/netif/ppp/ppp_impl.h#L570" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ppp_impl.h:570</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> <raw>PPP</raw> authentication function comment. This callback is invoked when we (the local side) fail to authenticate to the remote peer.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>websocket_read: pbuf_copy_partial failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L211" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:211</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when copying data from the network buffer (pbuf) fails during WebSocket reading. This indicates a buffer management issue in the <raw>LWIP</raw> stack.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>websocket_read: WARNING FIN bit not set</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L217" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:217</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This warning occurs when a WebSocket frame is received without the <raw>FIN</raw> (final) bit set, indicating fragmented messages. Fragmented WebSocket messages are not currently supported by this implementation.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>websocket_write: error writing: %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L321" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:321</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when writing data to a WebSocket connection fails. The <raw>LWIP</raw> error code is printed. This could indicate network issues or the client disconnecting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>When a connection attempt fails, the error callback is currently called!</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/Firmware/Hal/network/lwip/include/lwip/tcp.h#L132" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>tcp.h:132</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> Documentation note indicating that when <raw>tcp_connect</raw>() fails, the error callback (not connected callback) is invoked. This is important for proper error handling in <raw>TCP</raw> client code.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>write PHY %lu %04X failed!\n</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/libs/Network/Drivers/LPC17XX_Ethernet.cpp#L42" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>LPC17XX_Ethernet.cpp:42</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when attempting to write to an Ethernet <raw>PHY</raw> register times out. The operation waits for <raw>EMAC_MII_WR_TOUT</raw> iterations for the <raw>PHY</raw> to become not busy, and if this timeout is exceeded, the write operation fails. This indicates a hardware communication problem with the Ethernet <raw>PHY</raw> chip.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>write_page: Failed to open: %s</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L72" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:72</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs in the <raw>HTTP</raw> server when it fails to open a file for serving via <raw>HTTP</raw>. The file path is specified but the file cannot be accessed, possibly due to it not existing, permissions issues, or <raw>SD</raw> card problems.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>write_page: got write error: %d</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/network/httpd/httpd.cpp#L92" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>httpd.cpp:92</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when the <raw>HTTP</raw> server encounters an error writing data to the network connection. The error code from <raw>netconn_write</raw> is printed. This could indicate network issues or the client disconnecting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>xTaskCreate failed</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/utils/player/Player.cpp#L317" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>Player.cpp:317</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when FreeRTOS fails to create the player thread due to insufficient memory or system resources. This is a critical error that prevents file playback from starting.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ZProbe not triggered</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L300" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:300</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when a <gcode>G30</gcode> probe operation completes without the probe being triggered. This means the probe traveled the maximum allowed distance without detecting the bed surface. Check probe wiring, <raw>max_z</raw> settings, and initial height.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ZProbe not triggered</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L298" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:298</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when a <gcode>G30</gcode> probe command completes but the probe was never triggered. This indicates the probe moved the full travel distance without detecting the bed, which could mean the probe is malfunctioning, not wired correctly, or the bed is too far away.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ZProbe pin not configured.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L263" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:263</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs during <gcode>G29</gcode>-<gcode>G32</gcode> processing when the ZProbe pin has not been configured or connected. The probe pin must be properly defined in the configuration before any probing operations can be performed.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ZProbe triggered before move, aborting command.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/Smoothieware/blob/edge/src/src/modules/tools/zprobe/ZProbe.cpp#L271" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:271</code>
    </a></div>
    </td>
    <td>
        <raw>V1</raw> This error occurs when the Z probe is already triggered before starting a probing move. This indicates either the probe is already touching the bed, there&#039;s a wiring issue, or the probe logic is inverted. The command is aborted to prevent damage.
    </td>
</tr>
<tr>
    <td>
        <div class="error-code"><code>ZProbe triggered before move, aborting command.</code></div>
        <div class="github-link-wrapper"><a href="https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/modules/tools/zprobe/ZProbe.cpp#L271" target="_blank" rel="noopener" class="github-link">
        <sl-icon name="github"></sl-icon>
        <code>ZProbe.cpp:271</code>
    </a></div>
    </td>
    <td>
        <raw>V2</raw> This error occurs when attempting to execute a probe command (<gcode>G29</gcode>-<gcode>G32</gcode>) but the probe is already triggered. The probe must not be triggered at the start of a probing operation.
    </td>
</tr>
</tbody>
</table>
