---
layout: default
title: "Simple PT100 Amplifier Board"
description: "Reads a PT100 platinum probe, four-wire or two-wire, from 0 to 450 °C on an analogue header of a Smoothieboard, with Smoothieware's own thermistor module: wiring with real boards, hotend, read-only, three-board chain, temperature switch, calibration and V1 examples, lights, pinout, limits and files."
permalink: /extensions/simple-pt100-amplifier-board
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Temperature</p>
    <span id="simple-pt100-amplifier-board"></span>
    <p class="xb-lead">Read a PT100 platinum probe from Smoothieware, from 0 to 450&nbsp;&deg;C: a hotend or heated bed with a PT100 instead of a thermistor, a chamber, a heated tank. The probe&rsquo;s four wires go on a 5&nbsp;mm screw terminal; a precision amplifier drives a steady current through the probe and turns its resistance into a voltage. One ten-way ribbon cable carries that voltage to analogue header G_H of a Smoothieboard V2 Prime, where Smoothieware&rsquo;s ordinary <code>thermistor</code> module reads it with three numbers given on this page, in both V1 and V2. A chain socket passes the header on, so three boards share it without changing a link.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-diagram.png" alt="Top view of the simple PT100 amplifier board: two ten-pin ribbon sockets A IN and CHAIN along the top edge with a red 5V light in the left corner and a green 3V3 light in the right corner, the amplifier chip and its precision resistors in the middle, a row of four small holes labelled F+ S+ S- F-, and a green four-way screw terminal for the probe at the bottom edge, with four mounting holes.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>0 to 450&nbsp;&deg;C</b><span>PT100 range the output is designed for</span></div>
  <div class="xb-stat"><b>about 1&nbsp;&deg;C</b><span>calculated error of the printed settings with exact parts; calibration removes the part tolerances</span></div>
  <div class="xb-stat"><b>thermistor</b><span>module already in Smoothieware V1 and V2</span></div>
  <div class="xb-stat"><b>3</b><span>boards on one analogue header, no link to change</span></div>
  <div class="xb-stat"><b>4-wire</b><span>probe leads do not add to the reading; 2-wire with two links</span></div>
  <div class="xb-stat"><b>40 × 30</b><span>millimetres, four M3 holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Prototype design, not built or tested yet.</b> Revision v23 exists as design files only. The numbers on this page come from data sheets, calculations and circuit simulation, not from measurements on a real board.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Not an over-temperature cut-out.</b> Smoothieware switches a heater off when the reading leaves the <code>min_temp</code> to <code>max_temp</code> range, and every broken or loose probe wire pushes the reading out of that range (see <a href="#how-it-works">how it works</a>). That is firmware, not a safety device: keep the heater&rsquo;s own thermal fuse or cut-out. The board does not isolate the probe from the controller; the probe must not touch mains or heater voltage.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Read one PT100 platinum resistance probe from Smoothieware, for heater control or read-only monitoring</td></tr>
    <tr><td>Probe</td><td>PT100 (100&nbsp;&Omega; at 0&nbsp;&deg;C, IEC 60751), four-wire; three-wire and two-wire probes with links JP10 and JP11. A PT1000 or a thermocouple does not work on this board</td></tr>
    <tr><td>Range</td><td>0 to 450&nbsp;&deg;C as designed; output 0.34&nbsp;V at 0&nbsp;&deg;C to 1.34&nbsp;V at 450&nbsp;&deg;C on one analogue pin</td></tr>
    <tr><td>Circuit</td><td>OPA2333 zero-drift dual amplifier: one half drives 0.985&nbsp;mA through the probe, the other measures the voltage across it on two separate sense wires; 0.1&nbsp;% resistors throughout</td></tr>
    <tr><td>Controller</td><td>Smoothieboard V2 Prime analogue header G_H with a ten-way ribbon cable; Smoothieboard V1 with three wires from the test pads on the back to a spare analogue pin</td></tr>
    <tr><td>Firmware</td><td>Smoothieware V2 and V1, the <code>thermistor</code> sensor with three Steinhart-Hart <code>coefficients</code> (given below) or your own <code>rt_curve</code> calibration. No new driver needed</td></tr>
    <tr><td>Supply</td><td>3.3&nbsp;V from the controller, about 2.6&nbsp;mA with the 3V3 light; 5&nbsp;V only for the red 5V light</td></tr>
    <tr><td>Chaining</td><td>CHAIN socket: up to three boards on one header, each on its own analogue input, with every link as delivered</td></tr>
    <tr><td>Lights</td><td>Red 5V, green 3V3; each with a cut link on the back</td></tr>
    <tr><td>Options</td><td>2.54&nbsp;mm four-pin row behind the terminal instead of the screw terminal; two-wire links; four test pads</td></tr>
    <tr><td>Size</td><td>40 &times; 30&nbsp;mm, four M3 holes on a 30 &times; 10&nbsp;mm pattern</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a>, <a href="/smoothieboard-v1">Smoothieboard V1</a></td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its conditions is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the ribbon sockets at the top and the probe terminal at the bottom. The solder links and test pads are on the back; they are shown under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-diagram.png" alt="Top view of the simple PT100 amplifier board with twelve numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:33.3%;top:13.0%">1<span class="xb-pop"><b>Controller socket A IN (J1)</b> — a 2&times;5, 1.27&nbsp;mm Gadgeteer socket for the ribbon cable from an analogue header (G_H on the Prime). It brings 3.3&nbsp;V and 5&nbsp;V in and carries the temperature voltage out on pin 3. <i>Printed A IN under it. Pin 1 is the inner left contact, under the small triangle.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:66.7%;top:13.0%">2<span class="xb-pop"><b>Chain socket CHAIN (J2)</b> — for the next board. It passes power and ground straight on and moves controller pins 4 and 5 to chain pins 3 and 4, so the next board puts its voltage on the next analogue input. <i>Printed CHAIN under it.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-3" style="left:7.5%;top:11.1%">3<span class="xb-pop"><b>Red 5V light (D3)</b> — lit while the controller&rsquo;s 5&nbsp;V reaches the board. The board itself does not use 5&nbsp;V. <i>Printed 5V under it.</i></span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-4" style="left:92.5%;top:11.1%">4<span class="xb-pop"><b>Green 3V3 light (D4)</b> — lit while the amplifier has its 3.3&nbsp;V supply. <i>Printed 3V3 under it.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:31.9%;top:36.2%">5<span class="xb-pop"><b>Current source (Q1, D1, R6 to R9)</b> — one half of the amplifier and the BSS84 transistor Q1 hold a steady 0.985&nbsp;mA through the PT100, set by the precision resistors R6, R7 and R8. D1 keeps the transistor from conducting backwards when the probe is missing.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:50.0%;top:34.0%">6<span class="xb-pop"><b>Amplifier (U1)</b> — an OPA2333 dual zero-drift amplifier from Texas Instruments: one half runs the current source, the other half is the difference amplifier.</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:70.0%;top:45.6%">7<span class="xb-pop"><b>Difference amplifier (R1 to R5, C3, C4)</b> — precision resistors (0.1&nbsp;%) that subtract the voltage at S&minus; from the voltage at S+, remove the offset and scale the result to 0.34&nbsp;V at 0&nbsp;&deg;C and 1.34&nbsp;V at 450&nbsp;&deg;C. C3 and C4 filter it.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:72.0%;top:31.8%">8<span class="xb-pop"><b>Output filter (R10, C5)</b> — 332&nbsp;&Omega; and 100&nbsp;nF between the amplifier and pin 3: they protect the amplifier from the cable and feed the controller&rsquo;s analogue input.</span></a>
      <a class="xb-mk" href="#tour-9" style="left:28.5%;top:55.0%">9<span class="xb-pop"><b>Protection (D2)</b> — a TPD4E1U06 array that takes electrostatic discharges on the three probe wires F+, S+ and S&minus; to ground.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:50.0%;top:55.0%">10<span class="xb-pop"><b>2.54&nbsp;mm row (J3H)</b> — four holes behind the terminal for a pin header instead of the screw terminal, in the same order. Empty as delivered. <i>Printed F+ S+ S- F- above it.</i></span></a>
      <a class="xb-mk" href="#tour-11" style="left:50.0%;top:82.6%">11<span class="xb-pop"><b>PT100 terminal (J3)</b> — a 5.00&nbsp;mm four-way screw terminal, wires entering from the bottom edge: F+, S+, S&minus;, F&minus; from left to right. <i>Printed F+ S+ S- F- on the row behind it.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-12" style="left:14.2%;top:65.7%">12<span class="xb-pop"><b>Mounting holes</b> — four M3 holes on a 30&nbsp;&times;&nbsp;10&nbsp;mm pattern, not connected to anything. See mounting dimensions.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller socket A IN (J1)</b> — a 2&times;5, 1.27&nbsp;mm Gadgeteer socket for the ribbon cable from an analogue header (G_H on the Prime). It brings 3.3&nbsp;V and 5&nbsp;V in and carries the temperature voltage out on pin 3. <small>Printed A IN under it. Pin 1 is the inner left contact, under the small triangle.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket CHAIN (J2)</b> — for the next board. It passes power and ground straight on and moves controller pins 4 and 5 to chain pins 3 and 4, so the next board puts its voltage on the next analogue input. <small>Printed CHAIN under it.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Red 5V light (D3)</b> — lit while the controller&rsquo;s 5&nbsp;V reaches the board. The board itself does not use 5&nbsp;V. <small>Printed 5V under it.</small></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Green 3V3 light (D4)</b> — lit while the amplifier has its 3.3&nbsp;V supply. <small>Printed 3V3 under it.</small></div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Current source (Q1, D1, R6 to R9)</b> — one half of the amplifier and the BSS84 transistor Q1 hold a steady 0.985&nbsp;mA through the PT100, set by the precision resistors R6, R7 and R8. D1 keeps the transistor from conducting backwards when the probe is missing.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Amplifier (U1)</b> — an OPA2333 dual zero-drift amplifier from Texas Instruments: one half runs the current source, the other half is the difference amplifier.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Difference amplifier (R1 to R5, C3, C4)</b> — precision resistors (0.1&nbsp;%) that subtract the voltage at S&minus; from the voltage at S+, remove the offset and scale the result to 0.34&nbsp;V at 0&nbsp;&deg;C and 1.34&nbsp;V at 450&nbsp;&deg;C. C3 and C4 filter it.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Output filter (R10, C5)</b> — 332&nbsp;&Omega; and 100&nbsp;nF between the amplifier and pin 3: they protect the amplifier from the cable and feed the controller&rsquo;s analogue input.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Protection (D2)</b> — a TPD4E1U06 array that takes electrostatic discharges on the three probe wires F+, S+ and S&minus; to ground.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>2.54&nbsp;mm row (J3H)</b> — four holes behind the terminal for a pin header instead of the screw terminal, in the same order. Empty as delivered. <small>Printed F+ S+ S- F- above it.</small></div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>PT100 terminal (J3)</b> — a 5.00&nbsp;mm four-way screw terminal, wires entering from the bottom edge: F+, S+, S&minus;, F&minus; from left to right. <small>Printed F+ S+ S- F- on the row behind it.</small></div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Mounting holes</b> — four M3 holes on a 30&nbsp;&times;&nbsp;10&nbsp;mm pattern, not connected to anything. See <a href="#mounting">mounting dimensions</a>.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### A IN: controller socket

