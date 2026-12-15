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
    <span id="advanced-h-bridge-encoder-board"></span>
    <p class="xb-lead">Use this board to drive one brushed DC motor. It reads an encoder and brings out current and supply readings. SmoothieV2 has no closed-loop driver for this board.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/advanced-h-bridge-encoder-board/default-assembly-diagram.png" alt="Advanced H-bridge with the two host sockets across the top, a single indicator row, left power input, right motor output and bottom encoder socket.">
    <figcaption>Component-side drawing of the default assembly, with horizontal XT30 input and screw-terminal motor output.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b><a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/vnh5019a.pdf">VNH5019A-E</a></b><span>brushed-DC H-bridge</span></div>
  <div class="xb-stat"><b>12 V</b><span>nominal motor supply</span></div>
  <div class="xb-stat"><b>≤ 20 kHz</b><span>PWM</span></div>
  <div class="xb-stat"><b>Encoder</b><span>single-ended A and B inputs</span></div>
  <div class="xb-stat"><b>10 lights</b><span>rails, commands and faults</span></div>
  <div class="xb-stat"><b>70 × 50</b><span>millimetres, four M3 holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  SmoothieV2 currently lacks a closed-loop driver for this board. If you need encoder feedback to control the motor, <a href="mailto:wolf.arthur@gmail.com">email the maintainer</a> for help adding firmware support.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
This design is not physically qualified. Connect a separate fused motor supply to the fitted motor-power input. The Gadgeteer cable supplies the host interface. The response to braking and motor regeneration, supply transients and heating remains unverified. Keep the motor disconnected until the commands, both diagnostic lines and the overcurrent latch have been checked, including the hardware cutoff timing, the reset behaviour and the power sequencing.
</sl-alert>

The [basic H-bridge board](/extensions/basic-h-bridge-board) is a smaller design in progress for applications that only need speed and direction control.

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Drive one brushed-DC motor with direction and PWM commands and read an encoder</td></tr>
    <tr><td>Bridge</td><td><a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/vnh5019a.pdf">VNH5019A-E</a> (U1), with direction inputs INA and INB, a PWM input and two enable and diagnostic lines</td></tr>
    <tr><td>Power</td><td>Motor power on the fitted input, J3 or J6. The design targets 10.8–13.2&nbsp;V and 5&nbsp;A continuous with an external 8&nbsp;A fuse. Thermal performance and current limits still need bench qualification.</td></tr>
    <tr><td>Input protection</td><td>An <a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/ltc4368.pdf">LTC4368</a> controller with two back-to-back MOSFETs and a 6.2&nbsp;m&Omega; sense resistor in the supply path, with over-voltage, reverse and fault lights; a reverse-connection MOSFET, a bulk capacitor and an SMBJ15A surge diode on the motor supply</td></tr>
    <tr><td>Current monitor</td><td>The bridge&rsquo;s sense output is conditioned by a <a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/tlv9062.pdf">TLV9062</a> amplifier and presented on J2 contact 3</td></tr>
    <tr><td>Overcurrent cutoff</td><td>A <a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/tlv7041.pdf">TLV7041</a> comparator against a trimmer reference sets a flip-flop latch that gates the PWM; this is a hardware path, separate from any firmware loop. Check its timing and reset behaviour.</td></tr>
    <tr><td>Supply monitor</td><td>A divided and buffered copy of the motor supply on J2 contact 5</td></tr>
    <tr><td>Encoder</td><td>JST XH four-pin J5 with a 5&nbsp;V supply from a TPS26600 e-fuse and single-ended A and B inputs, conditioned to 3.3&nbsp;V logic on J1</td></tr>
    <tr><td>Sockets</td><td>Two keyed 10-contact Gadgeteer sockets (1.27&nbsp;mm): J1 and J2. There is no chain socket.</td></tr>
    <tr><td>Lights</td><td>Red 5&nbsp;V, yellow VMOT, three blue command indicators, and five red fault lights. Each has its own disable link.</td></tr>
    <tr><td>Size</td><td>70 &times; 50&nbsp;mm with four M3 mounting holes and two cable-tie pairs</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a></td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

