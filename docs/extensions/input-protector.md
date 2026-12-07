---
layout: default
title: "Input protector"
description: "An isolated input for Smoothieboard: a 9 to 36 V industrial input and an isolated socket for other sensor boards, with one open-collector signal to the controller. Wiring with real boards, seven configuration examples, lights, pinout, limits and files."
permalink: /extensions/input-protector
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Isolated input</p>
    <span id="input-protector"></span>
    <p class="xb-lead">Keeps a sensor and its wiring electrically apart from the controller. The bottom half of the board, the field side, has its own ground and its own isolated 5&nbsp;V and 3.3&nbsp;V supply; two isolator chips carry the sensor&rsquo;s state across a copper-free band to the controller side, where a transistor gives Smoothieware an ordinary endstop signal. A 9 to 36&nbsp;V industrial input takes PLC-style sensors and switches; an isolated ten-way socket and a 3-way S&nbsp;G&nbsp;5V terminal take the family&rsquo;s other sensor boards, which then run on the isolated supply. It plugs into a Smoothieboard V2 with one ribbon cable and passes the unused header pins on to the next board; a 3-pin header connects it to a Smoothieboard V1.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/input-protector/v18/input-protector-diagram.png" alt="Top view of the input protector: the Y IN and CHAIN ribbon sockets and a 3-pin S G 5V header along the top edge; the printed words HOST and FIELD at the left of a band crossing the middle, with an 8-pin isolator chip on the left and a large 20-pin isolator chip in the middle of the band; red 5V and blue IN lights at the top right and a yellow ISO 5V light lower down on the right edge; on the bottom edge a green two-way terminal IN 0V, a green three-way terminal S G 5V, each with a 2.54 mm row behind it, and a ten-way socket ISO SENSOR; a mounting hole in each corner.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>9 to 36&nbsp;V</b><span>industrial input: PLC-style sensors, switches and buttons</span></div>
  <div class="xb-stat"><b>3.3 · 5&nbsp;V</b><span>logic input with an isolated supply, for other sensor boards</span></div>
  <div class="xb-stat"><b>Low</b><span>while an input is active: add <code>!</code> for most uses</span></div>
  <div class="xb-stat"><b>3</b><span>lights: 5V, IN, ISO 5V</span></div>
  <div class="xb-stat"><b>3 + 1</b><span>ten-way sockets and a 3-pin host header</span></div>
  <div class="xb-stat"><b>68 × 58</b><span>millimetres, four M3 holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>The isolation keeps noise and wiring faults out; it is not a safety barrier.</b> The two sides are at least 3.0&nbsp;mm apart on the board (measured in the design files) and the isolator chips are rated 2500 and 5000&nbsp;V&nbsp;rms, but the board has not been tested or certified for insulation. Never connect mains to it, and do not use it as a safety interlock or a hardwired emergency stop. If the field supply&rsquo;s minus is also the controller&rsquo;s ground, the two sides are joined there and the board no longer isolates anything.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>An unplugged controller cable reads as &ldquo;input idle&rdquo;.</b> The signal is low while an input is active and released otherwise, so a missing ribbon cable or a controller side without 5&nbsp;V looks the same as an idle sensor. Where a wiring fault must stop the machine, wire the input so that it is active in normal use and goes idle when it should stop: then a fault reads the same as &ldquo;stop&rdquo;. For an endstop or probe read such an input without <code>!</code>, as with the touch plate in <a href="#config-probe">example 4</a>; the kill button module counts a low reading as pressed, so the normally closed button in <a href="#config-kill">example 5</a> keeps the <code>!</code>.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Industrial input</td><td>IN and 0V on a 5&nbsp;mm terminal. Active from 8.8&nbsp;V at most (8.4&nbsp;V typical), idle below 6.7&nbsp;V at least; 3.3&nbsp;mA at 24&nbsp;V, 4.1&nbsp;mA at 36&nbsp;V (calculated from the <a href="/images/extensions/input-protector/datasheets/iso1211.pdf">ISO1211</a> data sheet). For PNP sensors, switches and PLC outputs from a 12 or 24&nbsp;V supply. An SMBJ36CA surge diode clamps at 58.1&nbsp;V, under the receiver&rsquo;s 60&nbsp;V rating</td></tr>
    <tr><td>Logic input</td><td>S on the 3-way terminal and pin 3 of the ISO SENSOR socket (the same input). 3.3 or 5&nbsp;V logic, push-pull or open drain; active above 2.0&nbsp;V, idle below 0.8&nbsp;V (<a href="/images/extensions/input-protector/datasheets/sn74ahct1g125.pdf">SN74AHCT1G125</a> buffer). A 22&nbsp;k&Omega; resistor and clamp diodes let it survive 60&nbsp;V or &minus;36&nbsp;V wired to S by mistake (simulated)</td></tr>
    <tr><td>Isolated supply</td><td>5&nbsp;V from the <a href="/images/extensions/input-protector/datasheets/isow7741.pdf">ISOW7741</a> isolated converter and 3.3&nbsp;V from an <a href="/images/extensions/input-protector/datasheets/ap2112.pdf">AP2112K</a> regulator, on the 3-way terminal (5V) and the ISO SENSOR socket (pins 1 and 2). 50&nbsp;mA in total for sensors (calculated)</td></tr>
    <tr><td>Output</td><td>One signal, S on the controller side. <b>Low while either input is active</b>, released while both are idle. Open collector: the high level comes from the controller&rsquo;s pull-up. 100&nbsp;&Omega; in series, 10&nbsp;nF to ground and a PESD5V0S1BA static protection diode on the line</td></tr>
    <tr><td>Signal levels</td><td>0.04&nbsp;V active and 3.3&nbsp;V idle on a Smoothieboard V2 input with its pull-up on; 0.56&nbsp;V active against a strong 1&nbsp;k&Omega; pull-up to 5&nbsp;V, the worst case for a Smoothieboard V1 input. Active within 0.11&nbsp;ms, idle within 0.54&nbsp;ms (simulated)</td></tr>
    <tr><td>Isolation</td><td>Functional only. Copper-free band 3.2&nbsp;mm wide; smallest distance between the two sides 3.0&nbsp;mm, at the ISO1211 pins (measured in the design files). ISO1211 rated 2500&nbsp;V&nbsp;rms, ISOW7741 5000&nbsp;V&nbsp;rms (data sheets); the board itself is not tested</td></tr>
    <tr><td>Logic input pull</td><td>Solder link SJ1 on the back. As delivered (<b>PULL DOWN</b>) an empty input reads idle; on <b>PULL UP</b> it reads active, for open-drain sensors, switches and touch plates</td></tr>
    <tr><td>Lights</td><td>Controller side: red 5V, blue IN (an input is active). Field side: yellow ISO 5V. Each has a cut link on the back</td></tr>
    <tr><td>Controller connectors</td><td>Y IN and CHAIN, side by side on the top edge, 2×5 at 1.27&nbsp;mm (Gadgeteer type Y). The signal is on pin 3 of Y IN; pins 4 to 9 move down one place to pins 3 to 8 of CHAIN. A 3-pin 2.54&nbsp;mm header S&nbsp;G&nbsp;5V for Smoothieboard V1 and other controllers</td></tr>
    <tr><td>Field connectors</td><td>IN&nbsp;0V: 5.00&nbsp;mm two-way screw terminal. S&nbsp;G&nbsp;5V: 5.00&nbsp;mm three-way screw terminal. Both on the bottom edge, wires entering from outside the board, each with a 2.54&nbsp;mm row behind it in the same order. ISO SENSOR: 2×5, 1.27&nbsp;mm socket on the bottom edge</td></tr>
    <tr><td>Controller-side current</td><td>Up to 181&nbsp;mA from 5&nbsp;V with 50&nbsp;mA drawn from the isolated supply (calculated, data sheet maximum)</td></tr>
    <tr><td>Solder links (back)</td><td>SJ1 pull; JP4 to JP9 chain links; JP10 to JP12 light links. All closed as delivered, SJ1 on PULL DOWN</td></tr>
    <tr><td>Size</td><td>68 × 58&nbsp;mm, two copper layers, four M3 holes on a 60 × 50&nbsp;mm rectangle. No cable-tie holes: anchor the cables to the machine</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> with Smoothieware V2 (ribbon cable, any header); Smoothieboard V1 (S&nbsp;G&nbsp;5V header to an endstop connector set to 5&nbsp;V); the <a href="/extensions/hall-endstop-breakout">Hall-effect endstop breakout</a> and the <a href="/extensions/mechanical-endstop-breakout">mechanical endstop breakout</a> on the isolated side; through the <a href="/endstops">endstops</a>, <a href="/zprobe">probe</a> and <a href="/killbutton">kill button</a> modules</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the ribbon sockets at the top. The controller side (HOST) is the top part of the board, the field side (FIELD) the bottom part; only the two isolator chips cross the band between them. The solder links and most test pads are on the back; they are shown under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/input-protector/v18/input-protector-diagram.png" alt="Top view of the input protector with sixteen numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:25.0%;top:7.0%">1<span class="xb-pop"><b>Controller socket Y IN (J1)</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. It brings the controller&rsquo;s 5 V in and takes the signal to the controller on pin 3. <i>Printed Y IN under it. Pin 1 is the inner left contact, by the small triangle.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:46.4%;top:7.0%">2<span class="xb-pop"><b>Chain socket CHAIN (J2)</b> — for the next board. It passes 3.3 V, 5 V, ground and the six controller pins this board does not use, each moved down one place. <i>Printed CHAIN under it.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:65.0%;top:6.5%">3<span class="xb-pop"><b>Host header S G 5V (J5)</b> — three 2.54 mm pins for a Smoothieboard V1 endstop connector or another controller: S is the same signal as Y IN pin 3, G the controller ground, 5V the controller-side supply. <i>S G 5V printed under it, S on the left.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:42.3%;top:26.0%">4<span class="xb-pop"><b>Output stage</b> — the transistor that pulls the signal low while an input is active, the diode pair that joins the two isolated channels, and to its upper right the 100 Ω series resistor, 10 nF capacitor and static protection diode on the signal.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-5" style="left:96.0%;top:21.6%">5<span class="xb-pop"><b>Controller-side lights</b> — red 5V, lit while the controller side has its supply, and blue IN, lit while either input is active (the signal is low). <i>5V and IN printed to their left.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-6" style="left:8.0%;top:38.3%">6<span class="xb-pop"><b>Isolation band</b> — a strip with no copper on either side that crosses the whole board, 3.2 mm wide. Everything above it belongs to the controller side, everything below to the field side. <i>HOST printed above it, FIELD below.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-7" style="left:21.4%;top:38.3%">7<span class="xb-pop"><b>Industrial input receiver (U1)</b> — an ISO1211 isolated input chip. It sets the switching threshold and limits the input current; its field side is powered by the input signal itself.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:55.7%;top:38.3%">8<span class="xb-pop"><b>Isolated converter and logic channel (U3)</b> — an ISOW7741: an isolated 5 V power supply for the field side and four isolated signal channels, one of which carries the logic input across.</span></a>
      <a class="xb-mk xb-pl" href="#tour-9" style="left:12.3%;top:60.0%">9<span class="xb-pop"><b>Industrial input protection</b> — the SMBJ36CA surge diode with, to its right, the 27.4 kΩ load resistor, the 22 nF filter capacitor and the 100 Ω series resistor in front of the receiver. <i>9-36V printed below them.</i></span></a>
      <a class="xb-mk" href="#tour-10" style="left:57.1%;top:56.7%">10<span class="xb-pop"><b>Logic input buffer (U4)</b> — a 74AHCT1G125 that turns a 3.3 or 5 V signal into a clean level for the isolator, with its 22 kΩ series resistor, clamp diodes and 1 nF filter around it.</span></a>
      <a class="xb-mk" href="#tour-11" style="left:72.0%;top:57.8%">11<span class="xb-pop"><b>Isolated 3.3 V regulator (U5)</b> — an AP2112K that makes the 3.3 V for pin 1 of the ISO SENSOR socket and the pull-up of SJ1 from the isolated 5 V.</span></a>
      <a class="xb-mk xb-pr" href="#tour-12" style="left:96.0%;top:51.7%">12<span class="xb-pop"><b>Field-side light ISO 5V</b> — yellow, lit while the isolated 5 V supply is running. <i>ISO 5V printed to its left.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-13" style="left:16.6%;top:88.6%">13<span class="xb-pop"><b>Industrial terminal IN 0V (J3)</b> — a 5.00 mm two-way screw terminal, wires entering from the bottom edge: IN on the left, 0V on the right. <i>IN, 0V and 9-36V printed above the row behind it.</i></span></a>
      <a class="xb-mk" href="#tour-14" style="left:34.3%;top:88.6%">14<span class="xb-pop"><b>Sensor terminal S G 5V (J4)</b> — a 5.00 mm three-way screw terminal on the field side: S is the logic input, G the field ground, 5V the isolated supply for a sensor. <i>S, G and 5V printed above the row behind it.</i></span></a>
      <a class="xb-mk" href="#tour-15" style="left:28.0%;top:76.0%">15<span class="xb-pop"><b>2.54 mm rows (J3H, J4H)</b> — holes behind each terminal for a pin header instead of the screw terminal, in the same order: IN, 0V and S, G, 5V. <i>Fit the terminal or the header, not both.</i></span></a>
      <a class="xb-mk" href="#tour-16" style="left:68.6%;top:93.0%">16<span class="xb-pop"><b>Isolated sensor socket ISO SENSOR (J6)</b> — a 2×5, 1.27 mm socket for the ribbon cable to another sensor board: isolated 3.3 V on pin 1, isolated 5 V on pin 2, the logic input on pin 3 and field ground on pin 10. <i>Printed ISO SENSOR above it. Pin 1 is at the inner right, by the small triangle.</i></span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller socket Y IN (J1)</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. It brings the controller&rsquo;s 5 V in and takes the signal to the controller on pin 3. <small>Printed Y IN under it. Pin 1 is the inner left contact, by the small triangle.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket CHAIN (J2)</b> — for the next board. It passes 3.3 V, 5 V, ground and the six controller pins this board does not use, each moved down one place. <small>Printed CHAIN under it.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Host header S G 5V (J5)</b> — three 2.54 mm pins for a Smoothieboard V1 endstop connector or another controller: S is the same signal as Y IN pin 3, G the controller ground, 5V the controller-side supply. <small>S G 5V printed under it, S on the left.</small></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Output stage</b> — the transistor that pulls the signal low while an input is active, the diode pair that joins the two isolated channels, and to its upper right the 100 Ω series resistor, 10 nF capacitor and static protection diode on the signal.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Controller-side lights</b> — red 5V, lit while the controller side has its supply, and blue IN, lit while either input is active (the signal is low). <small>5V and IN printed to their left.</small></div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Isolation band</b> — a strip with no copper on either side that crosses the whole board, 3.2 mm wide. Everything above it belongs to the controller side, everything below to the field side. <small>HOST printed above it, FIELD below.</small></div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Industrial input receiver (U1)</b> — an ISO1211 isolated input chip. It sets the switching threshold and limits the input current; its field side is powered by the input signal itself.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Isolated converter and logic channel (U3)</b> — an ISOW7741: an isolated 5 V power supply for the field side and four isolated signal channels, one of which carries the logic input across.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Industrial input protection</b> — the SMBJ36CA surge diode with, to its right, the 27.4 kΩ load resistor, the 22 nF filter capacitor and the 100 Ω series resistor in front of the receiver. <small>9-36V printed below them.</small></div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Logic input buffer (U4)</b> — a 74AHCT1G125 that turns a 3.3 or 5 V signal into a clean level for the isolator, with its 22 kΩ series resistor, clamp diodes and 1 nF filter around it.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Isolated 3.3 V regulator (U5)</b> — an AP2112K that makes the 3.3 V for pin 1 of the ISO SENSOR socket and the pull-up of SJ1 from the isolated 5 V.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Field-side light ISO 5V</b> — yellow, lit while the isolated 5 V supply is running. <small>ISO 5V printed to its left.</small></div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Industrial terminal IN 0V (J3)</b> — a 5.00 mm two-way screw terminal, wires entering from the bottom edge: IN on the left, 0V on the right. <small>IN, 0V and 9-36V printed above the row behind it.</small></div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Sensor terminal S G 5V (J4)</b> — a 5.00 mm three-way screw terminal on the field side: S is the logic input, G the field ground, 5V the isolated supply for a sensor. <small>S, G and 5V printed above the row behind it.</small></div></li>
    <li id="tour-15"><span class="xb-n">15</span><div><b>2.54 mm rows (J3H, J4H)</b> — holes behind each terminal for a pin header instead of the screw terminal, in the same order: IN, 0V and S, G, 5V. <small>Fit the terminal or the header, not both.</small></div></li>
    <li id="tour-16"><span class="xb-n">16</span><div><b>Isolated sensor socket ISO SENSOR (J6)</b> — a 2×5, 1.27 mm socket for the ribbon cable to another sensor board: isolated 3.3 V on pin 1, isolated 5 V on pin 2, the logic input on pin 3 and field ground on pin 10. <small>Printed ISO SENSOR above it. Pin 1 is at the inner right, by the small triangle.</small></div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### Y IN: controller socket

