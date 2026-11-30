---
layout: default
title: "ACS712 current sensor"
description: "A 20 A Hall-effect current sensor for low-voltage DC circuits on a Gadgeteer analog socket: wiring, scaling, limits, hazards and files."
permalink: /extensions/acs712-current-sensor
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Sensors and inputs</p>
    <h1 id="acs712-current-sensor">ACS712 current sensor</h1>
    <p class="xb-lead">Measures the current in a low-voltage DC wire, such as a spindle or heater supply, and reports it as a voltage the controller can read. The measured circuit stays isolated from the signal side inside the sensor.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/acs712-current-sensor/acs712-current-sensor-assembly-diagram.png" alt="Top view of the current sensor board with a screw terminal at the left and two Gadgeteer sockets along the top.">
    <figcaption>Top-view drawing with the screw terminal fitted.</figcaption>
  </figure>
</div>
<div class="xb-stats">
  <div class="xb-stat"><b>&plusmn;20 A</b><span>sensor range</span></div>
  <div class="xb-stat"><b>15 A</b><span>continuous design target</span></div>
  <div class="xb-stat"><b>30 V DC</b><span>maximum measured circuit</span></div>
  <div class="xb-stat"><b>50 mV/A</b><span>at the controller pin</span></div>
  <div class="xb-stat"><b>1.25 V</b><span>output at zero current</span></div>
  <div class="xb-stat"><b>60 &times; 40</b><span>millimetres, four M3 holes</span></div>
</div>
<nav class="xb-nav" aria-label="On this page">
  <a href="#specs">Tech specs</a>
  <a href="#tour">Board tour</a>
  <a href="#pinout">Pinout</a>
  <a href="#what-you-need">What you need</a>
  <a href="#get-started">Get started</a>
  <a href="#configuration">Configuration</a>
  <a href="#how-it-works">How it works</a>
  <a href="#options">Solder links</a>
  <a href="#chaining">Chaining</a>
  <a href="#troubleshooting">Troubleshooting</a>
  <a href="#downloads">Downloads</a>
  <a href="#mounting">Mounting</a>
  <a href="#electrical">Electrical</a>
  <a href="#simulation">Simulation</a>
  <a href="#datasheets">Datasheets</a>
</nav>
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>High current hazard.</strong> A loose terminal or thin wire can overheat and start a fire. Never connect mains or any circuit above 30&nbsp;V DC. Fuse the measured circuit at 15&nbsp;A or less.
</sl-alert>
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Do not connect the signal socket to the controller until the supply voltage and controller input limits are checked. At 5.5 V, the supply monitor divider can output about 2.753 V. Check startup and shutdown while the controller reference changes. Do not rely on this reading as the only overcurrent protection.
</sl-alert>

