---
permalink: /on-boot-gcode
layout: default
title: on_boot.gcode - Startup G-code File
---

{::nomarkdown}
<span id="on_bootgcode---startup-g-code-file"></span>
{:/nomarkdown}

The `on_boot.gcode` file is a special G-code file that Smoothieware automatically executes when the board boots up. This feature allows you to run initialization commands, homing sequences, or startup configurations without manual intervention. It executes automatically every time your Smoothieboard powers up or resets, making it ideal for machine initialization and startup routines.

If you put an `on_boot.gcode` file on the Smoothieboard SD card, Smoothie can play it after startup. Start with a file that sets things such as units or positioning mode. Smoothie can run it again after a reset, even if you are in the middle of setting up the machine.

## What is on_boot.gcode?

`on_boot.gcode` is a standard G-code file stored on your Smoothieboard's SD card that runs automatically after the board completes its boot sequence. Think of it as a startup script for your CNC machine, 3D printer, laser cutter, or other Smoothie-controlled device. The [Player module](/player) looks for it on startup when the option is enabled.

### Common Use Cases

Typical uses are:

- Automatic homing on power-up
- Setting default temperatures for hotends or heated beds
- Initializing tool positions or offsets
- Loading saved settings or profiles
- Running calibration routines
- Setting default speeds and acceleration values
- Enabling/disabling specific features for your workflow
- Moving to a safe parking position after boot

Use it for settings you want to start with each time, such as units, positioning mode or acceleration. Keep homing, heating and other operations that need a person at the machine in a separate file you can run when ready.

## Location and File Format

### File Location

The file must be placed in the root directory of your Smoothieboard's SD card:

```
/sd/on_boot.gcode
```

When you connect your Smoothieboard via USB, the SD card appears as a removable drive. Simply copy the `on_boot.gcode` file to the root of this drive, alongside your `config` file.

### File Format

The file uses standard G-code format:

- One command per line
- Comments start with `;` or `()`
- Standard G-code syntax (same as any G-code file)
- Case insensitive ({::nomarkdown}<gcode>G28</gcode>{:/nomarkdown} and {::nomarkdown}<gcode>g28</gcode>{:/nomarkdown} are equivalent)
- Blank lines are ignored

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="lightbulb"></sl-icon>
  <strong>Tip:</strong> Keep your on_boot.gcode file simple and fast. Complex routines that take a long time will delay your machine being ready to use.
</sl-alert>
{:/nomarkdown}

## Configuration

The `on_boot.gcode` feature is controlled by two configuration options in your `config` file:

| Option | Default Value | Description |
| ------ | ------------- | ----------- |
| <setting v1="on_boot_gcode_enable" v2="player.on_boot_gcode_enable"></setting> | `true` | Enable or disable automatic execution of the on_boot.gcode file |
| <setting v1="on_boot_gcode" v2="player.on_boot_gcode"></setting> | `/sd/on_boot.gcode` | Path to the G-code file to execute on boot |

### Enabling on_boot.gcode

The Player enables this by default and looks for `/sd/on_boot.gcode`. To set the path explicitly, use the example for your firmware.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```text
on_boot_gcode_enable true
on_boot_gcode /sd/on_boot.gcode
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[player]
on_boot_gcode_enable = true
on_boot_gcode = /sd/on_boot.gcode
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Disabling on_boot.gcode

To temporarily disable the feature without deleting the file, set `on_boot_gcode_enable` to `false` in the same place (on V1, `on_boot_gcode_enable false`). You can also comment out the line (`# on_boot_gcode_enable true`), but then Smoothie uses the default of `true`. Keep that line in the config. Removing it puts Smoothie back on the default of `true`.

## Execution Timing

The `on_boot.gcode` file executes:

- After the board completes booting (typically 2-3 seconds after power-on)
- After the configuration file is loaded
- Before any other commands from the console or host software
- On every reset or power cycle (not just cold boots)

**Important:** the on_boot.gcode file runs on EVERY boot, including resets and watchdog timer resets. Ensure your commands are safe to run repeatedly.

The Player starts the file after the configuration loads. Watch the console on the first reset and check the machine before sending any more commands.

## Practical Examples

Run the homing and motion examples below by hand on a machine you have checked. Keep them out of the startup file.

### Example 1: Simple Homing on Startup

The most common use case is to automatically home your machine when it powers up:

```gcode
; Home all axes on startup
G28 ; Home X, Y, and Z axes
```

For 3D printers, you might want to home and then move to a specific position:

```gcode
; Home and move to printing start position
G28          ; Home all axes
G0 Z10       ; Raise Z to 10mm
G0 X0 Y0     ; Move to front-left corner
```

### Example 2: 3D Printer Initialization

A more comprehensive startup sequence for a 3D printer:

```gcode
; 3D Printer startup sequence
G21          ; Set units to millimeters
G90          ; Use absolute positioning
M82          ; Set extruder to absolute mode
G28          ; Home all axes
G0 Z50       ; Raise Z to safe height
G0 X10 Y10   ; Move to safe position
M104 S0      ; Ensure hotend is off
M140 S0      ; Ensure bed is off
```

### Example 3: CNC Mill Initialization

For a CNC mill, you might want to ensure safe startup conditions:

```gcode
; CNC Mill startup sequence
G21          ; Metric units
G90          ; Absolute positioning
G17          ; XY plane selection
M5           ; Ensure spindle is off
G28.2 Z0     ; Home Z axis only (safe for mill)
G53 G0 Z-5   ; Move to machine coordinates Z safe height
M0           ; Pause for user to verify before homing XY
```

