---
layout: default
title: "Three-channel A5984 stepper driver board"
description: "Three stepper motor drivers on one board, using the Allegro A5984: STEP and DIR for X, Y and Z, a current trimmer per motor, separate DC motor power. Pinout, wiring, configuration and limits."
permalink: /extensions/three-channel-a5984-stepper-driver
---

{% include _includes/extension-board-page.html %}

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Do not order revision 11 or earlier.</b> Those revisions connect the motor supply to the XT30 connector the wrong way round. Revision 14, described here, corrects it but has not been built: check your connector and plug against the &minus; and + marks with a meter before applying power.
</sl-alert>

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Motors</p>
    <span id="three-channel-a5984-stepper-driver"></span>
    <p class="xb-lead">Three bipolar stepper motor drivers on one 60 × 90&nbsp;mm board, for example for the X, Y and Z axes. Each channel is an <a href="/images/extensions/three-channel-a5984-stepper-driver/datasheets/a5984.pdf">A5984</a> driver with its own current trimmer, controlled by STEP and DIR from a single ten-way cable. Connect motor power through the fitted screw terminal or XT30.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/three-channel-a5984-stepper-driver/three-channel-a5984-stepper-driver-assembly-diagram.png" alt="Top view of the Three-channel A5984 stepper driver board: XT30 power input and the alternative screw-terminal position on the top edge, two ten-pin connectors and a column of twelve indicator lights on the left, three driver channels with their trimmers in the middle, three four-way motor terminals on the right edge and the brake resistor terminal at the bottom.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>3 motors</b><span>bipolar stepper channels</span></div>
  <div class="xb-stat"><b><a href="/images/extensions/three-channel-a5984-stepper-driver/datasheets/a5984.pdf">A5984</a></b><span>Allegro driver on each channel</span></div>
  <div class="xb-stat"><b>1.375 A</b><span>peak at the top of the trimmer, calculated</span></div>
  <div class="xb-stat"><b>2 options</b><span>screw terminal or XT30 power input</span></div>
  <div class="xb-stat"><b>1/32</b><span>finest microstep setting</span></div>
  <div class="xb-stat"><b>60 × 90</b><span>millimetres, four layers</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  Do not fabricate or power this board until the operating limits have been verified with the intended supply, load and cooling. Check polarity, fit a fuse in the DC supply lead and switch off motor power before connecting or disconnecting a motor.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <a href="#current">Set each trimmer</a> before connecting motors. Verify actual coil current and use a fan under the board. The 2&nbsp;A chip limit is an absolute maximum.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Drive three bipolar stepper motors from STEP and DIR signals</td></tr>
    <tr><td>Drivers</td><td>Three <a href="/images/extensions/three-channel-a5984-stepper-driver/datasheets/a5984.pdf">A5984GLP</a>, each with two 0.1&nbsp;&Omega; sense resistors</td></tr>
    <tr><td>Motor power</td><td>One DC supply for all channels, through either the screw terminal or XT30. The board is marked 8 to 32&nbsp;V; not yet verified by test.</td></tr>
    <tr><td>Motor current</td><td>One trimmer per channel. Peak current = VREF / 0.8&nbsp;&Omega;, 0 to 1.375&nbsp;A nominal (calculated)</td></tr>
    <tr><td>Microstepping</td><td>Full step to 1/32, set per channel with three rear solder links</td></tr>
    <tr><td>Control</td><td>STEP and DIR per motor and one shared active-low enable, 3.3&nbsp;V logic</td></tr>
    <tr><td>Connectors</td><td>INPUT Y and CHAIN Y are 10-pin Gadgeteer type Y. Each motor output takes a screw terminal or a 2.54&nbsp;mm header. The supply takes a 5.08&nbsp;mm screw terminal or a horizontal XT30.</td></tr>
    <tr><td>Protection</td><td>In the driver chip: overcurrent latch, thermal shutdown, undervoltage lockout. On the board: <a href="/images/extensions/three-channel-a5984-stepper-driver/datasheets/lm7480-q1.pdf">LM74800-Q1</a> input protection for reverse polarity and overvoltage, plus a regenerative braking circuit.</td></tr>
    <tr><td>Cooling</td><td>Fan under the board, mounted on a separate bracket</td></tr>
    <tr><td>Size</td><td>60 × 90&nbsp;mm, four copper layers, four M3 mounting holes</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a>, or any controller with 3.3&nbsp;V STEP and DIR outputs</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side; channel X is at the top, Y in the middle and Z at the bottom.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/three-channel-a5984-stepper-driver/three-channel-a5984-stepper-driver-assembly-diagram.png" alt="Top view of the Three-channel A5984 stepper driver board with thirteen numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pl" href="#tour-1" style="left:16.9%;top:51.6%" aria-label="1: input connector (input y)">1<span class="xb-pop"><b>Input connector (INPUT Y)</b> — a 2×5, 1.27 mm Gadgeteer Y connector on the left edge that brings STEP and DIR for all three motors, the shared enable line, 3.3 V, 5 V and ground from the controller.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-2" style="left:16.9%;top:33.7%" aria-label="2: chain connector (chain y)">2<span class="xb-pop"><b>Chain connector (CHAIN Y)</b> — a second connector, printed SAME PINS CHAIN Y, wired contact for contact to the input through rear solder links that ship bridged. It passes 5 V and all seven control signals on.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-3" style="left:19.84%;top:22.28%" aria-label="3: indicator lights">3<span class="xb-pop"><b>Indicator lights</b> — twelve lights in one column beside their printed names: 5V (red), VM (yellow), STEP and DIR for each motor and DRV OFF (blue), then FAULT X, Y and Z (red). Rear solder links switch each one off.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:38.39%;top:9.78%" aria-label="4: motor power input">4<span class="xb-pop"><b>Motor power input</b> — fit either the XT30, printed + on the left and − on the right, or a 5.08 mm screw terminal in the position beside it marked OR 5.08, printed − on the left and + on the right.</span></a>
      <a class="xb-mk" href="#tour-5" style="left:58.7%;top:50.0%" aria-label="5: driver chips">5<span class="xb-pop"><b>Driver chips</b> — three Allegro A5984 stepper drivers, one per motor, X at the top. Each has an exposed pad soldered to the board on its underside.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:60.6%;top:42.9%" aria-label="6: current trimmers">6<span class="xb-pop"><b>Current trimmers</b> — the trimmer above each driver, printed I X, I Y and I Z, sets that motor’s current. The single pad on its left is the wiper, where you measure VREF.</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:42.3%;top:24.0%" aria-label="7: supply capacitors">7<span class="xb-pop"><b>Supply capacitors</b> — two 47 µF, 63 V capacitors for each driver, to the left of the chips.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-8" style="left:88.7%;top:13.0%" aria-label="8: motor x terminal">8<span class="xb-pop"><b>Motor X terminal</b> — a four-way screw terminal on the right edge, printed 2B, 2A, 1A and 1B from top to bottom. The 2.54 mm header beside it is wired in parallel, for a plug instead.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-9" style="left:88.7%;top:40.2%" aria-label="9: motor y terminal">9<span class="xb-pop"><b>Motor Y terminal</b> — the same four contacts and parallel header for the second motor.</span></a>
      <a class="xb-mk xb-pr" href="#tour-10" style="left:88.7%;top:67.4%" aria-label="10: motor z terminal">10<span class="xb-pop"><b>Motor Z terminal</b> — the same four contacts and parallel header for the third motor.</span></a>
      <a class="xb-mk xb-pl" href="#tour-11" style="left:7.7%;top:68.4%" aria-label="11: fan connector">11<span class="xb-pop"><b>Fan connector</b> — a three-pin PC fan header on the left edge, printed FAN; the third pin, for a speed signal, is not connected. A rear solder selector chooses 5 V or the motor supply for it.</span></a>
      <a class="xb-mk" href="#tour-12" style="left:51.6%;top:86.2%" aria-label="12: brake resistor terminal">12<span class="xb-pop"><b>Brake resistor terminal</b> — a two-way 5.08 mm screw terminal on the bottom edge, printed BRAKE RESISTOR, for the external resistor that takes the energy a slowing motor sends back. Its wires enter from the board edge. The two-pin 2.54 mm row behind it, printed VM and BRK, is the same pair of contacts in the same order, for a pin-header lead instead of the terminal.</span></a>
      <a class="xb-mk xb-pr" href="#tour-13" style="left:90.3%;top:93.5%" aria-label="13: board mounting holes">13<span class="xb-pop"><b>Board mounting holes</b> — four 3.2 mm non-plated holes in the corners, 50 × 80 mm apart. The six smaller holes beside the motor terminals and the power input are for cable ties.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Input connector (INPUT Y)</b> — a 2×5, 1.27 mm Gadgeteer Y connector on the left edge that brings STEP and DIR for all three motors, the shared enable line, 3.3 V, 5 V and ground from the controller.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain connector (CHAIN Y)</b> — a second connector, printed SAME PINS CHAIN Y, wired contact for contact to the input through rear solder links that ship bridged. It passes 5 V and all seven control signals on.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Indicator lights</b> — twelve lights in one column beside their printed names: 5V (red), VM (yellow), STEP and DIR for each motor and DRV OFF (blue), then FAULT X, Y and Z (red). Rear solder links switch each one off.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Motor power input</b> — fit either the XT30, printed + on the left and − on the right, or a 5.08 mm screw terminal in the position beside it marked OR 5.08, printed − on the left and + on the right.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Driver chips</b> — three Allegro <a href="/images/extensions/three-channel-a5984-stepper-driver/datasheets/a5984.pdf">A5984</a> stepper drivers, one per motor, X at the top. Each has an exposed pad soldered to the board on its underside.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Current trimmers</b> — the trimmer above each driver, printed I X, I Y and I Z, sets that motor’s current. The single pad on its left is the wiper, where you measure VREF.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Supply capacitors</b> — two 47 µF, 63 V capacitors for each driver, to the left of the chips.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Motor X terminal</b> — a four-way screw terminal on the right edge, printed 2B, 2A, 1A and 1B from top to bottom. The 2.54 mm header beside it is wired in parallel, for a plug instead.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Motor Y terminal</b> — the same four contacts and parallel header for the second motor.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Motor Z terminal</b> — the same four contacts and parallel header for the third motor.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Fan connector</b> — a three-pin PC fan header on the left edge, printed FAN; the third pin, for a speed signal, is not connected. A rear solder selector chooses 5 V or the motor supply for it.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Brake resistor terminal</b> — a two-way 5.08 mm screw terminal on the bottom edge, printed BRAKE RESISTOR, for the external resistor that takes the energy a slowing motor sends back. Its wires enter from the board edge. The two-pin 2.54 mm row behind it, printed VM and BRK, is the same pair of contacts in the same order, for a pin-header lead instead of the terminal.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Board mounting holes</b> — four 3.2 mm non-plated holes in the corners, 50 × 80 mm apart. The six smaller holes beside the motor terminals and the power input are for cable ties.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### INPUT Y: control connector

