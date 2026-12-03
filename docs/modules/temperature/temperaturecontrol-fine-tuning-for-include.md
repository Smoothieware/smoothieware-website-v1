
{::nomarkdown}
<span id="temperature-control-fine-tuning"></span>
{:/nomarkdown}

## Common Scenarios

This page provides tips for fine-tuning temperature control settings in Smoothie.

### Using a 12V Heater on a 24V System

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  If you are using a 12V heater on a 24V system, you need to limit the PWM duty cycle to prevent damage.
</sl-alert>
{:/nomarkdown}

You need to set {::nomarkdown}<setting v1="temperature_control.{name}.max_pwm" v2="temperature control.max_pwm"></setting>{:/nomarkdown} to {::nomarkdown}<raw>64</raw>{:/nomarkdown}:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
temperature_control.hotend.max_pwm 64
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[temperature control]
hotend.max_pwm = 64
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

The best fix is a heater rated for your power supply: on a 24 V system, fit a 24 V heater. Capping {::nomarkdown}<setting v1="temperature_control.{name}.max_pwm" v2="temperature control.max_pwm"></setting>{:/nomarkdown} lowers the average power, but the heater still gets the full supply voltage and draws its corresponding current during each pulse.

### Fixing Temperature Overshoot (10°C or More)

If you are getting 10°C or more of initial temperature overshoot, you can set {::nomarkdown}<setting v1="temperature_control.{name}.i_max" v2="temperature control.i_max"></setting>{:/nomarkdown} to a lower value. If the temperature goes well past the target on its first climb, try lowering {::nomarkdown}<setting v1="temperature_control.{name}.i_max" v2="temperature control.i_max"></setting>{:/nomarkdown}. It limits how much heat the integral term can call for. The default is the heater's {::nomarkdown}<setting v1="temperature_control.{name}.max_pwm" v2="temperature control.max_pwm"></setting>{:/nomarkdown}.

Use `M301` by itself to list the controllers, then try `M301 S0 X128` if yours is controller 0 and its maximum PWM is at least 128 (128 seems to be a good value, but it can be tuned with `M301 S0 Xnnn`, where `nnn` is a number less than or equal to the max PWM). Watch it heat up again. Once you have a value that works, put it in your config, like this:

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

Set {::nomarkdown}<setting v1="temperature_control.{name}.max_temp" v2="temperature control.max_temp"></setting>{:/nomarkdown} to a limit that is safe for the heater assembly. This avoids accidentally setting too high a temperature. Smoothie ignores any requested temperature higher than this and sets the temperature to the limit instead. If the measured temperature goes past it while heating, Smoothie triggers a shutdown. The value below is an example, so check the limits for your own hardware:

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

If the heater still overshoots, see [PID autotuning](/temperaturecontrol-pid-autotuning). For more information on temperature control, see:

- [Temperature Control module](/temperaturecontrol): main temperature control documentation
- [PID autotuning](/temperaturecontrol#pid-autotuning): detailed PID tuning guide
- [Configuration options](/configuration-options): all configuration options