Connect Y IN to a free ten-way header of the Smoothieboard V2 Prime with a straight ten-way cable. This page uses header **G_F**. The board uses pins 2, 3 and 10; the last column gives each pin on G_F, checked against the V2 pin list.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>On this board</th><th>Prime G_F</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Not used here; passed to CHAIN pin 1</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Supply of the controller side and, through the isolated converter, of the field side; passed to CHAIN pin 2</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">SIGNAL</span></td><td>The output: low while an input is active. Needs the controller&rsquo;s pull-up</td><td><code>PB1</code></td></tr>
    <tr><td>4 to 9</td><td><span class="xb-pill xb-p-sig">P4 to P9</span></td><td>Not used here; passed to CHAIN pins 3 to 8</td><td><code>PJ4</code>, <code>PA4</code>, <code>PG0</code>, <code>PJ3</code>, <code>PG1</code>, <code>PJ2</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Controller ground (not joined to the field side&rsquo;s ground)</td><td>GND</td></tr>
  </tbody>
</table></div>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Prime header</th><th>G_A</th><th>G_B</th><th>G_C</th><th>G_D</th><th>G_E</th><th>G_F</th><th>G_G</th><th>G_H</th><th>G_I</th></tr></thead>
  <tbody>
    <tr><td>Pin 3</td><td><code>PJ6</code></td><td><code>PD9</code></td><td><code>PD14</code></td><td><code>PE7</code></td><td><code>PE8</code></td><td><code>PB1</code></td><td><code>PH2</code></td><td><code>PC3</code></td><td><code>PF10</code></td></tr>
    <tr><td>5 V tolerant</td><td>Yes</td><td>Yes</td><td>Yes</td><td>No</td><td>No</td><td>No</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Socket contact layout">
  <svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-inp-sock-t"><title id="xb-inp-sock-t">Socket J1 Y IN seen from above with the board edge at the top: even pins 2, 4, 6, 8 and 10 in the row along the edge from left to right, odd pins 1, 3, 5, 7 and 9 in the inner row; pin 1 at the inner left, under the small triangle. Pin 1 is 3.3 V, pin 2 is 5 V, pin 3 is the signal, pin 10 is ground.</title><path d="M240 40H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="28" text-anchor="middle" font-size="14" fill="#ffcc33">board edge (north)</text><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="14" fill="#ff5d5d">3.3 V</text><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><text x="340" y="82" text-anchor="middle" font-size="14" fill="#ff9f43">5 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">SIGNAL</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><text x="420" y="64" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="420" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 3</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="500" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 4</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><text x="500" y="64" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="500" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 5</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="580" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 6</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><text x="580" y="64" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="580" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 7</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="660" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 8</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><text x="660" y="82" text-anchor="middle" font-size="14" fill="#939393">GND</text><path d="M330 222 l10 -14 l10 14z" fill="#e4e4e4"/><text x="500" y="310" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 1 under the small triangle; J2 CHAIN has the same layout, with pins 3 to 8 coming from J1 pins 4 to 9</text></svg>
  </div>
  <figcaption>Y IN seen from the component side. CHAIN beside it has the same layout.</figcaption>
</figure>
{:/nomarkdown}

The board only ever pulls pin 3 low and never drives it high, so pin 3 stays at the controller&rsquo;s own pull-up voltage. That makes every header safe, including G_D, G_E and G_F whose pin 3 is not 5&nbsp;V tolerant, as long as nothing else is wired to the S pin of the host header.

### S G 5V: host header

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Printed</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td>1 (left)</td><td><span class="xb-pill xb-p-sig">S</span></td><td>The same signal as Y IN pin 3: low while an input is active. Needs the controller&rsquo;s pull-up</td></tr>
    <tr><td>2 (middle)</td><td><span class="xb-pill xb-p-gnd">G</span></td><td>Controller ground, the same as Y IN pin 10</td></tr>
    <tr><td>3 (right)</td><td><span class="xb-pill xb-p-5v">5V</span></td><td>Supply of the controller side, the same as Y IN pin 2. Takes 5&nbsp;V from the controller; it is not an output for other equipment</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Use either the ribbon cable or this header, not both: they share all three lines.