Connect INPUT Y to the header labelled **G_F** (J37) on the Smoothieboard V2 Prime (Prime2590 and Prime2660 designs) with a straight ten-way cable. The last column is the name you use for each pin in the configuration file.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>What it does</th><th>Prime pin (header G_F)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Logic supply for the current trimmers and links</td><td>3.3 V</td></tr>
    <tr><td>2</td><td>5 V</td><td>Logic-side indicators and optional fan supply</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">X STEP</span></td><td>Motor X moves one microstep on each rising edge</td><td><code>PB1</code></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">X DIR</span></td><td>Motor X direction</td><td><code>PJ4</code></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">ENABLE</span></td><td>All three drivers; low enables, high or unconnected disables</td><td><code>PA4</code></td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">Y STEP</span></td><td>Motor Y step</td><td><code>PG0</code></td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">Y DIR</span></td><td>Motor Y direction</td><td><code>PJ3</code></td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">Z STEP</span></td><td>Motor Z step</td><td><code>PG1</code></td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">Z DIR</span></td><td>Motor Z direction</td><td><code>PJ2</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground, shared with the motor supply minus</td><td>GND</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Connector pin positions">
  <svg viewBox="0 0 1000 320" role="img" aria-labelledby="xb-a3-conn">
    <title id="xb-a3-conn">INPUT Y seen from above: odd pins 1 to 9 in the left column beside the notch, even pins 2 to 10 in the right column, pin 1 at the top. Pin 1 3.3 V, 2 5 V, 3 X STEP, 4 X DIR, 5 ENABLE, 6 Y STEP, 7 Y DIR, 8 Z STEP, 9 Z DIR, 10 ground.</title>
    <rect x="400" y="24" width="200" height="268" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="392" y="132" width="16" height="52" fill="#0d0f12" stroke="#939393"/><text x="384" y="139" text-anchor="end" font-size="13" fill="#b3b3b3">notch</text><rect x="438" y="45" width="34" height="34" rx="5" fill="#c9a14a"/><text x="455" y="67" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">1</text><text x="250" y="67" text-anchor="end" font-size="16" fill="#ff8a65">3V3</text><path d="M262 62H431" fill="none" stroke="#606060" stroke-width="1.5"/><rect x="528" y="45" width="34" height="34" rx="5" fill="#c9a14a"/><text x="545" y="67" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">2</text><text x="750" y="67" text-anchor="start" font-size="16" fill="#ffb74d">5V</text><path d="M569 62H738" fill="none" stroke="#606060" stroke-width="1.5"/><rect x="438" y="93" width="34" height="34" rx="5" fill="#c9a14a"/><text x="455" y="115" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">3</text><text x="250" y="115" text-anchor="end" font-size="16" fill="#5fb3ff">X STEP</text><path d="M262 110H431" fill="none" stroke="#606060" stroke-width="1.5"/><rect x="528" y="93" width="34" height="34" rx="5" fill="#c9a14a"/><text x="545" y="115" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">4</text><text x="750" y="115" text-anchor="start" font-size="16" fill="#5fb3ff">X DIR</text><path d="M569 110H738" fill="none" stroke="#606060" stroke-width="1.5"/><rect x="438" y="141" width="34" height="34" rx="5" fill="#c9a14a"/><text x="455" y="163" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">5</text><text x="250" y="163" text-anchor="end" font-size="16" fill="#ffcc33">ENABLE</text><path d="M262 158H431" fill="none" stroke="#606060" stroke-width="1.5"/><rect x="528" y="141" width="34" height="34" rx="5" fill="#c9a14a"/><text x="545" y="163" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">6</text><text x="750" y="163" text-anchor="start" font-size="16" fill="#5fb3ff">Y STEP</text><path d="M569 158H738" fill="none" stroke="#606060" stroke-width="1.5"/><rect x="438" y="189" width="34" height="34" rx="5" fill="#c9a14a"/><text x="455" y="211" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">7</text><text x="250" y="211" text-anchor="end" font-size="16" fill="#5fb3ff">Y DIR</text><path d="M262 206H431" fill="none" stroke="#606060" stroke-width="1.5"/><rect x="528" y="189" width="34" height="34" rx="5" fill="#c9a14a"/><text x="545" y="211" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">8</text><text x="750" y="211" text-anchor="start" font-size="16" fill="#5fb3ff">Z STEP</text><path d="M569 206H738" fill="none" stroke="#606060" stroke-width="1.5"/><rect x="438" y="237" width="34" height="34" rx="5" fill="#c9a14a"/><text x="455" y="259" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">9</text><text x="250" y="259" text-anchor="end" font-size="16" fill="#5fb3ff">Z DIR</text><path d="M262 254H431" fill="none" stroke="#606060" stroke-width="1.5"/><rect x="528" y="237" width="34" height="34" rx="5" fill="#c9a14a"/><text x="545" y="259" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">10</text><text x="750" y="259" text-anchor="start" font-size="16" fill="#b3b3b3">GND</text><path d="M569 254H738" fill="none" stroke="#606060" stroke-width="1.5"/>
  </svg>
  </div>
  <figcaption>INPUT Y seen from above, in the same orientation as the board tour. CHAIN Y has the same layout. The drawing is enlarged; the real pins are 1.27&nbsp;mm apart.</figcaption>
</figure>
{:/nomarkdown}

### Motor headers: X, Y and Z

The pin names are printed beside each header. Pin 1 is **1B**, at the bottom of each header.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Printed</th><th>Coil</th><th>Driver output</th></tr></thead>
  <tbody>
    <tr><td>4 (top)</td><td>2B</td><td>Coil 2</td><td>OUT2B</td></tr>
    <tr><td>3</td><td>2A</td><td>Coil 2</td><td>OUT2A</td></tr>
    <tr><td>2</td><td>1A</td><td>Coil 1</td><td>OUT1A</td></tr>
    <tr><td>1 (bottom)</td><td>1B</td><td>Coil 1</td><td>OUT1B</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Motor power input

Fit either the screw terminal or the horizontal XT30. Both feed the input protection stage. Connect one supply through the fitted connector. Both positions sit side by side on the north edge. The brake resistor terminal is on the south edge, and pairs of small holes beside the connectors take cable ties.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Marking</th><th>Signal</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>+ (screw terminal pin 1, XT30 pin 2)</td><td>Motor supply</td><td>DC input. Verify the polarity of the fitted connector before wiring.</td></tr>
    <tr><td>− (screw terminal pin 2, XT30 pin 1)</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Common with controller ground</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><h3>Controller</h3><p>A Smoothieboard V2 Prime, or a controller with seven free 3.3&nbsp;V outputs and a harness that supplies 3.3&nbsp;V and common ground.</p></div><div class="xb-card"><h3>Ribbon cable</h3><p>Ten ways, 1.27&nbsp;mm connector pitch 2×5, wired pin 1 to pin 1.</p></div><div class="xb-card"><h3>Motors</h3><p>Up to three bipolar stepper motors with four leads, with 1×4 2.54&nbsp;mm plugs.</p></div><div class="xb-card"><h3>Power supply</h3><p>A DC supply with a fuse sized for your wiring and qualified load.</p></div><div class="xb-card"><h3>Fan</h3><p>A fan on a separate bracket, aimed at the underside of the three driver stages. Use the hole pattern in the fan’s drawing for the bracket. The four 3.2&nbsp;mm non-plated PCB holes are on a 60&nbsp;×&nbsp;80&nbsp;mm grid.</p></div><div class="xb-card"><h3>Tools</h3><p>A multimeter and a small insulated screwdriver for the trimmers.</p></div></div>
{:/nomarkdown}

## Get started {#get-started}

