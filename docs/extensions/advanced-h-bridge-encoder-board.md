---
layout: default
title: "Advanced H-bridge encoder board"
description: "A brushed-DC motor driver with a VNH5019A H-bridge, encoder inputs, current monitoring and a hardware overcurrent latch: pinout, links and limits."
permalink: /extensions/advanced-h-bridge-encoder-board
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Motors</p>
    <h1 id="advanced-h-bridge-encoder-board">Advanced H-bridge encoder board</h1>
    <p class="xb-lead">A brushed-DC motor driver on a VNH5019A-E H-bridge, with quadrature encoder inputs, a current and supply monitor and a hardware overcurrent latch. It suits one motor axis that needs direction control and feedback. It does not by itself make a DC motor a supported closed-loop axis, because SmoothieV2 has no controller for it.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#how-it-works">How it works</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/advanced-h-bridge-encoder-board/advanced-h-bridge-encoder-board-assembly-diagram.png" alt="Advanced H-bridge with the two host sockets across the top, a single indicator row, left power input, right motor output and bottom encoder socket.">
    <figcaption>Component-side drawing of the default assembly, with horizontal XT30 input and screw-terminal motor output.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>VNH5019A-E</b><span>brushed-DC H-bridge</span></div>
  <div class="xb-stat"><b>12 V</b><span>nominal motor supply</span></div>
  <div class="xb-stat"><b>≤ 20 kHz</b><span>PWM</span></div>
  <div class="xb-stat"><b>Encoder</b><span>single-ended A and B inputs</span></div>
  <div class="xb-stat"><b>10 lights</b><span>rails, commands and faults</span></div>
  <div class="xb-stat"><b>70 × 50</b><span>millimetres, four M3 holes</span></div>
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
  <a href="#datasheets">Datasheets</a>