### IN 0V, S G 5V and ISO SENSOR: field side

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Connector</th><th>Contact</th><th>Printed</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td rowspan="2">IN 0V (J3, and J3H behind it)</td><td>1 (left)</td><td><span class="xb-pill xb-p-12v">IN</span></td><td>Industrial input, 9 to 36&nbsp;V active. A PNP sensor&rsquo;s output, a switch to the supply&rsquo;s plus, or a PLC output</td></tr>
    <tr><td>2 (right)</td><td><span class="xb-pill xb-p-gnd">0V</span></td><td>Field ground: the minus of the supply that drives IN</td></tr>
    <tr><td rowspan="3">S G 5V (J4, and J4H behind it)</td><td>1 (left)</td><td><span class="xb-pill xb-p-sig">S</span></td><td>Logic input, 3.3 or 5&nbsp;V; the same input as ISO SENSOR pin 3</td></tr>
    <tr><td>2 (middle)</td><td><span class="xb-pill xb-p-gnd">G</span></td><td>Field ground, the same as 0V</td></tr>
    <tr><td>3 (right)</td><td><span class="xb-pill xb-p-5v">5V</span></td><td>Isolated 5&nbsp;V out for a sensor. Never connect an outside supply here</td></tr>
    <tr><td rowspan="4">ISO SENSOR (J6)</td><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Isolated 3.3&nbsp;V out</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Isolated 5&nbsp;V out</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">SIGNAL</span></td><td>Logic input, the same as S of the 3-way terminal. The sensor board&rsquo;s own pin 3 output lands here</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Field ground. Pins 4 to 9 are not connected</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

ISO SENSOR has the same pin numbering as Y IN, so a sensor board&rsquo;s Y IN socket connects to it with an ordinary straight ten-way cable, pin 1 to pin 1. The isolated 5&nbsp;V and 3.3&nbsp;V together supply up to 50&nbsp;mA for sensors. Every field contact shares one field ground, separate from the controller ground.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime with Smoothieware V2 and a free ten-way header (this page uses G_F), or a Smoothieboard V1 with a free endstop connector set to 5&nbsp;V.</span></div><div class="xb-card"><b>10-way ribbon cables</b><span>1.27&nbsp;mm pitch, 2×5 connectors at both ends, wired pin 1 to pin 1: one to the controller, one more for a sensor board on ISO SENSOR.</span></div><div class="xb-card"><b>Something to isolate</b><span>A 12 or 24&nbsp;V sensor, switch or button with its own supply, or a family sensor board such as the Hall-effect or mechanical endstop breakout.</span></div><div class="xb-card"><b>Wire and a screwdriver</b><span>Stranded wire up to 1.5&nbsp;mm&sup2; for the terminals; strip about 6&nbsp;mm.</span></div><div class="xb-card"><b>Mounting</b><span>Four M3 screws and spacers, so the underside touches no metal.</span></div></div>
{:/nomarkdown}

## Get started {#get-started}

Start on the bench with a 24&nbsp;V PNP inductive sensor and a piece of steel, for example a spanner. Check that the lights and `M119` follow it before you build anything into the machine.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Industrial sensor wiring">
  <svg viewBox="0 0 1200 1000" role="img" aria-labelledby="xb-inp-start-t"><title id="xb-inp-start-t">Get started: a ribbon cable joins header G_F of a Smoothieboard V2 Prime to the Y IN socket. A three-wire 24 volt PNP inductive sensor has its brown wire on the plus V of a 24 volt supply, its blue wire on the minus V and its black output wire on the IN contact of the IN 0V terminal. A grey wire joins the supply minus V to the 0V contact.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="110.0" width="400.0" height="400.0"/><image href="/images/extensions/input-protector/v18/input-protector-diagram.png" x="600.0" y="110.0" width="560.0" height="480.0"/><image href="/images/extensions/input-protector/v18/equipment/inductive-proximity-sensor-pnp-generic.png" x="600.0" y="680.0" width="93.6" height="288.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="780.0" y="740.0" width="345.0" height="186.0"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M692.4 534.9 L692.4 650.0 L621.6 650.0 L621.6 687.2" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M692.4 534.9 L692.4 650.0 L621.6 650.0 L621.6 687.2" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><path d="M672.0 687.2 L672.0 666.0 L978.0 666.0 L978.0 902.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M672.0 687.2 L672.0 666.0 L978.0 666.0 L978.0 902.6" fill="none" stroke="#b07a45" stroke-width="4" stroke-linejoin="round"/><path d="M646.8 687.2 L646.8 658.0 L892.5 658.0 L892.5 902.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M646.8 687.2 L646.8 658.0 L892.5 658.0 L892.5 902.6" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><path d="M732.4 534.9 L732.4 634.0 L892.5 634.0 L892.5 902.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M732.4 534.9 L732.4 634.0 L892.5 634.0 L892.5 902.6" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="692.4" cy="534.9" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="621.6" cy="687.2" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="672.0" cy="687.2" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="978.0" cy="902.6" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="646.8" cy="687.2" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="892.5" cy="902.6" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="732.4" cy="534.9" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="892.5" cy="902.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="538" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="552" y="56" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="952" y="728" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="600" y="960" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">PNP sensor: black to IN</text><text x="600" y="984" font-size="17" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">brown +V, blue -V of the supply; supply -V also to 0V</text></svg>
  </div>
  <figcaption>A 24&nbsp;V PNP sensor on the industrial input. Its output (black) goes to <b>IN</b>; the supply&rsquo;s minus goes to <b>0V</b>, so the board measures the output against the sensor&rsquo;s own 0&nbsp;V. The sensor takes its supply straight from the 24&nbsp;V supply, not from the board.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Switch everything off</h3>
    <p>Disconnect the controller and the 24&nbsp;V supply before wiring. Leave every solder link as delivered.</p>
  </li>
  <li class="xb-step">
    <h3>Wire the sensor and its supply</h3>
    <p>Sensor: brown to the supply&rsquo;s <b>+V</b>, blue to its <b>&minus;V</b>, black to <b>IN</b>. Then a wire from the supply&rsquo;s <b>&minus;V</b> to <b>0V</b> next to IN.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the controller</h3>
    <p>Plug the ribbon cable into header <b>G_F</b> of the Prime and into <b>Y IN</b>, the left socket, pin 1 to pin 1 (the triangle on each socket).</p>
  </li>
  <li class="xb-step">
    <h3>Power up</h3>
    <p class="xb-expect">Red 5V and yellow ISO 5V are on. Blue IN is dark while nothing is in front of the sensor.</p>
    <p>If 5V stays dark, the ribbon cable is not on pin 1 to pin 1 or the controller is off.</p>
  </li>
  <li class="xb-step">
    <h3>Bring steel close</h3>
    <p>Hold the spanner against the sensing face of the sensor.</p>
    <p class="xb-expect">The sensor&rsquo;s own light and the blue IN light come on, and go out when you take the steel away.</p>
  </li>
  <li class="xb-step">
    <h3>Configure and check</h3>
    <p>Add the <code>[endstops]</code> lines of <a href="#config-sensor">example 1</a>, restart, and send <code>M119</code> with and without the steel.</p>
    <p class="xb-expect"><code>M119</code> shows <code>X_min:0</code> without the steel and <code>X_min:1</code> with it.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

The signal is low while an input is active. Smoothieware reads a high pin as triggered, so most uses need `!` to invert the reading, and every use needs `^` to turn the controller&rsquo;s pull-up on, because the board only pulls the line low. The settings below were checked against the Smoothieware V2 source code and its sample configuration; the V1 example follows the V1 source.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Connector</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Home on a 24&nbsp;V industrial sensor</td><td>IN 0V</td><td><a href="/endstops">Endstops</a></td><td><a href="#config-sensor">1. 24&nbsp;V PNP sensor</a></td></tr>
    <tr><td>Isolate a Hall-effect endstop board</td><td>ISO SENSOR</td><td><a href="/endstops">Endstops</a></td><td><a href="#config-hall">2. Hall-effect breakout</a></td></tr>
    <tr><td>Isolate a mechanical endstop board</td><td>ISO SENSOR</td><td><a href="/endstops">Endstops</a></td><td><a href="#config-mech">3. Mechanical breakout</a></td></tr>
    <tr><td>Probe with a touch plate on a grounded machine</td><td>S G 5V</td><td><a href="/zprobe">Probe</a></td><td><a href="#config-probe">4. Touch plate</a></td></tr>
    <tr><td>Add a kill button on 24&nbsp;V wiring</td><td>IN 0V</td><td><a href="/killbutton">Kill button</a></td><td><a href="#config-kill">5. Kill button</a></td></tr>
    <tr><td>Three isolated inputs on one header</td><td>IN 0V</td><td><a href="/endstops">Endstops</a></td><td><a href="#config-chain">6. Three boards in a chain</a></td></tr>
    <tr><td>Use the board on a Smoothieboard V1</td><td>IN 0V, host header</td><td><a href="/endstops">Endstops</a> (V1)</td><td><a href="#config-v1">7. Smoothieboard V1</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

How the pin name ends decides how Smoothie reads it:

- **`^`** turns the controller&rsquo;s pull-up on. Always use it: without a pull-up the signal can never go high.
- **`!`** inverts the reading. For endstops and probes, use it when the input is active at the moment the endstop should count as triggered (examples 1, 2, 3, 6 and 7); leave it out when the input is active in normal use and goes idle when triggered (example 4). The kill button module is the other way round: it counts a low reading as pressed, so a normally closed button, active in normal use, takes `!` (example 5).

Each controller pin can be claimed by one entry only. Merge the lines into your configuration file, adding to a section that already exists.

### 1. 24 V PNP sensor (Endstops module) {#config-sensor}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> One board on G_F, wired as in <a href="#get-started">Get started</a>: a PNP inductive sensor on the end plate at X&nbsp;=&nbsp;0, a steel flag on the carriage that passes in front of it.</p>{:/nomarkdown}

```ini
[endstops]
minx.enable = true                  # enable this endstop
minx.pin = PB1^!                    # G_F pin 3; ^ = pull-up, ! because low = sensor sees metal
minx.axis = X                       # the axis this endstop belongs to
minx.homing_direction = home_to_min # move towards the sensor to home
minx.homing_position = 0            # X is set to this when homed
minx.max_travel = 500               # give up after this many mm
minx.fast_rate = 30                 # first approach, mm/s
minx.slow_rate = 5                  # second approach, mm/s
minx.retract = 5                    # back-off, mm: more than the sensor's switching hysteresis
minx.limit_enable = false           # true also stops any move that reaches the sensor
```