Connect A IN to header **G_H** of the Smoothieboard V2 Prime with a straight ten-way cable. G_H carries three inputs of the first analogue converter (ADC1), which Smoothieware&rsquo;s thermistor module needs. The last column gives each pin on G_H, checked against the V2 pin list.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>On this board</th><th>Prime G_H</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Supply of the amplifier and the 3V3 light, and the reference of the measurement; passed to CHAIN pin 1</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Only the red 5V light; passed to CHAIN pin 2</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">OUT</span></td><td>Temperature voltage, 0.34 to 1.34&nbsp;V, through 332&nbsp;&Omega;</td><td><code>PC3</code>, <code>ADC1_5</code></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">P4</span></td><td>Not used here; passed to CHAIN pin 3 (the next board&rsquo;s output)</td><td><code>PA3</code>, <code>ADC1_6</code></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">P5</span></td><td>Not used here; passed to CHAIN pin 4</td><td><code>PC2</code>, <code>ADC1_4</code></td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">P6</span></td><td>Not used here; passed to CHAIN pin 6</td><td><code>PF2</code></td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">P7</span></td><td>Not used here; passed to CHAIN pin 7</td><td><code>PI10</code></td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">P8</span></td><td>Not used here; passed to CHAIN pin 8</td><td><code>PH7</code></td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">P9</span></td><td>Not used here; passed to CHAIN pin 9</td><td><code>PB12</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground, also the F&minus; end of the probe</td><td>GND</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Socket contact layout">
  <svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-pt-sock-t"><title id="xb-pt-sock-t">Socket A IN seen from above with the board edge at the top: even pins 2, 4, 6, 8 and 10 in the row along the edge from left to right, odd pins 1, 3, 5, 7 and 9 in the inner row; pin 1 at the inner left, under the small triangle. Pin 1 is 3.3 V, pin 2 is 5 V, pin 3 is the analogue output, pin 10 ground; pins 4 to 9 only pass through.</title><path d="M240 40H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="28" text-anchor="middle" font-size="14" fill="#ffcc33">board edge (north)</text><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="14" fill="#ff5d5d">3.3 V</text><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><text x="340" y="82" text-anchor="middle" font-size="14" fill="#ff9f43">5 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">OUT</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><text x="420" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">P4</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">P5</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><text x="500" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">P6</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">P7</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><text x="580" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">P8</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">P9</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><text x="660" y="82" text-anchor="middle" font-size="14" fill="#939393">GND</text><path d="M330 222 l10 -14 l10 14z" fill="#e4e4e4"/><text x="500" y="300" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 1 under the small triangle; CHAIN beside it has the same layout</text></svg>
  </div>
  <figcaption>A IN seen from the component side. CHAIN beside it has the same layout.</figcaption>
</figure>
{:/nomarkdown}

