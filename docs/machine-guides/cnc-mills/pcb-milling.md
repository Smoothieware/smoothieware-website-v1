---
permalink: /pcb-milling
layout: default
title: PCB Milling
---

{::nomarkdown}
<span id="pcb-milling"></span>
{:/nomarkdown}

<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  When using PCB milling one really needs to fully understand the CNC coordinate systems involved. See the <a href="http://wiki.linuxcnc.org/cgi-bin/wiki.pl?CoordinateSystems">LinuxCNC Coordinate Systems documentation</a> for more information.
</sl-alert>

A PCB can sit a little higher at one end than the other. Probe the board with `G32` before you mill it and Smoothie will adjust Z as it moves across the grid.

## Grid Leveling "By Two Corners"

In this mode you give Smoothie a starting point and the size of the rectangle to probe. If you only need it for one job, jog to where you want the grid to start and use `G32 R1 X0 Y0 A30 B30` for a 30 × 30 mm grid. Allow room for the probe offset if the probe and cutter are in different places.

If you always want this mode, add one of these settings to your existing grid configuration.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```text
leveling-strategy.rectangular-grid.only_by_two_corners true
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[cartesian grid leveling strategy]
only_by_two_corners = true
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## PCB Milling Configuration Examples

Use the examples to see where the settings go. Keep the steps per mm and travel limits that you have measured for your own mill.

### Basic Motion Settings

Set up and check [motion control](/motion-control) before you try probing.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**V1 Configuration:**
```
# PCB milling specific settings
alpha_steps_per_mm                           80        # Steps per mm for X axis
beta_steps_per_mm                            80        # Steps per mm for Y axis
gamma_steps_per_mm                           800       # Steps per mm for Z axis (higher resolution)

default_feed_rate                            500       # Default rate (mm/minute) for G1/G2/G3 moves
default_seek_rate                            1000      # Default rate (mm/minute) for G0 moves

alpha_max_rate                               6000      # Maximum rate in mm/min
beta_max_rate                                6000
gamma_max_rate                               300       # Slower Z for precision
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**V2 Configuration:**
```ini
[actuator]
alpha.steps_per_mm = 80
alpha.max_rate = 6000
beta.steps_per_mm = 80
beta.max_rate = 6000
gamma.steps_per_mm = 800
gamma.max_rate = 300

[motion control]
default_feed_rate = 500       # Default rate (mm/minute) for G1/G2/G3 moves
default_seek_rate = 1000      # Default rate (mm/minute) for G0 moves

```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Z-Probe Configuration

First check the signal and work through the [Z probe setup](/zprobe#configuration). If you have a V2 Prime with a free G_F connector, the [advanced endstop and probe board](/extensions/endstop-and-probe-inputs-advanced#config-probe) gives you an input for a powered probe. Input 7 takes a 12 or 24 V probe signal. For a tool touching a copper board to close a circuit, follow the wiring for a switch input.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**V1 Configuration:**
```
# Z-probe settings for PCB milling
zprobe.enable                                true
zprobe.probe_pin                             1.28!^   # Pin probe is attached to
zprobe.slow_feedrate                         5        # Mm/sec probe feed rate
zprobe.fast_feedrate                         100      # Move feedrate
zprobe.probe_height                          5        # How much above the bed to start probe

# Leveling strategy
leveling-strategy.rectangular-grid.enable    true
leveling-strategy.rectangular-grid.x_size    100      # Grid size in X direction
leveling-strategy.rectangular-grid.y_size    100      # Grid size in Y direction
leveling-strategy.rectangular-grid.grid_x_size 10     # Number of probe points in X
leveling-strategy.rectangular-grid.grid_y_size 10     # Number of probe points in Y
leveling-strategy.rectangular-grid.probe_offsets 0,0,0  # Probe offsets from nozzle/spindle
leveling-strategy.rectangular-grid.save      false    # Don't save grid to memory
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**V2 Configuration:**
```ini
[zprobe]
enable = true
probe_pin = nc         # Replace with the input and modifiers for your board
leveling = cartesian grid
slow_feedrate = 5        # Mm/sec probe feed rate
fast_feedrate = 100      # Move feedrate
probe_height = 5        # How much above the bed to start probe

[cartesian grid leveling strategy]
x_size = 100      # Grid size in X direction
y_size = 100      # Grid size in Y direction
grid_x_size = 10     # Number of probe points in X
grid_y_size = 10     # Number of probe points in Y
probe_offsets = 0,0,0  # Probe offsets from nozzle/spindle
save = false    # Don't save grid to memory
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Acceleration and Jerk Settings

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**V1 Configuration:**
```
# Acceleration settings for smooth PCB milling
acceleration                                 500       # Acceleration in mm/second/second
junction_deviation                           0.01      # Similar to GRBL's "max_jerk" (lower = slower cornering)

# Per-axis acceleration (optional for finer control)
alpha_acceleration                           500
beta_acceleration                            500
gamma_acceleration                           100       # Lower Z acceleration for precision
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**V2 Configuration:**
```ini
[motion control]
default_acceleration = 500  # mm/s²

[planner]
junction_deviation = 0.01      # Similar to GRBL's "max_jerk" (lower = slower cornering)

[actuator]
alpha.acceleration = 500
beta.acceleration = 500
gamma.acceleration = 100
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Spindle Control

Set up the [spindle control](/spindle-control) for your drive before you run the job. Smoothie V1 has a [spindle module](/spindle-module). On V2 Prime, if your drive needs a 0–10 V speed input, see the [analog spindle breakout](/extensions/analog-spindle-control-breakout) for wiring and configuration.

### Usage

With two-corners mode set in your config, X and Y are machine coordinates. With `R1`, they are offsets from the current position. In either case give all four of X, Y, A and B. Use `R0` to turn two-corners mode off.

| Command | Description |
| ------- | ----------- |
| {::nomarkdown}<gcode>G32</gcode>{:/nomarkdown} Xnn Ynn Ann Bnn Inn Jnn | Probes the grid from X, Y (Machine coordinates), with X size = A, Y size = B, with X grid size = I, Y grid size = J. I*J must be <= grid size from configuration. Omitting I or J or both will use grid size from configuration |

### Example Commands

```gcode
G32 X0 Y50 A50 B100
```
Probes the grid from X=0, Y=50, X size = 50, Y size = 100, with grid size from configuration

```gcode
G32 X0 Y50 A50 B100 I5 J9
```
Probes the grid from X=0, Y=50, X size = 50, Y size = 100, X grid size = 5, Y grid size = 9

```gcode
G32 X50 Y0 A100 B50
```
Probes the grid from X=50, Y=0, X size = 100, Y size = 50, with grid size from configuration

```gcode
G32 X50 Y0 A100 B50 I9 J5
```
Probes the grid from X=50, Y=0, X size = 100, Y size = 50, X grid size = 9, Y grid size = 5

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Version Note:</strong> Older versions of Smoothieware used <gcode>G31</gcode> for probing when the "two corners" mode was enabled. This has now been changed to <gcode>G32</gcode>.
</sl-alert>
{:/nomarkdown}

## Further Reading

- [Set up a Z probe](/zprobe#configuration)
- [CNC Mill Guide](/cnc-mill-guide)
- [G31 and G32 G-codes](/supported-g-codes)
