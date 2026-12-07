---
layout: default
title: "ACS712 current sensor"
description: "A 20 A Hall-effect current sensor for 12 and 24 V DC circuits on a Gadgeteer analog socket: wiring on the Smoothieboard V2 Prime, voltage-monitor configuration, chaining, limits and files."
permalink: /extensions/acs712-current-sensor
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Sensors and inputs</p>
    <span id="acs712-current-sensor"></span>
    <p class="xb-lead">Put the sensor in one wire of a 12 or 24&nbsp;V DC circuit to see how much current it carries: a heated bed, the motor supply, a spindle or a fan. The load circuit stays separate from the signal side. On the Smoothieboard V2 Prime it plugs into header G_I, and Smoothieware V2 reads it as a voltage monitor.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#chaining">Chaining</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/acs712-current-sensor/acs712-current-sensor-assembly-diagram.png" alt="Top view of the current sensor board: two Gadgeteer sockets A IN and A CHAIN along the top edge, the sensor chip in the middle and a green two-way screw terminal on the bottom edge.">
    <figcaption>Top-view drawing of the board as delivered, screw terminal fitted.</figcaption>
  </figure>
</div>
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Firmware support.</strong> Smoothieware V2 can read this sensor from the console, but no module yet switches an output, raises an alarm or stops the machine on a current reading. If you have a use for this board that the firmware does not support, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>: the maintainer will implement it or help you implement it when it could serve others too, and possibly even otherwise.
</sl-alert>
<div class="xb-stats">
  <div class="xb-stat"><b>&plusmn;20 A</b><span>sensor range</span></div>
  <div class="xb-stat"><b>15 A</b><span>continuous design target</span></div>
  <div class="xb-stat"><b>30 V DC</b><span>maximum measured circuit</span></div>
  <div class="xb-stat"><b>50 mV/A</b><span>at the controller pin</span></div>
  <div class="xb-stat"><b>1.25 V</b><span>output at zero current</span></div>
  <div class="xb-stat"><b>50 &times; 40</b><span>millimetres, four M3 holes</span></div>
</div>
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>High current hazard.</strong> A loose terminal or thin wire can overheat and start a fire. Never connect mains or any circuit above 30&nbsp;V DC. Fuse the measured circuit at 15&nbsp;A or less, upstream of the board.
</sl-alert>
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  The reading is for watching and logging. Smoothieware does not act on it, so it is not overcurrent protection: keep the fuse in the circuit.
</sl-alert>

{:/nomarkdown}

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Measuring the current of a 12 or 24&nbsp;V DC load: a heated bed, the motor supply, a spindle, a fan or a pump</td></tr>
    <tr><td>Sensor</td><td><a href="https://assets.smoothieware.org/datasheets/21b345f7a98d3694/acs712.pdf">Allegro ACS712ELCTR-20A-T</a> Hall-effect sensor, 1.2&nbsp;m&Omega; current path, 100&nbsp;mV/A at its own output (96 to 104)</td></tr>
    <tr><td>Outputs</td><td>Contact 3: current signal. Contact 4: monitor of the 5&nbsp;V supply. Both halved by 10&nbsp;k&Omega; / 10&nbsp;k&Omega; resistors of 0.1&nbsp;%</td></tr>
    <tr><td>Signal at the controller</td><td>1.25&nbsp;V at zero current, 50&nbsp;mV/A, at a 5.00&nbsp;V supply; never above 2.753&nbsp;V, inside the 3.3&nbsp;V range of the Prime&rsquo;s analog inputs</td></tr>
    <tr><td>Response</td><td>Sensor filter about 2.5&nbsp;kHz; current output settles to 90&nbsp;% in about 0.115&nbsp;ms, supply monitor in about 1.15&nbsp;ms (calculated)</td></tr>
    <tr><td>Supply</td><td>4.5 to 5.5&nbsp;V from socket contact 2: about 10&nbsp;mA for the sensor, 13&nbsp;mA at most, plus about 1.4&nbsp;mA for the dividers and the light</td></tr>
    <tr><td>Connectors</td><td>Two-way 5&nbsp;mm screw terminal (Phoenix Contact MKDS 1,5/2-5,00) in series with one conductor, wire entry on the bottom edge; positions for a 2.54&nbsp;mm two-pin header behind it (not fitted); two Gadgeteer type A sockets, A IN and A CHAIN</td></tr>
    <tr><td>Controller header</td><td>Smoothieboard V2 Prime G_I: its contacts 3, 4 and 5 are analog inputs that Smoothieware V2 can read</td></tr>
    <tr><td>Firmware</td><td>Smoothieware V2 voltage monitor: reading from the console only</td></tr>
    <tr><td>Light</td><td>Red 5V POWER</td></tr>
    <tr><td>Size</td><td>50 &times; 40&nbsp;mm, 1.6&nbsp;mm thick, four M3 holes on a 40 &times; 30&nbsp;mm pattern and two cable-tie holes; 2&nbsp;oz copper recommended</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

