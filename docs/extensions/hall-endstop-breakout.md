---
layout: default
title: "Hall endstop breakout"
description: "A contactless magnetic endstop with an open-drain output for a host pull-up: pinout, configuration and homing example."
permalink: /extensions/hall-endstop-breakout
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Endstops</p>
    <h1 id="hall-endstop-breakout">Hall endstop breakout</h1>
    <p class="xb-lead">A contactless endstop built around a DRV5033AJ Hall sensor. It detects either pole of a magnet; a host pull-up raises the signal when the magnet is detected. An unplugged signal wire also reads high.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/hall-endstop-breakout/hall-endstop-breakout-assembly-diagram.png" alt="Top view of the Hall endstop breakout: a small black Hall sensor at the top, a transistor at the left and a three-contact connector at the bottom.">
    <figcaption>Component-side drawing showing the Hall sensor and connectors.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>3 wires</b><span>signal, ground and 5&nbsp;V on one connector</span></div>
  <div class="xb-stat"><b>Either pole</b><span>the sensor is omnipolar; the trip distance depends on the magnet and geometry</span></div>
  <div class="xb-stat"><b>Open drain</b><span>the board only pulls low; the host provides the pull-up</span></div>
  <div class="xb-stat"><b>High = triggered</b><span>magnet detected or signal wire open, with host pull-up; power-loss response unqualified</span></div>
  <div class="xb-stat"><b>Yellow LED</b><span>lights while a magnet is detected</span></div>
  <div class="xb-stat"><b>50 × 40</b><span>millimetres, four M3 mounting holes</span></div>
</div>

<nav class="xb-nav" aria-label="On this page">
  <a href="#specs">Tech specs</a>
  <a href="#tour">Board tour</a>
  <a href="#pinout">Pinout</a>
  <a href="#what-you-need">What you need</a>
  <a href="#get-started">Get started</a>
  <a href="#configuration">Configuration</a>
  <a href="#how-it-works">How it works</a>
  <a href="#troubleshooting">Troubleshooting</a>
  <a href="#downloads">Downloads</a>
  <a href="#mounting">Mounting</a>
  <a href="#electrical">Electrical</a>
  <a href="#connector-options">Connector options</a>
  <a href="#datasheets">Datasheets</a>
