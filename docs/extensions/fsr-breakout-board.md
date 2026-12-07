---
layout: default
title: "FSR breakout board"
description: "Turn up to three force-sensing resistors under a printer bed into one probe or endstop signal for Smoothieboard V2 or V1: wiring, configuration, thresholds, pinout and limits."
permalink: /extensions/fsr-breakout-board
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Inputs</p>
    <span id="fsr-breakout-board"></span>
    <p class="xb-lead">Put up to three force-sensing resistors (FSRs) under your printer bed and use the nozzle itself as the bed probe. Each sensor has its own threshold trimmer and a blue light. When any sensor is pressed past its threshold, the board drives one output high, which Smoothieware reads as a probe or endstop. It plugs into a Smoothieboard V2 with one ten-way ribbon cable, passes the remaining header pins on to a second board, and also has a three-pin endstop connector for Smoothieboard V1 and other controllers.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/fsr-breakout-board/v21/fsr-breakout-board-diagram.png" alt="Top view of the FSR breakout board: three two-pin FSR connectors along the top edge with a threshold trimmer under each, a comparator chip in the middle, a three-pin endstop connector on the right edge, a line of five lights above the Y IN and Y CHAIN ribbon sockets on the bottom edge, and a mounting hole in each corner.">
    <figcaption>Top view of revision v21, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>3</b><span>FSR channels, one trimmer each</span></div>
  <div class="xb-stat"><b>1</b><span>output: high while any sensor is pressed</span></div>
  <div class="xb-stat"><b>5</b><span>lights: power, three channels, output</span></div>
  <div class="xb-stat"><b>3.3 V</b><span>supply from the ribbon, as delivered</span></div>
  <div class="xb-stat"><b>2 + 1</b><span>ribbon sockets and an endstop connector</span></div>
  <div class="xb-stat"><b>50 × 40</b><span>millimetres, two layers</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Not built or tested yet.</b> Revision v21 exists as checked design files only: no board has been made or measured, and the figures on this page come from the design files, calculations and circuit simulation. Expect changes once the first boards are tested.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>This board is a probe, not a safety device.</b> Keep a separate limit or crash protection for the Z axis.
</sl-alert>

<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <b>What the firmware does not do with this board.</b> Smoothieware reads the output as one on/off probe or endstop signal. It cannot measure force, read the sensors as analogue values, or tell which of the three sensors was pressed: the board has no separate output per channel, only the three blue lights. If you need one of these, or the instructions here are unclear, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>. Include the board name, firmware version and what you want to do.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Sensors</td><td>Up to three two-wire force-sensing resistors (FSR&nbsp;402 type), either way round. Unused channels stay quiet: an empty connector never triggers.</td></tr>
    <tr><td>Threshold</td><td>One trimmer per channel. A channel triggers when its sensor&rsquo;s resistance falls below about 0.5 to 5.5&nbsp;k&Omega;, set by the trimmer (calculated)</td></tr>
    <tr><td>Output</td><td>One signal, <b>high while any sensor is pressed</b>, low at rest. Driven low by a small transistor, pulled high by 47&nbsp;k&Omega; to 3.3&nbsp;V (link SJ1, closed as delivered) and by the controller&rsquo;s own pull-up</td></tr>
    <tr><td>Supply</td><td>3.3&nbsp;V from the ribbon cable, as delivered; or 3.0 to 5.5&nbsp;V from the endstop connector J6 after moving link JP16. The thresholds scale with the supply, so the trip point stays the same.</td></tr>
    <tr><td>Lights</td><td>Green PWR; blue CH1, CH2 and CH3 (one per sensor, lit while pressed); blue OUT (lit while the output is high). Each light has a cut link on the back.</td></tr>
    <tr><td>Controller connectors</td><td>Y IN and Y CHAIN, side by side on the bottom edge, 2×5 at 1.27&nbsp;mm (Gadgeteer type Y). The output is on pin 3 of Y IN; pins 4 to 9 move down one place to pins 3 to 8 of Y CHAIN.</td></tr>
    <tr><td>Endstop connector</td><td>J6, three pins at 2.54&nbsp;mm (Molex KK&nbsp;254), S, G, 5V, on the right edge. The board also accepts a JST&nbsp;PH 2.0&nbsp;mm header in the same place instead; its pins run G, 5V, S from the top.</td></tr>
    <tr><td>FSR connectors</td><td>Three 2-pin 2.54&nbsp;mm keyed headers (Molex KK&nbsp;254, 22-27-2021) along the top edge</td></tr>
    <tr><td>Response</td><td>About 0.5&nbsp;ms filter per channel (4.7&nbsp;k&Omega; and 100&nbsp;nF, calculated)</td></tr>
    <tr><td>Protection</td><td>Diode arrays against static discharge on the FSR pins and the J6 pins. Fitted, not tested.</td></tr>
    <tr><td>Controller pin voltage</td><td>Never above 3.3&nbsp;V: the output pull-up goes to 3.3&nbsp;V, so 3.3&nbsp;V-only controller pins are safe</td></tr>
    <tr><td>Solder links (back)</td><td>JP16 supply selector; SJ1 output pull-up; JP4 to JP9 chain links; JP10 to JP14 light links</td></tr>
    <tr><td>Test points</td><td>Pads on the back for VCC, GND, the output and each sensor</td></tr>
    <tr><td>Size</td><td>50 × 40&nbsp;mm, two copper layers, four M3 holes on a 40 × 30&nbsp;mm rectangle. No cable-tie holes.</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> with Smoothieware V2 (ribbon), Smoothieboard V1 (endstop connector), through the <a href="/zprobe">probe</a> and <a href="/endstops">endstops</a> modules</td></tr>
    <tr><td>Status</td><td>Revision v21: design files checked (no design-rule or electrical-rule errors); not built or tested</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the FSR connectors at the top. The solder links and test pads are on the back; they are described under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/fsr-breakout-board/v21/fsr-breakout-board-diagram.png" alt="Top view of the FSR breakout board with twelve numbered markers that are explained in the list below.">
      <a class="xb-mk" href="#tour-1" style="left:34.5%;top:89.9%">1<span class="xb-pop"><b>Controller socket (Y IN)</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. It brings 3.3 V and 5 V in and takes the output to the controller on pin 3. <i>Pin 1 is the bottom-left contact, at the board edge.</i></span></a>
      <a class="xb-mk" href="#tour-2" style="left:65.3%;top:89.9%">2<span class="xb-pop"><b>Chain socket (Y CHAIN)</b> — for a second board. It passes power and the remaining controller pins on, each moved down one place.</span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:24.9%;top:11.3%">3<span class="xb-pop"><b>FSR connectors FSR1 to FSR3</b> — three 2-pin keyed headers, one per sensor. The sensor has no polarity: either lead on either pin.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-4" style="left:23.0%;top:32.3%">4<span class="xb-pop"><b>Threshold trimmers</b> — one 5 kΩ trimmer under each FSR connector (THR1 is printed beside the first). Turn it to set how hard the sensor must be pressed before its channel triggers.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:57.6%;top:35.6%">5<span class="xb-pop"><b>Comparator</b> — an LMV339 with four comparators: one per sensor, and a fourth that combines the three channels into one output.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:33.6%;top:23.7%">6<span class="xb-pop"><b>Sensor protection</b> — a diode array that diverts static discharge from the three FSR inputs.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:44.1%;top:75.1%">7<span class="xb-pop"><b>Lights</b> — green PWR, then blue CH1, CH2 and CH3 (lit while that sensor is pressed past its threshold) and blue OUT (lit while the output is high).</span></a>
      <a class="xb-mk xb-pr" href="#tour-8" style="left:90.3%;top:60.6%">8<span class="xb-pop"><b>Endstop connector J6</b> — three pins, S, G and 5V, for Smoothieboard V1 or another controller&rsquo;s endstop input. <i>Pin 1 (S) is the top pin, nearest the FSR connectors; each pin&rsquo;s letter is printed beside it.</i></span></a>
      <a class="xb-mk" href="#tour-9" style="left:72.0%;top:58.2%">9<span class="xb-pop"><b>Output transistor</b> — a BSS138 that holds the output low at rest and lets it go high when a sensor is pressed, with a 220 Ω series resistor and the 47 kΩ pull-up beside it.</span></a>
      <a class="xb-mk xb-pl" href="#tour-10" style="left:23.0%;top:57.5%">10<span class="xb-pop"><b>Light drivers</b> — one small transistor per channel switches its blue light, so the lights never load the comparator inputs.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-11" style="left:83.6%;top:32.0%">11<span class="xb-pop"><b>Output protection</b> — a second diode array on the J6 pins and the output.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-12" style="left:11.4%;top:14.2%">12<span class="xb-pop"><b>Mounting holes</b> — four 3.2 mm holes for M3 screws on a 40 × 30 mm rectangle, not connected to anything.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller socket (Y IN)</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. It brings 3.3 V and 5 V in and takes the output to the controller on pin 3. <small>Pin 1 is the bottom-left contact, at the board edge.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket (Y CHAIN)</b> — for a second board. It passes power and the remaining controller pins on, each moved down one place.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>FSR connectors FSR1 to FSR3</b> — three 2-pin keyed headers, one per sensor. The sensor has no polarity: either lead on either pin.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Threshold trimmers</b> — one 5 kΩ trimmer under each FSR connector (THR1 is printed beside the first). Turn it to set how hard the sensor must be pressed before its channel triggers.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Comparator</b> — an LMV339 with four comparators: one per sensor, and a fourth that combines the three channels into one output.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Sensor protection</b> — a diode array that diverts static discharge from the three FSR inputs.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Lights</b> — green PWR, then blue CH1, CH2 and CH3 (lit while that sensor is pressed past its threshold) and blue OUT (lit while the output is high).</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Endstop connector J6</b> — three pins, S, G and 5V, for Smoothieboard V1 or another controller&rsquo;s endstop input. <small>Pin 1 (S) is the top pin, nearest the FSR connectors; each pin&rsquo;s letter is printed beside it.</small></div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Output transistor</b> — a BSS138 that holds the output low at rest and lets it go high when a sensor is pressed, with a 220 Ω series resistor and the 47 kΩ pull-up beside it.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Light drivers</b> — one small transistor per channel switches its blue light, so the lights never load the comparator inputs.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Output protection</b> — a second diode array on the J6 pins and the output.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Mounting holes</b> — four 3.2 mm holes for M3 screws on a 40 × 30 mm rectangle, not connected to anything.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. Repeated channels have one marker. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### Y IN: controller socket