### PT100: probe terminal

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact (left to right)</th><th>Printed</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-sig">F+</span></td><td>Force +: the measuring current leaves here into one end of the element. Red in IEC 60751</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-sig">S+</span></td><td>Sense +: measures the voltage at the same end of the element. The second red wire</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">S&minus;</span></td><td>Sense &minus;: measures the voltage at the other end of the element. White in IEC 60751</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-gnd">F&minus;</span></td><td>Force &minus;: the current returns to ground here. The second white wire</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The same four contacts are in the 2.54&nbsp;mm row behind the terminal, in the same order. The two wires of one colour are interchangeable, and so are the two ends of the element: only F+ and S+ must go to one end, S&minus; and F&minus; to the other. Check the colours against your probe&rsquo;s own data sheet; with an ohmmeter, the two wires of one end read almost 0&nbsp;&Omega; between them, and about 108&nbsp;&Omega; to the other end at room temperature. For a three-wire or two-wire probe, see [two-wire links](#jp10).

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime with Smoothieware V2 and header G_H free, or a Smoothieboard V1 with a free analogue pin (three wires, see <a href="#config-v1">example 6</a>).</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>For V2: 1.27&nbsp;mm pitch, 2×5 connectors at both ends, wired pin 1 to pin 1.</span></div><div class="xb-card"><b>A PT100 probe</b><span>Four-wire is best: the resistance of its leads then does not count. Class A or B (IEC 60751), rated for the temperature you need; many hotend PT100 cartridges are two-wire.</span></div><div class="xb-card"><b>A small screwdriver</b><span>For the terminal: strip about 6&nbsp;mm; ferrules help with thin stranded leads.</span></div><div class="xb-card"><b>For calibration (optional)</b><span>Three 0.1&nbsp;% resistors near 100, 174 and 249&nbsp;&Omega;, see <a href="#config-calibrate">example 5</a>.</span></div></div>
{:/nomarkdown}

## Get started {#get-started}

Start on the bench: plug the board in, connect the probe, and check that `M105` reads the room temperature and that the reading rises when you hold the probe tip between your fingers. Only then build the probe into the machine.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1200 900" role="img" aria-labelledby="xb-pt-start-t"><title id="xb-pt-start-t">Get started: a ten-way ribbon cable joins header G_H of a Smoothieboard V2 Prime to the A IN socket of the PT100 board. A four-wire PT100 probe is wired to the four-way PT100 terminal at the bottom of the board: its two red wires to F+ and S+ on the left, its two white wires to S minus and F minus on the right.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="150.0" width="400.0" height="400.0"/><image href="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-diagram.png" x="600.0" y="110.0" width="480.0" height="365.4"/><image href="/images/extensions/simple-pt100-amplifier-board/v23/equipment/pt100-probe-4-wire-generic.png" x="790.0" y="610.0" width="87.0" height="266.8"/><path d="M201.1 428.0 L560.0 428.0 L560.0 70.0 L759.8 70.0 L759.8 157.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 428.0 L560.0 428.0 L560.0 70.0 L759.8 70.0 L759.8 157.5" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M754.1 397.7 L754.1 560.0 L807.4 560.0 L807.4 610.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M754.1 397.7 L754.1 560.0 L807.4 560.0 L807.4 610.0" fill="none" stroke="#e0474c" stroke-width="4" stroke-linejoin="round"/><path d="M811.4 397.7 L811.4 572.0 L824.8 572.0 L824.8 610.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M811.4 397.7 L811.4 572.0 L824.8 572.0 L824.8 610.0" fill="none" stroke="#e0474c" stroke-width="4" stroke-linejoin="round"/><path d="M868.6 397.7 L868.6 584.0 L842.2 584.0 L842.2 610.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M868.6 397.7 L868.6 584.0 L842.2 584.0 L842.2 610.0" fill="none" stroke="#f2f2f2" stroke-width="4" stroke-linejoin="round"/><path d="M925.9 397.7 L925.9 596.0 L859.6 596.0 L859.6 610.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M925.9 397.7 L925.9 596.0 L859.6 596.0 L859.6 610.0" fill="none" stroke="#f2f2f2" stroke-width="4" stroke-linejoin="round"/><circle cx="754.1" cy="397.7" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="807.4" cy="610.0" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="811.4" cy="397.7" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="824.8" cy="610.0" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="868.6" cy="397.7" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="842.2" cy="610.0" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="925.9" cy="397.7" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="859.6" cy="610.0" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="578" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="600" y="52" font-size="18" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_H to A IN, pin 1 to pin 1</text><text x="760" y="760" font-size="20" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">four-wire PT100</text><text x="760" y="784" font-size="17" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">red F+ S+, white S&#8722; F&#8722;</text></svg>
  </div>
  <figcaption>Minimal wiring: the ribbon cable from header G_H to A IN, and a four-wire PT100 probe on the PT100 terminal: the two wires from one end of the element (red in IEC 60751) on F+ and S+, the two from the other end (white) on S&minus; and F&minus;.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Switch the controller off</h3>
    <p>Leave every solder link as delivered.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the probe</h3>
    <p>Put the two wires from one end of the element (red in IEC 60751) on <b>F+</b> and <b>S+</b>, and the two from the other end (white) on <b>S&minus;</b> and <b>F&minus;</b>, then tighten all four screws.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the controller</h3>
    <p>Plug the ribbon cable into header <b>G_H</b> of the Prime and into <b>A IN</b>, the left socket, pin 1 to pin 1 (the triangle on each socket).</p>
  </li>
  <li class="xb-step">
    <h3>Configure and power up</h3>
    <p>Add the lines of <a href="#config-readonly">example 2</a> (a read-only sensor) to the configuration file and restart.</p>
    <p class="xb-expect">Red 5V and green 3V3 are on.</p>
  </li>
  <li class="xb-step">
    <h3>Read it</h3>
    <p>Send <code>M105</code>, then <code>M305</code>.</p>
    <p class="xb-expect"><code>M105</code> reports the temperature next to the others, close to room temperature. <code>M305</code> prints a line starting with <code>ADC1_5: adc=</code>; at 20&nbsp;&deg;C its <code>voltage=</code> is about 0.39 and its <code>resistance=</code> about 630.</p>
    <p>Hold the probe tip between your fingers: the reading climbs towards about 30&nbsp;&deg;C. If it reads about &minus;215&nbsp;&deg;C or far too high, a wire is loose or in the wrong place: see <a href="#troubleshooting">troubleshooting</a>.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Smoothieware has no PT100 setting for an analogue amplifier in V2, and the PT100 setting of V1 (`pt100_e3d`) is made for another amplifier. This board is designed instead so that Smoothieware&rsquo;s ordinary `thermistor` module reads it: the module turns the voltage into the resistance a thermistor would have under a 4.7&nbsp;k&Omega; pull-up, and three Steinhart-Hart coefficients, calculated for this board, turn that number into the PT100&rsquo;s temperature. The settings below were checked against the Smoothieware V2 source code and its sample configuration; the V1 example follows the V1 source.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Control a hotend heater with a PT100</td><td><a href="/temperaturecontrol">Temperature control</a></td><td><a href="#config-hotend">1. Hotend</a></td></tr>
    <tr><td>Only show a temperature, with no heater</td><td><a href="/temperaturecontrol">Temperature control</a>, read-only</td><td><a href="#config-readonly">2. Chamber, read only</a></td></tr>
    <tr><td>Read up to three PT100s on one header</td><td><a href="/temperaturecontrol">Temperature control</a></td><td><a href="#config-chain">3. Three boards in a chain</a></td></tr>
    <tr><td>Switch a fan or another output at a temperature</td><td><a href="/temperatureswitch">Temperature switch</a></td><td><a href="#config-switch">4. Fan at 60&nbsp;&deg;C</a></td></tr>
    <tr><td>Remove the error of your own parts</td><td><a href="/temperaturecontrol">Temperature control</a>, <code>rt_curve</code></td><td><a href="#config-calibrate">5. Calibrate with three resistors</a></td></tr>
    <tr><td>Use the board on a Smoothieboard V1</td><td><a href="/temperaturecontrol">Temperature control</a> (V1)</td><td><a href="#config-v1">6. Smoothieboard V1</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The settings that matter for this board:

- **`sensor = thermistor`** is the default; it is written out below to make clear that no other sensor type is involved.
- **`thermistor_pin`** is the analogue input: `ADC1_5` for a board on G_H (pin 3). A chained board uses the input the chain hands it, see example 3. It must be an `ADC1_` input.
- **`coefficients = 0.0224192,-0.003550071,1.449562e-05`** are the three Steinhart-Hart coefficients for this board, written with commas and no spaces. Do not set a `thermistor` name, `beta` or `r0` as well.
- **`r1 = 0`** and **`r2 = 4700`** are the defaults the coefficients were calculated for; written out so that a copied setting from another thermistor cannot change them.
- **`max_temp`** defaults to 300; raise it (at most 450) only if the probe and heater are rated for it.

Merge the lines into your configuration file, adding to a section that already exists. Each controller pin can be used by one entry only.

### 1. Hotend (Temperature control) {#config-hotend}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> One board on G_H, wired as in <a href="#get-started">Get started</a>, with the probe in the heater block and the heater on the Prime&rsquo;s first heater output.</p>{:/nomarkdown}

```ini
[temperature control]
hotend.enable = true              # enable this temperature control
hotend.sensor = thermistor        # the board imitates a thermistor input
hotend.thermistor_pin = ADC1_5    # G_H pin 3: this board's output
hotend.coefficients = 0.0224192,-0.003550071,1.449562e-05   # PT100 through this board
hotend.r1 = 0                     # no parallel resistor (the default)
hotend.r2 = 4700                  # pull-up the coefficients assume (the default)
hotend.heater_pin = PE0           # the heater output this hotend uses
hotend.designator = T             # reported as T in M105
hotend.tool_id = 0                # T0 selects it
hotend.max_temp = 300             # heater is switched off above this reading
hotend.min_temp = 0               # and below this one
```

Tune the heater with `M303 P0 S230` afterwards (`P` is the `tool_id`) and copy the values it prints into the configuration as `hotend.p_factor`, `hotend.i_factor` and `hotend.d_factor`. While the heater is on, a reading outside `min_temp` to `max_temp`, or no reading at all, switches it off and halts Smoothieware; `M999` clears the halt. Every broken or loose probe wire does that (see [how it works](#how-it-works)), so keep `min_temp` at 0 or above.

### 2. Chamber, read only (Temperature control) {#config-readonly}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> One board on G_H, the probe in the chamber air. No heater: <code>heater_pin = nc</code> makes a read-only temperature that <code>M105</code> reports.</p>{:/nomarkdown}

```ini
[temperature control]
chamber.enable = true             # enable this temperature control
chamber.sensor = thermistor       # the board imitates a thermistor input
chamber.thermistor_pin = ADC1_5   # G_H pin 3: this board's output
chamber.coefficients = 0.0224192,-0.003550071,1.449562e-05
chamber.heater_pin = nc           # no heater: read-only
chamber.designator = C            # reported as C in M105
```

A read-only temperature never halts: a broken probe shows as about &minus;215&nbsp;&deg;C, or as &minus;100 when the reading is infinite.

### 3. Three boards in a chain (Temperature control) {#config-chain}

{::nomarkdown}
<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> Three boards: the first on G_H, each next one on the CHAIN socket of the one before it. Every board puts its voltage on its own pin 3, and the chain connects each board&rsquo;s pin 3 to a different analogue input of G_H, so the three boards need no link change. See <a href="#chaining">chaining</a> for how the pins move.</p>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Three boards in a chain">
  <svg viewBox="0 0 1200 760" role="img" aria-labelledby="xb-pt-chain-t"><title id="xb-pt-chain-t">Three PT100 boards in a chain: a ribbon cable from header G_H of the Prime goes to A IN of board 1; a ribbon from the CHAIN socket of each board goes to A IN of the next. Each board has its own four-wire PT100 probe. Board 1 is read on ADC1_5, board 2 on ADC1_6 and board 3 on ADC1_4.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="6.0" y="60.0" width="300.0" height="300.0"/><image href="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-diagram.png" x="330.0" y="140.0" width="270.0" height="205.6"/><image href="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-diagram.png" x="620.0" y="140.0" width="270.0" height="205.6"/><image href="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-diagram.png" x="910.0" y="140.0" width="270.0" height="205.6"/><image href="/images/extensions/simple-pt100-amplifier-board/v23/equipment/pt100-probe-4-wire-generic.png" x="429.0" y="500.0" width="72.0" height="220.8"/><image href="/images/extensions/simple-pt100-amplifier-board/v23/equipment/pt100-probe-4-wire-generic.png" x="719.0" y="500.0" width="72.0" height="220.8"/><image href="/images/extensions/simple-pt100-amplifier-board/v23/equipment/pt100-probe-4-wire-generic.png" x="1009.0" y="500.0" width="72.0" height="220.8"/><path d="M800.1 166.7 L800.1 112.0 L999.9 112.0 L999.9 166.7" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M800.1 166.7 L800.1 112.0 L999.9 112.0 L999.9 166.7" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M510.1 166.7 L510.1 112.0 L709.9 112.0 L709.9 166.7" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M510.1 166.7 L510.1 112.0 L709.9 112.0 L709.9 166.7" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M149.3 268.5 L318.0 268.5 L318.0 100.0 L419.9 100.0 L419.9 166.7" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M149.3 268.5 L318.0 268.5 L318.0 100.0 L419.9 100.0 L419.9 166.7" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M416.7 301.8 L416.7 440.0 L443.4 440.0 L443.4 500.0" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M416.7 301.8 L416.7 440.0 L443.4 440.0 L443.4 500.0" fill="none" stroke="#e0474c" stroke-width="3" stroke-linejoin="round"/><path d="M448.9 301.8 L448.9 452.0 L457.8 452.0 L457.8 500.0" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M448.9 301.8 L448.9 452.0 L457.8 452.0 L457.8 500.0" fill="none" stroke="#e0474c" stroke-width="3" stroke-linejoin="round"/><path d="M481.1 301.8 L481.1 464.0 L472.2 464.0 L472.2 500.0" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M481.1 301.8 L481.1 464.0 L472.2 464.0 L472.2 500.0" fill="none" stroke="#f2f2f2" stroke-width="3" stroke-linejoin="round"/><path d="M513.3 301.8 L513.3 476.0 L486.6 476.0 L486.6 500.0" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M513.3 301.8 L513.3 476.0 L486.6 476.0 L486.6 500.0" fill="none" stroke="#f2f2f2" stroke-width="3" stroke-linejoin="round"/><path d="M706.7 301.8 L706.7 440.0 L733.4 440.0 L733.4 500.0" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M706.7 301.8 L706.7 440.0 L733.4 440.0 L733.4 500.0" fill="none" stroke="#e0474c" stroke-width="3" stroke-linejoin="round"/><path d="M738.9 301.8 L738.9 452.0 L747.8 452.0 L747.8 500.0" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M738.9 301.8 L738.9 452.0 L747.8 452.0 L747.8 500.0" fill="none" stroke="#e0474c" stroke-width="3" stroke-linejoin="round"/><path d="M771.1 301.8 L771.1 464.0 L762.2 464.0 L762.2 500.0" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M771.1 301.8 L771.1 464.0 L762.2 464.0 L762.2 500.0" fill="none" stroke="#f2f2f2" stroke-width="3" stroke-linejoin="round"/><path d="M803.3 301.8 L803.3 476.0 L776.6 476.0 L776.6 500.0" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M803.3 301.8 L803.3 476.0 L776.6 476.0 L776.6 500.0" fill="none" stroke="#f2f2f2" stroke-width="3" stroke-linejoin="round"/><path d="M996.7 301.8 L996.7 440.0 L1023.4 440.0 L1023.4 500.0" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M996.7 301.8 L996.7 440.0 L1023.4 440.0 L1023.4 500.0" fill="none" stroke="#e0474c" stroke-width="3" stroke-linejoin="round"/><path d="M1028.9 301.8 L1028.9 452.0 L1037.8 452.0 L1037.8 500.0" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M1028.9 301.8 L1028.9 452.0 L1037.8 452.0 L1037.8 500.0" fill="none" stroke="#e0474c" stroke-width="3" stroke-linejoin="round"/><path d="M1061.1 301.8 L1061.1 464.0 L1052.2 464.0 L1052.2 500.0" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M1061.1 301.8 L1061.1 464.0 L1052.2 464.0 L1052.2 500.0" fill="none" stroke="#f2f2f2" stroke-width="3" stroke-linejoin="round"/><path d="M1093.3 301.8 L1093.3 476.0 L1066.6 476.0 L1066.6 500.0" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M1093.3 301.8 L1093.3 476.0 L1066.6 476.0 L1066.6 500.0" fill="none" stroke="#f2f2f2" stroke-width="3" stroke-linejoin="round"/><circle cx="416.7" cy="301.8" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="443.4" cy="500.0" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="448.9" cy="301.8" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="457.8" cy="500.0" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="481.1" cy="301.8" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="472.2" cy="500.0" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="513.3" cy="301.8" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="486.6" cy="500.0" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="706.7" cy="301.8" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="733.4" cy="500.0" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="738.9" cy="301.8" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="747.8" cy="500.0" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="771.1" cy="301.8" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="762.2" cy="500.0" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="803.3" cy="301.8" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="776.6" cy="500.0" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="996.7" cy="301.8" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1023.4" cy="500.0" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1028.9" cy="301.8" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1037.8" cy="500.0" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1061.1" cy="301.8" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1052.2" cy="500.0" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1093.3" cy="301.8" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1066.6" cy="500.0" r="4.5" fill="#f2f2f2" stroke="#0d0f12" stroke-width="1.5"/><text x="156" y="388" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="541" y="640" font-size="20" text-anchor="start" fill="#ffffff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">board 1</text><text x="541" y="664" font-size="18" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ADC1_5</text><text x="831" y="640" font-size="20" text-anchor="start" fill="#ffffff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">board 2</text><text x="831" y="664" font-size="18" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ADC1_6</text><text x="1121" y="640" font-size="20" text-anchor="start" fill="#ffffff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">board 3</text><text x="1121" y="664" font-size="18" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ADC1_4</text></svg>
  </div>
  <figcaption>Three boards in a chain on header G_H, each with its own probe. The ribbon from each CHAIN socket goes to A IN of the next board; every board puts its output on its own pin 3, which the chain connects to ADC1_5, ADC1_6 and ADC1_4 in turn.</figcaption>
</figure>
{:/nomarkdown}

```ini
[temperature control]
hotend.enable = true              # first board, on G_H
hotend.sensor = thermistor
hotend.thermistor_pin = ADC1_5    # G_H pin 3
hotend.coefficients = 0.0224192,-0.003550071,1.449562e-05
hotend.heater_pin = PE0
hotend.designator = T
hotend.tool_id = 0

bed.enable = true                 # second board, on CHAIN of the first
bed.sensor = thermistor
bed.thermistor_pin = ADC1_6       # G_H pin 4, arrives on this board's pin 3
bed.coefficients = 0.0224192,-0.003550071,1.449562e-05
bed.heater_pin = PE3              # the bed heater output (V2 sample configuration)
bed.designator = B

chamber.enable = true             # third board
chamber.sensor = thermistor
chamber.thermistor_pin = ADC1_4   # G_H pin 5, arrives on this board's pin 3
chamber.coefficients = 0.0224192,-0.003550071,1.449562e-05
chamber.heater_pin = nc
chamber.designator = C
```

A fourth board in the chain finds nothing on its pin 3. Pins 3, 4 and 5 of G_H are taken by the three boards: do not use `ADC1_5`, `ADC1_6` or `ADC1_4` for anything else when those boards are fitted. Check `bed.heater_pin` against the heater outputs of your own Prime configuration.

### 4. Fan at 60 °C (Temperature switch) {#config-switch}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> The hotend of example 1 turns the hotend fan on above 60&nbsp;&deg;C and off again below it. The fan is a switch named <code>fan2</code>, as in the V2 sample configuration.</p>{:/nomarkdown}

```ini
[temperature switch]
hotend.enable = true              # enable this temperature switch
hotend.designator = T             # watch the temperature control whose designator starts with T
hotend.switch = fan2              # the switch to turn on and off
hotend.threshold_temp = 60.0      # on above, off below, in degrees C
hotend.heatup_poll = 15           # check every 15 s while heating
hotend.cooldown_poll = 60         # check every 60 s while cooling
```

### 5. Calibrate with three resistors {#config-calibrate}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> <span class="xb-pill xb-p-sig">Smoothieware V1</span> The printed coefficients assume exact parts. Real resistors and the probe&rsquo;s own tolerance add a few tenths of a degree to a few degrees (<a href="#electrical">electrical specifications</a>). Three readings with precision resistors in place of the probe remove the part caused by the board&rsquo;s own resistors and amplifier. What remains is the fit of the Steinhart-Hart curve to the PT100 itself, about 1&nbsp;&deg;C at most (calculated), and the probe&rsquo;s own class tolerance.</p>{:/nomarkdown}

1. With the controller off, put a 0.1&nbsp;% resistor in place of the probe: bridge F+ to S+ and S&minus; to F&minus; with two short wire links in the terminal, then put one leg of the resistor in F+ and the other in F&minus;. Use **100&nbsp;&Omega;**, **174&nbsp;&Omega;** and **249&nbsp;&Omega;** (standard E96 values) in turn.
2. Power up with example 1 or 2 configured, wait a few seconds, send `M305` and note the number after `resistance=`. On V2 the line starts with the input name, for example `ADC1_5: adc= 6820, resistance= 545.9...`.
3. Each resistor stands for a PT100 temperature (IEC 60751): 100&nbsp;&Omega; is 0.00&nbsp;&deg;C, 174&nbsp;&Omega; is 194.96&nbsp;&deg;C, 249&nbsp;&Omega; is 405.54&nbsp;&deg;C. Replace `coefficients` with an `rt_curve` line of the three pairs, temperature first:

```ini
hotend.rt_curve = 0.0,545.9,194.96,1487.1,405.54,2858.7   # replace with your three M305 resistance readings
```

The numbers shown are what an exact board reads (calculated); yours will differ slightly, which is the point. `rt_curve` takes precedence over `coefficients`, so remove the `coefficients` line to keep the configuration clear. If Smoothieware prints `WARNING: negative coefficient` at start-up, one of the three readings is wrong: repeat it. On V1 the setting is `temperature_control.hotend.rt_curve` and `M305` prints `adc= ..., resistance= ...` the same way.

### 6. Smoothieboard V1 {#config-v1}

The ribbon sockets do not fit a Smoothieboard V1. Solder three wires to the test pads on the back of the board instead (see [test pads](#test-pads)) and connect them as below. The output must go to a free analogue pin **without** the 4.7&nbsp;k&Omega; pull-up of the thermistor inputs: `1.30` or `1.31` (the same pins the [PT100 page](/pt100) recommends for amplifiers). The red 5V light stays dark: nothing feeds it.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Test pad on this board</th><th>Smoothieboard V1</th></tr></thead>
  <tbody>
    <tr><td>+3V3</td><td>3.3&nbsp;V</td></tr>
    <tr><td>GND</td><td>GND</td></tr>
    <tr><td>AIN_OUT</td><td><code>1.30</code> (analogue input AD0.4, no pull-up)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

<span class="xb-pill xb-p-sig">Smoothieware V1</span>

```ini
temperature_control.hotend.enable            true          # enable this temperature control
temperature_control.hotend.sensor            thermistor    # the board imitates a thermistor input
temperature_control.hotend.thermistor_pin    1.30          # a spare analogue pin without pull-up
temperature_control.hotend.coefficients      0.0224192,-0.003550071,1.449562e-05
temperature_control.hotend.r1                0             # no parallel resistor (the default)
temperature_control.hotend.r2                4700          # pull-up the coefficients assume (the default)
temperature_control.hotend.heater_pin        2.7           # the hotend heater output
temperature_control.hotend.designator        T             # reported as T in M105
```

The V1 converter has 12 bits instead of 16, so V1 shows steps of about 0.3&nbsp;&deg;C; the calculated error of the printed coefficients is 1.1&nbsp;&deg;C. Use a separate ground wire from the board to the V1, not a ground shared with a heater.

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M105</code></td><td>Reports every temperature, this one under its designator (<code>T</code>, <code>B</code>, <code>C</code>, &hellip;). An infinite reading (probe element open) shows as &minus;100 in V2.</td></tr>
    <tr><td><code>M305</code></td><td>V2: for each temperature control, the input name, the raw converter value, the equivalent resistance and the voltage (<code>ADC1_5: adc= ..., resistance= ..., voltage= ...</code>), then the coefficients in use and the temperature. Use the <code>resistance</code> value for calibration.</td></tr>
    <tr><td><code>M104 S220</code>, <code>M109 S220</code></td><td>Set a hotend target (example 1); <code>M109</code> waits until it is reached.</td></tr>
    <tr><td><code>M303 P0 S230</code></td><td>Tunes the PID values of the heater with <code>tool_id</code> 0 at 230&nbsp;&deg;C (V2; on V1 the same is <code>M303 E0 S230</code>).</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know

- **The `resistance` in `M305` is not the probe&rsquo;s resistance.** It is the resistance a thermistor would have to give the same voltage: about 546 at 0&nbsp;&deg;C, 1515 at 200&nbsp;&deg;C and 3210 at 450&nbsp;&deg;C. Only the calibration uses it.
- **Above 450&nbsp;&deg;C the printed coefficients are not valid**, and beyond about 800&nbsp;&deg;C of probe temperature (392&nbsp;&Omega;) the reading turns back down. Keep `max_temp` at or below 450: a heater is then switched off long before that.
- **Use a PT100 only.** Between about 515 and 565&nbsp;&Omega; across the probe the reading falls back inside 0 to 300&nbsp;&deg;C (calculated), so it does not halt. A PT500 probe lands exactly there and reads a believable but wrong temperature; a PT1000 reads as an open probe. A two-wire probe with a badly corroded joint could too; check the probe with an ohmmeter (about 108&nbsp;&Omega; at room temperature).
- **Do not change `r0`.** The thermistor module treats a resistance above eight times `r0` as an open probe; with a small `r0` it would reject normal readings.
- **Keep the board cool.** The amplifier and resistors are rated far above room temperature, but every 0.1&nbsp;% resistor drifts a little with heat; mount the board away from the heater.
- **Twist each pair** (F+ with S+, S&minus; with F&minus;) and keep the probe lead away from heater and stepper motor wires.

## How it works {#how-it-works}

A PT100 is a platinum resistor: 100&nbsp;&Omega; at 0&nbsp;&deg;C, about 0.39&nbsp;&Omega; more for each degree. One half of the OPA2333 amplifier, with the transistor Q1, holds a steady current of 0.985&nbsp;mA through the probe from F+ to F&minus;, set by a 0.1&nbsp;% 332&nbsp;&Omega; resistor against a 3.3&nbsp;V reference divider. The voltage across the probe, 98.5&nbsp;mV at 0&nbsp;&deg;C, is measured on the two separate sense wires S+ and S&minus;. Almost no current flows in those, so the resistance of the leads does not count: that is the point of four wires.

The second half of the amplifier subtracts S&minus; from S+, multiplies by about 6 and shifts the result by a fixed offset, so that the output spans 0.34&nbsp;V at 0&nbsp;&deg;C to 1.34&nbsp;V at 450&nbsp;&deg;C. That span is chosen so that, read as a thermistor divider with a 4.7&nbsp;k&Omega; pull-up, the Steinhart-Hart equation of the thermistor module fits the PT100 curve to about 1&nbsp;&deg;C. Both the current and the output are proportional to the 3.3&nbsp;V supply. The coefficients assume that the controller&rsquo;s converter measures against the same 3.3&nbsp;V, so that small supply changes cancel; that is how Smoothieware&rsquo;s thermistor inputs work, but it has not been checked on the Prime&rsquo;s G_H pins. A 332&nbsp;&Omega; resistor and a 100&nbsp;nF capacitor at the output protect the amplifier from the cable and feed the converter; the whole chain responds up to about 55&nbsp;Hz, far faster than a probe changes. D2 protects the three probe inputs against electrostatic discharge.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Situation</th><th>Output on pin 3</th><th>Smoothieware shows</th></tr></thead>
  <tbody>
    <tr><td>Probe connected, normal</td><td>0.34 to 1.34&nbsp;V</td><td>The temperature</td></tr>
    <tr><td>Probe element broken, wires intact</td><td>3.30&nbsp;V (top)</td><td>An infinite reading: &minus;100 in <code>M105</code> on V2; a heater that is on halts</td></tr>
    <tr><td>Probe unplugged, or any one of the four wires loose</td><td>0.003&nbsp;V (bottom)</td><td>About &minus;215&nbsp;&deg;C; below <code>min_temp</code>, so a heater that is on halts</td></tr>
    <tr><td>Probe shorted (both ends touching)</td><td>0.003&nbsp;V</td><td>The same, about &minus;215&nbsp;&deg;C</td></tr>
    <tr><td>Two-wire probe with JP10 and JP11 open</td><td>0.003&nbsp;V</td><td>About &minus;215&nbsp;&deg;C: close both links</td></tr>
    <tr><td>Board unplugged</td><td>Nothing</td><td>Whatever the open input picks up; usually nonsense. Check the cable first</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The output values are from the circuit simulation in the [appendix](#simulation).

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-red"></span>5V</th><th><span class="xb-led xb-led-green"></span>3V3</th></tr></thead><tbody>
<tr><th>Where</th><td>Top left corner, beside A IN</td><td>Top right corner, beside CHAIN</td></tr>
<tr><th>Lit means</th><td>The 5&nbsp;V of the controller reaches the board (the board itself does not use it)</td><td>The amplifier has its 3.3&nbsp;V supply</td></tr>
<tr><th>Normal</th><td>On with a V2; off on a V1 wired through the test pads</td><td>On</td></tr>
<tr><th>Turn off by cutting</th><td>JP12</td><td>JP13</td></tr></tbody></table></div>
{:/nomarkdown}

Cutting a light link turns that light off only; the board works the same. The green light uses about half of the board&rsquo;s 3.3&nbsp;V current.

## Options {#options}

### Two-wire links JP10 and JP11 {#jp10}

Two links on the back, open as delivered. **JP10** joins F+ to S+, **JP11** joins S&minus; to F&minus;. For a **two-wire** probe, close both with a blob of solder and put the probe&rsquo;s wires on F+ and F&minus;. The resistance of both leads then adds to the reading: about 2.8&nbsp;&deg;C for each ohm of lead resistance, there and back (calculated). Short, thick leads, or a calibration with the leads in place, keep that small. For a **three-wire** probe, close JP10 only and put the single wire on F+, the two wires of the other end on S&minus; and F&minus;; the lead on F+ then adds to the reading.

### Light links JP12 and JP13

One link per light, closed as delivered: JP12 for 5V, JP13 for 3V3. Cut one with a sharp knife to turn that light off.

### Chain links JP4 to JP9

Six links on the back, closed as delivered, join A IN pins 4, 5, 6, 7, 8 and 9 to CHAIN pins 3, 4, 6, 7, 8 and 9; the back reads CHAIN P4&gt;3 P5&gt;4. Cut one to keep that controller pin away from the chained boards.

### Test pads {#test-pads}

Four round pads on the back, each named beside it: **GND**, **+3V3**, **AIN_OUT** and a second **GND**. Use them to measure the output with a voltmeter, or to wire the board to a Smoothieboard V1 ([example 6](#config-v1)).

{::nomarkdown}
<figure class="xb-fig">
  <img src="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-back.png" alt="Back of the board, seen from behind so that left and right are swapped: at the top the pins of the two sockets with link JP13 and JP12 in the corners; under them a row of six chain links JP9 to JP4 and the texts v23 CERN-OHL-S-2.0, CHAIN P4>3 P5>4 and the web address; then the four holes of the 2.54 mm row, the two open links JP11 and JP10, the four terminal pins, and in the bottom corners the test pads GND and AIN_OUT on one side and +3V3 and GND on the other." style="display:block;width:100%;max-width:560px;height:auto;margin:0 auto">
  <figcaption>The back of the board, seen from behind (left and right swapped), with the links and test pads. A render of the design files.</figcaption>
</figure>
{:/nomarkdown}

### Pin row instead of the terminal

As delivered the board carries the screw terminal. Instead, a 2.54&nbsp;mm four-pin header can go in the row behind it (J3H), in the same order F+, S+, S&minus;, F&minus;, for a probe with a plug. The parts list for that build is in [downloads](#downloads). Fit one or the other, not both.

## Chaining {#chaining}

CHAIN passes power and six controller pins on to a second board, with two of them moved: A IN pin 4 leaves on CHAIN pin 3, where the next board puts its output, and pin 5 leaves on CHAIN pin 4. Pins 6 to 9 pass straight through; pin 3 ends at this board. This way each board in the chain drives its own pin 3, and each pin 3 reaches a different analogue input.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chain contact map">
  <svg viewBox="0 0 1000 400" role="img" aria-labelledby="xb-pt-map-t"><title id="xb-pt-map-t">Contact map from A IN to CHAIN: pins 1, 2 and 10 pass straight across; pin 3 is this board's output and stops here; pin 4 moves to chain pin 3 and pin 5 to chain pin 4; pins 6 to 9 pass straight through links JP6 to JP9; chain pin 5 has nothing.</title><text x="148" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="#ffcc33">A IN</text><text x="852" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="#ffcc33">CHAIN</text><rect x="120" y="27" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><rect x="824" y="27" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="108" y="45" text-anchor="end" font-size="13" fill="#b3b3b3">3.3 V</text><rect x="120" y="61" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="80" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><rect x="824" y="61" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="80" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><text x="108" y="79" text-anchor="end" font-size="13" fill="#b3b3b3">5 V</text><rect x="120" y="95" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><rect x="824" y="95" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="108" y="113" text-anchor="end" font-size="13" fill="#b3b3b3">OUT</text><rect x="120" y="129" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="148" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><rect x="824" y="129" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="148" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><text x="108" y="147" text-anchor="end" font-size="13" fill="#b3b3b3">P4</text><rect x="120" y="163" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="182" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><rect x="824" y="163" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="182" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="108" y="181" text-anchor="end" font-size="13" fill="#b3b3b3">P5</text><rect x="120" y="197" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="216" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><rect x="824" y="197" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="216" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><text x="108" y="215" text-anchor="end" font-size="13" fill="#b3b3b3">P6</text><rect x="120" y="231" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="250" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><rect x="824" y="231" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="250" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="108" y="249" text-anchor="end" font-size="13" fill="#b3b3b3">P7</text><rect x="120" y="265" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="284" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><rect x="824" y="265" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="284" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><text x="108" y="283" text-anchor="end" font-size="13" fill="#b3b3b3">P8</text><rect x="120" y="299" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="318" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><rect x="824" y="299" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="318" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="108" y="317" text-anchor="end" font-size="13" fill="#b3b3b3">P9</text><rect x="120" y="333" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="352" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><rect x="824" y="333" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="352" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><text x="108" y="351" text-anchor="end" font-size="13" fill="#b3b3b3">GND</text><path d="M176 40 H824" stroke="#939393" stroke-width="3"/><path d="M176 74 H824" stroke="#939393" stroke-width="3"/><path d="M176 142 C300 142 380 108 480 108" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M520 108 H824" stroke="#5fb3ff" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="478" y="100" width="16" height="16" rx="2"/><rect x="506" y="100" width="16" height="16" rx="2"/></g><rect x="494" y="105" width="12" height="6" fill="#e0b84a"/><text x="500" y="96" text-anchor="middle" font-size="12" fill="#e0b84a">JP4</text><path d="M176 176 C300 176 380 142 480 142" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M520 142 H824" stroke="#5fb3ff" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="478" y="134" width="16" height="16" rx="2"/><rect x="506" y="134" width="16" height="16" rx="2"/></g><rect x="494" y="139" width="12" height="6" fill="#e0b84a"/><text x="500" y="130" text-anchor="middle" font-size="12" fill="#e0b84a">JP5</text><path d="M176 210 C300 210 380 210 480 210" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M520 210 H824" stroke="#5fb3ff" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="478" y="202" width="16" height="16" rx="2"/><rect x="506" y="202" width="16" height="16" rx="2"/></g><rect x="494" y="207" width="12" height="6" fill="#e0b84a"/><text x="500" y="198" text-anchor="middle" font-size="12" fill="#e0b84a">JP6</text><path d="M176 244 C300 244 380 244 480 244" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M520 244 H824" stroke="#5fb3ff" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="478" y="236" width="16" height="16" rx="2"/><rect x="506" y="236" width="16" height="16" rx="2"/></g><rect x="494" y="241" width="12" height="6" fill="#e0b84a"/><text x="500" y="232" text-anchor="middle" font-size="12" fill="#e0b84a">JP7</text><path d="M176 278 C300 278 380 278 480 278" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M520 278 H824" stroke="#5fb3ff" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="478" y="270" width="16" height="16" rx="2"/><rect x="506" y="270" width="16" height="16" rx="2"/></g><rect x="494" y="275" width="12" height="6" fill="#e0b84a"/><text x="500" y="266" text-anchor="middle" font-size="12" fill="#e0b84a">JP8</text><path d="M176 312 C300 312 380 312 480 312" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M520 312 H824" stroke="#5fb3ff" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="478" y="304" width="16" height="16" rx="2"/><rect x="506" y="304" width="16" height="16" rx="2"/></g><rect x="494" y="309" width="12" height="6" fill="#e0b84a"/><text x="500" y="300" text-anchor="middle" font-size="12" fill="#e0b84a">JP9</text><path d="M176 346 H824" stroke="#939393" stroke-width="3"/><path d="M176 108 H236" stroke="#5fb3ff" stroke-width="3"/><circle cx="242" cy="108" r="6" fill="#5fb3ff"/><text x="500" y="392" text-anchor="middle" font-size="13" fill="#d0d0d0">Pin 3 (OUT) is driven by this board&rsquo;s amplifier and does not continue.</text><text x="812" y="181" text-anchor="end" font-size="13" fill="#b3b3b3">nothing</text></svg>
  </div>
  <figcaption>Contact map from A IN to CHAIN. Pins 1, 2 and 10 pass straight through; pin 3 stops at this board; pin 4 becomes the next board&rsquo;s output pin. All six links are closed as delivered.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Board in the chain</th><th>Its pin 3 reaches</th><th>Prime input with header G_H</th><th>Configuration</th></tr></thead>
  <tbody>
    <tr><td>1 (on G_H)</td><td>G_H pin 3</td><td><code>PC3</code></td><td><code>thermistor_pin = ADC1_5</code></td></tr>
    <tr><td>2</td><td>G_H pin 4, through board 1</td><td><code>PA3</code></td><td><code>thermistor_pin = ADC1_6</code></td></tr>
    <tr><td>3</td><td>G_H pin 5, through boards 1 and 2</td><td><code>PC2</code></td><td><code>thermistor_pin = ADC1_4</code></td></tr>
    <tr><td>4</td><td>Nothing</td><td>—</td><td>Not possible</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

[Example 3](#config-chain) shows the three boards and their configuration. Another kind of board further down the chain finds the controller pins in the moved order shown above; check that it can live with the pins it gets. Each board takes about 2.6&nbsp;mA of the 3.3&nbsp;V and 1&nbsp;mA of the 5&nbsp;V on pins 1 and 2.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>3V3 and 5V dark</td><td>No supply: the ribbon cable is unplugged, on the wrong header or the wrong way round, or the links are cut.</td><td>Check the cable is pin 1 to pin 1; measure +3V3 against GND on the back.</td></tr>
    <tr><td>About &minus;215&nbsp;&deg;C</td><td>The output sits at 0&nbsp;V: a probe wire is loose or missing, the probe is shorted, or a two-wire probe is fitted with JP10 and JP11 open.</td><td>Tighten the terminal; check that F+ and S+ go to one end of the element and S&minus; and F&minus; to the other; measure the probe with an ohmmeter (about 108&nbsp;&Omega; at room temperature).</td></tr>
    <tr><td>&minus;100 in <code>M105</code>, or an infinite value</td><td>The output sits at 3.3&nbsp;V: the probe element itself is broken while its wires are still connected.</td><td>Measure the probe between F+ and F&minus;; replace it if it reads open.</td></tr>
    <tr><td>Nonsense, jumping readings</td><td>Wrong analogue input in the configuration, the board unplugged, or a fourth board in a chain.</td><td>Check <code>thermistor_pin</code> against the <a href="#chaining">chain table</a> and send <code>M305</code>: <code>voltage=</code> should be between 0.34 and 1.34.</td></tr>
    <tr><td>Error <code>Thermistor ADC channel is invalid</code> at start-up</td><td>The <code>thermistor_pin</code> is not an analogue input name.</td><td>Use <code>ADC1_5</code>, <code>ADC1_6</code> or <code>ADC1_4</code>, written exactly so.</td></tr>
    <tr><td>Reading a few degrees too high</td><td>A two- or three-wire probe: the lead resistance adds to the reading. Or the probe&rsquo;s own tolerance.</td><td>Use a four-wire probe, or calibrate with the probe&rsquo;s leads in place (<a href="#config-calibrate">example 5</a>).</td></tr>
    <tr><td>Reading off by one to a few degrees</td><td>The tolerance of the parts, on top of the about 1&nbsp;&deg;C of the printed coefficients.</td><td>Calibrate with three resistors (<a href="#config-calibrate">example 5</a>); about 1&nbsp;&deg;C remains.</td></tr>
    <tr><td>Reading jumps by a few tenths</td><td>Interference on the probe leads or a shared ground.</td><td>Twist each pair; route the probe lead away from heater and motor wires.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include the probe&rsquo;s type and number of wires, your temperature control lines, and what `M305` replies.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and manufacturer part number, with the screw terminal</td></tr>
    <tr><td><a href="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-bom-header-2.54mm.csv">Parts list, 2.54&nbsp;mm row (CSV)</a></td><td>The same, with a pin header in J3H instead of the terminal</td></tr>
    <tr><td><a href="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-gerbers.zip">Manufacturing files (ZIP)</a></td><td>Gerber and drill files</td></tr>
    <tr><td><a href="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
    <tr><td><a href="/images/extensions/simple-pt100-amplifier-board/v23/simple-pt100-amplifier-board-isometric.png">Perspective view (PNG)</a></td><td>A render of the assembled board</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Positions are hole centres in millimetres from the corner marked 0, 0, seen from the component side. The four holes take M3 screws; the small locating holes of the two ten-pin sockets are not shown. The board has no cable-tie holes: the four-way terminal fills the space between the two lower holes, so fix the probe lead to the machine near the board instead. The probe wires leave past the bottom edge: leave about 15&nbsp;mm of room there for the wires and a screwdriver.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-pt-mount-mount-t">
  <title id="xb-pt-mount-mount-t">Mounting drawing of the simple PT100 amplifier board, component side: outline 40 by 30 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="253.3" y="78.0" width="453.3" height="340.0" rx="11.3" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M253.3 56H706.7"/><path d="M253.3 50V62"/><path d="M706.7 50V62"/><path d="M732.7 78.0V418.0"/><path d="M726.7 78.0h12"/><path d="M726.7 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">40</text>
  <text x="744.7" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">30</text>
  <circle cx="253.3" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="241.3" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M195.3 104.0h30" fill="none"/><path d="M229.3 104.0l-8 -4v8z"/><path d="M195.3 104.0v30" fill="none"/><path d="M195.3 138.0l-4 -8h8z"/></g>
  <text x="233.3" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="191.3" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="310.0" cy="191.3" r="18.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M287.9 191.3h44.3M310.0 169.2v44.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="291.9" y="229.5" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 10.00</text>
  <circle cx="650.0" cy="191.3" r="18.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M627.9 191.3h44.3M650.0 169.2v44.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="668.1" y="229.5" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  35.00, 10.00</text>
  <circle cx="310.0" cy="304.7" r="18.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M287.9 304.7h44.3M310.0 282.5v44.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="291.9" y="276.5" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 20.00</text>
  <circle cx="650.0" cy="304.7" r="18.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M627.9 304.7h44.3M650.0 282.5v44.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="668.1" y="276.5" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  35.00, 20.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 40 × 30&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>35.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>20.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>35.00</td><td>20.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Values at 3.3&nbsp;V and 5&nbsp;V from the controller unless stated. The last column says where each value comes from: a data sheet, a calculation or the simulation below. Nothing here is measured.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage</td><td>A IN pin 1 (3.3&nbsp;V)</td><td>1.8&nbsp;V</td><td>3.3&nbsp;V</td><td>5.5&nbsp;V</td><td>OPA2333 operating range (data sheet); the output scale assumes the converter reference equals this supply</td></tr>
    <tr><td>Supply current</td><td>A IN pin 1 (3.3&nbsp;V)</td><td>—</td><td>about 2.6&nbsp;mA</td><td>—</td><td>Probe current 0.985&nbsp;mA, reference divider 0.33&nbsp;mA, amplifier 0.034&nbsp;mA (17&nbsp;&micro;A per half, data sheet), 3V3 light 1.26&nbsp;mA (simulated)</td></tr>
    <tr><td>Supply current</td><td>A IN pin 2 (5&nbsp;V)</td><td>—</td><td>1.03&nbsp;mA</td><td>—</td><td>5V light only (simulated); the board works without 5&nbsp;V</td></tr>
    <tr><td>Probe current</td><td>F+ to F&minus;</td><td>—</td><td>0.985&nbsp;mA</td><td>—</td><td>Calculated; 0.984&nbsp;mA at 0&nbsp;&deg;C and 0.981&nbsp;mA at 450&nbsp;&deg;C simulated. Self-heating of the probe: 0.1 to 0.26&nbsp;mW</td></tr>
    <tr><td>Output</td><td>A IN pin 3</td><td>0.343&nbsp;V</td><td>0.804&nbsp;V at 200&nbsp;&deg;C</td><td>1.340&nbsp;V</td><td>0&nbsp;&deg;C to 450&nbsp;&deg;C (simulated); about 2.3&nbsp;mV per &deg;C</td></tr>
    <tr><td>Error of the printed coefficients</td><td>Reading, exact parts</td><td>&minus;1.03&nbsp;&deg;C</td><td>—</td><td>+1.03&nbsp;&deg;C</td><td>Largest difference over 0 to 450&nbsp;&deg;C, V2 (calculated); 1.10&nbsp;&deg;C on V1. Add the probe&rsquo;s class tolerance</td></tr>
    <tr><td>Error from part tolerances</td><td>Reading, uncalibrated</td><td>—</td><td>1.34&nbsp;&deg;C</td><td>2.47&nbsp;&deg;C</td><td>Median and 95th percentile of 2000 random boards with 0.1&nbsp;% resistors and amplifier offsets up to the data-sheet maximum, including the error of the printed coefficients (calculated); largest 3.84&nbsp;&deg;C. Calibration removes this spread, not the about 1&nbsp;&deg;C of the curve fit</td></tr>
    <tr><td>Error after calibration</td><td>Reading, <code>rt_curve</code> from the 100, 174 and 249&nbsp;&Omega; resistors</td><td>—</td><td>—</td><td>1.00&nbsp;&deg;C</td><td>Largest difference of the three-point fit itself over 0 to 450&nbsp;&deg;C, V2 (calculated); 1.15&nbsp;&deg;C on V1. Add the probe&rsquo;s class tolerance</td></tr>
    <tr><td>Resolution</td><td>Reading</td><td>—</td><td>0.02&nbsp;&deg;C</td><td>0.34&nbsp;&deg;C</td><td>V2 16-bit converter, 47 steps per &deg;C; V1 12-bit, 3 steps per &deg;C (calculated at 0&nbsp;&deg;C)</td></tr>
    <tr><td>Lead resistance, four-wire</td><td>Each of the four wires</td><td>—</td><td>—</td><td>10&nbsp;&Omega;</td><td>Output 0.577&nbsp;V at 100&nbsp;&deg;C with 10&nbsp;&Omega; in every wire, 0.36&nbsp;&deg;C low (simulated)</td></tr>
    <tr><td>Lead resistance, two-wire</td><td>JP10 and JP11 closed</td><td>—</td><td>+2.8&nbsp;&deg;C per &Omega;</td><td>—</td><td>Total resistance of both leads (calculated)</td></tr>
    <tr><td>Response</td><td>Amplifier and output filter</td><td>—</td><td>54.6&nbsp;Hz</td><td>—</td><td>&minus;3&nbsp;dB corner (simulated)</td></tr>
    <tr><td>Probe range</td><td>F+, S+, S&minus;</td><td>100&nbsp;&Omega;</td><td>—</td><td>264&nbsp;&Omega;</td><td>0 to 450&nbsp;&deg;C (IEC 60751); below 0&nbsp;&deg;C the printed coefficients are not valid</td></tr>
    <tr><td>Probe inputs to ground</td><td>F+, S+, S&minus;</td><td>0&nbsp;V</td><td>—</td><td>3.3&nbsp;V</td><td>Protected against electrostatic discharge by the TPD4E1U06 (&plusmn;15&nbsp;kV contact, data sheet); not against mains or heater voltage</td></tr>
    <tr><td>Operating temperature</td><td>Board</td><td><b>Open</b></td><td>—</td><td><b>Open</b></td><td>Not established; the OPA2333 is rated &minus;40 to +125&nbsp;&deg;C (data sheet)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

The front end was simulated in ngspice with the real resistor values, a PT100 at fixed temperatures, 0.5&nbsp;&Omega; in each lead unless stated, and with each fault below. These are simulations, not measurements.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Check</th><th>Result</th><th>Accepted range</th></tr></thead>
  <tbody>
    <tr><td>Output, PT100 at 0&nbsp;&deg;C (100.00&nbsp;&Omega;)</td><td>0.343&nbsp;V</td><td>0.33 to 0.36&nbsp;V</td></tr>
    <tr><td>Output, PT100 at 200&nbsp;&deg;C (175.86&nbsp;&Omega;)</td><td>0.804&nbsp;V</td><td>0.79 to 0.82&nbsp;V</td></tr>
    <tr><td>Output, PT100 at 450&nbsp;&deg;C (264.18&nbsp;&Omega;)</td><td>1.340&nbsp;V</td><td>1.32 to 1.36&nbsp;V</td></tr>
    <tr><td>Probe current at 0 and 450&nbsp;&deg;C</td><td>0.984 and 0.981&nbsp;mA</td><td>0.97 to 1.00&nbsp;mA</td></tr>
    <tr><td>Output at 100&nbsp;&deg;C with 10&nbsp;&Omega; in every lead</td><td>0.577&nbsp;V</td><td>0.565 to 0.590&nbsp;V</td></tr>
    <tr><td>Output, probe element open</td><td>3.297&nbsp;V</td><td>above 3.0&nbsp;V</td></tr>
    <tr><td>Output, probe element shorted</td><td>0.003&nbsp;V</td><td>below 0.05&nbsp;V</td></tr>
    <tr><td>Output, F+ wire open</td><td>0.003&nbsp;V</td><td>below 0.05&nbsp;V</td></tr>
    <tr><td>Output, S+ wire open</td><td>0.003&nbsp;V</td><td>below 0.05&nbsp;V</td></tr>
    <tr><td>Output, S&minus; wire open</td><td>0.003&nbsp;V</td><td>below 0.05&nbsp;V</td></tr>
    <tr><td>Output, F&minus; wire open</td><td>0.003&nbsp;V</td><td>below 0.05&nbsp;V</td></tr>
    <tr><td>Output, probe unplugged</td><td>0.003&nbsp;V</td><td>below 0.05&nbsp;V</td></tr>
    <tr><td>3V3 light current (green, 1&nbsp;k&Omega;)</td><td>1.26&nbsp;mA</td><td>0.5 to 2.0&nbsp;mA</td></tr>
    <tr><td>5V light current (red, 3.3&nbsp;k&Omega;)</td><td>1.03&nbsp;mA</td><td>0.4 to 1.5&nbsp;mA</td></tr>
    <tr><td>Amplifier and output filter, &minus;3&nbsp;dB corner</td><td>54.6&nbsp;Hz</td><td>20 to 200&nbsp;Hz</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The firmware side (the coefficients, the error figures and the fault readings) was calculated separately with the same arithmetic as the V1 and V2 thermistor module.

## Appendix: datasheets {#datasheets}

The first page of each important part&rsquo;s datasheet. Click a page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/simple-pt100-amplifier-board/datasheets/opa2333.pdf"><img src="/images/extensions/simple-pt100-amplifier-board/datasheets/opa2333-page1.png" alt="First page of the OPA2333 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/simple-pt100-amplifier-board/datasheets/opa2333.pdf">OPAx333 1.8-V, microPower, CMOS Operational Amplifiers, Zero-Drift Series</a> — Texas Instruments, SBOS351E (December 2015), 49 pages. The amplifier U1 (OPA2333AIDR).</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/simple-pt100-amplifier-board/datasheets/bss84.pdf"><img src="/images/extensions/simple-pt100-amplifier-board/datasheets/bss84-page1.png" alt="First page of the BSS84 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/simple-pt100-amplifier-board/datasheets/bss84.pdf">BSS84 P-Channel Enhancement Mode MOSFET</a> — Diodes Incorporated, DS30149 revision 27, 6 pages. The current-source transistor Q1 (BSS84-7-F).</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/simple-pt100-amplifier-board/datasheets/tpd4e1u06.pdf"><img src="/images/extensions/simple-pt100-amplifier-board/datasheets/tpd4e1u06-page1.png" alt="First page of the TPD4E1U06 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/simple-pt100-amplifier-board/datasheets/tpd4e1u06.pdf">TPD4E1U06 Quad-Channel, High-Speed ESD Protection Device</a> — Texas Instruments, SLVSBQ9D (April 2017), 23 pages. The probe-input protection D2.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/simple-pt100-amplifier-board/datasheets/1n4148ws.pdf"><img src="/images/extensions/simple-pt100-amplifier-board/datasheets/1n4148ws-page1.png" alt="First page of the 1N4148WS datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/simple-pt100-amplifier-board/datasheets/1n4148ws.pdf">1N4148WS / BAV16WS Surface-Mount Fast Switching Diode</a> — Diodes Incorporated, DS30097 revision 30, 5 pages. The current-source diode D1 (1N4148WS-7-F).</figcaption>
</figure>
{:/nomarkdown}

Other parts: the precision resistors are Yageo RT series 0.1&nbsp;% ([datasheet](https://www.yageo.com/upload/media/product/products/datasheet/rchip/PYu-RT_1-to-0.01_RoHS_L_15.pdf)), the terminal a Phoenix Contact MKDS 1,5/4 ([1715747](https://www.phoenixcontact.com/en-pc/products/pcb-terminal-block-mkds-15-4-1715747)), the sockets Samtec SHF-105-01-L-D-TH-LC. Every part with its order number is in the [parts list](#downloads).

See all boards on the [extension boards](/extension-boards) page.
