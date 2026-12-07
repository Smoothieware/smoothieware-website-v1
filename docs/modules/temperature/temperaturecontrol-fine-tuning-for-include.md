
{::nomarkdown}
<span id="temperature-control-fine-tuning"></span>
{:/nomarkdown}

## Common Scenarios

### Using a 12V Heater on a 24V System

Use a heater rated for your power supply. On a 24 V system, fit a 24 V heater. Capping {::nomarkdown}<setting v1="temperature_control.{name}.max_pwm" v2="temperature control.max_pwm"></setting>{:/nomarkdown} lowers the average power, but the heater still gets the full supply voltage and draws its corresponding current during each pulse.

### Fixing Temperature Overshoot (10°C or More)

If the temperature goes well past the target on its first climb, try lowering {::nomarkdown}<setting v1="temperature_control.{name}.i_max" v2="temperature control.i_max"></setting>{:/nomarkdown}. It limits how much heat the integral term can call for. The default is the heater's {::nomarkdown}<setting v1="temperature_control.{name}.max_pwm" v2="temperature control.max_pwm"></setting>{:/nomarkdown}.

Use `M301` by itself to list the controllers, then try `M301 S0 X128` if yours is controller 0 and its maximum PWM is at least 128. Watch it heat up again. Once you have a value that works, put it in your config, like this:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
temperature_control.hotend.i_max 128
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[temperature control]
hotend.i_max = 128
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Setting Maximum Safe Temperature

Set {::nomarkdown}<setting v1="temperature_control.{name}.max_temp" v2="temperature control.max_temp"></setting>{:/nomarkdown} to a limit that is safe for the heater assembly. Smoothie caps the requested temperature at this limit. If the measured temperature goes past it while heating, Smoothie halts. The value below is an example, so check the limits for your own hardware:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
temperature_control.hotend.max_temp 230
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[temperature control]
hotend.max_temp = 230
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Related Documentation

If the heater still overshoots, see [PID autotuning](/temperaturecontrol-pid-autotuning). For the rest of the settings, see the [Temperature Control module](/temperaturecontrol).
