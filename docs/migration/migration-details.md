---
title: "Migration details"
permalink: /migration-details
---

{::nomarkdown}
<span id="migration-details"></span>
{:/nomarkdown}

This page provides detailed information about migrating to Smoothie, including configuration format differences, choosing the right version, and common pitfalls to avoid.

Keep your old configuration handy. Start with a [sample configuration for your board](/configuring-smoothie) and move the settings over as you check each part of the machine.

## Configuration formats {#configuration-format-comparison}

Smoothie V1 uses a flat configuration file format, while Smoothie V2 uses an INI-style format with sections. Understanding these differences is crucial for migration.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Each line has a setting and a value separated by whitespace. For example, these two lines set the X motor's steps per millimeter and maximum rate in mm/min.

```text
# Example V1 configuration (config file)
alpha_steps_per_mm                           80
alpha_max_rate                               30000.0
beta_steps_per_mm                            80
beta_max_rate                                30000.0
gamma_steps_per_mm                           1600
gamma_max_rate                               300.0
default_feed_rate                            4000
default_seek_rate                            4000
mm_per_arc_segment                           0.5
```

All settings are at the top level with descriptive names. Related settings are grouped by prefix (alpha, beta, gamma for axes).

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Put the motor settings in `[actuator]`. The prefix before the dot identifies the motor. The maximum rate is in mm/min.

```ini
# Example V2 configuration (config.ini)
[motion control]
default_feed_rate = 4000
default_seek_rate = 4000
mm_per_arc_segment = 0.5

[actuator]
alpha.steps_per_mm = 80
alpha.max_rate = 30000.0
beta.steps_per_mm = 80
beta.max_rate = 30000.0
gamma.steps_per_mm = 1600
gamma.max_rate = 300.0
```

Settings are organized into logical sections with cleaner syntax. Comments use `#` as in V1.

{::nomarkdown}
</v2>
</versioned>

{:/nomarkdown}

## Which firmware goes on your board {#choosing-between-v1-and-v2}

Use V1 firmware with [Smoothieboard V1](/smoothieboard-v1) and V2 firmware with [Smoothieboard V2 Prime](/smoothieboard-v2-prime). Check the board before downloading firmware.

Before migrating, you need to decide which version of Smoothie is right for your needs.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**Choose Smoothie V1 if you:**

- Have existing Smoothieboard hardware (3X, 4X, 5X series)
- Need a stable, well-tested firmware with years of production use
- Want extensive community support and documentation
- Are migrating from Marlin or GRBL with known working configurations
- Prefer a mature ecosystem with proven reliability
- Don't need cutting-edge features or latest hardware support

**V1 advantages:**
- Stability from years of use
- Extensive documentation
- Large user base and community support
- Wide compatibility with existing tools and software
- Flat configuration format is simple for basic setups

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**Choose Smoothie V2 if you:**

- Have new Smoothieboard V2 hardware
- Need support for modern microcontrollers and peripherals
- Want improved performance and advanced features
- Are building a new machine and can test thoroughly
- Need better configuration organization for complex setups
- Want to be on the latest development branch

**V2 advantages:**
- Modern architecture and codebase
- INI-style configuration is clearer for complex machines
- Better performance on newer hardware
- Improved modularity and extensibility
- Active development with new features

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Hardware Compatibility:</strong> Make sure your board is compatible with the version you choose. Smoothie V2 requires V2-compatible hardware and will not run on V1 boards.
</sl-alert>
{:/nomarkdown}

## Moving your settings {#general-tips}

When migrating to Smoothie:

- Back up your existing configuration before making changes
- Start with a fresh config file from the Smoothie repository as a template
- Transfer settings gradually rather than all at once
- Test each major change before proceeding to the next
- Consult the [troubleshooting guide](/troubleshooting) if you encounter issues

Start with the motors and endstops. Verify each axis before you run a job. Then set up the other parts of your machine, such as the spindle, extruder, or heaters.

## Checks before the first job {#common-migration-pitfalls}

Avoid these common mistakes when migrating to Smoothie.

### Configuration errors

Copy a setting into the same section as in the sample. Use `#` for comments. Check [Configuring Smoothie](/configuring-smoothie) for the file format and where to save it.