Connect Y IN to a free ten-way header of the Smoothieboard V2 Prime with a straight ten-way cable. This page uses header **G_F**. The board uses only pin 3; the last column gives that pin&rsquo;s name on every Prime header, checked against the V2 pin list.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>What it does</th><th>Prime pin (header G_F)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Supplies the board as delivered, and the output pull-up</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Not used here; passed to Y CHAIN pin 2</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">ENDSTOP</span></td><td>The output: high while any sensor is pressed</td><td><code>PB1</code></td></tr>
    <tr><td>4 to 9</td><td><span class="xb-pill xb-p-sig">pass</span></td><td>Not used here; passed to Y CHAIN pins 3 to 8 through links JP4 to JP9</td><td><code>PJ4</code>, <code>PA4</code>, <code>PG0</code>, <code>PJ3</code>, <code>PG1</code>, <code>PJ2</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td><td>GND</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Pin 3 on the other Prime headers: G_A <code>PJ6</code>, G_B <code>PD9</code>, G_C <code>PD14</code>, G_D <code>PE7</code>, G_E <code>PE8</code>, G_G <code>PH2</code>, G_H <code>PC3</code>, G_I <code>PF10</code>. <code>PB1</code>, <code>PE7</code> and <code>PE8</code>, and <code>PA4</code> and <code>PG1</code> further along G_F, are **not 5&nbsp;V tolerant**. This board never puts more than 3.3&nbsp;V on pin 3, but a board chained behind it must respect the same limit on those pins. The V2 sample configuration for external stepper drivers uses G_F&rsquo;s pins; if you use it, pick another header and its pin 3.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Controller socket pin positions">
  <svg viewBox="0 0 1000 340" role="img" aria-labelledby="xb-fsr-conn-t"><title id="xb-fsr-conn-t">Socket Y IN seen from above with the board edge at the bottom: odd pins 1, 3, 5, 7 and 9 in the bottom row from left to right, even pins 2 to 10 in the top row; pin 1 at the bottom left. Y CHAIN has the same layout.</title><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><path d="M240 298H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="324" text-anchor="middle" font-size="14" fill="#ffcc33">board edge</text><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="15" fill="#ff5d5d">3.3 V</text><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><path d="M340 108V76" stroke="#606060" stroke-width="1.5"/><text x="340" y="70" text-anchor="middle" font-size="15" fill="#ff9f43">5 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="15" fill="#5fb3ff">ENDSTOP</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><path d="M420 108V76" stroke="#606060" stroke-width="1.5"/><text x="420" y="52" text-anchor="middle" font-size="14" fill="#b3b3b3">to CHAIN</text><text x="420" y="70" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 3</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to CHAIN</text><text x="500" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 4</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><path d="M500 108V76" stroke="#606060" stroke-width="1.5"/><text x="500" y="52" text-anchor="middle" font-size="14" fill="#b3b3b3">to CHAIN</text><text x="500" y="70" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 5</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to CHAIN</text><text x="580" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 6</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><path d="M580 108V76" stroke="#606060" stroke-width="1.5"/><text x="580" y="52" text-anchor="middle" font-size="14" fill="#b3b3b3">to CHAIN</text><text x="580" y="70" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 7</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to CHAIN</text><text x="660" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 8</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><path d="M660 108V76" stroke="#606060" stroke-width="1.5"/><text x="660" y="70" text-anchor="middle" font-size="15" fill="#939393">GND</text></svg>
  </div>
  <figcaption>Y IN seen from above, enlarged. Y CHAIN has the same layout; its pins are listed under <a href="#chaining">chaining</a>.</figcaption>
</figure>
{:/nomarkdown}

### J6: endstop connector {#j6}

For Smoothieboard V1 or any controller with a three-pin endstop input. Leave it empty when you use the ribbon cable: both carry the same output.

J6 takes either a Molex KK&nbsp;254 header (2.54&nbsp;mm, the outer row of holes, described below) or a JST&nbsp;PH header (2.0&nbsp;mm, the inner row). The two rows run in different orders, so the board prints two columns of letters beside J6: **KK** reads S, G, 5V from the top and **PH** reads G, 5V, S from the top. Read the column for the header you fitted.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td>1 (top, square pad)</td><td><span class="xb-pill xb-p-sig">S</span></td><td>The output, the same signal as Y IN pin 3</td></tr>
    <tr><td>2 (middle)</td><td><span class="xb-pill xb-p-gnd">G</span></td><td>Ground</td></tr>
    <tr><td>3 (bottom)</td><td><span class="xb-pill xb-p-5v">5V</span></td><td>Supply from the controller&rsquo;s endstop connector, 3.0 to 5.5&nbsp;V. Used only after JP16 is moved to J6; otherwise not connected to anything</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Endstop connector pin order">
  <svg viewBox="0 0 1000 400" role="img" aria-labelledby="xb-fsr-j6-t"><title id="xb-fsr-j6-t">Endstop connector J6 seen from above, on the right edge of the board: pin 1 (S, the output) at the top end nearest the FSR connectors, pin 2 (G) in the middle, pin 3 (5V) at the bottom end. The board prints S, G and 5V beside these pins, in the KK column.</title><rect x="380" y="30" width="150" height="330" rx="8" fill="#efe7cf" stroke="#8a7a55" stroke-width="3"/><rect x="400" y="50" width="90" height="290" rx="5" fill="#1d2b24"/><rect x="425" y="75" width="40" height="40" rx="2" fill="#c9a14a" stroke="#7a5f22" stroke-width="2"/><text x="445" y="101" text-anchor="middle" font-size="16" font-weight="700" fill="#15171a">1</text><path d="M530 95 H600" stroke="#5fb3ff" stroke-width="3"/><text x="610" y="101" font-size="18" fill="#5fb3ff">S: ENDSTOP output</text><rect x="425" y="175" width="40" height="40" rx="20" fill="#c9a14a" stroke="#7a5f22" stroke-width="2"/><text x="445" y="201" text-anchor="middle" font-size="16" font-weight="700" fill="#15171a">2</text><path d="M530 195 H600" stroke="#939393" stroke-width="3"/><text x="610" y="201" font-size="18" fill="#939393">G: ground</text><rect x="425" y="275" width="40" height="40" rx="20" fill="#c9a14a" stroke="#7a5f22" stroke-width="2"/><text x="445" y="301" text-anchor="middle" font-size="16" font-weight="700" fill="#15171a">3</text><path d="M530 295 H600" stroke="#ff9f43" stroke-width="3"/><text x="610" y="301" font-size="18" fill="#ff9f43">5V: supply in, only with JP16 moved</text><path d="M372 80 l-18 -10 v20z" fill="#ffcc33"/><text x="350" y="86" text-anchor="end" font-size="15" fill="#ffcc33">pin 1, square pad, toward the FSR connectors</text><path d="M560 20 V385" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="575" y="390" font-size="14" fill="#ffcc33">board edge (east)</text><text x="350" y="300" text-anchor="end" font-size="15" fill="#eaeaea">printed beside each pin:</text><text x="350" y="320" text-anchor="end" font-size="15" fill="#eaeaea">S, G, 5V in the KK column</text></svg>
  </div>
  <figcaption>J6 seen from above, enlarged, as on the board&rsquo;s right edge. The pin order matches the family&rsquo;s S, G, 5V order, counted from pin 1. This is the KK header; a JST&nbsp;PH header in the inner row runs G, 5V, S from the top.</figcaption>