`G28 X` homes X. The sensor runs from its own supply; the board only reads its output against the supply&rsquo;s minus. Any 12 or 24&nbsp;V device that switches its output to its own plus works the same way: a PLC output, a limit switch between +V and IN, a light curtain&rsquo;s PNP output. For NPN sensors (output pulls to 0&nbsp;V) use the [inductive proximity sensor adapter](/extensions/inductive-proximity-sensor-adapter), which takes both kinds.

### 2. Hall-effect breakout, isolated (Endstops module) {#config-hall}

{::nomarkdown}
<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> A <a href="/extensions/hall-endstop-breakout">Hall-effect endstop breakout</a> on the Y axis, connected to ISO SENSOR with a second ribbon cable. The breakout&rsquo;s switch SW1 stays on HOST, so it takes its 5&nbsp;V from the socket, which here is the isolated 5&nbsp;V. Move SJ1 on the protector to <b>PULL UP</b>: the breakout&rsquo;s output only pulls low.</p>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Hall breakout through the protector">
  <svg viewBox="0 0 1200 1020" role="img" aria-labelledby="xb-inp-hall-t"><title id="xb-inp-hall-t">Hall breakout isolated: the Prime header G_F goes by ribbon to Y IN. A second ribbon joins the ISO SENSOR socket at the bottom right of the protector to the Y IN socket of a Hall-effect endstop breakout placed below. Solder link SJ1 on the back of the protector is moved to PULL UP.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="110.0" width="400.0" height="400.0"/><image href="/images/extensions/input-protector/v18/input-protector-diagram.png" x="600.0" y="110.0" width="560.0" height="480.0"/><image href="/images/extensions/input-protector/v18/equipment/hall-endstop-breakout.png" x="760.0" y="650.0" width="380.0" height="348.6"/><path d="M983.6 556.0 L983.6 625.0 L879.3 625.0 L879.3 689.6" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M983.6 556.0 L983.6 625.0 L879.3 625.0 L879.3 689.6" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><text x="210" y="538" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="552" y="56" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="740" y="700" font-size="20" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Hall endstop breakout</text><text x="740" y="724" font-size="17" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">its SW1 on HOST: powered from the socket</text><text x="740" y="760" font-size="17" text-anchor="end" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">protector SJ1: PULL UP</text></svg>
  </div>
  <figcaption>A <a href="/extensions/hall-endstop-breakout">Hall-effect endstop breakout</a> on the isolated ISO SENSOR socket, with an ordinary ten-way ribbon. The breakout takes the isolated 5&nbsp;V and 3.3&nbsp;V from the socket and returns its signal on pin 3; it shares no wire with the controller.</figcaption>
</figure>
{:/nomarkdown}

```ini
[endstops]
miny.enable = true                  # enable this endstop
miny.pin = PB1^!                    # G_F pin 3: low = magnet at the sensor
miny.axis = Y
miny.homing_direction = home_to_min
miny.homing_position = 0
```

The breakout&rsquo;s output is high while the magnet is in front of its sensor; the protector turns that into a low signal, read as triggered with `!`. The breakout draws about 5 to 6&nbsp;mA from the isolated supply. Its own lights work as usual, and the protector&rsquo;s blue IN light follows the magnet too.

