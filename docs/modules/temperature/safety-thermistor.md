---
title: "Safety thermistor"
permalink: /safety-thermistor
---

{::nomarkdown}
<span id="safety-thermistor"></span>
{:/nomarkdown}

<!-- learning-diagram:45-safety-thermistor -->
{::nomarkdown}
<figure id="learning-diagram-45-safety-thermistor" style="clear: both; max-width: 960px; margin: 2rem auto; scroll-margin-top: 16vh;">
  <a href="https://assets.smoothieware.org/images/learning-diagrams/45-safety-thermistor.svg">
    <img src="https://assets.smoothieware.org/images/learning-diagrams/45-safety-thermistor.svg" alt="A second thermistor can shut down the PSU: If the safety reading crosses its threshold, Smoothie turns the PSU off." loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; border-radius: 0.1rem;"/>
  </a>
  <figcaption style="margin-top: 0.6rem; font-size: 0.92rem; opacity: 0.82; text-align: center;">A second thermistor can shut down the PSU <a href="#learning-diagram-45-safety-thermistor" aria-label="Permanent link to A second thermistor can shut down the PSU" style="margin-left: 0.35rem; text-decoration: none;">#</a></figcaption>
</figure>
{:/nomarkdown}

The thermistor on your [hot end](/extruder) tells Smoothie when to turn the heater on and off. If it comes loose, it can read cold while the hot end is getting hotter. A failed MOSFET can also leave the heater on after Smoothie tells it to turn off.

A second thermistor, mounted separately, can tell Smoothie to turn off a controllable power supply. This depends on the second sensor, the controller and the supply's off input all working. Use a separate hardware cutoff for faults that can leave the heater on when the controller stops working.

## Implementation

Use [Temperature Control](/temperaturecontrol) to read the second thermistor with no heater output. Use a separate designator for this sensor. [Temperature Switch](/temperatureswitch) watches that designator and turns off the [Switch](/switch) that controls the supply.

## Example Configuration

Use this example to see how the modules fit together. Pick the input, output and temperature threshold for your own hardware.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```markdown
temperatureswitch.psu.enable               true             # Enable temperatureswitch module for PSU
temperatureswitch.psu.switch               psuswitch        # Designate switch module to use
temperatureswitch.psu.designator           F                # Designator for the safety thermistor
temperatureswitch.psu.threshold_temp       45               # Example threshold in Celsius, not a hot-end limit
temperatureswitch.psu.trigger              rising           # Act when the reading crosses the threshold from below
temperatureswitch.psu.inverted             true             # Turn the supply off at that crossing

switch.psuswitch.enable                    true             # Enable switch module for PSU
switch.psuswitch.input_on_command          M80              # Command to turn PSU on
switch.psuswitch.input_off_command         M81              # Command to turn PSU off
switch.psuswitch.output_pin                1.22!            # Pin for the switch control, 3rd small FET, or pin on header
switch.psuswitch.output_type               digital          # Output type, on/off only

# Define a read-only temperaturecontrol for a PSU cutoff
temperature_control.psu.enable             true             # Enable temperaturecontrol module for PSU
temperature_control.psu.thermistor_pin     0.25             # Pin for the safety thermistor to read
temperature_control.psu.heater_pin         nc               # Set to 'nc' for read-only temperature control
temperature_control.psu.thermistor         Semitec          # Thermistor type
temperature_control.psu.designator         F                # Designator for the safety thermistor
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Use the [Temperature Switch](/temperatureswitch) and [Temperature Control](/temperaturecontrol) examples for the configuration keys. Choose the analog input and supply-control output from your board's pinout. For a V2 Prime machine that already uses a 12 V ATX supply, the [ATX connector board](/extensions/atx-connector-board) can provide the supply's on/off connection. Check its power and wiring limits before using it.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Important Notes

A rising trigger needs a reading below the threshold before it can see a crossing. It does not check for a hot start. Cooling back down does not turn the supply back on.

The controller needs its own power if you want it to stay on while the heater supply is off. See [power supply control](/power-supply-control) for the supply wiring. Check the sensor reading and test the off command and temperature-triggered shutdown with the heater disconnected before you rely on the setup.