</nav>
{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
This design is not physically qualified. Motor power must come from a separate supply on the XT30 connector, through a fuse, and never through a Gadgeteer 5&nbsp;V pin. The response to braking and motor regeneration, supply transients and heating remains unverified. Keep the motor disconnected until the commands, both diagnostic lines and the overcurrent latch have been checked, including the hardware cutoff timing, the reset behaviour and the power sequencing.
</sl-alert>

The [basic H-bridge board](/extensions/basic-h-bridge-board) is a smaller design in progress for applications that only need speed and direction control.

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Drive one brushed-DC motor with direction and PWM commands and read an encoder</td></tr>
    <tr><td>Bridge</td><td>VNH5019A-E (U1), with direction inputs INA and INB, a PWM input and two enable and diagnostic lines</td></tr>
    <tr><td>Power</td><td>Motor power on an XT30 connector J3. The design targets 10.8–13.2&nbsp;V and 5&nbsp;A continuous with an external 8&nbsp;A fuse. Thermal performance and current limits still need bench qualification.</td></tr>
    <tr><td>Input protection</td><td>An LTC4368 controller with two back-to-back MOSFETs and a 6.2&nbsp;m&Omega; sense resistor in the supply path, with over-voltage, reverse and fault lights; a reverse-connection MOSFET, a bulk capacitor and an SMBJ15A surge diode on the motor supply</td></tr>
    <tr><td>Current monitor</td><td>The bridge&rsquo;s sense output is conditioned by a TLV9062 amplifier and presented on J2 contact 3</td></tr>
    <tr><td>Overcurrent cutoff</td><td>A TLV7041 comparator against a trimmer reference sets a flip-flop latch that gates the PWM; this is a hardware path, separate from any firmware loop. Check its timing and reset behaviour.</td></tr>
    <tr><td>Supply monitor</td><td>A divided and buffered copy of the motor supply on J2 contact 5</td></tr>
    <tr><td>Encoder</td><td>JST XH four-pin J5 with a 5&nbsp;V supply from a TPS26600 e-fuse and single-ended A and B inputs, conditioned to 3.3&nbsp;V logic on J1</td></tr>
    <tr><td>Sockets</td><td>Two keyed 10-contact Gadgeteer sockets (1.27&nbsp;mm): J1 and J2. There is no chain socket.</td></tr>
    <tr><td>Lights</td><td>Red 5&nbsp;V, yellow VMOT, blue or violet command indicators, and five red fault lights. Each has its own disable link.</td></tr>
    <tr><td>Size</td><td>70 &times; 50&nbsp;mm with four M3 mounting holes and two cable-tie pairs</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a></td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side. The mounting holes, cable-tie holes, solder links and four of the five lights are not marked on the drawing.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/advanced-h-bridge-encoder-board/advanced-h-bridge-encoder-board-assembly-diagram.png" alt="Top view of the advanced H-bridge encoder board with fourteen numbered markers that are explained in the list below.">
      <a class="xb-mk" href="#tour-1" style="left:31.94%;top:12.31%" aria-label="Command socket (J1)">1<span class="xb-pop"><b>Command socket (J1)</b> — Host commands, encoder returns and driver diagnostics.</span></a>
      <a class="xb-mk" href="#tour-2" style="left:66.67%;top:12.31%" aria-label="Monitor socket (J2)">2<span class="xb-pop"><b>Monitor socket (J2)</b> — Motor current, supply voltage, overcurrent status and latch reset.</span></a>
      <a class="xb-mk xb-pl" href="#tour-3" style="left:12.36%;top:43.27%" aria-label="Power input (J3)">3<span class="xb-pop"><b>Power input (J3)</b> — Default horizontal XT30PW-M input. Pin 1 is positive.</span></a>
      <a class="xb-mk xb-pr" href="#tour-4" style="left:94.44%;top:66.27%" aria-label="Motor output (J4)">4<span class="xb-pop"><b>Motor output (J4)</b> — Default screw-terminal motor output. Pin 1 is MOTOR A.</span></a>
      <a class="xb-mk" href="#tour-5" style="left:42.71%;top:90.38%" aria-label="Encoder (J5)">5<span class="xb-pop"><b>Encoder (J5)</b> — 5 V, ground, raw encoder A and raw encoder B.</span></a>
      <a class="xb-mk xb-pl" href="#tour-6" style="left:8.47%;top:68.35%" aria-label="Screw-terminal power option (J6)">6<span class="xb-pop"><b>Screw-terminal power option (J6)</b> — Populate in place of J3.</span></a>
      <a class="xb-mk xb-pr" href="#tour-7" style="left:83.33%;top:41.35%" aria-label="XT30 motor option (J7)">7<span class="xb-pop"><b>XT30 motor option (J7)</b> — Populate in place of J4.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:64.64%;top:88.27%" aria-label="Braking resistor (J8)">8<span class="xb-pop"><b>Braking resistor (J8)</b> — Connector for the external resistor that absorbs returned motor energy.</span></a>
      <a class="xb-mk xb-pl" href="#tour-9" style="left:20.00%;top:25.00%" aria-label="Rail lights">9<span class="xb-pop"><b>Rail lights</b> — Red host 5 V and yellow protected motor supply.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:38.75%;top:25.00%" aria-label="Command lights">10<span class="xb-pop"><b>Command lights</b> — Buffered direction A, direction B and PWM activity.</span></a>
      <a class="xb-mk" href="#tour-11" style="left:68.75%;top:25.00%" aria-label="Fault lights">11<span class="xb-pop"><b>Fault lights</b> — Bridge, input, over-voltage, reverse and encoder-supply faults.</span></a>
      <a class="xb-mk" href="#tour-12" style="left:69.44%;top:32.69%" aria-label="Overcurrent trimmer (RV1)">12<span class="xb-pop"><b>Overcurrent trimmer (RV1)</b> — Set and measure the trip threshold before driving a motor.</span></a>
      <a class="xb-mk" href="#tour-13" style="left:60.83%;top:57.69%" aria-label="Motor bridge (U1)">13<span class="xb-pop"><b>Motor bridge (U1)</b> — VNH5019A-E motor driver and current measurement.</span></a>
      <a class="xb-mk xb-pr" href="#tour-14" style="left:79.86%;top:80.77%" aria-label="Cable ties">14<span class="xb-pop"><b>Cable ties</b> — One tie pair to each side for motor and power cable strain relief.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Command socket (J1)</b> — Host commands, encoder returns and driver diagnostics.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Monitor socket (J2)</b> — Motor current, supply voltage, overcurrent status and latch reset.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Power input (J3)</b> — Default horizontal XT30PW-M input. Pin 1 is positive.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Motor output (J4)</b> — Default screw-terminal motor output. Pin 1 is MOTOR A.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Encoder (J5)</b> — 5 V, ground, raw encoder A and raw encoder B.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Screw-terminal power option (J6)</b> — Populate in place of J3.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>XT30 motor option (J7)</b> — Populate in place of J4.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Braking resistor (J8)</b> — Connector for the external resistor that absorbs returned motor energy.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Rail lights</b> — Red host 5 V and yellow protected motor supply.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Command lights</b> — Buffered direction A, direction B and PWM activity.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Fault lights</b> — Bridge, input, over-voltage, reverse and encoder-supply faults.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Overcurrent trimmer (RV1)</b> — Set and measure the trip threshold before driving a motor.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Motor bridge (U1)</b> — VNH5019A-E motor driver and current measurement.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Cable ties</b> — One tie pair to each side for motor and power cable strain relief.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### J1: command socket and J2: monitor socket

Component side up, contact 1 is at the top of the left column of each socket. Both sockets place odd contacts on the left and even contacts on the right. Both sockets are keyed, so check the keying against your cable.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>J1</th><th>J2</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span> feeds the encoder supply</td><td><span class="xb-pill xb-p-5v">5 V</span></td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">ENC A</span> encoder A, 3.3&nbsp;V</td><td><span class="xb-pill xb-p-sig">CURRENT</span> current monitor, analogue</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">ENC B</span> encoder B, 3.3&nbsp;V</td><td><span class="xb-pill xb-p-sig">OCP STATUS</span> overcurrent status</td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">INA</span> bridge direction A</td><td><span class="xb-pill xb-p-sig">VMOTOR</span> supply monitor, analogue</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">INB</span> bridge direction B</td><td><span class="xb-pill xb-p-sig">OCP RESET</span> overcurrent reset</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">ENA / DIAG</span> bridge diagnostic A (active low)</td><td>Not connected</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">ENB / DIAG</span> bridge diagnostic B (active low)</td><td>Not connected</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">PWM</span> bridge PWM command</td><td>Not connected</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Power, motor and encoder connectors

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Connector</th><th>Contact</th><th>Function</th></tr></thead>
  <tbody>
    <tr><td rowspan="2">J3 or J6 power</td><td>1</td><td><span class="xb-pill xb-p-sig">VIN</span> motor supply positive</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td rowspan="2">J4 or J7 motor</td><td>1</td><td><span class="xb-pill xb-p-sig">MOTOR A</span></td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-sig">MOTOR B</span></td></tr>
    <tr><td rowspan="4">J5 encoder</td><td>1</td><td><span class="xb-pill xb-p-5v">ENC 5 V</span> encoder supply</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">ENC A</span> raw channel A</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">ENC B</span> raw channel B</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Populate J3 (XT30PW-M) or J6 (5.08 mm screw terminal) for power. Populate J4 (5.08 mm screw terminal) or J7 (XT30PW-F) for the motor. Both alternatives keep their group’s contact order. Check polarity against the silkscreen and mating plug before applying power. Match the encoder&rsquo;s supply and output levels to J5 before connecting it.

### Solder links

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Effect</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>SJ101 and SJ102</td><td>Cut the corresponding link to disable the 5 V or motor-rail light</td><td>Bridged</td></tr>
    <tr><td>SJ103–SJ105</td><td>Cut the corresponding link to disable the INA, INB or PWM light</td><td>Bridged</td></tr>
    <tr><td>JP1</td><td>Cut to disable the bridge fault light (D6)</td><td>Bridged</td></tr>
    <tr><td>SJF1</td><td>Cut to disable the supply fault light</td><td>Bridged</td></tr>
    <tr><td>SJF2</td><td>Cut to disable the over-voltage light</td><td>Bridged</td></tr>
    <tr><td>SJF3</td><td>Cut to disable the reverse-connection light</td><td>Bridged</td></tr>
    <tr><td>SJE1</td><td>Cut to disable the encoder-supply fault light</td><td>Bridged</td></tr>
    <tr><td>SJ1</td><td>Joins the encoder 5&nbsp;V to a pull-up on encoder channel A</td><td>Open</td></tr>
    <tr><td>SJ2</td><td>Joins the encoder 5&nbsp;V to a pull-up on encoder channel B</td><td>Open</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>This board</b><span>The H-bridge encoder board.</span></div>
  <div class="xb-card"><b>A brushed motor</b><span>A 12&nbsp;V motor with a compatible single-ended encoder.</span></div>
  <div class="xb-card"><b>A motor supply and fuse</b><span>Separate from the controller, with the fuse the silk calls for.</span></div>
  <div class="xb-card"><b>Two host cables</b><span>One for J1 and one for J2.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

![Smoothieboard V2 Prime with the command and monitor harnesses. A separate 12 V supply feeds the driver and a brushed motor has a separate four-wire encoder connection.](/images/extensions/advanced-h-bridge-encoder-board/prime-motor-encoder-wiring.png)

Connect Prime G_F (J37) to J1 with a straight keyed cable. Route J2 through an individually mapped harness. Choose ADC-capable Prime contacts for J2 contacts 3 and 5, a digital input for contact 4 and a digital output for contact 6. Verify rails and firmware pin assignments before connecting either harness. The motor uses its own fused supply.

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Tell the connectors apart</h3>
    <p>With all power removed, distinguish J3, the motor supply input, from J4, the motor output. Never connect a supply to J4.</p>
  </li>
  <li class="xb-step">
    <h3>Match the encoder</h3>
    <p>Check the encoder&rsquo;s supply and the electrical limits of its channels against J5 before connecting: J5 contact 1 is the encoder 5&nbsp;V, 2 ground, 3 channel A, 4 channel B.</p>
  </li>
  <li class="xb-step">
    <h3>Wire two host cables</h3>
    <p>J1 carries the encoder and bridge controls, and J2 the monitoring and overcurrent lines. Verify the header, the rail positions and the cable orientation before applying power.</p>
    <p class="xb-expect">Allocate every contact against your own Prime board before wiring.</p>
  </li>
  <li class="xb-step">
    <h3>Set the overcurrent reference</h3>
    <p>The silk says to set the overcurrent trimmer before use. Check the trip level before relying on it.</p>
  </li>
  <li class="xb-step">
    <h3>Keep the motor disconnected first</h3>
    <p>Check the direction lines, the PWM line being inactive, both diagnostic lines and the independent cutoff and reset behaviour before the motor is connected.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>A closed-loop motor axis with current limiting and fault handling</td><td>None in SmoothieV2</td><td>Not supported</td></tr>
    <tr><td>Check command signal wiring</td><td>Switch</td><td>Bench example below with motor power disconnected</td></tr>
    <tr><td>Turn a fixed-direction fan on above a temperature</td><td>TemperatureSwitch and Switch</td><td>Temperature-controlled command example below</td></tr>
    <tr><td>Reverse the fan automatically</td><td>External motor controller or state machine</td><td>Turn PWM off, wait for the shaft to stop, change direction, then restart while monitoring the driver</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

This board needs software that coordinates the two direction lines and the PWM, samples the current monitor during a settled PWM window, regulates the drive, reads the quadrature encoder and handles the diagnostic lines and the latch policy. SmoothieV2 provides no such controller: its rotary-encoder module is a handwheel input, its temperature control is a heater regulator, and its step and direction actuator is a different interface. Do not repurpose a heater regulator, invent current-loop gains, treat a generic PWM command as a complete motor setup, or bypass the hardware latch.

### Check the three command lines on a Prime

For a Smoothieboard V2 Prime, connect its G_F header to J1 with a straight keyed cable. G_F contacts 5, 6 and 9 are PA4 (INA), PG0 (INB) and PJ2 (PWM). Reserve all three pins in the firmware configuration. With the motor supply disconnected, use a meter or scope to check that INA starts high, INB stays low, and PWM starts low and follows M700 and M701. The example uses full-on and full-off digital commands for one fixed direction.

```ini
[switch]
bridge_ina.enable         = true
bridge_ina.output_pin     = PA4
bridge_ina.output_type    = digital
bridge_ina.startup_state  = true
bridge_ina.halt_set_to    = false

bridge_inb.enable         = true
bridge_inb.output_pin     = PG0
bridge_inb.output_type    = digital
bridge_inb.startup_state  = false
bridge_inb.halt_set_to    = false

bridge_drive.enable            = true
bridge_drive.output_pin        = PJ2
bridge_drive.output_type       = digital
bridge_drive.input_on_command  = M700
bridge_drive.input_off_command = M701
bridge_drive.startup_state     = false
bridge_drive.halt_set_to       = false
```

Merge the entries into your existing section and use unused command numbers. Check power sequencing, diagnostics, the current latch and the halt state before applying motor power. The commands can exercise signal wiring, and the hardware cutoff stays in the drive path.

### Temperature-controlled fan

An existing temperature sensor with designator `T` can switch the same fixed-direction drive at an example threshold of 45 °C. Use your sensor’s actual designator and validate polling, startup, sensor disconnect and halt with the motor supply disconnected. The fan motor must be a reversible brushed DC type compatible with the bridge. Many PC fans have internal electronics and must be driven according to their own input and direction specifications.

```ini
[temperature switch]
bridge_fan.enable        = true
bridge_fan.designator    = T
bridge_fan.switch        = bridge_drive
bridge_fan.trigger       = level
bridge_fan.threshold_temp = 45
bridge_fan.heatup_poll   = 2
bridge_fan.cooldown_poll = 2
```

For pull-in and push-out modes, use one temperature request feeding a controller that owns both direction pins and the PWM pin. Program a stop, wait for measured shaft speed to reach zero, select the other direction, then restart. Preserve the overcurrent latch and account for the energy returned during each stop. A pair of independent temperature switches has no mechanism to enforce this sequence.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 170" role="img" aria-labelledby="xb-how-t">
    <title id="xb-how-t">Motor power passes the input protection to the H-bridge, which drives the motor; its current sense feeds a comparator and latch that can gate the PWM, and the encoder returns to the host.</title>
    <g font-size="13" font-weight="700" text-anchor="middle" fill="#eaeaea">
      <rect x="20" y="55" width="140" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="90" y="80">J3 power</text><text x="90" y="100" font-weight="400" fill="#b3b3b3">XT30</text>
      <rect x="200" y="55" width="160" height="60" rx="8" fill="#292929" stroke="#5fb3ff"/><text x="280" y="80">Input protection</text><text x="280" y="100" font-weight="400" fill="#b3b3b3">LTC4368, Q1, D1</text>
      <rect x="400" y="55" width="160" height="60" rx="8" fill="#292929" stroke="#6fe08a"/><text x="480" y="80">H-bridge</text><text x="480" y="100" font-weight="400" fill="#b3b3b3">VNH5019A-E</text>
      <rect x="600" y="55" width="140" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="670" y="80">J4 motor</text><text x="670" y="100" font-weight="400" fill="#b3b3b3">and J5 encoder</text>
      <rect x="780" y="55" width="200" height="60" rx="8" fill="#292929" stroke="#e0a877"/><text x="880" y="80">Cutoff path</text><text x="880" y="100" font-weight="400" fill="#b3b3b3">U2, U3, U4 gate the PWM</text>
    </g>
    <g stroke-width="3" fill="none" stroke="#b3b3b3"><path d="M160 85H200"/><path d="M360 85H400"/><path d="M560 85H600"/><path d="M740 85H780"/></g>
  </svg>
  </div>
  <figcaption>The cutoff path watches the bridge current and gates the PWM in hardware, separately from the host.</figcaption>
</figure>
{:/nomarkdown}

J1 carries the direction and PWM commands, the encoder returns and the two diagnostic lines; J2 carries the current and supply monitoring and the overcurrent status and reset. A comparator, a latch and logic gates form a hardware cutoff around the bridge. Check the cutoff timing, the reset behaviour and the power sequence on your setup. Motor power enters at J3 and the motor connects at J4; it must never be powered through a Gadgeteer 5&nbsp;V pin.

## Mechanical layout and braking {#compact-revision}

The outline measures 70 × 50 mm, with four corner holes on a 60 × 40 mm grid. The two keyed Gadgeteer sockets sit end to end along the top. Both motor power and motor output have a horizontal XT30 and a 5.08 mm screw-terminal option. Fit one connector per group. Tie holes provide cable restraint near the field connections. Check enclosure clearance for the solder tails behind the alternative connector pads. Front lights show the 5 V rail, motor rail, command inputs and fault state.

A separate hardware circuit switches the external braking resistor connected to J8. Contact 1 carries the protected motor rail and contact 2 is the switched return. It is intended to work even if the controller loses power. In an ideal first-turn-on simulation with an 800 µF capacitor, a 13.2 V starting rail and 5 A of returned current, an assumed 50 µs response gives a 15.398 V peak. The assumed 100 µs response exceeds the 15.5 V screening ceiling at 15.710 V. The current path layout, actual switching delays, resistor pulse energy and loss-of-supply behavior still require qualification.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-red"></span>Bridge fault (D6)</th><th><span class="xb-led xb-led-red"></span>Supply fault</th><th><span class="xb-led xb-led-red"></span>Over-voltage</th><th><span class="xb-led xb-led-red"></span>Reverse</th><th><span class="xb-led xb-led-red"></span>Encoder supply fault</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Front, BR ERR</td><td>Front, VIN ERR</td><td>Front, OV</td><td>Front, REV</td><td>Front, AUX ERR</td></tr>
    <tr><td>Lit means</td><td>The overcurrent status is active</td><td>The input protection controller reports a fault</td><td>The input protection controller reports over-voltage</td><td>The supply is connected the wrong way round</td><td>The encoder supply switch reports a fault</td></tr>
    <tr><td>Disable it</td><td>Cut JP1</td><td>Cut SJF1</td><td>Cut SJF2</td><td>Cut SJF3</td><td>Cut SJE1</td></tr>
  </tbody>
</table></div>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Check</th></tr></thead>
  <tbody>
    <tr><td>Motor does not turn</td><td>Supply on J3, the PWM and direction lines, the diagnostic lines, and whether the overcurrent latch has tripped.</td></tr>
    <tr><td>Bridge fault light on</td><td>The latch holds its state until reset on J2 contact 6; check the motor, the wiring and the trimmer setting.</td></tr>
    <tr><td>Encoder reads nothing</td><td>J5 supply and wiring, the pull-up links SJ1 and SJ2 for an open-collector encoder, and the encoder&rsquo;s output level.</td></tr>
    <tr><td>Everything dark with supply connected</td><td>The 8&nbsp;A fuse, the polarity of J3, and the supply fault lights.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/).

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/advanced-h-bridge-encoder-board/schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram.</td></tr>
    <tr><td><a href="/images/extensions/advanced-h-bridge-encoder-board/bom.csv">Parts list (CSV)</a></td><td>Every component with its value and footprint</td></tr>
    <tr><td><a href="/images/extensions/advanced-h-bridge-encoder-board/advanced-h-bridge-encoder-board-assembly-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page, at full resolution</td></tr>
    <tr><td><a href="/images/extensions/advanced-h-bridge-encoder-board/populated-isometric.png">Assembled view (PNG)</a></td><td>Default input and motor connector population</td></tr>
    <tr><td><a href="/images/extensions/advanced-h-bridge-encoder-board/alternate-connector-isometric.png">Alternate connectors (PNG)</a> · <a href="/images/extensions/advanced-h-bridge-encoder-board/alternate-connector-top.png">Top view</a></td><td>Board with the alternate connector positions populated</td></tr>
    <tr><td><a href="/images/extensions/advanced-h-bridge-encoder-board/alternate-connector-population.csv">Alternate connector list (CSV)</a></td><td>Connector positions to fit or leave empty</td></tr>
    <tr><td><a href="/images/extensions/advanced-h-bridge-encoder-board/bare-top.png">Bare component side (PNG)</a></td><td>Connector and test pads</td></tr>
    <tr><td><a href="/images/extensions/advanced-h-bridge-encoder-board/bare-bottom.png">Bare underside (PNG)</a></td><td>Rear solder links and lower copper-side markings</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-advanced-h-bridge-encoder-board-mount-t">
  <title id="xb-advanced-h-bridge-encoder-board-mount-t">Mounting drawing of the advanced h bridge, component side: outline 70 by 50 millimetres with 4 mounting holes and 4 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="242.0" y="78.0" width="476.0" height="340.0" rx="0.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M242.0 56H718.0"/><path d="M242.0 50V62"/><path d="M718.0 50V62"/><path d="M744.0 78.0V418.0"/><path d="M738.0 78.0h12"/><path d="M738.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">70</text>
  <text x="756.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">50</text>
  <circle cx="242.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="230.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M184.0 104.0h30" fill="none"/><path d="M218.0 104.0l-8 -4v8z"/><path d="M184.0 104.0v30" fill="none"/><path d="M184.0 138.0l-4 -8h8z"/></g>
  <text x="222.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="180.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="276.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M261.1 112.0h29.8M276.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="265.1" y="142.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="684.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M669.1 112.0h29.8M684.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="694.9" y="142.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  65.00, 5.00</text>
  <circle cx="276.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M261.1 384.0h29.8M276.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="265.1" y="323.7" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 45.00</text>
  <circle cx="684.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M669.1 384.0h29.8M684.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="694.9" y="323.7" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  65.00, 45.00</text>
  <circle cx="344.0" cy="343.2" r="8.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="626.2" cy="343.2" r="8.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="344.0" cy="370.4" r="8.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="626.2" cy="370.4" r="8.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="485.1" y="325.7" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 70 × 50&nbsp;mm, square corners, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>
{:/nomarkdown}