{:/nomarkdown}

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Watching the current of a 12 or 24&nbsp;V load, or detecting a stalled or open load</td></tr>
    <tr><td>Sensor</td><td>Allegro ACS712ELCTR-20A-T, 1.2&nbsp;m&Omega; path, 100&nbsp;mV/A nominal (96 to 104)</td></tr>
    <tr><td>Outputs</td><td>Contact 3: current signal; contact 4: monitor of the 5&nbsp;V supply, both divided by two</td></tr>
    <tr><td>Bandwidth</td><td>About 2.5&nbsp;kHz</td></tr>
    <tr><td>Supply</td><td>4.5 to 5.5&nbsp;V from the socket, about 10&nbsp;mA</td></tr>
    <tr><td>Connectors</td><td>Two-way 5&nbsp;mm screw terminal in series with one conductor; two Gadgeteer type A sockets</td></tr>
    <tr><td>Size</td><td>60 &times; 40&nbsp;mm, four M3 holes on a 50 &times; 30&nbsp;mm pattern; 2&nbsp;oz copper recommended</td></tr>
    <tr><td>Works with</td><td>Controller input voltage compatibility is not established; no firmware module scales the reading</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/acs712-current-sensor/acs712-current-sensor-assembly-diagram.png" alt="Top view of the current sensor board with 10 numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb xb-pl" href="#tour-1" style="left:21.8%;top:44.0%" aria-label="1: current terminal (j3)">1<span class="xb-pop"><b>Current terminal (J3)</b> — One wire of the measured circuit goes in at IN and leaves at OUT.</span></a>
      <a class="xb-mk" href="#tour-2" style="left:45.2%;top:50.0%" aria-label="2: current sensor (u1)">2<span class="xb-pop"><b>Current sensor (U1)</b> — Current flows through one side; the signal leaves isolated on the other.</span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:50.8%;top:10.0%" aria-label="3: input socket a in (j1)">3<span class="xb-pop"><b>Input socket A IN (J1)</b> — Current on contact 3, supply monitor on 4.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:73.4%;top:10.0%" aria-label="4: chain socket chain (j2)">4<span class="xb-pop"><b>Chain socket CHAIN (J2)</b> — Input 5 feeds chain 3 and input 6 feeds chain 6.</span></a>
      <a class="xb-mk" href="#tour-5" style="left:64.5%;top:51.2%" aria-label="5: signal divider (r1, r2)">5<span class="xb-pop"><b>Signal divider (R1, R2)</b> — Two 10&nbsp;k&Omega; resistors, 0.1&nbsp;%.</span></a>
      <a class="xb-mk xb-pr" href="#tour-6" style="left:77.4%;top:51.2%" aria-label="6: monitor divider (r3, r4)">6<span class="xb-pop"><b>Monitor divider (R3, R4)</b> — Reports the 5&nbsp;V rail with the same ratio.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:56.5%;top:52.4%" aria-label="7: filter capacitor (c3)">7<span class="xb-pop"><b>Filter capacitor (C3)</b> — Sets the sensor bandwidth.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:56.5%;top:40.5%" aria-label="8: supply capacitors (c1, c2)">8<span class="xb-pop"><b>Supply capacitors (C1, C2)</b> — On the sensor 5&nbsp;V.</span></a>
      <a class="xb-mk xb-pb" href="#tour-9" style="left:54.8%;top:27.4%" aria-label="9: chain links (jp5, jp6)">9<span class="xb-pop"><b>Chain links (JP5, JP6)</b> — Closed as delivered, accessible from the back.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-10" style="left:9.7%;top:14.3%" aria-label="10: mounting hole">10<span class="xb-pop"><b>Mounting hole</b> — One of four M3 holes. Keep hardware clear of the current copper.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Current terminal (J3)</b> — One wire of the measured circuit goes in at IN and leaves at OUT.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Current sensor (U1)</b> — Current flows through one side; the signal leaves isolated on the other.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Input socket A IN (J1)</b> — Current on contact 3, supply monitor on 4.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Chain socket CHAIN (J2)</b> — Input 5 feeds chain 3 and input 6 feeds chain 6.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Signal divider (R1, R2)</b> — Two 10&nbsp;k&Omega; resistors, 0.1&nbsp;%.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Monitor divider (R3, R4)</b> — Reports the 5&nbsp;V rail with the same ratio.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Filter capacitor (C3)</b> — Sets the sensor bandwidth.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Supply capacitors (C1, C2)</b> — On the sensor 5&nbsp;V.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Chain links (JP5, JP6)</b> — Closed as delivered, accessible from the back.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Mounting hole</b> — One of four M3 holes. Keep hardware clear of the current copper.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

The terminal side and the socket side must never be connected to each other.

### J3: measured conductor

Use either the screw terminal or the matching two-contact header. Fit one
connector per board. Check the current limit of the exact header and mating
lead before using that option.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Terminal</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>IN</td><td>From the supply side. Current entering here reads positive</td></tr>
    <tr><td>OUT</td><td>To the load side</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### J1: input socket (A IN)

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Signal</th><th>Use</th><th>Prime header GH</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Passed to the chain</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Sensor supply</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">I_OUT</span></td><td>Current signal</td><td>PC3 (MCU ADC1 channel 13, firmware logical channel 5)</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">V_MON</span></td><td>5 V monitor</td><td>PA3 (MCU ADC1 channel 15, firmware logical channel 6)</td></tr>
    <tr><td>5</td><td>Spare analog input</td><td>To chain contact 3 through JP5</td><td>PC2</td></tr>
    <tr><td>6</td><td>Spare GPIO</td><td>To chain contact 6 through JP6</td><td>PF2</td></tr>
    <tr><td>7 to 9</td><td>Open</td><td>Unused</td><td>PI10, PH7, PB12</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Signal ground</td><td>GND</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>A DC circuit of 30 V or less</b><span>Fused at 15&nbsp;A or less.</span></div>
  <div class="xb-card"><b>Heavy wire and ferrules</b><span>Rated for the current; up to the terminal&rsquo;s limit.</span></div>
  <div class="xb-card"><b>Two analog inputs</b><span>Prime header GH contacts 3 and 4.</span></div>
  <div class="xb-card"><b>A multimeter</b><span>To record the zero reading and check the scale.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