</figure>
{:/nomarkdown}

### FSR1 to FSR3: sensor connectors

Pin 1 (left) goes to the channel&rsquo;s divider and pin 2 (right) to ground. An FSR has no polarity, so its two leads can go either way.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime with Smoothieware V2 and a free ten-way header, or a Smoothieboard V1 with a free endstop connector.</span></div><div class="xb-card"><b>Force-sensing resistors</b><span>One to three two-lead FSRs, such as the Interlink FSR&nbsp;402 (12.7&nbsp;mm active area). Three give the best coverage under a bed.</span></div><div class="xb-card"><b>Sensor cables</b><span>Two-way 2.54&nbsp;mm housings that mate with Molex KK&nbsp;254, with crimp contacts. FSR tabs are soldered or clamped, never crimped by heat.</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>For V2: 1.27&nbsp;mm pitch, 2×5 connectors at both ends, wired pin 1 to pin 1.</span></div><div class="xb-card"><b>Bed mounts</b><span>A firm pad on each sensor and a way to rest the bed on them: see <a href="#mounting-fsrs">mounting the sensors</a>.</span></div><div class="xb-card"><b>Small screwdriver and spacers</b><span>To set the trimmers; four M3 screws and spacers to mount the board. A soldering iron only to change a link.</span></div></div>
{:/nomarkdown}

## Get started {#get-started}

Start on the bench, with the sensors loose in your hand. Check that every light and `M119` follow your finger before you build them into the bed.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1200 740" role="img" aria-labelledby="xb-fsr-start-t"><title id="xb-fsr-start-t">Get started: a ten-way ribbon cable joins Prime header G_F to socket Y IN of the FSR board; three force-sensing resistors plug into FSR1, FSR2 and FSR3 with two leads each. The endstop connector on the right stays unused.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="140" width="464" height="464"/><image href="/images/extensions/fsr-breakout-board/v21/fsr-breakout-board-diagram.png" x="640" y="250" width="520" height="420"/><path d="M231.7 393.3 H600 V712 H819.5 V627.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M231.7 393.3 H600 V712 H819.5 V627.5" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><image href="/images/extensions/fsr-breakout-board/v21/equipment/fsr-402-generic.png" x="690" y="30" width="100" height="200"/><text x="740" y="22" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">FSR1</text><path d="M735.5 215 V255 H756.8 V297.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M735.5 215 V255 H756.8 V297.5" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="735.5" cy="215" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="756.8" cy="297.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M744.5 215 V240 H782.2 V297.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M744.5 215 V240 H782.2 V297.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="744.5" cy="215" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="782.2" cy="297.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><image href="/images/extensions/fsr-breakout-board/v21/equipment/fsr-402-generic.png" x="815" y="30" width="100" height="200"/><text x="865" y="22" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">FSR2</text><path d="M860.5 215 V255 H846.8 V297.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M860.5 215 V255 H846.8 V297.5" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="860.5" cy="215" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="846.8" cy="297.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M869.5 215 V240 H872.2 V297.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M869.5 215 V240 H872.2 V297.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="869.5" cy="215" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="872.2" cy="297.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><image href="/images/extensions/fsr-breakout-board/v21/equipment/fsr-402-generic.png" x="965" y="30" width="100" height="200"/><text x="1015" y="22" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">FSR3</text><path d="M1010.5 215 V255 H1006.8 V297.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1010.5 215 V255 H1006.8 V297.5" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="1010.5" cy="215" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1006.8" cy="297.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M1019.5 215 V240 H1032.2 V297.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1019.5 215 V240 H1032.2 V297.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="1019.5" cy="215" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1032.2" cy="297.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="242" y="630" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="588" y="695" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="1010" y="704" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">FSR breakout board</text><text x="520" y="120" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">each FSR: either lead to either pin</text></svg>
  </div>
  <figcaption>Minimal wiring for a Smoothieboard V2 Prime: the ribbon cable from header G_F to Y IN, and the three sensors on FSR1 to FSR3. J6 stays empty.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Leave the links as delivered</h3>
    <p>JP16 takes the supply from Y IN, and SJ1 and all other links are closed. Nothing needs soldering for this setup.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the controller and the sensors</h3>
    <p>With all power off, plug the ribbon cable into header <b>G_F</b> and into <b>Y IN</b>, pin 1 to pin 1. Plug the sensors into FSR1, FSR2 and FSR3.</p>
  </li>
  <li class="xb-step">
    <h3>Power the controller</h3>
    <p class="xb-expect">The green PWR light is on. CH1 to CH3 and OUT are dark while nobody touches a sensor.</p>
  </li>
  <li class="xb-step">
    <h3>Set each threshold</h3>
    <p>Press each sensor lightly with a fingertip and turn its trimmer until its blue light comes on at the press you want, and goes out when you let go. Turning one way needs a firmer press, the other a lighter one; the direction depends on the trimmer.</p>
    <p class="xb-expect">The channel&rsquo;s blue light and the OUT light follow your finger. With no press, every blue light is dark.</p>
  </li>
  <li class="xb-step">
    <h3>Configure and check</h3>
    <p>Add the <code>[zprobe]</code> section of <a href="#config-three-point">example 1</a>, restart, and send <code>M119</code> with no press and then while pressing a sensor.</p>
    <p class="xb-expect">The probe pin reads 0 at rest and 1 while pressed.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

The output is high while any sensor is pressed, which is what Smoothieware expects from a probe: use the pin without `!`. The settings below were checked against the Smoothieware V2 source code and its sample configurations; the V1 example follows the V1 sample configuration.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Level a Cartesian bed by probing three points with the nozzle</td><td><a href="/zprobe">Probe</a>, three-point strategy</td><td><a href="#config-three-point">1. Three-point leveling</a></td></tr>
    <tr><td>Map an uneven Cartesian bed</td><td><a href="/zprobe">Probe</a>, rectangular grid</td><td><a href="#config-grid">2. Grid leveling</a></td></tr>
    <tr><td>Calibrate a delta printer and map its bed</td><td><a href="/zprobe">Probe</a>, delta calibration and delta grid</td><td><a href="#config-delta">3. Delta calibration</a></td></tr>
    <tr><td>Home Z by touching the bed with the nozzle</td><td><a href="/endstops">Endstops</a></td><td><a href="#config-home">4. Z homing on the bed</a></td></tr>
    <tr><td>Use the board on a Smoothieboard V1</td><td><a href="/zprobe">Probe</a> (V1)</td><td><a href="#config-v1">5. Smoothieboard V1</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

How the pin name ends decides how Smoothie reads it:

- **`^`** turns the controller&rsquo;s pull-up on. Use it: together with the board&rsquo;s own 47&nbsp;k&Omega; pull-up it makes an unplugged or broken cable read as pressed, so a probing move stops instead of driving the nozzle into the bed.
- **`!`** would invert the reading. Do not use it with this board.

Each controller pin can be claimed by one entry only. Merge the lines into your configuration file, adding to a section that already exists.

