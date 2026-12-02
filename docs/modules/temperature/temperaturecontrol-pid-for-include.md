
<!-- learning-diagram:43-pid-control -->
{::nomarkdown}
<figure id="learning-diagram-43-pid-control" style="clear: both; max-width: 960px; margin: 2rem auto; scroll-margin-top: 16vh;">
  <a href="https://assets.smoothieware.org/images/learning-diagrams/43-pid-control.svg">
    <img src="https://assets.smoothieware.org/images/learning-diagrams/43-pid-control.svg" alt="PID corrects temperature error three ways: P uses present error, I uses accumulated error, and D uses its rate of change." loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; border-radius: 0.1rem;"/>
  </a>
  <figcaption style="margin-top: 0.6rem; font-size: 0.92rem; opacity: 0.82; text-align: center;">PID corrects temperature error three ways <a href="#learning-diagram-43-pid-control" aria-label="Permanent link to PID corrects temperature error three ways" style="margin-left: 0.35rem; text-decoration: none;">#</a></figcaption>
</figure>
{:/nomarkdown}
## Temperature Control PID

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/temporary/joystick-generic.jpg">
  <img src="https://assets.smoothieware.org/images/temporary/joystick-generic.jpg" alt="TemperatureControl" style="width: 430px; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

### Why PID is Important

Heat takes time to get from the heater to the sensor. If you run the heater flat out until the sensor reads the target, the temperature can keep climbing after the heater switches off. PID lets Smoothie back off the power as it approaches the target.

Without PID, a simple way to control temperature would be:

- If temperature too cold, turn heater on
- If temperature too hot, turn heater off

But there is a big problem with that method. Temperature does not travel instantly from the heater to the thermistor, so when the thermistor reads a given temperature, the heater is already hotter than what the thermistor reads. This overshooting is something we do not want: it means reaching temperatures that could be undesirable, and it means you will not be able to correctly stabilize the temperature.

PID is crucial for stable temperature control.

### What is PID?

