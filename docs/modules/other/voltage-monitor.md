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

To check whether the motor and MOSFET supplies are reaching your Prime board, send `get volts` from the [console](/console-commands). The readings come from the voltage dividers on the board.

## How It Works

### Built-in Voltage Monitors

These are the default channels on Prime. See the [board schematic](/smoothieboard-v2-schematic) for the supply wiring.

| Monitor | What it reads | Channel | Scale |
| --- | --- | --- | --- |
| `vmotor` | Motor supply (Vbb) | `ADC3_5` | 11 |
| `vfet` | MOSFET supply | `ADC3_2` | 11 |
| `vref` | Internal reference reading | Internal | 1 |
| `vbat` | Backup supply reading | Internal | 4 |

## Configuration

Leave these settings alone on a standard Prime. If you have a different divider or need to name another channel, set it in `config.ini`:

```ini
[voltage monitor]
vmotor = ADC3_5,11.0
vfet = ADC3_2,11.0
```

### Configuration Options

Use an unused channel from `ADC3_0` to `ADC3_5`. Give the monitor a name you can type at the console. If you leave out the scale, Smoothie uses 11.

### Understanding the Scale Factor

Smoothie multiplies the measured voltage by the scale to get the supply voltage. For example, with a scale of 11, 2.18 V at the input reads as about 24 V at the console. Follow the limits of the ADC and your board's input circuit. Never connect a motor supply directly to an ADC pin.

## Console Commands

### Usage

Send `get volts` for all readings, or `get volts vmotor` for just the motor supply. For example:

```text
> get volts vmotor
vmotor: 24.120000 v
```

## Troubleshooting

### Stepper Drivers Not Initializing

Check that the motor supply is on and that `get volts vmotor` is close to what you expect. The board can be talking to your computer on logic power while its drivers still have no motor power. See [main power input](/main-power-input) before changing any wiring.

### Voltage Reading Shows 0 or Incorrect Value

If the supply is on but the reading is wrong, check the selected channel and the divider scale against your schematic. If the console says `INF`, check the monitor name and look for a warning about the channel at startup.

### Common Voltage Ranges

Use the supply range specified for your board revision and drivers. Check the [Prime power wiring](/smoothieboard-v2-prime) before choosing a supply. A supply voltage used on another machine may be too high for your board or its loads.

## Related Documentation

See [Current Control](/currentcontrol) for setting motor current, or read the [voltage monitor setup in firmware](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108/Firmware/src/main.cpp#L406).

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}
