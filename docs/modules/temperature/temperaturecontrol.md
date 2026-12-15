---
title: "Temperature control"
permalink: /temperaturecontrol
---

{::nomarkdown}
<span id="temperaturecontrol"></span>
{:/nomarkdown}

<!-- learning-diagram:42-temperature-control -->
{::nomarkdown}
<figure id="learning-diagram-42-temperature-control" style="clear: both; max-width: 960px; margin: 2rem auto; scroll-margin-top: 16vh;">
  <a href="https://assets.smoothieware.org/images/learning-diagrams/42-temperature-control.svg">
    <img src="https://assets.smoothieware.org/images/learning-diagrams/42-temperature-control.svg" alt="Temperature control reads a sensor and drives a heater: Smoothie changes heater power to maintain the requested temperature." loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; border-radius: 0.1rem;"/>
  </a>
  <figcaption style="margin-top: 0.6rem; font-size: 0.92rem; opacity: 0.82; text-align: center;">Temperature control reads a sensor and drives a heater <a href="#learning-diagram-42-temperature-control" aria-label="Permanent link to Temperature control reads a sensor and drives a heater" style="margin-left: 0.35rem; text-decoration: none;">#</a></figcaption>
</figure>
{:/nomarkdown}

This module reads temperature sensors (thermistors) and uses heater and cooler elements to maintain a set temperature. A temperature controller reads a sensor and turns a heater or cooler on and off to hold the temperature you set. It is used for example for [extruder](/extruder) hotends, or heated beds. You can use one for an [extruder hotend](/extruder-guide) and another for the heated bed.

{::nomarkdown}
<a href="/images/jhead.png">
  <img src="/images/jhead.png" alt="A J-head hotend with thermistor and heating element" style="width: 200px; height: auto; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

This is a J-head hotend with its thermistor and heating element.

## Multiple modules

In Smoothie, you do not get just one TemperatureControl module. You can actually create as many as you want, simply by adding them to the [configuration file](/configuring-smoothie).

It goes something like this:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**V1 Configuration (flat namespace):**

```markdown
temperature_control.hotend.enable                    true
temperature_control.hotend.thermistor_pin            0.23
etc ...

temperature_control.bed.enable                       true
temperature_control.bed.thermistor_pin               0.24
etc ...
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**V2 Configuration (INI sections):**

```ini
[temperature control]
hotend.enable = true
hotend.thermistor_pin = ADC1_1
# etc ...

bed.enable = true
bed.thermistor_pin = ADC1_3
# etc ...
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

This will create and configure two separate TemperatureControl modules that will act completely independently from each other.

The line that effectively "creates" the module is the {::nomarkdown}<setting v1="temperature_control.{name}.enable" v2="temperature control.enable"></setting>{:/nomarkdown} option. If set to true, a module is created and further configuration is read. If set to false, further configuration for this module is ignored as no module is created.

In the **Configuration** section below, the first two parts (`temperature_control.module_name`) of the configuration are sometimes omitted for conciseness, but have to be added in your actual configuration file ([see example](/configuring-smoothie)).

## Configuration

### Reading temperatures

