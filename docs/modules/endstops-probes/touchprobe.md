---
permalink: /touchprobe
layout: default
title: Using the Touchprobe
---

{::nomarkdown}
<span id="using-the-touchprobe"></span>
{:/nomarkdown}

<!-- learning-diagram:28-touchprobe-two-pass -->
{::nomarkdown}
<figure id="learning-diagram-28-touchprobe-two-pass" style="clear: both; max-width: 960px; margin: 2rem auto; scroll-margin-top: 16vh;">
  <a href="https://assets.smoothieware.org/images/learning-diagrams/28-touchprobe-two-pass.svg">
    <img src="https://assets.smoothieware.org/images/learning-diagrams/28-touchprobe-two-pass.svg" alt="Touch probing uses a fast pass and a slow pass: The first pass finds the surface. The second pass measures it." loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; border-radius: 0.1rem;"/>
  </a>
  <figcaption style="margin-top: 0.6rem; font-size: 0.92rem; opacity: 0.82; text-align: center;">Touch probing uses a fast pass and a slow pass <a href="#learning-diagram-28-touchprobe-two-pass" aria-label="Permanent link to Touch probing uses a fast pass and a slow pass" style="margin-left: 0.35rem; text-decoration: none;">#</a></figcaption>
</figure>
{:/nomarkdown}

This module is deprecated: it is no longer supported and is not compiled in by default. If someone fixes it, please let us know. This documentation is left here for historical purposes. These notes are for the old Touchprobe module and its `G31` command. The module is no longer built by default. For current firmware, set up [ZProbe](/zprobe) and use its `G38.2` straight probe command. The ZProbe module is actively maintained and supports more features.

If you're wiring a probe to a V2 Prime, the [advanced endstop and probe board](/extensions/endstop-and-probe-inputs-advanced#sensors) has inputs for several sensor types. Use the input that matches your probe and its voltage.

## About Touchprobes

{::nomarkdown}
<div style="text-align: center;">
  <a href="https://www.centroidcnc.com/centroid_diy/images/kp-1_green_bore.png">
    <img src="https://www.centroidcnc.com/centroid_diy/images/kp-1_green_bore.png" alt="Touchprobe" style="width: 640px; max-width: 100%; height: auto; margin: 2rem 0;"/>
  </a>
  <p style="font-style: italic; margin-top: 0.5rem;">Example of a CNC touchprobe</p>
</div>
{:/nomarkdown}

Currently, the only operation regarding touchprobes supported by this module is {::nomarkdown}<gcode>G31</gcode>{:/nomarkdown}.

{::nomarkdown}<gcode>G31</gcode>{:/nomarkdown} works similarly to {::nomarkdown}<gcode>G1</gcode>{:/nomarkdown} codes but stops if the probe is touched.

**Important limitation:** coordinated moves are not supported. This means only moves along a single axis will work.

## Basic Usage Examples

### Simple Probe Move

This will move to Z-10 and stop when a touch happens during that move:

```gcode
G90
G31 Z-10 F150
```

- {::nomarkdown}<gcode>G90</gcode>{:/nomarkdown} - Absolute positioning mode
- {::nomarkdown}<gcode>G31</gcode>{:/nomarkdown} - Probe move command
- Z-10 - Move to Z position -10
- F150 - Feed rate of 150 mm/min

### Two-Stage Probe (Fast then Slow)

This will probe at a fast speed, retract, probe at a slow speed, and report the position:

```gcode
G91
G31 Z-10 F300
G0 Z0.2
G31 Z-0.3 F50
M114
```

**What each line does:**

- {::nomarkdown}<gcode>G91</gcode>{:/nomarkdown} - Switch to relative positioning
- {::nomarkdown}<gcode>G31</gcode>{:/nomarkdown} Z-10 F300 - Fast probe down 10mm at 300 mm/min
- {::nomarkdown}<gcode>G0</gcode>{:/nomarkdown} Z0.2 - Retract 0.2mm
- {::nomarkdown}<gcode>G31</gcode>{:/nomarkdown} Z-0.3 F50 - Slow probe down 0.3mm at 50 mm/min
- {::nomarkdown}<mcode>M114</mcode>{:/nomarkdown} - Report current position