The sequence below describes the intended setup. Use it only after the hardware checks listed above are complete.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Stepper board wiring" style="overflow-x:auto">
  <svg viewBox="0 0 1360 1010" style="min-width:720px" role="img" aria-labelledby="xb-a3-wire" font-family="sans-serif" fill="#ddd">
    <title id="xb-a3-wire">A ten-way ribbon joins Smoothieboard V2 Prime header G_F to INPUT Y on the west edge of the extension board. A fused two-core lead from the motor supply ends in an XT30 plug on the board&#8217;s north edge. Three stepper motors connect to the screw terminals on the east edge, and a brake resistor to the terminal on the south edge.</title>
    <image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="20.0" y="40.0" width="529.0" height="285.2"/>
    <image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20.0" y="390.0" width="533.6" height="533.6"/>
    <image href="/images/extensions/three-channel-a5984-stepper-driver/three-channel-a5984-stepper-driver-assembly-diagram.png" x="660.0" y="410.0" width="285.2" height="423.2"/>
    <image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="1010.0" y="300.0" width="324.3" height="197.1"/>
    <g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M937.8 471.5H1002.4V378.8H1029.5" stroke="#4b93c4"/><path d="M937.8 494.9H1007.7V390.7H1029.5" stroke="#d9bd45"/><path d="M937.8 518.3H1012.9V402.5H1029.5" stroke="#d4553c"/><path d="M937.8 541.7H1018.2V414.3H1029.5" stroke="#6cb35a"/></g>
    <image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="1010.0" y="530.0" width="324.3" height="197.1"/>
    <g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M937.8 586.5H991.9V608.8H1029.5" stroke="#4b93c4"/><path d="M937.8 609.9H986.7V620.7H1029.5" stroke="#d9bd45"/><path d="M937.8 633.3H981.4V632.5H1029.5" stroke="#d4553c"/><path d="M937.8 656.7H976.1V644.3H1029.5" stroke="#6cb35a"/></g>
    <image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="1010.0" y="760.0" width="324.3" height="197.1"/>
    <g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M937.8 701.5H965.6V838.8H1029.5" stroke="#4b93c4"/><path d="M937.8 724.9H960.4V850.7H1029.5" stroke="#d9bd45"/><path d="M937.8 748.3H955.1V862.5H1029.5" stroke="#d4553c"/><path d="M937.8 771.7H949.9V874.3H1029.5" stroke="#6cb35a"/></g>
    <text x="1334.3" y="292.0" text-anchor="end" font-size="17" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Motor X</text>
    <text x="1334.3" y="522.0" text-anchor="end" font-size="17" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Motor Y</text>
    <text x="1334.3" y="752.0" text-anchor="end" font-size="17" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Motor Z</text>
    <g fill="none" stroke-linejoin="round"><path d="M274.9 681.3L610.0 681.3L610.0 628.5L708.3 628.5" stroke="#807f99" stroke-width="14"/><path d="M274.9 681.3L610.0 681.3L610.0 628.5L708.3 628.5" stroke="#ede4f0" stroke-width="9"/><path d="M274.9 681.3L610.0 681.3L610.0 628.5L708.3 628.5" stroke="#b55c59" stroke-width="1.6"/></g>
    <rect x="251.5" y="666.1" width="46.9" height="30.4" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="263.2" cy="690.2" r="2.2" fill="#ffcc33"/>
    <rect x="693.1" y="605.0" width="30.4" height="46.9" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="705.4" cy="616.8" r="2.2" fill="#ffcc33"/>
    <g fill="none" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M323.6 289.3V356.0H470.0" stroke="#ff6b6b"/><path d="M192.5 289.3V368.0H470.0" stroke="#aab5bc"/></g>
    <g aria-label="Inline blade-fuse holder, a typical unit"><rect x="366.8" y="345.0" width="60" height="22" rx="6" fill="#2b2e32" stroke="#8c9196" stroke-width="2"/><rect x="384.8" y="349.0" width="24" height="14" rx="2" fill="#d9a441" stroke="#7d6a45"/></g>
    <g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M470.0 362.0L739.1 362.0L739.1 388.8" stroke="#0e0f11" stroke-width="12"/><path d="M470.0 362.0L739.1 362.0L739.1 388.8" stroke="#3c4046" stroke-width="8"/></g>
    <g aria-label="XT30 lead plug, a typical unit"><rect x="713.8" y="388.8" width="50.6" height="23.0" rx="3" fill="#e6c229" stroke="#8a7414" stroke-width="2"/></g>
    <g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M760.0 828.6V866.6H632.8V908.2H646.8" stroke="#e8964a"/><path d="M783.4 828.6V856.6H840.2V908.2H826.2" stroke="#e8964a"/></g>
    <g aria-label="Aluminium-housed brake resistor, a typical unit"><rect x="636.8" y="888.9" width="199.4" height="38.6" rx="2" fill="#9aa1a6"/><rect x="646.8" y="880.6" width="179.4" height="55.2" rx="3" fill="#c3c8cd" stroke="#6f767d" stroke-width="1.5"/><path d="M654.8 883.6v49.2" stroke="#8d949b" stroke-width="2"/><path d="M678.2 883.6v49.2" stroke="#8d949b" stroke-width="2"/><path d="M701.5 883.6v49.2" stroke="#8d949b" stroke-width="2"/><path d="M724.9 883.6v49.2" stroke="#8d949b" stroke-width="2"/><path d="M748.2 883.6v49.2" stroke="#8d949b" stroke-width="2"/><path d="M771.6 883.6v49.2" stroke="#8d949b" stroke-width="2"/><path d="M794.9 883.6v49.2" stroke="#8d949b" stroke-width="2"/><path d="M818.2 883.6v49.2" stroke="#8d949b" stroke-width="2"/></g>
    <text x="286.8" y="949.6" text-anchor="middle" font-size="17" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Smoothieboard V2 Prime</text>
    <text x="560.0" y="70.0" text-anchor="start" font-size="17" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Motor power supply</text>
    <text x="560.0" y="92.0" text-anchor="start" font-size="17" fill="#b3b3b3" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">a typical unit, not a specific model</text>
    <text x="418.0" y="340.0" text-anchor="middle" font-size="17" fill="#ff6b6b" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Fuse</text>
    <text x="771.1" y="370.8" text-anchor="start" font-size="17" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">XT30 lead</text>
    <text x="771.1" y="388.8" text-anchor="start" font-size="17" fill="#b3b3b3" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">+ left, − right</text>
    <text x="802.6" y="951.2" text-anchor="middle" font-size="17" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Brake resistor</text>
    <text x="802.6" y="990.0" text-anchor="middle" font-size="17" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Three-channel A5984 stepper board</text>
    <text x="243.5" y="687.3" text-anchor="end" font-size="17" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">G_F</text>
    <text x="602.0" y="633.5" text-anchor="end" font-size="17" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">INPUT Y</text>
    <text x="400.0" y="665.3" text-anchor="middle" font-size="17" fill="#ede4f0" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">10-way ribbon</text>
  </svg>
  </div>
  <figcaption>Complete wiring, all power off: ribbon from G_F to INPUT Y, one four-wire motor per terminal (blue and yellow: coil 2 on 2B and 2A; red and green: coil 1 on 1A and 1B; check your motor&#8217;s own wire colours), the fused motor supply to the XT30, and the brake resistor to its terminal. The Prime is powered as usual (not drawn). The supply and resistor are typical units, not specific models.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Mount the board and the fan</h3>
    <p>With both supplies off, mount the board on spacers. Fit the fan to a separate bracket below the board so it blows towards the board. The fan supply selector is open by default. Choose one setting using the <a href="#cooling-and-connector-options">fan voltage and wiring instructions</a> before connecting a fan to the board.</p>
  </li>
  <li class="xb-step">
    <h3>Check the microstep positions</h3>
    <p>Check the three labelled solder links on the back for each driver. They select its microstepping. Use the resulting setting to work out <a href="#configuration">steps per millimetre</a>.</p>
    <p class="xb-expect">The default bridges MS1 and MS2 and leaves MS3 open for 1/32 step. Bridging all three selects 1/8 step.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the controller only</h3>
    <p>Connect the ribbon from G_F to INPUT Y with power off. Power the controller alone, with the motors and motor supply still disconnected.</p>
    <p class="xb-expect">About 3.3&nbsp;V is present between pins 1 (3.3 V) and 10 (ground) of INPUT Y. Use accessible breakout test points to avoid shorting adjacent contacts.</p>
  </li>
  <li class="xb-step">
    <h3>Set the three currents</h3>
    <p>Follow <a href="#current">Set the current</a> for X, Y and Z.</p>
  </li>
  <li class="xb-step">
    <h3>Connect motors, then power</h3>
    <p>Turn all power off before plugging in the motors and connecting the motor supply. Use one supply on the fitted input and check polarity. Add the <a href="#configuration">configuration</a>, power up and try a short, slow move.</p>
    <p class="xb-expect">The motor holds firmly once enabled and moves the commanded distance.</p>
  </li>
</ol>
{:/nomarkdown}

## Set the current {#current}

Each driver limits its peak coil current to VREF&nbsp;/&nbsp;(8&nbsp;×&nbsp;0.1&nbsp;Ω), so **VREF in volts = peak current in amperes × 0.8**. VREF comes from the 3.3&nbsp;V logic supply through the trimmer, so you can set it with only the controller connected. Measure between the trimmer&rsquo;s single pad (the wiper) and the minus screw, and turn slowly while watching the meter. Take care not to touch a neighbouring pad.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Peak current you want</th><th>Set VREF to</th><th>Heat in each sense resistor</th></tr></thead>
  <tbody>
    <tr><td>0.4&nbsp;A</td><td>0.32&nbsp;V</td><td>0.02&nbsp;W</td></tr>
    <tr><td>0.6&nbsp;A</td><td>0.48&nbsp;V</td><td>0.04&nbsp;W</td></tr>
    <tr><td>0.8&nbsp;A</td><td>0.64&nbsp;V</td><td>0.06&nbsp;W</td></tr>
    <tr><td>1.0&nbsp;A</td><td>0.80&nbsp;V</td><td>0.10&nbsp;W</td></tr>
    <tr><td>1.2&nbsp;A</td><td>0.96&nbsp;V</td><td>0.14&nbsp;W</td></tr>
    <tr><td>1.4&nbsp;A</td><td>1.12&nbsp;V</td><td>0.20&nbsp;W</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Motor ratings are usually given as current per phase. Start at about 70&nbsp;% of that figure, never above it, and check how warm the motor and the board get. The <a href="/images/extensions/three-channel-a5984-stepper-driver/datasheets/a5984.pdf">A5984</a> accuracy is ±5&nbsp;% at the larger microstep levels.

## Configuration {#configuration}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Three axes on this board</td><td>Actuator, <a href="/stepper-motors">external driver</a></td><td><a href="#config-xyz">1</a></td></tr>
    <tr><td>An axis that turns the wrong way</td><td>Actuator <code>reversed</code></td><td><a href="#config-direction">2</a></td></tr>
    <tr><td>A different microstep setting</td><td>Actuator <code>steps_per_mm</code></td><td><a href="#config-steps">3</a></td></tr>
    <tr><td>Speed and acceleration limits per axis</td><td>Actuator</td><td><a href="#config-limits">4</a></td></tr>
    <tr><td>Only the X channel, other axes unchanged</td><td>Actuator</td><td><a href="#config-one">5</a></td></tr>
    <tr><td>Keep X, Y and Z on the controller and add A, B and C</td><td>Six-axis firmware</td><td><a href="#config-six-axis">6</a></td></tr>
    <tr><td>Independent extruder motors</td><td>Extruder and actuator</td><td><a href="#config-extruders">7</a></td></tr>
    <tr><td>Two motors following one axis</td><td>Actuator and shared harness</td><td><a href="#config-parallel">8</a></td></tr>
    <tr><td>Motor current set from the configuration</td><td>None</td><td>Not possible: use the trimmers</td></tr>
    <tr><td>A separate enable per motor</td><td>None</td><td>Not possible: one enable line serves all three</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Examples 1–5 use SmoothieV2 on a Smoothieboard V2 Prime. Merge the relevant settings into your existing `config.ini` and reserve the G_F pins for this board. With power off, move each motor assigned to an external driver from its Prime driver to the corresponding channel on this board. Example 6 covers both firmware versions and keeps X, Y and Z on the controller.

### 1. X, Y and Z on this board {#config-xyz}

The step values assume the default 1/32 microstepping, 200-step motors, a 20-tooth, 2&nbsp;mm pitch belt on X and Y, and an 8&nbsp;mm lead screw on Z. The `!` on the enable pin matches the active-low input. The enable pin belongs to the first actuator, and it switches all three drivers. The longer step pulse gives margin over the driver&rsquo;s 1&nbsp;µs minimum.

```ini
[actuator]
alpha.driver = external
alpha.step_pin = PB1
alpha.dir_pin = PJ4
alpha.en_pin = PA4!
alpha.steps_per_mm = 160

beta.driver = external
beta.step_pin = PG0
beta.dir_pin = PJ3
beta.en_pin = nc
beta.steps_per_mm = 160

gamma.driver = external
gamma.step_pin = PG1
gamma.dir_pin = PJ2
gamma.en_pin = nc
gamma.steps_per_mm = 800

[system]
step_pulse_us = 2
```

Use `M17` to enable the motors and `M84` to disable them. All three channels share one enable line, so they switch on and off together. In this example X owns that line, so `M18 X` disables all three channels. `M18 Y` and `M18 Z` leave the shared line unchanged.

### 2. Reverse an axis {#config-direction}

```ini
[actuator]
beta.reversed = true
```

### 3. Steps per millimetre for another microstep setting {#config-steps}

Steps per millimetre = motor full steps per turn × microsteps ÷ millimetres moved per turn. For a 200-step motor at 1/16 with a 40&nbsp;mm-per-turn belt drive, 200 × 16 ÷ 40 = 80.

```ini
[actuator]
alpha.steps_per_mm = 80
beta.steps_per_mm = 80
```

### 4. Limit speed and acceleration {#config-limits}

`max_rate` is in millimetres per minute and `acceleration` in millimetres per second squared. Start low and raise the values once the axis moves reliably.

```ini
[actuator]
alpha.max_rate = 6000
alpha.acceleration = 500
gamma.max_rate = 600
gamma.acceleration = 100
```

### 5. Use only the X channel {#config-one}

Y and Z keep their existing settings. Leave the unused motor headers empty.

```ini
[actuator]
alpha.driver = external
alpha.step_pin = PB1
alpha.dir_pin = PJ4
alpha.en_pin = PA4!

[system]
step_pulse_us = 2
```

### 6. Keep X, Y and Z on the controller and add A, B and C {#config-six-axis}

Use a [six-axis firmware build](/6axis) and keep the existing X, Y and Z wiring and settings. Connect the three additional motors to the extension board's X, Y and Z outputs in A, B and C order. Feed the extension board from its own motor power input. All three channels share the active-low enable, assigned to A in these examples. Use the controller's global motor enable or disable when operating the three channels together.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Wiring the additional axes on V2 Prime" style="overflow-x:auto">
  <svg viewBox="0 0 1320 960" style="min-width:720px" role="img" aria-labelledby="xb-a3-expansion-title" font-family="sans-serif" fill="#ddd">
    <title id="xb-a3-expansion-title">Six axes on a Smoothieboard V2 Prime: the existing X, Y and Z motors stay on the Prime&#8217;s MOTOR 1, 2 and 3 terminals. A ten-way ribbon joins G_F to INPUT Y, and the extension board drives the A, B and C motors from its X, Y and Z outputs. Its own fused supply feeds the XT30.</title>
    <g id="xb-a3-exp-hw"><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="20.0" y="30.0" width="414.0" height="223.2"/><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20.0" y="330.0" width="417.6" height="417.6"/><image href="/images/extensions/three-channel-a5984-stepper-driver/three-channel-a5984-stepper-driver-assembly-diagram.png" x="800.0" y="330.0" width="223.2" height="331.2"/><image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="500.0" y="330.0" width="253.8" height="154.3"/><g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M422.4 388.0H503.7V391.7H515.2" stroke="#d4553c"/><path d="M422.4 397.1H498.1V401.0H515.2" stroke="#6cb35a"/><path d="M422.4 406.3H492.5V410.2H515.2" stroke="#d9bd45"/><path d="M422.4 415.4H486.9V419.5H515.2" stroke="#4b93c4"/></g><image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="500.0" y="520.0" width="253.8" height="154.3"/><g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M422.4 451.0H475.8V581.7H515.2" stroke="#d4553c"/><path d="M422.4 460.1H470.2V591.0H515.2" stroke="#6cb35a"/><path d="M422.4 469.3H464.6V600.2H515.2" stroke="#d9bd45"/><path d="M422.4 478.4H459.1V609.5H515.2" stroke="#4b93c4"/></g><image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="500.0" y="710.0" width="253.8" height="154.3"/><g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M422.4 577.4H447.9V771.7H515.2" stroke="#d4553c"/><path d="M422.4 586.5H442.3V781.0H515.2" stroke="#6cb35a"/><path d="M422.4 595.6H436.8V790.2H515.2" stroke="#d9bd45"/><path d="M422.4 604.8H431.2V799.5H515.2" stroke="#4b93c4"/></g><text x="500.0" y="322.0" text-anchor="start" font-size="16" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">X, existing</text><text x="500.0" y="512.0" text-anchor="start" font-size="16" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Y, existing</text><text x="500.0" y="702.0" text-anchor="start" font-size="16" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Z, existing</text><image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="1050.0" y="330.0" width="253.8" height="154.3"/><g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M1017.4 378.2H1056.9V391.7H1065.2" stroke="#4b93c4"/><path d="M1017.4 396.5H1054.5V401.0H1065.2" stroke="#d9bd45"/><path d="M1017.4 414.7H1052.1V410.2H1065.2" stroke="#d4553c"/><path d="M1017.4 433.0H1049.7V419.5H1065.2" stroke="#6cb35a"/></g><image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="1050.0" y="520.0" width="253.8" height="154.3"/><g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M1017.4 468.2H1045.0V581.7H1065.2" stroke="#4b93c4"/><path d="M1017.4 486.5H1042.6V591.0H1065.2" stroke="#d9bd45"/><path d="M1017.4 504.7H1040.2V600.2H1065.2" stroke="#d4553c"/><path d="M1017.4 523.0H1037.9V609.5H1065.2" stroke="#6cb35a"/></g><image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="1050.0" y="710.0" width="253.8" height="154.3"/><g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M1017.4 558.2H1033.1V771.7H1065.2" stroke="#4b93c4"/><path d="M1017.4 576.5H1030.7V781.0H1065.2" stroke="#d9bd45"/><path d="M1017.4 594.7H1028.4V790.2H1065.2" stroke="#d4553c"/><path d="M1017.4 613.0H1026.0V799.5H1065.2" stroke="#6cb35a"/></g><g fill="none" stroke-linejoin="round"><path d="M219.5 558.0L219.5 920.0L775.0 920.0L775.0 501.0L837.8 501.0" stroke="#807f99" stroke-width="14"/><path d="M219.5 558.0L219.5 920.0L775.0 920.0L775.0 501.0L837.8 501.0" stroke="#ede4f0" stroke-width="9"/><path d="M219.5 558.0L219.5 920.0L775.0 920.0L775.0 501.0L837.8 501.0" stroke="#b55c59" stroke-width="1.6"/></g><rect x="201.2" y="546.1" width="36.7" height="23.8" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="210.4" cy="565.0" r="2.2" fill="#ffcc33"/><rect x="825.9" y="482.6" width="23.8" height="36.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="835.5" cy="491.9" r="2.2" fill="#ffcc33"/><g fill="none" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M291.8 225.1V294.0H420.0" stroke="#ff6b6b"/><path d="M189.2 225.1V306.0H420.0" stroke="#aab5bc"/></g><g aria-label="Inline blade-fuse holder, a typical unit"><rect x="325.9" y="283.0" width="60" height="22" rx="6" fill="#2b2e32" stroke="#8c9196" stroke-width="2"/><rect x="343.9" y="287.0" width="24" height="14" rx="2" fill="#d9a441" stroke="#7d6a45"/></g><g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M420.0 300.0L861.9 300.0L861.9 313.4" stroke="#0e0f11" stroke-width="12"/><path d="M420.0 300.0L861.9 300.0L861.9 313.4" stroke="#3c4046" stroke-width="8"/></g><g aria-label="XT30 lead plug, a typical unit"><rect x="842.1" y="313.4" width="39.6" height="18.0" rx="3" fill="#e6c229" stroke="#8a7414" stroke-width="2"/></g><text x="228.8" y="323.0" text-anchor="middle" font-size="17" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Smoothieboard V2 Prime</text><text x="470.0" y="60.0" text-anchor="start" font-size="17" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Motor power supply for the extension board</text><text x="470.0" y="82.0" text-anchor="start" font-size="16" fill="#b3b3b3" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">a typical unit, not a specific model; the Prime keeps its own supply (not drawn)</text><text x="374.0" y="280.0" text-anchor="middle" font-size="16" fill="#ff6b6b" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Fuse</text><text x="889.9" y="317.4" text-anchor="start" font-size="16" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">XT30 lead</text><text x="193.2" y="564.0" text-anchor="end" font-size="16" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">G_F</text><text x="767.0" y="506.0" text-anchor="end" font-size="16" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">INPUT Y</text><text x="911.6" y="687.2" text-anchor="middle" font-size="17" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Three-channel A5984 stepper board</text><text x="480.0" y="944.0" text-anchor="middle" font-size="16" fill="#ede4f0" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">10-way ribbon from G_F to INPUT Y</text></g>
    <text x="1303.8" y="322.0" text-anchor="end" font-size="16" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">A on output X</text><text x="1303.8" y="512.0" text-anchor="end" font-size="16" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">B on output Y</text><text x="1303.8" y="702.0" text-anchor="end" font-size="16" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">C on output Z</text>
  </svg>
  </div>
  <figcaption>Six axes on V2 Prime: X, Y and Z stay on the Prime&#8217;s own drivers; G_F feeds INPUT Y with a straight ten-way ribbon and the board drives A, B and C. On V1, use the breakout harness described below. The Prime keeps its own supply (not drawn).</figcaption>
</figure>
{:/nomarkdown}

The same board outputs can drive additional axes or extruders. Use the rows for the motors you are adding and keep the original X, Y and Z motors on the controller.

| Board motor output | INPUT Y STEP / DIR pins | Six-axis setup | Extruder setup |
|---|---|---|---|
| X | 3 / 4 | A | First extruder |
| Y | 5 / 6 | B | Second extruder |
| Z | 7 / 8 | C | Third extruder, with six actuator slots |

INPUT Y pin 5 is the shared enable for all three outputs. Connect it to one controller output only. Each motor output takes its own four-wire cable. See the [motor pinout](#pinout) for the coil pairs.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Smoothieboard V1 requires a breakout harness. Use the INPUT Y pinout above to connect regulated 3.3 V to pin 1, X STEP and DIR to pins 3 and 4, the common active-low enable to pin 5, Y STEP and DIR to pins 6 and 7, Z STEP and DIR to pins 8 and 9, and ground to pin 10. For this harness, leave pin 2 open. All lights except motor power use that 5 V feed, so they will stay dark. If you connect a fan to the board, follow the <a href="#cooling-and-connector-options">fan voltage and wiring instructions</a> and use the motor-supply setting with a fan rated for that supply. Check that your V1 revision exposes seven free outputs with compatible 3.3 V logic levels. Replace each angle-bracketed name with the corresponding verified V1 pin. Set the step pulse to at least 2 µs.

```text
delta_step_pin       <A_STEP>
delta_dir_pin        <A_DIR>
delta_en_pin         <COMMON_ENABLE>!
delta_steps_per_mm   100
epsilon_step_pin     <B_STEP>
epsilon_dir_pin      <B_DIR>
epsilon_en_pin       nc
epsilon_steps_per_mm 100
zeta_step_pin        <C_STEP>
zeta_dir_pin         <C_DIR>
zeta_en_pin          nc
zeta_steps_per_mm    100
microseconds_per_step_pulse 2
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

On Smoothieboard V2 Prime, connect the extension board to G_F. Use a build with six actuator slots and six primary axes. Merge these lines into the existing sections in `config.ini` and reserve the G_F signals for this board.

```ini
[actuator]
delta.driver = external
delta.step_pin = PB1
delta.dir_pin = PJ4
delta.en_pin = PA4!
delta.steps_per_mm = 100
epsilon.driver = external
epsilon.step_pin = PG0
epsilon.dir_pin = PJ3
epsilon.en_pin = nc
epsilon.steps_per_mm = 100
zeta.driver = external
zeta.step_pin = PG1
zeta.dir_pin = PJ2
zeta.en_pin = nc
zeta.steps_per_mm = 100

[system]
step_pulse_us = 2
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Calculate the steps per millimetre or degree for each mechanism and set its speed and acceleration before running motion. The sample value of 100 is a starting point for the configuration, with calibration required for each axis.

### 7. Keep X, Y and Z and add two or three extruder motors {#config-extruders}

Use the [motor channel map above](#config-six-axis) to wire the extruders.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Wiring extruder motors on V2 Prime" style="overflow-x:auto">
  <svg viewBox="0 0 1320 960" style="min-width:720px" role="img" aria-labelledby="xb-a3-extruder-title" font-family="sans-serif" fill="#ddd">
    <title id="xb-a3-extruder-title">Extruders on a Smoothieboard V2 Prime: X, Y and Z stay on the Prime&#8217;s MOTOR 1, 2 and 3 terminals. A ten-way ribbon joins G_F to INPUT Y, and the extension board drives extruder motors 1, 2 and an optional third from its X, Y and Z outputs.</title>
    <use href="#xb-a3-exp-hw"/>
    <text x="1303.8" y="322.0" text-anchor="end" font-size="16" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Extruder 1 on output X</text><text x="1303.8" y="512.0" text-anchor="end" font-size="16" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Extruder 2 on output Y</text><text x="1303.8" y="702.0" text-anchor="end" font-size="16" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Optional extruder 3, output Z</text>
  </svg>
  </div>
  <figcaption>Extruders on V2 Prime: the same wiring as the six-axis example, with extruder motors on the board&#8217;s outputs. A fourth independent extruder is not drawn; see the four-extruder note below.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<versioned>
<v1>
{:/nomarkdown}

Keep the controller’s X, Y and Z drivers. Use the same breakout harness and shared active-low enable as in the six-axis wiring example. Connect two extruder motors to the first two outputs on this board. Use this example in place of the extra A, B and C motion-axis configuration. Assign unused controller outputs that match your harness in place of the angle-bracketed pin names.

```text
extruder.hotend.enable          true
extruder.hotend.step_pin        <A_STEP>
extruder.hotend.dir_pin         <A_DIR>
extruder.hotend.en_pin          <COMMON_ENABLE>!
extruder.hotend2.enable         true
extruder.hotend2.step_pin       <B_STEP>
extruder.hotend2.dir_pin        <B_DIR>
extruder.hotend2.en_pin         nc
```

Set `extruder.hotend.steps_per_mm` and `extruder.hotend2.steps_per_mm` for the actual extruder gearing and microstep setting. Use the controller’s global motor commands for the shared enable. With a six-actuator build you can add a third module, `extruder.hotend3`, using the third STEP and DIR pair and `nc` for enable.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

On Smoothieboard V2 Prime, leave X, Y and Z on their existing drivers. Connect G_F to the board input and wire the first two extruder motors to the first two driver outputs. Use the third output for a third extruder on a build with six actuator slots. Use the `delta`, `epsilon`, and optional `zeta` pin assignments from the six-axis example. Configure X, Y and Z as the three primary motion axes. Set each extruder actuator's steps per millimetre from its drive gearing and calibrate it before printing.

Merge these lines into the `[extruder]` section. Add the third pair only if you connected a third motor and configured `zeta`.

```ini
[extruder]
e0.enable = true
e0.tool_id = 0
e1.enable = true
e1.tool_id = 1
e2.enable = true
e2.tool_id = 2
```

Tool IDs 0, 1, and 2 select the fourth, fifth, and sixth actuators.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Set up each heater and temperature sensor separately using the [multiple extruders guide](/multiple-extruders).

#### Four independent extruders with X, Y and Z

An independent fourth extruder needs a fourth STEP/DIR driver channel and a seventh firmware actuator. An unused driver on the controller can provide the hardware channel if the controller exposes its signals, but the firmware also has to allocate that actuator.

| Controller | Where the current configuration stops |
| --- | --- |
| [Smoothieboard V1](/smoothieboard) | X, Y and Z occupy three actuator slots. The six-actuator configuration leaves at most three slots for independent extruder modules. |
| [Smoothieboard V2 Prime](/smoothieboard-v2-prime) | Tool IDs 0–2 use the configured delta, epsilon and zeta actuators. Tool ID 3 requires a seventh actuator, which the external-driver configuration does not expose. |

For a four-extruder installation, contact the firmware maintainer at [wolf.arthur@gmail.com](mailto:wolf.arthur@gmail.com) with your controller model and proposed driver wiring.

### 8. Move two motors together {#config-parallel}

Use a custom breakout harness to send one controller axis to channels X and Y. With power off, branch only the controller's configured STEP and DIR outputs. Leave the unused controller-side STEP and DIR outputs disconnected from the harness. A straight ribbon cable does not provide this wiring.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Two motors on one controller axis" style="overflow-x:auto">
  <svg viewBox="0 0 1320 500" style="min-width:640px" role="img" aria-labelledby="xb-a5984-shared-title" font-family="sans-serif" fill="#ddd">
    <title id="xb-a5984-shared-title">A custom harness from G_F sends one controller axis to the X and Y channels of INPUT Y: STEP to pins 3 and 6, DIR to pins 4 and 7, enable to pin 5. Separate four-wire cables connect outputs X and Y to two motors.</title>
    <image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20.0" y="50.0" width="417.6" height="417.6"/>
    <image href="/images/extensions/three-channel-a5984-stepper-driver/three-channel-a5984-stepper-driver-assembly-diagram.png" x="660.0" y="70.0" width="223.2" height="331.2"/>
    <image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="1000.0" y="60.0" width="253.8" height="154.3"/>
    <g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M877.4 118.2H996.7V121.7H1015.2" stroke="#4b93c4"/><path d="M877.4 136.5H984.1V131.0H1015.2" stroke="#d9bd45"/><path d="M877.4 154.7H971.5V140.2H1015.2" stroke="#d4553c"/><path d="M877.4 173.0H959.0V149.5H1015.2" stroke="#6cb35a"/></g>
    <image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="1000.0" y="250.0" width="253.8" height="154.3"/>
    <g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M877.4 208.2H933.9V311.7H1015.2" stroke="#4b93c4"/><path d="M877.4 226.5H921.3V321.0H1015.2" stroke="#d9bd45"/><path d="M877.4 244.7H908.7V330.2H1015.2" stroke="#d4553c"/><path d="M877.4 263.0H896.2V339.5H1015.2" stroke="#6cb35a"/></g>
    <text x="1253.8" y="52.0" text-anchor="end" font-size="16" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Motor on output X</text>
    <text x="1253.8" y="242.0" text-anchor="end" font-size="16" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Motor on output Y</text>
    <g fill="none" stroke-linejoin="round"><path d="M219.5 278.0L600.0 278.0L600.0 241.0L697.8 241.0" stroke="#0e0f11" stroke-width="14"/><path d="M219.5 278.0L600.0 278.0L600.0 241.0L697.8 241.0" stroke="#5fb3ff" stroke-width="9"/></g>
    <rect x="201.2" y="266.1" width="36.7" height="23.8" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="210.4" cy="285.0" r="2.2" fill="#ffcc33"/>
    <rect x="685.9" y="222.6" width="23.8" height="36.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="695.5" cy="231.9" r="2.2" fill="#ffcc33"/>
    <text x="228.8" y="40.0" text-anchor="middle" font-size="17" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Smoothieboard V2 Prime</text>
    <text x="193.2" y="284.0" text-anchor="end" font-size="16" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">G_F</text>
    <text x="592.0" y="246.0" text-anchor="end" font-size="16" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">INPUT Y</text>
    <text x="540.0" y="312.0" text-anchor="middle" font-size="16" fill="#5fb3ff" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Custom harness</text>
    <text x="771.6" y="430.8" text-anchor="middle" font-size="17" font-weight="700" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Three-channel A5984 stepper board</text>
    <text x="771.6" y="456.8" text-anchor="middle" font-size="16" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">STEP to pins 3 and 6, DIR to 4 and 7,</text>
    <text x="771.6" y="476.8" text-anchor="middle" font-size="16" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">enable to 5, 3.3 V to 1, ground to 10</text>
  </svg>
  </div>
  <figcaption>The custom harness branches the logic signals only. Wire the motor supply, brake resistor and cooling as shown in <a href="#get-started">Get started</a>.</figcaption>
</figure>
{:/nomarkdown}

| From one controller axis | To INPUT Y |
| --- | --- |
| STEP | Pins 3 and 6 |
| DIR | Pins 4 and 7 |
| Active-low enable | Pin 5 |
| Logic supply and ground | 3.3 V to pin 1 and ground to pin 10. Pin 2 is the optional 5 V feed for indicators and fan. |

On V2 Prime, the [single-X example](#config-one) uses G_F pins PB1, PJ4 and PA4 for STEP, DIR and enable. On V1, use the three outputs assigned to the chosen axis in your controller configuration. Check the controller output drive capability for the two inputs and match microstepping on both drivers. Both motors receive the same motion commands and home together.

The V2 `slaved_to` path in the reviewed firmware configures on-board TMC drivers. For an external driver it does not configure this wiring. For independent homing or a different arrangement, contact the firmware maintainer at [wolf.arthur@gmail.com](mailto:wolf.arthur@gmail.com).

## Motors and power {#motors}

A bipolar motor has two coils. With the motor unplugged, a multimeter shows a few ohms between the two leads of one coil and an open circuit between coils. Put one coil on 1B and 1A and the other on 2A and 2B. If the motor runs backwards, use [example 2](#config-direction), or swap the two leads of one coil with power off.

A higher supply voltage helps a motor keep torque at speed, and does not raise the current set by the trimmer. A motor feeds energy back when it slows down. The board brake diverts energy from the protected rail into a resistor. Verify the resistor’s pulse energy and temperature with the actual load.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 350" role="img" aria-labelledby="xb-a3-how">
    <title id="xb-a3-how">The controller sends step, direction and enable signals to three A5984 drivers. Each driver switches two H-bridges from the motor supply and compares the voltage on two sense resistors with the reference from its trimmer.</title>
    <rect x="20" y="90" width="190" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="115.0" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Controller</text><text x="115.0" y="138" text-anchor="middle" font-size="13" fill="#b3b3b3">STEP, DIR ×3</text><text x="115.0" y="156" text-anchor="middle" font-size="13" fill="#b3b3b3">ENABLE, 3.3 V</text><rect x="300" y="90" width="190" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="395.0" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">3 × <a href="/images/extensions/three-channel-a5984-stepper-driver/datasheets/a5984.pdf">A5984</a></text><text x="395.0" y="138" text-anchor="middle" font-size="13" fill="#b3b3b3">translator and</text><text x="395.0" y="156" text-anchor="middle" font-size="13" fill="#b3b3b3">current chopper</text><rect x="580" y="90" width="190" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="675.0" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">6 H-bridges</text><text x="675.0" y="138" text-anchor="middle" font-size="13" fill="#b3b3b3">two per driver</text><rect x="850" y="90" width="130" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="915.0" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Motors</text><text x="915.0" y="138" text-anchor="middle" font-size="13" fill="#b3b3b3">X, Y, Z</text><rect x="300" y="250" width="190" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="395.0" y="276" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Trimmers</text><text x="395.0" y="298" text-anchor="middle" font-size="13" fill="#b3b3b3">VREF sets the</text><text x="395.0" y="316" text-anchor="middle" font-size="13" fill="#b3b3b3">peak current</text><rect x="580" y="250" width="190" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="675.0" y="276" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Sense resistors</text><text x="675.0" y="298" text-anchor="middle" font-size="13" fill="#b3b3b3">0.1 Ω, measure</text><text x="675.0" y="316" text-anchor="middle" font-size="13" fill="#b3b3b3">coil current</text><rect x="580" y="0" width="190" height="60" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="675.0" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Motor supply</text><path d="M210 145H300" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M490 145H580" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M770 145H850" fill="none" stroke="#4be07f" stroke-width="5"/><path d="M395 250V200" fill="none" stroke="#ffcc33" stroke-width="3"/><path d="M675 200V250" fill="none" stroke="#b3b3b3" stroke-width="3"/><path d="M580 295H530V185H490" fill="none" stroke="#b3b3b3" stroke-width="3"/><path d="M675 60V90" fill="none" stroke="#ff6b6b" stroke-width="4"/>
  </svg>
  </div>
  <figcaption>All three channels follow the same path: logic in, motor power switched out, current measured and limited on the board.</figcaption>
</figure>
{:/nomarkdown}

Each rising edge on STEP advances the <a href="/images/extensions/three-channel-a5984-stepper-driver/datasheets/a5984.pdf">A5984</a> by one microstep; its internal translator works out the two coil currents, so the controller only sends pulses and a direction level.

The driver switches each coil on until the voltage on its sense resistor reaches the level set by VREF, then lets the current decay for a short off time and repeats. This is current chopping. On this board a 0&nbsp;&Omega; link ties each ROSC pin to ground, which selects the chip&rsquo;s adaptive decay mode with a 16&nbsp;µs off time.

All three enable pins share one line with a 10&nbsp;kΩ pull-up to 3.3&nbsp;V, so the outputs stay off until the controller drives it low.

## Microstep positions {#options}

Each driver has three labelled rear solder links. Open a bridge for logic low and close it for logic high. The default links select 1/32 step. Disconnect both power supplies before changing the links.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>MS3</th><th>MS2</th><th>MS1</th><th>Resolution</th></tr></thead>
  <tbody>
    <tr><td>open</td><td>open</td><td>open</td><td>Full step</td></tr>
    <tr><td>open</td><td>open</td><td>bridged</td><td>Half step</td></tr>
    <tr><td>open</td><td>bridged</td><td>open</td><td>1/16</td></tr>
    <tr><td>open</td><td>bridged</td><td>bridged</td><td>1/32 (default)</td></tr>
    <tr><td>bridged</td><td>open</td><td>open</td><td>Full step (modified)</td></tr>
    <tr><td>bridged</td><td>open</td><td>bridged</td><td>Half step (modified)</td></tr>
    <tr><td>bridged</td><td>bridged</td><td>open</td><td>1/4</td></tr>
    <tr><td>bridged</td><td>bridged</td><td>bridged</td><td>1/8</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Chaining {#chaining}

CHAIN Y carries the same signals on the same pin numbers as INPUT Y. Contacts 1 and 10 (3.3 V and ground) are wired straight through; contacts 2 to 9 each pass through a rear solder link (JP10 to JP17, printed CH2 to CH9), bridged as delivered. This board uses every signal, so use the socket only for a load that should read the same signals. A second identical board repeats the same movements if the controller can drive both boards and supply their combined logic load.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-a3" board="stepper driver board" in_label="INPUT Y" chain_label="CHAIN Y" lane1="pin 3, X STEP" lane2="pin 4, X DIR" lane3="pin 5, ENABLE" s1="closed" s2="closed" s3="closed" caption="Pins 2 to 9 each pass through a rear solder link, all bridged as delivered; every signal is shared with whatever is connected to CHAIN Y." %}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>On CHAIN Y</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>3.3&nbsp;V</td><td>Passed on</td></tr>
    <tr><td>2</td><td>5&nbsp;V</td><td>Passed to CHAIN Y through link CH2</td></tr>
    <tr><td>3</td><td>X STEP</td><td>INPUT Y pin 3, through link CH3; shared with this board</td></tr>
    <tr><td>4</td><td>X DIR</td><td>INPUT Y pin 4, through link CH4; shared with this board</td></tr>
    <tr><td>5</td><td>ENABLE</td><td>INPUT Y pin 5, through link CH5; shared with this board</td></tr>
    <tr><td>6</td><td>Y STEP</td><td>INPUT Y pin 6, through link CH6; shared with this board</td></tr>
    <tr><td>7</td><td>Y DIR</td><td>INPUT Y pin 7, through link CH7; shared with this board</td></tr>
    <tr><td>8</td><td>Z STEP</td><td>INPUT Y pin 8, through link CH8; shared with this board</td></tr>
    <tr><td>9</td><td>Z DIR</td><td>INPUT Y pin 9, through link CH9; shared with this board</td></tr>
    <tr><td>10</td><td>GND</td><td>Passed on</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Cooling and connector options {#cooling-and-connector-options}

The board is 60 × 90 mm with four mounting holes on a 50 × 80 mm grid. Motor terminals sit on the east edge. Twelve lights stand in one column beside the sockets; a rear link for each turns it off. Each motor has a choice of a four-pin header or a screw terminal. The motor supply has a choice of a 5.08 mm screw terminal or a horizontal XT30. The brake resistor has a choice of a 5.08 mm screw terminal on the south edge or the two-pin 2.54 mm row behind it. Typical 2.54 mm header pins are rated about 3 A, below the 4 A brake pulse in the <a href="#simulation">simulation</a>, so prefer the terminal for the brake resistor. Fit one connector for each position.

Fan header J1 carries ground on pin 1 and the selected supply on pin 2. Pin 3 is reserved for a tachometer and stays open. The rear JP1 solder selector (printed 5V FAN VM) ships open. With both supplies disconnected, bridge only pins 1–2 for a 5 V fan from INPUT Y, or only pins 2–3 for a fan rated for the protected motor rail and its transients. Bridging both pairs connects the protected motor rail to the host 5 V rail. Use a separate fan bracket. Check the fan’s starting current and host budget before connecting a 5 V fan.

Rear microstep links select each channel’s resolution. The default is 1/32 step. Check driver temperature under your actual load and airflow.

## Troubleshooting {#troubleshooting}

Start by measuring the motor supply input and INPUT Y.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <caption>Indicators</caption>
  <thead><tr><th scope="col">Light</th><th scope="col">Lit means</th></tr></thead>
  <tbody>
    <tr><th scope="row"><span class="xb-led xb-led-red"></span> 5V</th><td>host 5 V present</td></tr>
    <tr><th scope="row"><span class="xb-led xb-led-amber"></span> VM</th><td>motor power present</td></tr>
    <tr><th scope="row"><span class="xb-led xb-led-blue"></span> STEP X, Y, Z</th><td>step pulses on that channel</td></tr>
    <tr><th scope="row"><span class="xb-led xb-led-blue"></span> DIR X, Y, Z</th><td>direction input high on that channel</td></tr>
    <tr><th scope="row"><span class="xb-led xb-led-blue"></span> DRV OFF</th><td>drivers disabled</td></tr>
    <tr><th scope="row"><span class="xb-led xb-led-red"></span> FAULT X, Y, Z</th><td>that driver reports a fault</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

A step light shows an input signal. Check the motor separately for movement. A direction light can stay on while the motor is stopped.


{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Check</th></tr></thead>
  <tbody>
    <tr><td>No motor moves or holds</td><td>Motor supply of at least 8&nbsp;V on the terminal; 3.3&nbsp;V on pin 1; pin 5 goes low after <code>M17</code>; the enable pin line ends in <code>!</code>.</td></tr>
    <tr><td>Motors are released when they should hold</td><td>Remove or add the <code>!</code> on the enable pin so that enabled means pin 5 low.</td></tr>
    <tr><td>Motor buzzes or shakes without turning</td><td>Coil wiring: each coil on its own pair (1B/1A and 2A/2B). Lower the speed and acceleration.</td></tr>
    <tr><td>Motor is weak or loses steps</td><td>VREF on that channel, then speed, acceleration and supply voltage.</td></tr>
    <tr><td>Distance is wrong by a factor of 2, 4 or 8</td><td>The microstep positions and <code>steps_per_mm</code> disagree.</td></tr>
    <tr><td>One motor stops until power is cycled</td><td>The driver latched on overcurrent. Remove motor power, look for a short between motor leads or to ground, then power up again.</td></tr>
    <tr><td>Motors pause after a while, then resume</td><td>Thermal shutdown. Check the fan and reduce the current.</td></tr>
    <tr><td>Nothing works after wiring the supply</td><td>Disconnect it and check polarity. A reversed supply can destroy the drivers and capacitors.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting).

{% include _includes/stepper-driver-board-comparison.html %}

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/three-channel-a5984-stepper-driver/schematic.pdf">Schematic (PDF)</a></td><td>The circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/three-channel-a5984-stepper-driver/bom.csv">Parts list (CSV)</a></td><td>Every component with its value, footprint and part number where one is chosen</td></tr>
    <tr><td><a href="/images/extensions/three-channel-a5984-stepper-driver/three-channel-a5984-stepper-driver-assembly-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-three-channel-a5984-stepper-driver-mount-t">
  <title id="xb-three-channel-a5984-stepper-driver-mount-t">Mounting drawing of the three-channel A5984 stepper driver, component side: outline 60 by 90 millimetres with 4 mounting holes and 6 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="366.7" y="78.0" width="226.7" height="340.0" rx="0.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M366.7 56H593.3"/><path d="M366.7 50V62"/><path d="M593.3 50V62"/><path d="M619.3 78.0V418.0"/><path d="M613.3 78.0h12"/><path d="M613.3 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">60</text>
  <text x="631.3" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">90</text>
  <circle cx="366.7" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="354.7" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M308.7 104.0h30" fill="none"/><path d="M342.7 104.0l-8 -4v8z"/><path d="M308.7 104.0v30" fill="none"/><path d="M308.7 138.0l-4 -8h8z"/></g>
  <text x="346.7" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="304.7" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="385.6" cy="96.9" r="6.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M375.5 96.9h20.1M385.6 86.8v20.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="379.5" y="122.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="574.4" cy="96.9" r="6.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M564.4 96.9h20.1M574.4 86.8v20.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="580.5" y="139.6" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  55.00, 5.00</text>
  <circle cx="385.6" cy="399.1" r="6.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M375.5 399.1h20.1M385.6 389.1v20.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="379.5" y="383.1" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 85.00</text>
  <circle cx="574.4" cy="399.1" r="6.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M564.4 399.1h20.1M574.4 389.1v20.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="580.5" y="383.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  55.00, 85.00</text>
  <circle cx="509.7" cy="93.1" r="4.7" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="509.7" cy="113.9" r="4.7" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="557.1" cy="200.8" r="4.7" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="579.7" cy="200.8" r="4.7" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="557.1" cy="295.2" r="4.7" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="579.7" cy="295.2" r="4.7" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="548.8" y="317.9" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 60 × 90&nbsp;mm, square corners, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>55.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>85.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>55.00</td><td>85.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>37.85</td><td>4.00</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>37.85</td><td>9.50</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>50.40</td><td>32.50</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>56.40</td><td>32.50</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>50.40</td><td>57.50</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>56.40</td><td>57.50</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

The last column gives the basis for each figure. Datasheet values are for the driver chip at 25&nbsp;°C unless stated.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Motor supply</td><td>Power terminal</td><td>Open</td><td>32&nbsp;V (modeled)</td><td>Open</td><td>Steady input for the braking study. Board operating limits require measurement.</td></tr>
    <tr><td>Undervoltage lockout, rising</td><td>Each driver</td><td>6.3&nbsp;V</td><td>—</td><td>6.85&nbsp;V</td><td>Datasheet</td></tr>
    <tr><td>Logic supply</td><td>Pin 1</td><td>—</td><td>3.3&nbsp;V</td><td>—</td><td>Design value</td></tr>
    <tr><td>Logic supply current</td><td>Pin 1</td><td>—</td><td>under 1&nbsp;mA</td><td>—</td><td>Calculated: trimmers, microstep links and enable pull-up</td></tr>
    <tr><td>Logic input high</td><td>STEP, DIR, ENABLE</td><td>2.0&nbsp;V</td><td>—</td><td>—</td><td>Datasheet</td></tr>
    <tr><td>Logic input low</td><td>STEP, DIR, ENABLE</td><td>—</td><td>—</td><td>0.8&nbsp;V</td><td>Datasheet</td></tr>
    <tr><td>Step pulse, high and low</td><td>STEP</td><td>1&nbsp;µs</td><td>—</td><td>—</td><td>Datasheet</td></tr>
    <tr><td>Direction setup and hold</td><td>DIR</td><td>—</td><td>400&nbsp;ns</td><td>—</td><td>Datasheet, typical</td></tr>
    <tr><td>VREF</td><td>Each trimmer</td><td>0&nbsp;V</td><td>—</td><td>1.10&nbsp;V</td><td>Simulated with nominal parts</td></tr>
    <tr><td>Peak current setting, top of trimmer</td><td>Each motor</td><td>—</td><td>1.375&nbsp;A</td><td>1.806&nbsp;A</td><td>Calculated upper divider corner including reference-input current, before trip-level error.</td></tr>
    <tr><td>Output on-resistance, high plus low side</td><td>Each coil</td><td>—</td><td>0.64&nbsp;&Omega;</td><td>0.86&nbsp;&Omega;</td><td>Datasheet, at 2&nbsp;A</td></tr>
    <tr><td>Conduction heat per driver at 1.0 / 1.375&nbsp;A peak</td><td>Each driver</td><td>—</td><td>0.64 / 1.21&nbsp;W</td><td>—</td><td>Calculated for sine microstepping with typical on-resistance; switching losses extra</td></tr>
    <tr><td>Driver supply current</td><td>Each driver</td><td>—</td><td>7.5&nbsp;mA</td><td>10&nbsp;mA</td><td>Datasheet, chopping below 50&nbsp;kHz, motor current excluded</td></tr>
    <tr><td>Fixed off time</td><td>Each driver</td><td>13&nbsp;µs</td><td>16&nbsp;µs</td><td>19&nbsp;µs</td><td>Datasheet, ROSC to ground</td></tr>
    <tr><td>Overcurrent trip</td><td>Each output</td><td>2.6&nbsp;A</td><td>—</td><td>—</td><td>Datasheet minimum; latches off</td></tr>
    <tr><td>Thermal shutdown</td><td>Each driver</td><td>—</td><td>165&nbsp;°C</td><td>—</td><td>Datasheet, junction temperature; 20&nbsp;°C hysteresis</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Part</th><th>Limit</th><th>Use on this board</th></tr></thead>
  <tbody>
    <tr><td>Driver supply and outputs</td><td>40&nbsp;V absolute maximum</td><td>38&nbsp;V protected-rail screening ceiling in the braking model</td></tr>
    <tr><td>Driver output current</td><td>±2&nbsp;A absolute maximum</td><td>Calculated setting up to 1.806&nbsp;A at the divider corner before driver trip-level error</td></tr>
    <tr><td>Sense pins</td><td>±0.5&nbsp;V absolute maximum</td><td>0.21&nbsp;V at the divider corner (calculated)</td></tr>
    <tr><td>Sense resistors, 0.1&nbsp;&Omega;, 1&nbsp;W</td><td>1&nbsp;W</td><td>0.19&nbsp;W at 1.375&nbsp;A (calculated with continuous peak current)</td></tr>
    <tr><td>Supply capacitors, 47&nbsp;µF</td><td>63&nbsp;V</td><td>Protected-rail screening ceiling of 38&nbsp;V</td></tr>
    <tr><td>100&nbsp;nF capacitors</td><td>100&nbsp;V</td><td>Protected-rail screening ceiling of 38&nbsp;V</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

With a 3.3 V reference supply, a 100 kΩ series resistor and a 50 kΩ trimmer, the nominal reference voltage at full travel is 1.10 V. The driver converts that voltage to a calculated peak current of 1.375 A. The tolerance calculation includes ±3 µA of reference-input current.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Calculated full-trim current">
    <svg viewBox="0 0 640 214" role="img" aria-labelledby="xb-a5984-current-title">
      <title id="xb-a5984-current-title">Calculated full-trim current is 1.375 amperes nominal and 1.806 amperes at the upper divider corner, before driver trip-level error. The chip absolute maximum is 2 amperes.</title>
      <g fill="#e6ebf2" font-family="sans-serif" font-size="16">
        <text x="54" y="33">Nominal at full trim</text>
        <text x="600" y="33" text-anchor="end">1.375 A</text>
        <text x="54" y="105">Upper divider corner</text>
        <text x="600" y="105" text-anchor="end">1.806 A</text>
        <text x="600" y="187" text-anchor="end">2 A chip absolute maximum</text>
        <text x="54" y="187">0 A</text>
      </g>
      <path d="M54 68H600 M54 140H600" fill="none" stroke="#59616e" stroke-width="12"/>
      <path d="M54 68H429.4" fill="none" stroke="#5fb3ff" stroke-width="12"/>
      <path d="M54 140H547.0" fill="none" stroke="#ffcc33" stroke-width="12"/>
      <path d="M600 48V163" fill="none" stroke="#e6ebf2" stroke-width="2"/>
    </svg>
  </div>
  <figcaption>Calculated peak current at full trimmer travel. The upper divider corner excludes driver trip-level error. Use measured coil current to check the actual setting.</figcaption>
</figure>
{:/nomarkdown}

| Current-setting result | Calculated peak |
| --- | ---: |
| Nominal, at full trim | 1.375 A |
| Upper divider corner, before driver trip-level error | 1.806 A |

The regenerative braking model used a steady 32 V input. With an 8.2 Ω brake resistor at +5% tolerance, a 4 A return pulse and a 50 µs switching delay, the modeled protected rail peaked at 36.20 V. The model covers the first pulse. Repetition, wiring inductance, turn-off and resistor temperature require hardware checks.

## Appendix: datasheets {#datasheets}

Select a first-page preview to open the full datasheet.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/three-channel-a5984-stepper-driver/datasheets/a5984.pdf"><img src="/images/extensions/three-channel-a5984-stepper-driver/datasheets/a5984-first-page.png" alt="First page of the A5984 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/three-channel-a5984-stepper-driver/datasheets/a5984.pdf">A5984 DMOS microstepping driver with translator and overcurrent protection</a> — Allegro MicroSystems, 28 pages.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/three-channel-a5984-stepper-driver/datasheets/lm7480-q1.pdf"><img src="/images/extensions/three-channel-a5984-stepper-driver/datasheets/lm7480-q1-first-page.png" alt="First page of the LM7480-Q1 datasheet" width="145" loading="lazy"></a>
  <figcaption><a href="/images/extensions/three-channel-a5984-stepper-driver/datasheets/lm7480-q1.pdf">LM7480-Q1 Ideal Diode Controller with Load Dump Protection</a> — Texas Instruments, 46 pages. Covers the LM74800-Q1 fitted to the board.</figcaption>
</figure>
{:/nomarkdown}

## Appendix: historical page {#historical}

The [historical page for the three-channel A5984 stepper driver](/extensions/historical-a5984-stepper-driver) describes the original design files.

See all boards on the [extension boards](/extension-boards) page.
