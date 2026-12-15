---
layout: default
title: "Analog spindle control breakout (Bouni)"
description: "Isolated PWM to 0–10 V spindle speed board with a run contact: pinout, wiring and configuration."
permalink: /extensions/analog-spindle-control-breakout
redirect_from:
  - /extensions/bouni-analog-spindle-control
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Spindle</p>
    <span id="analog-spindle-control-breakout"></span>
    <p class="xb-lead">Use this board if your spindle drive takes a 0–10 V speed command. It converts a Smoothieboard PWM duty cycle to an isolated analog command and switches the drive’s low-voltage RUN input separately.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#how-it-works">How it works</a>
      <a class="xb-btn" href="#downloads">Downloads</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/analog-spindle-control-breakout/analog-spindle-control-breakout-diagram.webp" alt="Top view of the ANALOG SPINDLE CONTROL BREAKOUT (bouni) board">
    <figcaption>Component side with the 5.08 mm screw terminal fitted and the alternate header pads left bare.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>0–10 V</b><span>speed command</span></div>
  <div class="xb-stat"><b>10 bit</b><span>conversion</span></div>
  <div class="xb-stat"><b>30 Hz–25 kHz</b><span>PWM input</span></div>
  <div class="xb-stat"><b>isolated</b><span>PWM and run</span></div>
  <div class="xb-stat"><b>50 × 50 mm</b><span>board size with four M3 mounting holes</span></div>
  <div class="xb-stat"><b>5</b><span>drive terminals</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>A PWM input stuck high commands full speed,</b> and RUN does not force the speed command to zero. Keep an independent way of stopping the spindle, and keep mains and motor wiring away from this board. For drives that take serial commands, see <a href="/extensions/rs485-spindle-control-breakout">RS485/SPINDLE CONTROL BREAKOUT (bouni)</a>.
</sl-alert>