**Syntax mistakes:**
- V1: separate the setting and its value with spaces (`alpha_steps_per_mm 80`, not `alpha_steps_per_mm80`)
- V2: use an equals sign (`alpha.steps_per_mm = 80`)
- Both: comments start with `#`

**Unit confusion:**
- Smoothie uses **millimeters** as the primary unit, not inches
- Feed rates are in **mm/minute**, not mm/second
- Steps per mm must account for microstepping settings
- Acceleration values are in **mm/s²**

### Motor direction and homing

Jog each motor a small distance before you try homing. On V1, put `!` after the direction pin, for example `alpha_dir_pin 0.5!`. On V2, you can set `alpha.reversed = true` in `[actuator]`. See the [pin modifiers](/pin-configuration) and the [endstop guide](/guide-endstops) to check which way an axis homes and which switch it should hit.

**Inverted axes:**
- Motors may run backwards compared to your old firmware
- Invert with `!` on the direction pin (V1, as above) or `reversed = true` (V2)
- Test each axis individually before running complex moves

**Homing issues:**
- Endstop logic may be inverted (`^` for pull-up, `!` for invert)
- Homing directions are set per axis (`alpha_homing_direction` on V1)
- Whether you home to minimum (0) or maximum depends on your machine layout

### Temperature control

Choose the thermistor by its type in the [Temperature Control guide](/temperaturecontrol). Check that its reading makes sense at room temperature and changes in the right direction before turning on a heater. Once the sensor and heater are working, follow the [PID autotuning instructions](/temperaturecontrol-pid-autotuning).

- Smoothie uses different thermistor table numbers than Marlin, so verify that your thermistor type matches the table number
- PID values from Marlin or other firmwares won't work directly. Always run PID autotune after migration (`M303`)
- Different heater and cooling setups need different PID values

### Network and communication

Check that your host connects over [USB](/usb) or [Ethernet](/network). If you are using a hardware serial port, match its baud rate in the firmware and host. Check the [G-code reference](/supported-g-codes) before you run a file from another firmware.

- The default baud rate is 115200, which differs from some firmwares
- Network configuration requires IP settings if you use Ethernet
- USB serial and network can be used at the same time
- Some G-codes work differently, especially `M` commands. RepRap G-code is mostly compatible, but verify critical commands

### Motion settings {#performance-issues}

If a motor stalls, check its [driver settings](/stepper-motors), current, microstepping, acceleration, and maximum speed. If only arcs are giving trouble, check the arc settings in your version's sample configuration.

- If motors stall or skip steps, reduce the `max_rate` values
- Check that the microstepping settings match the driver configuration
- Verify that acceleration isn't too aggressive for your machine
- Short segments (arcs, circles) can overwhelm the planner. Increase `mm_per_arc_segment` if curves are jerky
- Reduce `junction_deviation` if corners are rounded too much

### SD card {#file-system-and-sd-cards}

Use a [FAT32 card](/sd-card) and put the configuration in its root directory. V1 reads `config` or `config.txt`. V2 reads `config.ini`.

- Use FAT32 formatted cards (not exFAT or NTFS)
- Some high-capacity cards don't work reliably. Class 10 or better and 32GB or smaller is recommended
- The config file must be in the root directory of the SD card
- Check the filename for typos, it is a common mistake

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="lightbulb"></sl-icon>
  <strong>Tip:</strong> Keep your old firmware configuration file as reference. Comment out sections in your new Smoothie config as you verify they work, so you can track migration progress.
</sl-alert>
{:/nomarkdown}

If something still doesn't work, see [Troubleshooting](/troubleshooting) or [ask the community](/irc).

## Appendix: older V2 configuration example

This comes from the older wiki and has not been checked against the current firmware. The current V2 sample configuration puts motor settings in `[actuator]` (see above), and V2 comments start with `#`, not `;`. The older text said V2 settings were "organized into logical sections with cleaner syntax" and that comments use semicolons instead of hash marks. It also said to invert a V2 axis with `dir_pin = !`, and that V1 is "battle-tested". Older example:

```ini
; Example V2 configuration (config.ini)
[motion control]
default_feed_rate = 4000
default_seek_rate = 4000
mm_per_arc_segment = 0.5

[alpha]
steps_per_mm = 80
max_rate = 30000.0

[beta]
steps_per_mm = 80
max_rate = 30000.0

[gamma]
steps_per_mm = 1600
max_rate = 300.0
```
