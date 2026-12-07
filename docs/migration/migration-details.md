---
title: "Migration details"
permalink: /migration-details
---

{::nomarkdown}
<span id="migration-details"></span>
{:/nomarkdown}

Keep your old configuration handy. Start with a [sample configuration for your board](/configuring-smoothie) and move the settings over as you check each part of the machine.

## Configuration formats {#configuration-format-comparison}

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Each line has a setting and a value separated by whitespace. For example, these two lines set the X motor's steps per millimeter and maximum rate in mm/min.

```text
alpha_steps_per_mm 80
alpha_max_rate 30000
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Put the motor settings in `[actuator]`. The prefix before the dot identifies the motor. The maximum rate is in mm/min.

```ini
[actuator]
alpha.steps_per_mm = 80
alpha.max_rate = 30000
```

{::nomarkdown}
</v2>
</versioned>

{:/nomarkdown}

## Which firmware goes on your board {#choosing-between-v1-and-v2}

Use V1 firmware with [Smoothieboard V1](/smoothieboard-v1) and V2 firmware with [Smoothieboard V2 Prime](/smoothieboard-v2-prime). Check the board before downloading firmware.

## Moving your settings {#general-tips}

Start with the motors and endstops. Verify each axis before you run a job. Then set up the other parts of your machine, such as the spindle, extruder, or heaters.

## Checks before the first job {#common-migration-pitfalls}

### Configuration errors

Copy a setting into the same section as in the sample. Use `#` for comments. Check [Configuring Smoothie](/configuring-smoothie) for the file format and where to save it.

### Motor direction and homing

Jog each motor a small distance before you try homing. On V1, put `!` after the direction pin, for example `alpha_dir_pin 0.5!`. On V2, you can set `alpha.reversed = true` in `[actuator]`. See the [pin modifiers](/pin-configuration) and the [endstop guide](/guide-endstops) to check which way an axis homes and which switch it should hit.

### Temperature control

Choose the thermistor by its type in the [Temperature Control guide](/temperaturecontrol). Check that its reading makes sense at room temperature and changes in the right direction before turning on a heater. Once the sensor and heater are working, follow the [PID autotuning instructions](/temperaturecontrol-pid-autotuning).

### Network and communication

Check that your host connects over [USB](/usb) or [Ethernet](/network). If you are using a hardware serial port, match its baud rate in the firmware and host. Check the [G-code reference](/supported-g-codes) before you run a file from another firmware.

### Motion settings {#performance-issues}

If a motor stalls, check its [driver settings](/stepper-motors), current, microstepping, acceleration, and maximum speed. If only arcs are giving trouble, check the arc settings in your version's sample configuration.

### SD card {#file-system-and-sd-cards}

Use a [FAT32 card](/sd-card) and put the configuration in its root directory. V1 reads `config` or `config.txt`. V2 reads `config.ini`.

If something still doesn't work, see [Troubleshooting](/troubleshooting) or [ask the community](/irc).
