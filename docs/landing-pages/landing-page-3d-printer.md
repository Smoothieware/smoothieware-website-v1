---
permalink: /landing-page-3d-printer
title: "Smoothie on a 3D printer"
---

<span id="done-with-marlin-recompilation-switch-to-smoothieboard"></span>
<span id="8-bit-board-holding-your-printer-back"></span>
<span id="common-frustrations-with-8-bit-boards"></span>
<span id="32-bit-power-with-reprap-simplicity"></span>
<span id="what-changes-with-smoothieboard"></span>
<span id="printer-architecture-support"></span>
<span id="smoothie-vs-marlin-the-comparison"></span>
<span id="not-klipper-not-marlin---just-smoothie"></span>
<span id="multi-material--advanced-features"></span>
<span id="configuration-example-see-how-easy-it-is"></span>
<span id="software-compatibility"></span>
<span id="works-with-your-favorite-tools"></span>
<span id="frequently-asked-questions"></span>
<span id="ready-to-upgrade-your-3d-printer"></span>
<span id="smoothieboard-v2-prime---200"></span>

Smoothie runs the motors and reads the switches and sensors on your printer. Your slicer still makes the G-code. If you have a working printer and are changing the controller, start by writing down how each motor, heater, and sensor is wired.

## Pick the machine and board

Start with the [3D printer guide](/3d-printer-guide). If your printer uses [CoreXY or H-Bot](/hbot), a [delta](/delta), or [Morgan SCARA](/morgan-scara), read the page for that mechanism before you copy a configuration. Check your board version, the number of motor drivers and heater outputs, and which pins can take your sensors. See the [V2 Prime board guide](/smoothieboard-v2-prime) for its connectors and limits.

## Change a setting

Edit the configuration file on the SD card, safely eject it from your computer and reset the board. You can do this for [steps per millimeter](/extruder-guide#steps-per-millimeter), motor direction and [heater settings](/temperaturecontrol) without rebuilding the firmware. Keep a working copy of the file so you can put it back if a change goes wrong. If you are switching from Marlin, see [migrating from Marlin](/from-marlin).

## Add another extruder or a sensor

For [multiple extruders](/multiple-extruders), check that you have a motor driver for each drive and the heater outputs and temperature inputs needed by your hotends. On V2 Prime, the [filament encoder board](/extensions/filament-encoder-board#configuration) can detect a jam or break when you fit a wheel and magnet that turn with the filament. Measure the pulses for your own wheel before using the [filament detector](/filament-detector) during a print.

## Send the job

Set up the slicer's start and end G-code for your printer. Check the first moves and temperatures before starting a full job. Use the [connection guide](/connecting-smoothie) for USB or Ethernet, and see [getting a Smoothieboard](/getting-smoothieboard) if you are still choosing a board.
