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

The older version of this page opened with: "Tired of recompiling Marlin firmware every time you want to change a setting? Smoothieboard v2 offers 32-bit performance with text-file configuration. Fast prints, smooth motion, endless expandability. Works with Cartesian, Delta, CoreXY, and more. The open-source upgrade your printer deserves."
 It advertised the board at $200 (as of the older version of this page) with these points: text file configuration, no more recompilation, multi-material ready, 32-bit performance, and compatibility with all slicers and OctoPrint.

## Pick the machine and board

Start with the [3D printer guide](/3d-printer-guide). If your printer uses [CoreXY or H-Bot](/hbot), a [delta](/delta), or [Morgan SCARA](/morgan-scara), read the page for that mechanism before you copy a configuration. Check your board version, the number of motor drivers and heater outputs, and which pins can take your sensors. See the [V2 Prime board guide](/smoothieboard-v2-prime) for its connectors and limits.

## Change a setting

Edit the configuration file on the SD card, safely eject it from your computer and reset the board. You can do this for [steps per millimeter](/extruder-guide#steps-per-millimeter), motor direction and [heater settings](/temperaturecontrol) without rebuilding the firmware. Keep a working copy of the file so you can put it back if a change goes wrong. If you are switching from Marlin, see [migrating from Marlin](/from-marlin).

## Add another extruder or a sensor

For [multiple extruders](/multiple-extruders), check that you have a motor driver for each drive and the heater outputs and temperature inputs needed by your hotends. On V2 Prime, the [filament encoder board](/extensions/filament-encoder-board#configuration) can detect a jam or break when you fit a wheel and magnet that turn with the filament. Measure the pulses for your own wheel before using the [filament detector](/filament-detector) during a print.

## Send the job

Set up the slicer's start and end G-code for your printer. Check the first moves and temperatures before starting a full job. Use the [connection guide](/connecting-smoothie) for USB or Ethernet, and see [getting a Smoothieboard](/getting-smoothieboard) if you are still choosing a board.


## Why change from an 8-bit board

Boards running Marlin on an ATmega2560 (16MHz, 8 to 16KB of RAM) have a few well known limits:

- Most settings (PID values, steps per millimeter, stepper driver type, hotend) are compiled into the firmware, so changing one means recompiling and flashing, which can take 10 to 30 minutes.
- The configuration is in `Configuration.h`, which means working with C++ preprocessor directives and a build tool such as PlatformIO.
- There are often not enough free pins for more than two or three extruders, heaters and thermistors.
- Updating the firmware means compiling and flashing Marlin again, which takes 10 to 30 minutes per update and makes experimentation tedious.
- The small amount of RAM and the slow processor limit the motion planning buffer and the acceleration calculations.

Users of these boards often complain of the same things: hours spent fighting PlatformIO compilation errors, searching for the right Marlin configuration, and recompiling the firmware just to change a single number. Changing a PID value, adding a new stepper driver or switching to a different hotend all mean a recompile, and wondering why editing one setting takes 10 minutes of compilation is a common complaint. If you want more than two or three extruders (multi-material), many 8-bit boards lack the GPIO pins for the additional steppers, heaters and thermistors.

Smoothie moves the settings out of the firmware and into a text file.

## What changes with Smoothie

Configuration:

- Open `config.txt`, edit the numbers, save, reset the board. There is nothing to compile.
- To update the firmware, copy `firmware.bin` to the SD card and reset the board. It flashes itself.
- Easy experimentation: try a setting, put the old one back if it was wrong, no penalties.
- Every setting is documented in the [configuration pages](/configuring-smoothie) (the older version of this page said 250+ pages of clear, organized configuration documentation).
- You can send commands and read the state of the board over USB serial or telnet.

Performance (Smoothieboard V2 Prime):

- STM32H745 processor at 400MHz with 1MB of RAM, which is about 25 times the clock of an ATmega2560.
- TMC2660 or TMC2590 stepper drivers, with microstepping up to 1/256.
- 63 GPIO available for expansion.
- Fast prints: the 400MHz processor handles high speeds smoothly (older page claim).
- Silent operation: the older page said the TMC2660/TMC2590 drivers have StealthChop2 for near-silent motors. The TMC2660 does not have StealthChop2, so check the datasheet of your driver. Microstepping up to 1/256 gives smoother motion.
- Better motion quality: the older page claimed that the trajectory planning reduces ringing and artifacts.
- No stuttering: 1MB of RAM and the 400MHz processor handle complex models without bottlenecks (older page claim).

Expansion:

- A built-in HTTP server for browser based monitoring and control, and Ethernet with telnet, HTTP and simple FTP (no USB cable needed).
- Several extruders, each with its own heater and thermistor, as long as you have the motor drivers and pins (the older page said 5+ extruders on the V2 Prime, and 2 to 10 elsewhere, which depends on your drivers and pins).
- Heaters and thermistor inputs for a heated chamber (multiple heater control for enclosed printers, additional thermistor inputs).
- Filament runout and encoder based jam detection.
- Built-in Ethernet with telnet, a web interface and simple FTP, so no USB cable is needed.
- A modular firmware, so adding a feature means writing a module, which makes contributions simple.

## Supported printer designs

Kinematics are handled automatically: linear delta math, CoreXY transformations and SCARA calculations are all built into the firmware, you only configure the geometry. See [arm solutions](/arm-solutions).

- Cartesian: Prusa i3 clones, Ender 3, CR-10, custom Cartesian builds.
- CoreXY: Voron 2.4, Voron Trident, RatRig V-Core, HevORT, custom CoreXY.
- Delta: Rostock Max, Kossel and Mini Kossel, Anycubic Predator, custom deltas.
- Others: H-Bot (Markforged style kinematics), Morgan SCARA, belt printers, polar and radial designs.

## Smoothieboard V2 compared with an 8-bit Marlin board

| Feature | Marlin (8-bit) | Smoothieboard V2 |
|---------|----------------|------------------|
| Processor | ATmega2560 @ 16MHz | STM32H745 @ 400MHz |
| Memory | 8-16KB RAM | 1MB RAM |
| Configuration | Recompile firmware (10-30 min) | Edit text file (30 seconds) |
| Firmware updates | Compile + flash (10-30 min) | Copy the .bin file to the SD card (1 min) |
| PID tuning | Recompile | Change 3 numbers, reset |
| Steps/mm change | Recompile | Edit one line, save, reset |
| Stepper drivers | A4988/DRV8825 (basic) | TMC2660/TMC2590 (quiet, older page said "silent") |
| Microstepping | Typically 1/16 | Up to 1/256 |
| Expansion GPIO | Limited on most boards | 63 GPIO available |
| Network control | Requires an add-on | Built-in Ethernet |
| Learning curve | High (firmware development) | Low (text editing) |
| Open source | Firmware only | Hardware and firmware (OSHWA FR000021) |

Example, changing the extruder steps per millimeter:

- Marlin: edit `Configuration.h`, install PlatformIO, compile (about 5 minutes), upload, test, repeat if wrong. 15 to 30 minutes in total.
- Smoothie: edit <setting v1="extruder.hotend.steps_per_mm" v2="extruder.hotend.steps_per_mm"></setting>, save, reset. About 30 seconds.

## Smoothie, Klipper and Marlin

How Smoothie compares to alternatives.

Compared with Klipper:

- Smoothie is a standalone controller, so you do not need a Raspberry Pi (a $35 to $75 extra, so the total cost is lower), and there is no Linux, SSH or second device to set up: one device instead of two, and an easier setup.
- Input shaper: Klipper has this feature, Smoothie does not (yet). If input shaping is important to you, Klipper is probably the better choice.

Compared with Marlin:

- A 32-bit processor about 25 times faster, and 1MB of RAM against 16KB.
- A text file instead of recompiling, and no PlatformIO or Arduino IDE.

Smoothie is a good fit if you want a standalone controller, value simple configuration, prefer OSHWA open hardware, and do not need bleeding-edge features such as input shaping. Smoothie is also compatible with multi-material systems. Whether you can print faster depends on the mechanical limits of your printer, not on the controller.

## Multi-material and other features

- Several extruders, each with independent temperature control, and compatibility with multi-material systems.
- Tool changes scripted in G-code.
- Heated chamber with temperature monitoring, exhaust fan control based on temperature, and safety interlocks against overheating (older page claim, check the temperature control settings).
- Filament runout sensors (switch based) and encoder based monitoring to detect jams and tangles, with a pause on runout and resume after the filament change.
- Bed leveling probes: BLTouch, inductive and capacitive probes, strain gauges. See the [Z probe](/zprobe) page.
- Other sensors through any free pin (custom sensor integration via GPIO).

## Configuration example

This is part of a V2 configuration file for an extruder, a hotend and a heated bed:

```
# Extruder Configuration
extruder.hotend.enable              true
extruder.hotend.steps_per_mm        140
extruder.hotend.max_speed           50

# Hotend Temperature Control
temperature_control.hotend.enable   true
temperature_control.hotend.thermistor_pin  0.23
temperature_control.hotend.heater_pin      2.7
temperature_control.hotend.thermistor      EPCOS100K

# Heated Bed Configuration
temperature_control.bed.enable      true
temperature_control.bed.thermistor_pin  0.24
temperature_control.bed.heater_pin  2.5
temperature_control.bed.thermistor  Honeywell100K
```

Change PID values? Edit three numbers. Save. Reboot. Done. The pins above are an example, use the ones on your board and wiring.

## Software

Any slicer that outputs standard G-code works: PrusaSlicer, SuperSlicer, Cura, Simplify3D, IdeaMaker, Slic3r and its variants. For host software you can use [OctoPrint](/octoprint) (on a Raspberry Pi, through USB or the network), [Pronterface](/pronterface), Repetier-Host, or the web interface served by the board over Ethernet. The workflow stays the same: slice, send the G-code, print.

## Questions

Will it work with my Ender 3, CR-10 or Prusa? Yes if it is a standard 3D printer architecture. The wiring is the same as for any control board swap: steppers, endstops, heaters and thermistors.

Is it easier to set up than Marlin? The wiring is the same as for any board. The configuration is easier, as it is a text file instead of a firmware compilation.

Can I use OctoPrint? Yes. OctoPrint connects through USB, or through the network since the board has Ethernet built in.

What about automatic bed leveling? BLTouch, inductive and capacitive probes work once configured, see [Z probe](/zprobe).

Will my sliced G-code from PrusaSlicer or Cura work? Yes, standard G-code from any slicer works.

Q: Does it support input shaper like Klipper? Not currently. If input shaping is critical for you, Klipper might be a better choice. Smoothie focuses on simplicity and standalone operation.

Is it faster than my 8-bit board? The processor is 25 times faster, and the motion is smoother at high speeds. Whether you can print faster depends on the mechanical limits of your printer, not on the controller.

Can I add more extruders later? Yes, add the extruder and temperature control configuration and wire the hardware. There is no firmware limit, only the drivers and pins you have.

## Where to get one

For the complete installation guide see the [Complete 3D Printer Installation Guide](/3d-printer-guide).

The Smoothieboard V2 Prime is sold with TMC2660 or TMC2590 stepper drivers and with the firmware already installed, for about $200 (check the seller for the current price), by [Robosprout](https://www.robosprout.com/product-category/smoothieboards) in the USA, who ship internationally. See the [3D printer guide](/3d-printer-guide) for wiring, and [temperature control](/temperaturecontrol) and the [extruder guide](/extruder-guide) for the related settings. Sample configurations, slicer setup and community help are linked from the guide.

What is included with the board, as described on the older version of this page: the Smoothieboard V2 Prime, a choice of TMC2660 or TMC2590 stepper drivers, pre-flashed firmware ready to configure, and a quick start guide. Robosprout had it in stock at that time.

Free 3D printing resources: the [3D printer wiring guide](/3d-printer-guide), sample configurations (Cartesian, Delta, CoreXY), OctoPrint setup instructions, slicer configuration examples and community forum support.

Related pages: [3D printer guide](/3d-printer-guide), [temperature control](/temperaturecontrol), [extruder setup](/extruder-guide) and [arm solutions](/arm-solutions) (Cartesian, Delta, CoreXY, etc.).