### Mounting the sensors {#mounting-fsrs}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="FSR bed mounting">
  <svg viewBox="0 0 1000 410" role="img" aria-labelledby="xb-fsr-bed-t"><title id="xb-fsr-bed-t">Side view of a bed probe: the bed plate rests on three force-sensing resistors, one under each of three corners, each with a small pad on top and a cushion below; when the nozzle touches the bed, the load on the sensors changes and the board triggers.</title><rect x="80" y="300" width="840" height="26" rx="4" fill="#4a5058" stroke="#0d0f12" stroke-width="2"/><text x="500" y="352" text-anchor="middle" font-size="17" fill="#d0d0d0">printer frame or bed carrier</text><rect x="168" y="262" width="64" height="38" rx="4" fill="#2b2f35" stroke="#a9b4c2" stroke-width="1.5"/><rect x="174" y="252" width="52" height="10" fill="#1b1b1b" stroke="#d9b25c" stroke-width="2"/><rect x="186" y="240" width="28" height="12" rx="3" fill="#7d8792"/><path d="M170 300 V320 M230 300 V320" stroke="#a9b4c2" stroke-width="3"/><rect x="768" y="262" width="64" height="38" rx="4" fill="#2b2f35" stroke="#a9b4c2" stroke-width="1.5"/><rect x="774" y="252" width="52" height="10" fill="#1b1b1b" stroke="#d9b25c" stroke-width="2"/><rect x="786" y="240" width="28" height="12" rx="3" fill="#7d8792"/><path d="M770 300 V320 M830 300 V320" stroke="#a9b4c2" stroke-width="3"/><rect x="120" y="212" width="760" height="28" rx="3" fill="#8f9aa6" stroke="#0d0f12" stroke-width="2"/><rect x="120" y="204" width="760" height="8" fill="#d6d6d6"/><path d="M470 60 h60 v70 l-14 34 h-32 l-14 -34z" fill="#c0c6cc" stroke="#0d0f12" stroke-width="2"/><path d="M488 164 h24 l-12 36z" fill="#d9a441" stroke="#0d0f12" stroke-width="2"/><path d="M600 120 V190" stroke="#ffcc33" stroke-width="4"/><path d="M600 200 l-10 -16 h20z" fill="#ffcc33"/><text x="620" y="150" font-size="17" fill="#ffcc33">nozzle touches, bed presses down</text><text x="200" y="196" text-anchor="middle" font-size="16" fill="#d0d0d0">bed plate</text><path d="M230 257 L280 280" stroke="#d9b25c" stroke-width="1.5"/><text x="284" y="288" font-size="15" fill="#d9b25c">FSR1 under a pad</text><path d="M770 257 L720 280" stroke="#d9b25c" stroke-width="1.5"/><text x="716" y="288" text-anchor="end" font-size="15" fill="#d9b25c">FSR2 under a pad</text><text x="500" y="270" text-anchor="middle" font-size="15" fill="#b3b3b3">FSR3 sits behind, under the third corner</text><text x="500" y="390" text-anchor="middle" font-size="15" fill="#b3b3b3">pad: a firm puck smaller than the 12.7 mm active area, so it never presses on the glued rim; a thin rubber layer on top</text></svg>
  </div>
  <figcaption>Side view of a bed resting on its sensors. FSR3 sits under the third corner, behind the plane of the drawing. Illustration, not to scale.</figcaption>
</figure>
{:/nomarkdown}

Put one sensor under each of three points that carry the bed, for example three corners of a Cartesian bed or the three towers of a delta bed. The whole weight of the bed then rests on the sensors, and a nozzle touch changes the load on at least one of them.

- Press on the **active area only**: a firm pad smaller than the 12.7&nbsp;mm round area, centred on it. The FSR&nbsp;402 data sheet and the maker&rsquo;s integration guide warn that pressing on the glued rim changes the response or stops it working.
- A thin rubber layer between pad and sensor evens out the force. Keep the same pads on all three sensors.
- Set the trimmers with the bed in place and at printing temperature: the sensors already carry the bed&rsquo;s weight, and the threshold must sit just above it.
- FSR resistance drifts under a constant load and changes about 10&nbsp;% between rising and falling force (data sheet). Probe slowly and repeat a measurement if it matters.
- Route the FSR leads and the output cable away from motor and heater wires. The board has no cable-tie holes, so anchor the cables to the frame near the board.

### 1. Three-point leveling (Probe module) {#config-three-point}