![Smoothieboard Prime reads the ACS712 while a separately powered 12 V enclosure fan draws current through its positive terminal.](/images/extensions/acs712-current-sensor/fan-wiring.png)

Put the ACS712 in series with the positive lead of a 12 V enclosure fan. Use a regulated 12 V DC brick and a polarized output adapter rated for the fan current. Size the fuse for the fan and wiring. Connect the load return directly to the supply and connect Prime G_H (J39) to the board’s A IN socket.

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Remove all power</h3>
    <p>Switch off and discharge the measured circuit and the controller.</p>
  </li>
  <li class="xb-step">
    <h3>Insert the board</h3>
    <p>Break one conductor; supply side to IN, load side to OUT. Tighten firmly and relieve strain.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the signal side</h3>
    <p>First check that both signal voltages remain within the controller input limits over the entire supply range; do not connect J1 until this is established.</p>
  </li>
  <li class="xb-step">
    <h3>Read zero</h3>
    <p>Power the controller with the load off and measure test points I_OUT and V_MON.</p>
    <p class="xb-expect">By design about 1.25&nbsp;V and 2.50&nbsp;V at a 5.00&nbsp;V supply.</p>
  </li>
  <li class="xb-step">
    <h3>Check with load</h3>
    <p>Apply a known current and compare. Watch the temperature of terminals and copper on the first long run.</p>
    <p class="xb-expect">I_OUT should rise by about 0.050&nbsp;V per ampere at a 5.00&nbsp;V supply.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Show amperes</td><td>None</td><td>No SmoothieV2 module scales this sensor</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Software can compute current as `(V3 / V4 - zero_ratio) / slope`. Measure `zero_ratio` with no current and obtain `slope` with a known current. The nominal ratio is 0.50 at zero current and changes by 0.020 per ampere. Sample both contacts with the sensor powered and discard readings when the supply monitor is near zero.

### Check whether the fan is drawing current {#config-fan-current}

Use the fan wiring above. With the load switched off, record the zero reading. With the fan at a steady speed, record its running current and check that the two readings are far enough apart to distinguish reliably. A custom monitor can compare both readings after the start-up period. It cannot tell whether a motor is turning just because the motor draws current.

### Flag an unexpected load {#config-current-alarm}

For a custom overcurrent alarm, calibrate with a known load in the same direction as the intended current. Choose a threshold beyond normal operating variation and account for start-up peaks. Keep the correctly rated fuse in the circuit. The Temperature Switch module reads a temperature source and has no current input on this board. For firmware support, contact [wolf.arthur@gmail.com](mailto:wolf.arthur@gmail.com).

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
<svg viewBox="0 0 1000 200" role="img" aria-labelledby="xb-amps-how-t">
<title id="xb-amps-how-t">Current through the sensor makes a magnetic field that is turned into a scaled voltage.</title>
<rect x="20.0" y="20" width="200" height="62" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="120.0" y="47.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">J3 IN</text><text x="120.0" y="67.0" text-anchor="middle" font-size="12" fill="#b3b3b3">measured current</text>
<path d="M220.0 51H400.0" stroke="#b3b3b3" stroke-width="3"/><path d="M400.0 51l-9 -5v10z" fill="#b3b3b3"/>
<rect x="400.0" y="20" width="200" height="62" rx="8" fill="#1f2226" stroke="#5fb3ff" stroke-width="1.5"/><text x="500.0" y="47.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">U1 path</text><text x="500.0" y="67.0" text-anchor="middle" font-size="12" fill="#b3b3b3">1.2 milliohm</text>
<path d="M600.0 51H780.0" stroke="#b3b3b3" stroke-width="3"/><path d="M780.0 51l-9 -5v10z" fill="#b3b3b3"/>
<rect x="780.0" y="20" width="200" height="62" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="880.0" y="47.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">J3 OUT</text><text x="880.0" y="67.0" text-anchor="middle" font-size="12" fill="#b3b3b3">to load</text>
<rect x="20.0" y="110" width="200" height="62" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="120.0" y="137.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">U1 Hall</text><text x="120.0" y="157.0" text-anchor="middle" font-size="12" fill="#b3b3b3">isolated</text>
<path d="M220.0 141H400.0" stroke="#b3b3b3" stroke-width="3"/><path d="M400.0 141l-9 -5v10z" fill="#b3b3b3"/>
<rect x="400.0" y="110" width="200" height="62" rx="8" fill="#1f2226" stroke="#5fb3ff" stroke-width="1.5"/><text x="500.0" y="137.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">10 k / 10 k</text><text x="500.0" y="157.0" text-anchor="middle" font-size="12" fill="#b3b3b3">scale</text>
<path d="M600.0 141H780.0" stroke="#b3b3b3" stroke-width="3"/><path d="M780.0 141l-9 -5v10z" fill="#b3b3b3"/>
<rect x="780.0" y="110" width="200" height="62" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="880.0" y="137.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">J1.3</text><text x="880.0" y="157.0" text-anchor="middle" font-size="12" fill="#b3b3b3">to ADC</text>
</svg>
  </div>
  <figcaption>Power path above, signal path below.</figcaption>
