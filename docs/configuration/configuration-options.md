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

Each table lists the V1 setting name, the V2 setting name (V2 settings are grouped in named sections of `config.ini`) and what the setting does. A dash means the setting does not exist in that version. Distances are in millimetres, speeds in millimetres per minute unless the description says otherwise, and temperatures in degrees Celsius. Most settings can be left out of the file: Smoothie then uses the default given in the description. Pins are written as the pin name followed by optional modifiers (`!` inverts, `^` pull up, `v` pull down, `o` open drain, `-` no pull); `nc` means not connected. The sections below follow roughly the order in which you will set things up, and a section only matters if your machine has that module. Changes to the configuration file take effect after a reset.

## Getting More Information

If you want more information about a given module, how it works and how to configure it, (and any advanced options that are not in this list) you can refer to that module's specific documentation page.

For information on pin options and electrical settings (pull up, pull down, open drain, etc.), please refer to [configuring-smoothie](configuring-smoothie).

## System & General Settings

The system settings control core firmware behavior: the step generation frequency and pulse length, USB modes (the board appearing as a USB drive, the second serial port, DFU firmware updates), the console serial port, LED indicators and GRBL compatibility mode. They affect the whole firmware, so check them before the module settings below. For the pin modifiers and the config-override file, see [configuring-smoothie](configuring-smoothie).

{% include modules/other/system-options-for-include.md %}

## Motion Control

Motion Control is the heart of Smoothie's kinematic system. It turns G-code moves into stepper motor movements, according to your machine's kinematics: Cartesian, CoreXY, delta, SCARA and so on (the arm solution). It also splits long moves into small segments, so that arcs and non-Cartesian machines follow the path accurately. Start with [Motion Control](/motion-control) to choose the arm solution and set the default speeds, accelerations and limits for movement.

{% include modules/motion/motion-control-options-for-include.md %}

## Actuators (Stepper Motors)

An actuator is a stepper motor that moves one axis. Each actuator has its step, direction and enable pins, its steps per millimetre (or per degree for a rotary axis), its maximum speed and, on some boards, its microstepping. A direction pin can be inverted to reverse the motor, so you rarely need to swap the motor wires. Getting the steps per millimetre right is essential for accurate motion. For a second motor on the same axis (a dual Z screw for example), see [actuator slaving](/actuator-slaving).

{% include modules/motion/actuators-options-for-include.md %}

## Motion Planner

The planner looks ahead at the moves waiting in its queue and works out the fastest speed each one can have, given the acceleration limits and the angle of the corners between moves. Smoothie uses junction deviation, not the classic jerk setting, to decide how much to slow down for a corner: a larger value allows faster corners and a rougher machine, a smaller one is gentler and slower. The planner queue size and the junction deviation have the most effect on motion quality and speed.

{% include modules/motion/planner-options-for-include.md %}

## Conveyor

The conveyor is the queue of planned moves (blocks) sitting between the planner and the step generator. The planner adds blocks at one end, and the conveyor takes them from the other end and hands them to the stepper motors, calling the modules that care about each block as it starts (for example to change a temperature, a spindle speed or a switch in step with the motion). It has nothing to do with a physical conveyor belt. The queue delay setting decides how long the conveyor waits for blocks to accumulate before it starts, so that the planner has several moves to look ahead at. On V2 this section also holds the checks for faults reported by the stepper drivers (TMC drivers report overtemperature, short circuits, open load and stalls), the option to halt the machine when a driver reports an alarm, and the global motors enable pin. The per-axis acceleration settings appear here too, and are described under Motion Control.

{% include modules/motion/conveyor-options-for-include.md %}

## Motors & Current Control

Current control sets the current delivered to each stepper driver, either with digital potentiometers (digipots) on older boards, or by talking to the TMC drivers on newer boards. The right current gives enough torque without overheating the motors or the drivers. Check the motor's rated current before raising it, and see [Current Control](/currentcontrol) to set the current for your drivers.

{% include modules/motors/currentcontrol-options-for-include.md %}

## Endstops

Endstops are the limit switches that give the machine its home position and travel limits. They can be minimum or maximum stops, wired normally open or normally closed, with a pull up or pull down on the input. A wrong polarity is the most common cause of a machine that does not home, so check it first. Correct endstop configuration is critical for safe homing and for avoiding crashes. Use [endstops](/endstops) to tell Smoothie where to stop when homing.

{% include modules/endstops-probes/endstops-options-for-include.md %}

## Z Probe

The Z probe measures the height of the bed or workpiece. It can be a mechanical switch, an inductive or capacitive proximity sensor or a BLTouch. Probing is used to measure the bed surface, for automatic compensation, and to calibrate a delta. Start with [Z Probe](/zprobe) to set up the probe itself. Then choose a leveling strategy if your machine needs one.

{% include modules/endstops-probes/zprobe-options-for-include.md %}

## Leveling Strategies

A leveling strategy defines how the firmware uses probe measurements to compensate for bed irregularities or to calibrate delta geometry. Different strategies suit different machines. Pick the strategy that matches your machine and what you want the probe to measure.

### Three Point Leveling Strategy

Three-point leveling measures three points, usually near the corners, and calculates the plane of the bed. It is the simplest strategy, suited to rigid beds with little warping, and is commonly used on delta printers.

