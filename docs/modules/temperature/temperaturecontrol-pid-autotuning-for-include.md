
<!-- learning-diagram:44-pid-autotune -->
{::nomarkdown}
<figure id="learning-diagram-44-pid-autotune" style="clear: both; max-width: 960px; margin: 2rem auto; scroll-margin-top: 16vh;">
  <a href="https://assets.smoothieware.org/images/learning-diagrams/44-pid-autotune.svg">
    <img src="https://assets.smoothieware.org/images/learning-diagrams/44-pid-autotune.svg" alt="PID autotune heats and cools for several cycles: Smoothie measures the response and calculates P, I, and D factors." loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; border-radius: 0.1rem;"/>
  </a>
  <figcaption style="margin-top: 0.6rem; font-size: 0.92rem; opacity: 0.82; text-align: center;">PID autotune heats and cools for several cycles <a href="#learning-diagram-44-pid-autotune" aria-label="Permanent link to PID autotune heats and cools for several cycles" style="margin-left: 0.35rem; text-decoration: none;">#</a></figcaption>
</figure>
{:/nomarkdown}
## PID Autotuning

You can have Smoothie find the P, I and D values for your heater. It heats and cools the assembly several times and measures how it responds. Run this from a [serial terminal](/connecting-smoothie), with the heater and its sensor installed as you will use them. Stay with the machine while it runs.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Send `M301` by itself to list the controllers and find the one you want to tune. If your hotend is controller 0 and you normally print at 190 °C, send:

```text
M303 E0 S190
```

`E0` selects controller 0 and `S190` is the target temperature. To stop the tune, send `M304`. Use a serial terminal or Telnet for this command. On V1 the web interface can run out of memory while it collects the output.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Send `M303` by itself to see the tool IDs, then select the heater with `P`. For tool 0 at 190 °C, send:

```text
M303 P0 S190
```

Wait for the tune before sending more commands. To stop it, send Control-X from the terminal.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Use a temperature you actually run at, within the limits of your heater assembly. When the tune finishes, Smoothie prints `Kp`, `Ki` and `Kd` and starts using them. Put those numbers in `p_factor`, `i_factor` and `d_factor` in your configuration, respectively. You can also use `M500` to save the settings to the [configuration override file](/configuring-smoothie#config-overrides).

Heat it up again and watch how it settles. If it still goes too far past the target, see [fine-tuning temperature control](/temperaturecontrol-fine-tuning).