</figure>
{:/nomarkdown}

The sensor senses the magnetic field of the current in its internal conductor, so no electrical connection exists between the two sides. Its output sits at half the 5&nbsp;V supply and moves by 100&nbsp;mV per ampere. The equal resistors halve the output. At a 5.5&nbsp;V rail the resulting voltage can reach 2.753&nbsp;V. Verify the input voltage limit during power sequencing. Because both zero and scale follow the 5&nbsp;V supply, the second divider lets software correct for it.

## Solder links {#options}

Both chain links are closed as delivered. Cut a link to disconnect its forwarded signal. Restore it by bridging the two pads with solder. Cut JP10 to turn off the red 5 V light.

| Rear link | As delivered | Connection |
| --- | --- | --- |
| JP5 | Closed | Input contact 5 to chain contact 3 |
| JP6 | Closed | Input contact 6 to chain contact 6 |
| JP10 | Closed | 5 V indicator supply |

## Chaining {#chaining}

The current sensor uses host contacts 3 and 4. On Smoothieboard v2 Prime GH, the remaining analog input on host contact 5 comes out at chain contact 3. GPIO on host contact 6 stays at chain contact 6.

| Chain contact | Comes from | Use |
| --- | --- | --- |
| 1 | Host contact 1 | 3.3 V supply |
| 2 | Host contact 2 | 5 V supply |
| 3 | Host contact 5 through JP5 | Spare analog input on Prime GH |
| 4, 5 | Open | Unused |
| 6 | Host contact 6 through JP6 | Spare GPIO on Prime GH |
| 7–9 | Open | Unused |
| 10 | Host contact 10 | Ground |

Check the downstream board's pin assignment and current draw. Only one board may drive an analog or GPIO line.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Likely cause</th><th>What to check</th></tr></thead>
  <tbody>
    <tr><td>Reading stuck near zero volts</td><td>No 5 V</td><td>Test point +5V</td></tr>
    <tr><td>Zero is not exactly 1.25 V</td><td>5 V tolerance and sensor offset</td><td>Record the zero and use the monitor</td></tr>
    <tr><td>Current reads negative</td><td>IN and OUT exchanged</td><td>Swap with the power off, or invert in software</td></tr>
    <tr><td>Noisy reading</td><td>Switching loads</td><td>Average many samples</td></tr>
    <tr><td>Terminal or copper hot</td><td>Loose connection or too much current</td><td>Switch off at once</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Use the rear test points to check the supplies, current output and supply monitor.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <caption>v02 revision indicator</caption>
  <thead><tr><th>Light</th><th>Lit means</th></tr></thead>
  <tbody>
    <tr><td>D1, red</td><td>The sensor has a 5 V supply. Open JP10 to disable the light.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}


Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/).

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/acs712-current-sensor/acs712-schematic.pdf">Schematic (PDF)</a></td><td>The circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/acs712-bom.csv">Parts list (CSV)</a></td><td>Components, values, footprints and assembly status</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/acs712-current-sensor-assembly-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/acs712-header-top.png">Header assembly (PNG)</a></td><td>Top view with the 2.54 mm header fitted</td></tr>
    <tr><td><a href="/images/extensions/acs712-current-sensor/acs712-header-bom.csv">Header assembly parts list (CSV)</a></td><td>Assembly status for the header option</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