</nav>
{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  This design has not been physically qualified; do not rely on it as a machine limit until its switching, wiring and fault behavior have been verified. The indicator connection also requires verification. The sensor&rsquo;s switching field does not give a repeatable trip distance in millimetres: test it with your magnet, orientation and approach path. A signal wire shorted to ground reads as clear and is not detected.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Contactless endstop or limit sensing where a mechanical lever would wear</td></tr>
    <tr><td>Sensor</td><td>Texas Instruments DRV5033AJ, continuous, omnipolar, open drain. Its data sheet gives 3 to 12&nbsp;mT to operate and 1 to 5&nbsp;mT to release; these do not give a trip gap for your magnet.</td></tr>
    <tr><td>Output stage</td><td>A BSS138BK transistor pulls the signal low when no magnet is present. The board never drives the signal high, so the host must pull it up (3.3&nbsp;V in the example).</td></tr>
    <tr><td>Series resistor</td><td>330&nbsp;&Omega;, 1&nbsp;%, 1206</td></tr>
    <tr><td>Protection</td><td>A PESD5V0S1BA diode and a 10&nbsp;nF capacitor on the signal</td></tr>
    <tr><td>Indicator</td><td>Yellow magnet indicator and red sensor-power indicator, each with a rear disable link</td></tr>
    <tr><td>Connector</td><td>Gadgeteer input and chain, plus a choice of 5.00 mm field screw terminal, 2.54 mm header or JST-PH</td></tr>
    <tr><td>Test points</td><td>Five rear pads expose ground, sensor power, the raw Hall output, the host signal and the protected field supply</td></tr>
    <tr><td>Size</td><td>50 &times; 40&nbsp;mm with four M3 mounting holes</td></tr>
    <tr><td>Intended host</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a>; verify the cable, pull-up and signal levels before use</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; the hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side. The test points are on the underside and are not drawn.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/hall-endstop-breakout/hall-endstop-breakout-assembly-diagram.png" alt="Top view of the Hall endstop breakout with nine numbered markers that are explained in the list below.">
      <a class="xb-mk" href="#tour-1" style="left:72.12%;top:15.00%" aria-label="1: connector">1<span class="xb-pop"><b>Field connector (J3)</b> — a 3-contact connector marked S, G, 5V. Contact 1 (S, signal) is at the left, next to the white dot; 2 is ground; 3 is 5&nbsp;V. The drawing shows two sets of pads for the same three contacts. <i>See the pinout.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:9.62%;top:50.00%" aria-label="2: Hall sensor">2<span class="xb-pop"><b>Hall sensor (U1)</b> — a DRV5033AJ continuous, omnipolar, open-drain Hall sensor. Either magnetic pole pulls its output low when the field is strong enough. The circle on the board marks where the magnet should be brought.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-3" style="left:34.62%;top:50.00%" aria-label="3: inverter">3<span class="xb-pop"><b>Inverter transistor (Q1)</b> — a BSS138BK MOSFET. The sensor output drives its gate; its drain, through a series resistor, is the board&rsquo;s signal output. It only pulls the signal low; it never drives it high.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:25.00%;top:50.00%" aria-label="4: sensor pull-up">4<span class="xb-pop"><b>Sensor pull-up (R1)</b> — a 10&nbsp;k&Omega; resistor from 5&nbsp;V to the sensor output.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-5" style="left:46.15%;top:50.00%" aria-label="5: series resistor">5<span class="xb-pop"><b>Series resistor (R2)</b> — a 330&nbsp;&Omega; resistor between the transistor and the signal contact.</span></a>
      <a class="xb-mk" href="#tour-6" style="left:51.92%;top:57.14%" aria-label="6: noise capacitor">6<span class="xb-pop"><b>Signal capacitor (C2)</b> — a 10&nbsp;nF capacitor from the signal to ground that smooths noise.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:58.65%;top:57.14%" aria-label="7: surge diode">7<span class="xb-pop"><b>Surge diode (D1)</b> — a PESD5V0S1BA protection diode from the signal to ground.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-8" style="left:25.00%;top:29.76%" aria-label="8: state LED">8<span class="xb-pop"><b>Magnet LED (D2)</b> — a yellow LED, marked MAG, intended to light when a magnet is detected. Its connection and disable link need verification.</span></a>
      <a class="xb-mk xb-pb" href="#tour-9" style="left:17.31%;top:50.00%" aria-label="9: supply capacitor">9<span class="xb-pop"><b>Supply capacitor (C1)</b> — a 100&nbsp;nF capacitor next to the sensor.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Field connector (J3)</b> — a 3-contact connector marked S, G, 5V. Contact 1 (S, signal) is at the left, next to the white dot; 2 is ground; 3 is 5&nbsp;V. The drawing shows two sets of pads for the same three contacts. <i>See the pinout.</i></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Hall sensor (U1)</b> — a DRV5033AJ continuous, omnipolar, open-drain Hall sensor. Either magnetic pole pulls its output low when the field is strong enough. The circle on the board marks where the magnet should be brought.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Inverter transistor (Q1)</b> — a BSS138BK MOSFET. The sensor output drives its gate; its drain, through a series resistor, is the board&rsquo;s signal output. It only pulls the signal low; it never drives it high.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Sensor pull-up (R1)</b> — a 10&nbsp;k&Omega; resistor from 5&nbsp;V to the sensor output.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Series resistor (R2)</b> — a 330&nbsp;&Omega; resistor between the transistor and the signal contact.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Signal capacitor (C2)</b> — a 10&nbsp;nF capacitor from the signal to ground that smooths noise.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Surge diode (D1)</b> — a PESD5V0S1BA protection diode from the signal to ground.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Magnet LED (D2)</b> — a yellow LED, marked MAG, intended to light when a magnet is detected. Its connection and disable link need verification.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Supply capacitor (C1)</b> — a 100&nbsp;nF capacitor next to the sensor.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### J3 and J3H: field screw terminal and alternate header

Use the printed S, G and 5V labels to identify the numbered contacts on J3 or J3H. J4 uses a different order, with ground on pad 1, 5 V on pad 2 and signal on pad 3. Fit one field connector.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Function</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1 (S)</td><td><span class="xb-pill xb-p-sig">SIGNAL_OUT</span></td><td>Open-drain output. Needs a host pull-up; low means clear, high means triggered.</td></tr>
    <tr><td>2 (G)</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground shared with the controller</td></tr>
    <tr><td>3 (5V)</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Sensor supply input. Establish the source&rsquo;s current allowance before connecting.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Gadgeteer input and chain

| Contact | J1 input | J2 chain |
| --- | --- | --- |
| 1 | 3.3 V | 3.3 V |
| 2 | 5 V | 5 V |
| 3 | Endstop output | From J1.4 through JP4 |
| 4 | Available host signal | From J1.5 through JP5 |
| 5 | Available host signal | From J1.6 through JP6 |
| 6 | Available host signal | From J1.7 through JP7 |
| 7 | Available host signal | From J1.8 through JP8 |
| 8 | Available host signal | From J1.9 through JP9 |
| 9 | Available host signal | Open |
| 10 | Ground | Ground |

For a second Hall endstop on Prime header G_F (J37), the upstream board reports on PB1 and the next board reports on PJ4. Configure each as its own endstop input with a host pull-up. Check the two inputs individually with motion disabled. SW1 selects the sensor supply. For direct Gadgeteer wiring, select HOST. For three-wire field wiring, select FIELD. In either setting the chain’s 5 V comes from the host input. The chain uses shared supply and return conductors, so include both boards in the host cable budget.

![Two hall endstop boards on Smoothieboard V2 Prime connector G_F.](/images/extensions/hall-endstop-breakout/chaining.png)

### Links and test points

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Name</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td>JP2, JP3</td><td>Rear magnet and sensor-power indicator disable links respectively</td></tr>
    <tr><td>TP1</td><td>5&nbsp;V</td></tr>
    <tr><td>TP2, TP5</td><td>Ground</td></tr>
    <tr><td>TP3</td><td>SIGNAL_OUT</td></tr>
    <tr><td>TP4</td><td>HALL_OUT, the sensor&rsquo;s own output</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>A magnet</b><span>Choose the magnet, gap and approach path, and check them on your machine.</span></div>
  <div class="xb-card"><b>Three wires</b><span>Signal, ground and 5&nbsp;V to the controller, with the signal on an input that has a pull-up.</span></div>
  <div class="xb-card"><b>A free input</b><span>PB1 in the example, if nothing else uses it.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

![Hall endstop with the field terminal at the top and Gadgeteer input and chain sockets below.](/images/extensions/hall-endstop-breakout/hall-endstop-breakout-assembly-diagram.png)

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Wire the board</h3>
    <p>With power off, connect Prime G_F (J37) to J1 for a direct Gadgeteer setup. For three-wire field wiring, connect host pin 3 (PB1) to J3.1, pin 10 to J3.2 and pin 2 (5 V) to J3.3. Use one wiring path and check the pin-1 marks.</p>
    <p class="xb-expect">The rail positions on the Prime&rsquo;s physical header must be checked against the board before powering; see the Prime header note in the electrical appendix.</p>
  </li>
  <li class="xb-step">
    <h3>Add the configuration</h3>
    <p>Add the <a href="#configuration">input-check entry</a> to the endstops section and reset the controller.</p>
  </li>
  <li class="xb-step">
    <h3>Check the state</h3>
    <p>With motion disabled, send <code>M119</code>, bring the magnet to the sensor and take it away, then send it again.</p>
    <p class="xb-expect">The PB1 state changes from 0 when clear to 1 when triggered. Test a disconnected signal wire separately.</p>
  </li>
  <li class="xb-step">
    <h3>Only then consider homing</h3>
    <p>Use the worked example below only after the check passes, and adapt every distance and speed to your machine.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Read the sensor state without homing</td><td>Endstops (V2)</td><td>The input-check entry</td></tr>
    <tr><td>Home X towards the sensor</td><td>Endstops (V2)</td><td>The worked X-min example</td></tr>
    <tr><td>Stop motion at the travel limit</td><td>Endstops (V2)</td><td><a href="#config-limit">Travel limit</a></td></tr>
    <tr><td>Find a magnetic reference point</td><td>Probe (V2)</td><td><a href="#config-probe">Magnetic probe</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Check the input without homing

With machine loads disabled and an existing configured X actuator, add this entry to the `[endstops]` section:

```ini
[endstops]
bench_endstop.enable = true
bench_endstop.pin = PB1^
bench_endstop.axis = X
bench_endstop.homing_direction = none
bench_endstop.limit_enable = false
```

`^` turns on the input pull-up and no `!` is used because triggered is high. The entry enables neither homing nor a limit. Do not use it while PB1 is allocated elsewhere. In the SmoothieV2 source (commit 2a21c0108b1d095ecd8b2b9358e94055f053c003), the [input parser](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/Firmware/src/modules/tools/endstops/Endstops.cpp#L130-L200) keeps `homing_direction = none` inputs and the [M119 handler](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/Firmware/src/modules/tools/endstops/Endstops.cpp#L1013-L1030) reports their state.

### Worked X-min homing example

Use this only after the check above passes. It assumes a working Cartesian X axis moving in the negative direction towards the sensor and a carriage starting within 8&nbsp;mm of the trigger point. It allows a 10&nbsp;mm search at 5&nbsp;mm/s, retracts 2&nbsp;mm and approaches again at 1&nbsp;mm/s. The values do not establish a safe magnet gap or stopping distance. Replace the check entry with this one; do not leave both enabled.

```ini
[endstops]
minx.enable = true
minx.pin = PB1^
minx.axis = X
minx.homing_direction = home_to_min
minx.homing_position = 0
minx.max_travel = 10
minx.fast_rate = 5
minx.slow_rate = 1
minx.retract = 2
minx.limit_enable = false
```

Reload the configuration, then repeat `M119` with the magnet clear and triggered. Keep an emergency stop available and the travel path clear. With `grbl_mode = false` send `G28 X0`; with `grbl_mode = true` send `G28.2 X0`, because plain `G28` is a parking command there. Stop at once if the axis moves away from the sensor or does not stop when triggered. This example deliberately leaves `limit_enable = false`, so it does not give a continuous travel limit. The firmware defines the [homing direction, rates, retract and search distance](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/Firmware/src/modules/tools/endstops/Endstops.cpp#L196-L235) and the [mode-dependent homing commands](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/Firmware/src/modules/tools/endstops/Endstops.cpp#L919-L938).

### Travel limit {#config-limit}

Use the same sensor and magnet wiring as the homing example. Position the magnet so the sensor triggers with enough travel remaining to stop the machine. Replace the earlier PB1 entry with this one.

```ini
[endstops]
minx.enable = true
minx.pin = PB1^
minx.axis = X
minx.homing_direction = none
minx.limit_enable = true
```

Confirm the input using `M119`, then test at low speed with an independent means of stopping motion. Keep the magnet within the sensing range through the available stopping distance.

### Magnetic reference as a probe {#config-probe}

Use the same powered sensor and place the magnet at the reference point. Replace any endstop entry using PB1 before enabling the probe.

```ini
[zprobe]
enable = true
probe_pin = PB1^
slow_feedrate = 2
```

Check the probe state by moving the magnet by hand. Use a short, slow [straight probe move](/zprobe) toward the magnet after confirming the state changes in the expected direction.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 170" role="img" aria-labelledby="xb-how-t">
    <title id="xb-how-t">A magnet pulls the Hall sensor output low, which turns the transistor off and lets the host pull-up raise the signal.</title>
    <g font-size="13" font-weight="700" text-anchor="middle" fill="#eaeaea">
      <rect x="20" y="55" width="170" height="60" rx="8" fill="#292929" stroke="#e0a877"/><text x="105" y="80">Magnet</text><text x="105" y="100" font-weight="400" fill="#b3b3b3">either pole</text>
      <rect x="250" y="55" width="170" height="60" rx="8" fill="#292929" stroke="#6fe08a"/><text x="335" y="80">Hall sensor U1</text><text x="335" y="100" font-weight="400" fill="#b3b3b3">open drain, pull-up 10 k</text>
      <rect x="480" y="55" width="170" height="60" rx="8" fill="#292929" stroke="#5fb3ff"/><text x="565" y="80">Transistor Q1</text><text x="565" y="100" font-weight="400" fill="#b3b3b3">pulls signal low</text>
      <rect x="710" y="55" width="130" height="60" rx="8" fill="#292929" stroke="#5fb3ff"/><text x="775" y="80">330 &#937;</text><text x="775" y="100" font-weight="400" fill="#b3b3b3">series</text>
      <rect x="880" y="55" width="100" height="60" rx="8" fill="#1f2226" stroke="#e4e4e4"/><text x="930" y="90">J3.1</text>
    </g>
    <g stroke-width="3" fill="none" stroke="#b3b3b3"><path d="M190 85H250"/><path d="M420 85H480"/><path d="M650 85H710"/><path d="M840 85H880"/></g>
  </svg>
  </div>
  <figcaption>The path from the magnet to the signal contact.</figcaption>
</figure>
{:/nomarkdown}

With no magnet near, the sensor output is high through its 10&nbsp;k&Omega; pull-up, the transistor is on and the signal is pulled to ground: clear, read as 0. When a magnet is near, the sensor pulls its output low, the transistor turns off and the host pull-up raises the signal: triggered, read as 1. An unplugged signal wire lets the host pull-up raise the line, so it reads as triggered. The circuit is intended to do the same when sensor power is absent, but power loss and brownout behavior have not been qualified. A signal shorted to ground reads as clear and is not detected.

## Connector options {#connector-options}

The red light shows sensor power and the yellow light shows magnet detection. Each light has its own disable link on the back. Five rear probe pads expose ground, sensor power, the raw Hall output, the host signal and the protected field supply.

The Field input has three alternative connectors. The 5.00 mm screw terminal and the 2.54 mm row immediately behind it use Signal, Ground, 5 V in the same order. The optional JST-PH uses Ground, 5 V, Signal. The power switch selects host power or the protected field input for the sensor. Moving the switch interrupts sensor power.

On the Gadgeteer input, pin 3 carries the endstop signal. Pins 4–9 feed chain pins 3–8 in order through six normally connected links. Chain pin 9 has no upstream signal. The host supplies the chain's power through pins 1 and 2, with ground on pin 10.

Anchor a separately wired field cable to the enclosure outside the connector edge, leaving enough slack to service the fitted connector. Keep fasteners near the Hall sensor non-ferrous and leave the magnet path clear.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Check</th></tr></thead>
  <tbody>
    <tr><td>Always reads triggered</td><td>Check for an open signal wire, missing 5&nbsp;V or a magnet sitting too close. Measure TP1 and TP4; the response to lost supply is not qualified.</td></tr>
    <tr><td>Never reads triggered</td><td>Signal shorted to ground, wrong input pin, or the magnet never reaches the sensor&rsquo;s operate field.</td></tr>
    <tr><td>Reads high with no pull-up</td><td>The input has no pull-up: check the <code>^</code> in the pin name.</td></tr>
    <tr><td>Trip point moves</td><td>Temperature, magnet and geometry all affect the trip point.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-amber"></span>Yellow (D2, MAG)</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Top right, labelled HALL ENDSTOP</td></tr>
    <tr><td>Lit means</td><td>Intended to indicate magnet detection; connection unverified</td></tr>
    <tr><td>Off means</td><td>Not a reliable indication until the LED connection is verified</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/).

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/hall-endstop-breakout/schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram.</td></tr>
    <tr><td><a href="/images/extensions/hall-endstop-breakout/bom.csv">Parts list (CSV)</a></td><td>Every component with its value and footprint</td></tr>
    <tr><td><a href="/images/extensions/hall-endstop-breakout/hall-endstop-breakout-assembly-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page, at full resolution</td></tr>
    <tr><td><a href="/images/extensions/hall-endstop-breakout/populated-isometric.png">Populated board render (PNG)</a></td><td>Component-side isometric view.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-hall-endstop-breakout-mount-t">
  <title id="xb-hall-endstop-breakout-mount-t">Mounting drawing of the hall endstop, component side: outline 50 by 40 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="267.5" y="78.0" width="425.0" height="340.0" rx="0.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M267.5 56H692.5"/><path d="M267.5 50V62"/><path d="M692.5 50V62"/><path d="M718.5 78.0V418.0"/><path d="M712.5 78.0h12"/><path d="M712.5 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">50</text>
  <text x="730.5" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">40</text>
  <circle cx="267.5" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="255.5" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M209.5 104.0h30" fill="none"/><path d="M243.5 104.0l-8 -4v8z"/><path d="M209.5 104.0v30" fill="none"/><path d="M209.5 138.0l-4 -8h8z"/></g>
  <text x="247.5" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="205.5" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="310.0" cy="120.5" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M292.4 120.5h35.2M310.0 102.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="296.4" y="154.1" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="650.0" cy="120.5" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M632.4 120.5h35.2M650.0 102.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="663.6" y="154.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  45.00, 5.00</text>
  <circle cx="310.0" cy="375.5" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M292.4 375.5h35.2M310.0 357.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="296.4" y="351.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 35.00</text>
  <circle cx="650.0" cy="375.5" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M632.4 375.5h35.2M650.0 357.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="663.6" y="351.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  45.00, 35.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 50 × 40&nbsp;mm, square corners, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>
{:/nomarkdown}

The board is 50 × 40 mm. With the component side up, measure hole centres from the top-left corner, X increasing to the right and Y increasing down.

| Hole | X (mm) | Y (mm) |
| --- | ---: | ---: |
| H1 | 5 | 5 |
| H2 | 45 | 5 |
| H3 | 5 | 35 |
| H4 | 45 | 35 |

## Appendix: electrical specifications {#electrical}

The table lists the supply, sensor and signal values and their basis.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Sensor supply</td><td>J1.2 or J3.3</td><td>—</td><td>5 V</td><td>—</td><td>Host-derived</td></tr>
    <tr><td>Operate field</td><td>DRV5033AJ</td><td>3 mT</td><td>—</td><td>12 mT</td><td>From the sensor data sheet; does not give a trip gap</td></tr>
    <tr><td>Release field</td><td>DRV5033AJ</td><td>1 mT</td><td>—</td><td>5 mT</td><td>From the sensor data sheet</td></tr>
    <tr><td>Signal output</td><td>J1.3 or J3.1</td><td>—</td><td>Open drain, high = triggered</td><td>—</td><td>Host pull-up required</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Prime header G_F (J37)

On the Prime, header G_F (J37) has 3.3&nbsp;V on contact 1, 5&nbsp;V on contact 2, PB1 on 3, PJ4 on 4 and ground on 10. Verify numbered continuity of the rail positions with the power removed. The header is unshrouded.

## Appendix: simulation {#simulation}

The v19 output model used the board's 330 Ω series resistor and 10 nF filter, a 47 kΩ pull-up to 3.3 V, and ideal switches to represent the Hall sensor and inverter. The simulated input was 23 mV with no magnet and rose to 1.65 V in about 323 µs when the model detected a magnet. It approached 3.3 V when the model's sensor supply was switched off. Real controller pull-ups, cable capacitance and input thresholds change the timing. The model leaves the magnetic trip distance, wiring faults and brownout unverified.

See all boards on the [extension boards](/extension-boards) page.

## Appendix: datasheets {#datasheets}

{::nomarkdown}
<figure class="xb-fig"><a href="/images/extensions/hall-endstop-breakout/drv5033.pdf"><img src="/images/extensions/hall-endstop-breakout/drv5033-datasheet-cover.png" alt="First page of the DRV5033 datasheet" loading="lazy" width="340"></a><figcaption><a href="/images/extensions/hall-endstop-breakout/drv5033.pdf">DRV5033 datasheet</a> · Texas Instruments · 32 pages.</figcaption></figure>
{:/nomarkdown}