The solution to this is [PID](http://en.wikipedia.org/wiki/PID_controller). It uses some math, allowing us to correct those problems by turning the heater on and off in a smarter sequence.

PID stands for:

- **P** is how much the controller responds to the difference between the target and the temperature now.
- **I** builds up while the temperature stays away from the target. It helps the heater hold a steady temperature.
- **D** responds to how quickly the temperature is changing. It can help slow things down as you approach the target.

### Configuring PID Values

Here is where the three numbers go in your config. Use the values you found for your heater.

The P, I, and D factors are configured in your config file as follows:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```text
temperature_control.hotend.p_factor     100
temperature_control.hotend.i_factor     0.1
temperature_control.hotend.d_factor     100
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[temperature control]
hotend.p_factor = 100
hotend.i_factor = 0.1
hotend.d_factor = 100
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Important:</strong> Do not try to use PID settings from Marlin as they are not compatible. Smoothie uses different PID algorithms and the values will not translate directly.
</sl-alert>
{:/nomarkdown}

### Finding the Right Values

The values depend on the heater, the sensor and what you are heating. Start with the values for your machine if you have them.

The really tricky thing is to find the right values for these 3 factors. The default ones are most probably wrong for your setup. So unless you have been given those values with your hardware, or you are a PID grand-master, you will need some help finding the optimal values.

#### PID Auto-Tuning

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="lightbulb"></sl-icon>
  <strong>Recommended Method:</strong> Use Smoothie's built-in PID auto-tuning feature to automatically calculate optimal PID values for your hardware.
</sl-alert>
{:/nomarkdown}

If you don't have values for your machine, start with [PID autotuning](/temperaturecontrol-pid-autotuning). Smoothie heats and cools the assembly, then gives you three numbers to put in the config. Run the tune at the temperature you normally use.

To auto-tune your PID values:

1. Start the auto-tune process: {::nomarkdown}<mcode>M303</mcode>{:/nomarkdown} E0 S200
   - {::nomarkdown}<raw>E0</raw>{:/nomarkdown} specifies the hotend (use {::nomarkdown}<raw>E1</raw>{:/nomarkdown}, {::nomarkdown}<raw>E2</raw>{:/nomarkdown}, etc. for other extruders)
   - {::nomarkdown}<raw>S200</raw>{:/nomarkdown} is the target temperature (adjust to your typical printing temperature)
2. Wait for completion: the process will take several minutes as it cycles the heater and measures response.
3. Review the results: the auto-tune will output the calculated PID values.
4. Update your config: add the new values to your config file.
5. Test: heat to your target temperature and verify stability.

### Manual PID Tuning

If auto-tuning doesn't work well for your setup, you can tune manually. If the autotune gets you close, you can adjust the values by hand and watch what happens on the temperature graph.

#### Starting Values

Write down the values you have before you change them. Try one small change at a time, then heat the machine up from cold so you can compare it with the last run.

If you have no values at all, begin with conservative ones:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```text
temperature_control.hotend.p_factor     100
temperature_control.hotend.i_factor     0.1
temperature_control.hotend.d_factor     100
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[temperature control]
hotend.p_factor = 100
hotend.i_factor = 0.1
hotend.d_factor = 100
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

#### Tuning Process

1. Adjust P first:
   - Too low: Slow to reach temperature, large oscillations
   - Too high: Fast oscillations, unstable

2. Then adjust I:
   - Too low: Won't eliminate steady-state error
   - Too high: Overshoots, slow to stabilize

3. Finally adjust D:
   - Too low: More overshoot
   - Too high: Very sensitive, noisy

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Tip:</strong> Make small adjustments (10-20% at a time) and test thoroughly after each change. Monitor temperature graphs to see the effect of your changes.
</sl-alert>
{:/nomarkdown}

### Different Heater Types

Tune with the heater and sensor fitted as you will use them. If you change the heater, sensor or the mass it heats, do another run. Different heater configurations may require different tuning approaches.

#### High-Power Heaters

Watch the first climb closely. A powerful heater can put a lot of heat into the assembly before the sensor catches up. High-power heaters (like cartridge heaters) may need:

- Lower P values
- Higher D values
- Faster response times

#### Low-Power Heaters

First check that the heater can reach the target at all. Changing PID values won't help if the output is already at full power and the temperature is still too low. Low-power heaters (like resistive wire) may need:

- Higher P values
- More integral action
- Slower response tuning

#### Heated Beds

Give a bed time to warm through and settle. Start a separate tune for it using the bed's controller and normal bed temperature. Heated beds typically need:

- Much lower P values due to large thermal mass
- More integral action for steady-state
- Lower D values due to slow thermal response

### Troubleshooting PID Issues

#### Temperature Oscillates

**Symptom:** Temperature swings up and down around target

**Solutions:**
- Reduce P factor
- Increase D factor
- Check for good thermal coupling between heater and thermistor

#### Slow to Reach Temperature

**Symptom:** Takes a long time to heat up

**Solutions:**
- Increase P factor
- Check PWM frequency settings
- Verify heater power is adequate

#### Overshoots Temperature

**Symptom:** Temperature goes past target then settles

**Solutions:**
- Reduce P factor
- Increase D factor
- Reduce I factor

#### Won't Stabilize

**Symptom:** Can't maintain steady temperature

**Solutions:**
- Increase I factor slightly
- Check for environmental factors (drafts, etc.)
- Verify thermistor is working correctly

### Advanced Configuration

#### PWM Frequency

The PWM frequency can affect PID performance. On V1, `temperature_control.hotend.pwm_frequency` sets how often the output switches; on V2 the setting is `hotend.pwm_frequency` in the `[temperature control]` section:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```text
temperature_control.hotend.pwm_frequency    1000
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[temperature control]
hotend.pwm_frequency = 1000
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Higher frequencies (1000-4000 Hz) are typically better for solid-state relays and MOSFETs. If the heater is on a solid-state relay, check the relay's switching limits before choosing a frequency. See the [temperature control options](/temperaturecontrol-options).

#### Bang-Bang Mode

For very simple setups, or a slow heater such as some beds, you can disable PID entirely and use on/off control with a temperature band. This is not recommended for most applications. Set it up like this:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```text
temperature_control.hotend.bang_bang    true
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[temperature control]
hotend.bang_bang = true
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Use the [hysteresis setting](/temperaturecontrol-options) to choose when the heater turns on and off around the target.

### Further Reading

If the temperature goes too far past the target, see [fine-tuning temperature control](/temperaturecontrol-fine-tuning). If the readings themselves jump around, check the [thermistor and its configuration](/temperaturecontrol-thermistor-choice).

- [Temperature Control module documentation](/temperaturecontrol)
- [Thermistor configuration](/temperaturecontrol-thermistor-choice)
- {::nomarkdown}<mcode>M303</mcode>{:/nomarkdown} G-code documentation (see [supported G-codes](/supported-g-codes))

### Safety Notes

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Safety Warning:</strong>
  <ul>
    <li>Never leave heaters unattended during PID tuning</li>
    <li>Ensure thermal runaway protection is enabled</li>
    <li>Monitor temperatures closely during tuning</li>
    <li>Have a fire extinguisher nearby</li>
    <li>Stop immediately if anything seems wrong</li>
  </ul>
</sl-alert>
{:/nomarkdown}