## Electrical targets {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  
  <tbody>
    <tr><td>Function</td><td>Isolated PWM to analog speed command, plus run contact</td></tr>
    <tr><td>Drive terminals</td><td>J3 5.08 mm screw terminal or J4 2.54 mm header: 10V, AOUT, GND, RUN, DCM</td></tr>
    <tr><td>Host connector</td><td>J1 (Gadgeteer), chain on J2</td></tr>
    <tr><td>Isolator</td><td><a href="/images/extensions/analog-spindle-control-breakout/datasheets/iso7710.pdf">ISO7710F</a> for PWM</td></tr>
    <tr><td>Converter</td><td><a href="/images/extensions/analog-spindle-control-breakout/datasheets/ltc2644.pdf">LTC2644</a>, 2.5 V full scale</td></tr>
    <tr><td>Amplifier</td><td><a href="/images/extensions/analog-spindle-control-breakout/datasheets/ts912.pdf">TS912</a>, nominal gain 4</td></tr>
    <tr><td>Run path</td><td><a href="/images/extensions/analog-spindle-control-breakout/datasheets/ild217t.pdf">ILD217T</a> optocoupler between RUN and DCM</td></tr>
    <tr><td>Field supply</td><td>The drive&rsquo;s 10 V; <a href="/images/extensions/analog-spindle-control-breakout/datasheets/tps709.pdf">TPS70930</a> makes 3 V</td></tr>
    <tr><td>Size</td><td>50 × 50 mm</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Board tour {#tour}

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated component-side drawing">
    <div class="xb-tour-stage">
      <img src="/images/extensions/analog-spindle-control-breakout/analog-spindle-control-breakout-diagram.webp" alt="Component-side drawing of the analog spindle control breakout">
      <a class="xb-mk xb-pb xb-pl" href="#tour-1" style="left:32.3%;top:9.6%" aria-label="1: Host input J1">1<span class="xb-pop"><b>Host input J1</b> — Keyed Gadgeteer input. Pin 6 is RUN and pin 7 is PWM.</span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:68.3%;top:9.6%" aria-label="2: Chain output J2">2<span class="xb-pop"><b>Chain output J2</b> — The seven solder links govern signal forwarding.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-3" style="left:86.0%;top:22.7%" aria-label="3: Host status lights">3<span class="xb-pop"><b>Host status lights</b> — Blue PWM activity and red 5 V power. Each has a rear disconnect link.</span></a>
      <a class="xb-mk" href="#tour-4" style="left:40.4%;top:42.3%" aria-label="4: RUN optocoupler U1">4<span class="xb-pop"><b>RUN optocoupler U1</b> — Switches the isolated digital contact between RUN and DCM.</span></a>
      <a class="xb-mk" href="#tour-5" style="left:74.0%;top:42.3%" aria-label="5: PWM isolator U3">5<span class="xb-pop"><b>PWM isolator U3</b> — Transfers the speed command across the host and field barrier.</span></a>
      <a class="xb-mk xb-pr" href="#tour-6" style="left:90.4%;top:50.0%" aria-label="6: Field reference light">6<span class="xb-pop"><b>Field reference light</b> — Red 10 V indicator. Open rear link JP13 to disconnect it.</span></a>
      <a class="xb-mk xb-pl" href="#tour-7" style="left:21.2%;top:69.2%" aria-label="7: Voltage amplifier U2">7<span class="xb-pop"><b>Voltage amplifier U2</b> — Scales the converter output by four nominally.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:70.2%;top:66.3%" aria-label="8: Duty-cycle converter U4">8<span class="xb-pop"><b>Duty-cycle converter U4</b> — Converts PWM duty to an analog voltage.</span></a>
      <a class="xb-mk" href="#tour-9" style="left:50.0%;top:72.1%" aria-label="9: Alternate header J4">9<span class="xb-pop"><b>Alternate header J4</b> — Five bare pads with the same pin order as J3.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:50.0%;top:86.5%" aria-label="10: Drive terminal J3">10<span class="xb-pop"><b>Drive terminal J3</b> — 5.08 mm screw terminal for the analog and digital drive connections.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Host input J1</b> — Keyed Gadgeteer input. Pin 6 is RUN and pin 7 is PWM.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain output J2</b> — The seven solder links govern signal forwarding.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Host status lights</b> — Blue PWM activity and red 5 V power. Each has a rear disconnect link.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>RUN optocoupler U1</b> — Switches the isolated digital contact between RUN and DCM.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>PWM isolator U3</b> — Transfers the speed command across the host and field barrier.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Field reference light</b> — Red 10 V indicator. Open rear link JP13 to disconnect it.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Voltage amplifier U2</b> — Scales the converter output by four nominally.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Duty-cycle converter U4</b> — Converts PWM duty to an analog voltage.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Alternate header J4</b> — Five bare pads with the same pin order as J3.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Drive terminal J3</b> — 5.08 mm screw terminal for the analog and digital drive connections.</div></li>
  </ol>
  <figcaption>Select a marker to jump to its description. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

<span id="connect-and-try-it"></span>

### Host connector J1

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>J1 contact</th><th>Connected to</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><code>+3V3</code></td></tr>
    <tr><td>2</td><td><code>+5V</code></td></tr>
    <tr><td>3</td><td><code>GAD_P3</code></td></tr>
    <tr><td>4</td><td><code>GAD_P4</code></td></tr>
    <tr><td>5</td><td><code>GAD_P5</code></td></tr>
    <tr><td>6</td><td><code>RUN_EN</code></td></tr>
    <tr><td>7</td><td><code>PWM_IN</code></td></tr>
    <tr><td>8</td><td><code>GAD_P8</code></td></tr>
    <tr><td>9</td><td><code>GAD_P9</code></td></tr>
    <tr><td>10</td><td><code>GND</code></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Drive connectors J3 and J4

Use the fitted 5.08 mm screw terminal J3, or fit the 2.54 mm header J4 behind it in the alternate assembly. Both use the same order. Check the printed 10V and DCM labels before wiring. Keep the 10 V analog return and the RUN contact return separate.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>J3 or J4 pin</th><th>Label</th><th>Connects to</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><code>10V</code></td><td>Low-voltage 10 V reference supply from the drive</td></tr>
    <tr><td>2</td><td><code>AOUT</code></td><td>Analog speed input on the drive</td></tr>
    <tr><td>3</td><td><code>GND</code></td><td>Analog reference return on the drive</td></tr>
    <tr><td>4</td><td><code>RUN</code></td><td>Forward or RUN input designated by the drive manual. This is the optocoupler’s collector.</td></tr>
    <tr><td>5</td><td><code>DCM</code></td><td>Digital common for the same drive input. This is the optocoupler’s emitter.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Chain connector J2

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>J2 contact</th><th>Connected to</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><code>+3V3</code></td></tr>
    <tr><td>2</td><td><code>+5V</code></td></tr>
    <tr><td>3</td><td><code>CHAIN_P3</code></td></tr>
    <tr><td>4</td><td><code>CHAIN_P4</code></td></tr>
    <tr><td>5</td><td><code>CHAIN_P5</code></td></tr>
    <tr><td>6</td><td><code>CHAIN_P6</code></td></tr>
    <tr><td>7</td><td><code>CHAIN_P7</code></td></tr>
    <tr><td>8</td><td><code>CHAIN_P8</code></td></tr>
    <tr><td>9</td><td><code>CHAIN_P9</code></td></tr>
    <tr><td>10</td><td><code>GND</code></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Status indicators

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
<thead><tr><th>Light</th><th>Shows</th><th>Rear link</th></tr></thead>
<tbody>
<tr><td>Blue PWM</td><td>Host PWM is high. Brightness can vary with duty cycle.</td><td>JP11</td></tr>
<tr><td>Red 5V</td><td>The host accessory 5 V rail is present.</td><td>JP12</td></tr>
<tr><td>Red 10V</td><td>The field reference voltage is present.</td><td>JP13</td></tr>
</tbody>
</table></div>
{:/nomarkdown}

A light can be disconnected by opening its own rear solder link with the board unpowered. The 5V light stays dark during the three-wire bench test because that test uses the host 3.3 V rail. The PWM light also needs host 5 V to illuminate.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>Analog board</b><span>Built from the design files</span></div>
  <div class="xb-card"><b>Drive or voltmeter</b><span>A meter for the first test</span></div>
  <div class="xb-card"><b>10 V field supply</b><span>From the drive, or a current-limited bench supply</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

Try this on the bench before connecting the drive. You need a voltmeter and a current-limited 10 V supply. Leave the drive, motor and mains disconnected.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Bench test: three wires from the controller, a 10 V supply and a voltmeter">
  <div style="min-width: 42rem">
    <img src="/images/extensions/analog-spindle-control-breakout/prime-analog-bench-wiring.png" alt="Smoothieboard V2 Prime J34 pins 1, 7 and 10 feed the board. A separate 10 V bench supply feeds J3 pins 1 and 3. The voltmeter measures across J3 pins 2 and 3.">
  </div>
  </div>
  <figcaption>Bench test: three wires from the controller, a 10 V supply and a voltmeter. Keep the drive, motor and mains disconnected. Verify the ribbon or breakout orientation before applying power.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Wire the host side</h3>
    <p>With power off, connect Prime J34 contact 1 (3.3 V) to J1 contact 1, J34 contact 7 (PI6) to J1 contact 7 and J34 contact 10 to J1 contact 10. Leave the other J1 contacts open.</p>
  </li>
  <li class="xb-step">
    <h3>Wire the field side</h3>
    <p>Connect a current-limited 10 V supply to J3 contact 1 (positive) and contact 3 (return), and a DC voltmeter to contact 2 (positive) and contact 3. Never join the field return to the controller ground.</p>
  </li>
  <li class="xb-step">
    <h3>Configure</h3>
    <p>Add the entries from <a href="#configuration">Configuration</a>, restart, then power the field side.</p>
  </li>
  <li class="xb-step">
    <h3>Measure</h3>
    <p>Send <code>M43.21</code>, then <code>M42.21 S25</code>, then <code>M42.21 S50</code>, and finish with <code>M43.21</code>. Remove field power before disconnecting.</p>
    <p class="xb-expect">Near 0 V, then about 2.5 V, then about 5 V.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

These examples use Smoothieware V2 Prime connector G_C (J34). The [Smoothieware V1 spindle module](/spindle-module) uses different settings.

| You want | Module | Example |
| --- | --- | --- |
| Measure the analog speed request on the bench | Hardware PWM and Switch | [Set PWM duty](#prime-bench-pwm) |
| Check whether the isolated RUN output switches | Digital Switch | [Test RUN independently](#prime-bench-run) |

### Set PWM duty {#prime-bench-pwm}

<span id="smoothieware-use"></span>

Add this [Switch module](/switch) example to your config to drive hardware PWM for the bench test. Start with `S25` for 25% duty cycle. The example uses percent and does not set a spindle speed in RPM. The syntax was checked against firmware commit `2a21c0108b1d095ecd8b2b9358e94055f053c003`.

```ini
[pwm2]
frequency = 1000

[switch]
spindle_request.enable = true
spindle_request.output_type = hwpwm
spindle_request.output_pin = PWM2_2
spindle_request.input_on_command = M42
spindle_request.input_off_command = M43
spindle_request.subcode = 21
spindle_request.startup_value = 0
spindle_request.halt_set_to = 0
spindle_request.ignore_on_halt = false
```

### Test RUN independently {#prime-bench-run}

Keep the drive and motor disconnected. With power off, add the wire from Prime J34 pin 6 (PI5) to board J1 pin 6. Keep the existing host ground connection. Use a separate 3 V battery or isolated supply and a 10 kΩ pull-up to observe the contact. Connect supply negative to DCM (J3 pin 5), and connect supply positive through the resistor to RUN (J3 pin 4). Measure RUN relative to DCM. This test circuit stays separate from the analog field supply.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Isolated RUN bench wiring">
    <div style="min-width: 42rem">
      <img src="/images/extensions/analog-spindle-control-breakout/prime-isolated-run-wiring.png" alt="Prime J34 sends RUN and host ground to J1. On the separate field-side test circuit, a 3 V battery pulls RUN high through 10 kΩ, and the meter measures RUN relative to DCM.">
    </div>
  </div>
  <figcaption>With RUN off, the resistor pulls the voltmeter reading up to the test supply voltage. Keep the drive disconnected.</figcaption>
</figure>
{:/nomarkdown}

```ini
[switch]
spindle_run_check.enable = true
spindle_run_check.output_type = digital
spindle_run_check.output_pin = PI5
spindle_run_check.input_on_command = M42
spindle_run_check.input_off_command = M43
spindle_run_check.subcode = 22
spindle_run_check.startup_state = false
spindle_run_check.halt_set_to = false
spindle_run_check.ignore_on_halt = false
```

Start with `M43.22`. The meter should read approximately the test supply voltage. Send `M42.22` and look for the voltage to fall near DCM. Finish with `M43.22` and confirm the voltage rises again. This verifies switching against a test load of about 0.3 mA. The installed drive input must be checked separately. [ILD217T pinout and ratings](/images/extensions/analog-spindle-control-breakout/datasheets/ild217t.pdf)

To use this with a drive, check how the drive starts, how it maps the analog voltage to speed, and what stops the spindle if the controller or drive faults.

Good to know:

- Merge these entries into your existing configuration; do not duplicate sections. Reserve PI6 and the timer it shares (TIM8).
- With a 1 kHz signal, 25 % duty gives about 2.5 V and 50 % about 5 V. These are nominal values, not a stated accuracy, and a 10 V full-scale output is not guaranteed.
- A PWM signal stuck high can request full speed. Use a separate stop circuit as described in [Emergency Stop](/emergencystop).
- Never feed the 10 V field terminal from a controller pin, and do not join controller and field grounds through a meter or USB lead.

## How it works {#how-it-works}

The [ISO7710F](/images/extensions/analog-spindle-control-breakout/datasheets/iso7710.pdf) carries PWM across the isolation barrier. The [LTC2644](/images/extensions/analog-spindle-control-breakout/datasheets/ltc2644.pdf) measures its duty cycle and outputs a voltage, which the [TS912](/images/extensions/analog-spindle-control-breakout/datasheets/ts912.pdf) multiplies by 4: 25 % duty gives about 2.5 V and 50 % about 5 V (nominal values). A separate optocoupler sinks the RUN input to DCM when enabled. The field side is powered by the drive&rsquo;s 10 V terminal; field and host returns stay separate.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Speed command path: duty cycle becomes a voltage on the field side">
  <svg viewBox="0 0 1000 130" role="img" aria-labelledby="xb-bsma-path"><title id="xb-bsma-path">PWM on J1 contact 7 passes the isolator, the duty cycle converter and an amplifier to J3 contact 2.</title><rect x="20" y="20" width="168" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="104" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">PWM input</text><text x="104" y="82" text-anchor="middle" font-size="12" fill="#b3b3b3">J1 contact 7</text><rect x="218" y="20" width="168" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="302" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Isolator U3</text><text x="302" y="82" text-anchor="middle" font-size="12" fill="#b3b3b3"><a href="/images/extensions/analog-spindle-control-breakout/datasheets/iso7710.pdf">ISO7710F</a></text><path d="M190 65H210" stroke="#5fb3ff" stroke-width="3"/><path d="M208 58L217 65L208 72Z" fill="#5fb3ff"/><rect x="416" y="20" width="168" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="500" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Converter U4</text><text x="500" y="82" text-anchor="middle" font-size="12" fill="#b3b3b3"><a href="/images/extensions/analog-spindle-control-breakout/datasheets/ltc2644.pdf">LTC2644</a></text><path d="M388 65H408" stroke="#5fb3ff" stroke-width="3"/><path d="M406 58L415 65L406 72Z" fill="#5fb3ff"/><rect x="614" y="20" width="168" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="698" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Amplifier U2</text><text x="698" y="82" text-anchor="middle" font-size="12" fill="#b3b3b3">gain of 4</text><path d="M586 65H606" stroke="#5fb3ff" stroke-width="3"/><path d="M604 58L613 65L604 72Z" fill="#5fb3ff"/><rect x="812" y="20" width="168" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="896" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">AOUT</text><text x="896" y="82" text-anchor="middle" font-size="12" fill="#b3b3b3">J3 contact 2</text><path d="M784 65H804" stroke="#5fb3ff" stroke-width="3"/><path d="M802 58L811 65L802 72Z" fill="#5fb3ff"/></svg>
  </div>
  <figcaption>Speed command path: duty cycle becomes a voltage on the field side.</figcaption>
</figure>
{:/nomarkdown}

## Connecting a drive {#drive}

Use this example only for a drive whose manual specifies an isolated low-voltage 10 V reference, 0–10 V speed input and a low-voltage switch-to-common RUN input compatible with an optocoupler. Confirm the digital input voltage, required current and polarity against the schematic and the drive manual. A drive with a mains-referenced control terminal is outside the board’s intended use.

With the drive isolated from power and discharged per its manual, plan the three analog conductors using pins 1–3 above. Route RUN and DCM as the independent digital pair on pins 4–5. Verify the drive’s stop behavior with the independent stop circuit before enabling motion. Keep the drive and motor disabled during the bench procedure.

## Chaining {#chaining}

J2 passes the Gadgeteer socket on to a further board. The PWM and run contacts are used by this board. A solder link on each contact sets whether it is passed through: check the link labels against <a href="#pinout">Pinout</a> before stacking boards.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-analog-spindle-control-breakout" board="Analog board" in_label="IN" chain_label="CHAIN" lane1="pin 5" lane2="pin 6, run enable" lane3="pin 7, PWM" s1="closed" s2="open" s3="open" caption="Contacts 6 and 7 stop at this board." %}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contacts</th><th>Link as designed</th><th>On CHAIN</th></tr></thead>
  <tbody>
    <tr><td>1, 2, 10</td><td>none, wired through</td><td>3.3 V, 5 V, ground</td></tr>
    <tr><td>3, 4, 5, 8, 9</td><td>closed</td><td>passed on</td></tr>
    <tr><td>6 (run enable), 7 (PWM)</td><td>open</td><td>stop here</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Check</th></tr></thead>
  <tbody>
    <tr><td>No output voltage</td><td>Check 10 V between J3 contacts 1 and 3, and that PWM arrives on J1 contact 7.</td></tr>
    <tr><td>Output at full scale</td><td>The PWM input is high or held high. Send a low duty.</td></tr>
    <tr><td>Drive does not run</td><td>Check the RUN and DCM wiring and the host run signal on J1 pin 6. Check that the input is configured for external run command.</td></tr>
      <tr><td>Analog voltage works but the blue LED is dark</td><td>Check host 5 V and JP11. The LED also stays dark when PWM is held low.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting).

## Downloads {#downloads}

- [Seven-sheet schematic PDF](/images/extensions/analog-spindle-control-breakout/schematic.pdf)
- [KiCad project](/images/extensions/analog-spindle-control-breakout/kicad-project.zip) and [bill of materials](/images/extensions/analog-spindle-control-breakout/bom.csv)
- [Screw terminal assembly from above](/images/extensions/analog-spindle-control-breakout/populated-top.png) and [rear view](/images/extensions/analog-spindle-control-breakout/populated-bottom.png)
- [Alternate pin-header assembly from above](/images/extensions/analog-spindle-control-breakout/pin-header-top.png) and [perspective view](/images/extensions/analog-spindle-control-breakout/pin-header-isometric.png)
- [Bare front view](/images/extensions/analog-spindle-control-breakout/bare-top.png) and [bare rear](/images/extensions/analog-spindle-control-breakout/bare-bottom.png)

## Mounting {#mounting}

Use four M3 standoffs on a 40 × 40 mm grid. Leave room to unplug the two ribbon cables and reach the drive terminal screws. Keep brackets and other conductive hardware away from the isolation gap.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-analog-spindle-mount-mount-t">
  <title id="xb-analog-spindle-mount-mount-t">Mounting drawing of the analog spindle control breakout, component side: outline 50 by 50 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="310.0" y="78.0" width="340.0" height="340.0" rx="0.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M310.0 56H650.0"/><path d="M310.0 50V62"/><path d="M650.0 50V62"/><path d="M676.0 78.0V418.0"/><path d="M670.0 78.0h12"/><path d="M670.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">50</text>
  <text x="688.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">50</text>
  <circle cx="310.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="298.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M252.0 104.0h30" fill="none"/><path d="M286.0 104.0l-8 -4v8z"/><path d="M252.0 104.0v30" fill="none"/><path d="M252.0 138.0l-4 -8h8z"/></g>
  <text x="290.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="248.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="344.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M329.1 112.0h29.8M344.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="333.1" y="142.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="616.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M601.1 112.0h29.8M616.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="626.9" y="142.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  45.00, 5.00</text>
  <circle cx="344.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M329.1 384.0h29.8M344.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="333.1" y="363.1" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 45.00</text>
  <circle cx="616.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M601.1 384.0h29.8M616.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="626.9" y="363.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  45.00, 45.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 50 × 50&nbsp;mm, square corners, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>45.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>45.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>45.00</td><td>45.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

These values come from the design files and the circuit. A blank cell means the design gives no value for it.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>PWM frequency</td><td>J1 contact 7</td><td>30 Hz</td><td>—</td><td>25 kHz</td><td><a href="/images/extensions/analog-spindle-control-breakout/datasheets/ltc2644.pdf">LTC2644</a> datasheet</td></tr>
    <tr><td>Field supply</td><td>J3 contacts 1 and 3</td><td>—</td><td>10 V</td><td>—</td><td>Design value</td></tr>
    <tr><td>Speed command</td><td>J3 contact 2</td><td>0 V</td><td>—</td><td>10 V</td><td>Nominal gain 4; swing near the rail not specified</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Design source {#sources}

The downloadable KiCad sources and circuit drawings describe the board shown above. See the [spindle control breakout family](/extensions/spindle-control-breakouts) to compare drive interfaces, or browse all [extension boards](/extension-boards).

## Component datasheets {#datasheets}

{::nomarkdown}
<div class="xb-cards">
<figure class="xb-card"><a href="/images/extensions/analog-spindle-control-breakout/datasheets/iso7710.pdf"><img width="145" loading="lazy" src="/images/extensions/analog-spindle-control-breakout/datasheets/iso7710-first-page.png" alt="First page of the ISO7710F datasheet"><b>ISO7710F datasheet</b></a><figcaption>High-speed single-channel digital isolator. Texas Instruments, 39 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/analog-spindle-control-breakout/datasheets/ltc2644.pdf"><img width="145" loading="lazy" src="/images/extensions/analog-spindle-control-breakout/datasheets/ltc2644-first-page.png" alt="First page of the LTC2644 datasheet"><b>LTC2644 datasheet</b></a><figcaption>Dual PWM-to-voltage converter. Analog Devices, 20 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/analog-spindle-control-breakout/datasheets/ts912.pdf"><img width="145" loading="lazy" src="/images/extensions/analog-spindle-control-breakout/datasheets/ts912-first-page.png" alt="First page of the TS912 datasheet"><b>TS912 datasheet</b></a><figcaption>Rail-to-rail CMOS dual operational amplifier. STMicroelectronics, 21 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/analog-spindle-control-breakout/datasheets/ild217t.pdf"><img width="145" loading="lazy" src="/images/extensions/analog-spindle-control-breakout/datasheets/ild217t-first-page.png" alt="First page of the ILD217T datasheet"><b>ILD217T datasheet</b></a><figcaption>Dual phototransistor optocoupler. Vishay, 7 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/analog-spindle-control-breakout/datasheets/tps709.pdf"><img width="145" loading="lazy" src="/images/extensions/analog-spindle-control-breakout/datasheets/tps709-first-page.png" alt="First page of the TPS70930 datasheet"><b>TPS70930 datasheet</b></a><figcaption>Low-quiescent-current voltage regulator. Texas Instruments, 43 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/analog-spindle-control-breakout/datasheets/sm712.pdf"><img width="145" loading="lazy" src="/images/extensions/analog-spindle-control-breakout/datasheets/sm712-first-page.png" alt="First page of the SM712 datasheet"><b>SM712 datasheet</b></a><figcaption>Transient voltage suppression diode array. Littelfuse, 5 pages.</figcaption></figure>
</div>
{:/nomarkdown}