For drilling a mounting plate or designing an enclosure. Positions are hole centres, in millimetres, measured from the top-left corner with the board seen from the component side. Keep metal spacers and wiring away from the current terminal and copper; keep strong magnets and heavy wires away from the sensor.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-amps-mount-t">
  <title id="xb-amps-mount-t">Mounting drawing of the current sensor board, component side: outline 60 by 40 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#b3b3b3">COMPONENT SIDE · millimetres</text>
  <rect x="225.0" y="78.0" width="510.0" height="340.0" rx="8.5" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/>
  <g stroke="#b3b3b3" stroke-width="1.2" fill="none"><path d="M225.0 56H735.0"/><path d="M225.0 50V62"/><path d="M735.0 50V62"/><path d="M761.0 78.0V418.0"/><path d="M755.0 78.0h12"/><path d="M755.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">60</text>
  <text x="773.0" y="253.0" font-size="15" font-weight="700" fill="#eaeaea">40</text>
  <circle cx="225.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="213.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M167.0 104.0h30" fill="none"/><path d="M201.0 104.0l-8 -4v8z"/><path d="M167.0 104.0v30" fill="none"/><path d="M167.0 138.0l-4 -8h8z"/></g>
  <text x="205.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="163.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="267.5" cy="120.5" r="13.6" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M249.9 120.5h35.2M267.5 102.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="253.9" y="154.1" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="692.5" cy="120.5" r="13.6" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M674.9 120.5h35.2M692.5 102.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="706.1" y="154.1" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">2</tspan>  55.00, 5.00</text>
  <circle cx="267.5" cy="375.5" r="13.6" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M249.9 375.5h35.2M267.5 357.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="253.9" y="351.9" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 35.00</text>
  <circle cx="692.5" cy="375.5" r="13.6" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M674.9 375.5h35.2M692.5 357.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="706.1" y="351.9" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">4</tspan>  55.00, 35.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#b3b3b3">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 60 × 40&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>55.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>35.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>55.00</td><td>35.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Every figure is a design value, a calculated or simulated value, or a manufacturer&rsquo;s data sheet value, as the last column says. A dash means no figure is given.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis</th></tr></thead>
  <tbody>
    <tr><td>Measured circuit voltage</td><td>J3</td><td>&mdash;</td><td>&mdash;</td><td>30 V DC</td><td>Design limit</td></tr>
    <tr><td>Continuous current</td><td>J3</td><td>&mdash;</td><td>&mdash;</td><td>15 A</td><td>Design target</td></tr>
    <tr><td>Supply</td><td>5 V</td><td>4.5 V</td><td>5 V</td><td>5.5 V</td><td>Allegro data sheet</td></tr>
    <tr><td>Zero-current output</td><td>Contact 3</td><td>&mdash;</td><td>1.25 V</td><td>&mdash;</td><td>Calculated at 5.00 V, ideal sensor</td></tr>
    <tr><td>Output with VIOUT at 4.5 V</td><td>Contact 3</td><td>&mdash;</td><td>2.25 V</td><td>&mdash;</td><td>Calculated with nominal resistors</td></tr>
    <tr><td>Divider output at 5.5 V input</td><td>Contacts 3 and 4</td><td>&mdash;</td><td>2.75 V</td><td>2.753 V</td><td>Simulated at resistor tolerance corner</td></tr>
    <tr><td>Filter step response, 90 %</td><td>Contact 3</td><td>&mdash;</td><td>0.115 ms</td><td>&mdash;</td><td>Simulated with ideal sensor source</td></tr>
    <tr><td>Heat in the sensor path at 15 A</td><td>U1</td><td>&mdash;</td><td>0.27 W</td><td>&mdash;</td><td>Calculated</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Part</th><th>Limit</th><th>Use on this board</th></tr></thead>
  <tbody>
    <tr><td>Measured voltage</td><td>30 V DC</td><td>12 or 24 V circuits</td></tr>
    <tr><td>Current</td><td>15 A target</td><td>Fuse upstream</td></tr>
    <tr><td>Isolation</td><td>Not certified</td><td>Low voltage only</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

The ngspice model applied a 5.5 V step to the 10 kΩ dividers with opposing 0.1% resistor tolerances. The output reached 2.753 V, and the 10 nF current-output filter reached 90% of the step after about 115 µs. The model used an unloaded output and an ideal sensor source. Measure input loading, power sequencing and current-path temperature in the installed circuit.

## Appendix: datasheet {#datasheets}

The first page of the sensor data sheet. Click the page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="https://assets.smoothieware.org/datasheets/21b345f7a98d3694/acs712.pdf"><img src="https://assets.smoothieware.org/images/extensions/acs712-current-sensor/datasheets/acs712-page1.png" alt="First page of the ACS712 Hall-effect current sensor datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/21b345f7a98d3694/acs712.pdf">ACS712 Hall-effect current sensor</a> — Allegro MicroSystems, 16 pages.</figcaption>
</figure>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