Coordinates are in millimetres from the upper-left corner of the 70 × 50 mm outline, component side up.

| Feature | X (mm) | Y (mm) | Drill |
| --- | ---: | ---: | --- |
| Top-left mounting | 5 | 5 | Ø3.2 mm, non-plated |
| Top-right mounting | 65 | 5 | Ø3.2 mm, non-plated |
| Bottom-left mounting | 5 | 45 | Ø3.2 mm, non-plated |
| Bottom-right mounting | 65 | 45 | Ø3.2 mm, non-plated |
| Input cable tie | 15 | 39 and 43 | Ø2.5 mm, non-plated |
| Output cable tie | 56.5 | 39 and 43 | Ø2.5 mm, non-plated |

## Appendix: electrical specifications {#electrical}

Design values and parts-list values, as the last column says.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Motor supply</td><td>J3</td><td>10.8 V</td><td>12 V</td><td>13.2 V</td><td>Design value</td></tr>
    <tr><td>Motor current, continuous</td><td>J4</td><td>—</td><td>—</td><td>5 A</td><td>Design target. Thermal and current qualification pending.</td></tr>
    <tr><td>PWM frequency</td><td>J1 contact 9</td><td>—</td><td>—</td><td>20 kHz</td><td>Design value and board silk</td></tr>
    <tr><td>Fuse</td><td>J3 supply</td><td>—</td><td>8 A</td><td>—</td><td>Board silk; no fuse is fitted on the board</td></tr>
    <tr><td>Current sense resistor</td><td>RF5</td><td>—</td><td>6.2 m&Omega;, 1&nbsp;%, 2 W</td><td>—</td><td>Parts list</td></tr>
    <tr><td>Bulk capacitor, surge diode</td><td>C1, D1</td><td>—</td><td>1000 &micro;F, SMBJ15A</td><td>—</td><td>Parts list</td></tr>
    <tr><td>Logic supply</td><td>J1, J2 contact 1</td><td>—</td><td>3.3 V</td><td>—</td><td>Host supply</td></tr>
    <tr><td>Encoder levels</td><td>J5</td><td>—</td><td>—</td><td>—</td><td>Match to the encoder before connecting</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Prime headers

Check the rail positions on the Prime&rsquo;s physical headers: verify numbered continuity with the power removed, and name the Prime board for any pin allocation.

See all boards on the [extension boards](/extension-boards) page.

## Appendix: datasheets {#datasheets}

- [VNH5019A-E motor driver datasheet](https://www.st.com/resource/en/datasheet/vnh5019a-e.pdf) (STMicroelectronics). Use its bridge truth table and fault behavior when integrating a motor controller.
