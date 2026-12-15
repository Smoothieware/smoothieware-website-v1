
{::nomarkdown}
<span id="pt100-temperature-sensors"></span>
{:/nomarkdown}

A [PT100](https://en.wikipedia.org/wiki/Resistance_thermometer) measures temperature by changing its resistance. Compared to NTC thermistors (the most common kind), a PT100 is "PTC", so the change in resistance with temperature goes the other way around. PT100 sensors also have a very different curve than the NTCs handled by the Thermistor class. They cannot be used as-is: you must use an amplifier circuit to raise the voltage change so they become usable by Smoothieboard.

## What is PTC?

PTC means positive temperature coefficient. A PT100's resistance goes up as it gets hotter. The resistance of a typical [hotend thermistor](/temperaturecontrol-thermistor-choice) goes down.

## Choosing between PT100 and PT1000

A PT100 measures 100 Ω at 0 °C. A PT1000 measures 1,000 Ω at 0 °C. Smoothieware V1 supports both. Use the exact capitalization shown for each `sensor` value.

| Probe | V1 `sensor` value | Where to connect it |
| --- | --- | --- |
| PT100 | `pt100_e3d` | Connect the probe to the E3D analog PT100 amplifier. Connect the amplifier output to a spare analog input without a pull-up and select that pin with `e3d_amplifier_pin`. |
| PT1000 | `PT1000` | Connect the probe directly to a thermistor input with a 4.7 kΩ pull-up to 3.3 V. Select that input with `PT1000_pin`. |

For example, if your Smoothieboard V1 hotend input is on pin `0.23`, set these two lines in your existing hotend configuration.

```text
temperature_control.hotend.sensor       PT1000
temperature_control.hotend.PT1000_pin   0.23
```

Smoothieware V2 has neither of these sensor modes. Check that the reported temperature is plausible with the heater off before using either probe to control a heater.

## Supported Amplifiers

Smoothie V1 can read the E3D analog PT100 amplifier. Smoothie V2 supports thermistors and MAX31855 thermocouples for this job. The MAX31865 is a separate SPI interface for PT100 and PT1000 probes. Smoothieware V2's temperature-control module has no MAX31865 driver. Use a [sensor supported by your firmware](/temperaturecontrol) before setting up the heater.

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>CRITICAL POWER REQUIREMENT:</strong> The PT100 E3D amplifier needs to be powered from the AVCC and AGND header pins on the SmoothieBoard, only newer boards have this header.
  <br><br>
  If you do not have AVCC/AGND pins, you can use 3.3V and GND. However, this may introduce noise in the ADC system and may affect all temperature readings from analog sources (i.e. thermistors and PT100).
  <br><br>
  <strong>DO NOT power from 5v or you will kill the port.</strong>
</sl-alert>
{:/nomarkdown}

## Configuration

On V1, set the sensor type to `pt100_e3d` and tell Smoothie which free analog input you connected to the amplifier. You wire a PT100 almost the same way as a thermistor, but you must say it is a PT100 and where the amplifier signal output is connected:

```text
temperature_control.hotend.enable              true
temperature_control.hotend.sensor              pt100_e3d
temperature_control.hotend.e3d_amplifier_pin   1.30        # must be a free ADC pin, not a temperature input
```

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  When using a PT100 sensor type you do not need to set values for the thermistor kind or thermistor_pin. If you do, these values will be ignored.
</sl-alert>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>IMPORTANT:</strong> You <strong>must</strong> use a spare ADC pin to connect the amplifier signal; you <strong>cannot</strong> use a thermistor input due to the pull-up that is already on the board. On most boards that means either <pin>1.30</pin> or <pin>1.31</pin>, depending on what is more convenient.
</sl-alert>
{:/nomarkdown}
