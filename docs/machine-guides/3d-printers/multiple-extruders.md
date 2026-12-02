---
title: "Multiple extruders"
permalink: /multiple-extruders
---

{::nomarkdown}
<span id="multiple-extrusion"></span>
{:/nomarkdown}

For each extra tool, set up another [extruder motor](/extruder) and, if it has its own hotend, another [temperature controller](/temperaturecontrol).

## Hardware Requirements

Count the outputs you already use before adding a tool. Each extruder needs a [stepper driver](/stepper-motors). Each separate hotend needs a [temperature input](/temperaturecontrol-thermistor-choice) and a [heater output](/mosfets-table) rated for its voltage and current. Count the heated bed too.

A V1 build with five axes leaves two extruder motors on a machine that uses three motors for motion. For a third extruder, see the [six-axis build and external driver instructions](/6axis). Check the number of motor outputs on your particular board.

On Smoothieboard V2 Prime, if you have run out of onboard motor outputs, the [Pololu driver breakout](/extensions/pololu-driver-breakout-board#configuration) can add drivers through the G_F connector when its signals are free. Check the board's examples against your firmware build and the current and voltage limits of the drivers you fit. It adds motor outputs. You still need a separate heater output and temperature input for each extra hotend.

## Configuration

Keep the settings that already work for your first tool. Add the second tool, then check the motor direction and which heater and sensor respond before printing.

### Extruder Module Configuration

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Add another `extruder` instance, for example `extruder.hotend2.enable true`. Set its `steps_per_mm`, `step_pin`, `dir_pin` and `en_pin` using the [extruder guide](/extruder). Use the pins for the driver you actually wired. Here is what the second tool looks like on a V1 board with the matching M5 wiring. Set the current and motion values for your own motor.

```text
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

Here is an example of the second heater. Check the sensor and output pins on your board before using it.

```text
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

If two extruder motors feed one hotend, set up the two extruder instances and one temperature controller. Give the controller a different instance name from the extruders so it can be used as a shared heater.

## Wiring

On a V1 board with five drivers and three motion motors, the first extruder normally goes to M4 and the second to M5. Check the [board pinout](/pinout) before wiring it.

For more extruders, external stepper motor drivers are needed. Refer to the [3D printer guide](/3d-printer-guide) for more information.