{% include modules/leveling/three-point-strategy-options-for-include.md %}

### Delta Calibration Strategy

Delta calibration is for linear deltas. It uses several probe points to tune the geometry: tower positions, delta radius, arm length and Z height.

{% include modules/leveling/delta-calibration-strategy-options-for-include.md %}

### Delta Grid Calibration

Delta grid calibration builds a height map of the bed on a delta from a grid of probe points. It accounts for mechanical imperfections and for an uneven bed surface, and is more detailed than three-point leveling.

{% include modules/leveling/delta-grid-calibration-options-for-include.md %}

### Rectangular Grid Leveling

Rectangular grid leveling builds a height map from probe points on a regular grid, so Smoothie can compensate for changes in height across the bed. It gives the most accurate compensation for warped or uneven beds, and is commonly used on Cartesian and CoreXY machines.

{% include modules/leveling/rectangular-grid-options-for-include.md %}

## Extruder

The extruder module controls the stepper motor that pushes filament through the hotend, with its steps per mm, acceleration and retraction. It works with temperature control, which can refuse to extrude while the hotend is too cold. See [Extruder](/extruder) for the motor, steps per mm and retraction settings.

{% include modules/extruders/extruder-options-for-include.md %}

## Temperature Control

Temperature control manages heaters and coolers such as the hotend, the heated bed or a heated chamber. Each controller needs a sensor (thermistor, thermocouple or PT100), a heater output and a PID control loop that keeps the temperature steady. Thermal runaway protection and other safety features are included. Set up the sensor, heater and control loop together. Read [heater safety](/temperaturecontrol#safety) before powering the heater.

{% include modules/temperature/temperaturecontrol-options-for-include.md %}

## Temperature Switch

Temperature switch turns an output (a fan, a cooler, a heater) on or off when a temperature crosses a threshold. It is commonly used for a hotend fan that starts when the hotend gets hot, or to keep a chamber warm. Use [Temperature Switch](/temperatureswitch) to configure it.

{% include modules/temperature/temperatureswitch-options-for-include.md %}

## Tools

### Laser

The laser module drives a laser cutter or engraver with a PWM output, adjusting the power with the feed rate so that slow corners do not burn the material, and optionally with a fire button. See the [laser module](/laser) for the PWM output and power settings.

{% include modules/laser/laser-options-for-include.md %}

### Spindle

The spindle module controls a CNC spindle, either on and off with a relay or with PWM speed control (on V1 also through a VFD, using Modbus over RS485), with a configurable speed range. See the [spindle module](/spindle-module) for the available ways to control speed and start or stop the spindle.

{% include modules/spindle/spindle-options-for-include.md %}

## Input Controls

### Switch

The switch module is general purpose digital I/O. You define a named switch with an input pin, an output pin or both, and Smoothie can turn it on and off with G-code or M-codes, or run commands when it is toggled. Use it for fans, relays, lights, valves and buttons. Use [Switch](/switch) to read an input or drive an output.

{% include modules/input-controls/switch-options-for-include.md %}

### Joystick

The joystick module lets you jog the axes with an analog joystick, without sending G-code. It is useful for positioning, tool changes and setup. Use [Joystick](/joystick) to jog with an analog stick.

{% include modules/input-controls/joystick-options-for-include.md %}

### Jogger

The jogger module gives manual jog controls with buttons or an encoder, with configurable step sizes and speeds. Unlike the joystick, which is analog, it uses digital inputs for precise incremental moves. See [Jogger](/jogger) for manual moves with buttons or other controls.

{% include modules/input-controls/jogger-options-for-include.md %}

## Panel & Display

The panel module handles an LCD display and its controls (for example the RepRap Discount Smart Controller, the Viki2 and other common 3D printer panels), so you can control the machine without a computer. Panels differ between V1 and V2: check [Panel](/panel) for the displays and controls supported by your firmware.

{% include hardware/panels/panel-options-for-include.md %}

## Network

The network module provides Ethernet on boards that have it, for remote control, file upload and the web interface. It needs board support. Use [Network](/network) to set up Ethernet and check what services your firmware provides.

{% include modules/network/network-options-for-include.md %}

## Player

The player runs G-code files from the SD card: selecting a file, pause and resume, progress and status reporting. It works with all the other modules while a job runs. Use [Player](/player) to run a G-code file from the SD card.

{% include modules/player/player-options-for-include.md %}

## Miscellaneous

Additional configuration options for specialized features and modules.

{% include modules/other/miscellaneous-options-for-include.md %}

## Appendix: older descriptions of conveyor and delta calibration

This comes from the older wiki and was replaced because it is wrong for the current firmware: the conveyor module is the queue of planned moves between the planner and the step generator (see the Conveyor section above), it is not a belt printer feature. It is kept here for reference.

- Conveyor: the conveyor module enables continuous belt or conveyor functionality, allowing infinite Z-axis printing on belt printers or continuous part production systems. This advanced feature coordinates motion between the standard axes and a moving work surface.
- Delta calibration strategy: performs comprehensive calibration of linear delta kinematics including tower positions, delta radius, arm lengths, and Z-height. This strategy is specifically designed for delta printers and uses multiple probe points to optimize geometric parameters.