Wired as in [get started](#get-started). The nozzle is the probe, so the offsets are zero.

```ini
[zprobe]
enable = true               # Use the probe module
probe_pin = PB1^            # FSR board output, G_F pin 3: high while pressed
slow_feedrate = 5           # mm/s probe speed
fast_feedrate = 100         # mm/s moves between points
probe_height = 5            # mm above the bed to start each probe
max_travel = 200            # mm, give up if nothing triggers
leveling = three point      # leveling strategy to use

[three point leveling strategy]
point1 = 100.0,0.0          # first probe point (x,y)
point2 = 200.0,200.0        # second probe point
point3 = 0.0,200.0          # third probe point
home_first = true           # home X and Y before probing
tolerance = 0.03            # mm, smaller differences are ignored
probe_offsets = 0,0,0       # the nozzle is the probe
save_plane = false          # true lets M500 save the measured plane
```

Choose the three points close to the three sensors. `G30` probes once at the current position and reports the height; `G32` probes the three points and tilts the motion to match the bed until a reset or `M561`.

### 2. Grid leveling (Probe module) {#config-grid}

For a bed that is not flat. Same wiring; replace the `leveling` line and the strategy section:

```ini
[zprobe]
leveling = cartesian grid   # instead of three point

[cartesian grid leveling strategy]
x_size = 200                # mm, size of the probed area in X
y_size = 200                # mm, in Y
grid_x_size = 7             # points per row, an odd number
grid_y_size = 7             # points per column
do_home = true              # home before probing
probe_offsets = 0,0,0       # the nozzle is the probe
save = false                # true: load the saved grid at start-up
initial_height = 20         # mm, where to start looking for the bed
```

`G32` probes the grid and turns the compensation on; `M374` saves it to the SD card and `M375` loads it again. Many points mean many touches: check that the bed rests firmly back on its sensors after each one.

### 3. Delta calibration (Probe module) {#config-delta}

On a delta the sensors go under the bed near the three towers.

```ini
[zprobe]
enable = true
probe_pin = PB1^            # FSR board output, G_F pin 3
slow_feedrate = 3           # mm/s
fast_feedrate = 100         # mm/s
probe_height = 3            # mm
leveling = delta grid       # bed map
calibration = delta         # endstop and radius calibration

[delta calibration strategy]
radius = 100                # mm, probe radius
initial_height = 20         # mm, where to start looking for the bed

[delta grid leveling strategy]
radius = 100                # mm, grid radius
size = 7                    # points across, an odd number
do_home = true
save = true                 # load the saved grid at start-up
initial_height = 20
```

`G32` calibrates the endstop trims and the delta radius; `M500` saves the result. `G31` then probes the grid and turns the compensation on.

### 4. Z homing on the bed (Endstops module) {#config-home}

Instead of a Z endstop switch, home Z by lowering the nozzle until it touches the bed. Same wiring; do not also claim the pin in `[zprobe]`.

```ini
[endstops]
minz.enable = true                  # enable this endstop
minz.pin = PB1^                     # FSR board output, G_F pin 3
minz.homing_direction = home_to_min # move down to the bed
minz.homing_position = 0            # Z is 0 where the nozzle touches
minz.axis = Z
minz.max_travel = 200               # mm, give up after this
minz.fast_rate = 5                  # mm/s: keep it slow, the nozzle is the switch
minz.slow_rate = 1                  # mm/s
minz.retract = 3                    # mm, lift after the touch
minz.limit_enable = false           # a hot bed pressed by hand would halt the machine
```

Home X and Y first and move the nozzle over the bed before homing Z, or it may come down outside the bed. Keep `fast_rate` low: the touch must stop the axis before the nozzle presses hard.

### 5. Smoothieboard V1 {#config-v1}

The ribbon sockets do not fit a Smoothieboard V1, so the board is wired to the **Z min** endstop connector through J6 and takes its supply from there.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Smoothieboard V1 wiring">
  <svg viewBox="0 0 1200 820" role="img" aria-labelledby="xb-fsr-v1-t"><title id="xb-fsr-v1-t">Smoothieboard V1: three wires leave the endstop connector J6 of the FSR board, S in blue, G in grey and 5V in orange, and end in a three-way housing plugged into the Z min endstop connector of the Smoothieboard. The ribbon sockets stay empty. Three force-sensing resistors plug into FSR1 to FSR3.</title><image href="/images/extensions/filament-encoder-board/v16/equipment/smoothieboard-v1.png" x="10" y="150" width="560" height="458.64"/><image href="/images/extensions/fsr-breakout-board/v21/fsr-breakout-board-diagram.png" x="640" y="250" width="520" height="420"/><image href="/images/extensions/fsr-breakout-board/v21/equipment/fsr-402-generic.png" x="690" y="30" width="100" height="200"/><text x="740" y="22" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">FSR1</text><path d="M735.5 215 V255 H756.8 V297.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M735.5 215 V255 H756.8 V297.5" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="735.5" cy="215" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="756.8" cy="297.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M744.5 215 V240 H782.2 V297.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M744.5 215 V240 H782.2 V297.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="744.5" cy="215" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="782.2" cy="297.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><image href="/images/extensions/fsr-breakout-board/v21/equipment/fsr-402-generic.png" x="815" y="30" width="100" height="200"/><text x="865" y="22" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">FSR2</text><path d="M860.5 215 V255 H846.8 V297.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M860.5 215 V255 H846.8 V297.5" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="860.5" cy="215" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="846.8" cy="297.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M869.5 215 V240 H872.2 V297.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M869.5 215 V240 H872.2 V297.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="869.5" cy="215" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="872.2" cy="297.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><image href="/images/extensions/fsr-breakout-board/v21/equipment/fsr-402-generic.png" x="965" y="30" width="100" height="200"/><text x="1015" y="22" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">FSR3</text><path d="M1010.5 215 V255 H1006.8 V297.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1010.5 215 V255 H1006.8 V297.5" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="1010.5" cy="215" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1006.8" cy="297.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M1019.5 215 V240 H1032.2 V297.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1019.5 215 V240 H1032.2 V297.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="1019.5" cy="215" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1032.2" cy="297.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><rect x="116.9" y="595.6" width="44.7" height="28" rx="3" fill="#efe7cf" stroke="#0d0f12" stroke-width="2"/><path d="M139.2 595.6 V585.6" stroke="#0d0f12" stroke-width="3"/><path d="M1109.5 479.5 H1165 V762 H128.9 V623.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1109.5 479.5 H1165 V762 H128.9 V623.6" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="1109.5" cy="479.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="128.9" cy="623.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M1109.5 504.9 H1178 V746 H139.2 V623.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1109.5 504.9 H1178 V746 H139.2 V623.6" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="1109.5" cy="504.9" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="139.2" cy="623.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M1109.5 530.3 H1191 V730 H149.6 V623.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1109.5 530.3 H1191 V730 H149.6 V623.6" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><circle cx="1109.5" cy="530.3" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="149.6" cy="623.6" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><text x="171.6" y="617.6" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">to Z MIN</text><text x="220" y="80" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V1</text><text x="220" y="108" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Z min endstop connector</text><text x="1060" y="565" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">J6: S, G, 5V</text><text x="1060" y="588" font-size="18" text-anchor="middle" fill="#ff9f43" stroke="#0d0f12" stroke-width="4" paint-order="stroke">JP16 moved to J6</text><text x="640" y="806" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">housing: S to the signal pin, G to ground, 5V to + of Z MIN, in the order printed on your board</text></svg>
  </div>
  <figcaption>Smoothieboard V1: J6 to the Z min endstop connector, with JP16 moved to J6. S goes to the connector&rsquo;s signal pin, G to its ground pin and 5V to its supply pin, whichever order your board prints them in.</figcaption>
</figure>
{:/nomarkdown}

1. Move **JP16** to J6, as shown under [options](#jp16). Without it the board has no supply.
2. Wire J6 to the Z min connector: S to signal, G to ground, 5V to the supply pin. The V1 endstop supply is 3.3&nbsp;V or 5&nbsp;V depending on its solder jumper SJ2; both work.
3. Configure the probe on that pin. With no ribbon cable, the board&rsquo;s own pull-up has no 3.3&nbsp;V, so the **`^` is required**:

```ini
zprobe.enable              true     # use the probe module
zprobe.probe_pin           1.28^    # Z min connector; no ! because high = pressed
zprobe.slow_feedrate       5        # mm/s
zprobe.fast_feedrate       100      # mm/s
zprobe.probe_height        5        # mm
gamma_min_endstop          nc       # the Z min pin now belongs to the probe
```

The V1 inputs accept 5&nbsp;V, and the output is pulled only to 3.3&nbsp;V by the V1&rsquo;s own pull-up.

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M119</code></td><td>Shows the endstops and the probe pin with its level: 0 at rest, 1 while pressed.</td></tr>
    <tr><td><code>G30</code></td><td>Probes once, straight down, and reports the distance.</td></tr>
    <tr><td><code>G32</code></td><td>Runs the configured leveling (three-point, Cartesian grid) or the delta calibration.</td></tr>
    <tr><td><code>G31</code></td><td>Probes the delta grid.</td></tr>
    <tr><td><code>M670</code></td><td>Shows or changes the probe speeds and heights.</td></tr>
    <tr><td><code>M500</code></td><td>Saves calibration and, where enabled, the plane or grid.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know

- **Probing refuses to start if the probe already reads 1** (&ldquo;ZProbe triggered before move&rdquo;). That means a sensor is set too light, the bed rests unevenly, or a cable is unplugged.
- **An unplugged ribbon cable or J6 cable reads as pressed.** The probe then never moves: check the cable first.
- **An unplugged sensor reads as not pressed.** Its channel stays quiet, so check each CH light with a finger after any rewiring.
- **Extra filtering.** `debounce_ms` in `[zprobe]` adds a firmware debounce.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 270" role="img" aria-labelledby="xb-fsr-how-t"><title id="xb-fsr-how-t">Signal path: each force-sensing resistor forms a divider with a 470 ohm resistor and its trimmer, a filter smooths it, a comparator trips when it falls below half the supply, a fourth comparator combines the three channels, and a small transistor drives the output high when any sensor is pressed.</title><rect x="20" y="60" width="170" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="105.0" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">FSR and trimmer</text><text x="105.0" y="112" text-anchor="middle" font-size="14" fill="#b3b3b3">divider from VCC:</text><text x="105.0" y="132" text-anchor="middle" font-size="14" fill="#b3b3b3">470 Ω + trimmer + FSR</text><rect x="250" y="60" width="170" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="335.0" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Filter</text><text x="335.0" y="112" text-anchor="middle" font-size="14" fill="#b3b3b3">4.7 kΩ and 100 nF</text><text x="335.0" y="132" text-anchor="middle" font-size="14" fill="#b3b3b3">about 0.5 ms</text><rect x="480" y="60" width="170" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="565.0" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Comparator ×3</text><text x="565.0" y="112" text-anchor="middle" font-size="14" fill="#b3b3b3">trips below half VCC</text><text x="565.0" y="132" text-anchor="middle" font-size="14" fill="#b3b3b3">small hysteresis</text><rect x="710" y="60" width="115" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="767.5" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">OR stage</text><text x="767.5" y="112" text-anchor="middle" font-size="14" fill="#b3b3b3">4th comparator</text><text x="767.5" y="132" text-anchor="middle" font-size="14" fill="#b3b3b3">any channel</text><rect x="885" y="60" width="110" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="940.0" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Output</text><text x="940.0" y="112" text-anchor="middle" font-size="14" fill="#b3b3b3">BSS138, 220 Ω</text><text x="940.0" y="132" text-anchor="middle" font-size="14" fill="#b3b3b3">high = pressed</text><path d="M190 115H242" stroke="#5fb3ff" stroke-width="3"/><path d="M250 115l-10 -6v12z" fill="#5fb3ff"/><path d="M420 115H472" stroke="#5fb3ff" stroke-width="3"/><path d="M480 115l-10 -6v12z" fill="#5fb3ff"/><path d="M650 115H702" stroke="#5fb3ff" stroke-width="3"/><path d="M710 115l-10 -6v12z" fill="#5fb3ff"/><path d="M825 115H877" stroke="#5fb3ff" stroke-width="3"/><path d="M885 115l-10 -6v12z" fill="#5fb3ff"/><text x="565" y="210" text-anchor="middle" font-size="14" fill="#5fb3ff">blue CH light per channel</text><text x="940" y="210" text-anchor="middle" font-size="14" fill="#5fb3ff">blue OUT light</text><text x="500" y="250" text-anchor="middle" font-size="14" fill="#b3b3b3">three identical channels feed one OR stage; one output for the controller</text></svg>
  </div>
  <figcaption>The signal path, from three sensors to one output.</figcaption>
</figure>
{:/nomarkdown}

Each sensor forms a voltage divider with a 470&nbsp;&Omega; resistor and its 0 to 5&nbsp;k&Omega; trimmer, fed from the board supply VCC. An FSR at rest has more than 10&nbsp;M&Omega;, so its channel input sits close to VCC; pressing it lowers its resistance and pulls the input down. A 4.7&nbsp;k&Omega; resistor and 100&nbsp;nF capacitor smooth the signal.

A comparator compares it with half of VCC, from two 10&nbsp;k&Omega; resistors. When the input falls below, the channel triggers and its blue light comes on. A 470&nbsp;k&Omega; feedback resistor adds a small hysteresis, about 33&nbsp;mV (simulated), so a slow press does not flicker. Because the input and the reference both come from VCC, the trip point does not change with the supply voltage.

The fourth comparator adds the three channels together through 100&nbsp;k&Omega; resistors and trips as soon as one of them is triggered. It switches off the output transistor, and the output rises to 3.3&nbsp;V through the pull-up; the OUT light comes on. At rest the transistor holds the output low. An empty FSR connector reads as a sensor at rest, so a missing sensor never triggers.

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-green"></span>PWR</th><th><span class="xb-led xb-led-blue"></span>CH1, CH2, CH3</th><th><span class="xb-led xb-led-blue"></span>OUT</th></tr></thead><tbody><tr><th>Where</th><td>Left end of the light line, above Y IN</td><td>Middle of the line, in sensor order</td><td>Right end of the line</td></tr><tr><th>Lit means</th><td>The board has its supply (VCC)</td><td>That sensor is pressed past its threshold</td><td>The output is high: Smoothie sees a press</td></tr><tr><th>Dark means</th><td>No supply: check the cable and JP16</td><td>Not pressed, no sensor, or its link is cut</td><td>No sensor is pressed, or its link is cut</td></tr><tr><th>Turn off by cutting</th><td>JP10</td><td>JP11, JP12, JP13</td><td>JP14</td></tr></tbody></table></div>
{:/nomarkdown}

## Options {#options}

All solder links are on the back of the board, printed beside their pads. A [render of the back](/images/extensions/fsr-breakout-board/v21/fsr-breakout-board-back.png) shows where they are. The back also reads SHIPPED: JP16 3V3, ALL LINKS CLOSED.

### Supply selector JP16 {#jp16}

JP16 chooses where the board&rsquo;s supply VCC comes from. Seen from the back, its three pads are **J6 5V** (left), **VCC** (middle) and **3V3** (right, under a small triangle). The back prints 3V3 and J6 beside the two end pads. It is delivered with VCC joined to 3V3 by a thin copper bridge.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Supply selector JP16">
  <svg viewBox="0 0 1000 220" role="img" aria-labelledby="xb-fsr-jp16-t"><title id="xb-fsr-jp16-t">Supply selector JP16 seen from the back of the board: three pads, J6 5V on the left, VCC in the middle and 3V3 on the right under a small triangle. As delivered a copper bridge joins VCC to 3V3. To power the board from J6, cut that bridge and join VCC to the J6 pad with solder.</title><text x="250" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">As delivered: 3.3 V from Y IN</text><rect x="130" y="70" width="60" height="80" rx="6" fill="#c9a14a"/><rect x="220" y="70" width="60" height="80" rx="6" fill="#c9a14a"/><rect x="310" y="70" width="60" height="80" rx="6" fill="#c9a14a"/><rect x="280" y="102" width="30" height="16" fill="#c9a14a"/><text x="160" y="180" text-anchor="middle" font-size="16" fill="#ff9f43">J6 5V</text><text x="250" y="180" text-anchor="middle" font-size="14" fill="#b3b3b3">VCC</text><text x="340" y="180" text-anchor="middle" font-size="16" fill="#ff5d5d">3V3 &#9660;</text><text x="750" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Changed: supply from J6</text><rect x="630" y="70" width="60" height="80" rx="6" fill="#c9a14a"/><rect x="720" y="70" width="60" height="80" rx="6" fill="#c9a14a"/><rect x="810" y="70" width="60" height="80" rx="6" fill="#c9a14a"/><path d="M795 96V124" stroke="#ff5d5d" stroke-width="3"/><ellipse cx="705" cy="110" rx="26" ry="22" fill="#d9d9d9"/><text x="795" y="210" text-anchor="middle" font-size="13" fill="#ff5d5d">bridge cut</text><text x="705" y="210" text-anchor="middle" font-size="13" fill="#d9d9d9">solder blob</text><text x="660" y="180" text-anchor="middle" font-size="16" fill="#ff9f43">J6 5V</text><text x="750" y="180" text-anchor="middle" font-size="14" fill="#b3b3b3">VCC</text><text x="840" y="180" text-anchor="middle" font-size="16" fill="#ff5d5d">3V3 &#9660;</text></svg>
  </div>
  <figcaption>JP16 seen from the back of the board, enlarged. Change it only with all power off.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>JP16</th><th>Supply</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>VCC joined to <b>3V3</b> (as delivered)</td><td>3.3&nbsp;V from Y IN pin 1</td><td>Smoothieboard V2 with the ribbon cable</td></tr>
    <tr><td>Bridge cut, VCC soldered to <b>J6 5V</b></td><td>3.0 to 5.5&nbsp;V from J6 pin 3</td><td>Smoothieboard V1 or another controller&rsquo;s endstop connector</td></tr>
    <tr><td>Bridge cut, nothing soldered</td><td>None</td><td>The board does not work</td></tr>
    <tr><td>All three joined</td><td>Never: this joins the controller&rsquo;s 3.3&nbsp;V to the J6 supply</td><td>Never</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Cut the bridge with a sharp knife, then check with a meter that VCC no longer connects to 3V3 before you add solder on the J6 side.

### Output pull-up SJ1

SJ1, printed PULLUP, connects the 47&nbsp;k&Omega; output pull-up to the 3.3&nbsp;V of Y IN. It is closed as delivered. With the J6 supply and no ribbon cable that 3.3&nbsp;V is absent and the pull-up does nothing, which is why the V1 example needs `^`. Cut SJ1 only if your controller must see no pull-up from the board.

### Chain links JP4 to JP9

Each link joins Y IN pin 4 to 9 to Y CHAIN pin 3 to 8. All are closed as delivered. Cut one to keep that controller pin away from the chained board. The back reads CHAIN P4-9 &gt; P3-8.

### Light links JP10 to JP14

Each light has a link, closed as delivered; the back reads LED OFF: CUT. JP10 is PWR, JP11 to JP13 are CH1 to CH3 and JP14 is OUT. The board works the same with its lights off.

### Test pads

The back has round pads for **VCC**, **GND** (two), the **output** (ENDSTOP) and the three **sensor inputs**, one at the centre of each trimmer. Measure a sensor input while you press: it falls as the force rises.

## Chaining a second board {#chaining}

Y CHAIN passes power and the six controller pins this board does not use to a second board, **each moved down one place**: the next board finds the controller&rsquo;s pin 4 on its own pin 3, and so on. Its pin 9 has nothing. This way the next board&rsquo;s most important input, on pin 3, gets a free controller pin.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chain contact map">
  <svg viewBox="0 0 1000 490" role="img" aria-labelledby="xb-fsr-chain-t"><title id="xb-fsr-chain-t">Contact map from Y IN to Y CHAIN: pins 1, 2 and 10 pass straight through; Y IN pin 3 carries this board&#8217;s output and stops here; Y IN pins 4 to 9 leave on Y CHAIN pins 3 to 8 through links JP4 to JP9; Y CHAIN pin 9 is not connected.</title><text x="250" y="40" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea">Y IN (from the controller)</text><text x="750" y="40" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea">Y CHAIN (to the next board)</text><rect x="234" y="56" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">1</text><text x="220" y="75" text-anchor="end" font-size="15" fill="#d0d0d0">3.3 V</text><rect x="734" y="56" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">1</text><text x="780" y="75" text-anchor="start" font-size="15" fill="#d0d0d0">3.3 V</text><rect x="234" y="96" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="115" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">2</text><text x="220" y="115" text-anchor="end" font-size="15" fill="#d0d0d0">5 V</text><rect x="734" y="96" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="115" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">2</text><text x="780" y="115" text-anchor="start" font-size="15" fill="#d0d0d0">5 V</text><rect x="234" y="136" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="155" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">3</text><text x="220" y="155" text-anchor="end" font-size="15" fill="#d0d0d0">ENDSTOP</text><rect x="734" y="136" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="155" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">3</text><text x="780" y="155" text-anchor="start" font-size="15" fill="#d0d0d0">host pin 4</text><rect x="234" y="176" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="195" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">4</text><text x="220" y="195" text-anchor="end" font-size="15" fill="#d0d0d0">G_F pin 4</text><rect x="734" y="176" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="195" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">4</text><text x="780" y="195" text-anchor="start" font-size="15" fill="#d0d0d0">host pin 5</text><rect x="234" y="216" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="235" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">5</text><text x="220" y="235" text-anchor="end" font-size="15" fill="#d0d0d0">pin 5</text><rect x="734" y="216" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="235" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">5</text><text x="780" y="235" text-anchor="start" font-size="15" fill="#d0d0d0">host pin 6</text><rect x="234" y="256" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="275" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">6</text><text x="220" y="275" text-anchor="end" font-size="15" fill="#d0d0d0">pin 6</text><rect x="734" y="256" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="275" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">6</text><text x="780" y="275" text-anchor="start" font-size="15" fill="#d0d0d0">host pin 7</text><rect x="234" y="296" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="315" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">7</text><text x="220" y="315" text-anchor="end" font-size="15" fill="#d0d0d0">pin 7</text><rect x="734" y="296" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="315" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">7</text><text x="780" y="315" text-anchor="start" font-size="15" fill="#d0d0d0">host pin 8</text><rect x="234" y="336" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="355" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">8</text><text x="220" y="355" text-anchor="end" font-size="15" fill="#d0d0d0">pin 8</text><rect x="734" y="336" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="355" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">8</text><text x="780" y="355" text-anchor="start" font-size="15" fill="#d0d0d0">host pin 9</text><rect x="234" y="376" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="395" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">9</text><text x="220" y="395" text-anchor="end" font-size="15" fill="#d0d0d0">pin 9</text><rect x="734" y="376" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="395" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">9</text><text x="780" y="395" text-anchor="start" font-size="15" fill="#b3b3b3">not connected</text><rect x="234" y="416" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="435" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">10</text><text x="220" y="435" text-anchor="end" font-size="15" fill="#d0d0d0">GND</text><rect x="734" y="416" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="435" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">10</text><text x="780" y="435" text-anchor="start" font-size="15" fill="#d0d0d0">GND</text><path d="M266 70 C450 70 550 70 734 70" fill="none" stroke="#ff5d5d" stroke-width="3"/><path d="M266 110 C450 110 550 110 734 110" fill="none" stroke="#ff9f43" stroke-width="3"/><path d="M266 430 C450 430 550 430 734 430" fill="none" stroke="#939393" stroke-width="3"/><path d="M266 190 C450 190 550 150 734 150" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M266 230 C450 230 550 190 734 190" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M266 270 C450 270 550 230 734 230" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M266 310 C450 310 550 270 734 270" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M266 350 C450 350 550 310 734 310" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M266 390 C450 390 550 350 734 350" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M266 150 H370" stroke="#5fb3ff" stroke-width="3"/><circle cx="370" cy="150" r="5" fill="#5fb3ff"/><text x="380" y="140" font-size="14" fill="#5fb3ff">this board&#8217;s output</text><text x="500" y="478" text-anchor="middle" font-size="14" fill="#b3b3b3">blue: through links JP4 to JP9 on the back, closed as delivered</text></svg>
  </div>
  <figcaption>Contact map from Y IN to Y CHAIN. Pins 1, 2 and 10 pass straight through; pin 3 stops at this board.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>What</th><th>Arrives on Y IN</th><th>Leaves on Y CHAIN</th><th>Prime pin with header G_F</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V</td><td>Pin 1</td><td>Pin 1</td><td>3.3 V</td></tr>
    <tr><td>5&nbsp;V</td><td>Pin 2</td><td>Pin 2</td><td>5 V</td></tr>
    <tr><td>This board&rsquo;s output</td><td>Pin 3</td><td>Not passed on</td><td><code>PB1</code></td></tr>
    <tr><td>Controller pins</td><td>Pins 4, 5, 6, 7, 8, 9</td><td>Pins 3, 4, 5, 6, 7, 8 (through JP4 to JP9)</td><td><code>PJ4</code>, <code>PA4</code>, <code>PG0</code>, <code>PJ3</code>, <code>PG1</code>, <code>PJ2</code></td></tr>
    <tr><td>Nothing</td><td>—</td><td>Pin 9</td><td>—</td></tr>
    <tr><td>Ground</td><td>Pin 10</td><td>Pin 10</td><td>GND</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

**Example: endstop switches behind the FSR board.** Plug an [Endstop inputs (basic)](/extensions/endstop-inputs-basic) board into Y CHAIN, for the X and Y homing switches.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chained boards">
  <svg viewBox="0 0 1200 740" role="img" aria-labelledby="xb-fsr-chainset-t"><title id="xb-fsr-chainset-t">Chaining: a ribbon joins Prime header G_F to Y IN of the FSR board, and a second ribbon joins Y CHAIN of the FSR board to INPUT of an Endstop inputs (basic) board.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="200" width="380" height="380"/><image href="/images/extensions/fsr-breakout-board/v21/fsr-breakout-board-diagram.png" x="470" y="60" width="364" height="294"/><path d="M191.6 407.4 H430 V400 H595.6 V324.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M191.6 407.4 H430 V400 H595.6 V324.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><image href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-diagram.png" x="700" y="420" width="474" height="234"/><path d="M707.7 324.2 V390 H660 V690 H885.8 V625.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M707.7 324.2 V390 H660 V690 H885.8 V625.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><text x="200" y="610" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="652" y="40" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">FSR breakout board</text><text x="937" y="410" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Endstop inputs (basic)</text><text x="560" y="385" font-size="19" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_F to Y IN</text><text x="670" y="720" font-size="19" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Y CHAIN to INPUT</text></svg>
  </div>
  <figcaption>The FSR board on G_F, with an Endstop inputs (basic) board on its Y CHAIN socket.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Endstop board input</th><th>Its INPUT pin</th><th>Prime pin</th></tr></thead>
  <tbody>
    <tr><td>INP0</td><td>3</td><td><code>PJ4</code></td></tr>
    <tr><td>INP1</td><td>4</td><td><code>PA4</code> (not 5&nbsp;V tolerant)</td></tr>
    <tr><td>INP2</td><td>5</td><td><code>PG0</code></td></tr>
    <tr><td>INP3</td><td>6</td><td><code>PJ3</code></td></tr>
    <tr><td>INP4</td><td>7</td><td><code>PG1</code> (not 5&nbsp;V tolerant)</td></tr>
    <tr><td>INP5</td><td>8</td><td><code>PJ2</code></td></tr>
    <tr><td>INP6</td><td>9</td><td>None: not usable behind this board</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

So with the switch wiring of that board&rsquo;s [homing example](/extensions/endstop-inputs-basic#config-homing), X on INP0 is `minx.pin = PJ4^` and Y on INP1 is `miny.pin = PA4^`, while this board stays the probe on `PB1^`. Both boards draw their supply from the same 3.3&nbsp;V and 5&nbsp;V pins of G_F.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>No light at all</td><td>No supply: the cable is on the wrong header or the wrong way round, or JP16 does not match your wiring.</td><td>Check the ribbon is on Y IN, pin 1 to pin 1; on V1, check JP16 is moved to J6 and the 5V wire.</td></tr>
    <tr><td>A CH light stays on with nothing pressed</td><td>Its threshold is set below the load already on the sensor, often the bed&rsquo;s weight.</td><td>Turn its trimmer back until the light goes out, with the bed in place.</td></tr>
    <tr><td>A CH light never comes on</td><td>The threshold needs more force than you press with, the sensor or its lead is broken, or JP11 to JP13 is cut.</td><td>Turn the trimmer the other way; measure the sensor input test pad while pressing.</td></tr>
    <tr><td>OUT lights but <code>M119</code> stays 0</td><td>The output does not reach the configured pin: wrong pin name, or the cable is on another header.</td><td>Check the header and the pin name; measure the output test pad.</td></tr>
    <tr><td><code>M119</code> reads 1 all the time</td><td><code>!</code> is set, a cable is unplugged (reads as pressed), or a channel is triggered.</td><td>Remove <code>!</code>; check the cable and that every CH light is dark at rest.</td></tr>
    <tr><td>&ldquo;ZProbe triggered before move&rdquo;</td><td>The probe reads pressed before probing starts.</td><td>As above; let the bed settle after a move and check the thresholds.</td></tr>
    <tr><td>Probing results vary</td><td>The pads are not centred, the bed rocks, or the sensors drift under load.</td><td>Centre the pads, probe slowly, and repeat at printing temperature.</td></tr>
    <tr><td>False triggers while printing</td><td>Vibration or a heavy travel move shifts the load on a sensor.</td><td>Use the probe only for probing; raise the thresholds a little; set <code>debounce_ms</code>.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include the text printed on your board, the JP16 setting, which lights are on at rest and while pressed, and what `M119` replies.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/fsr-breakout-board/v21/fsr-breakout-board-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram of revision v21</td></tr>
    <tr><td><a href="/images/extensions/fsr-breakout-board/v21/fsr-breakout-board-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and, where chosen, the manufacturer part number</td></tr>
    <tr><td><a href="/images/extensions/fsr-breakout-board/v21/fsr-breakout-board-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/fsr-breakout-board/v21/fsr-breakout-board-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
    <tr><td><a href="/images/extensions/fsr-breakout-board/v21/fsr-breakout-board-isometric.png">Perspective view (PNG)</a></td><td>A render of the assembled board</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Positions are hole centres in millimetres from the corner marked 0, 0, seen from the component side. The four holes take M3 screws; the small locating holes of the two ten-pin sockets are not shown. The board has no cable-tie holes.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-fsr-mount-t">
  <title id="xb-fsr-mount-t">Mounting drawing of the FSR breakout board, component side: outline 50 by 40 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="267.5" y="78.0" width="425.0" height="340.0" rx="8.5" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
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
  <figcaption>Board outline 50 × 40&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>45.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>35.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>45.00</td><td>35.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Values at a 3.3&nbsp;V supply unless stated. Nothing here has been measured on a real board.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply VCC</td><td>JP16 at 3V3</td><td>—</td><td>3.3&nbsp;V</td><td>—</td><td>From Y IN pin 1</td></tr>
    <tr><td>Supply VCC</td><td>JP16 at J6</td><td>3.0&nbsp;V</td><td>—</td><td>5.5&nbsp;V</td><td>Range simulated for the lights; the LMV339 works from 2.7&nbsp;V (data sheet)</td></tr>
    <tr><td>Comparator reference</td><td>Each channel, output released / sinking</td><td>1.634&nbsp;V</td><td>—</td><td>1.667&nbsp;V</td><td>Simulated at 3.3&nbsp;V; hysteresis 33&nbsp;mV</td></tr>
    <tr><td>Trigger resistance</td><td>FSR, trimmer at 0 / at 5&nbsp;k&Omega;</td><td>about 0.5&nbsp;k&Omega;</td><td>—</td><td>about 5.5&nbsp;k&Omega;</td><td>Calculated from the divider and the reference; trimmer tolerance not included</td></tr>
    <tr><td>FSR at rest</td><td>FSR&nbsp;402</td><td>10&nbsp;M&Omega;</td><td>—</td><td>—</td><td>Data sheet; far above any threshold</td></tr>
    <tr><td>Sensor current</td><td>One channel, FSR fully pressed</td><td>—</td><td>—</td><td>7&nbsp;mA</td><td>Calculated: 3.3&nbsp;V over 470&nbsp;&Omega;, trimmer at 0 (about 11.7&nbsp;mA at 5.5&nbsp;V)</td></tr>
    <tr><td>Filter time constant</td><td>Each channel</td><td>—</td><td>0.47&nbsp;ms</td><td>—</td><td>Calculated, 4.7&nbsp;k&Omega; and 100&nbsp;nF</td></tr>
    <tr><td>Output high</td><td>Y IN pin 3, J6 pin 1</td><td>—</td><td>3.3&nbsp;V</td><td>3.3&nbsp;V</td><td>47&nbsp;k&Omega; to 3.3&nbsp;V (SJ1) and the controller pull-up</td></tr>
    <tr><td>Output low</td><td>Y IN pin 3, J6 pin 1</td><td><b>Open</b></td><td>—</td><td><b>Open</b></td><td>BSS138 through 220&nbsp;&Omega;; not simulated at the lowest supply</td></tr>
    <tr><td>Blue light current</td><td>Each blue light, lit</td><td>1.43&nbsp;mA</td><td>2.24&nbsp;mA</td><td>8.46&nbsp;mA</td><td>Simulated at 3.0, 3.3 and 5.5&nbsp;V, 330&nbsp;&Omega;</td></tr>
    <tr><td>Green light current</td><td>PWR</td><td><b>Open</b></td><td>—</td><td><b>Open</b></td><td>330&nbsp;&Omega;; not simulated</td></tr>
    <tr><td>Operating temperature</td><td>Board</td><td><b>Open</b></td><td>—</td><td><b>Open</b></td><td>Not established; the FSR&nbsp;402 is rated &minus;30 to +70&nbsp;&deg;C (data sheet)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These limits apply to the individual parts. Use the operating values in the table above when wiring the board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>FSR and J6 pins</td><td>Voltage to ground</td><td>5.5&nbsp;V (stand-off voltage of the protection diode array, data sheet)</td></tr>
    <tr><td>Supply VCC</td><td>Voltage</td><td>5.5&nbsp;V (top of the range used in the design)</td></tr>
    <tr><td>3.3&nbsp;V and 5&nbsp;V to Y CHAIN</td><td>Current</td><td><b>Open</b>: not fused</td></tr>
    <tr><td>FSR and J6 pins</td><td>Static discharge and surge</td><td><b>Open</b>: protection fitted, board not tested</td></tr>
    <tr><td>Resistors, lights, transistors</td><td>Power and current</td><td><b>Open</b></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

Two parts of the circuit were simulated in ngspice: the blue light current over the supply range, and the comparator reference with its hysteresis. These are not measurements.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Check</th><th>Result</th><th>Accepted range</th></tr></thead>
  <tbody>
    <tr><td>Blue light current at 3.0&nbsp;V (lowest supply)</td><td>1.43&nbsp;mA</td><td>0.5 to 20&nbsp;mA</td></tr>
    <tr><td>Blue light current at 3.3&nbsp;V (ribbon supply)</td><td>2.24&nbsp;mA</td><td>0.5 to 20&nbsp;mA</td></tr>
    <tr><td>Blue light current at 5.5&nbsp;V (highest supply)</td><td>8.46&nbsp;mA</td><td>up to 10&nbsp;mA</td></tr>
    <tr><td>Reference, output released</td><td>1.667&nbsp;V</td><td>1.5 to 1.8&nbsp;V</td></tr>
    <tr><td>Reference, output sinking</td><td>1.634&nbsp;V</td><td>1.5 to 1.8&nbsp;V</td></tr>
    <tr><td>Hysteresis at the comparator input</td><td>33&nbsp;mV</td><td>at least 10&nbsp;mV</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated or measured: the output low level at the lowest supply, behaviour when only part of the board has power, real FSR force curves, static discharge, the fit to real controllers and the brightness of the lights.

## Appendix: datasheets {#datasheets}

The first page of each important part&rsquo;s datasheet. Click a page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/fsr-breakout-board/datasheets/lmv339.pdf"><img src="/images/extensions/fsr-breakout-board/datasheets/lmv339-page1.png" alt="First page of the LMV339 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/fsr-breakout-board/datasheets/lmv339.pdf">LMV331 Single, LMV393 Dual, LMV339 Quad General-Purpose Low-Voltage Comparators</a> — Texas Instruments, 44 pages.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/fsr-breakout-board/datasheets/fsr402.pdf"><img src="/images/extensions/fsr-breakout-board/datasheets/fsr402-page1.png" alt="First page of the FSR 402 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/fsr-breakout-board/datasheets/fsr402.pdf">FSR 400 Series Round Force Sensing Resistor (FSR 402 data sheet)</a> — Interlink Electronics, 4 pages.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/fsr-breakout-board/datasheets/tpd4e1u06.pdf"><img src="/images/extensions/fsr-breakout-board/datasheets/tpd4e1u06-page1.png" alt="First page of the TPD4E1U06 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/fsr-breakout-board/datasheets/tpd4e1u06.pdf">TPD4E1U06 Quad-Channel, High-Speed ESD Protection Device</a> — Texas Instruments, 23 pages.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/fsr-breakout-board/datasheets/bss138.pdf"><img src="/images/extensions/fsr-breakout-board/datasheets/bss138-page1.png" alt="First page of the BSS138 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/fsr-breakout-board/datasheets/bss138.pdf">BSS138 N-Channel Logic Level Enhancement Mode Field Effect Transistor</a> — onsemi, 8 pages.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/fsr-breakout-board/datasheets/bourns-3314.pdf"><img src="/images/extensions/fsr-breakout-board/datasheets/bourns-3314-page1.png" alt="First page of the Bourns 3314 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/fsr-breakout-board/datasheets/bourns-3314.pdf">3314 4 mm Square Trimpot Trimming Potentiometer</a> — Bourns, 7 pages.</figcaption>
</figure>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
