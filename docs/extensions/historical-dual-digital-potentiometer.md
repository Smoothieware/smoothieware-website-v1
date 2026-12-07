---
layout: default
title: "Dual-device I2C digital potentiometer"
description: "Two MCP44X1 digital potentiometers on I2C: pinout, addresses straps and limits."
permalink: /extensions/historical-dual-digital-potentiometer
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Analog</p>
    <span id="historical-dual-digital-potentiometer"></span>
    <p class="xb-lead">Two MCP44X1-family digital potentiometers on an I2C bus give eight adjustable setpoint voltages.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#how-it-works">How it works</a>
      <a class="xb-btn" href="#downloads">Downloads</a>
    </div>
  </div>
  <figure>
    <img src="https://assets.smoothieware.org/images/extensions/historical-dual-digital-potentiometer/historical-dual-digital-potentiometer-diagram.png" alt="Top view of the Dual-device I2C digital potentiometer board">
    <figcaption>Top view drawn from the original board file. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>2</b><span>potentiometer ICs</span></div>
  <div class="xb-stat"><b>8</b><span>wiper outputs</span></div>
  <div class="xb-stat"><b>I2C</b><span>control</span></div>
  <div class="xb-stat"><b>3.3 V</b><span>reference</span></div>
  <div class="xb-stat"><b>50 × 50 mm</b><span>board size</span></div>
  <div class="xb-stat"><b>1.1 kΩ</b><span>effective pull-ups</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Check the fitted chip and the output you need before use.</b> The schematic and board file disagree on some output nets, and only the eight wipers are brought out: the potentiometers share one 3.3 V reference. This is a design by Chris Cecil, not a current Smoothieware board.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  
  <tbody>
    <tr><td>Function</td><td>Eight adjustable voltage setpoints</td></tr>
    <tr><td>Chips</td><td>Two MCP44X1 family (resolution and resistance depend on the fitted part)</td></tr>
    <tr><td>Host headers</td><td>J1, J4: ten contacts</td></tr>
    <tr><td>I2C connectors</td><td>J2, J3: four contacts</td></tr>
    <tr><td>Outputs</td><td>J5–J12: ground and wiper</td></tr>
    <tr><td>Size</td><td>50 × 50 mm</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Board tour {#tour}

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view">
    <div class="xb-tour-stage">
      <img src="https://assets.smoothieware.org/images/extensions/historical-dual-digital-potentiometer/historical-dual-digital-potentiometer-diagram.png" alt="Annotated top view of the Dual-device I2C digital potentiometer board">
      <a class="xb-mk" href="#tour-1" style="left:29.1%;top:65.9%" aria-label="1: Host header J1">1<span class="xb-pop"><b>Host header J1</b> — Supplies, spare signals and I2C.</span></a>
      <a class="xb-mk" href="#tour-2" style="left:58.8%;top:93.4%" aria-label="2: I2C connector J2">2<span class="xb-pop"><b>I2C connector J2</b> — Ground, 3.3 V, SDA, SCL; J3 is the same.</span></a>
      <a class="xb-mk" href="#tour-3" style="left:53.1%;top:68.2%" aria-label="3: IC1">3<span class="xb-pop"><b>IC1</b> — Drives J5–J8.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:53.3%;top:32.2%" aria-label="4: IC2">4<span class="xb-pop"><b>IC2</b> — Drives J9–J12.</span></a>
      <a class="xb-mk" href="#tour-5" style="left:76.3%;top:63.4%" aria-label="5: Wiper outputs">5<span class="xb-pop"><b>Wiper outputs</b> — J5–J12, two contacts each.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-6" style="left:9.0%;top:27.7%" aria-label="6: Connector J4">6<span class="xb-pop"><b>Connector J4</b> — Connector J4. Connects to <code>+3V3</code>, <code>+5V</code>, <code>P3</code>, <code>P4</code>, <code>P5</code> and more.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:76.3%;top:77.0%" aria-label="7: Connector J6">7<span class="xb-pop"><b>Connector J6</b> — Connector J6. Connects to <code>GND</code>, <code>P1W1</code>.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:54.4%;top:79.4%" aria-label="8: Resistor R1">8<span class="xb-pop"><b>Resistor R1</b> — Resistor R1, marked <code>2.2k</code> in the board file. Connects to <code>I2C_SDA</code>, <code>+3V3</code>.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list" start="1">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Host header J1</b> — Supplies, spare signals and I2C.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>I2C connector J2</b> — Ground, 3.3 V, SDA, SCL; J3 is the same.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>IC1</b> — Drives J5–J8.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>IC2</b> — Drives J9–J12.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Wiper outputs</b> — J5–J12, two contacts each.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Connector J4</b> — Connector J4. Connects to <code>+3V3</code>, <code>+5V</code>, <code>P3</code>, <code>P4</code>, <code>P5</code> and more.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Connector J6</b> — Connector J6. Connects to <code>GND</code>, <code>P1W1</code>.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Resistor R1</b> — Resistor R1, marked <code>2.2k</code> in the board file. Connects to <code>I2C_SDA</code>, <code>+3V3</code>.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

<span id="connect-and-try-it"></span>

### Host headers J1 and J4

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>J1 contact</th><th>Connected to</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><code>+3V3</code></td></tr>
    <tr><td>2</td><td><code>+5V</code></td></tr>
    <tr><td>3</td><td><code>P3</code></td></tr>
    <tr><td>4</td><td><code>P4</code></td></tr>
    <tr><td>5</td><td><code>P5</code></td></tr>
    <tr><td>6</td><td><code>P6</code></td></tr>
    <tr><td>7</td><td><code>P7</code></td></tr>
    <tr><td>8</td><td><code>I2C_SDA</code></td></tr>
    <tr><td>9</td><td><code>I2C_SCL</code></td></tr>
    <tr><td>10</td><td><code>GND</code></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### I2C connectors J2 and J3

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>J2 contact</th><th>Connected to</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><code>GND</code></td></tr>
    <tr><td>2</td><td><code>+3V3</code></td></tr>
    <tr><td>3</td><td><code>I2C_SDA</code></td></tr>
    <tr><td>4</td><td><code>I2C_SCL</code></td></tr>
    <tr><td>MP</td><td>not connected</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

J5–J8 carry IC1 wipers 0–3 and J9–J12 IC2 wipers 0–3: contact 1 ground, contact 2 wiper. The design files label one pin-function and net name inconsistently (P3A and P0A), so verify output order with a meter.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>Digipot board</b><span>Built from the design files</span></div>
  <div class="xb-card"><b>I2C leads</b><span>3.3 V, ground, SDA, SCL</span></div>
  <div class="xb-card"><b>Multimeter</b><span>To confirm each output</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

Check the [pinout](#pinout) for the supply, I2C lines and wiper outputs before you wire the board.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Wiring">
  <svg viewBox="0 0 1000 472" role="img" aria-labelledby="xb-historical-dual-digital-potentiometer-wire"><title id="xb-historical-dual-digital-potentiometer-wire">Wiring: J2 contact 1 to GND; J2 contact 2 to +3V3; J2 contact 3 to I2C_SDA; J2 contact 4 to I2C_SCL.</title><image href="https://assets.smoothieware.org/images/extensions/historical-dual-digital-potentiometer/historical-dual-digital-potentiometer-diagram.png" x="385" y="14" width="230" height="230"/><circle cx="518" cy="219" r="17" fill="none" stroke="#ffcc33" stroke-width="3"/><rect x="499" y="238" width="38" height="19" rx="9" fill="#ffcc33" stroke="#ffcc33" stroke-width="1.5"/><text x="518" y="252" text-anchor="middle" font-size="13" font-weight="700" fill="#111">J2</text><text x="130" y="292" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">J2 on this board</text><text x="870" y="292" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">I2C host</text><rect x="700" y="304" width="270" height="150" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="815" y="329" width="130" height="100" rx="8" fill="#20365c" stroke="#7fa6e0" stroke-width="1.5"/><rect x="858" y="359" width="44" height="40" rx="3" fill="#171717" stroke="#939393" stroke-width="1.5"/><circle cx="828" cy="345" r="4" fill="#d9b45a" stroke="#0d0f12" stroke-width="1.5"/><circle cx="828" cy="362" r="4" fill="#d9b45a" stroke="#0d0f12" stroke-width="1.5"/><circle cx="828" cy="379" r="4" fill="#d9b45a" stroke="#0d0f12" stroke-width="1.5"/><circle cx="828" cy="396" r="4" fill="#d9b45a" stroke="#0d0f12" stroke-width="1.5"/><circle cx="828" cy="413" r="4" fill="#d9b45a" stroke="#0d0f12" stroke-width="1.5"/><circle cx="930" cy="343" r="6" fill="#0d0f12" stroke="#c9c9c9" stroke-width="1.5"/><circle cx="930" cy="415" r="6" fill="#0d0f12" stroke="#c9c9c9" stroke-width="1.5"/><rect x="908" y="373" width="18" height="10" rx="1" fill="#c9a66b" stroke="#c9a66b" stroke-width="1.5"/><rect x="30" y="304" width="200" height="150" rx="8" fill="#2f2f2f" stroke="#a1a1a1" stroke-width="1.5"/><path d="M230 334.0H700" fill="none" stroke="#939393" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="334" r="5" fill="#939393" stroke="#fff" stroke-width="1.5"/><circle cx="700" cy="334" r="5" fill="#939393" stroke="#fff" stroke-width="1.5"/><text x="216" y="339" text-anchor="end" font-size="14" fill="#eaeaea">  1</text><text x="712" y="339" text-anchor="start" font-size="13" fill="#eaeaea">GND</text><rect x="340" y="323" width="220" height="22" rx="11" fill="#939393" stroke="#939393" stroke-width="1.5"/><text x="450" y="339" text-anchor="middle" font-size="13" font-weight="700" fill="#111">1: GND</text><path d="M230 364.0H700" fill="none" stroke="#d92d2d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="364" r="5" fill="#d92d2d" stroke="#fff" stroke-width="1.5"/><circle cx="700" cy="364" r="5" fill="#d92d2d" stroke="#fff" stroke-width="1.5"/><text x="216" y="369" text-anchor="end" font-size="14" fill="#eaeaea">  2</text><text x="712" y="369" text-anchor="start" font-size="13" fill="#eaeaea">+3V3</text><rect x="340" y="353" width="220" height="22" rx="11" fill="#d92d2d" stroke="#d92d2d" stroke-width="1.5"/><text x="450" y="369" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">2: +3V3</text><path d="M230 394.0H700" fill="none" stroke="#2f7fe0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="394" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><circle cx="700" cy="394" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><text x="216" y="399" text-anchor="end" font-size="14" fill="#eaeaea">  3</text><text x="712" y="399" text-anchor="start" font-size="13" fill="#eaeaea">I2C_SDA</text><rect x="340" y="383" width="220" height="22" rx="11" fill="#2f7fe0" stroke="#2f7fe0" stroke-width="1.5"/><text x="450" y="399" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">3: I2C_SDA</text><path d="M230 424.0H700" fill="none" stroke="#2f7fe0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="424" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><circle cx="700" cy="424" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><text x="216" y="429" text-anchor="end" font-size="14" fill="#eaeaea">  4</text><text x="712" y="429" text-anchor="start" font-size="13" fill="#eaeaea">I2C_SCL</text><rect x="340" y="413" width="220" height="22" rx="11" fill="#2f7fe0" stroke="#2f7fe0" stroke-width="1.5"/><text x="450" y="429" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">4: I2C_SCL</text></svg>
  </div>
  <figcaption>Wiring drawn from the original design files. Make connections with all power off. Equipment is drawn as a typical unit, not a specific model.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Check the contacts</h3>
    <p>With all power off, find contact 1 on each connector and check every wire against the <a href="#pinout">pinout</a>.</p>
  </li>
  <li class="xb-step">
    <h3>Set up and check</h3>
    <p>Check the wiper connections with a meter before attaching anything to the outputs. One of the pins has different labels in the design files.</p>
  </li>
  <li class="xb-step">
    <h3>Check with a meter</h3>
    <p>Check continuity with the power off. Check the supply voltages before connecting the board to the rest of the circuit.</p>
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

<span id="smoothieware-use"></span>

To change a wiper setting, your firmware needs to talk to the corresponding potentiometer over I2C. A Smoothieware configuration for this board still needs to be verified.

## How it works {#how-it-works}

Each chip has its four A terminals tied together and fed from 3.3 V through 33 kΩ (R3 for IC1, R7 for IC2); the B terminals go to ground. Each wiper therefore outputs a fraction of a shared reference. IC1 has address pins A0 and A1 tied to ground; IC2 has A0 at 3.3 V and A1 at ground. Both bus lines carry two 2.2 kΩ pull-ups each. See the [MCP44X1 datasheet](https://ww1.microchip.com/downloads/en/DeviceDoc/22265a.pdf).

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 270" role="img" aria-labelledby="xb-historical-dual-digital-potentiometer-path"><title id="xb-historical-dual-digital-potentiometer-path">Two-wire bus, 2.2 kΩ pull-ups then IC1 and IC2, different addresses then Wipers, fraction of the shared reference. 3.3 V then 33 kΩ per chip, R3, R7 then Four A terminals; B to ground.</title><rect x="46" y="14" width="280" height="112" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="186" y="65" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Two-wire bus</text><text x="186" y="85" text-anchor="middle" font-size="13" fill="#b3b3b3">2.2 kΩ pull-ups</text><rect x="360" y="14" width="280" height="112" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="500" y="65" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">IC1 and IC2</text><text x="500" y="85" text-anchor="middle" font-size="13" fill="#b3b3b3">different addresses</text><path d="M330.0 70H351.0" fill="none" stroke="#5fb3ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M349 63L358 70L349 77Z" fill="#5fb3ff"/><rect x="674" y="14" width="280" height="112" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="814" y="65" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Wipers</text><text x="814" y="85" text-anchor="middle" font-size="13" fill="#b3b3b3">fraction of the shared reference</text><path d="M644.0 70H665.0" fill="none" stroke="#5fb3ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M663 63L672 70L663 77Z" fill="#5fb3ff"/><rect x="46" y="142" width="280" height="112" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="186" y="193" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">3.3 V</text><text x="186" y="213" text-anchor="middle" font-size="13" fill="#b3b3b3"></text><rect x="360" y="142" width="280" height="112" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="500" y="193" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">33 kΩ per chip</text><text x="500" y="213" text-anchor="middle" font-size="13" fill="#b3b3b3">R3, R7</text><path d="M330.0 198H351.0" fill="none" stroke="#5fb3ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M349 191L358 198L349 205Z" fill="#5fb3ff"/><rect x="674" y="142" width="280" height="112" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="814" y="193" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Four A terminals; B to ground</text><text x="814" y="213" text-anchor="middle" font-size="13" fill="#b3b3b3"></text><path d="M644.0 198H665.0" fill="none" stroke="#5fb3ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M663 191L672 198L663 205Z" fill="#5fb3ff"/></svg>
  </div>
  <figcaption>How the signals pass through this board, one path per row.</figcaption>
</figure>
{:/nomarkdown}


## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Check</th></tr></thead>
  <tbody>
    <tr><td>Nothing responds</td><td>With power off, check continuity along each lead and board path against the pinout tables. Confirm which end of the connector is contact 1.</td></tr>
    <tr><td>No I2C answer</td><td>Check ground, 3.3 V, SDA and SCL, then scan for the two addresses of your fitted chip.</td></tr>
    <tr><td>Setpoints interact</td><td>All wipers of one chip share the 33 kΩ reference resistor, so loading one changes the others. Use high-impedance inputs.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting).

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="https://github.com/Ccecil/DualDigipot/tree/f0c2f72fed83810b2d6defd8ab13097b317a3a39">The upstream source</a></td><td>Design source</td></tr>
    <tr><td><a href="https://github.com/Ccecil/DualDigipot/blob/f0c2f72fed83810b2d6defd8ab13097b317a3a39/GDGT_Digipot.kicad_pcb">original circuit</a></td><td>Design source</td></tr>
    <tr><td><a href="https://github.com/Ccecil/DualDigipot">Ccecil upstream project</a></td><td>Design source</td></tr>
    <tr><td><a href="https://github.com/Ccecil/DualDigipot/blob/f0c2f72fed83810b2d6defd8ab13097b317a3a39/GDGT_Digipot.kicad_sch">Original GDGT_Digipot.kicad_sch</a></td><td>Design source</td></tr>
    <tr><td><a href="https://github.com/Ccecil/DualDigipot/blob/f0c2f72fed83810b2d6defd8ab13097b317a3a39/README.md">Original README.md</a></td><td>Design source</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Outline and holes from the original board file. Millimetres, seen from the component side.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-otentiometer-mount-t">
  <title id="xb-otentiometer-mount-t">Mounting drawing of the historical-dual-digital-potentiometer, component side: outline 50 by 50 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#b3b3b3">COMPONENT SIDE · millimetres</text>
  <rect x="310.0" y="78.0" width="340.0" height="340.0" rx="20.4" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/>
  <g stroke="#b3b3b3" stroke-width="1.2" fill="none"><path d="M310.0 56H650.0"/><path d="M310.0 50V62"/><path d="M650.0 50V62"/><path d="M676.0 78.0V418.0"/><path d="M670.0 78.0h12"/><path d="M670.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">50</text>
  <text x="688.0" y="253.0" font-size="15" font-weight="700" fill="#eaeaea">50</text>
  <circle cx="310.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="298.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M252.0 104.0h30" fill="none"/><path d="M286.0 104.0l-8 -4v8z"/><path d="M252.0 104.0v30" fill="none"/><path d="M252.0 138.0l-4 -8h8z"/></g>
  <text x="290.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="248.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="344.0" cy="112.0" r="10.9" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M329.1 112.0h29.8M344.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="333.1" y="142.9" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="616.0" cy="112.0" r="10.9" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M601.1 112.0h29.8M616.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="626.9" y="142.9" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">2</tspan>  45.00, 5.00</text>
  <circle cx="344.0" cy="384.0" r="10.9" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M329.1 384.0h29.8M344.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="333.1" y="363.1" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 45.00</text>
  <circle cx="616.0" cy="384.0" r="10.9" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M601.1 384.0h29.8M616.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="626.9" y="363.1" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">4</tspan>  45.00, 45.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#b3b3b3">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 50 × 50&nbsp;mm, corners rounded to a 3&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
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

Only what the design source states or the circuit fixes. Blank cells are not specified.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Voltage, current and temperature limits</td><td>Whole board</td><td>—</td><td>—</td><td>—</td><td>Not specified in the source</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Design source {#origin}

Designed by Chris Cecil: [original design files](https://github.com/Ccecil/DualDigipot/tree/f0c2f72fed83810b2d6defd8ab13097b317a3a39). It was drawn for the Smoothieboard V2 Gadgeteer era; check every connection against your own controller.
See all boards on the [extension boards](/extension-boards) page.