See the [electrical specifications](#electrical) for where the numbers come from. If you are making a mount, see the [hole positions](#mounting).

## Board tour {#tour}

The numbered markers identify connectors, controls and groups of lights. This component-side view shows all four motor and power connector locations. The default assembly fits J3 for power and J4 for the motor.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/advanced-h-bridge-encoder-board/connector-locations.png" alt="Component-side drawing with fourteen tour markers. Both mutually exclusive connector options are shown for location reference.">
      <a class="xb-mk" href="#tour-1" style="left:41.67%;top:9.62%" aria-label="Command socket (J1)">1<span class="xb-pop"><b>Command socket (J1)</b> — Host commands, encoder returns and driver diagnostics.</span></a>
      <a class="xb-mk" href="#tour-2" style="left:76.39%;top:9.62%" aria-label="Monitor socket (J2)">2<span class="xb-pop"><b>Monitor socket (J2)</b> — Motor current, supply voltage, overcurrent status and latch reset.</span></a>
      <a class="xb-mk xb-pl" href="#tour-3" style="left:8.50%;top:43.27%" aria-label="Power input (J3)">3<span class="xb-pop"><b>Power input (J3)</b> — Keyed XT30 power input. Contact 1 is ground and contact 2 is positive.</span></a>
      <a class="xb-mk xb-pr" href="#tour-4" style="left:94.44%;top:66.27%" aria-label="Motor output (J4)">4<span class="xb-pop"><b>Motor output (J4)</b> — Default screw-terminal motor output. Pin 1 is MOTOR A.</span></a>
      <a class="xb-mk" href="#tour-5" style="left:42.71%;top:90.38%" aria-label="Encoder (J5)">5<span class="xb-pop"><b>Encoder (J5)</b> — 5 V, ground, raw encoder A and raw encoder B.</span></a>
      <a class="xb-mk xb-pl" href="#tour-6" style="left:8.47%;top:68.35%" aria-label="Screw-terminal power option (J6)">6<span class="xb-pop"><b>Screw-terminal power option (J6)</b> — Populate in place of J3.</span></a>
      <a class="xb-mk xb-pr" href="#tour-7" style="left:92.00%;top:41.35%" aria-label="XT30 motor option (J7)">7<span class="xb-pop"><b>XT30 motor option (J7)</b> — Populate in place of J4.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:64.64%;top:88.27%" aria-label="Braking resistor (J8)">8<span class="xb-pop"><b>Braking resistor (J8)</b> — Connector for the external resistor that absorbs returned motor energy.</span></a>
      <a class="xb-mk xb-pl" href="#tour-9" style="left:20.00%;top:25.00%" aria-label="Rail lights">9<span class="xb-pop"><b>Rail lights</b> — Red host 5 V and yellow protected motor supply.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:38.75%;top:25.00%" aria-label="Command lights">10<span class="xb-pop"><b>Command lights</b> — Buffered direction A, direction B and PWM activity.</span></a>
      <a class="xb-mk" href="#tour-11" style="left:68.75%;top:25.00%" aria-label="Fault lights">11<span class="xb-pop"><b>Fault lights</b> — Bridge, input, over-voltage, reverse and encoder-supply faults.</span></a>
      <a class="xb-mk" href="#tour-12" style="left:69.44%;top:32.69%" aria-label="Overcurrent trimmer (RV1)">12<span class="xb-pop"><b>Overcurrent trimmer (RV1)</b> — Set and measure the trip threshold before driving a motor.</span></a>
      <a class="xb-mk" href="#tour-13" style="left:60.83%;top:57.69%" aria-label="Motor bridge (U1)">13<span class="xb-pop"><b>Motor bridge (U1)</b> — Motor driver and current measurement.</span></a>
      <a class="xb-mk xb-pr" href="#tour-14" style="left:79.86%;top:80.77%" aria-label="Cable ties">14<span class="xb-pop"><b>Cable ties</b> — One tie pair to each side for motor and power cable strain relief.</span></a>
    </div>
  </div>
  <figcaption>The tour shows both connector footprints at each end. Fit one power input and one motor output.</figcaption>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Command socket (J1)</b> — Host commands, encoder returns and driver diagnostics.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Monitor socket (J2)</b> — Motor current, supply voltage, overcurrent status and latch reset.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Power input (J3)</b> — Keyed XT30 power input. Contact 1 is ground and contact 2 is positive.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Motor output (J4)</b> — Default screw-terminal motor output. Pin 1 is MOTOR A.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Encoder (J5)</b> — 5 V, ground, raw encoder A and raw encoder B.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Screw-terminal power option (J6)</b> — Populate in place of J3.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>XT30 motor option (J7)</b> — Populate in place of J4.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Braking resistor (J8)</b> — Connector for the external resistor that absorbs returned motor energy.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Rail lights</b> — Red host 5 V and yellow protected motor supply.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Command lights</b> — Buffered direction A, direction B and PWM activity.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Fault lights</b> — Bridge, input, over-voltage, reverse and encoder-supply faults.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Overcurrent trimmer (RV1)</b> — Set and measure the trip threshold before driving a motor.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Motor bridge (U1)</b> — <a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/vnh5019a.pdf">VNH5019A-E</a> motor driver and current measurement.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Cable ties</b> — One tie pair to each side for motor and power cable strain relief.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### J1: command socket and J2: monitor socket

With the two sockets at the top of the board, contact 1 is the leftmost contact in the row nearest the lights. The odd-numbered contacts share that row. The even-numbered contacts sit closer to the board edge. Align the cable key with the notch facing the lights.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll">
    <svg viewBox="0 0 380 160" role="img" aria-labelledby="hbridge-host-pinout">
      <title id="hbridge-host-pinout">Component-side contact orientation of both host sockets</title>
      <rect x="1" y="1" width="378" height="158" rx="8" fill="#22252a"/>
      <text x="190" y="27" text-anchor="middle" fill="#f3f5f7" font-size="15">North edge of board</text>
      <path d="M56 50H324V115H211V105H169V115H56Z" fill="#34393f" stroke="#828b95" stroke-width="2"/>
      <g fill="#f3d37b" font-size="16" font-family="monospace" text-anchor="middle">
        <text x="92" y="76">2</text><text x="141" y="76">4</text><text x="190" y="76">6</text><text x="239" y="76">8</text><text x="288" y="76">10</text>
        <text x="92" y="100" font-weight="700">1</text><text x="141" y="100">3</text><text x="190" y="100">5</text><text x="239" y="100">7</text><text x="288" y="100">9</text>
      </g>
      <text x="190" y="140" text-anchor="middle" fill="#f3f5f7" font-size="15">Key notch · indicator side</text>
    </svg>
  </div>
  <figcaption>Contact numbering on both host sockets, viewed from the component side.</figcaption>
</figure>
{:/nomarkdown}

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

### Power, motor, encoder and brake connectors

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Connector</th><th>Contact</th><th>Function</th></tr></thead>
  <tbody>
    <tr><td rowspan="2">XT30 power input (J3)</td><td>1</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-sig">VIN</span> motor supply positive</td></tr>
    <tr><td rowspan="2">Screw-terminal power input (J6)</td><td>1</td><td><span class="xb-pill xb-p-sig">VIN</span> motor supply positive</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td rowspan="2">J4 or J7 motor</td><td>1</td><td><span class="xb-pill xb-p-sig">MOTOR A</span></td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-sig">MOTOR B</span></td></tr>
    <tr><td rowspan="4">J5 encoder</td><td>1</td><td><span class="xb-pill xb-p-5v">ENC 5 V</span> encoder supply</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">ENC A</span> raw channel A</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">ENC B</span> raw channel B</td></tr>
    <tr><td rowspan="2">J8 braking resistor</td><td>1</td><td><span class="xb-pill xb-p-sig">VMOTOR</span> protected motor rail</td></tr>
    <tr><td>2</td><td>Switched return for the braking resistor</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Populate J3 (XT30PW-M) or J6 (5.08 mm screw terminal) for power. Populate J4 (5.08 mm screw terminal) or J7 (XT30PW-F) for the motor. On the XT30 power input, the upper contact is ground and the lower contact is positive. On the screw-terminal input, the upper terminal is positive and the lower terminal is ground. Check cable polarity with a meter against the board’s plus and minus marks before applying power. Match the encoder&rsquo;s supply and output levels to J5 before connecting it.

J5 contact 1 supplies protected 5 V to the encoder. Choose a single-ended encoder with 3.3 V-compatible A and B outputs, or use level translation. The two signal lines have their own input protection before the buffer, which sends 3.3 V logic back on J1 contacts 3 and 4. Check the encoder supply current against the host budget before connecting it.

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
    <tr><td>SJ1</td><td>Connects encoder 5&nbsp;V to the optional channel A pull-up position R21</td><td>Open</td></tr>
    <tr><td>SJ2</td><td>Connects encoder 5&nbsp;V to the optional channel B pull-up position R22</td><td>Open</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

R21 and R22 are unpopulated in the default parts list. Closing SJ1 or SJ2 alone does not add a pull-up. Leave both links open for a 3.3 V push-pull encoder. For open-drain outputs, use a pull-up to a compatible logic rail.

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

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Scroll the motor and encoder wiring diagram">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1130 704" role="img" aria-labelledby="hbridge-hookup-title" style="min-width:42rem">
  <title id="hbridge-hookup-title">Brushed motor, quadrature encoder and separate motor supply on a Smoothieboard V2 Prime</title>
  <desc>Advanced H-bridge v41 default assembly. Embedded board PNG SHA-256 74c3baf78db484f7f577415c281ab6b7aa0ece15e3eb79115b0e5230f6de8d7f.</desc>
  <rect x="0" y="0" width="100%" height="100%" rx="3" fill="#202020"/>
  <image x="37" y="136" width="280" height="279.99999999999994" href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp"/>
  <image x="430" y="126" width="376" height="271.55555555555554" href="/images/extensions/advanced-h-bridge-encoder-board/default-assembly-diagram.png"/>
  <text x="177" y="116" font-size="19" font-weight="600" text-anchor="middle" fill="#ededed">Smoothieboard V2 Prime</text>
  <text x="620" y="70" font-size="19" font-weight="600" text-anchor="middle" fill="#ededed">Advanced H-bridge</text>
  <path d="M170.77,288.84L345,288.84L345,95L550.11,95L550.11,152.11" stroke="#807f99" stroke-linejoin="round" stroke-width="12" fill="none"/>
  <path d="M170.77,288.84L345,288.84L345,95L550.11,95L550.11,152.11" stroke="#ede4f0" stroke-linejoin="round" stroke-width="7" fill="none"/>
  <path d="M170.77,288.84L345,288.84L345,95L550.11,95L550.11,152.11" stroke="#b55c59" stroke-linejoin="round" stroke-width="1.4" fill="none"/>
  <circle cx="170.77" cy="288.84" r="5" stroke="#ffffff" stroke-width="2" fill="#bc5552"/>
  <circle cx="550.11" cy="159.42" r="5" stroke="#ffffff" stroke-width="2" fill="#bc5552"/>
  <text x="428" y="78" font-size="15" font-weight="600" text-anchor="middle" fill="#ededed">J37 → J1</text>
  <text x="156" y="616" font-size="18" font-weight="600" text-anchor="middle" fill="#ededed">12 V motor supply</text>
  <g aria-label="Generic 12 volt DC power brick with a two-terminal output adapter">
    <path d="M51 483H35q-7 0 -7 8v11" fill="none" stroke="#9a9a9a" stroke-width="4"/>
    <rect x="51" y="446" width="160" height="57" rx="8" fill="#262626" stroke="#a2a2a2" stroke-width="2"/>
    <path d="M58 456v37" stroke="#555" stroke-width="2"/>
    <path d="M62 456v37" stroke="#555" stroke-width="2"/>
    <path d="M66 456v37" stroke="#555" stroke-width="2"/>
    <text x="135" y="480" fill="#e5e5e5" font-family="sans-serif" text-anchor="middle" font-size="17">12 V DC</text>
    <path d="M211 476h12v29H185v19" fill="none" stroke="#a4a4a4" stroke-width="4"/>
    <rect x="150" y="522" width="91" height="29" rx="3" fill="#33443a" stroke="#99a49b"/>
    <circle cx="167" cy="537" r="7" fill="#b7bec4" stroke="#161616"/>
    <text x="167" y="517" fill="#ededed" font-family="sans-serif" text-anchor="middle" font-size="17">−</text>
    <circle cx="224" cy="537" r="7" fill="#c46b55" stroke="#161616"/>
    <text x="224" y="517" fill="#ededed" font-family="sans-serif" text-anchor="middle" font-size="17">+</text>
  </g>
  <path d="M434.0 256.56L378.0 256.56L378.0 560.0L224.0 560.0L224.0 537.0" fill="none" stroke="#b64d37" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="434.00" cy="230.44" r="4" fill="#b64d37" stroke="#fff"/>
  <path d="M434.0 230.44L353.0 230.44L353.0 575.0L167.0 575.0L167.0 537.0" fill="none" stroke="#aeb5bb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="434.00" cy="256.56" r="4" fill="#303744" stroke="#fff"/>
  <text x="367" y="629" font-size="15" font-weight="600" text-anchor="middle" fill="#ededed">J3 contact 2 positive · 1 ground</text>
  <rect x="242" y="554" width="38" height="12" rx="3" fill="#fff4e6" stroke="#b64d37" stroke-width="2"/>
  <text x="261" y="544" font-size="14" font-weight="600" text-anchor="middle" fill="#ededed">Fuse</text>
  <g transform="translate(905 235)" stroke-width="3">
    <path d="M18 18h123l15 22v70l-15 18H18Z" fill="#89939f" stroke="#55606a"/>
    <ellipse cx="20" cy="73" rx="18" ry="55" fill="#abb4be" stroke="#5b6772"/>
    <ellipse cx="145" cy="73" rx="15" ry="50" fill="#59636b" stroke="#46515b"/>
    <path d="M145 63h34v20h-34" fill="#b5bec8" stroke="#646e78"/>
    <rect x="2" y="43" width="28" height="61" rx="7" fill="#23303b" stroke="#111d26"/>
  </g>
  <text x="991" y="215" font-size="18" font-weight="600" text-anchor="middle" fill="#ededed">Brushed DC motor</text>
  <path d="M799.0 319.22L857.0 319.22L857.0 283.0L907.0 283.0" fill="none" stroke="#b64d37" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="799.00" cy="319.22" r="4" fill="#b64d37" stroke="#fff"/>
  <path d="M799.0 292.69L857.0 292.69L857.0 263.0L907.0 263.0" fill="none" stroke="#aeb5bb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="799.00" cy="292.69" r="4" fill="#303744" stroke="#fff"/>
  <text x="882" y="375" font-size="15" font-weight="600" text-anchor="middle" fill="#ededed">J4 · 1 A · 2 B</text>
  <g transform="translate(904 454)">
    <rect x="0" y="0" width="139" height="115" rx="10" fill="#2b3640" stroke="#162733" stroke-width="3"/>
    <circle cx="76" cy="55" r="34" fill="#76838f" stroke="#a5adb4" stroke-width="3"/>
    <circle cx="76" cy="55" r="16" fill="#273541" stroke="#b1bdc9" stroke-width="4"/>
    <rect x="-9" y="18" width="12" height="77" rx="3" fill="#ede4cd" stroke="#7d756b" stroke-width="2"/>
  </g>
  <text x="974" y="594" font-size="18" font-weight="600" text-anchor="middle" fill="#ededed">Motor-shaft encoder</text>
  <path d="M571.0 375.62L571.0 433.0L780.0 433.0L780.0 480.0L896.0 480.0" fill="none" stroke="#b64d37" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="571.00" cy="375.62" r="4" fill="#b64d37" stroke="#fff"/>
  <path d="M584.06 375.62L584.06 451.0L800.0 451.0L800.0 494.0L896.0 494.0" fill="none" stroke="#aeb5bb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="584.06" cy="375.62" r="4" fill="#303744" stroke="#fff"/>
  <path d="M597.11 375.62L597.11 469.0L820.0 469.0L820.0 508.0L896.0 508.0" fill="none" stroke="#5b8465" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="597.11" cy="375.62" r="4" fill="#5b8465" stroke="#fff"/>
  <path d="M610.17 375.62L610.17 487.0L840.0 487.0L840.0 522.0L896.0 522.0" fill="none" stroke="#3d659e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="610.17" cy="375.62" r="4" fill="#3d659e" stroke="#fff"/>
  <text x="650" y="589" font-size="15" font-weight="600" text-anchor="middle" fill="#ededed">J5 · 1 encoder 5 V · 2 ground · 3 A · 4 B</text>
  <text x="564" y="670" font-size="16" font-weight="600" text-anchor="middle" fill="#ededed">Verify encoder voltage and direction before applying motor power. Map the separate J2 monitor harness by signal.</text>
</svg>
  </div>
  <figcaption>Prime J37 sends commands to J1. The fused motor supply goes to J3, the motor to J4, and its encoder to J5.</figcaption>
</figure>
{:/nomarkdown}

Connect Prime G_F (J37) to J1 with a straight keyed cable. Route J2 through an individually mapped harness. Choose ADC-capable Prime contacts for J2 contacts 3 and 5, a digital input for contact 4 and a digital output for contact 6. Check both analogue signals against the ADC input range before connecting them. Leave contacts 7–9 unused and connect contact 10 to the host ground. Verify rails and firmware pin assignments before connecting either harness. The motor uses its own fused supply.

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Tell the connectors apart</h3>
    <p>With all power removed, identify the fitted motor supply input (J3 or J6) and motor output (J4 or J7). Never connect a supply to a motor output.</p>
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
    <p>Return INA, INB and PWM to low before testing reset. The idle detector gates the reset pulse, so the bench configuration&rsquo;s INA-high startup state must be cleared before testing rearm. Keep the motor disconnected while checking the latch and its status output.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  If your intended use for this board is not fully supported by Smoothieware, or the firmware support or instructions here are incomplete or unclear, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>. Include the board name, firmware version and what you want to do.
</sl-alert>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>A closed-loop motor axis with current limiting and fault handling</td><td>None in SmoothieV2</td><td>Not supported</td></tr>
    <tr><td>Check command signal wiring</td><td><a href="/switch">Switch</a></td><td>Bench example below with motor power disconnected</td></tr>
    <tr><td>Turn a fixed-direction fan on above a temperature</td><td>TemperatureSwitch and Switch</td><td>Temperature-controlled command example below</td></tr>
    <tr><td>Reverse the fan automatically</td><td>External motor controller or state machine</td><td>Turn PWM off, wait for the shaft to stop, change direction, then restart while monitoring the driver</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

You can check the command pins with SmoothieV2. To control a motor using the encoder, you need a controller that reads the encoder and the fault lines and sets direction and PWM together. It also needs to read the current after the PWM signal has settled and handle a latched fault. Keep the hardware latch in place. The rotary-encoder module reads a handwheel, and the temperature control module runs a heater. Neither can do this job.

### Check the three command lines on a Prime

For a Smoothieboard V2 Prime, connect its G_F header to J1 with a straight keyed cable. G_F contacts 5, 6 and 9 are PA4 (INA), PG0 (INB) and PJ2 (PWM). Reserve all three pins in the firmware configuration. With the motor supply disconnected, use a meter or scope to check that INA starts high, INB stays low, and PWM starts low and follows M700 and M701. The example uses full-on and full-off digital commands for one fixed direction.

```ini
[switch]
bridge_ina.enable         = true
bridge_ina.output_pin     = PA4
bridge_ina.output_type    = digital
bridge_ina.input_on_command  = M702
bridge_ina.input_off_command = M703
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

Merge the entries into your existing section and use unused command numbers. With motor power disconnected and TemperatureSwitch disabled, use <mcode>M701</mcode> to clear PWM and <mcode>M703</mcode> to clear INA. Verify that INB is also low before testing reset. Check power sequencing, diagnostics, the current latch and the halt state before applying motor power. The commands can exercise signal wiring, and the hardware cutoff stays in the drive path.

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

The two polling values are in seconds. The fan request turns on at or above 45&nbsp;°C and turns off below it. Keep the motor supply disconnected while checking the PWM command LED by warming and cooling the configured sensor. The level trigger has one threshold. A reading that oscillates around it can cycle the command.

Use the manual <mcode>M700</mcode> and <mcode>M701</mcode> commands for the bench check with TemperatureSwitch disabled. When TemperatureSwitch is active, it sends a new request only when its temperature state changes. A manual override can persist until the next threshold crossing.

### Reversible ventilation with a separate controller

Use a brushed fan rated for both directions and a controller that owns INA, INB and PWM, reads the encoder and monitors the board’s fault output. A temperature band can request intake below its lower threshold and exhaust above its upper threshold. Between thresholds, retain the previous request to avoid repeated reversals. Select the thresholds for the installation and confirm which motor direction produces each airflow.

On a direction change, remove PWM and wait for measured shaft speed to reach zero. Then select the other direction and ramp the drive while monitoring current. Check the returned energy during each stop and keep the hardware overcurrent latch in the drive path. On a fault or invalid temperature reading, leave PWM disabled. Test both transitions with the motor supply disconnected before commissioning the fan. SmoothieV2’s TemperatureSwitch can exercise a single fixed-direction command as shown above. The separate controller implements the stop and reversal sequence.

## How it works {#how-it-works}

The fused supply enters at J3 or J6. The <a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/ltc4368.pdf">LTC4368</a> input stage drives two back-to-back MOSFETs, QF4 and QF5, and senses supply current through RF5. The <a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/vnh5019a.pdf">VNH5019A-E</a> drives the motor on J4 or J7.

The <a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/tlv9062.pdf">TLV9062</a> conditions the bridge current-sense output. The <a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/tlv7041.pdf">TLV7041</a> compares that signal with the trimmer reference. When the comparator trips, the latch holds the fault and the logic gates block the PWM. Check the trip timing, reset and power sequence before connecting the motor.

J1 carries the direction and PWM commands, both bridge diagnostics and conditioned encoder channels. J2 exposes the current and supply monitor signals, overcurrent status and reset. The [schematic download](#downloads) shows how the protection and control paths connect.

## Mechanical layout and braking {#mechanical-layout-and-braking}

The outline measures 70 × 50 mm, with four corner holes on a 60 × 40 mm grid. The two keyed Gadgeteer sockets sit end to end along the top. Both motor power and motor output have a horizontal XT30 and a 5.08 mm screw-terminal option. Fit one connector per group. Tie holes provide cable restraint near the field connections. Check enclosure clearance for the solder tails behind the alternative connector pads. Front lights show the 5 V rail, motor rail, command inputs and fault state.

A <a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/tlv1701.pdf">TLV1701</a> comparator senses the rail voltage and a <a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/ucc27511a.pdf">UCC27511A</a> gate driver controls the MOSFET that switches the external braking resistor connected to J8. Contact 1 carries the protected motor rail and contact 2 is the switched return. It is intended to work even if the controller loses power. In an ideal first-turn-on simulation with an 800 µF capacitor, a 13.2 V starting rail and 5 A of returned current, an assumed 50 µs response gives a 15.398 V peak. The assumed 100 µs response exceeds the 15.5 V screening ceiling at 15.710 V. The current path layout, actual switching delays, resistor pulse energy and loss-of-supply behavior still require qualification.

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
    <tr><td>Motor does not turn</td><td>Supply at the fitted input (J3 or J6), the PWM and direction lines, the diagnostic lines, and whether the overcurrent latch has tripped.</td></tr>
    <tr><td>Bridge fault light on</td><td>Check the motor, wiring and trimmer setting. Clear the cause, bring INA, INB and PWM low, then pulse reset on J2 contact 6. Check that the fault indication clears before requesting motion.</td></tr>
    <tr><td>Encoder reads nothing</td><td>J5 supply and wiring, the pull-up links SJ1 and SJ2 for an open-collector encoder, and the encoder&rsquo;s output level.</td></tr>
    <tr><td>Everything dark with supply connected</td><td>The 8&nbsp;A fuse, the polarity of the fitted power input, and the supply fault lights.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/).

## Downloads {#downloads}

Open the schematic on the sheet you need.

1. [Main circuit](/images/extensions/advanced-h-bridge-encoder-board/schematic.pdf#page=1)
2. [Power and motor connector options](/images/extensions/advanced-h-bridge-encoder-board/schematic.pdf#page=2)
3. [Rail indicators](/images/extensions/advanced-h-bridge-encoder-board/schematic.pdf#page=3)
4. [Command indicators](/images/extensions/advanced-h-bridge-encoder-board/schematic.pdf#page=4)
5. [Braking shunt](/images/extensions/advanced-h-bridge-encoder-board/schematic.pdf#page=5)
6. [Encoder supply](/images/extensions/advanced-h-bridge-encoder-board/schematic.pdf#page=6)
7. [Motor supply protection](/images/extensions/advanced-h-bridge-encoder-board/schematic.pdf#page=7)
8. [Motor voltage and current monitoring](/images/extensions/advanced-h-bridge-encoder-board/schematic.pdf#page=8)

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/advanced-h-bridge-encoder-board/schematic.pdf">Schematic (PDF)</a></td><td>Eight sheets covering the driver, wiring, indicators and protection circuits.</td></tr>
    <tr><td><a href="/images/extensions/advanced-h-bridge-encoder-board/prime-motor-encoder-hookup.png">Motor and encoder wiring (PNG)</a></td><td>Printable copy of the Prime, motor supply, driver, motor and encoder wiring.</td></tr>
    <tr><td><a href="/images/extensions/advanced-h-bridge-encoder-board/bom.csv">Parts list (CSV)</a></td><td>Every component with its value and footprint</td></tr>
    <tr><td><a href="/images/extensions/advanced-h-bridge-encoder-board/default-assembly-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page, at full resolution</td></tr>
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
    <tr><td>Motor supply</td><td>J3 or J6</td><td>10.8 V</td><td>12 V</td><td>13.2 V</td><td>Design value</td></tr>
    <tr><td>Motor current, continuous</td><td>J4 or J7</td><td>—</td><td>—</td><td>5 A</td><td>Design target. Thermal and current qualification pending.</td></tr>
    <tr><td>PWM frequency</td><td>J1 contact 9</td><td>—</td><td>—</td><td>20 kHz</td><td>Design value and board silk</td></tr>
    <tr><td>Fuse</td><td>Motor supply lead</td><td>—</td><td>8 A</td><td>—</td><td>Board silk; no fuse is fitted on the board</td></tr>
    <tr><td>Current sense resistor</td><td>RF5</td><td>—</td><td>6.2 m&Omega;, 1&nbsp;%, 2 W</td><td>—</td><td>Parts list</td></tr>
    <tr><td>Bulk capacitor, surge diode</td><td>C1, D1</td><td>—</td><td>1000 &micro;F, SMBJ15A</td><td>—</td><td>Parts list</td></tr>
    <tr><td>Logic supply</td><td>J1, J2 contact 1</td><td>—</td><td>3.3 V</td><td>—</td><td>Host supply</td></tr>
    <tr><td>Motor rail monitor</td><td>J2 contact 5</td><td>2.30 V</td><td>2.55 V</td><td>2.81 V</td><td>Calculated for the 10.8–13.2 V motor rail with the 100 kΩ / 27 kΩ divider. The buffer may saturate near its 3.3 V supply during a surge.</td></tr>
    <tr><td>Motor current monitor at 5 A</td><td>J2 contact 3</td><td>1.30 V</td><td>1.88 V</td><td>2.81 V</td><td>Calculated from the component sense-ratio spread. Calibrate on hardware and sample during settled drive intervals.</td></tr>
    <tr><td>Encoder levels</td><td>J5</td><td>—</td><td>—</td><td>—</td><td>Match to the encoder before connecting</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Prime headers

With the power off, check your cable against the numbered contacts on the Prime pinout. Check which contacts carry power before you plug it in. If you share a pin map, include the Prime board revision.

See all boards on the [extension boards](/extension-boards) page.

## Appendix: datasheets {#datasheets}

Select a first-page preview to open its datasheet.

{::nomarkdown}
<div class="xb-cards">
<figure class="xb-card"><a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/vnh5019a.pdf"><img width="145" loading="lazy" src="/images/extensions/advanced-h-bridge-encoder-board/datasheets/vnh5019a-first-page.png" alt="First page of the VNH5019A-E datasheet"><b>VNH5019A-E datasheet</b></a><figcaption>Automotive fully integrated H-bridge motor driver. STMicroelectronics, 38 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/ltc4368.pdf"><img width="145" loading="lazy" src="/images/extensions/advanced-h-bridge-encoder-board/datasheets/ltc4368-first-page.png" alt="First page of the LTC4368 datasheet"><b>LTC4368 datasheet</b></a><figcaption>UV/OV and reverse protection controller with bidirectional circuit breaker. Analog Devices, 22 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/tlv9062.pdf"><img width="145" loading="lazy" src="/images/extensions/advanced-h-bridge-encoder-board/datasheets/tlv9062-first-page.png" alt="First page of the TLV9062 datasheet"><b>TLV9062 datasheet</b></a><figcaption>TLV906x/TLV906xS operational amplifiers. Texas Instruments, 99 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/tlv7041.pdf"><img width="145" loading="lazy" src="/images/extensions/advanced-h-bridge-encoder-board/datasheets/tlv7041-first-page.png" alt="First page of the TLV7041 datasheet"><b>TLV7041 datasheet</b></a><figcaption>TLV703x and TLV704x nanopower comparators. Texas Instruments, 72 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/tlv1701.pdf"><img width="145" loading="lazy" src="/images/extensions/advanced-h-bridge-encoder-board/datasheets/tlv1701-first-page.png" alt="First page of the TLV1701 datasheet"><b>TLV1701 datasheet</b></a><figcaption>TLV170x micropower comparators. Texas Instruments, 39 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/advanced-h-bridge-encoder-board/datasheets/ucc27511a.pdf"><img width="145" loading="lazy" src="/images/extensions/advanced-h-bridge-encoder-board/datasheets/ucc27511a-first-page.png" alt="First page of the UCC27511A datasheet"><b>UCC27511A datasheet</b></a><figcaption>Single-channel high-speed low-side gate driver. Texas Instruments, 36 pages.</figcaption></figure>
</div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

An idealized brake simulation started the protected motor rail at 13.2&nbsp;V with 800&nbsp;µF of capacitance, then injected 5&nbsp;A to represent regeneration. The model switched in a 2.835&nbsp;Ω braking resistor after the bus crossed 15.085&nbsp;V. The delay was an input to the model.

| Assumed turn-on delay | Simulated rail peak | Against the 15.5 V screening ceiling |
| --- | --- | --- |
| 50 µs | 15.40 V | 0.10 V below |
| 100 µs | 15.71 V | 0.21 V above |

The comparison shows how a slower turn-on can push the rail above the screening ceiling. It covers the first braking pulse with an ideal switch. Real comparator and gate-drive delays, wiring inductance, capacitor ESR, repeated braking and resistor heating need hardware measurements.