To reach a desired temperature, you must be able to know what the current temperature is. This is done using a [Thermistor](http://reprap.org/wiki/Thermistor) connected to an [ADC](http://en.wikipedia.org/wiki/Analog-to-digital_converter) on the controller board, or a [Thermocouple](http://en.wikipedia.org/wiki/Thermocouple).

#### Thermistor

##### Wire the thermistor harness {#thermistor-harness}

A bare thermistor has two wires. Run both from the sensor to the two contacts of its input socket. Either wire can go to either contact. If you fit a plug halfway along the hotend cable, give the thermistor two contacts there too.

Keep the sensor return separate from the heater and fan returns. A shared wire carries their current, and the voltage drop along it changes as the outputs switch. The board can then report a temperature change even though the block is at the same temperature.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

The four sockets beside the SD card are T0 through T3. The usual pair is T0 for the hotend and T1 for the bed. The second contact on each socket is the analog return (AGND).

[![Four thermistor sockets beside the SD card](/images/smoothieboard-v1/smoothieboard-v1-thermistor-inputs.svg)](/images/smoothieboard-v1/smoothieboard-v1-thermistor-inputs.svg)

```markdown
temperature_control.hotend.thermistor_pin        0.23
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

The Prime printer sample uses T1 for the hotend and T3 for the bed.

```ini
[temperature control]
hotend.thermistor_pin = ADC1_1
bed.thermistor_pin = ADC1_3
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

| Smoothieboard thermistor input name | T0 (th1) | T1 (th2) | T2(th3) | T3(th4) |
| ----------------------------------- | -------- | -------- | ------- | ------- |
| Pin for configuration               | {::nomarkdown}<pin>0.23</pin>{:/nomarkdown} | {::nomarkdown}<pin>0.24</pin>{:/nomarkdown} | {::nomarkdown}<pin>0.25</pin>{:/nomarkdown} | {::nomarkdown}<pin>0.26</pin>{:/nomarkdown} |

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

| Smoothieboard v2 thermistor input name | T1 | T2 | T3 | T4 (Board temp) |
| -------------------------------------- | -- | -- | -- | --------------- |
| Pin for configuration                  | {::nomarkdown}<pin>ADC1_1</pin>{:/nomarkdown} | {::nomarkdown}<pin>ADC1_2</pin>{:/nomarkdown} | {::nomarkdown}<pin>ADC1_3</pin>{:/nomarkdown} | {::nomarkdown}<pin>ADC1_0</pin>{:/nomarkdown} |
| STM32 Pin                              | PF11 | PF12 | PB0 | PA0_C |
| Typical use                            | Hotend | Bed | Hotend2/Chamber | Board monitoring |

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  You read the value of the thermistor inputs by sending the <mcode>M105</mcode> command.<br><br>If you receive a value of <raw>inf</raw> for an input, for example: <raw>ok T:inf /0.0 @0 B:24.1 /0.0 @</raw> It means the sensor is not properly connected, or it is damaged in some way.
</sl-alert>
{:/nomarkdown}

{::nomarkdown}
<span id="toc5"></span>
{:/nomarkdown}

##### Choosing the right thermistor

{::nomarkdown}
<span id="learning-diagram-41-sensor-types"></span>
<span id="thermistor-choice"></span>
<span id="unknown-thermistor"></span>
<span id="using-beta-values"></span>
<span id="using-the-steinhart-hart-algorithm"></span>
{:/nomarkdown}

Find out which thermistor is fitted to your hotend or bed, then set its model in the config. If it is missing from the list, use the beta value or the Steinhart–Hart coefficients from the datasheet. See [choosing a thermistor](/temperaturecontrol-thermistor-choice) for the model list and both config examples.

#### PT100

The PT100 as used by the E3D amplifier needs a firmware build that includes PT100 support. The pre-built binary firmware may not include it, so check the [PT100 page](/pt100).

##### Configuration and usage

{::nomarkdown}
<span id="pt100-temperature-sensors"></span>
<span id="what-is-ptc"></span>
<span id="supported-amplifiers"></span>
<span id="configuration-1"></span>
{:/nomarkdown}

On V1, use the E3D analog PT100 amplifier on a spare ADC pin. The pull-up on the thermistor inputs interferes with this amplifier. Check [PT100 wiring and configuration](/pt100) before connecting it, including the 3.3 V supply requirement. On V2, use a supported thermistor or MAX31855 thermocouple.

#### Thermocouple via SPI

Thermocouples are supported by connecting a MAX31855 chip to one of the [SPI](https://en.wikipedia.org/wiki/Serial_Peripheral_Interface) channels. Thermocouples give a stable measurement over a wide temperature range, and can typically withstand higher temperatures than thermistors.

Use a MAX31855 breakout when your hotend needs a thermocouple, for example the [Adafruit Thermocouple Amplifier MAX31855 breakout board](http://www.adafruit.com/products/269). Use an isolated probe with this chip. A probe tied to ground can trip its fault detection. For a grounded probe on V1, see the AD8495 example below.

Notes for V1:
- The MAX31855 does not like having the thermocouple electrically connected to ground, and will flag an error if this happens. Make sure your thermocouple is isolated. If you must use a non-isolated thermocouple, try the AD8495 analog amplifier instead (see next section).
- Connecting a thermocouple and a RRD GLCD panel to the same SPI bus does not work.
- You need a recent edge build if you want to have multiple thermocouples on the SPI bus.
- As of 2018-02-13, the max31855 module does not work when configured without a heater pin.

The V1 RRD GLCD and MAX31855 examples need separate SPI buses. On V2 Prime, use the expansion SPI bus and give each MAX31855 its own chip-select pin. All MAX31855 sensors use the same bus.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

| Smoothieboard v1 | Breakout board |
| ---------------- | -------------- |
| 3v3              | Vin            |
| GND              | GND            |
| {::nomarkdown}<pin>0.16</pin>{:/nomarkdown} CS | CS  |
| {::nomarkdown}<pin>0.18</pin>{:/nomarkdown} MOSI | Not used |
| {::nomarkdown}<pin>0.15</pin>{:/nomarkdown} SCK | CLK |
| {::nomarkdown}<pin>0.17</pin>{:/nomarkdown} MISO | DO  |

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

| Smoothieboard v2 | Breakout board |
| ---------------- | -------------- |
| 3v3              | Vin            |
| GND              | GND            |
| {::nomarkdown}<pin>PD15</pin>{:/nomarkdown} (GE contact 6, if free) or any GPIO (e.g., from Gadgeteer) | CS  |
| {::nomarkdown}<pin>PB5</pin>{:/nomarkdown} SPI1 MOSI | Not used |
| {::nomarkdown}<pin>PA5</pin>{:/nomarkdown} SPI1 SCK | CLK |
| {::nomarkdown}<pin>PA6</pin>{:/nomarkdown} SPI1 MISO | DO  |

See [Prime header GE](/stm32h7-pin-usage#header-ge-j36---timer--pwm) for the connector contacts. The [SPI thermocouple breakout](/extensions/spi-thermocouple-breakout) uses a MAX31855K and these settings: one ribbon cable to header G_E, chip select PD15, and up to four boards chained on the same header.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

To configure Smoothie to use the thermocouple connected like this, replace the thermistor and thermistor_pin parameters with the following:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**V1 Configuration:**

```markdown
temperature_control.hotend.sensor        max31855
```

The SPI channel and chip select pin can be changed using the following parameters:

```markdown
temperature_control.hotend.chip_select_pin    0.16
temperature_control.hotend.spi_channel         0    # SPI channel 0 or 1
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**V2 Configuration:**

```ini
[temperature control]
hotend.sensor = max31855
hotend.spi_select_pin = PD15
hotend.spi_channel = 0    # SPI channel 0 or 1
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

When using the MAX31855, you need to reduce the frequency at which temperatures are read. This is due to a limitation in the amplifier, see [this pull request](https://github.com/Smoothieware/Smoothieware/pull/891). The MAX31855 and MAX6675 chips take 100 and 220 milliseconds, respectively, to perform the temperature conversion. Sampling them faster than this will interrupt the conversion process, causing the chip to return the same value for every subsequent sampling. To resolve that, set `readings_per_second` to 9 for the MAX31855 and 4 for the MAX6675.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**V1 Configuration:**

```markdown
temperature_control.module_name.readings_per_second      9
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**V2 Configuration:**

```ini
[temperature control]
module_name.readings_per_second = 9
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

#### Thermocouple via Amplifier

On V1, Smoothie supports reading thermocouples via an ADC (the same kind used to read thermistors) if the analog value is converted by the [AD8495](https://www.adafruit.com/product/1778) thermocouple amplifier. This allows you to read values from a thermocouple without having to use a SPI port. To use the AD8495, you need to set the right sensor type:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**V1 Configuration:**

```markdown
temperature_control.hotend.sensor    ad8495
```

And then configure the pin you'll be using to read the sensor:

```markdown
temperature_control.hotend.ad8495_pin   0.24
```

And the offset. This will depend on the AD8495 wiring. If the REF pin(pin 2) is connected to ground or 0V then the offset is 0. This means that Smoothie can measure 0C to 660C, depending on thermocouple. If, like the Adafruit board, the REF pin is connected to 1.25V then the offset is 250. With a 250 offset, Smoothie can measure -250C to 410C. The formula for calculating offset is offset = REF/0.005. The simplest way to see if the offset is set incorrectly is that the temperature reading at room temperature will be wrong.

NOTE from a community member: The AD8495 needs a GND and VCC. Using either GND or AGND from the Smoothieboard seems to work. Unclear which is preferred (if you know, please update this note!).

```markdown
temperature_control.hotend.ad8495_offset   250
```

{::nomarkdown}
</v1>
<v2>On V2, use the MAX31855 setup above. The firmware does not have an AD8495 driver.
</v2>
</versioned>
{:/nomarkdown}

### Heating things up.

To reach the desired temperature, you need a means of changing the temperature. This is usually done by letting current through:

* Resistors
* Heater cartridges
* PCB, kapton or silicone heater plates

This is for example how hotends or heated beds are heated to their target temperature.

The component turning the current on and off can be a [mosFET](http://en.wikipedia.org/wiki/MOSFET) (like on [Smoothieboard](smoothieboards)) or a [Solid-State Relay](https://en.wikipedia.org/wiki/Solid-state_relay) for example.

This is controlled from the board running Smoothie using a GPIO pin.

In the case of mosfets, on a [Smoothieboard](smoothieboards), a given pin is connected to a given mosfet, and you have to use that specific pin to control that specific mosfet.

See this schematic below or on the [Smoothieboard](smoothieboards) page to see what mosfet corresponds to what pin.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
<a href="/images/smoothieboard-v1-mosfet-map.png">
  <img src="/images/smoothieboard-v1-mosfet-map.png" alt="Mosfet inputs and outputs" loading="lazy" style="display: block; width: 100%; max-width: 900px; height: auto; margin: 1rem auto;"/>
</a>
</v1>
<v2>
<a href="/images/smoothieboard-v2-mosfet-map.png">
  <img src="/images/smoothieboard-v2-mosfet-map.png" alt="Mosfet inputs and outputs" loading="lazy" style="display: block; width: 100%; max-width: 900px; height: auto; margin: 1rem auto;"/>
</a>
</v2>
</versioned>
{:/nomarkdown}

Read more about the mosfets [here](/mosfets)

To set a pin to a given heater, do for example:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**V1 Configuration:**

```markdown
temperature_control.hotend.heater_pin        2.7
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**V2 Configuration:**

```ini
[temperature control]
hotend.heater_pin = PE0
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

**Note on pins:**

A pin is an input or output of the board, you name it by its number in the config, see the [pinout](/pinout). You can change how it behaves by adding modifiers after the number, for example `1.19!` inverts it.

| Modifier | Symbol |
| --- | --- |
| Invert pin | `!` |
| Open drain | `o` |
| Pull up ( default on most pins ) | `^` |
| Pull down | `v` |
| No pull up | `-` |
| Repeater mode | `@` |

Some pins have hardware on the board forcing a given configuration, for example endstop inputs have on-board pull-up resistors which configuration can't remove.

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="book"></sl-icon>
  <strong>Learn more:</strong> <a href="/pin-configuration">Pin configuration</a>
</sl-alert>
{:/nomarkdown}

### Controlling with G-codes

By default, Smoothie will not heat anything. That could be a dangerous thing to do unwatched.

You have to send <a href="http://reprap.org/wiki/G-code">G-codes</a> to turn your heater on and off, set a given temperature etc.

There is a set of widely used G-codes corresponding to different usual actions (for example setting the hotend temperature is {::nomarkdown}<mcode>M104</mcode>{:/nomarkdown} in the <a href="http://reprap.org">Reprap</a> world).

But as you are defining your own custom temperature controller, you have to choose what gcode will be used to control it, Smoothie doesn't know what exactly it's controlling.

So for example if this is a hotend, it will look something like this for the "standard" gcodes:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**V1 Configuration:**

```markdown
temperature_control.hotend.set_m_code            104
temperature_control.hotend.set_and_wait_m_code   109
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**V2 Configuration:**

```ini
[temperature control]
hotend.set_m_code = 104
hotend.set_and_wait_m_code = 109
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

`set_m_code` is used to set a given temperature, and continue running Smoothie immediately. `set_and_wait_m_code` is used to set a given temperature, and then pause Smoothie until that temperature is reached.

### Reading with G-code

There is a single g-code used to read temperature for all the temperature_control modules at the same time: {::nomarkdown}<mcode>M105</mcode>{:/nomarkdown}

But it has to have a way to tell you what temperature corresponds to what specific module.

There is a standard format for this which was used before Smoothie and still is today:

```markdown
ok T:22.1 /0.0 @0 B:22.5 /75.0 @210
```

Here T is the hotend, and B is the bed. This is a convention. But in your configuration, we have to specify which is which:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**V1 Configuration:**

```markdown
temperature_control.hotend.designator        T
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**V2 Configuration:**

```ini
[temperature control]
hotend.designator = T
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

{::nomarkdown}
<span id="bang-bang"></span>
{:/nomarkdown}

### Bang Bang Control

The simplest form of heat control is called bang bang this simply turns the heater on or off depending on whether it is under or over the target temperature (plus some hysteresis).
This is best used for high amp beds using a relay to turn it on and off.

to enable this form of control in the config define the following...

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**V1 Configuration:**

```markdown
temperature_control.bed.bang_bang            true            # set to true to use bang bang control rather than PID
temperature_control.bed.hysteresis            2.0              # set to the temperature in degrees C to use as hysteresis when
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**V2 Configuration:**

```ini
[temperature control]
bed.bang_bang = true          # set to true to use bang bang control rather than PID
bed.hysteresis = 2.0          # set to the temperature in degrees C to use as hysteresis
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Example: If you set your temperature to 50 degrees, and your hysterisis is 2 degrees, then the heaters will turn on if the temperature is below 48 degrees, and off if the temperature is above 52 degrees.

The default form of heater control is PID.

### PID

{::nomarkdown}
<span id="learning-diagram-43-pid-control"></span>
<span id="temperature-control-pid"></span>
<span id="why-pid-is-important"></span>
<span id="what-is-pid"></span>
<span id="configuring-pid-values"></span>
<span id="finding-the-right-values"></span>
<span id="pid-auto-tuning"></span>
<span id="manual-pid-tuning"></span>
<span id="starting-values"></span>
<span id="tuning-process"></span>
<span id="different-heater-types"></span>
<span id="high-power-heaters"></span>
<span id="low-power-heaters"></span>
<span id="heated-beds"></span>
<span id="troubleshooting-pid-issues"></span>
<span id="temperature-oscillates"></span>
<span id="slow-to-reach-temperature"></span>
<span id="overshoots-temperature"></span>
<span id="wont-stabilize"></span>
<span id="advanced-configuration"></span>
<span id="pwm-frequency"></span>
<span id="bang-bang-mode"></span>
<span id="further-reading"></span>
<span id="safety-notes"></span>
{:/nomarkdown}

PID is the default. It adjusts heater power as you get closer to the target, so the heater can settle instead of cycling fully on and off. Tune the hotend and bed separately. Use the values from the autotune below, or see [PID settings and manual tuning](/temperaturecontrol-pid) if you need to adjust them yourself.

### PID autotuning

{::nomarkdown}
<span id="learning-diagram-44-pid-autotune"></span>
<span id="pid-autotuning-1"></span>
{:/nomarkdown}

Run `M303` from a serial terminal to tune at the temperature you actually use. V1 selects the controller with `E` and V2 selects the tool with `P`. Follow the [autotuning steps](/temperaturecontrol-pid-autotuning) to find the ID, run the tune and put the PID values in your config.

### Fine Tuning

{::nomarkdown}
<span id="temperature-control-fine-tuning"></span>
<span id="common-scenarios"></span>
<span id="using-a-12v-heater-on-a-24v-system"></span>
<span id="fixing-temperature-overshoot-10c-or-more"></span>
<span id="setting-maximum-safe-temperature"></span>
<span id="related-documentation"></span>
{:/nomarkdown}

If the temperature goes well past the target on its first climb, see [fixing overshoot](/temperaturecontrol-fine-tuning#fixing-temperature-overshoot-10c-or-more). Use a heater rated for your power supply and set the maximum temperature for your actual heater assembly.

## Safety

This module controls temperature by actuating heating elements. Heat, if left unchecked, causes fire. Fires are painful, expensive, and can even cause death. You definitely should set up as many safety features as you can, even those that are disabled by default. This section explains how to do so.

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  This can happen to you! <a href="https://chibidibidiwah.wdfiles.com/local--files/temperaturecontrol/fire.jpg">Fire</a> It has already been known to happen to Reprap/CNC enthusiasts.<br><br>For an example see <a href="http://www.soliforum.com/post/57749/#p57749">here</a>.
</sl-alert>
{:/nomarkdown}

A heater can start a fire if the temperature reading is wrong or the output gets stuck on. Set the temperature limits and runaway checks for your heater. Use a separate cutoff where the machine needs one, and read the [wiring warning](/warning) before wiring the output.

### Thermistor disconnect

If a thermistor is disconnected from its thermistor input (cable gets cut, connector falls), Smoothie can detect the problem by itself, as this causes a recognizably different input.

When this happens, Smoothie will detect the problem, turn off all heaters, and enter the [HALT state](/stopping-smoothie#halt-state). It will also show you the following message:

```markdown
Temperature reading is unreliable on T, HALT asserted - reset or M999 required
```

You need to solve the issue, and then either reset the board or issue the {::nomarkdown}<mcode>M999</mcode>{:/nomarkdown} command.

You do not need to do anything to activate this safety check.

### Watchdog

The watchdog is a peripheral inside the microcontroller. Smoothie must tell it "Hey, I'm alive and I have not crashed" on a regular basis. If Smoothie stops doing that, the watchdog knows Smoothie has crashed and puts the board into a safe state, which turns all heaters off. You do not need to do anything to activate this. On V1 it is enabled by default (10 second timeout, configurable with `watchdog_timeout`) and a timeout enters the debug handler. Use the temperature checks below as well. A watchdog cannot turn off a heater if the power switch has failed on.

### Maximum temperature detection

You activate this safety check (and you should) by adding the following to your configuration. Set a maximum temperature for your actual heater, sensor and mount. The value in the examples is just an example.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**V1 Configuration:**

```markdown
temperature_control.module_name.max_temp      300
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**V2 Configuration:**

```ini
[temperature control]
module_name.max_temp = 300
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Once this is set, it will be impossible to set temperatures higher than the {::nomarkdown}<setting v1="temperature_control.{name}.max_temp" v2="temperature control.max_temp"></setting>{:/nomarkdown} value.

Also, if the temperature reaches this {::nomarkdown}<setting v1="temperature_control.{name}.max_temp" v2="temperature control.max_temp"></setting>{:/nomarkdown} temperature, Smoothie will turn off all heaters, go into HALT state, and print out the following message:

```markdown
Error: MINTEMP or MAXTEMP triggered on T. Check your temperature sensors!
HALT asserted - reset or M999 required
```

You need to solve the issue, and then either reset the board or issue the {::nomarkdown}<mcode>M999</mcode>{:/nomarkdown} command.

The most likely cause for this problem is that a heater mosfet is stuck being always active. If this is the case, Smoothie cannot control that heater anymore, and nothing the firmware can do can solve the issue, and you are on your way to a fire.

This is why you need to give Smoothie a second way to cut power: either by having a signal that allows you to turn the power supply off, or a solid-state relay capable of cutting all power to all mosfets. See documentation below for how to achieve this.

{::nomarkdown}
<span id="runaway"></span>
{:/nomarkdown}

### Runaway detection

We call "temperature runaway" a phenomenon where Smoothie tries to control temperature, but for some reason the temperature increases out of control.

There are several ways this can happen:

* The thermistor is disconnected from the heater block, so the thermistor is reading room temperature, and keeps heating to try to reach its target.
* The mosfet or solid-state relay controlling the heater is stuck always letting power pass through, this causes temperature to increase even when Smoothie does not ask for temperature to increase.

**NOTE** This is now enabled by default in newer versions of edge, the timeout is set pretty high (900 seconds), it can be disabled by setting the values below to 0.

#### Initial heat-up runaway detection

To detect if the thermistor is disconnected during the initial heat-up (temperature increasing until it reaches its target), we need to define how long it should take for temperature to increase to the target. And if the temperature takes too long to reach this target, we know something is wrong (likely the thermistor is detached from the heating element).

To configure this value, we first need to ask the machine to heat-up, and use a timer to know how long it takes. For example, a given hotend could take 100 seconds to heat up.
Then, we add a margin to this, for example 20%, and we say that if the hotend takes more than 120 seconds to heat up, something is wrong.

Now that you have a reasonable safety value, add the `runaway_heating_timeout` option to your configuration file:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

**V1 Configuration:**

```markdown
temperature_control.module_name.runaway_heating_timeout      120 # max is 4088 seconds
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

**V2 Configuration:**

```ini
[temperature control]
module_name.runaway_heating_timeout = 120  # max is 4088 seconds
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Now, if heating ever takes longer than 120 seconds, Smoothie will know there is a problem, enter HALT state, turn off heaters, and show the following message:

```markdown
Error: Temperature too long to be reached on T, HALT asserted, TURN POWER OFF IMMEDIATELY - reset or M999 required
```

You can disable this by setting it to 0.

Please note that if your PID settings are not correctly tuned, this can get activated by accident because of the "swings" un-tuned temperature curves can have. Please tune your PID settings before activating this feature.

If the Smoothieboard is being a bit too strict with detecting the temperatures, you can add `runaway_error_range` as a parameter (optional), it is 1° by default meaning acceptable temperature detected can be +/- 1° of the set temp. If your printer tends to not stick close enough to the right temperature, increase this value. It only applies to the heat up and cool down timeouts.

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Cool down timeout <strong>NOTE</strong> If you set <code>runaway_cooling_timeout</code> then understand that if you set a bed temp when the bed is already hotter than the setting it will need to cool down within the time period you set.<br><br>If the bed has a lot of thermal mass then this may take a long time or actually never happen, and a timeout will occur eventually.<br><br>This is why it is disabled by default.<br><br>However, if you do reduce the bed temperature during a print you <strong>MUST</strong> set this value otherwise you will get a runaway detection error if the new temp is lower than the current temp.<br><br>This is also true of setting the hotend temperature lower while printing, then you also need to set this timeout correctly.
</sl-alert>

#### Out of range runaway detection

This safety feature allows to detect if the current temperature

## Appendix: older V2 AD8495 configuration

This comes from the older wiki and has not been checked against the current firmware. The current V2 firmware has no AD8495 driver (see "Thermocouple via Amplifier" above), so these settings probably do nothing on V2.

```ini
[temperature control]
hotend.sensor = ad8495
hotend.ad8495_pin = 0.24
hotend.ad8495_offset = 250
```

Configure the pin you will be using to read the sensor with `ad8495_pin`.

The `ad8495_offset` depends on the AD8495 wiring. If the REF pin (pin 2) is connected to ground or 0V then the offset is 0. This means that Smoothie can measure 0C to 660C, depending on thermocouple. If, like the Adafruit board, the REF pin is connected to 1.25V then the offset is 250. With a 250 offset, Smoothie can measure -250C to 410C. The formula for calculating offset is offset = REF/0.005. The simplest way to see if the offset is set incorrectly is that the temperature reading at room temperature will be wrong.