In addition to the {::nomarkdown}<mcode>M114</mcode>{:/nomarkdown} report, every touch is logged to a file if logging is enabled (see Configuration section below).

## Configuration

The touchprobe module has the following configuration values (the values shown are defaults):

```gcode
touchprobe_enable                   false              # enables/disables the module (other values ignored if false)
touchprobe_log_enable               false              # should the touches be logged to file
touchprobe_logfile_name             /sd/probe_log.csv  # location of the log file
touchprobe_log_rotate_mcode         0                  # adds a spacer to logfile if Mxxx is issued
touchprobe_pin                      nc                 # selects the pin where the probe is connected
touchprobe_debounce_count           100                # reports touch if probe active for this many ticks (prevents false positives)
```

### Configuration Details

| Parameter | Description |
| --------- | ----------- |
| `touchprobe_enable` | Must be set to `true` to use the module |
| `touchprobe_log_enable` | Set to `true` to log all probe touches |
| `touchprobe_logfile_name` | Path to log file (must be on SD card) |
| `touchprobe_log_rotate_mcode` | M-code number to insert spacer in log |
| `touchprobe_pin` | Input pin for probe signal |
| `touchprobe_debounce_count` | Higher values = more noise resistance but slower response |

## Using Log Files

The log file is an easy way to create point clouds of the probed objects.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Important Setup Steps:</strong>
  <ul>
    <li>Due to bugs in mbed, the log file isn't created automatically</li>
    <li>You must create the file first and restart Smoothie to update the file-handle properly</li>
    <li>Properly unmount (safely remove) the SD card before logging</li>
    <li>The file-system is dual-mounted by your OS and Smoothie, which can cause desynchronization</li>
  </ul>
</sl-alert>
{:/nomarkdown}

If you forget to safely remove the SD card, try to remount it afterward.

Most of the time, no data loss will happen.

### Convert to Stanford PLY File

It's very easy to convert the logfile to a PLY file, which is supported by most point cloud applications.

**Note:** This only works if there are no spacers in the file that are generated by the "log-rotation" M-code.

#### Conversion Steps

1. Count the points - Find out how many points have been logged
   - On Linux/Mac: Use `wc -l filename.csv`
   - On Windows: Open in a text editor and check line count

2. Create the PLY header:
   ```ply
   ply
   format ascii 1.0
   comment smoothie cloud
   element vertex xxxxxxxx
   property float x
   property float y
   property float z
   element face 0
   property list uchar int vertex_indices
   end_header
   ```

3. Replace `xxxxxxxx` with the number you found in step 1

4. Prepend the header to your log file data

5. Save with .ply extension

6. You're done! Open in any point cloud viewer

## Finding the Center of Round Objects

A common CNC task is finding the center of circular holes or bosses.

### Method

{::nomarkdown}
<div style="text-align: center;">
  <a href="/images/midpoint.png">
    <img src="/images/midpoint.png" alt="Finding center of round objects" style="width: 640px; max-width: 100%; height: auto; margin: 2rem 0;"/>
  </a>
  <p style="font-style: italic; margin-top: 0.5rem;">Diagram showing probe points for finding center</p>
</div>
{:/nomarkdown}

### Steps

1. Probe along the Y-axis for P1 and P2 (opposite sides)

2. Calculate the center between them:

   P3 = (P1.x, P1.y + (P2.y - P1.y) / 2)

3. Probe along the X-axis for P4 and P5
   - Make sure the Y-axis is positioned at P3.y

4. Calculate the center between them:

   M = (P4.x + (P5.x - P4.x) / 2, P3.y)

5. M is the center of the round object

## Alternatives

Since this module is deprecated, consider using the following on a machine running current firmware:

- [ZProbe module](zprobe) - Modern, actively maintained probing system
- [{::nomarkdown}<gcode>G30</gcode>{:/nomarkdown} command](g30) - Built-in probing command
- [Leveling strategies](/zprobe) - For bed leveling and surface mapping

## Further Reading

- [ZProbe module documentation](zprobe)
- [{::nomarkdown}<gcode>G30</gcode>{:/nomarkdown} G-code documentation](g30)
- [Supported G-codes](supported-g-codes)
- [Endstops configuration](endstops)
