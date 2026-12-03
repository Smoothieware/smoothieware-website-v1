---
title: "Multiple extruders"
permalink: /multiple-extruders
---

{::nomarkdown}
<span id="multiple-extrusion"></span>
{:/nomarkdown}

Smoothie can handle up to 3 extruders (6 defined axes is the maximum the memory can handle). To add extruders, simply add `Extruder` (controlling the extruder motor) and `TemperatureControl` (controlling the hotend) modules to the configuration file for each new extruder.

The default build of Smoothie only supports 2 extruders (5 axes). If you need 3 extruders, you need to compile with `make AXIS=6`.

For each extra tool, set up another [extruder motor](/extruder) and, if it has its own hotend, another [temperature controller](/temperaturecontrol).

## Hardware Requirements

For each extruder, you will need:

- One temperature input for the hotend. Smoothieboard has 4 thermistor inputs, allowing for one heated bed and three hotends, or four hotends and no bed. Additional hotends can be added using thermocouple external boards connected to the SPI port.
- One MOSFET output: Smoothieboard has 6 MOSFET outputs that can be used for hotends. External MOSFETs or SSRs can be wired to any free GPIO pin for additional outputs.
- One stepper motor driver: Smoothieboard has 5 drivers, with 3 needed for 3-dimensional movement. Additional drivers can be wired using free GPIO pins.

Assuming a heated bed is used, two extruders can be driven with the on-board Smoothieboard. For three extruders, one external stepper motor driver is needed, and so on.

Count the outputs you already use before adding a tool. Each extruder needs a [stepper driver](/stepper-motors). Each separate hotend needs a [temperature input](/temperaturecontrol-thermistor-choice) and a [heater output](/mosfets-table) rated for its voltage and current. Count the heated bed too.

A V1 build with five axes leaves two extruder motors on a machine that uses three motors for motion. For a third extruder, see the [six-axis build and external driver instructions](/6axis). Check the number of motor outputs on your particular board.

On Smoothieboard V2 Prime, if you have run out of onboard motor outputs, the [Pololu driver breakout](/extensions/pololu-driver-breakout-board#configuration) can add drivers through the G_F connector when its signals are free. Check the board's examples against your firmware build and the current and voltage limits of the drivers you fit. It adds motor outputs. You still need a separate heater output and temperature input for each extra hotend.

## Configuration

The default configuration is for a single extruder. To set up a second one, use the "module generation" syntax as seen in the `TemperatureControl` and `Switch` modules. Keep the settings that already work for your first tool. Add the second tool, then check the motor direction and which heater and sensor respond before printing.

### Extruder Module Configuration

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Add another `extruder` instance, for example `extruder.hotend2.enable true`. Set its `steps_per_mm`, `step_pin`, `dir_pin` and `en_pin` using the [extruder guide](/extruder). Use the pins for the driver you actually wired. Here is an example configuration for two extruders on a V1 board, the second one using the matching M5 wiring. Set the current and motion values for your own motor. Replace your current extruder configuration with this in the config file.

```text
# Extruder module configuration
extruder.hotend.enable                          true
extruder.hotend.steps_per_mm                    140
extruder.hotend.default_feed_rate               600
extruder.hotend.acceleration                    500
extruder.hotend.max_speed                       50
extruder.hotend.step_pin                        2.3
extruder.hotend.dir_pin                         0.22
extruder.hotend.en_pin                          0.21
delta_current                                   1.5

# Second extruder module configuration
extruder.hotend2.enable                         true
extruder.hotend2.steps_per_mm                   140
extruder.hotend2.default_feed_rate              600
extruder.hotend2.acceleration                   500
extruder.hotend2.max_speed                      50
extruder.hotend2.step_pin                       2.8
extruder.hotend2.dir_pin                        2.13
extruder.hotend2.en_pin                         4.29
epsilon_current                                 1.5
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

In `[extruder]`, set `hotend2.enable = true` and `hotend2.tool_id = 1` for the tool selected by `T1`. Set up its driver in `[actuator]`. Measure the nozzle offsets for that tool before setting `hotend2.x_offset`, `hotend2.y_offset` and `hotend2.z_offset`.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Temperature Control Configuration

If the new tool has its own hotend, add another [Temperature Control instance](/temperaturecontrol). Give it its own sensor and heater pins and set the thermistor model for that heater. Use `M104` to set the hotend temperature and `M109` when you need to wait for it.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Here is an example configuration for two hotends. Check the sensor and output pins on your board before using it.

```text
# Temperature control configuration
temperature_control.hotend.enable            true
temperature_control.hotend.thermistor_pin    0.23
temperature_control.hotend.heater_pin        2.7
temperature_control.hotend.thermistor        EPCOS100K
temperature_control.hotend.set_m_code        104
temperature_control.hotend.set_and_wait_m_code 109
temperature_control.hotend.designator        T0

# Second hotend configuration
temperature_control.hotend2.enable            true
temperature_control.hotend2.thermistor_pin    0.25
temperature_control.hotend2.heater_pin        1.23
temperature_control.hotend2.thermistor        EPCOS100K
temperature_control.hotend2.set_m_code        104
temperature_control.hotend2.set_and_wait_m_code 109
temperature_control.hotend2.designator        T1
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Match the temperature controller's `tool_id` to the extruder's. In `[temperature control]`, set `hotend2.enable = true` and `hotend2.tool_id = 1` for the controller that follows `T1`.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Do not copy/paste the examples without understanding and adapting them to your specific setup.

**Tip:** for two extruders going into one hotend, set up two extruder modules and one temperature control module. If two extruder motors feed one hotend, set up the two extruder instances and one temperature controller. Give the controller a different instance name from the extruders so it can be used as a shared heater.

## Wiring

On a V1 board with five drivers and three motion motors, the first extruder normally goes to M4 and the second to M5. Check the [board pinout](/pinout) before wiring it.

For more extruders, external stepper motor drivers are needed. Refer to the [3D printer guide](/3d-printer-guide) for more information.