The sensor breakouts give their output only on their ribbon socket, so they use ISO SENSOR. A plain three-wire 5&nbsp;V sensor (a Hall-effect module, an optical endstop) goes on the 3-way **S&nbsp;G&nbsp;5V** terminal instead: its signal wire to S, ground to G, supply to 5V, with the same configuration. Keep SJ1 on PULL DOWN if the sensor drives its output both ways, and use PULL UP if it only pulls low; [example 4](#config-probe) uses the same terminal for a touch plate.

### 3. Mechanical breakout, isolated (Endstops module) {#config-mech}

{::nomarkdown}
<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> A <a href="/extensions/mechanical-endstop-breakout">mechanical endstop breakout</a> on the Z axis, connected to ISO SENSOR. Move SJ1 on the protector to <b>PULL UP</b>, so that a ribbon cable pulled out between the two boards also reads as triggered.</p>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mechanical breakout through the protector">
  <svg viewBox="0 0 1200 1030" role="img" aria-labelledby="xb-inp-mech-t"><title id="xb-inp-mech-t">Mechanical endstop breakout isolated: the Prime header G_F goes by ribbon to Y IN. A second ribbon joins the ISO SENSOR socket of the protector to the Gadgeteer socket of a mechanical endstop breakout placed below. Solder link SJ1 on the back of the protector is moved to PULL UP.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="110.0" width="400.0" height="400.0"/><image href="/images/extensions/input-protector/v18/input-protector-diagram.png" x="600.0" y="110.0" width="560.0" height="480.0"/><image href="/images/extensions/input-protector/v18/equipment/mechanical-endstop-breakout.png" x="600.0" y="630.0" width="330.0" height="358.6"/><path d="M983.6 556.0 L983.6 1005.0 L856.4 1005.0 L856.4 905.8" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M983.6 556.0 L983.6 1005.0 L856.4 1005.0 L856.4 905.8" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><text x="210" y="538" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="552" y="56" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="580" y="700" font-size="20" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Mechanical endstop breakout</text><text x="580" y="724" font-size="17" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">switch on the breakout or on its cable</text><text x="580" y="760" font-size="17" text-anchor="end" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">protector SJ1: PULL UP</text></svg>
  </div>
  <figcaption>A <a href="/extensions/mechanical-endstop-breakout">mechanical endstop breakout</a> on the ISO SENSOR socket. Its switch and cable sit on the isolated side, so noise picked up along the axis wiring stays away from the controller.</figcaption>
</figure>
{:/nomarkdown}

```ini
[endstops]
minz.enable = true                  # enable this endstop
minz.pin = PB1^!                    # G_F pin 3: low = switch pressed or its cable broken
minz.axis = Z
minz.homing_direction = home_to_min
minz.homing_position = 0
```

The breakout drives its output high when the switch contact opens: when the switch is pressed, and also when the switch cable breaks. The protector makes both read as triggered. The breakout takes 3.3&nbsp;V and 5&nbsp;V from the isolated supply, a few milliamps.

### 4. Touch plate probe (Probe module) {#config-probe}

{::nomarkdown}
<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> A touch plate for a router: the plate on <b>S</b> and the clip on the tool on <b>G</b> of the S&nbsp;G&nbsp;5V terminal; 5V stays empty. Move SJ1 on the protector to <b>PULL UP</b>. The spindle body and the machine frame are usually grounded through the spindle drive; on the isolated side the probe circuit no longer shares that ground with the controller.</p>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Touch plate probe">
  <svg viewBox="0 0 1200 1080" role="img" aria-labelledby="xb-inp-probe-t"><title id="xb-inp-probe-t">Touch plate probe: the Prime header G_F goes by ribbon to Y IN. Two wires go from the S G 5V terminal of the protector to a touch plate: S to the plate, G to the tool clip. The 5V contact stays empty. Solder link SJ1 on the back is moved to PULL UP.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="110.0" width="400.0" height="400.0"/><image href="/images/extensions/input-protector/v18/input-protector-diagram.png" x="600.0" y="110.0" width="560.0" height="480.0"/><image href="/images/extensions/input-protector/v18/equipment/passive-touch-plate.png" x="380.0" y="660.0" width="270.0" height="352.0"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M791.6 534.9 L791.6 615.0 L355.0 615.0 L355.0 1045.0 L458.0 1045.0 L458.0 1012.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M791.6 534.9 L791.6 615.0 L355.0 615.0 L355.0 1045.0 L458.0 1045.0 L458.0 1012.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M831.6 534.9 L831.6 1030.0 L570.0 1030.0 L570.0 1012.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M831.6 534.9 L831.6 1030.0 L570.0 1030.0 L570.0 1012.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="791.6" cy="534.9" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="458.0" cy="1012.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="831.6" cy="534.9" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="570.0" cy="1012.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="538" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="552" y="56" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="860" y="700" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Touch plate: S to the plate</text><text x="860" y="724" font-size="17" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G to the clip on the tool</text><text x="860" y="760" font-size="17" text-anchor="start" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">protector SJ1: PULL UP</text></svg>
  </div>
  <figcaption>A touch plate as a probe on the isolated S G 5V terminal: the plate on <b>S</b>, the clip on the tool on <b>G</b>. The spindle and the machine frame stay separate from the controller ground.</figcaption>
</figure>
{:/nomarkdown}

```ini
[zprobe]
enable = true                       # enable the probe module
probe_pin = PB1^                    # G_F pin 3: no !, the signal goes high when the tool touches the plate
slow_feedrate = 5                   # probing speed, mm/s
fast_feedrate = 100                 # moves between probes, mm/s
probe_height = 5                    # start this far above the trigger point, mm
max_travel = 50                     # give up after this many mm
```

While the plate is free, the pull-up holds S high, the input is active and the signal is low. When the tool touches the plate, S is pulled to G, the input goes idle and the signal goes high: triggered, without `!`. A ribbon cable pulled out on the controller side also reads as triggered, so the probe stops at once instead of driving into the plate. `G30` probes once and reports the height; subtract the plate&rsquo;s thickness. Clean the tool tip: a chip on it insulates.

### 5. Kill button (Kill button module) {#config-kill}

{::nomarkdown}
<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> A normally closed (NC) button on 24&nbsp;V machine wiring: the supply&rsquo;s plus through the button to <b>IN</b>, its minus to <b>0V</b>.</p>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Kill button">
  <svg viewBox="0 0 1200 960" role="img" aria-labelledby="xb-inp-kill-t"><title id="xb-inp-kill-t">Kill button: the Prime header G_F goes by ribbon to Y IN. A normally closed push button is wired in series from the plus V of a 24 volt supply to the IN contact: supply plus V to button terminal 1, button terminal 2 to IN. The supply minus V goes to the 0V contact.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="110.0" width="400.0" height="400.0"/><image href="/images/extensions/input-protector/v18/input-protector-diagram.png" x="600.0" y="110.0" width="560.0" height="480.0"/><image href="/images/extensions/input-protector/v18/equipment/kill-button-generic.png" x="380.0" y="640.0" width="176.0" height="200.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="850.0" y="700.0" width="345.0" height="186.0"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M692.4 534.9 L692.4 870.0 L496.0 870.0 L496.0 830.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M692.4 534.9 L692.4 870.0 L496.0 870.0 L496.0 830.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M732.4 534.9 L732.4 905.0 L962.5 905.0 L962.5 862.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M732.4 534.9 L732.4 905.0 L962.5 905.0 L962.5 862.6" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M1048.0 862.6 L1048.0 925.0 L440.0 925.0 L440.0 830.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1048.0 862.6 L1048.0 925.0 L440.0 925.0 L440.0 830.0" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="692.4" cy="534.9" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="496.0" cy="830.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="732.4" cy="534.9" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="962.5" cy="862.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1048.0" cy="862.6" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="440.0" cy="830.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="538" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="552" y="56" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="1022" y="688" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="370" y="700" font-size="20" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Kill button, NC contact</text><text x="370" y="724" font-size="17" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">opens when pressed</text></svg>
  </div>
  <figcaption>A normally closed kill button on the industrial input. The 24&nbsp;V supply&rsquo;s plus goes through the button to <b>IN</b>, its minus to <b>0V</b>. Pressing the button, a broken wire or a missing supply all read as pressed.</figcaption>
</figure>
{:/nomarkdown}

```ini
[kill button]
enable = true                       # enable the kill button
pin = PB1^!                         # G_F pin 3: the module counts a low reading as pressed
toggle_enable = false               # true for a latching (twist to release) button
unkill_enable = true                # hold the button 2 s to clear the halt
```

In normal use the button is closed, the input is active and the signal low; with `!` the module reads 1, not pressed. Pressing the button opens it: the input goes idle, the signal high, and the module reads 0, which it treats as pressed (Smoothieware V2 `KillButton.cpp`). A broken wire, a missing 24&nbsp;V supply and a ribbon cable pulled out on the controller side all read as pressed too. This is a software kill: the controller halts the motion. It is not a hardwired emergency stop, which must cut the motor power independently of any controller.

### 6. Three boards in a chain (Endstops module) {#config-chain}

{::nomarkdown}
<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> Three protectors on header G_F: the first on G_F, the second on the first board&rsquo;s CHAIN socket, the third on the second&rsquo;s, as in <a href="#chaining">chaining</a>. Each has a 24&nbsp;V PNP sensor on IN, all powered from the same supply.</p>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Three protectors in a chain">
  <svg viewBox="0 0 1200 690" role="img" aria-labelledby="xb-inp-chain-t"><title id="xb-inp-chain-t">Three protectors in a chain: a ribbon cable from header G_F of the Prime goes to Y IN of the first protector; a ribbon from its CHAIN socket goes to Y IN of the second, and one from the second CHAIN socket to Y IN of the third. Each protector has a PNP sensor with its black wire on IN and its blue wire on 0V.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="330.0" width="300.0" height="300.0"/><image href="/images/extensions/input-protector/v18/input-protector-diagram.png" x="330.0" y="150.0" width="280.0" height="240.0"/><image href="/images/extensions/input-protector/v18/input-protector-diagram.png" x="620.0" y="150.0" width="280.0" height="240.0"/><image href="/images/extensions/input-protector/v18/input-protector-diagram.png" x="910.0" y="150.0" width="280.0" height="240.0"/><image href="/images/extensions/input-protector/v18/equipment/inductive-proximity-sensor-pnp-generic.png" x="360.0" y="450.0" width="57.2" height="176.0"/><image href="/images/extensions/input-protector/v18/equipment/inductive-proximity-sensor-pnp-generic.png" x="650.0" y="450.0" width="57.2" height="176.0"/><image href="/images/extensions/input-protector/v18/equipment/inductive-proximity-sensor-pnp-generic.png" x="940.0" y="450.0" width="57.2" height="176.0"/><path d="M749.8 166.6 L749.8 115.0 L979.8 115.0 L979.8 166.6" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M749.8 166.6 L749.8 115.0 L979.8 115.0 L979.8 166.6" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M459.8 166.6 L459.8 115.0 L689.8 115.0 L689.8 166.6" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M459.8 166.6 L459.8 115.0 L689.8 115.0 L689.8 166.6" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M153.3 493.8 L153.3 90.0 L399.8 90.0 L399.8 166.6" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M153.3 493.8 L153.3 90.0 L399.8 90.0 L399.8 166.6" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M376.2 362.4 L376.2 425.0 L373.2 425.0 L373.2 454.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M376.2 362.4 L376.2 425.0 L373.2 425.0 L373.2 454.4" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><path d="M396.2 362.4 L396.2 435.0 L388.6 435.0 L388.6 454.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M396.2 362.4 L396.2 435.0 L388.6 435.0 L388.6 454.4" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><path d="M666.2 362.4 L666.2 425.0 L663.2 425.0 L663.2 454.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M666.2 362.4 L666.2 425.0 L663.2 425.0 L663.2 454.4" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><path d="M686.2 362.4 L686.2 435.0 L678.6 435.0 L678.6 454.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M686.2 362.4 L686.2 435.0 L678.6 435.0 L678.6 454.4" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><path d="M956.2 362.4 L956.2 425.0 L953.2 425.0 L953.2 454.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M956.2 362.4 L956.2 425.0 L953.2 425.0 L953.2 454.4" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><path d="M976.2 362.4 L976.2 435.0 L968.6 435.0 L968.6 454.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M976.2 362.4 L976.2 435.0 L968.6 435.0 L968.6 454.4" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><circle cx="376.2" cy="362.4" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="373.2" cy="454.4" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="396.2" cy="362.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="388.6" cy="454.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="666.2" cy="362.4" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="663.2" cy="454.4" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="686.2" cy="362.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="678.6" cy="454.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="956.2" cy="362.4" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="953.2" cy="454.4" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="976.2" cy="362.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="968.6" cy="454.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><text x="160" y="658" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="163" y="80" font-size="17" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_F to Y IN</text><text x="440" y="520" font-size="18" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Protector 1: X min</text><text x="440" y="544" font-size="15" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">reads PB1</text><text x="440" y="568" font-size="15" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">brown: supply +V</text><text x="730" y="520" font-size="18" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Protector 2: Y min</text><text x="730" y="544" font-size="15" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">reads PJ4</text><text x="730" y="568" font-size="15" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">brown: supply +V</text><text x="1020" y="520" font-size="18" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Protector 3: Z min</text><text x="1020" y="544" font-size="15" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">reads PA4</text><text x="1020" y="568" font-size="15" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">brown: supply +V</text><text x="1050" y="132" font-size="15" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">CHAIN to Y IN</text></svg>
  </div>
  <figcaption>Three protectors on one controller header. Each reads its own input on pin 3 of its Y IN socket and passes pins 4 to 9 on to CHAIN shifted down by one, so the second protector drives controller pin 4 (<code>PJ4</code>) and the third pin 5 (<code>PA4</code>). Each sensor&rsquo;s brown wire goes to the supply&rsquo;s plus, and the supply&rsquo;s minus to every 0V contact (not drawn).</figcaption>
</figure>
{:/nomarkdown}

```ini
[endstops]
minx.enable = true                  # first board: X min
minx.pin = PB1^!                    # G_F pin 3
minx.axis = X
minx.homing_direction = home_to_min
minx.homing_position = 0

miny.enable = true                  # second board: Y min
miny.pin = PJ4^!                    # G_F pin 4, reaches the second board's pin 3 through the chain
miny.axis = Y
miny.homing_direction = home_to_min
miny.homing_position = 0

minz.enable = true                  # third board: Z min
minz.pin = PA4^!                    # G_F pin 5, reaches the third board's pin 3
minz.axis = Z
minz.homing_direction = home_to_min
minz.homing_position = 0
```

`G28` homes all three. The rates, travel and retract of example 1 apply to each entry; they are left out here for brevity. The same chain works with sensor boards on the ISO SENSOR sockets, or a mix of both kinds of input.

### 7. Smoothieboard V1 {#config-v1}

The ribbon sockets do not fit a Smoothieboard V1, so the board is wired to the **Z min** endstop connector through the S&nbsp;G&nbsp;5V host header and takes its controller-side supply from there.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Smoothieboard V1 wiring">
  <svg viewBox="0 0 1200 1000" role="img" aria-labelledby="xb-inp-v1-t"><title id="xb-inp-v1-t">Smoothieboard V1: three wires join the 3-pin header S G 5V of the protector to the Z min endstop connector of a Smoothieboard V1: S to signal, G to ground, 5V to the plus pin. A PNP sensor and a 24 volt supply are wired to the IN 0V terminal as in the first example. The ribbon sockets stay empty.</title><image href="/images/extensions/input-protector/v18/equipment/smoothieboard-v1.png" x="10.0" y="150.0" width="560.0" height="458.6"/><image href="/images/extensions/input-protector/v18/input-protector-diagram.png" x="620.0" y="150.0" width="560.0" height="480.0"/><rect x="116.9" y="595.6" width="44.7" height="28" rx="3" fill="#efe7cf" stroke="#0d0f12" stroke-width="2"/><image href="/images/extensions/input-protector/v18/equipment/inductive-proximity-sensor-pnp-generic.png" x="640.0" y="740.0" width="78.0" height="240.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="800.0" y="780.0" width="345.0" height="186.0"/><path d="M963.6 180.8 L963.6 110.0 L610.0 110.0 L610.0 660.0 L128.9 660.0 L128.9 623.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M963.6 180.8 L963.6 110.0 L610.0 110.0 L610.0 660.0 L128.9 660.0 L128.9 623.6" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M983.9 180.8 L983.9 95.0 L600.0 95.0 L600.0 645.0 L139.2 645.0 L139.2 623.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M983.9 180.8 L983.9 95.0 L600.0 95.0 L600.0 645.0 L139.2 645.0 L139.2 623.6" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M1004.2 180.8 L1004.2 80.0 L590.0 80.0 L590.0 630.0 L149.6 630.0 L149.6 623.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1004.2 180.8 L1004.2 80.0 L590.0 80.0 L590.0 630.0 L149.6 630.0 L149.6 623.6" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><path d="M712.4 574.9 L712.4 710.0 L658.0 710.0 L658.0 746.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M712.4 574.9 L712.4 710.0 L658.0 710.0 L658.0 746.0" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><path d="M700.0 746.0 L700.0 726.0 L998.0 726.0 L998.0 942.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M700.0 746.0 L700.0 726.0 L998.0 726.0 L998.0 942.6" fill="none" stroke="#b07a45" stroke-width="4" stroke-linejoin="round"/><path d="M679.0 746.0 L679.0 718.0 L912.5 718.0 L912.5 942.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M679.0 746.0 L679.0 718.0 L912.5 718.0 L912.5 942.6" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><path d="M752.4 574.9 L752.4 694.0 L912.5 694.0 L912.5 942.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M752.4 574.9 L752.4 694.0 L912.5 694.0 L912.5 942.6" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="963.6" cy="180.8" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="128.9" cy="623.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="983.9" cy="180.8" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="139.2" cy="623.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1004.2" cy="180.8" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="149.6" cy="623.6" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="712.4" cy="574.9" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="658.0" cy="746.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="700.0" cy="746.0" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="998.0" cy="942.6" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="679.0" cy="746.0" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="912.5" cy="942.6" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="752.4" cy="574.9" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="912.5" cy="942.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="972" y="768" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="220" y="120" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V1</text><text x="172" y="640" font-size="18" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">to Z MIN</text><text x="900" y="60" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">S G 5V header to Z MIN: S to signal, G to ground, 5V to +</text></svg>
  </div>
  <figcaption>Smoothieboard V1: the 3-pin header S, G, 5V to the Z min endstop connector (signal, ground and + pins). Set the V1&rsquo;s solder jumper SJ2 so the + pin carries 5&nbsp;V: the isolated supply and the logic input need it. The sensor and its supply are wired as in the first example.</figcaption>
</figure>
{:/nomarkdown}

<span class="xb-pill xb-p-sig">Smoothieware V1</span>

```ini
endstops_enable                true          # the endstops module, on by default
gamma_min_endstop              1.28^!        # Z min connector; ! because low = sensor sees metal
gamma_homing_direction         home_to_min   # move towards the sensor to home
gamma_min                      0             # Z is set to this when homed
```

The V1 endstop connector&rsquo;s + pin carries 3.3&nbsp;V or 5&nbsp;V depending on its solder jumper SJ2: set it to 5&nbsp;V, because the isolated converter and the logic input need 5&nbsp;V on the controller side. Even with a strong 1&nbsp;k&Omega; pull-up to 5&nbsp;V on the input (a worst case), the board pulls it to 0.56&nbsp;V while active, well under the 0.99&nbsp;V the V1 processor reads as low (simulated).

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M119</code></td><td>Shows each homing endstop (<code>X_min:0</code> or <code>:1</code>), every endstop pin with its level, and the probe pin, after the <code>!</code> inversion.</td></tr>
    <tr><td><code>G28</code></td><td>Homes the configured axes; <code>G28 X</code> homes X only.</td></tr>
    <tr><td><code>G30</code></td><td>Probes once and reports the height.</td></tr>
    <tr><td><code>M999</code></td><td>Clears a halt after a limit or a kill.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know

- **Where a fault must stop the machine,** wire the input so that it is active in normal use and goes idle when it should stop: a normally closed switch on IN, a touch plate with SJ1 on PULL UP. Then a broken wire, a lost supply and an unplugged ribbon cable all read as triggered: for endstops and probes leave out the `!`; the kill button keeps it (example 5).
- **Field supply minus and controller ground:** keep them apart for the isolation to help. A separate 24&nbsp;V supply, or the machine supply when it is not tied to the controller&rsquo;s ground, keeps the two sides separate.
- **One input at a time is usual:** both inputs can be used together, but they share one signal: the signal is low when either is active.
- **Speed:** the board passes a change in well under a millisecond (simulated), far faster than homing needs. Home with a slow `slow_rate` anyway; the sensor&rsquo;s own delay and hysteresis matter more.

## How it works {#how-it-works}

The board has two sides, each with its own ground, joined only through two isolator chips in a copper-free band across the middle of the board.

On the **field side**, IN goes through a surge diode, a 27.4&nbsp;k&Omega; load resistor and a 22&nbsp;nF filter to the ISO1211 receiver. The receiver draws a limited current from the input (about 2.5&nbsp;mA, set by its 562&nbsp;&Omega; resistor), switches at about 8.4&nbsp;V, and needs no other supply on the field side. The logic input S goes through a 22&nbsp;k&Omega; resistor, two clamp diodes and a 1&nbsp;nF filter to a 74AHCT1G125 buffer; solder link SJ1 pulls it down or up through 47&nbsp;k&Omega;. The buffer drives one channel of the ISOW7741, which also contains an isolated converter: it makes the field side&rsquo;s 5&nbsp;V from the controller&rsquo;s 5&nbsp;V, and an AP2112K regulator makes 3.3&nbsp;V from that.

On the **controller side**, the outputs of the two isolators are joined through a diode pair. While either is high, a transistor pulls S low through 100&nbsp;&Omega; and the blue IN light is on. While both are low, the transistor is off and the controller&rsquo;s pull-up takes S high. The board never drives S high itself.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Situation</th><th>Signal S</th><th>Controller reads with <code>^!</code></th><th>IN light</th></tr></thead>
  <tbody>
    <tr><td>Both inputs idle</td><td>High, from the controller&rsquo;s pull-up</td><td>0: not triggered</td><td>Dark</td></tr>
    <tr><td>IN above 8.8&nbsp;V</td><td>Low, about 0.04&nbsp;V</td><td>1: triggered</td><td>Lit</td></tr>
    <tr><td>S above 2.0&nbsp;V (logic input)</td><td>Low</td><td>1: triggered</td><td>Lit</td></tr>
    <tr><td>Logic input empty, SJ1 on PULL DOWN (delivered)</td><td>High</td><td>0: not triggered</td><td>Dark</td></tr>
    <tr><td>Logic input empty, SJ1 on PULL UP</td><td>Low</td><td>1: triggered</td><td>Lit</td></tr>
    <tr><td>Field supply of the industrial input missing</td><td>High</td><td>0: not triggered</td><td>Dark</td></tr>
    <tr><td>Isolated 5&nbsp;V missing (ISO 5V dark)</td><td>High for the logic input: the ISOW7741F output defaults to low (data sheet)</td><td>0: not triggered</td><td>Dark</td></tr>
    <tr><td>Ribbon cable unplugged, or no 5&nbsp;V on the controller side</td><td>High, from the controller&rsquo;s pull-up</td><td>0: not triggered</td><td>Dark</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Without `!` every reading in the third column is the other way round, which is why the touch plate in example 4 and any input wired to be active in normal use reads its faults as triggered.

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-red"></span>5V</th><th><span class="xb-led xb-led-blue"></span>IN</th><th><span class="xb-led xb-led-yellow"></span>ISO 5V</th></tr></thead><tbody><tr><th>Where</th><td>Right edge, top</td><td>Right edge, second</td><td>Right edge, lower, below the band</td></tr><tr><th>Lit means</th><td>The controller side has its 5&nbsp;V supply</td><td>An input is active: the signal is low</td><td>The isolated 5&nbsp;V supply is running</td></tr><tr><th>Normal</th><td>On</td><td>Follows the input</td><td>On</td></tr><tr><th>Turn off by cutting</th><td>JP10</td><td>JP11</td><td>JP12</td></tr></tbody></table></div>
{:/nomarkdown}

Cutting a light link turns that light off only; the board works the same.

## Options {#options}

### Logic input pull: solder link SJ1 {#sj1}

SJ1 is a three-pad link on the back, bridged between pads 1 and 2 (**PULL DOWN**) as delivered: an empty logic input reads idle, right for sensors that drive their output both ways. Bridge pads 2 and 3 instead (**PULL UP**, a 47&nbsp;k&Omega; pull-up to the isolated 3.3&nbsp;V) for sensors that only pull low (open drain, open collector), for switches and touch plates between S and G, and wherever an unplugged sensor should read as active, as in examples 2, 3 and 4. Open the existing bridge with solder wick before making the other. Never bridge all three pads. The back reads SJ1: 1-2 PULL DOWN (SHIPPED) 2-3 PULL UP.

### Light links JP10 to JP12

One link per light, closed as delivered; the back reads LED OFF: CUT JP10-JP12. Cut one with a sharp knife to turn that light off.

### Chain links JP4 to JP9

Each link joins Y IN pin 4 to 9 to CHAIN pin 3 to 8. All are closed as delivered. Cut one to keep that controller pin away from the chained boards. The back reads CHAIN 3-8=IN4-9 9=NC beside them.

### Test pads

Six round pads on the back, each named beside it. Controller side: **SIG** (the signal S), **+5V** and **GND**. Field side: **FLD_SIG** (the IN contact), **+5V_FLD** (the isolated 5&nbsp;V) and **GND_FLD** (the field ground). Measure the field side against GND_FLD, never against GND. The square pad on the top side by the ISO1211 belongs to the chip&rsquo;s substrate pin; leave it unconnected.

{::nomarkdown}
<figure class="xb-fig">
  <img src="/images/extensions/input-protector/v18/input-protector-back.png" alt="Back of the board, seen from behind so that left and right are swapped: at the top the socket pins and the six chain links JP9 to JP4 with CHAIN 3-8=IN4-9 9=NC under them; at the upper left the light links JP10 and JP11 and the SIG, +5V and GND test pads; a dark copper-free band across the middle; below it the light link JP12, the +5V_FLD and GND_FLD test pads, SJ1 in the middle with SJ1: 1-2 PULL DOWN (SHIPPED) 2-3 PULL UP under it, the FLD_SIG test pad at the right, and the texts LED OFF: CUT JP10-JP12, the version and the page address above the terminal pins at the bottom." style="display:block;width:100%;max-width:720px;height:auto;margin:0 auto">
  <figcaption>The back of the board, seen from behind (left and right swapped), with the links and test pads. A render of the design files.</figcaption>
</figure>
{:/nomarkdown}

### Pin rows instead of terminals

As delivered the board carries the two screw terminals. Instead, 2.54&nbsp;mm headers can go in the rows behind them (J3H two pins, J4H three pins), in the same order, for plug-in cables. The parts list for that build is in [downloads](#downloads). Fit one or the other, not both.

## Chaining {#chaining}

CHAIN passes power and the six controller pins this board does not use to the next board, **each moved down one place**: the next board finds the controller&rsquo;s pin 4 on its own pin 3, and so on. Its pin 9 has nothing. This way each board in the chain reads its own controller pin on pin 3.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chain contact map">
  <svg viewBox="0 0 1000 390" role="img" aria-labelledby="xb-inp-map-t"><title id="xb-inp-map-t">Contact map from J1 Y IN to J2 CHAIN: pins 1, 2 and 10 pass straight across; pin 3 stops at this board; pins 4 to 9 move up one place to chain pins 3 to 8 through links JP4 to JP9; chain pin 9 has nothing.</title><rect x="120" y="40" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="59" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><rect x="724" y="40" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="59" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><path d="M176 53H724" stroke="#ff5d5d" stroke-width="3"/><rect x="120" y="74" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><rect x="724" y="74" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><path d="M176 87H724" stroke="#ff9f43" stroke-width="3"/><rect x="120" y="108" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="127" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><rect x="724" y="108" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="127" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><path d="M176 121H300" stroke="#5fb3ff" stroke-width="3"/><text x="310" y="126" font-size="14" fill="#5fb3ff">signal stops here</text><rect x="120" y="142" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="161" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><rect x="724" y="142" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="161" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><path d="M176 155H420 L520 121H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="113" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP4</text><rect x="120" y="176" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="195" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><rect x="724" y="176" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="195" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><path d="M176 189H420 L520 155H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="147" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="159" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP5</text><rect x="120" y="210" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="229" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><rect x="724" y="210" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="229" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><path d="M176 223H420 L520 189H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="181" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP6</text><rect x="120" y="244" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="263" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><rect x="724" y="244" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="263" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><path d="M176 257H420 L520 223H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="215" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP7</text><rect x="120" y="278" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="297" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><rect x="724" y="278" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="297" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><path d="M176 291H420 L520 257H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="249" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="261" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP8</text><rect x="120" y="312" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="331" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><rect x="724" y="312" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="331" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><path d="M176 325H420 L520 291H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="283" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="295" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP9</text><rect x="120" y="346" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="365" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><rect x="724" y="346" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="365" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><path d="M176 359H724" stroke="#939393" stroke-width="3"/><text x="810" y="330" font-size="14" fill="#b3b3b3">pin 9: nothing</text><text x="148" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">J1 Y IN</text><text x="752" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">J2 CHAIN</text></svg>
  </div>
  <figcaption>Contact map from J1 Y IN to J2 CHAIN. Pins 1, 2 and 10 pass straight through; pin 3 stops at this board.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>What</th><th>Arrives on Y IN</th><th>Leaves on CHAIN</th><th>Prime pin with header G_F</th><th>5 V tolerant</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V</td><td>Pin 1</td><td>Pin 1</td><td>3.3 V</td><td>—</td></tr>
    <tr><td>5&nbsp;V</td><td>Pin 2</td><td>Pin 2</td><td>5 V</td><td>—</td></tr>
    <tr><td>This board&rsquo;s signal</td><td>Pin 3</td><td>Not passed on</td><td><code>PB1</code></td><td>No</td></tr>
    <tr><td>Second board&rsquo;s signal</td><td>Pin 4</td><td>Pin 3 (JP4)</td><td><code>PJ4</code></td><td>Yes</td></tr>
    <tr><td>Third board&rsquo;s signal</td><td>Pin 5</td><td>Pin 4 (JP5)</td><td><code>PA4</code></td><td>No</td></tr>
    <tr><td>Further controller pins</td><td>Pins 6, 7, 8, 9</td><td>Pins 5, 6, 7, 8 (JP6 to JP9)</td><td><code>PG0</code>, <code>PJ3</code>, <code>PG1</code>, <code>PJ2</code></td><td><code>PG1</code>: no</td></tr>
    <tr><td>Nothing</td><td>—</td><td>Pin 9</td><td>—</td><td>—</td></tr>
    <tr><td>Ground</td><td>Pin 10</td><td>Pin 10</td><td>GND</td><td>—</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

[Example 6](#config-chain) shows three protectors chained on G_F and their configuration. Because these boards never drive their signal high, the pins that are not 5&nbsp;V tolerant (`PB1`, `PA4`, `PG1`) are safe with them. Another kind of board further down the chain finds the controller pins one place lower than on its own header; check that it can live with the pin it gets. The 5&nbsp;V on pin 2 feeds every board in the chain: each protector takes up to 181&nbsp;mA of it with a 50&nbsp;mA sensor load (calculated), so check that the controller header can supply the sum.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>5V dark</td><td>No controller-side supply: the ribbon cable is unplugged, on the wrong header or the wrong way round, or JP10 is cut.</td><td>Check the cable is pin 1 to pin 1; measure +5V against GND on the back.</td></tr>
    <tr><td>5V on, ISO 5V dark</td><td>The isolated converter is not running: the controller side is below 5&nbsp;V (a V1 connector set to 3.3&nbsp;V), the isolated 5&nbsp;V is shorted, or JP12 is cut.</td><td>Measure +5V; set a V1&rsquo;s SJ2 to 5&nbsp;V; unplug the sensor board and measure +5V_FLD against GND_FLD.</td></tr>
    <tr><td>Sensor light follows the metal, IN never lights</td><td>The sensor&rsquo;s output does not reach IN, its supply&rsquo;s minus is not on 0V, or the sensor is NPN (it pulls its output to 0&nbsp;V).</td><td>Check the black wire on IN and the wire from &minus;V to 0V; use a PNP sensor.</td></tr>
    <tr><td>IN lit all the time with a sensor board on ISO SENSOR</td><td>SJ1 on PULL UP with a sensor board that is not plugged in or not powered, or the sensor board&rsquo;s output is really active.</td><td>Check the ribbon cable to the sensor board and its lights.</td></tr>
    <tr><td>IN follows the input, <code>M119</code> does not</td><td>The signal does not reach the configured pin: wrong header, wrong pin name, no <code>^</code>.</td><td>Check the header and the pin name; use <code>PB1^!</code> on G_F.</td></tr>
    <tr><td><code>M119</code> reads the opposite of what you expect</td><td>The <code>!</code> is missing or not wanted.</td><td>Add or remove <code>!</code>: see the table under <a href="#how-it-works">how it works</a>.</td></tr>
    <tr><td>Kill fires at power-up and cannot be cleared</td><td>The button circuit is open: no 24&nbsp;V supply, a broken wire, a normally open button.</td><td>Check that IN lights with the button released; use a normally closed contact.</td></tr>
    <tr><td>Touch plate reads triggered all the time</td><td>SJ1 still on PULL DOWN, or the plate touches the machine frame.</td><td>Move SJ1 to PULL UP; insulate the plate from the frame.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include what is wired to the field side, the position of SJ1, which lights are on, and what `M119` replies with the input active and idle.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/input-protector/v18/input-protector-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/input-protector/v18/input-protector-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and manufacturer part number, with the two screw terminals</td></tr>
    <tr><td><a href="/images/extensions/input-protector/v18/input-protector-bom-header-2.54mm.csv">Parts list, 2.54&nbsp;mm rows (CSV)</a></td><td>The same, with pin headers in J3H and J4H instead of the terminals</td></tr>
    <tr><td><a href="/images/extensions/input-protector/v18/input-protector-gerbers.zip">Manufacturing files (ZIP)</a></td><td>Gerber and drill files</td></tr>
    <tr><td><a href="/images/extensions/input-protector/v18/input-protector-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/input-protector/v18/input-protector-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
    <tr><td><a href="/images/extensions/input-protector/v18/input-protector-isometric.png">Perspective view (PNG)</a></td><td>A render of the assembled board</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Positions are hole centres in millimetres from the corner marked 0, 0, seen from the component side. The four holes take M3 screws; the small locating holes of the three ten-pin sockets are not shown. The board has no cable-tie holes. The terminal wires and the ISO SENSOR ribbon leave past the bottom edge: leave about 15&nbsp;mm of room there for the wires and a screwdriver.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-inp-mount-t">
  <title id="xb-inp-mount-t">Mounting drawing of the input protector, component side: outline 68 by 58 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="280.7" y="78.0" width="398.6" height="340.0" rx="5.9" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M280.7 56H679.3"/><path d="M280.7 50V62"/><path d="M679.3 50V62"/><path d="M705.3 78.0V418.0"/><path d="M699.3 78.0h12"/><path d="M699.3 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">68</text>
  <text x="717.3" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">58</text>
  <circle cx="280.7" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="268.7" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M222.7 104.0h30" fill="none"/><path d="M256.7 104.0l-8 -4v8z"/><path d="M222.7 104.0v30" fill="none"/><path d="M222.7 138.0l-4 -8h8z"/></g>
  <text x="260.7" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="218.7" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="304.1" cy="101.4" r="9.4" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M290.8 101.4h26.8M304.1 88.1v26.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="294.8" y="130.8" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  4.00, 4.00</text>
  <circle cx="655.9" cy="101.4" r="9.4" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M642.5 101.4h26.8M655.9 88.1v26.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="665.2" y="130.8" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  64.00, 4.00</text>
  <circle cx="304.1" cy="394.6" r="9.4" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M290.8 394.6h26.8M304.1 381.2v26.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="294.8" y="375.2" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  4.00, 54.00</text>
  <circle cx="655.9" cy="394.6" r="9.4" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M642.5 394.6h26.8M655.9 381.2v26.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="665.2" y="375.2" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  64.00, 54.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 68 × 58&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>4.00</td><td>4.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>64.00</td><td>4.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>4.00</td><td>54.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>64.00</td><td>54.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Values at a 5&nbsp;V controller side and a 3.3&nbsp;V controller pull-up unless stated. The last column says where each value comes from: a data sheet, a calculation, the design files or the simulation below. Nothing on this page was measured on a built board.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Input voltage, active</td><td>IN to 0V</td><td>9&nbsp;V</td><td>12 or 24&nbsp;V</td><td>36&nbsp;V</td><td>Printed range</td></tr>
    <tr><td>Switch-on voltage</td><td>IN</td><td>—</td><td>8.4&nbsp;V</td><td>8.8&nbsp;V</td><td>Calculated: ISO1211 thresholds (data sheet) plus the 100&nbsp;&Omega; series resistor</td></tr>
    <tr><td>Switch-off voltage</td><td>IN</td><td>6.7&nbsp;V</td><td>—</td><td>—</td><td>Calculated as above: below this the input is always idle</td></tr>
    <tr><td>Input current</td><td>IN at 24 / 36&nbsp;V</td><td>—</td><td>3.3 / 4.1&nbsp;mA</td><td>—</td><td>Calculated: receiver current limit (data sheet maximum) plus the 27.4&nbsp;k&Omega; load</td></tr>
    <tr><td>Logic input threshold</td><td>S, ISO SENSOR pin 3</td><td>0.8&nbsp;V</td><td>—</td><td>2.0&nbsp;V</td><td>74AHCT1G125 data sheet: below 0.8&nbsp;V idle, above 2.0&nbsp;V active</td></tr>
    <tr><td>Logic input with a 3.3 / 5&nbsp;V sensor high</td><td>Buffer input</td><td>—</td><td>3.28 / 4.98&nbsp;V</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Open-drain sensor released, SJ1 on PULL UP</td><td>Buffer input</td><td>—</td><td>3.23&nbsp;V</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Isolated 5&nbsp;V</td><td>J4 5V, ISO SENSOR pin 2</td><td>4.75&nbsp;V</td><td>5.0&nbsp;V</td><td>5.25&nbsp;V</td><td>ISOW7741 data sheet, up to 55&nbsp;mA load</td></tr>
    <tr><td>Isolated 3.3&nbsp;V</td><td>ISO SENSOR pin 1</td><td>—</td><td>3.3&nbsp;V</td><td>—</td><td>AP2112K-3.3 data sheet</td></tr>
    <tr><td>Current for sensors</td><td>Isolated 5&nbsp;V and 3.3&nbsp;V together</td><td>—</td><td>—</td><td>50&nbsp;mA</td><td>Calculated: 51.7&nbsp;mA total isolated load with the light and buffer, of 110&nbsp;mA the ISOW7741 delivers at 5&nbsp;V in, 5&nbsp;V out (data sheet)</td></tr>
    <tr><td>Controller-side supply</td><td>Y IN pin 2 or 5V pin</td><td>4.5&nbsp;V</td><td>5&nbsp;V</td><td>5.5&nbsp;V</td><td>ISOW7741 data sheet, range of its 5&nbsp;V to 5&nbsp;V figures</td></tr>
    <tr><td>Controller-side current</td><td>Y IN pin 2</td><td>—</td><td>—</td><td>181&nbsp;mA</td><td>Calculated with a 50&nbsp;mA sensor load: ISOW7741 input current (data sheet maximum 171&nbsp;mA), receiver, lights</td></tr>
    <tr><td>Signal active</td><td>S, V2 pull-up (about 40&nbsp;k&Omega; to 3.3&nbsp;V)</td><td>—</td><td>0.04&nbsp;V</td><td>—</td><td>Simulated, either input active</td></tr>
    <tr><td>Signal active</td><td>S, 1&nbsp;k&Omega; pull-up to 5&nbsp;V (V1 worst case)</td><td>—</td><td>0.56&nbsp;V</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Signal idle</td><td>S</td><td>—</td><td>3.3&nbsp;V</td><td>—</td><td>Simulated: the controller&rsquo;s pull-up voltage</td></tr>
    <tr><td>Delay, input to signal</td><td>Active / idle</td><td>—</td><td>0.11 / 0.54&nbsp;ms</td><td>—</td><td>Simulated, board filters only; the isolator delays are well under a microsecond (data sheets)</td></tr>
    <tr><td>Isolation distance</td><td>Field side to controller side</td><td>3.0&nbsp;mm</td><td>—</td><td>—</td><td>Measured in the design files: 3.0&nbsp;mm between the ISO1211 pins, 3.4&nbsp;mm everywhere else</td></tr>
    <tr><td>Isolation rating</td><td>Isolator chips</td><td>—</td><td>2500 / 5000&nbsp;V&nbsp;rms</td><td>—</td><td>ISO1211 / ISOW7741 data sheets. Functional isolation only: the board is not tested or certified</td></tr>
    <tr><td>Operating temperature</td><td>Board</td><td><b>Open</b></td><td>—</td><td><b>Open</b></td><td>Not established; the receiver dissipates 97&nbsp;mW at 36&nbsp;V (calculated)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These limits apply to the individual parts. Use the operating values in the table above when wiring the board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>IN</td><td>Voltage</td><td>The ISO1211 is rated &minus;60 to 60&nbsp;V; the SMBJ36CA clamps a surge at 58.1&nbsp;V (data sheets)</td></tr>
    <tr><td>S (logic input)</td><td>Voltage</td><td>Survives 60&nbsp;V and &minus;36&nbsp;V: clamp current 2.5 / 1.6&nbsp;mA, the 22&nbsp;k&Omega; resistor 136&nbsp;mW of its 250&nbsp;mW (simulated)</td></tr>
    <tr><td>5V and G of the 3-way terminal, ISO SENSOR</td><td>Outside voltage</td><td>Not protected: never connect a supply to them</td></tr>
    <tr><td>S (Y IN pin 3, host header S)</td><td>Voltage to ground</td><td>5&nbsp;V working voltage of the protection diode (data sheet); keep it at the controller&rsquo;s pull-up voltage</td></tr>
    <tr><td>3.3&nbsp;V and 5&nbsp;V to CHAIN</td><td>Current</td><td><b>Open</b>: not fused on this board</td></tr>
    <tr><td>All connectors</td><td>Static discharge and surge</td><td><b>Open</b>: protection fitted on IN, S and the signal, board not tested</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

Three circuits were simulated in ngspice: the controller-side output with V2 and V1 inputs, the logic input with its protection, and the industrial input thresholds, light currents and supply budget. The isolator chips are taken from their data sheets, not simulated. These are not measurements.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Check</th><th>Result</th><th>Accepted range</th></tr></thead>
  <tbody>
    <tr><td>V2 input, both inputs idle</td><td>3.30&nbsp;V</td><td>3.2 to 3.35&nbsp;V</td></tr>
    <tr><td>V2 input, industrial / logic / both active</td><td>0.038 / 0.038 / 0.038&nbsp;V</td><td>up to 0.2&nbsp;V</td></tr>
    <tr><td>Delay to below 0.99&nbsp;V / to above 2.31&nbsp;V</td><td>0.107 / 0.537&nbsp;ms</td><td>up to 1 / 3&nbsp;ms</td></tr>
    <tr><td>1&nbsp;k&Omega; pull-up to 5&nbsp;V (V1 worst case): idle / active</td><td>5.0 / 0.557&nbsp;V</td><td>at least 4.9 / up to 0.8&nbsp;V</td></tr>
    <tr><td>Blue IN light current</td><td>1.97&nbsp;mA</td><td>0.8 to 3.0&nbsp;mA</td></tr>
    <tr><td>Buffer input, 3.3 / 5&nbsp;V sensor high</td><td>3.28 / 4.98&nbsp;V</td><td>2.4 to 3.35 / 4.5 to 5.5&nbsp;V</td></tr>
    <tr><td>Buffer input, sensor low / open drain on / empty input (PULL DOWN)</td><td>&minus;0.01 / &minus;0.01 / &minus;0.03&nbsp;V</td><td>up to 0.3&nbsp;V</td></tr>
    <tr><td>Buffer input, open drain released (PULL UP)</td><td>3.23&nbsp;V</td><td>at least 2.4&nbsp;V</td></tr>
    <tr><td>36&nbsp;V on S: clamp current, 22&nbsp;k&Omega; power</td><td>1.40&nbsp;mA, 43&nbsp;mW</td><td>up to 2&nbsp;mA, 125&nbsp;mW</td></tr>
    <tr><td>60&nbsp;V on S: clamp current, buffer input, resistor powers</td><td>2.49&nbsp;mA, 5.26&nbsp;V, 136 and 77&nbsp;mW</td><td>up to 3&nbsp;mA, 5.5&nbsp;V, 250 and 125&nbsp;mW</td></tr>
    <tr><td>&minus;36&nbsp;V on S: buffer input, clamp current</td><td>&minus;0.25&nbsp;V, 1.63&nbsp;mA</td><td>above &minus;0.5&nbsp;V, up to 2&nbsp;mA</td></tr>
    <tr><td>Industrial switch-on, typical / highest</td><td>8.44 / 8.83&nbsp;V</td><td>7.5 to 9.0 / up to 9.0&nbsp;V</td></tr>
    <tr><td>Industrial switch-off, lowest</td><td>6.71&nbsp;V</td><td>at least 5.5&nbsp;V</td></tr>
    <tr><td>Industrial input current at 24 / 36&nbsp;V</td><td>3.35 / 4.14&nbsp;mA</td><td>up to 4.0 / 4.5&nbsp;mA</td></tr>
    <tr><td>Load resistor and receiver power at 36&nbsp;V</td><td>47 / 97&nbsp;mW</td><td>up to 125 / 150&nbsp;mW</td></tr>
    <tr><td>Receiver rating minus surge clamp voltage</td><td>1.9&nbsp;V</td><td>at least 1.0&nbsp;V</td></tr>
    <tr><td>Red 5V / yellow ISO 5V light current</td><td>3.21 / 1.49&nbsp;mA</td><td>1.0 to 4.0 / 0.8 to 2.0&nbsp;mA</td></tr>
    <tr><td>Isolated load with 50&nbsp;mA for sensors</td><td>51.7&nbsp;mA</td><td>up to 110&nbsp;mA</td></tr>
    <tr><td>Controller-side current with 50&nbsp;mA for sensors</td><td>181&nbsp;mA</td><td>up to 200&nbsp;mA</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated or measured: the ISO1211 and ISOW7741 inside the chips (their figures come from the data sheets), the isolated converter&rsquo;s radiated noise, start-up timing, real sensors, static discharge, insulation strength and the fit to real controllers.

## Appendix: datasheets {#datasheets}

The first page of each important part&rsquo;s datasheet. Click a page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/input-protector/datasheets/iso1211.pdf"><img src="/images/extensions/input-protector/datasheets/iso1211-page1.png" alt="First page of the ISO1211 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/input-protector/datasheets/iso1211.pdf">ISO121x Isolated 24V to 60V Digital Input Receivers</a> — Texas Instruments, 47 pages. The industrial input receiver U1.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/input-protector/datasheets/isow7741.pdf"><img src="/images/extensions/input-protector/datasheets/isow7741-page1.png" alt="First page of the ISOW7741 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/input-protector/datasheets/isow7741.pdf">ISOW774x Quad-Channel Digital Isolator with Integrated DC-DC Converter</a> — Texas Instruments, 66 pages. The isolated supply and logic channel U3.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/input-protector/datasheets/sn74ahct1g125.pdf"><img src="/images/extensions/input-protector/datasheets/sn74ahct1g125-page1.png" alt="First page of the SN74AHCT1G125 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/input-protector/datasheets/sn74ahct1g125.pdf">SN74AHCT1G125 Single Bus Buffer Gate</a> — Texas Instruments, 26 pages. The logic input buffer U4.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/input-protector/datasheets/ap2112.pdf"><img src="/images/extensions/input-protector/datasheets/ap2112-page1.png" alt="First page of the AP2112 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/input-protector/datasheets/ap2112.pdf">AP2112 600mA CMOS LDO Regulator</a> — Diodes Incorporated, 18 pages. The isolated 3.3&nbsp;V regulator U5.</figcaption>
</figure>
{:/nomarkdown}

Other parts: the surge diode is an [SMBJ36CA](https://www.diodes.com/assets/Datasheets/SMBJ5.0A-SMBJ170CA.pdf), the diode pair and the clamp diodes are [BAT54C and BAT54S](https://www.diodes.com/assets/Datasheets/ds11005.pdf), the output transistor an [MMBT3904](https://www.diodes.com/assets/Datasheets/ds30036.pdf), the static protection diode a [PESD5V0S1BA](https://assets.nexperia.com/documents/data-sheet/PESD5V0S1BA_PESD5V0S1BB.pdf). The terminals are Phoenix Contact MKDS 1,5/2 ([1715721](https://www.phoenixcontact.com/en-pc/products/pcb-terminal-block-mkds-15-2-1715721)) and MKDS 1,5/3 ([1715734](https://www.phoenixcontact.com/en-pc/products/pcb-terminal-block-mkds-15-3-1715734)); the 2.54&nbsp;mm headers Samtec [TSW](https://www.samtec.com/products/tsw).

See all boards on the [extension boards](/extension-boards) page.
