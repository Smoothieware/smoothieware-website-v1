---
title: "Joystick"
permalink: /joystick
---

{::nomarkdown}
<span id="joystick-module"></span>
{:/nomarkdown}

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/temporary/joystick-generic.jpg">
  <img src="https://assets.smoothieware.org/images/temporary/joystick-generic.jpg" alt="Joystick Module" style="width: 200px; height: 200px; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

## What is Joystick?

Joystick is a module for SmoothieBoard which adds the ability to use joysticks with your machine. Use the Joystick module to read a stick, slider or knob and use it to control the machine.

It is much like the [Switch](switch) module, but can read from things which output an [analog](https://learn.sparkfun.com/tutorials/analog-vs-digital) voltage (things like joysticks, sliders, knobs, force sensitive resistors, etc).

Some possible uses for the Joystick module:
- Moving your machine to set up the part origin (see [jogging](#jogging))
- Retracting an extruder on a 3D-printer
- Focusing a laser cutter
- Manually overriding your machine's speed with a knob/slider (see [feed rate override](#fro))
- Controlling spindle speed with a knob on a mill

## Getting Started

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Work in Progress:</strong> Note this page is a work in progress and the joystick functionality is not yet released in smoothieware. To test it you need to use pull request <a href="https://github.com/Smoothieware/Smoothieware/pull/1122">Smoothieware#1122</a>, and instructions on how to test a Pull request are here <a href="third-party-branches#checking-out-pull-requests">Checking out pull requests</a>
</sl-alert>

### Hardware Requirements

{::nomarkdown}
<div style="text-align: center;">
  <a href="https://assets.smoothieware.org/images/temporary/joystick-generic.jpg"><img src="https://assets.smoothieware.org/images/temporary/joystick-generic.jpg" alt="Joystick" style="width: 150px; display: inline-block; margin: 0.5rem;"/></a>
  <a href="https://assets.smoothieware.org/images/temporary/circuit-board-generic.jpg"><img src="https://assets.smoothieware.org/images/temporary/circuit-board-generic.jpg" alt="Sparkfun Joystick" style="width: 150px; display: inline-block; margin: 0.5rem;"/></a>
  <a href="https://assets.smoothieware.org/images/temporary/joystick-generic.jpg"><img src="https://assets.smoothieware.org/images/temporary/joystick-generic.jpg" alt="Sparkfun Slider" style="width: 150px; display: inline-block; margin: 0.5rem;"/></a>
</div>
{:/nomarkdown}

To begin, you will need a device that you want to read. Some example devices are shown here, but really any variable resistor (potentiometer) or device that outputs 0-3.3 V should work. Start with a potentiometer or a device that gives you an analogue signal between 0 and 3.3 V. Check the output range before you connect it to the board.

For more information on how potentiometers work, see [SparkFun's tutorial](https://learn.sparkfun.com/tutorials/voltage-dividers/).

For the rest of the document, the examples will be for a 2-axis joystick like in the right-most picture. This joystick has two separate potentiometers for each axis, and has springs inside to return the knob to the center when released (think PlayStation controller knob).

### Connections

If you have a potentiometer, you will need to connect one side to 3.3 V, the other side to ground, and the wiper to a pin on the SmoothieBoard which supports analog reading (see table below).

{::nomarkdown}
<div style="text-align: center;">
  <a href="https://assets.smoothieware.org/images/temporary/circuit-board-generic.jpg">
    <img src="https://assets.smoothieware.org/images/temporary/circuit-board-generic.jpg" alt="Potentiometer Schematic" style="width: 400px;"/>
  </a>
</div>
{:/nomarkdown}

The above image shows a basic schematic of a potentiometer.

Pins 1 and 3 are the ends of the potentiometer, and Pin 2 is the wiper.

Vin should be 3.3 V for the SmoothieBoard, and Pin 2 will be connected to a compatible pin on the SmoothieBoard (see table below).

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Caution:</strong> Use caution when connecting a potentiometer to your SmoothieBoard. If Vin is a higher voltage than the SmoothieBoard's pins can handle (-0.5 to 5.1 V for > 10 ms), you might ruin your board. Use Vin = 3.3 V unless you know what you are doing.
</sl-alert>

The analog pins on the Smoothieboard which can be connected to a wiper (Pin 2 in above schematic) are shown in the table below:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

| Analog Pin | Smoothie Assignment | Comments |
| ---------- | ------------------- | -------- |
| {::nomarkdown}<pin>0.2</pin>{:/nomarkdown} | uart0 txd | Not recommended (used for ISP programming of the bootloader and for debugging) |
| {::nomarkdown}<pin>0.3</pin>{:/nomarkdown} | uart0 rxd | Not recommended (used for ISP programming of the bootloader and for debugging) |
| {::nomarkdown}<pin>0.23</pin>{:/nomarkdown} | hotend.thermistor_pin | Not recommended (used for thermistors and has built-in 4.7 kΩ pull-up) |
| {::nomarkdown}<pin>0.24</pin>{:/nomarkdown} | bed.thermistor_pin | Not recommended (used for thermistors and has built-in 4.7 kΩ pull-up) |
| {::nomarkdown}<pin>0.25</pin>{:/nomarkdown} | thermistor2 | Not recommended (used for thermistors and has built-in 4.7 kΩ pull-up) |
| {::nomarkdown}<pin>0.26</pin>{:/nomarkdown} | thermistor3 | Not recommended (used for thermistors and has built-in 4.7 kΩ pull-up) |
| **{::nomarkdown}<pin>1.30</pin>{:/nomarkdown}** | spare | Recommended pin |
| **{::nomarkdown}<pin>1.31</pin>{:/nomarkdown}** | spare | Recommended pin |

For a joystick, you will need to connect each wiper (the left/right and up/down) to different analog pins (e.g. {::nomarkdown}<pin>1.30</pin>{:/nomarkdown} and {::nomarkdown}<pin>1.31</pin>{:/nomarkdown}).

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

| Analog Pin | Assignment | Comments |
| ---------- | ---------- | -------- |
| {::nomarkdown}<pin>ADC1_1</pin>{:/nomarkdown} (PF11) | Thermistor T1 | Not recommended (used for hotend thermistor) |
| {::nomarkdown}<pin>ADC1_2</pin>{:/nomarkdown} (PF12) | Thermistor T2 | Not recommended (used for bed thermistor) |
| {::nomarkdown}<pin>ADC1_3</pin>{:/nomarkdown} (PB0) | Thermistor T3 | Available if not using second hotend |
| **{::nomarkdown}<pin>ADC1_4</pin>{:/nomarkdown}** (PC2) | Expansion (GH) | Recommended - available on Gadgeteer header GH |
| **{::nomarkdown}<pin>ADC1_5</pin>{:/nomarkdown}** (PC3) | Expansion (GH) | Recommended - available on Gadgeteer header GH |

For a joystick, you will need to connect each wiper (the left/right and up/down) to different analog pins (e.g. {::nomarkdown}<pin>ADC1_4</pin>{:/nomarkdown} and {::nomarkdown}<pin>ADC1_5</pin>{:/nomarkdown} on the Gadgeteer GH header).

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

See [Pinout](pinout) for a diagram of the Smoothieboard with the pins labeled.

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/temporary/terminal-connector.jpg">
  <img src="https://assets.smoothieware.org/images/temporary/terminal-connector.jpg" alt="" style="width: 100px;"/>
</a>
{:/nomarkdown}
<!-- LED
{::nomarkdown}
<a href="https://assets.smoothieware.org/images/temporary/terminal-connector.jpg">
  <img src="https://assets.smoothieware.org/images/temporary/terminal-connector.jpg" alt="Joystick Connections" style="width: 400px;"/>
</a>
{:/nomarkdown}
-->

## Configuration

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

### Mapping Voltage to Position
The configuration file, at its most basic level, must tell the SmoothieBoard how to convert the 0 to 3.3 V that it reads into a more useful range of numbers. The range that the Joystick module uses is -1 to 1. It is also possible to use a 0 to 1 range if negative values don't make sense for your application.

The way the Joystick module performs this conversion is to first measure the voltage coming in. The module then subtracts off an offset, called <setting v1="joystick.{name}.zero_offset"></setting>. The module then scales the voltage reading so that the <setting v1="joystick.{name}.zero_offset"></setting> voltage becomes 0, and the <setting v1="joystick.{name}.endpoint"></setting> voltage becomes 1 or -1 (depends on if <setting v1="joystick.{name}.endpoint"></setting> is greater or less than <setting v1="joystick.{name}.zero_offset"></setting>). Any values which end up outside the -1 to 1 range are fixed to be at +/- 1.

<div align="center">
<a href="https://assets.smoothieware.org/images/temporary/voltage-regulator-generic.jpg">
  <img src="https://assets.smoothieware.org/images/temporary/voltage-regulator-generic.jpg" alt="Joystick Mapping"/>
</a>
<!-- LED
{::nomarkdown}
<a href="https://assets.smoothieware.org/images/temporary/voltage-regulator-generic.jpg">
  <img src="https://assets.smoothieware.org/images/temporary/voltage-regulator-generic.jpg" alt="Joystick Mapping Diagram" style="width: 1000px;"/>
</a>
{:/nomarkdown}
-->
Example Mapping from joystick position to output with <setting v1="joystick.{name}.zero_offset"></setting> = 1.5 V and <setting v1="joystick.{name}.endpoint"></setting> = 0 V
</div>

### Auto-Zeroing

The joystick module has an optional feature which automatically determines <setting v1="joystick.{name}.zero_offset"></setting>.

For a short period of time (<setting v1="joystick.{name}.startup_time"></setting>) after the SmoothieBoard is powered on / reset, the joystick module averages the joystick readings. The average value at the end of the startup time is used as the <setting v1="joystick.{name}.zero_offset"></setting>.

This feature is useful for joysticks, where the <setting v1="joystick.{name}.zero_offset"></setting> is somewhat unknown (it is usually around 1.65 V but different devices have slightly different center values).

It would not make sense to enable for sliders or knobs, since the knob doesn't have a known/default starting position.

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Important:</strong> Be careful not to move the joystick during the startup time (set by <setting v1="joystick.{name}.startup_time"></setting>), otherwise the <setting v1="joystick.{name}.zero_offset"></setting> will be wrong and the joystick will have undesirable behavior.
</sl-alert>

### All Configuration Options

See [joystick options](/joystick-options) for the settings and their defaults.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

The analog-voltage mapping and configuration options in this section are for the V1 joystick module. V2 does not currently provide this module.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Migration from V1 to V2

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

When migrating your joystick configuration from Smoothieware v1 to v2, use this checklist:

**V1 Configuration Format:**
```
joystick.horizontal.enable                     true
joystick.horizontal.pin                        1.30
joystick.horizontal.endpoint                   3.20
joystick.horizontal.auto_zero                  true
joystick.horizontal.startup_time               1000
joystick.horizontal.refresh_rate               100
joystick.horizontal.start_value                0
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**V2 Configuration Format:**
```ini
[joystick.horizontal]
enable = true
pin = ADC1_4              # See pin mapping table above
endpoint = 3.20
auto_zero = true
startup_time = 1000
refresh_rate = 100
start_value = 0
```

**Migration Checklist:**

- [ ] Convert flat config format to INI sections with `[joystick.name]` headers
- [ ] Change `key value` format to `key = value` format
- [ ] Update pin assignments from LPC1769 format (e.g. `1.30`) to STM32H745 format (e.g. `ADC1_4`)
- [ ] Verify analog pin availability (check thermistor usage on your board)
- [ ] Update physical wiring to match new pin assignments (see pin mapping table)
- [ ] Adjust voltage calibration values if needed (see note below on ADC differences)
- [ ] Test auto-zeroing behavior after migration (startup timing may differ)
- [ ] Update any related jogger or feed override configurations to INI format

**Important Hardware Differences:**

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>ADC Behavior Differences:</strong> The STM32H745 (v2) has different analog-to-digital converter characteristics compared to the LPC1769 (v1):
  <ul>
    <li><strong>Resolution:</strong> STM32H745 supports 16-bit ADC vs LPC1769's 12-bit, providing finer position resolution</li>
    <li><strong>Sampling speed:</strong> STM32H745 has faster ADC conversion times, may affect noise filtering</li>
    <li><strong>Reference voltage:</strong> Both use 3.3V reference, but internal voltage regulators may differ slightly</li>
    <li><strong>Input impedance:</strong> STM32H745 has higher input impedance, reducing load on potentiometer</li>
    <li><strong>Calibration:</strong> You may need to recalibrate <code>endpoint</code> and <code>zero_offset</code> values after migration due to these hardware differences</li>
  </ul>
  It is recommended to re-test and re-calibrate your joystick settings after migrating from v1 to v2.
</sl-alert>
{:/nomarkdown}

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Usage

### Jogging 
<a name='Jogging'></a>

To use the joystick for jogging, configure two different modules with two different names. For example, one module will be called "horizontal" and the other "vertical". An example config file for the joystick is shown below:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```
# joystick-2D.config
joystick.horizontal.enable                     true              # enable the horizontal axis joystick
joystick.horizontal.pin                        1.30              # use pin 1.30 connected to potentiometer wiper
joystick.horizontal.endpoint                   3.20              # 3.2 V maps to +1 in joystick reading
joystick.horizontal.auto_zero                  true              # automatically determine the zero point
joystick.horizontal.startup_time               1000              # take readings for 1 second at startup to get auto-zero point
joystick.horizontal.refresh_rate               100               # update the joystick position 100 times per second
joystick.horizontal.start_value                0                 # when auto-zeroing, force joystick output to be 0

joystick.vertical.enable                       true              # enable the vertical axis joystick
joystick.vertical.pin                          1.31
joystick.vertical.endpoint                     3.20
joystick.vertical.auto_zero                    true
joystick.vertical.startup_time                 1000
joystick.vertical.refresh_rate                 100
joystick.vertical.start_value                  0
```

With the joystick configuration done, you will simply need to configure the [Jogger](jogger). The only pertinent config for the joystick/jogger connection is setting the data_source configs for the Jogger (like <setting v1="jogger.data_source_alpha"></setting>). An example of those options is shown below:

```
# Jogger Configuration
jogger.enable                                  true
jogger.data_source_alpha                       horizontal
jogger.data_source_beta                        vertical
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Note:</strong> The Joystick module has not yet been ported to Smoothieware v2. This functionality may be added in a future release. Check the <a href="https://github.com/Smoothieware/SmoothieV2">SmoothieV2 repository</a> for updates.
</sl-alert>

When available, the v2 configuration would likely follow this format:

```ini
# joystick-2D.ini
[joystick.horizontal]
enable = true              # enable the horizontal axis joystick
pin = 1.30                 # use pin 1.30 connected to potentiometer wiper
endpoint = 3.20            # 3.2 V maps to +1 in joystick reading
auto_zero = true           # automatically determine the zero point
startup_time = 1000        # take readings for 1 second at startup to get auto-zero point
refresh_rate = 100         # update the joystick position 100 times per second
start_value = 0            # when auto-zeroing, force joystick output to be 0

[joystick.vertical]
enable = true
pin = 1.31
endpoint = 3.20
auto_zero = true
startup_time = 1000
refresh_rate = 100
start_value = 0

# Jogger Configuration
[jogger]
enable = true
data_source_alpha = horizontal
data_source_beta = vertical
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

These options tell the jogger the names of the joystick modules to read when jogging.

<sl-alert variant="success" open>
  <sl-icon slot="icon" name="check-circle"></sl-icon>
  You're all set! For more jogging configuration options, see <a href="jogger">Jogger</a>.
</sl-alert>

### Feed Rate Override
<a name='fro'></a>

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Note:</strong> No feed rate override has been implemented in smoothie yet. The following example is purely hypothetical.
</sl-alert>

To use the joystick to override your machine's feed rate (to go faster or slower while cutting/printing), set up a single joystick axis. An example snippet of the configuration file is shown below:

```
# feedrate-override.config
joystick.fro.enable                            true              # enable the feed-rate override joystick
joystick.fro.pin                               1.30              # use pin 1.30 connected to potentiometer wiper
joystick.fro.endpoint                          3.20              # 3.2 V maps to +1 in joystick reading
joystick.fro.zero_offset                       0                 # 0 V maps to 0 in joystick reading
joystick.fro.refresh_rate                      100               # update the joystick position 100 times per second
```

With the joystick properly configured, you will simply need to tell the Feed Rate Override module (doesn't exist yet) which joystick to read:

```
# Feed Rate Override Configuration
feedoverride.data_source                       fro
```

<sl-alert variant="success" open>
  <sl-icon slot="icon" name="check-circle"></sl-icon>
  You're all set! For more feed-rate override configuration options, see Feed Rate Override.
</sl-alert>

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Note:</strong> The Joystick module and Feed Rate Override functionality have not yet been ported to Smoothieware v2.
</sl-alert>

When available, the v2 configuration would likely follow this format:

```ini
# feedrate-override.ini
[joystick.fro]
enable = true              # enable the feed-rate override joystick
pin = 1.30                 # use pin 1.30 connected to potentiometer wiper
endpoint = 3.20            # 3.2 V maps to +1 in joystick reading
zero_offset = 0            # 0 V maps to 0 in joystick reading
refresh_rate = 100         # update the joystick position 100 times per second

# Feed Rate Override Configuration
[feedoverride]
data_source = fro
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Developer Documentation
For information on how to write your own module which uses a joystick, see the [joystick developer documentation](joystick-dev).
