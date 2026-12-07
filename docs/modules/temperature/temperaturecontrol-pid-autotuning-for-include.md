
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

Smoothie can automatically tune (find) your P, I, and D factors using a process described [here](http://brettbeauregard.com/blog/2012/01/arduino-pid-autotune-library/). It heats and cools the assembly several times and measures how it responds. Run this from a [serial terminal](/connecting-smoothie), with the heater and its sensor installed as you will use them. Stay with the machine while it runs.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Send `M301` by itself to list the controllers and find the one you want to tune. If your hotend is controller 0 and you normally print at 190 °C, send:

```text
M303 E0 S190
```

`E0` selects controller 0 (the number of the heater or bed temperature control module, determined by the order they appear in the config file: 0 for the hotend and 1 for the bed here) and `S190` is the target temperature. Use the temperature you will be using your heater at in real life. To stop the tune, send `M304`. Use a serial terminal or Telnet for this command. On V1 the web interface can run out of memory while it collects the output.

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

When you run the command, tuning begins. The exact lines depend on the version, but the V1 output looks like this:

```
Target: 190.0
Start PID tune, command is M303 E0 S190
T: Starting PID Autotune, M304 aborts
ok
T:  21.3/190.0 @80 1 0/8
T:  22.0/190.0 @80 1 0/8
T:  22.3/190.0 @80 1 0/8
T:  22.1/190.0 @80 1 0/8
Etc...
```

It continues for 3 to 8 cycles, heating up, cooling down. Then:

```
Cycle 4: max: 246.189, min: 227.627, avg separation: 0.418274
	Ku: 34.9838, Pu: 39.85
	Trying:
	Kp:  21.0
	Ki: 1.053
	Kd:   105
PID Autotune Complete! The settings above have been loaded into memory, but not written to your config file.
```

Use a temperature you actually run at, within the limits of your heater assembly. When the tune finishes, Smoothie prints `Kp`, `Ki` and `Kd` and starts using them. Put those numbers in `p_factor`, `i_factor` and `d_factor` in your configuration, respectively. Alternatively, {::nomarkdown}<mcode>M301</mcode>{:/nomarkdown} can be used to set the PID values and they can be saved with `M500`. `M500` saves the settings to the [configuration override file](/configuring-smoothie#config-overrides) automatically.

Heat it up again and watch how it settles. If it still goes too far past the target, see [fine-tuning temperature control](/temperaturecontrol-fine-tuning).

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Do not send <mcode>M303</mcode> over the web interface, use Telnet, Pronterface, or any other serial terminal.<br><br>If sent over the web, the answers will accumulate in Smoothie's RAM and may crash it.
</sl-alert>
{:/nomarkdown}