### Example 4: Laser Cutter Startup

Do not rely on startup G-code to keep a laser safe. Avoid automatic laser arming, homing, and travel moves at boot. Have a qualified person verify the machine's laser output and independent door and other safety interlocks before enabling laser power. See the [laser cutter installation guide](/laser-cutter-guide) for more context.

### Example 5: Loading Saved Settings

You can use `on_boot.gcode` to load settings saved with {::nomarkdown}<mcode>M500</mcode>{:/nomarkdown}:

```gcode
; Load saved settings
M501         ; Load settings from config-override
```

## Best Practices

### Do's

- Keep it simple: Fast, essential commands only
- Add comments: Document what each command does
- Test thoroughly: Verify commands work as expected before relying on auto-execution
- Use safe defaults: Assume unknown machine state at boot
- Home before moving: Always home axes before absolute position moves
- Turn off heaters/spindles: Ensure tools are off by default

### Don'ts

- **Don't include long delays**: Avoid {::nomarkdown}<mcode>M0</mcode>{:/nomarkdown} (pause) or long {::nomarkdown}<gcode>G4</gcode>{:/nomarkdown} (dwell) commands
- **Don't assume positions**: Never move without homing first
- **Don't start tools automatically**: Don't turn on spindles, lasers, or heaters without user confirmation
- **Don't use complex macros**: Keep logic simple and straightforward
- **Don't exceed machine limits**: Stay within safe travel ranges

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Safety Warning:</strong> Never include commands in on_boot.gcode that could cause damage if the machine state is unknown (e.g., moving axes without homing, turning on heaters to high temperatures, or starting spindles/lasers).
</sl-alert>
{:/nomarkdown}

## Troubleshooting

### on_boot.gcode Not Executing

If your `on_boot.gcode` file is not running on boot:

1. Check the filename: Must be exactly `on_boot.gcode` (case may matter on some systems)
2. Verify location: File must be in the root directory of the SD card (`/sd/on_boot.gcode`)
3. Check configuration: Check that `on_boot_gcode_enable` is true in the configuration for your firmware.
4. Verify the path: Check that the configured path matches the file on the card.
5. Check file format: Ensure the file is plain text, not a Word document or other format
6. Look for errors: Connect via console and watch for error messages during boot

### Commands Not Working as Expected

If commands execute but don't work correctly:

1. Test individually: Try each command manually via console to verify syntax
2. Check prerequisites: Some commands require specific machine states or modules enabled
3. Add delays: Some hardware needs time to respond; add small `G4 P500` (500ms delay) between commands
4. Verify configuration: Ensure required modules (endstops, motors, etc.) are configured
5. Check console output: Watch the console during boot for error messages

### Partial Execution

If only some commands execute:

1. Check for errors: An invalid command may stop execution
2. Verify G-code syntax: Use a G-code validator or test commands individually
3. Look for file corruption: Try recreating the file from scratch
4. Check line endings: Use Unix-style line endings (LF), not Windows (CRLF)

### Debugging Tips

Connect a [console](/console-commands) and watch its output as the board starts. If you have motion or heater commands to test, run those separately while you are at the machine.

Enable verbose output in your config to see detailed execution (this comes from the older wiki and has not been checked against the current firmware):

```
loglevel 4
```

Then watch the console during boot to see what's happening.

You can also test your `on_boot.gcode` file manually by playing it:

```
play /sd/on_boot.gcode
```

## Version Compatibility

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

### Smoothieware v1

The `on_boot.gcode` feature is fully supported in Smoothieware v1 with the configuration options documented above.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

### Smoothieware v2

Smoothieware v2 also supports boot-time G-code execution. Both versions use the same file path by default. Put the startup settings under `[player]` on V2.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Related Features

### config-override

{::nomarkdown}
The <a href="/configuring-smoothie#config-overrides">config-override</a> file is created when you use the <mcode>M500</mcode> command to save settings. To load it explicitly from <code>on_boot.gcode</code>, use:
{:/nomarkdown}

```gcode
M501  ; Load settings from config-override
```

### Suspend and Resume G-code

Similar to `on_boot.gcode`, you can define G-code sequences for suspend and resume events:

- `after_suspend_gcode`: Runs when print is paused
- `before_resume_gcode`: Runs before resuming a paused print

See [Player Options](player-options) for details.

## Related Documentation

- [Player Module](player) - Handles G-code file playback
- [Player Options](player-options) - Configuration for boot, suspend, and resume behavior
- [SD Card](sd-card) - SD card setup and file management
- [Supported G-codes](supported-g-codes) - Complete G-code reference
- [Console Commands](console-commands) - Direct control via console
- [Configuring Smoothie](configuring-smoothie) - Main configuration guide

## Summary

The `on_boot.gcode` file provides a way to automate your machine's startup sequence. Just create a G-code file on your SD card. It runs every time the board boots, you can enable or disable it and customize the file path, and it uses standard G-code commands. Design startup sequences with safety in mind. Whether you're running a 3D printer, CNC mill, laser cutter, or other machine, it can save time and ensure consistent initialization every time you power on your Smoothieboard.

Check your SD card for `on_boot.gcode` when you take over a machine or change its config. To keep the file without running it, set `on_boot_gcode_enable` to `false`.
