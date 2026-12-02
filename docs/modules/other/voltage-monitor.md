---
permalink: /voltage-monitor
title: Voltage Monitor
---

{::nomarkdown}
<span id="voltage-monitor"></span>
{:/nomarkdown}

{::nomarkdown}
<versioned orientation="vertical">
<v1>This feature is not available in Smoothieware V1.</v1>
<v2>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  On Smoothieboard V2 Prime, voltage monitors report the motor and FET supply rails through ADC3.
</sl-alert>
{:/nomarkdown}

The Voltage Monitor feature allows Smoothieware V2 to monitor power supply voltages through dedicated ADC (Analog-to-Digital Converter) channels. This is useful for:

- Monitoring motor supply voltage (Vbb/Vmotor)
- Monitoring FET power supply voltage (Vfet)
- Detecting power supply issues before they cause problems
- Ensuring the stepper drivers have proper voltage before initialization

To check whether the motor and MOSFET supplies are reaching your Prime board, send `get volts` from the [console](/console-commands). The readings come from the voltage dividers on the board.

## How It Works

The STM32H7 processor in Smoothieboard V2 has multiple ADC peripherals. ADC3 is dedicated to voltage monitoring, with several channels available for different voltage rails. The firmware reads these voltage levels and makes them available through console commands.

### Built-in Voltage Monitors

On the Smoothieboard V2 Prime, two voltage monitors are automatically configured by default. Two internal voltage references (`vref`, about 3.3V, and `vbat`, the backup battery voltage, scaled by 4.0) are always available as well. These are the default channels on Prime. See the [board schematic](/smoothieboard-v2-schematic) for the supply wiring.

| Monitor | What it reads | Channel | Scale |
| --- | --- | --- | --- |
| `vmotor` | Motor supply (Vbb) | `ADC3_5` | 11 |
| `vfet` | MOSFET supply | `ADC3_2` | 11 |
| `vref` | Internal reference reading | Internal | 1 |
| `vbat` | Backup supply reading | Internal | 4 |

## Configuration

Leave these settings alone on a standard Prime. If you have a different divider or need to name another channel, set it in `config.ini`. You can add custom voltage monitors by defining them in the `[voltage monitor]` section of your configuration file. Each monitor requires an ADC3 channel and optionally a scale factor.

```ini
[voltage monitor]
# Format: name = ADC3_channel,scale
# scale is optional, defaults to 11.0 (appropriate for typical voltage dividers)

vmotor = ADC3_5,11.0  # monitors motor voltage (Vbb)
vfet = ADC3_2,11.0    # monitors FET voltage
# custom = ADC3_0,5.5   # example custom monitor with different scale
```

### Configuration Options

| Option | Description | Default |
|--------|-------------|---------|
| `name` | Any valid identifier for your monitor | - |
| `ADC3_n` | ADC3 channel number (0-5) | - |
| `scale` | Voltage divider scale factor | 11.0 |

Use an unused channel from `ADC3_0` to `ADC3_5`. Give the monitor a name you can type at the console. If you leave out the scale, Smoothie uses 11.

### Understanding the Scale Factor

The scale factor accounts for the voltage divider on the board. The ADC can only measure voltages up to 3.3V, so higher voltages are divided down. A scale of 11.0 means the actual voltage is 11 times the measured voltage (e.g., a 1:11 voltage divider for measuring 24V supplies). Smoothie multiplies the measured voltage by the scale to get the supply voltage. For example, with a scale of 11, 2.18 V at the input reads as about 24 V at the console. Follow the limits of the ADC and your board's input circuit. Never connect a motor supply directly to an ADC pin.

## Console Commands

### Usage

Send `get volts` for all readings, or `get volts vmotor` for just the motor supply. For example:

```text
> get volts vmotor
vmotor: 24.120000 v
```

Simply send `get volts` at the console to see all configured voltage monitors and their current readings.

The older wiki described a `voltage` console command instead, with this output (not checked against the current firmware, which uses `get volts` as above):

```text
> voltage
vmotor: 24.12V
vfet: 24.08V
vref: 3.30V
vbat: 3.28V
```

## Troubleshooting

### Stepper Drivers Not Initializing

The TMC stepper drivers on V2 boards require proper motor voltage (Vmotor/Vbb) before they can be configured. If you see errors about driver initialization, check:

1. Motor power supply is connected and powered on
2. `get volts vmotor` shows a reasonable Vmotor reading (typically 12-48V depending on your setup)
3. The motor power supply voltage matches your driver and motor requirements

The board can be talking to your computer on logic power while its drivers still have no motor power. See [main power input](/main-power-input) before changing any wiring.

### Voltage Reading Shows 0 or Incorrect Value

If the supply is on but the reading is wrong, verify the ADC channel number matches your hardware, check that the scale factor is appropriate for your voltage divider, and ensure the voltage monitor section is properly formatted (compare with your schematic). If the console says `INF`, check the monitor name and look for a warning about the channel at startup.

### Common Voltage Ranges

Typical motor supply voltages by application (the actual limit is set by your board revision, drivers and motors):

| Application | Typical Vmotor |
|-------------|----------------|
| 3D Printer (NEMA 17) | 12-24V |
| CNC Mill (NEMA 23) | 24-48V |
| Large CNC (NEMA 34) | 36-80V |

Use the supply range specified for your board revision and drivers. Check the [Prime power wiring](/smoothieboard-v2-prime) before choosing a supply. A supply voltage used on another machine may be too high for your board or its loads.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Warning:</strong> Always ensure your power supply voltage matches the specifications of your stepper drivers and motors. Excessive voltage can damage components, while insufficient voltage may cause poor performance or driver errors.
</sl-alert>
{:/nomarkdown}

## Related Documentation

- [Smoothieboard V2 Prime](/smoothieboard-v2-prime)
- [Current Control](/currentcontrol), for setting motor current
- [TMC Driver Configuration](/smoothieboard-v2-differences#2-stepper-motor-drivers)

If you want to learn more about this feature, or are curious how it works, Smoothie is Open-Source and you can simply go look at the code. Read the [voltage monitor setup in firmware](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108/Firmware/src/main.cpp#L406).

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}