See the [electrical specifications](#electrical) for where the numbers come from. If you are making a mount, see the [hole positions](#mounting).

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/acs712-current-sensor/acs712-current-sensor-assembly-diagram.png" alt="Top view of the current sensor board with 12 numbered markers that are explained in the list below.">
      <a class="xb-mk" href="#tour-1" style="left:31.0%;top:84.5%" aria-label="1">1<span class="xb-pop"><b>Current terminal (J3)</b> — The measured wire comes in on the left screw, SOURCE IN, and leaves on the right screw, TO LOAD. The wire openings face the bottom edge.</span></a>
      <a class="xb-mk" href="#tour-2" style="left:30.8%;top:51.2%" aria-label="2">2<span class="xb-pop"><b>Current sensor (U1)</b> — The current flows through its four lower pins; the signal leaves on the upper four, with no electrical connection between the two sides.</span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:41.5%;top:10.0%" aria-label="3">3<span class="xb-pop"><b>Input socket A IN (J1)</b> — To Prime header G_I: current on contact 3, 5&nbsp;V monitor on contact 4.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:68.7%;top:10.0%" aria-label="4">4<span class="xb-pop"><b>Chain socket A CHAIN (J2)</b> — For the next board: input contact 5 leaves on contact 3, contact 6 on contact 6.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:67.3%;top:41.7%" aria-label="5">5<span class="xb-pop"><b>Current divider (R1, R2)</b> — Two 10&nbsp;k&Omega; resistors of 0.1&nbsp;% that halve the sensor output.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-6" style="left:76.9%;top:41.7%" aria-label="6">6<span class="xb-pop"><b>Supply monitor divider (R3, R4)</b> — Halves the 5&nbsp;V rail with the same ratio, so software can correct for it.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:72.1%;top:52.4%" aria-label="7">7<span class="xb-pop"><b>Output filters (C4, C5)</b> — 10&nbsp;nF on the current output, 100&nbsp;nF on the supply monitor.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:30.8%;top:30.6%" aria-label="8">8<span class="xb-pop"><b>Sensor capacitors (C1 to C3)</b> — Supply decoupling, and C3 on the sensor&rsquo;s filter pin, which sets its bandwidth.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-9" style="left:91.3%;top:31.0%" aria-label="9">9<span class="xb-pop"><b>5V POWER light (D1, R5)</b> — Red, lit while the sensor has its 5&nbsp;V supply.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:28.3%;top:66.4%" aria-label="10">10<span class="xb-pop"><b>Header position (J3H)</b> — Two holes for a 2.54&nbsp;mm header, same order as the terminal, not fitted as delivered.</span></a>
      <a class="xb-mk" href="#tour-11" style="left:52.9%;top:72.6%" aria-label="11">11<span class="xb-pop"><b>Cable-tie holes</b> — Two holes beside the terminal: tie the wires down so they cannot pull on the screws.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-12" style="left:11.5%;top:14.3%" aria-label="12">12<span class="xb-pop"><b>Mounting hole</b> — One of four M3 holes. Keep metal spacers and screws away from the terminal and its copper.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Current terminal (J3)</b> — The measured wire comes in on the left screw, SOURCE IN, and leaves on the right screw, TO LOAD. The wire openings face the bottom edge.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Current sensor (U1)</b> — The current flows through its four lower pins; the signal leaves on the upper four, with no electrical connection between the two sides.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Input socket A IN (J1)</b> — To Prime header G_I: current on contact 3, 5&nbsp;V monitor on contact 4.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Chain socket A CHAIN (J2)</b> — For the next board: input contact 5 leaves on contact 3, contact 6 on contact 6.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Current divider (R1, R2)</b> — Two 10&nbsp;k&Omega; resistors of 0.1&nbsp;% that halve the sensor output.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Supply monitor divider (R3, R4)</b> — Halves the 5&nbsp;V rail with the same ratio, so software can correct for it.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Output filters (C4, C5)</b> — 10&nbsp;nF on the current output, 100&nbsp;nF on the supply monitor.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Sensor capacitors (C1 to C3)</b> — Supply decoupling, and C3 on the sensor&rsquo;s filter pin, which sets its bandwidth.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>5V POWER light (D1, R5)</b> — Red, lit while the sensor has its 5&nbsp;V supply.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Header position (J3H)</b> — Two holes for a 2.54&nbsp;mm header, same order as the terminal, not fitted as delivered.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Cable-tie holes</b> — Two holes beside the terminal: tie the wires down so they cannot pull on the screws.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Mounting hole</b> — One of four M3 holes. Keep metal spacers and screws away from the terminal and its copper.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways. The three solder links and five test points are on the back, described under <a href="#options">solder links</a> and <a href="#troubleshooting">troubleshooting</a>.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

The board needs a controller header whose contacts 3 and 4 are analog inputs the firmware can read. On the Smoothieboard V2 Prime that is G_I: its contacts 3, 4 and 5 are channels of the ADC3 converter, the only ones a Smoothieware V2 voltage monitor reads. G_H has analog inputs in the same places, but on the ADC1 converter, which no V2 module can read as a voltage.

Keep the load wiring on the terminal side and the controller wiring on the socket side. Do not join the two grounds across the sensor.

### J3: measured conductor

Both contacts are in series with one wire of the measured circuit; neither is a ground. Use the screw terminal, or the 2.54&nbsp;mm header in its place for a small current; check the current rating of that header and of its mating lead first.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Printed name</th><th>Position</th><th>Connect</th></tr></thead>
  <tbody>
    <tr><td>SOURCE IN</td><td>Left screw</td><td>From the supply side, through the fuse. Current entering here reads positive</td></tr>
    <tr><td>TO LOAD</td><td>Right screw</td><td>To the load</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### J1: input socket (A IN)

Contact 2 is a 5&nbsp;V supply from the controller. The signals on contacts 3 and 4 are lower: never above 2.753&nbsp;V.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Signal</th><th>On this board</th><th>Prime G_I</th><th>Prime G_H (not readable)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Passed to the chain only</td><td>3.3 V</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Sensor supply, monitor and light; passed to the chain</td><td>5 V</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">I_OUT</span></td><td>Current signal</td><td>PF10, ADC3_1</td><td>PC3, ADC1_5</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">V_MON</span></td><td>5 V rail, halved</td><td>PF6, ADC3_3</td><td>PA3, ADC1_6</td></tr>
    <tr><td>5</td><td>Spare analog</td><td>Leaves on chain contact 3 (link JP5)</td><td>PF4, ADC3_4</td><td>PC2, ADC1_4</td></tr>
    <tr><td>6</td><td>Spare GPIO</td><td>Leaves on chain contact 6 (link JP6)</td><td>PI8</td><td>PF2</td></tr>
    <tr><td>7 to 9</td><td>&mdash;</td><td>Not connected</td><td>PE4, PI9, PC13</td><td>PI10, PH7, PB12</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Signal ground; passed to the chain</td><td>GND</td><td>GND</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### J2: chain socket (A CHAIN)

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Carries</th><th>Comes from</th><th>With G_I on the Prime</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>A IN contact 1</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>A IN contact 2, shared with this board</td><td>5 V</td></tr>
    <tr><td>3</td><td>Analog</td><td>A IN contact 5, through JP5</td><td>PF4, ADC3_4: readable</td></tr>
    <tr><td>4, 5</td><td>&mdash;</td><td>Not connected</td><td>&mdash;</td></tr>
    <tr><td>6</td><td>GPIO</td><td>A IN contact 6, through JP6</td><td>PI8</td></tr>
    <tr><td>7 to 9</td><td>&mdash;</td><td>Not connected</td><td>&mdash;</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>A IN contact 10</td><td>GND</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>Smoothieboard V2 Prime</b><span>Running Smoothieware V2, with header G_I free.</span></div>
  <div class="xb-card"><b>10-way ribbon cable</b><span>1.27&nbsp;mm pitch, 2&times;5 sockets at both ends, wired pin 1 to pin 1: the standard Gadgeteer cable.</span></div>
  <div class="xb-card"><b>A DC circuit of 30 V or less</b><span>Fused at 15&nbsp;A or less, upstream of the board.</span></div>
  <div class="xb-card"><b>Wire and ferrules</b><span>Rated for the current of the load, and one cable tie for strain relief.</span></div>
  <div class="xb-card"><b>A multimeter</b><span>To check the two outputs at the rear test points.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

This first setup measures the current a 24&nbsp;V supply delivers to the Prime&rsquo;s motor input, VMOT: everything the stepper drivers draw. The sensor sits in the positive wire, between the fuse and VMOT; the negative wire goes straight from the supply to VMOT.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Motor supply current wiring">
  <svg viewBox="0 0 1200 920" role="img" aria-labelledby="xb-amps-vmot-t"><title id="xb-amps-vmot-t">Motor supply current: the 24 V supply + goes through a fuse to SOURCE IN, TO LOAD goes to the Prime VMOT + contact, the supply minus goes straight to VMOT minus, and a ribbon cable joins G_I to A IN.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="10" width="464" height="464"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="10" y="610" width="460" height="248"/><image href="/images/extensions/acs712-current-sensor/acs712-current-sensor-assembly-diagram.png" x="560" y="330" width="260" height="210.1"/><path d="M231.6 366.5 H510 V290 H668.4 V350.8" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M231.6 366.5 H510 V290 H668.4 V350.8" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><circle cx="231.6" cy="366.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="668.4" cy="350.8" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M430.3 221.9 H900 V575 H652.3 V525.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M430.3 221.9 H900 V575 H652.3 V525.4" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><circle cx="430.3" cy="221.9" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="652.3" cy="525.4" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><path d="M274.0 826.8 V860 H627.6 V525.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M274.0 826.8 V860 H627.6 V525.4" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><circle cx="274.0" cy="826.8" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="627.6" cy="525.4" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><path d="M430.3 242.0 H1060 V880 H236.0 V826.8" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M430.3 242.0 H1060 V880 H236.0 V826.8" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="430.3" cy="242.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="236.0" cy="826.8" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><rect x="522" y="852" width="36" height="16" rx="2" fill="#d9d9d9" stroke="#0d0f12" stroke-width="2"/><path d="M528 860H552" stroke="#6b6b6b" stroke-width="2"/><text x="540" y="843" font-size="15" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">fuse, 15 A or less</text><text x="240" y="498" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="240" y="600" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply (typical unit)</text><text x="590" y="276" font-size="15" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon cable: G_I to A IN</text><text x="555" y="470" font-size="17" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Current sensor</text><text x="700" y="150" font-size="15" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V: + orange, &#8722; grey</text><text x="910" y="600" font-size="15" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">TO LOAD to VMOT +</text><text x="617" y="700" font-size="15" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">supply + to SOURCE IN</text><text x="1070" y="300" font-size="15" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">VMOT &#8722; to</text><text x="1070" y="320" font-size="15" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">supply &#8722;V</text></svg>
  </div>
  <figcaption>Motor supply current: supply +V through a fuse to SOURCE IN, TO LOAD to VMOT +, supply &minus;V straight to VMOT &minus;, ribbon cable from G_I to A IN. Mains input of the supply not drawn. Board and equipment drawings are illustrations: the supply is a typical unit, not a specific model, so follow the printing on yours.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Remove all power</h3>
    <p>Switch off the supply and the controller, and wait for the motor supply capacitors to discharge.</p>
  </li>
  <li class="xb-step">
    <h3>Wire the current path</h3>
    <p>Run the supply&rsquo;s +V through the fuse to SOURCE IN. Run a second wire from TO LOAD to the + contact of the Prime&rsquo;s VMOT input. Leave the &minus;V wire going straight to VMOT &minus;. Tighten both screws and tie the wires through the two holes beside the terminal.</p>
  </li>
  <li class="xb-step">
    <h3>Plug in the ribbon cable</h3>
    <p>Connect Prime header G_I to A IN, pin 1 to pin 1.</p>
  </li>
  <li class="xb-step">
    <h3>Add the configuration</h3>
    <p>Add the <a href="#config-vmot">first example below</a> to the configuration file on the SD card and restart the controller.</p>
  </li>
  <li class="xb-step">
    <h3>Check the board</h3>
    <p>Switch the supply on with the motors disabled. The red 5V POWER light comes on. On the rear test points, measure I_OUT and V_MON against GND.</p>
    <p class="xb-expect">About 1.25&nbsp;V and 2.50&nbsp;V with a 5.00&nbsp;V supply; I_OUT a little higher while the drivers draw their idle current.</p>
  </li>
  <li class="xb-step">
    <h3>Read the current</h3>
    <p>Type <code>get volts</code> in the console, then enable the motors (<code>M17</code>) and type it again.</p>
    <p class="xb-expect"><code>vmot_amps</code> near 25 with the motors off, rising by about 1 for every ampere drawn; <code>vmot_5v</code> near 5.0.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Smoothieware V2 reads this board through voltage monitors: named entries in the `[voltage monitor]` section of the configuration file, each one an ADC3 channel and a scale. The console command `get volts` prints every monitor, and `get volts NAME` prints one, as the pin voltage multiplied by the scale. The Prime already uses ADC3_5 for `vmotor` and ADC3_2 for `vfet`; header G_I brings ADC3_1, ADC3_3 and ADC3_4, which are free. Use each channel once.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Read the motor supply current from the console</td><td>Voltage monitor</td><td><a href="#config-vmot">1. Motor supply current</a></td></tr>
    <tr><td>Check that the heated bed really draws current</td><td>Voltage monitor</td><td><a href="#config-bed">2. Heated bed current</a></td></tr>
    <tr><td>Two loads on one header</td><td>Voltage monitor</td><td><a href="#config-two">3. Two sensors in a chain</a></td></tr>
    <tr><td>A knob on the same header</td><td>Voltage monitor</td><td><a href="#config-knob">4. Sensor and rotary potentiometer board</a></td></tr>
    <tr><td>Switch an output, raise an alarm or stop the machine on a current</td><td>Not supported</td><td><a href="#config-alarm">5. What the firmware cannot do yet</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

**From reading to amperes.** With a scale of 20 on the current channel and 2 on the monitor channel, the current reading is 25 at zero current and rises by 1 per ampere when the 5&nbsp;V rail is exactly 5.00&nbsp;V, and the monitor reading is the rail voltage itself. The sensor&rsquo;s zero and slope both follow its 5&nbsp;V supply, so for an exact figure divide one reading by the other:

    amperes = 5 × (current reading ÷ 5 V reading) − 25

Calibrate once: with no current flowing, note `current reading ÷ 5 V reading` (nominally 5.00) and use your value in place of 5 × 5 = 25. Each sample is a single conversion; read several times and average when the load is switching.

### 1. Motor supply current (voltage monitor) {#config-vmot}

The wiring is the [Get started](#get-started) figure.

```ini
[voltage monitor]
vmot_amps = ADC3_1,20    # G_I contact 3 (PF10): 25 + amperes at a 5.00 V rail
vmot_5v   = ADC3_3,2     # G_I contact 4 (PF6): the sensor's 5 V rail in volts
```

`get volts vmot_amps` then prints a line such as `vmot_amps: 27.400000 v`: about 2.4&nbsp;A. The unit printed is always `v`. Together with the built-in `vmotor` monitor, which reads the VMOT voltage, the product of the two gives the power the drivers draw.

### 2. Heated bed current (voltage monitor) {#config-bed}

The wiring is in [Wiring your loads](#loads). Same lines with names that say what is measured:

```ini
[voltage monitor]
bed_amps = ADC3_1,20     # G_I contact 3 (PF10)
bed_5v   = ADC3_3,2      # G_I contact 4 (PF6)
```

With the bed heating, `get volts bed_amps` jumps between about 25 and 25 plus the bed current: the bed output switches on and off to hold its temperature. A heater that is cut, unplugged or burnt out stays at 25 while the bed is commanded on.

### 3. Two sensors in a chain (voltage monitor) {#config-two}

The wiring is in [Chaining](#chaining). The second board&rsquo;s current arrives on G_I contact 5, ADC3_4. Its own 5&nbsp;V monitor is not connected back to the controller, but both boards run from the same 5&nbsp;V contact, so the first board&rsquo;s monitor serves both.

```ini
[voltage monitor]
amps_1    = ADC3_1,20    # first board, G_I contact 3 (PF10)
amps_2    = ADC3_4,20    # second board, its contact 3 arrives on G_I contact 5 (PF4)
sensor_5v = ADC3_3,2     # first board's monitor, G_I contact 4 (PF6): the 5 V rail of both
```

### 4. Sensor and rotary potentiometer board (voltage monitor) {#config-knob}

The [rotary potentiometer board](/extensions/rotary-potentiometer-board) has its wiper on contact 3 as delivered. Behind this board it lands on G_I contact 5, ADC3_4, and reads 0 to 3.3&nbsp;V over the knob&rsquo;s travel.

```ini
[voltage monitor]
load_amps = ADC3_1,20    # current sensor, G_I contact 3 (PF10)
load_5v   = ADC3_3,2     # current sensor 5 V rail, G_I contact 4 (PF6)
knob      = ADC3_4,1     # potentiometer wiper, G_I contact 5 (PF4), 0 to 3.3
```

No Smoothieware V2 module uses a voltage monitor as a setting, so the knob is read from the console like the current.

### 5. What the firmware cannot do yet {#config-alarm}

- **Switch an output, warn or halt on a current.** The only firmware code that uses a voltage monitor is the motor-voltage check on `vmotor`. The Temperature switch module watches temperatures only, and the Switch module has no analog input.
- **Read the sensor on G_H.** Temperature control would read an ADC1 pin, but only as a thermistor, which turns the voltage into a meaningless temperature.

Until then, a program on the host can send `get volts amps_1` over the USB serial console every second or so, convert the reading and react, for example by sending Ctrl-X (the single character 0x18), which puts Smoothieware V2 into its halt state. If you need any of this in the firmware, email [wolf.arthur@gmail.com](mailto:wolf.arthur@gmail.com).

## Wiring your loads {#loads}

Put the sensor in the positive wire, on the supply side of the load: the supply or output &plus; to SOURCE IN, TO LOAD to the load&rsquo;s &plus;. The negative wire runs straight back, not through the board. Current flowing this way reads positive; with the wires the other way round the reading falls below 25 instead of rising.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Heated bed current wiring">
  <svg viewBox="0 0 1200 950" role="img" aria-labelledby="xb-amps-bed-t"><title id="xb-amps-bed-t">Heated bed current: BED OUT plus goes to SOURCE IN, TO LOAD goes to the bed plus lead, the bed minus lead returns to BED OUT minus, and a ribbon cable joins G_I to A IN.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="10" width="464" height="464"/><image href="/images/extensions/acs712-current-sensor/acs712-current-sensor-assembly-diagram.png" x="560" y="400" width="260" height="210.1"/><image href="/images/extensions/acs712-current-sensor/heated-bed.png" x="330" y="660" width="180" height="195.0"/><path d="M231.6 366.5 H668.4 V420.8" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M231.6 366.5 H668.4 V420.8" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><circle cx="231.6" cy="366.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="668.4" cy="420.8" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M270.6 433.8 V640 H627.6 V595.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M270.6 433.8 V640 H627.6 V595.4" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><circle cx="270.6" cy="433.8" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="627.6" cy="595.4" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><path d="M652.3 595.4 V905 H427.8 V851.1" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M652.3 595.4 V905 H427.8 V851.1" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><circle cx="652.3" cy="595.4" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="427.8" cy="851.1" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><path d="M407.7 851.1 V890 H255 V418.7 H270.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M407.7 851.1 V890 H255 V418.7 H270.6" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="407.7" cy="851.1" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="270.6" cy="418.7" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="20" y="498" font-size="17" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="20" y="522" font-size="14" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">VFET IN fed by the 24 V supply as usual (not drawn)</text><text x="560" y="354" font-size="15" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon cable: G_I to A IN</text><text x="690" y="640" font-size="17" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Current sensor</text><text x="690" y="664" font-size="15" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">BED OUT + to SOURCE IN</text><text x="690" y="686" font-size="15" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">TO LOAD to bed +</text><text x="690" y="708" font-size="15" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">bed &#8722; straight back to BED OUT &#8722;</text><text x="420" y="935" font-size="16" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Heated bed</text></svg>
  </div>
  <figcaption>Heated bed current: BED OUT &plus; to SOURCE IN, TO LOAD to the bed&rsquo;s &plus; lead, the bed&rsquo;s &minus; lead straight back to BED OUT &minus;. The &plus; contact of BED OUT is always live; the board switches the &minus; contact. Configuration: <a href="#config-bed">example 2</a>. Heated bed drawing by Bouni (smoothieboard-graphics, CC BY-SA 3.0), not to scale.</figcaption>
</figure>
{:/nomarkdown}

- **Heated bed.** Up to 15&nbsp;A at 12 or 24&nbsp;V. A 24&nbsp;V bed above 15&nbsp;A needs a different sensor.
- **Motor supply.** As in [Get started](#get-started): the whole stepper supply in one reading.
- **Spindle or fan on its own supply.** Supply &plus; through the fuse to SOURCE IN, TO LOAD to the spindle controller&rsquo;s or fan&rsquo;s &plus; input, &minus; straight back to the supply.
- **Not:** mains, anything above 30&nbsp;V DC, or a wire whose current can exceed the fuse.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
<svg viewBox="0 0 1000 200" role="img" aria-labelledby="xb-amps-how-t">
<title id="xb-amps-how-t">Current through the sensor makes a magnetic field that is turned into a scaled voltage.</title>
<rect x="20.0" y="20" width="200" height="62" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="120.0" y="47.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">SOURCE IN</text><text x="120.0" y="67.0" text-anchor="middle" font-size="12" fill="#b3b3b3">measured current</text>
<path d="M220.0 51H400.0" stroke="#b3b3b3" stroke-width="3"/><path d="M400.0 51l-9 -5v10z" fill="#b3b3b3"/>
<rect x="400.0" y="20" width="200" height="62" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="500.0" y="47.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">U1 path</text><text x="500.0" y="67.0" text-anchor="middle" font-size="12" fill="#b3b3b3">1.2 milliohm</text>
<path d="M600.0 51H780.0" stroke="#b3b3b3" stroke-width="3"/><path d="M780.0 51l-9 -5v10z" fill="#b3b3b3"/>
<rect x="780.0" y="20" width="200" height="62" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="880.0" y="47.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">TO LOAD</text><text x="880.0" y="67.0" text-anchor="middle" font-size="12" fill="#b3b3b3">to the load</text>
<rect x="20.0" y="110" width="200" height="62" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="120.0" y="137.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">U1 Hall sensor</text><text x="120.0" y="157.0" text-anchor="middle" font-size="12" fill="#b3b3b3">2.5 V + 0.1 V/A</text>
<path d="M220.0 141H400.0" stroke="#b3b3b3" stroke-width="3"/><path d="M400.0 141l-9 -5v10z" fill="#b3b3b3"/>
<rect x="400.0" y="110" width="200" height="62" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="500.0" y="137.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">10 k / 10 k, 10 nF</text><text x="500.0" y="157.0" text-anchor="middle" font-size="12" fill="#b3b3b3">halves and filters</text>
<path d="M600.0 141H780.0" stroke="#b3b3b3" stroke-width="3"/><path d="M780.0 141l-9 -5v10z" fill="#b3b3b3"/>
<rect x="780.0" y="110" width="200" height="62" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="880.0" y="137.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">A IN contact 3</text><text x="880.0" y="157.0" text-anchor="middle" font-size="12" fill="#b3b3b3">1.25 V + 50 mV/A</text>
</svg>
  </div>
  <figcaption>Power path above, signal path below, at a 5.00&nbsp;V supply. The two paths share no connection.</figcaption>
</figure>
{:/nomarkdown}

The sensor measures the magnetic field of the current in its internal conductor, so no electrical connection exists between the two sides. Its output sits at half its 5&nbsp;V supply and moves by 100&nbsp;mV per ampere. The equal resistors halve the output, to 1.25&nbsp;V at zero and 50&nbsp;mV/A, so a full 20&nbsp;A stays inside the controller&rsquo;s 3.3&nbsp;V range; at a 5.5&nbsp;V rail the result can reach 2.753&nbsp;V. Because both the zero and the slope follow the 5&nbsp;V supply, the second divider reports that supply on contact 4 and software can divide it out.

## Solder links {#options}

The three links are on the back. All are closed as delivered. Cut a link with a knife to open it; bridge its two pads with solder to close it again.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>As delivered</th><th>Connects</th><th>Open it to</th></tr></thead>
  <tbody>
    <tr><td>JP5</td><td>Closed</td><td>A IN contact 5 to A CHAIN contact 3</td><td>Keep G_I contact 5 away from the chained board</td></tr>
    <tr><td>JP6</td><td>Closed</td><td>A IN contact 6 to A CHAIN contact 6</td><td>Keep G_I contact 6 away from the chained board</td></tr>
    <tr><td>JP10</td><td>Closed</td><td>5&nbsp;V to the 5V POWER light</td><td>Turn the light off</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Chaining {#chaining}

A header has ten contacts and this board uses two of them, so it passes two more on to a further board through A CHAIN. One ribbon goes from the Prime to A IN, a second from A CHAIN to the next board&rsquo;s input. Two rules hold for every chain: two boards never drive one contact, and a contact used by one board is not free for the next.

The board moves one contact. Input contact 5 leaves on chain contact 3: two places lower, so that a board expecting its signal on contact 3 finds it there. Contact 6 passes straight, on contact 6. Power on 1 and 2 and ground on 10 pass straight. Contacts 3 and 4 stop here because this board uses them; 7, 8 and 9 stop here too.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Two sensors in a chain">
  <svg viewBox="0 0 1200 510" role="img" aria-labelledby="xb-amps-chain-t"><title id="xb-amps-chain-t">Two current sensors on one Prime header: a ribbon from G_I to the first board's A IN, and a second ribbon from its A CHAIN to the second board's A IN.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="10" width="464" height="464"/><image href="/images/extensions/acs712-current-sensor/acs712-current-sensor-assembly-diagram.png" x="520" y="200" width="260" height="210.1"/><image href="/images/extensions/acs712-current-sensor/acs712-current-sensor-assembly-diagram.png" x="880" y="200" width="260" height="210.1"/><path d="M231.6 366.5 H495 V140 H628.4 V220.8" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M231.6 366.5 H495 V140 H628.4 V220.8" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><circle cx="231.6" cy="366.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="628.4" cy="220.8" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M698.6 220.8 V160 H988.4 V220.8" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M698.6 220.8 V160 H988.4 V220.8" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><circle cx="698.6" cy="220.8" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="988.4" cy="220.8" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="560" y="126" font-size="15" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_I to A IN</text><text x="843" y="148" font-size="15" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">A CHAIN to A IN</text><text x="650" y="438" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Sensor 1</text><text x="650" y="460" font-size="14" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">current on ADC3_1, 5 V monitor on ADC3_3</text><text x="1010" y="438" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Sensor 2</text><text x="1010" y="460" font-size="14" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">current on ADC3_4</text><text x="240" y="498" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text></svg>
  </div>
  <figcaption>Two current sensors on header G_I. Each board carries its own load wire through its terminal (not drawn). Configuration: <a href="#config-two">example 3</a>.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Pin map through two sensors">
  <svg viewBox="0 0 1200 388" role="img" aria-labelledby="xb-amps-map-t"><title id="xb-amps-map-t">Pin map: every Prime G_I pin reaches sensor 1. Sensor 1 uses pins 3 and 4, moves pin 5 to chain pin 3, passes pin 6 on pin 6, and power and ground straight through. Sensor 2 therefore reads its current on ADC3_4.</title><text x="230" y="36" font-size="15" text-anchor="end" fill="#ffffff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Prime G_I</text><text x="430" y="36" font-size="15" text-anchor="middle" fill="#ffffff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Sensor 1 A IN</text><text x="700" y="36" font-size="15" text-anchor="middle" fill="#ffffff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Sensor 1 A CHAIN</text><text x="880" y="36" font-size="15" text-anchor="middle" fill="#ffffff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Sensor 2 A IN</text><rect x="400" y="48" width="330" height="332" rx="2" fill="#1f2226" stroke="#6b6b6b" stroke-width="1.5"/><text x="230" y="75" font-size="14" text-anchor="end" fill="#e4e4e4" stroke="#0d0f12" stroke-width="4" paint-order="stroke">1  3.3 V</text><path d="M250 70H430" stroke="#ff9f43" stroke-width="3"/><path d="M430 70H700" stroke="#ff9f43" stroke-width="3"/><path d="M700 70H880" stroke="#ff9f43" stroke-width="3"/><circle cx="250" cy="70" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="430" cy="70" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="700" cy="70" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="880" cy="70" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><text x="442" y="64" font-size="12" text-anchor="start" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">1</text><text x="688" y="64" font-size="12" text-anchor="end" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">1</text><text x="230" y="107" font-size="14" text-anchor="end" fill="#e4e4e4" stroke="#0d0f12" stroke-width="4" paint-order="stroke">2  5 V</text><path d="M250 102H430" stroke="#ff5d5d" stroke-width="3"/><path d="M430 102H700" stroke="#ff5d5d" stroke-width="3"/><path d="M700 102H880" stroke="#ff5d5d" stroke-width="3"/><circle cx="250" cy="102" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="430" cy="102" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="700" cy="102" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="880" cy="102" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><text x="442" y="96" font-size="12" text-anchor="start" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">2</text><text x="688" y="96" font-size="12" text-anchor="end" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">2</text><text x="230" y="139" font-size="14" text-anchor="end" fill="#e4e4e4" stroke="#0d0f12" stroke-width="4" paint-order="stroke">3  PF10, ADC3_1</text><path d="M250 134H430" stroke="#ffd75f" stroke-width="3"/><path d="M700 134H880" stroke="#5fb3ff" stroke-width="3"/><circle cx="250" cy="134" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="430" cy="134" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="700" cy="134" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="880" cy="134" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><text x="442" y="128" font-size="12" text-anchor="start" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">3</text><text x="688" y="128" font-size="12" text-anchor="end" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">3</text><text x="230" y="171" font-size="14" text-anchor="end" fill="#e4e4e4" stroke="#0d0f12" stroke-width="4" paint-order="stroke">4  PF6, ADC3_3</text><path d="M250 166H430" stroke="#ffd75f" stroke-width="3"/><path d="M700 166H880" stroke="#4a4a4a" stroke-width="2" stroke-dasharray="4 5"/><circle cx="250" cy="166" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="430" cy="166" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="700" cy="166" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="880" cy="166" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><text x="442" y="160" font-size="12" text-anchor="start" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">4</text><text x="688" y="160" font-size="12" text-anchor="end" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">4</text><text x="230" y="203" font-size="14" text-anchor="end" fill="#e4e4e4" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5  PF4, ADC3_4</text><path d="M250 198H430" stroke="#5fb3ff" stroke-width="3"/><path d="M430 198H570C630 198 640 134 700 134" fill="none" stroke="#5fb3ff" stroke-width="3.5"/><path d="M700 198H880" stroke="#4a4a4a" stroke-width="2" stroke-dasharray="4 5"/><circle cx="250" cy="198" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="430" cy="198" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="700" cy="198" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="880" cy="198" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><text x="442" y="192" font-size="12" text-anchor="start" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5</text><text x="688" y="192" font-size="12" text-anchor="end" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5</text><text x="230" y="235" font-size="14" text-anchor="end" fill="#e4e4e4" stroke="#0d0f12" stroke-width="4" paint-order="stroke">6  PI8, GPIO</text><path d="M250 230H430" stroke="#35c26b" stroke-width="3"/><path d="M430 230H700" stroke="#35c26b" stroke-width="3"/><path d="M700 230H880" stroke="#35c26b" stroke-width="3"/><circle cx="250" cy="230" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="430" cy="230" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="700" cy="230" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="880" cy="230" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><text x="442" y="224" font-size="12" text-anchor="start" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">6</text><text x="688" y="224" font-size="12" text-anchor="end" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">6</text><text x="230" y="267" font-size="14" text-anchor="end" fill="#e4e4e4" stroke="#0d0f12" stroke-width="4" paint-order="stroke">7  PE4</text><path d="M250 262H430" stroke="#6b6b6b" stroke-width="3"/><path d="M700 262H880" stroke="#4a4a4a" stroke-width="2" stroke-dasharray="4 5"/><circle cx="250" cy="262" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="430" cy="262" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="700" cy="262" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="880" cy="262" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><text x="442" y="256" font-size="12" text-anchor="start" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">7</text><text x="688" y="256" font-size="12" text-anchor="end" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">7</text><text x="230" y="299" font-size="14" text-anchor="end" fill="#e4e4e4" stroke="#0d0f12" stroke-width="4" paint-order="stroke">8  PI9</text><path d="M250 294H430" stroke="#6b6b6b" stroke-width="3"/><path d="M700 294H880" stroke="#4a4a4a" stroke-width="2" stroke-dasharray="4 5"/><circle cx="250" cy="294" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="430" cy="294" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="700" cy="294" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="880" cy="294" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><text x="442" y="288" font-size="12" text-anchor="start" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">8</text><text x="688" y="288" font-size="12" text-anchor="end" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">8</text><text x="230" y="331" font-size="14" text-anchor="end" fill="#e4e4e4" stroke="#0d0f12" stroke-width="4" paint-order="stroke">9  PC13</text><path d="M250 326H430" stroke="#6b6b6b" stroke-width="3"/><path d="M700 326H880" stroke="#4a4a4a" stroke-width="2" stroke-dasharray="4 5"/><circle cx="250" cy="326" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="430" cy="326" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="700" cy="326" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="880" cy="326" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><text x="442" y="320" font-size="12" text-anchor="start" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">9</text><text x="688" y="320" font-size="12" text-anchor="end" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">9</text><text x="230" y="363" font-size="14" text-anchor="end" fill="#e4e4e4" stroke="#0d0f12" stroke-width="4" paint-order="stroke">10  GND</text><path d="M250 358H430" stroke="#939393" stroke-width="3"/><path d="M430 358H700" stroke="#939393" stroke-width="3"/><path d="M700 358H880" stroke="#939393" stroke-width="3"/><circle cx="250" cy="358" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="430" cy="358" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="700" cy="358" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><circle cx="880" cy="358" r="5" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><text x="442" y="352" font-size="12" text-anchor="start" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">10</text><text x="688" y="352" font-size="12" text-anchor="end" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">10</text><text x="470" y="139" font-size="13" text-anchor="start" fill="#ffd75f" stroke="#0d0f12" stroke-width="4" paint-order="stroke">current 1</text><text x="470" y="171" font-size="13" text-anchor="start" fill="#ffd75f" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5 V monitor</text><text x="470" y="299" font-size="13" text-anchor="start" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">7 to 9: stop here</text><text x="565" y="190" font-size="13" text-anchor="end" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5 moves to 3</text><text x="896" y="139" font-size="13" text-anchor="start" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">current 2, read on ADC3_4</text><text x="896" y="171" font-size="13" text-anchor="start" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">its 5 V monitor: not connected back</text><text x="896" y="203" font-size="13" text-anchor="start" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">nothing arrives</text><text x="896" y="235" font-size="13" text-anchor="start" fill="#35c26b" stroke="#0d0f12" stroke-width="4" paint-order="stroke">PI8, passed on again</text></svg>
  </div>
  <figcaption>The same chain, contact by contact. G_I contact 5 (PF4, ADC3_4) leaves the first board on contact 3 and becomes the second board&rsquo;s current signal.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Prime G_I contact</th><th>Reaches the first board on</th><th>Leaves on A CHAIN</th><th>The next board gets</th></tr></thead>
  <tbody>
    <tr><td>1, 2 (3.3 V, 5 V)</td><td>1, 2</td><td>1, 2, straight</td><td>Its supplies</td></tr>
    <tr><td>3 (PF10, ADC3_1)</td><td>3, current</td><td>Stops here</td><td>&mdash;</td></tr>
    <tr><td>4 (PF6, ADC3_3)</td><td>4, 5 V monitor</td><td>Stops here</td><td>&mdash;</td></tr>
    <tr><td>5 (PF4, ADC3_4)</td><td>5</td><td>3, through JP5: two places lower</td><td>A readable analog input on its contact 3</td></tr>
    <tr><td>6 (PI8)</td><td>6</td><td>6, through JP6: straight</td><td>A GPIO on its contact 6</td></tr>
    <tr><td>7 to 9 (PE4, PI9, PC13)</td><td>7 to 9</td><td>Stops here</td><td>&mdash;</td></tr>
    <tr><td>10 (GND)</td><td>10</td><td>10, straight</td><td>Ground</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

What arrives downstream is therefore one analog input on contact 3, one GPIO on contact 6, and nothing on contacts 4, 5, 7, 8 and 9. A board that needs a signal on any of those, or more than one analog input, does not work behind this one. Boards that fit:

- **A second current sensor.** It reads its current on contact 3 (ADC3_4). Its 5&nbsp;V monitor on contact 4 goes nowhere, which is harmless, and its own A CHAIN passes on only PI8, on contact 6. Configuration: [example 3](#config-two).
- **A rotary potentiometer board.** Its wiper is on contact 3 as delivered, so the knob reads on ADC3_4. Configuration: [example 4](#config-knob).

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Sensor and potentiometer board in a chain">
  <svg viewBox="0 0 1200 510" role="img" aria-labelledby="xb-amps-knob-t"><title id="xb-amps-knob-t">A current sensor and a rotary potentiometer board on one Prime header: G_I to the sensor's A IN, and the sensor's A CHAIN to the potentiometer board's A IN.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="10" width="464" height="464"/><image href="/images/extensions/acs712-current-sensor/acs712-current-sensor-assembly-diagram.png" x="520" y="200" width="260" height="210.1"/><image href="https://assets.smoothieware.org/images/extensions/rotary-potentiometer-board/rotary-potentiometer-board-diagram.webp" x="900" y="150" width="240" height="240"/><path d="M231.6 366.5 H495 V140 H628.4 V220.8" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M231.6 366.5 H495 V140 H628.4 V220.8" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><circle cx="231.6" cy="366.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="628.4" cy="220.8" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M698.6 220.8 V160 H860 V256.1 H925.9" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M698.6 220.8 V160 H860 V256.1 H925.9" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><circle cx="698.6" cy="220.8" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="925.9" cy="256.1" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="560" y="126" font-size="15" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_I to A IN</text><text x="780" y="148" font-size="15" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">A CHAIN to A IN</text><text x="650" y="438" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Current sensor</text><text x="650" y="460" font-size="14" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">current on ADC3_1, 5 V monitor on ADC3_3</text><text x="1020" y="418" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Rotary potentiometer board</text><text x="1020" y="440" font-size="14" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">knob on ADC3_4</text><text x="240" y="498" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text></svg>
  </div>
  <figcaption>A current sensor and a rotary potentiometer board on header G_I: the knob&rsquo;s wiper on its contact 3 reaches G_I contact 5, ADC3_4.</figcaption>
</figure>
{:/nomarkdown}

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>What you see</th><th>What it means</th><th>What to do</th></tr></thead>
  <tbody>
    <tr><td>Your monitor is missing from <code>get volts</code>, or prints <code>INF</code></td><td>The line was not accepted: a typing error, a channel other than ADC3_0 to ADC3_5, or a channel used twice</td><td>Check the spelling <code>ADC3_n</code> and that each channel appears once; the start-up messages name the rejected line</td></tr>
    <tr><td>Red 5V POWER light dark</td><td>No 5&nbsp;V: ribbon unplugged or turned round, controller off, or JP10 cut</td><td>Check the ribbon at both ends, pin 1 to pin 1</td></tr>
    <tr><td>Current reading near 0 instead of 25</td><td>Ribbon on another header, or no 5&nbsp;V on the board</td><td>Use G_I; check test point +5V</td></tr>
    <tr><td>Reading falls below 25 when the load runs</td><td>SOURCE IN and TO LOAD exchanged</td><td>Swap the two wires with the power off</td></tr>
    <tr><td>Zero is not exactly 25</td><td>Sensor offset and 5&nbsp;V tolerance</td><td>Calibrate the zero as described under <a href="#configuration">Configuration</a></td></tr>
    <tr><td>Reading jumps between two values</td><td>The load is switched on and off (heated bed, PWM); each reading is one sample</td><td>Read several times and average</td></tr>
    <tr><td>The chained board reads nothing</td><td>JP5 cut, or the wrong channel in the configuration</td><td>Use ADC3_4 for the chained board; check JP5</td></tr>
    <tr><td>Terminal or wires hot</td><td>Loose screw, thin wire or too much current</td><td>Switch off at once and check the fuse rating</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The five test points are on the back: +5V, GND, +3V3, I_OUT and V_MON. Measure against GND: I_OUT is about 1.25&nbsp;V at zero current and V_MON about 2.50&nbsp;V with a 5.00&nbsp;V supply.

### What the light tells you {#lights}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th></th><th><span class="xb-led xb-led-red"></span> 5V POWER</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Top right, beside A CHAIN</td></tr>
    <tr><td>Lit means</td><td>The sensor has its 5&nbsp;V supply from the controller</td></tr>
    <tr><td>Dark means</td><td>No 5&nbsp;V on A IN, or JP10 cut</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/). Say which header the board is on, paste your `[voltage monitor]` lines and the output of `get volts`.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/acs712-current-sensor/acs712-schematic.pdf">Schematic (PDF)</a></td><td>The circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/acs712-bom.csv">Parts list (CSV)</a></td><td>Components, values, footprints and assembly status</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/acs712-current-sensor-assembly-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/populated-top.png">Render, top (PNG)</a></td><td>Assembled board from above</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/populated-bottom.png">Render, bottom (PNG)</a></td><td>Assembled board from below: links and test points</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/populated-isometric.png">Render, perspective (PNG)</a></td><td>Assembled board at an angle</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/bare-top.png">Bare board, top (PNG)</a></td><td>Without parts, from above</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/bare-bottom.png">Bare board, bottom (PNG)</a></td><td>Without parts, from below</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/bare-isometric.png">Bare board, perspective (PNG)</a></td><td>Without parts, at an angle</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/acs712-header-top.png">Header assembly (PNG)</a></td><td>Top view with the 2.54&nbsp;mm header in place of the terminal</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/acs712-header-bom.csv">Header assembly parts list (CSV)</a></td><td>Assembly status for the header option</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

For drilling a mounting plate or designing an enclosure. Positions are hole centres, in millimetres, measured from the top-left corner with the board seen from the component side. The two holes beside the terminal are for cable ties, not for screws. Keep metal spacers and wiring away from the terminal and its copper, and keep strong magnets and heavy current-carrying wires away from the sensor.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-amps-mount-t">
  <title id="xb-amps-mount-t">Mounting drawing of the current sensor board, component side: outline 50 by 40 millimetres with 4 mounting holes and 2 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#b3b3b3">COMPONENT SIDE · millimetres</text>
  <rect x="267.5" y="78.0" width="425.0" height="340.0" rx="8.5" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/>
  <g stroke="#b3b3b3" stroke-width="1.2" fill="none"><path d="M267.5 56H692.5"/><path d="M267.5 50V62"/><path d="M692.5 50V62"/><path d="M718.5 78.0V418.0"/><path d="M712.5 78.0h12"/><path d="M712.5 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">50</text>
  <text x="730.5" y="253.0" font-size="15" font-weight="700" fill="#eaeaea">40</text>
  <circle cx="267.5" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="255.5" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M209.5 104.0h30" fill="none"/><path d="M243.5 104.0l-8 -4v8z"/><path d="M209.5 104.0v30" fill="none"/><path d="M209.5 138.0l-4 -8h8z"/></g>
  <text x="247.5" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="205.5" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="310.0" cy="120.5" r="13.6" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M292.4 120.5h35.2M310.0 102.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="296.4" y="154.1" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="650.0" cy="120.5" r="13.6" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M632.4 120.5h35.2M650.0 102.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="663.6" y="154.1" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">2</tspan>  45.00, 5.00</text>
  <circle cx="310.0" cy="375.5" r="13.6" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M292.4 375.5h35.2M310.0 357.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="296.4" y="351.9" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 35.00</text>
  <circle cx="650.0" cy="375.5" r="13.6" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M632.4 375.5h35.2M650.0 357.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="663.6" y="351.9" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">4</tspan>  45.00, 35.00</text>
  <circle cx="492.8" cy="328.8" r="13.6" fill="#191919" stroke="#b3b3b3" stroke-width="1.5"/>
  <circle cx="492.8" cy="388.2" r="13.6" fill="#191919" stroke="#b3b3b3" stroke-width="1.5"/>
  <text x="492.8" y="306.1" text-anchor="middle" font-size="12" fill="#b3b3b3">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#b3b3b3">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 50 × 40&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>45.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>35.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>45.00</td><td>35.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>26.50</td><td>29.50</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>26.50</td><td>36.50</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Look at the last column to see where each number came from. For example, 15&nbsp;A is a design target, not a measured rating.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Measured circuit voltage</td><td>J3</td><td>&mdash;</td><td>&mdash;</td><td>30 V DC</td><td>Design limit</td></tr>
    <tr><td>Continuous current</td><td>J3</td><td>&mdash;</td><td>&mdash;</td><td>15 A</td><td>Design target; not qualified by a temperature test</td></tr>
    <tr><td>Sensor range</td><td>U1</td><td>&minus;20 A</td><td>&mdash;</td><td>20 A</td><td>Datasheet, 20 A part</td></tr>
    <tr><td>Current path resistance</td><td>U1</td><td>&mdash;</td><td>1.2 m&Omega;</td><td>&mdash;</td><td>Datasheet, 25 &deg;C</td></tr>
    <tr><td>Heat in the sensor path at 15 A</td><td>U1</td><td>&mdash;</td><td>0.27 W</td><td>&mdash;</td><td>Calculated</td></tr>
    <tr><td>Supply</td><td>A IN contact 2</td><td>4.5 V</td><td>5 V</td><td>5.5 V</td><td>Datasheet</td></tr>
    <tr><td>Sensor supply current</td><td>U1</td><td>&mdash;</td><td>10 mA</td><td>13 mA</td><td>Datasheet, 5.0 V</td></tr>
    <tr><td>Divider and light current</td><td>5 V rail</td><td>&mdash;</td><td>1.4 mA</td><td>&mdash;</td><td>Calculated: 0.25 mA per divider, 0.9 mA light</td></tr>
    <tr><td>Zero-current output</td><td>A IN contact 3</td><td>&mdash;</td><td>1.25 V</td><td>&mdash;</td><td>Calculated at 5.00 V, ideal sensor</td></tr>
    <tr><td>Sensitivity at the controller pin</td><td>A IN contact 3</td><td>48 mV/A</td><td>50 mV/A</td><td>52 mV/A</td><td>Calculated from the datasheet sensitivity, 5.00 V</td></tr>
    <tr><td>Monitor output</td><td>A IN contact 4</td><td>&mdash;</td><td>2.50 V</td><td>&mdash;</td><td>Calculated at 5.00 V</td></tr>
    <tr><td>Divider output at 5.5 V input</td><td>Contacts 3 and 4</td><td>&mdash;</td><td>2.75 V</td><td>2.753 V</td><td>Simulated at the resistor tolerance corner</td></tr>
    <tr><td>Output resistance</td><td>Contacts 3 and 4</td><td>&mdash;</td><td>5 k&Omega;</td><td>&mdash;</td><td>Calculated</td></tr>
    <tr><td>Step response to 90 %</td><td>Contact 3</td><td>&mdash;</td><td>0.115 ms</td><td>&mdash;</td><td>Simulated with an ideal sensor source</td></tr>
    <tr><td>Step response to 90 %</td><td>Contact 4</td><td>&mdash;</td><td>1.15 ms</td><td>&mdash;</td><td>Calculated</td></tr>
    <tr><td>Sensor filter</td><td>U1</td><td>&mdash;</td><td>2.5 kHz</td><td>&mdash;</td><td>Calculated</td></tr>
    <tr><td>Gap from current copper to other copper</td><td>Board</td><td>3.0 mm</td><td>&mdash;</td><td>&mdash;</td><td>Measured in the design files; not an isolation rating</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These are the limits of the parts, not operating conditions.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>Sensor supply, A IN contact 2</td><td>U1 supply voltage</td><td>8 V; &minus;0.1 V reversed (datasheet)</td></tr>
    <tr><td>Measured path</td><td>U1 overcurrent transient</td><td>100 A, one pulse of 100 ms (datasheet)</td></tr>
    <tr><td>Measured circuit voltage</td><td>Board</td><td>30 V DC; not for mains, isolation not certified</td></tr>
    <tr><td>Controller inputs, contacts 3 and 4</td><td>Prime analog inputs</td><td>3.3 V range; the board delivers at most 2.753 V</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

The ngspice model applied a 5.5&nbsp;V step to the 10&nbsp;k&Omega; dividers with opposing 0.1&nbsp;% resistor tolerances. The output reached 2.753&nbsp;V, and the 10&nbsp;nF current-output filter reached 90&nbsp;% of the step after about 0.115&nbsp;ms. The model used an unloaded output and an ideal sensor source. Measure input loading, power sequencing and current-path temperature in the installed circuit.

## Appendix: datasheet {#datasheets}

The first page of the sensor datasheet. Click the page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="https://assets.smoothieware.org/datasheets/21b345f7a98d3694/acs712.pdf"><img src="https://assets.smoothieware.org/images/extensions/acs712-current-sensor/datasheets/acs712-page1.png" alt="First page of the ACS712 Hall-effect current sensor datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/21b345f7a98d3694/acs712.pdf">ACS712 Hall-effect current sensor</a> — Allegro MicroSystems, 16 pages.</figcaption>
</figure>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
