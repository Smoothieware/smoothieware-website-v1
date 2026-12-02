---
title: "Configuration options"
permalink: /configuration-options
---

{::nomarkdown}
<span id="configuration-options"></span>
{:/nomarkdown}

{::nomarkdown}
<link rel="stylesheet" href="/assets/css/config-tables.css">
<script src="/assets/js/config-tables.js"></script>
<a href="/images/board.png">
  <img src="/images/board.png" alt="Configuration" width="150" height="150" style="float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

This is a comprehensive list of configuration options understood by the Smoothie firmware.

Some advanced options are omitted from this list and are not recommended for general use.

## Getting More Information

If you want more information about a given module, how it works and how to configure it, (and any advanced options that are not in this list) you can refer to that module's specific documentation page.

For information on pin options and electrical settings (pull up, pull down, open drain, etc.), please refer to [configuring-smoothie](configuring-smoothie).

## System & General Settings

These settings cover step generation, USB, and the board’s indicator lights.

{% include modules/other/system-options-for-include.md %}

## Motion Control

Start with [Motion Control](/motion-control) to choose the arm solution and set the limits for movement.

{% include modules/motion/motion-control-options-for-include.md %}

## Actuators (Stepper Motors)

Set the pins, steps per mm and limits for each motor. For a second motor on the same axis, see [actuator slaving](/actuator-slaving).

{% include modules/motion/actuators-options-for-include.md %}

## Motion Planner

The planner looks at several moves at once. Set junction deviation to control how much the machine slows down for a corner.

{% include modules/motion/planner-options-for-include.md %}

## Conveyor

These settings include checks for faults reported by the stepper drivers.

{% include modules/motion/conveyor-options-for-include.md %}

## Motors & Current Control

See [Current Control](/currentcontrol) to set the current for your drivers. Check the motor rating before raising it.

{% include modules/motors/currentcontrol-options-for-include.md %}

## Endstops

Use [endstops](/endstops) to tell Smoothie where to stop when homing. Check switch polarity and the pull-up or pull-down for the input.

{% include modules/endstops-probes/endstops-options-for-include.md %}

## Z Probe

Start with [Z Probe](/zprobe) to set up the probe itself. Then choose a leveling strategy if your machine needs one.

{% include modules/endstops-probes/zprobe-options-for-include.md %}

## Leveling Strategies

Pick the strategy that matches your machine and what you want the probe to measure.

### Three Point Leveling Strategy

Measure three points to find the plane of the bed.

{% include modules/leveling/three-point-strategy-options-for-include.md %}

### Delta Calibration Strategy

Use this on a linear delta to adjust its geometry from measurements taken with the probe.

{% include modules/leveling/delta-calibration-strategy-options-for-include.md %}

### Delta Grid Calibration

Use a grid of probe measurements to compensate for differences in bed height on a delta.

{% include modules/leveling/delta-grid-calibration-options-for-include.md %}

### Rectangular Grid Leveling

Measure the bed on a rectangular grid so Smoothie can compensate for changes in height across it.

{% include modules/leveling/rectangular-grid-options-for-include.md %}

## Extruder

See [Extruder](/extruder) for the motor, steps per mm and retraction settings.

{% include modules/extruders/extruder-options-for-include.md %}

## Temperature Control

Set up the sensor, heater and control loop together. Read [heater safety](/temperaturecontrol#safety) before powering the heater.

{% include modules/temperature/temperaturecontrol-options-for-include.md %}

## Temperature Switch

Use [Temperature Switch](/temperatureswitch) to turn something on or off at a set temperature, for example a hotend fan.

{% include modules/temperature/temperatureswitch-options-for-include.md %}

## Tools

### Laser

See the [laser module](/laser) for the PWM output and power settings.

{% include modules/laser/laser-options-for-include.md %}

### Spindle

See the [spindle module](/spindle-module) for the available ways to control speed and start or stop the spindle.

{% include modules/spindle/spindle-options-for-include.md %}

## Input Controls

### Switch

Use [Switch](/switch) to read an input or drive an output.

{% include modules/input-controls/switch-options-for-include.md %}

### Joystick

Use [Joystick](/joystick) to jog with an analog stick.

{% include modules/input-controls/joystick-options-for-include.md %}

### Jogger

See [Jogger](/jogger) for manual moves with buttons or other controls.

{% include modules/input-controls/jogger-options-for-include.md %}

## Panel & Display

Check [Panel](/panel) for the displays and controls supported by your firmware.

{% include hardware/panels/panel-options-for-include.md %}

## Network

Use [Network](/network) to set up Ethernet and check what services your firmware provides.

{% include modules/network/network-options-for-include.md %}

## Player

Use [Player](/player) to run a G-code file from the SD card.

{% include modules/player/player-options-for-include.md %}

## Miscellaneous

Additional configuration options for specialized features and modules.

{% include modules/other/miscellaneous-options-for-include.md %}
