---
layout: default
title: "Inductive proximity sensor adapter"
description: "Connects a 6 to 36 V inductive proximity sensor (NPN, PNP, two-wire or four-wire) to a Smoothieboard endstop or probe input through optocouplers: wiring with real boards, homing, limit, probe, chaining and V1 examples, lights, pinout, limits and files."
permalink: /extensions/inductive-proximity-sensor-adapter
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Inputs</p>
    <span id="inductive-proximity-sensor-adapter"></span>
    <p class="xb-lead">Industrial inductive proximity sensors run from 6 to 36&nbsp;V and switch that voltage; a controller input takes 3.3&nbsp;V. This board sits between the two. The sensor and its supply go on 5&nbsp;mm screw terminals; three optocouplers carry the sensor&rsquo;s state across to the controller side, where an open-drain transistor gives Smoothieware an ordinary endstop signal. NPN, PNP, two-wire and four-wire sensors all fit the same terminal. It plugs into a Smoothieboard V2 with one ten-way ribbon cable and passes the unused header pins on to a second board; a 3-pin S&nbsp;G&nbsp;5V header connects it to a Smoothieboard V1 endstop connector.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-diagram.png" alt="Top view of the inductive proximity sensor adapter: the Y IN and CHAIN ribbon sockets and a 3-pin S G 5V header along the top edge, three optocouplers across the middle between the printed words HOST and FIELD, a column of six lights on the right edge (5V, TRIG, FIELD, FAULT, OV, REV), a green four-way SENSOR terminal and a green two-way POWER terminal on the bottom edge with 2.54 mm rows behind them, and a mounting hole in each corner.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>6 to 34&nbsp;V</b><span>sensor supply on POWER; the sensor gets it through an eFuse</span></div>
  <div class="xb-stat"><b>NPN · PNP</b><span>and two- or four-wire sensors, no solder link to set</span></div>
  <div class="xb-stat"><b>High</b><span>when the sensor sees metal: triggered, no <code>!</code> needed</span></div>
  <div class="xb-stat"><b>6</b><span>lights: 5V, TRIG, FIELD, FAULT, OV, REV</span></div>
  <div class="xb-stat"><b>2 + 1</b><span>ribbon sockets and a 3-pin endstop header</span></div>
  <div class="xb-stat"><b>68 × 48</b><span>millimetres, four M3 holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>A fault reads as &ldquo;sensor triggered&rdquo;.</b> A missing sensor supply, a blown or switched-off eFuse and an unplugged ribbon cable all let the signal go high, the same as metal in front of the sensor. For homing, limits and probing that is the safe side: the move stops. The board is not a safety interlock, and the optocouplers separate the two sides for noise, not as a safety barrier against mains.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Never connect the sensor supply to the controller side.</b> The 6 to 34&nbsp;V supply goes only on the POWER terminal and the sensor only on SENSOR. The S, G and 5V pins and the ribbon sockets carry the controller&rsquo;s own 3.3&nbsp;V and 5&nbsp;V and must never see the sensor voltage.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Sensors</td><td>Inductive (or capacitive) proximity sensors with a switched output, 6 to 34&nbsp;V supply: three-wire NPN or PNP, two-wire, or four-wire with two outputs (one used). The sensor takes its supply from the board&rsquo;s SENSOR +V contact</td></tr>
    <tr><td>Sensor inputs</td><td>Two contacts on SENSOR: <b>NPN</b> for a sensor that pulls its output to 0V, <b>PNP</b> for one that drives it to +V. Each feeds a <a href="/images/extensions/inductive-proximity-sensor-adapter/datasheets/tlp291.pdf">TLP291</a> optocoupler through a current limiter: 1.9 to 3.2&nbsp;mA from 6 to 36&nbsp;V (simulated). A sensor on the wrong contact simply never triggers</td></tr>
    <tr><td>Output</td><td>One signal, S. <b>High while the sensor sees metal</b>, low otherwise. Open drain: a <a href="/images/extensions/inductive-proximity-sensor-adapter/datasheets/bss138bk.pdf">BSS138BK</a> transistor pulls it low through 100&nbsp;&Omega;; the high level comes from the controller&rsquo;s pull-up. 10&nbsp;nF to ground and a <a href="/images/extensions/inductive-proximity-sensor-adapter/datasheets/pesd5v0s1ba.pdf">PESD5V0S1BA</a> static protection diode on the line</td></tr>
    <tr><td>Signal levels</td><td>0.034&nbsp;V idle and 3.3&nbsp;V triggered with a 10&nbsp;k&Omega; pull-up to 3.3&nbsp;V; rise to half in 0.07&nbsp;ms (simulated). 0.47&nbsp;V idle on a Smoothieboard V1 input (simulated)</td></tr>
    <tr><td>Sensor supply protection</td><td><a href="/images/extensions/inductive-proximity-sensor-adapter/datasheets/tps2660.pdf">TPS26600</a> eFuse: off below about 5.7&nbsp;V and above about 35&nbsp;V, current limit about 0.2&nbsp;A, reverse polarity blocked to &minus;60&nbsp;V. An SMAJ36A surge diode on the input</td></tr>
    <tr><td>Normally open or closed</td><td>Solder link SJ1 on the back. As delivered (pads 1&ndash;2, <b>NO</b>) the signal goes high when the sensor output switches on; on pads 2&ndash;3 (<b>NC</b>) it goes high when the output switches off, for normally closed sensors</td></tr>
    <tr><td>Lights</td><td>Controller side: red 5V, blue TRIG. Sensor side: yellow FIELD, red FAULT, red OV, blinking red REV. Each has a cut link on the back</td></tr>
    <tr><td>Controller connectors</td><td>Y IN and CHAIN, side by side on the top edge, 2×5 at 1.27&nbsp;mm (Gadgeteer type Y). The signal is on pin 3 of Y IN; pins 4 to 9 move down one place to pins 3 to 8 of CHAIN. A 3-pin 2.54&nbsp;mm header S&nbsp;G&nbsp;5V for Smoothieboard V1 and other controllers</td></tr>
    <tr><td>Sensor-side connectors</td><td>SENSOR: 5.00&nbsp;mm four-way screw terminal (+V, NPN, PNP, 0V). POWER: 5.00&nbsp;mm two-way screw terminal (+V, 0V). Both on the bottom edge, wires entering from outside the board, each with a 2.54&nbsp;mm row behind it in the same order</td></tr>
    <tr><td>Solder links (back)</td><td>SJ1 NO/NC; JP4 to JP9 chain links; JP10 to JP15 light links. All closed as delivered, SJ1 on 1&ndash;2</td></tr>
    <tr><td>Test points</td><td>Six pads on the back: GND, +5V, SIG on the controller side; VIN_RAW, VF, GF on the sensor side</td></tr>
    <tr><td>Size</td><td>68 × 48&nbsp;mm, two copper layers, four M3 holes on a 60 × 40&nbsp;mm rectangle. No cable-tie holes: anchor the cables to the machine</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> with Smoothieware V2 (ribbon cable, any header); Smoothieboard V1 (S&nbsp;G&nbsp;5V header to an endstop connector), through the <a href="/endstops">endstops</a> and <a href="/zprobe">probe</a> modules</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the ribbon sockets at the top. The controller side (HOST) is the top part of the board, the sensor side (FIELD) the bottom part; only the three optocouplers cross between them. The solder links and test pads are on the back; they are shown under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-diagram.png" alt="Top view of the inductive proximity sensor adapter with fourteen numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:25.0%;top:8.4%">1<span class="xb-pop"><b>Controller socket Y IN (J1)</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. It brings 3.3 V and 5 V in and takes the signal to the controller on pin 3. <i>Printed Y IN under it. Pin 1 is the inner left contact, by the small triangle.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:46.4%;top:8.4%">2<span class="xb-pop"><b>Chain socket CHAIN (J2)</b> — for a second board. It passes power and the six controller pins this board does not use, each moved down one place. <i>Printed CHAIN under it.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:65.0%;top:7.8%">3<span class="xb-pop"><b>Endstop header S G 5V (J5)</b> — three 2.54 mm pins for a Smoothieboard V1 endstop connector or another controller: S is the same signal as Y IN pin 3, G the controller ground, 5V the controller-side supply (3.3 or 5 V). <i>S G 5V printed under it, S on the left.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:61.4%;top:21.6%">4<span class="xb-pop"><b>Output stage</b> — the BSS138BK transistor that holds the signal low while the sensor is idle, with its 100 Ω series resistor, 10 nF filter capacitor and static protection diode to its right, and the NC inverter transistor, the NO/NC link SJ1 (on the back) and the transistor that drives the TRIG light.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-5" style="left:96.0%;top:25.0%">5<span class="xb-pop"><b>Controller-side lights</b> — red 5V, lit while the controller side has its supply, and blue TRIG, lit while the signal is high (triggered). <i>5V and TRIG printed to their left.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-6" style="left:18.6%;top:38.0%">6<span class="xb-pop"><b>NPN optocoupler (U1)</b> — a TLP291 that lights when an NPN sensor pulls the NPN contact to 0V. Its current limiter (two small transistors and a blocking diode) sits below it.</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:31.4%;top:38.0%">7<span class="xb-pop"><b>PNP optocoupler (U2)</b> — a TLP291 that lights when a PNP or two-wire sensor drives the PNP contact up to +V. Its own current limiter sits below it.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:44.3%;top:38.0%">8<span class="xb-pop"><b>Supply optocoupler (U3)</b> — a TLP291 that tells the controller side that the sensor supply is present. Without it the signal reads triggered.</span></a>
      <a class="xb-mk" href="#tour-9" style="left:62.1%;top:55.0%">9<span class="xb-pop"><b>Sensor supply eFuse (U4)</b> — a TPS26600 between POWER and the sensor: it limits the current to about 0.2 A, switches off below about 5.7 V and above about 35 V, and blocks a reversed supply. The small parts around it set those limits and run the fault lights.</span></a>
      <a class="xb-mk xb-pr" href="#tour-10" style="left:96.0%;top:54.0%">10<span class="xb-pop"><b>Sensor-side lights</b> — yellow FIELD (the sensor has its supply), red FAULT (the eFuse has switched off), red OV (the supply is above about 35.7 V) and blinking red REV (the supply is connected the wrong way round). <i>Names printed to their left.</i></span></a>
      <a class="xb-mk xb-pr" href="#tour-11" style="left:78.6%;top:76.0%">11<span class="xb-pop"><b>Surge diode (D2)</b> — an SMAJ36A across the POWER input that takes voltage spikes from the supply wiring.</span></a>
      <a class="xb-mk" href="#tour-12" style="left:27.8%;top:86.3%">12<span class="xb-pop"><b>SENSOR terminal (J4)</b> — a 5.00 mm four-way screw terminal, wires entering from the bottom edge. Left to right: +V (sensor supply out), NPN, PNP, 0V. <i>SENSOR 6–36V printed sideways to its left, the contact names above the row behind it.</i></span></a>
      <a class="xb-mk" href="#tour-13" style="left:62.1%;top:86.3%">13<span class="xb-pop"><b>POWER terminal (J3)</b> — a 5.00 mm two-way screw terminal for the 6 to 34 V supply: +V on the left, 0V on the right. <i>POWER 6–34V printed to the left of the row behind it.</i></span></a>
      <a class="xb-mk" href="#tour-14" style="left:27.8%;top:71.1%">14<span class="xb-pop"><b>2.54 mm rows (J4H, J3H)</b> — holes behind each terminal for a pin header instead of the screw terminal, in the same order: +V, NPN, PNP, 0V behind SENSOR and +V, 0V behind POWER. <i>Fit the terminal or the header, not both.</i></span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller socket Y IN (J1)</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. It brings 3.3 V and 5 V in and takes the signal to the controller on pin 3. <small>Printed Y IN under it. Pin 1 is the inner left contact, by the small triangle.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket CHAIN (J2)</b> — for a second board. It passes power and the six controller pins this board does not use, each moved down one place. <small>Printed CHAIN under it.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Endstop header S G 5V (J5)</b> — three 2.54 mm pins for a Smoothieboard V1 endstop connector or another controller: S is the same signal as Y IN pin 3, G the controller ground, 5V the controller-side supply (3.3 or 5 V). <small>S G 5V printed under it, S on the left.</small></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Output stage</b> — the BSS138BK transistor that holds the signal low while the sensor is idle, with its 100 Ω series resistor, 10 nF filter capacitor and static protection diode to its right, and the NC inverter transistor, the NO/NC link SJ1 (on the back) and the transistor that drives the TRIG light.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Controller-side lights</b> — red 5V, lit while the controller side has its supply, and blue TRIG, lit while the signal is high (triggered). <small>5V and TRIG printed to their left.</small></div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>NPN optocoupler (U1)</b> — a TLP291 that lights when an NPN sensor pulls the NPN contact to 0V. Its current limiter (two small transistors and a blocking diode) sits below it.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>PNP optocoupler (U2)</b> — a TLP291 that lights when a PNP or two-wire sensor drives the PNP contact up to +V. Its own current limiter sits below it.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Supply optocoupler (U3)</b> — a TLP291 that tells the controller side that the sensor supply is present. Without it the signal reads triggered.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Sensor supply eFuse (U4)</b> — a TPS26600 between POWER and the sensor: it limits the current to about 0.2 A, switches off below about 5.7 V and above about 35 V, and blocks a reversed supply. The small parts around it set those limits and run the fault lights.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Sensor-side lights</b> — yellow FIELD (the sensor has its supply), red FAULT (the eFuse has switched off), red OV (the supply is above about 35.7 V) and blinking red REV (the supply is connected the wrong way round). <small>Names printed to their left.</small></div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Surge diode (D2)</b> — an SMAJ36A across the POWER input that takes voltage spikes from the supply wiring.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>SENSOR terminal (J4)</b> — a 5.00 mm four-way screw terminal, wires entering from the bottom edge. Left to right: +V (sensor supply out), NPN, PNP, 0V. <small>SENSOR 6–36V printed sideways to its left, the contact names above the row behind it.</small></div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>POWER terminal (J3)</b> — a 5.00 mm two-way screw terminal for the 6 to 34 V supply: +V on the left, 0V on the right. <small>POWER 6–34V printed to the left of the row behind it.</small></div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>2.54 mm rows (J4H, J3H)</b> — holes behind each terminal for a pin header instead of the screw terminal, in the same order: +V, NPN, PNP, 0V behind SENSOR and +V, 0V behind POWER. <small>Fit the terminal or the header, not both.</small></div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### Y IN: controller socket

Connect Y IN to a free ten-way header of the Smoothieboard V2 Prime with a straight ten-way cable. This page uses header **G_F**. The board uses pins 1, 2, 3 and 10; the last column gives each pin on G_F, checked against the V2 pin list.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>On this board</th><th>Prime G_F</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Not used here; passed to CHAIN pin 1</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Supply of the controller side (output stage, 5V and TRIG lights, about 5.5&nbsp;mA); passed to CHAIN pin 2</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">SIGNAL</span></td><td>The output: high while the sensor sees metal. Needs the controller&rsquo;s pull-up</td><td><code>PB1</code></td></tr>
    <tr><td>4 to 9</td><td><span class="xb-pill xb-p-sig">P4 to P9</span></td><td>Not used here; passed to CHAIN pins 3 to 8</td><td><code>PJ4</code>, <code>PA4</code>, <code>PG0</code>, <code>PJ3</code>, <code>PG1</code>, <code>PJ2</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Controller ground (not joined to the sensor side&rsquo;s 0V)</td><td>GND</td></tr>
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
  <svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-ind-sock-t"><title id="xb-ind-sock-t">Socket J1 Y IN seen from above with the board edge at the top: even pins 2, 4, 6, 8 and 10 in the row along the edge from left to right, odd pins 1, 3, 5, 7 and 9 in the inner row; pin 1 at the inner left, under the small triangle. Pin 1 is 3.3 V, pin 2 is 5 V, pin 3 is the signal, pin 10 is ground.</title><path d="M240 40H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="28" text-anchor="middle" font-size="14" fill="#ffcc33">board edge (north)</text><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="14" fill="#ff5d5d">3.3 V</text><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><text x="340" y="82" text-anchor="middle" font-size="14" fill="#ff9f43">5 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">SIGNAL</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><text x="420" y="64" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="420" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 3</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="500" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 4</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><text x="500" y="64" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="500" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 5</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="580" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 6</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><text x="580" y="64" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="580" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 7</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="660" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 8</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><text x="660" y="82" text-anchor="middle" font-size="14" fill="#939393">GND</text><path d="M330 222 l10 -14 l10 14z" fill="#e4e4e4"/><text x="500" y="310" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 1 under the small triangle; J2 CHAIN has the same layout, with pins 3 to 8 coming from J1 pins 4 to 9</text></svg>
  </div>
  <figcaption>Y IN seen from the component side. CHAIN beside it has the same layout.</figcaption>
</figure>
{:/nomarkdown}

The board only ever pulls pin 3 low and never drives it high, so pin 3 stays at the controller&rsquo;s own pull-up voltage. That makes every header safe, including G_D, G_E and G_F whose pin 3 is not 5&nbsp;V tolerant, as long as nothing else is wired to the S pin of the endstop header.

### S G 5V: endstop header

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Printed</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td>1 (left)</td><td><span class="xb-pill xb-p-sig">S</span></td><td>The same signal as Y IN pin 3: high while the sensor sees metal. Needs the controller&rsquo;s pull-up</td></tr>
    <tr><td>2 (middle)</td><td><span class="xb-pill xb-p-gnd">G</span></td><td>Controller ground, the same as Y IN pin 10</td></tr>
    <tr><td>3 (right)</td><td><span class="xb-pill xb-p-5v">5V</span></td><td>Supply of the controller side, the same as Y IN pin 2. Takes 3.3 to 5&nbsp;V from the controller; it is not an output for other equipment</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Use either the ribbon cable or this header, not both: they share all three lines.

### SENSOR and POWER: sensor side

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Terminal</th><th>Contact (left to right)</th><th>Printed</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td rowspan="4">SENSOR (J4, and J4H behind it)</td><td>1</td><td><span class="xb-pill xb-p-12v">+V</span></td><td>Sensor supply out: the POWER voltage after the eFuse. The sensor&rsquo;s brown wire</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-sig">NPN</span></td><td>Input for a sensor that pulls its output to 0V when it sees metal (NPN). Black wire of an NPN sensor</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">PNP</span></td><td>Input for a sensor that drives its output to +V when it sees metal (PNP), and for two-wire sensors. Black wire of a PNP sensor, blue wire of a two-wire sensor</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-gnd">0V</span></td><td>Sensor-side ground. The sensor&rsquo;s blue wire (three- and four-wire sensors)</td></tr>
    <tr><td rowspan="2">POWER (J3, and J3H behind it)</td><td>1</td><td><span class="xb-pill xb-p-12v">+V</span></td><td>Supply in, 6 to 34&nbsp;V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-gnd">0V</span></td><td>Supply return, the same as SENSOR 0V</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Wire colours are the usual ones of the IEC 60947-5-2 standard (brown +, blue &minus;, black output, white second output); check your sensor&rsquo;s own data sheet. The sensor-side 0V is separate from the controller ground on this board. It is fine if your supply also feeds the controller and the two grounds meet there.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime with Smoothieware V2 and a free ten-way header (this page uses G_F), or a Smoothieboard V1 with a free endstop connector.</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>For V2: 1.27&nbsp;mm pitch, 2×5 connectors at both ends, wired pin 1 to pin 1.</span></div><div class="xb-card"><b>An inductive sensor</b><span>A cylindrical M8, M12 or M18 sensor rated for 6 to 36&nbsp;V or 10 to 30&nbsp;V, NPN or PNP, normally open is simplest. Check its data sheet for the output type.</span></div><div class="xb-card"><b>A sensor supply</b><span>12 or 24&nbsp;V, for example the machine&rsquo;s 24&nbsp;V supply. The board and one sensor draw a few tens of milliamps.</span></div><div class="xb-card"><b>Wire and a screwdriver</b><span>Stranded wire up to 1.5&nbsp;mm&sup2; for the terminals; strip about 6&nbsp;mm.</span></div><div class="xb-card"><b>Mounting</b><span>Four M3 screws and spacers, so the underside touches no metal.</span></div></div>
{:/nomarkdown}

## Get started {#get-started}

Start on the bench with the sensor in your hand and a piece of steel, for example a spanner. Check that the lights and `M119` follow it before you build the sensor into the machine.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1200 1000" role="img" aria-labelledby="xb-ipa-start-t"><title id="xb-ipa-start-t">Get started: a ribbon cable joins header G_F of a Smoothieboard V2 Prime to the Y IN socket. A 24 volt supply feeds the 2-way POWER terminal: plus V to +V, minus V to 0V. A three-wire NPN inductive sensor is wired to the 4-way SENSOR terminal: brown to +V, black to NPN, blue to 0V; the PNP contact stays empty.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="110.0" width="400.0" height="400.0"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-diagram.png" x="600.0" y="110.0" width="560.0" height="400.0"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/equipment/inductive-proximity-sensor-generic.png" x="600.0" y="640.0" width="93.6" height="288.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="760.0" y="720.0" width="368.0" height="198.4"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M695.6 454.9 L695.6 590.0 L672.0 590.0 L672.0 647.2" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M695.6 454.9 L695.6 590.0 L672.0 590.0 L672.0 647.2" fill="none" stroke="#b07a45" stroke-width="4" stroke-linejoin="round"/><path d="M735.6 454.9 L735.6 570.0 L621.6 570.0 L621.6 647.2" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M735.6 454.9 L735.6 570.0 L621.6 570.0 L621.6 647.2" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><path d="M815.6 454.9 L815.6 610.0 L646.8 610.0 L646.8 647.2" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M815.6 454.9 L815.6 610.0 L646.8 610.0 L646.8 647.2" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><path d="M971.2 893.4 L971.2 640.0 L927.6 640.0 L927.6 454.9" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M971.2 893.4 L971.2 640.0 L927.6 640.0 L927.6 454.9" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><path d="M880.0 893.4 L880.0 660.0 L967.6 660.0 L967.6 454.9" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M880.0 893.4 L880.0 660.0 L967.6 660.0 L967.6 454.9" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="695.6" cy="454.9" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="672.0" cy="647.2" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="735.6" cy="454.9" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="621.6" cy="647.2" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="815.6" cy="454.9" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="646.8" cy="647.2" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="971.2" cy="893.4" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="927.6" cy="454.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="880.0" cy="893.4" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="967.6" cy="454.9" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="538" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="552" y="56" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="944" y="708" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="560" y="880" font-size="20" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">NPN sensor</text><text x="560" y="904" font-size="17" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">brown +V, black NPN, blue 0V</text></svg>
  </div>
  <figcaption>Minimal wiring: the ribbon cable from header G_F to Y IN, a 24&nbsp;V supply on POWER and a three-wire NPN sensor on SENSOR (brown +V, black NPN, blue 0V). The sensor gets its supply from the board&rsquo;s +V contact, which is the supply after the board&rsquo;s protection.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Switch everything off</h3>
    <p>Disconnect the controller and the sensor supply before wiring. Leave every solder link as delivered (SJ1 on NO).</p>
  </li>
  <li class="xb-step">
    <h3>Wire the sensor and its supply</h3>
    <p>Sensor: brown to <b>+V</b>, black to <b>NPN</b> (or to <b>PNP</b> for a PNP sensor), blue to <b>0V</b> of SENSOR. Supply: positive to <b>+V</b>, negative to <b>0V</b> of POWER.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the controller</h3>
    <p>Plug the ribbon cable into header <b>G_F</b> of the Prime and into <b>Y IN</b>, the left socket, pin 1 to pin 1 (the triangle on each socket).</p>
  </li>
  <li class="xb-step">
    <h3>Power up</h3>
    <p class="xb-expect">Red 5V and yellow FIELD are on; FAULT, OV and REV are dark. Blue TRIG is dark while nothing is in front of the sensor.</p>
    <p>If REV blinks, the supply is the wrong way round on POWER. If FIELD stays dark and FAULT is on, the supply is below about 6&nbsp;V or the sensor draws too much.</p>
  </li>
  <li class="xb-step">
    <h3>Bring steel close</h3>
    <p>Hold the spanner against the sensing face of the sensor.</p>
    <p class="xb-expect">The sensor&rsquo;s own light and the blue TRIG light come on, and go out when you take the steel away.</p>
  </li>
  <li class="xb-step">
    <h3>Configure and check</h3>
    <p>Add the <code>[endstops]</code> lines of <a href="#config-home">example 1</a>, restart, and send <code>M119</code> with and without the steel.</p>
    <p class="xb-expect"><code>M119</code> shows <code>X_min:0</code> without the steel and <code>X_min:1</code> with it.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

The signal is high while the sensor sees metal, which is what Smoothieware calls triggered: use the pin without `!`, and always with `^` to turn the controller&rsquo;s pull-up on, because the board only pulls the line low. This is the same for NPN, PNP, two-wire and four-wire sensors: the board does the conversion. The settings below were checked against the Smoothieware V2 source code and its sample configuration; the V1 example follows the V1 source and sample configuration.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Home an axis on an inductive sensor</td><td><a href="/endstops">Endstops</a></td><td><a href="#config-home">1. Homing X</a></td></tr>
    <tr><td>Use a PNP, two-wire or four-wire sensor</td><td><a href="/endstops">Endstops</a></td><td><a href="#config-types">2. Other sensor types</a></td></tr>
    <tr><td>Stop the machine if an axis runs past its end</td><td><a href="/endstops">Endstops</a>, limit only</td><td><a href="#config-limit">3. Limit at the far end</a></td></tr>
    <tr><td>Level or probe a metal bed</td><td><a href="/zprobe">Probe</a></td><td><a href="#config-probe">4. Inductive Z probe</a></td></tr>
    <tr><td>Home three axes with three boards on one header</td><td><a href="/endstops">Endstops</a></td><td><a href="#config-chain">5. Three boards in a chain</a></td></tr>
    <tr><td>Use a normally closed sensor</td><td><a href="/endstops">Endstops</a></td><td><a href="#config-nc">6. Normally closed sensor</a></td></tr>
    <tr><td>Use the board on a Smoothieboard V1</td><td><a href="/endstops">Endstops</a> (V1), <a href="/zprobe">Probe</a> (V1)</td><td><a href="#config-v1">7. Smoothieboard V1</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

How the pin name ends decides how Smoothie reads it:

- **`^`** turns the controller&rsquo;s pull-up on. Always use it: without a pull-up the signal can never go high.
- **`!`** would invert the reading. Do not use it with this board; for a normally closed sensor, move SJ1 instead (example 6).

Each controller pin can be claimed by one entry only. Merge the lines into your configuration file, adding to a section that already exists.

### 1. Homing X (Endstops module) {#config-home}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> One board on G_F, wired as in <a href="#get-started">Get started</a>: an NPN sensor on the end plate at X&nbsp;=&nbsp;0, a steel flag on the carriage that passes in front of it.</p>{:/nomarkdown}

```ini
[endstops]
minx.enable = true                  # enable this endstop
minx.pin = PB1^                     # G_F pin 3; ^ = controller pull-up, no ! (high = metal)
minx.axis = X                       # the axis this endstop belongs to
minx.homing_direction = home_to_min # move towards the sensor to home
minx.homing_position = 0            # X is set to this when homed
minx.max_travel = 500               # give up after this many mm
minx.fast_rate = 30                 # first approach, mm/s
minx.slow_rate = 5                  # second approach, mm/s
minx.retract = 5                    # back-off, mm: more than the sensor's switching hysteresis
minx.limit_enable = false           # true also stops any move that reaches the sensor
```

`G28 X` homes X. Mount the sensor so the flag passes the sensing face at about half its rated switching distance (for example 2&nbsp;mm for a sensor rated 4&nbsp;mm), and leave the carriage room to stop after the switching point so it never hits the sensor.

### 2. Other sensor types (Endstops module) {#config-types}

{::nomarkdown}
<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> The same configuration as example 1 works for every sensor type below; only the wiring on SENSOR changes.</p>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Other sensor types">
  <svg viewBox="0 0 1200 730" role="img" aria-labelledby="xb-ipa-types-t"><title id="xb-ipa-types-t">Three other sensor types, each on its own adapter. Left: a three-wire PNP sensor, brown to +V, black to PNP, blue to 0V. Middle: a two-wire sensor, brown to +V, blue to PNP. Right: a four-wire PNP sensor with complementary outputs, brown to +V, black (normally open output) to PNP, blue to 0V, white (normally closed output) insulated and not connected.</title><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-diagram.png" x="15.0" y="20.0" width="370.0" height="264.3"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/equipment/inductive-proximity-sensor-pnp-generic.png" x="155.0" y="420.0" width="78.0" height="240.0"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-diagram.png" x="415.0" y="20.0" width="370.0" height="264.3"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/equipment/inductive-proximity-sensor-2-wire-generic.png" x="555.0" y="420.0" width="78.0" height="240.0"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-diagram.png" x="815.0" y="20.0" width="370.0" height="264.3"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/equipment/inductive-proximity-sensor-4-wire-generic.png" x="955.0" y="420.0" width="78.0" height="240.0"/><path d="M78.2 247.9 L78.2 330.0 L215.0 330.0 L215.0 426.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M78.2 247.9 L78.2 330.0 L215.0 330.0 L215.0 426.0" fill="none" stroke="#b07a45" stroke-width="4" stroke-linejoin="round"/><path d="M131.0 247.9 L131.0 346.0 L173.0 346.0 L173.0 426.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M131.0 247.9 L131.0 346.0 L173.0 346.0 L173.0 426.0" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><path d="M157.5 247.9 L157.5 362.0 L194.0 362.0 L194.0 426.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M157.5 247.9 L157.5 362.0 L194.0 362.0 L194.0 426.0" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><path d="M478.2 247.9 L478.2 330.0 L604.5 330.0 L604.5 426.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M478.2 247.9 L478.2 330.0 L604.5 330.0 L604.5 426.0" fill="none" stroke="#b07a45" stroke-width="4" stroke-linejoin="round"/><path d="M531.0 247.9 L531.0 346.0 L583.5 346.0 L583.5 426.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M531.0 247.9 L531.0 346.0 L583.5 346.0 L583.5 426.0" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><path d="M878.2 247.9 L878.2 330.0 L1019.2 330.0 L1019.2 426.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M878.2 247.9 L878.2 330.0 L1019.2 330.0 L1019.2 426.0" fill="none" stroke="#b07a45" stroke-width="4" stroke-linejoin="round"/><path d="M931.0 247.9 L931.0 346.0 L985.6 346.0 L985.6 426.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M931.0 247.9 L931.0 346.0 L985.6 346.0 L985.6 426.0" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><path d="M957.5 247.9 L957.5 362.0 L1002.4 362.0 L1002.4 426.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M957.5 247.9 L957.5 362.0 L1002.4 362.0 L1002.4 426.0" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><circle cx="78.2" cy="247.9" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="215.0" cy="426.0" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="131.0" cy="247.9" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="173.0" cy="426.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="157.5" cy="247.9" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="194.0" cy="426.0" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="478.2" cy="247.9" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="604.5" cy="426.0" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="531.0" cy="247.9" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="583.5" cy="426.0" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="878.2" cy="247.9" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1019.2" cy="426.0" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="931.0" cy="247.9" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="985.6" cy="426.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="957.5" cy="247.9" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1002.4" cy="426.0" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><text x="200" y="682" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">PNP, 3 wires</text><text x="200" y="708" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">brown +V, black PNP, blue 0V</text><text x="600" y="682" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">2 wires</text><text x="600" y="708" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">brown +V, blue PNP</text><text x="1000" y="682" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">PNP, 4 wires</text><text x="1000" y="708" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">white (NC output) insulated</text></svg>
  </div>
  <figcaption>The other sensor types on the 4-way SENSOR terminal. A sensor whose output switches to +V (PNP) uses the PNP contact; a two-wire sensor is wired like a switch between +V and PNP; on a four-wire sensor use one output only (black, normally open) and insulate the other (white). One sensor per adapter; POWER is wired as in the minimal wiring and left out here.</figcaption>
</figure>
{:/nomarkdown}

- **PNP, three-wire:** brown to +V, black to **PNP**, blue to 0V.
- **Two-wire:** the sensor is a switch in series with its own load, so wire it between **+V** and **PNP** (brown to +V, blue to PNP; check the sensor&rsquo;s own markings). Choose a DC two-wire sensor whose minimum load current is 2&nbsp;mA or less: with a 24&nbsp;V supply and an 8&nbsp;V drop across the sensor the board passes about 2.6&nbsp;mA when it is on, less at lower supply voltages (1.9&nbsp;mA at the 6&nbsp;V end), and it ignores up to 1.3&nbsp;mA of the current the sensor leaks when it is off (simulated).
- **Four-wire:** these have a normally open and a normally closed output (often black and white). Wire the normally open one to NPN or PNP as for a three-wire sensor and insulate the other. To use the normally closed output instead, see example 6.

### 3. Limit at the far end (Endstops module) {#config-limit}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> A second board and sensor at the X maximum end, on header G_I with its own ribbon cable, wired as in Get started.</p>{:/nomarkdown}

```ini
[endstops]
maxx.enable = true                  # enable this endstop
maxx.pin = PF10^                    # G_I pin 3: high = metal = at the end
maxx.axis = X                       # the axis this endstop belongs to
maxx.homing_direction = none        # not used for homing, limit only
maxx.limit_enable = true            # halt any move that reaches the sensor
```

When the flag reaches the sensor while X is moving, Smoothieware halts and reports `ALARM: Hard limit +X was hit`. Send `M999` to clear the halt, then move X away from the end: hard limits stay off until every limit sensor reads clear again. A sensor without supply also reads triggered, so a blown fuse or a cut sensor cable stops the machine instead of letting it run on.

### 4. Inductive Z probe (Probe module) {#config-probe}

{::nomarkdown}
<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> An M8 or M12 PNP sensor fixed beside the nozzle or spindle, a little higher than its tip, over a steel or aluminium bed. Board on G_F.</p>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Inductive Z probe">
  <svg viewBox="0 0 1200 1000" role="img" aria-labelledby="xb-ipa-probe-t"><title id="xb-ipa-probe-t">Z probe: the ribbon joins G_F to Y IN; a three-wire PNP inductive sensor mounted beside the nozzle is wired to SENSOR: brown +V, black PNP, blue 0V; a 24 volt supply feeds POWER.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="110.0" width="400.0" height="400.0"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-diagram.png" x="600.0" y="110.0" width="560.0" height="400.0"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/equipment/inductive-proximity-sensor-pnp-generic.png" x="640.0" y="640.0" width="93.6" height="288.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="790.0" y="720.0" width="345.0" height="186.0"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 328.4 L560.0 328.4 L560.0 70.0 L739.6 70.0 L739.6 143.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M695.6 454.9 L695.6 590.0 L712.0 590.0 L712.0 647.2" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M695.6 454.9 L695.6 590.0 L712.0 590.0 L712.0 647.2" fill="none" stroke="#b07a45" stroke-width="4" stroke-linejoin="round"/><path d="M775.6 454.9 L775.6 570.0 L661.6 570.0 L661.6 647.2" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M775.6 454.9 L775.6 570.0 L661.6 570.0 L661.6 647.2" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><path d="M815.6 454.9 L815.6 610.0 L686.8 610.0 L686.8 647.2" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M815.6 454.9 L815.6 610.0 L686.8 610.0 L686.8 647.2" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><path d="M988.0 882.6 L988.0 640.0 L927.6 640.0 L927.6 454.9" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M988.0 882.6 L988.0 640.0 L927.6 640.0 L927.6 454.9" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><path d="M902.5 882.6 L902.5 660.0 L967.6 660.0 L967.6 454.9" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M902.5 882.6 L902.5 660.0 L967.6 660.0 L967.6 454.9" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="695.6" cy="454.9" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="712.0" cy="647.2" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="775.6" cy="454.9" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="661.6" cy="647.2" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="815.6" cy="454.9" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="686.8" cy="647.2" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="988.0" cy="882.6" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="927.6" cy="454.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="902.5" cy="882.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="967.6" cy="454.9" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="538" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="552" y="56" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="962" y="708" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="610" y="880" font-size="20" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">PNP sensor as Z probe</text><text x="610" y="904" font-size="17" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">sensing face down, beside the nozzle</text></svg>
  </div>
  <figcaption>An inductive Z probe: a PNP sensor on the PNP contact, its own 24&nbsp;V supply on POWER. The probe reads triggered when the sensing face comes within its switching distance of a metal bed.</figcaption>
</figure>
{:/nomarkdown}

```ini
[zprobe]
enable = true                       # enable the probe module
probe_pin = PB1^                    # G_F pin 3: high = bed within range = triggered
slow_feedrate = 5                   # probing speed, mm/s
fast_feedrate = 100                 # moves between probes, mm/s
probe_height = 5                    # start this far above the trigger point, mm
max_travel = 100                    # give up after this many mm
```

`G30` probes once and reports the height. Set the sensor so it triggers while the nozzle is still a little above the bed, and measure that offset once with paper. Aluminium and copper beds switch at a smaller distance than steel (often about half: see the sensor&rsquo;s reduction factors). Do not use the same pin in `[endstops]` as well.

### 5. Three boards in a chain (Endstops module) {#config-chain}

{::nomarkdown}
<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> Three boards on header G_F: the first on G_F, the second on the first board&rsquo;s CHAIN socket, the third on the second&rsquo;s, as in <a href="#chaining">chaining</a>. Each board has its own sensor and its POWER terminal wired to the same supply.</p>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Three adapters in a chain">
  <svg viewBox="0 0 1200 700" role="img" aria-labelledby="xb-ipa-chain-t"><title id="xb-ipa-chain-t">Three adapters in a chain: a ribbon cable from header G_F of the Prime goes to Y IN of the first adapter (X min); a ribbon from its CHAIN socket goes to Y IN of the second (Y min), and one from the second CHAIN socket to Y IN of the third (Z min). Each adapter has one NPN sensor on SENSOR: brown +V, black NPN, blue 0V.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="330.0" width="300.0" height="300.0"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-diagram.png" x="330.0" y="150.0" width="280.0" height="200.0"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-diagram.png" x="620.0" y="150.0" width="280.0" height="200.0"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-diagram.png" x="910.0" y="150.0" width="280.0" height="200.0"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/equipment/inductive-proximity-sensor-generic.png" x="390.0" y="430.0" width="52.0" height="160.0"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/equipment/inductive-proximity-sensor-generic.png" x="680.0" y="430.0" width="52.0" height="160.0"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/equipment/inductive-proximity-sensor-generic.png" x="970.0" y="430.0" width="52.0" height="160.0"/><path d="M749.8 166.6 L749.8 115.0 L979.8 115.0 L979.8 166.6" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M749.8 166.6 L749.8 115.0 L979.8 115.0 L979.8 166.6" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M459.8 166.6 L459.8 115.0 L689.8 115.0 L689.8 166.6" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M459.8 166.6 L459.8 115.0 L689.8 115.0 L689.8 166.6" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M153.3 493.8 L153.3 90.0 L399.8 90.0 L399.8 166.6" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M153.3 493.8 L153.3 90.0 L399.8 90.0 L399.8 166.6" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M377.8 322.4 L377.8 372.0 L430.0 372.0 L430.0 434.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M377.8 322.4 L377.8 372.0 L430.0 372.0 L430.0 434.0" fill="none" stroke="#b07a45" stroke-width="4" stroke-linejoin="round"/><path d="M397.8 322.4 L397.8 386.0 L402.0 386.0 L402.0 434.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M397.8 322.4 L397.8 386.0 L402.0 386.0 L402.0 434.0" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><path d="M437.8 322.4 L437.8 400.0 L416.0 400.0 L416.0 434.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M437.8 322.4 L437.8 400.0 L416.0 400.0 L416.0 434.0" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><path d="M667.8 322.4 L667.8 372.0 L720.0 372.0 L720.0 434.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M667.8 322.4 L667.8 372.0 L720.0 372.0 L720.0 434.0" fill="none" stroke="#b07a45" stroke-width="4" stroke-linejoin="round"/><path d="M687.8 322.4 L687.8 386.0 L692.0 386.0 L692.0 434.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M687.8 322.4 L687.8 386.0 L692.0 386.0 L692.0 434.0" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><path d="M727.8 322.4 L727.8 400.0 L706.0 400.0 L706.0 434.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M727.8 322.4 L727.8 400.0 L706.0 400.0 L706.0 434.0" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><path d="M957.8 322.4 L957.8 372.0 L1010.0 372.0 L1010.0 434.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M957.8 322.4 L957.8 372.0 L1010.0 372.0 L1010.0 434.0" fill="none" stroke="#b07a45" stroke-width="4" stroke-linejoin="round"/><path d="M977.8 322.4 L977.8 386.0 L982.0 386.0 L982.0 434.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M977.8 322.4 L977.8 386.0 L982.0 386.0 L982.0 434.0" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><path d="M1017.8 322.4 L1017.8 400.0 L996.0 400.0 L996.0 434.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1017.8 322.4 L1017.8 400.0 L996.0 400.0 L996.0 434.0" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><circle cx="377.8" cy="322.4" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="430.0" cy="434.0" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="397.8" cy="322.4" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="402.0" cy="434.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="437.8" cy="322.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="416.0" cy="434.0" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="667.8" cy="322.4" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="720.0" cy="434.0" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="687.8" cy="322.4" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="692.0" cy="434.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="727.8" cy="322.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="706.0" cy="434.0" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="957.8" cy="322.4" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1010.0" cy="434.0" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="977.8" cy="322.4" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="982.0" cy="434.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1017.8" cy="322.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="996.0" cy="434.0" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><text x="160" y="658" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="163" y="80" font-size="17" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_F to Y IN</text><text x="460" y="500" font-size="18" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Adapter 1: X min</text><text x="460" y="524" font-size="15" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_F pin 3, PB1</text><text x="750" y="500" font-size="18" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Adapter 2: Y min</text><text x="750" y="524" font-size="15" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">controller pin 4, PJ4</text><text x="1040" y="500" font-size="18" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Adapter 3: Z min</text><text x="1040" y="524" font-size="15" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">controller pin 5, PA4</text><text x="1050" y="132" font-size="15" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">CHAIN to Y IN</text></svg>
  </div>
  <figcaption>Three adapters on one controller header. Each adapter reads the signal on pin 3 of its Y IN socket and passes pins 4 to 9 on to CHAIN shifted down by one, so the second adapter reads controller pin 4 (<code>PJ4</code>) and the third pin 5 (<code>PA4</code>). All chain links stay bridged as delivered. Each POWER terminal is wired to the supply as in the minimal wiring (not drawn).</figcaption>
</figure>
{:/nomarkdown}

```ini
[endstops]
minx.enable = true                  # first board: X min
minx.pin = PB1^                     # G_F pin 3
minx.axis = X
minx.homing_direction = home_to_min
minx.homing_position = 0

miny.enable = true                  # second board: Y min
miny.pin = PJ4^                     # G_F pin 4, reaches the second board's pin 3 through the chain
miny.axis = Y
miny.homing_direction = home_to_min
miny.homing_position = 0

minz.enable = true                  # third board: Z min
minz.pin = PA4^                     # G_F pin 5, reaches the third board's pin 3
minz.axis = Z
minz.homing_direction = home_to_min
minz.homing_position = 0
```

`G28` homes all three. The rates, travel and retract of example 1 apply to each entry; they are left out here for brevity.

### 6. Normally closed sensor {#config-nc}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> A sensor whose output is on while nothing is in front of it and switches off when it sees metal (normally closed, NC), or the white output of a four-wire sensor.</p>{:/nomarkdown}

With the power off, open solder link **SJ1** on the back between pads 1 and 2 and bridge pads 2 and 3 (printed SJ1: 1-2 NO (SHIPPED) 2-3 NC). The configuration stays exactly as in example 1, without `!`: the board now drives the signal high when the sensor output switches off. A broken sensor wire then also reads triggered, which is why many machine builders prefer NC sensors for limits.

### 7. Smoothieboard V1 {#config-v1}

The ribbon sockets do not fit a Smoothieboard V1, so the board is wired to the **Z min** endstop connector through the S&nbsp;G&nbsp;5V header and takes its controller-side supply from there.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Smoothieboard V1 wiring">
  <svg viewBox="0 0 1200 960" role="img" aria-labelledby="xb-ipa-v1-t"><title id="xb-ipa-v1-t">Smoothieboard V1: three wires join the 3-pin endstop header S G 5V of the adapter to the Z min endstop connector of a Smoothieboard V1: S to signal, G to ground, 5V to the plus pin. An NPN sensor and a 24 volt supply are wired to the adapter as in the minimal wiring. The ribbon sockets stay empty.</title><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/equipment/smoothieboard-v1.png" x="10.0" y="150.0" width="560.0" height="458.6"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-diagram.png" x="620.0" y="150.0" width="560.0" height="400.0"/><rect x="116.9" y="595.6" width="44.7" height="28" rx="3" fill="#efe7cf" stroke="#0d0f12" stroke-width="2"/><image href="/images/extensions/inductive-proximity-sensor-adapter/v23/equipment/inductive-proximity-sensor-generic.png" x="640.0" y="640.0" width="83.2" height="256.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="830.0" y="720.0" width="345.0" height="186.0"/><path d="M963.6 180.8 L963.6 110.0 L610.0 110.0 L610.0 660.0 L128.9 660.0 L128.9 623.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M963.6 180.8 L963.6 110.0 L610.0 110.0 L610.0 660.0 L128.9 660.0 L128.9 623.6" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M983.9 180.8 L983.9 95.0 L600.0 95.0 L600.0 645.0 L139.2 645.0 L139.2 623.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M983.9 180.8 L983.9 95.0 L600.0 95.0 L600.0 645.0 L139.2 645.0 L139.2 623.6" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M1004.2 180.8 L1004.2 80.0 L590.0 80.0 L590.0 630.0 L149.6 630.0 L149.6 623.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1004.2 180.8 L1004.2 80.0 L590.0 80.0 L590.0 630.0 L149.6 630.0 L149.6 623.6" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><path d="M715.6 494.9 L715.6 610.0 L704.0 610.0 L704.0 646.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M715.6 494.9 L715.6 610.0 L704.0 610.0 L704.0 646.4" fill="none" stroke="#b07a45" stroke-width="4" stroke-linejoin="round"/><path d="M755.6 494.9 L755.6 590.0 L659.2 590.0 L659.2 646.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M755.6 494.9 L755.6 590.0 L659.2 590.0 L659.2 646.4" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><path d="M835.6 494.9 L835.6 630.0 L681.6 630.0 L681.6 646.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M835.6 494.9 L835.6 630.0 L681.6 630.0 L681.6 646.4" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><path d="M1028.0 882.6 L1028.0 660.0 L947.6 660.0 L947.6 494.9" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1028.0 882.6 L1028.0 660.0 L947.6 660.0 L947.6 494.9" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><path d="M942.5 882.6 L942.5 680.0 L987.6 680.0 L987.6 494.9" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M942.5 882.6 L942.5 680.0 L987.6 680.0 L987.6 494.9" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="963.6" cy="180.8" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="128.9" cy="623.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="983.9" cy="180.8" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="139.2" cy="623.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1004.2" cy="180.8" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="149.6" cy="623.6" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="715.6" cy="494.9" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="704.0" cy="646.4" r="5" fill="#b07a45" stroke="#0d0f12" stroke-width="1.5"/><circle cx="755.6" cy="494.9" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="659.2" cy="646.4" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="835.6" cy="494.9" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="681.6" cy="646.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1028.0" cy="882.6" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="947.6" cy="494.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="942.5" cy="882.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="987.6" cy="494.9" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="1002" y="708" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="220" y="120" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V1</text><text x="172" y="640" font-size="18" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">to Z MIN</text><text x="900" y="60" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">S G 5V header to Z MIN: S to signal, G to ground, 5V to +</text></svg>
  </div>
  <figcaption>Smoothieboard V1: the 3-pin header S, G, 5V to the Z min endstop connector (signal, ground and + pins, whichever order your board prints them in). The + pin carries 3.3&nbsp;V or 5&nbsp;V, as set by solder jumper SJ2 on the V1; the adapter works with either. The sensor and its supply are wired as in the minimal wiring.</figcaption>
</figure>
{:/nomarkdown}

<span class="xb-pill xb-p-sig">Smoothieware V1</span> As an endstop:

```ini
endstops_enable                true          # the endstops module, on by default
gamma_min_endstop              1.28^         # Z min connector; no ! because high = metal
gamma_homing_direction         home_to_min   # move towards the sensor to home
gamma_min                      0             # Z is set to this when homed
```

Or as a probe on the same connector, with the Z min endstop switched off:

```ini
gamma_min_endstop              nc            # free the pin for the probe
zprobe.enable                  true          # enable the probe module
zprobe.probe_pin               1.28^         # Z min connector; no ! because high = metal
zprobe.slow_feedrate           5             # probing speed, mm/s
zprobe.fast_feedrate           100           # moves between probes, mm/s
zprobe.probe_height            5             # start this far above the trigger point, mm
```

The V1 endstop connector&rsquo;s + pin carries 3.3&nbsp;V or 5&nbsp;V depending on its solder jumper SJ2; the board works with either. Even with a strong 1&nbsp;k&Omega; pull-up to 5&nbsp;V on the input, the board holds it at 0.47&nbsp;V while idle, well under the 0.99&nbsp;V the V1 processor reads as low (simulated).

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M119</code></td><td>Shows each homing endstop (<code>X_min:0</code> or <code>:1</code>), every endstop pin with its level, and the probe pin: 1 while the sensor sees metal.</td></tr>
    <tr><td><code>G28</code></td><td>Homes the configured axes; <code>G28 X</code> homes X only.</td></tr>
    <tr><td><code>G30</code></td><td>Probes once and reports the height.</td></tr>
    <tr><td><code>M999</code></td><td>Clears a halt after a limit.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know

- **Homing ends at once without moving towards the sensor:** the endstop already reads 1. Steel is in front of the sensor at the start, the sensor has no supply (FIELD dark), or the ribbon cable is unplugged.
- **Switching distance** depends on the metal: the rated distance is for mild steel; stainless steel, aluminium and brass switch closer. Test with the real flag or bed.
- **Repeatability** is set mostly by the sensor and its switching hysteresis. Home with a slow `slow_rate` so the small delay of the sensor, the optocoupler and the 10&nbsp;nF filter costs little distance.
- **Shielded (flush) sensors** can be mounted flush in metal; unshielded ones need free space around the sensing face. Keep the face clear of the carriage&rsquo;s other metal parts.

## How it works {#how-it-works}

The board has two sides, each with its own ground, joined only through three optocouplers in a copper-free band across the middle of the board.

On the **sensor side**, POWER feeds an SMAJ36A surge diode and the TPS26600 eFuse. The eFuse passes the supply to SENSOR +V only between about 5.7 and 35&nbsp;V, limits it to about 0.2&nbsp;A and blocks a reversed supply. The NPN contact connects to +V through a blocking diode, a two-transistor current limiter and the LED of optocoupler U1; an NPN sensor that pulls the contact to 0V lights that LED. The PNP contact connects to 0V the same way through U2; a PNP or two-wire sensor that drives the contact to +V lights it. The limiter keeps the LED current between 1.9 and 3.2&nbsp;mA whatever the supply, and a resistor across each LED ignores up to about 1.3&nbsp;mA of leakage, so a two-wire sensor that is off does not light it (simulated). A third optocoupler, U3, is lit from the sensor supply after the eFuse.

On the **controller side**, U3 feeds the gate of the BSS138BK output transistor. While the sensor supply is present and the sensor is idle, the transistor conducts and holds S low through 100&nbsp;&Omega;. When U1 or U2 lights, it pulls the gate down: the transistor turns off and the controller&rsquo;s pull-up takes S high. With SJ1 on NC a second transistor inverts the opto signal first. If the sensor supply disappears, U3 goes dark and S goes high in both settings. The board never drives S high itself.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Situation</th><th>Signal S</th><th>Controller reads</th><th>TRIG light</th></tr></thead>
  <tbody>
    <tr><td>Supply on, nothing in front of the sensor (NO)</td><td>Low, about 0.03&nbsp;V</td><td>0: not triggered</td><td>Dark</td></tr>
    <tr><td>Supply on, metal in range (NO)</td><td>High, from the controller&rsquo;s pull-up</td><td>1: triggered</td><td>Lit</td></tr>
    <tr><td>No sensor supply, eFuse off, or supply reversed</td><td>High</td><td>1: triggered</td><td>Lit</td></tr>
    <tr><td>Sensor output wire on the wrong contact (NPN sensor on PNP or the reverse)</td><td>Low</td><td>0: never triggers</td><td>Dark</td></tr>
    <tr><td>Ribbon cable unplugged</td><td>—</td><td>1 with <code>^</code>: triggered</td><td>Dark</td></tr>
    <tr><td>S shorted to ground</td><td>Low</td><td>0: never triggers</td><td>Follows the sensor</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-red"></span>5V</th><th><span class="xb-led xb-led-blue"></span>TRIG</th><th><span class="xb-led xb-led-yellow"></span>FIELD</th><th><span class="xb-led xb-led-red"></span>FAULT</th><th><span class="xb-led xb-led-red"></span>OV</th><th><span class="xb-led xb-led-red xb-led-blink"></span>REV</th></tr></thead><tbody><tr><th>Where</th><td>Right edge, top</td><td>Right edge, second</td><td>Right edge, third</td><td>Right edge, fourth</td><td>Right edge, fifth</td><td>Right edge, lowest</td></tr><tr><th>Lit means</th><td>The controller side has its supply</td><td>The signal is high: triggered (metal, or no sensor supply)</td><td>The sensor has its supply</td><td>The eFuse has switched the sensor supply off: below about 5.7&nbsp;V, above about 35&nbsp;V, overload or overheating</td><td>The supply is above about 35.7&nbsp;V</td><td>Blinks: the supply on POWER is connected the wrong way round</td></tr><tr><th>Normal</th><td>On</td><td>Follows the sensor</td><td>On</td><td>Off</td><td>Off</td><td>Off</td></tr><tr><th>Turn off by cutting</th><td>JP10</td><td>JP11</td><td>JP12</td><td>JP13</td><td>JP14</td><td>JP15</td></tr></tbody></table></div>
{:/nomarkdown}

Cutting a light link turns that light off only; the board works the same.

## Options {#options}

### NO or NC: solder link SJ1 {#sj1}

SJ1 is a three-pad link on the back, bridged between pads 1 and 2 (**NO**) as delivered. Bridge pads 2 and 3 instead (**NC**) for a normally closed sensor, as in [example 6](#config-nc). Open the existing bridge with solder wick before making the other. Never bridge all three pads.

### Light links JP10 to JP15

One link per light, closed as delivered; the back reads LED OFF: CUT JP10-JP15. Cut one with a sharp knife to turn that light off.

### Chain links JP4 to JP9

Each link joins Y IN pin 4 to 9 to CHAIN pin 3 to 8. All are closed as delivered. Cut one to keep that controller pin away from the chained boards. The back reads CHAIN 3-8=IN4-9 9=NC beside them.

### Test pads

Six round pads on the back, each named beside it. Controller side: **SIG** (the signal S), **+5V** and **GND**. Sensor side: **VIN_RAW** (the POWER input), **VF** (the sensor supply after the eFuse) and **GF** (the sensor-side 0V). Measure the sensor side against GF, never against GND.

{::nomarkdown}
<figure class="xb-fig">
  <img src="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-back.png" alt="Back of the board, seen from behind so that left and right are swapped: at the top the socket pins and the six chain links JP9 to JP4 with CHAIN 3-8=IN4-9 9=NC under them, the SIG, +5V and GND test pads at the upper left, SJ1 in the middle; down the left side the light links JP10 to JP15; in the middle the texts LED OFF: CUT JP10-JP15 and SJ1: 1-2 NO (SHIPPED) 2-3 NC; at the bottom left the VIN_RAW, GF and VF test pads." style="display:block;width:100%;max-width:720px;height:auto;margin:0 auto">
  <figcaption>The back of the board, seen from behind (left and right swapped), with the links and test pads. A render of the design files.</figcaption>
</figure>
{:/nomarkdown}

### Pin rows instead of terminals

As delivered the board carries the two screw terminals. Instead, 2.54&nbsp;mm headers can go in the rows behind them (J4H four pins, J3H two pins), in the same order, for plug-in cables. The parts list for that build is in [downloads](#downloads). Fit one or the other, not both.

## Chaining {#chaining}

CHAIN passes power and the six controller pins this board does not use to a second board, **each moved down one place**: the next board finds the controller&rsquo;s pin 4 on its own pin 3, and so on. Its pin 9 has nothing. This way each board in the chain reads its own controller pin on pin 3.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chain contact map">
  <svg viewBox="0 0 1000 390" role="img" aria-labelledby="xb-ind-map-t"><title id="xb-ind-map-t">Contact map from J1 Y IN to J2 CHAIN: pins 1, 2 and 10 pass straight across; pin 3 stops at this board; pins 4 to 9 move up one place to chain pins 3 to 8 through links JP4 to JP9; chain pin 9 has nothing.</title><rect x="120" y="40" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="59" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><rect x="724" y="40" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="59" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><path d="M176 53H724" stroke="#ff5d5d" stroke-width="3"/><rect x="120" y="74" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><rect x="724" y="74" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><path d="M176 87H724" stroke="#ff9f43" stroke-width="3"/><rect x="120" y="108" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="127" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><rect x="724" y="108" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="127" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><path d="M176 121H300" stroke="#5fb3ff" stroke-width="3"/><text x="310" y="126" font-size="14" fill="#5fb3ff">signal stops here</text><rect x="120" y="142" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="161" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><rect x="724" y="142" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="161" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><path d="M176 155H420 L520 121H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="113" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP4</text><rect x="120" y="176" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="195" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><rect x="724" y="176" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="195" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><path d="M176 189H420 L520 155H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="147" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="159" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP5</text><rect x="120" y="210" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="229" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><rect x="724" y="210" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="229" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><path d="M176 223H420 L520 189H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="181" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP6</text><rect x="120" y="244" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="263" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><rect x="724" y="244" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="263" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><path d="M176 257H420 L520 223H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="215" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP7</text><rect x="120" y="278" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="297" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><rect x="724" y="278" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="297" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><path d="M176 291H420 L520 257H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="249" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="261" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP8</text><rect x="120" y="312" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="331" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><rect x="724" y="312" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="331" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><path d="M176 325H420 L520 291H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="283" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="295" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP9</text><rect x="120" y="346" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="365" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><rect x="724" y="346" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="365" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><path d="M176 359H724" stroke="#939393" stroke-width="3"/><text x="810" y="330" font-size="14" fill="#b3b3b3">pin 9: nothing</text><text x="148" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">J1 Y IN</text><text x="752" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">J2 CHAIN</text></svg>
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

[Example 5](#config-chain) shows three adapters chained on G_F and their configuration. Because these boards never drive their signal high, the pins that are not 5&nbsp;V tolerant (`PB1`, `PA4`, `PG1`) are safe with them. Another kind of board further down the chain finds the controller pins one place lower than on its own header; check that it can live with the pin it gets. The 5&nbsp;V on pin 2 feeds every board in the chain; each adapter takes about 5.5&nbsp;mA of it.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>5V dark</td><td>No controller-side supply: the ribbon cable is unplugged, on the wrong header or the wrong way round, or JP10 is cut.</td><td>Check the cable is pin 1 to pin 1; measure +5V against GND on the back.</td></tr>
    <tr><td>FIELD dark, FAULT on</td><td>The eFuse has switched off: supply below about 5.7&nbsp;V, above about 35&nbsp;V (OV may be on too), or the sensor wiring draws more than about 0.2&nbsp;A (a short between +V and 0V).</td><td>Measure VIN_RAW against GF; check the sensor wiring for a short.</td></tr>
    <tr><td>FIELD dark, REV blinking</td><td>The supply is the wrong way round on POWER.</td><td>Swap the two wires on POWER.</td></tr>
    <tr><td>FIELD and FAULT dark</td><td>No supply on POWER, or JP12/JP13 cut.</td><td>Measure VIN_RAW against GF.</td></tr>
    <tr><td><code>M119</code> reads 1 all the time, TRIG on</td><td>No sensor supply, metal in front of the sensor, or a normally closed sensor with SJ1 on NO.</td><td>Check FIELD; move the metal away; for an NC sensor set SJ1 to NC.</td></tr>
    <tr><td>Sensor light follows the metal, TRIG never lights</td><td>The output wire is on the wrong contact (NPN sensor on PNP or the reverse), or a two-wire sensor is on NPN.</td><td>Move the black wire (two-wire: blue) to the other input contact.</td></tr>
    <tr><td>TRIG follows the metal, <code>M119</code> does not</td><td>The signal does not reach the configured pin: wrong header, wrong pin name, no <code>^</code>, or a <code>!</code> left in.</td><td>Check the header and the pin name; use <code>PB1^</code> on G_F.</td></tr>
    <tr><td>Two-wire sensor never switches off</td><td>Its off-state leakage is above what the board ignores (about 1.3&nbsp;mA).</td><td>Use a three-wire sensor, or a two-wire one with lower leakage.</td></tr>
    <tr><td>Two-wire sensor flickers or never switches on</td><td>It needs more current than the board lets through (about 2.6&nbsp;mA at 24&nbsp;V, less at lower voltages).</td><td>Use a sensor with a minimum load current of 2&nbsp;mA or less, or a three-wire sensor.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include the sensor&rsquo;s model, how it is wired, which lights are on with and without metal in front of it, and what `M119` replies.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and manufacturer part number, with the two screw terminals</td></tr>
    <tr><td><a href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-bom-header-2.54mm.csv">Parts list, 2.54&nbsp;mm rows (CSV)</a></td><td>The same, with pin headers in J4H and J3H instead of the terminals</td></tr>
    <tr><td><a href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-gerbers.zip">Manufacturing files (ZIP)</a></td><td>Gerber and drill files</td></tr>
    <tr><td><a href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
    <tr><td><a href="/images/extensions/inductive-proximity-sensor-adapter/v23/inductive-proximity-sensor-adapter-isometric.png">Perspective view (PNG)</a></td><td>A render of the assembled board. The three optocouplers are missing from it: no 3D model of their package is installed. The top view above shows them</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Positions are hole centres in millimetres from the corner marked 0, 0, seen from the component side. The four holes take M3 screws; the small locating holes of the two ten-pin sockets are not shown. The board has no cable-tie holes. The terminal wires leave past the bottom edge: leave about 15&nbsp;mm of room there for the wires and a screwdriver.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-ind-mount-t">
  <title id="xb-ind-mount-t">Mounting drawing of the inductive sensor adapter, component side: outline 68 by 48 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="239.2" y="78.0" width="481.7" height="340.0" rx="7.1" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M239.2 56H720.8"/><path d="M239.2 50V62"/><path d="M720.8 50V62"/><path d="M746.8 78.0V418.0"/><path d="M740.8 78.0h12"/><path d="M740.8 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">68</text>
  <text x="758.8" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">48</text>
  <circle cx="239.2" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="227.2" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M181.2 104.0h30" fill="none"/><path d="M215.2 104.0l-8 -4v8z"/><path d="M181.2 104.0v30" fill="none"/><path d="M181.2 138.0l-4 -8h8z"/></g>
  <text x="219.2" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="177.2" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="267.5" cy="106.3" r="11.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M252.2 106.3h30.7M267.5 91.0v30.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="256.2" y="137.7" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  4.00, 4.00</text>
  <circle cx="692.5" cy="106.3" r="11.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M677.2 106.3h30.7M692.5 91.0v30.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="703.8" y="137.7" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  64.00, 4.00</text>
  <circle cx="267.5" cy="389.7" r="11.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M252.2 389.7h30.7M267.5 374.3v30.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="256.2" y="368.3" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  4.00, 44.00</text>
  <circle cx="692.5" cy="389.7" r="11.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M677.2 389.7h30.7M692.5 374.3v30.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="703.8" y="368.3" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  64.00, 44.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 68 × 48&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>4.00</td><td>4.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>64.00</td><td>4.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>4.00</td><td>44.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>64.00</td><td>44.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Values at a 24&nbsp;V supply on POWER and a 3.3&nbsp;V controller pull-up unless stated. The last column says where each value comes from: the printed range, a data sheet, a calculation or the simulation below.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage</td><td>POWER</td><td>6&nbsp;V</td><td>12 or 24&nbsp;V</td><td>34&nbsp;V</td><td>Printed range; the eFuse cut-offs below set the hard limits</td></tr>
    <tr><td>Undervoltage switch-off</td><td>POWER</td><td>5.57&nbsp;V</td><td>—</td><td>5.81&nbsp;V</td><td>Calculated from the eFuse thresholds (data sheet) and the divider, simulated</td></tr>
    <tr><td>Overvoltage switch-off</td><td>POWER</td><td>34.9&nbsp;V</td><td>—</td><td>36.4&nbsp;V</td><td>As above</td></tr>
    <tr><td>OV light threshold</td><td>POWER</td><td>—</td><td>35.7&nbsp;V</td><td>—</td><td>Simulated, TL431 with 0.1&nbsp;% resistors</td></tr>
    <tr><td>Reverse supply</td><td>POWER</td><td>&minus;60&nbsp;V</td><td>—</td><td>—</td><td>Blocked by the eFuse (data sheet); REV blinks at 13&nbsp;mA at &minus;34&nbsp;V (simulated)</td></tr>
    <tr><td>Sensor supply current limit</td><td>SENSOR +V</td><td>—</td><td>0.2&nbsp;A</td><td>—</td><td>Calculated from the 60.4&nbsp;k&Omega; limit resistor and the data sheet formula; not simulated</td></tr>
    <tr><td>Board current from POWER</td><td>Without the sensor</td><td>—</td><td>about 6&nbsp;mA</td><td>9&nbsp;mA</td><td>FIELD light 0.3 to 2.3&nbsp;mA, supply optocoupler up to 3.5&nbsp;mA, input up to 3.2&nbsp;mA at 36&nbsp;V (simulated); add the sensor&rsquo;s own current</td></tr>
    <tr><td>Input current, sensor on</td><td>NPN or PNP contact</td><td>1.9&nbsp;mA</td><td>2.8&nbsp;mA</td><td>3.2&nbsp;mA</td><td>Simulated at 6, 24 and 36&nbsp;V</td></tr>
    <tr><td>Two-wire sensor on</td><td>PNP contact, 8&nbsp;V sensor drop</td><td>—</td><td>2.6&nbsp;mA</td><td>—</td><td>Simulated at 24&nbsp;V</td></tr>
    <tr><td>Leakage ignored</td><td>PNP contact, sensor off</td><td>—</td><td>—</td><td>1.3&nbsp;mA</td><td>Simulated: 13&nbsp;&micro;A reaches the optocoupler at 1.3&nbsp;mA, which stays dark</td></tr>
    <tr><td>Controller-side supply</td><td>Y IN pin 2 or 5V pin</td><td>3.3&nbsp;V</td><td>5&nbsp;V</td><td>5.5&nbsp;V</td><td>Simulated to work at 3.3&nbsp;V; 5.5&nbsp;V is the transistor and light rating margin</td></tr>
    <tr><td>Controller-side current</td><td>Y IN pin 2</td><td>—</td><td>about 5.5&nbsp;mA</td><td>—</td><td>5V light 3.2&nbsp;mA (simulated) and TRIG light about 2&nbsp;mA when lit (calculated)</td></tr>
    <tr><td>Signal low</td><td>S, 10&nbsp;k&Omega; pull-up to 3.3&nbsp;V</td><td>—</td><td>0.034&nbsp;V</td><td>—</td><td>Simulated, NO and NC</td></tr>
    <tr><td>Signal low</td><td>S, 1&nbsp;k&Omega; pull-up to 5&nbsp;V (V1)</td><td>—</td><td>0.47&nbsp;V</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Signal high</td><td>S, triggered or no sensor supply</td><td>—</td><td>3.3&nbsp;V</td><td>—</td><td>Simulated: the controller&rsquo;s pull-up voltage</td></tr>
    <tr><td>Rise time to half</td><td>S, 10&nbsp;k&Omega;, 10&nbsp;nF</td><td>—</td><td>0.07&nbsp;ms</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Isolation</td><td>Sensor side to controller side</td><td>—</td><td>—</td><td>—</td><td>Functional only: about 3.4&nbsp;mm copper-free gap; the TLP291 is rated 3750&nbsp;V rms (data sheet), the board is not</td></tr>
    <tr><td>Operating temperature</td><td>Board</td><td><b>Open</b></td><td>—</td><td><b>Open</b></td><td>Not established; the limiter transistors dissipate up to 0.16&nbsp;W at 36&nbsp;V, under their 0.18&nbsp;W rating at 60&nbsp;&deg;C (simulated, data sheet)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These limits apply to the individual parts. Use the operating values in the table above when wiring the board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>POWER</td><td>Voltage</td><td>The eFuse is rated &minus;60 to 62&nbsp;V; the SMAJ36A clamps a surge at 58.1&nbsp;V (data sheets)</td></tr>
    <tr><td>SENSOR NPN and PNP</td><td>Voltage</td><td>The blocking diodes are rated 75&nbsp;V (data sheet); keep them within the supply range</td></tr>
    <tr><td>S (Y IN pin 3, header S)</td><td>Voltage to ground</td><td>5&nbsp;V working voltage of the protection diode (data sheet); keep it at the controller&rsquo;s pull-up voltage</td></tr>
    <tr><td>3.3&nbsp;V and 5&nbsp;V to CHAIN</td><td>Current</td><td><b>Open</b>: not fused on this board</td></tr>
    <tr><td>All connectors</td><td>Static discharge and surge</td><td><b>Open</b>: protection fitted on S and POWER, board not tested</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

Three circuits were simulated in ngspice: the sensor inputs from 6 to 36&nbsp;V, the controller-side output with its pull-up, and the supply thresholds and light currents. These are not measurements.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Check</th><th>Result</th><th>Accepted range</th></tr></thead>
  <tbody>
    <tr><td>NPN input current at 6 / 12 / 24 / 36&nbsp;V</td><td>1.92 / 2.37 / 2.77 / 3.10&nbsp;mA</td><td>1.5 to 4.0&nbsp;mA</td></tr>
    <tr><td>PNP input current, output at 4.5 / 10.5 / 22 / 36&nbsp;V</td><td>1.92 / 2.37 / 2.77 / 3.16&nbsp;mA</td><td>1.5 to 4.0&nbsp;mA</td></tr>
    <tr><td>Two-wire sensor, 8&nbsp;V drop at 24&nbsp;V</td><td>2.58&nbsp;mA</td><td>1.5 to 4.0&nbsp;mA</td></tr>
    <tr><td>Limiter dissipation at 36&nbsp;V, NPN / PNP</td><td>152 / 164&nbsp;mW</td><td>up to 180&nbsp;mW</td></tr>
    <tr><td>Optocoupler current with 1.0 / 1.3&nbsp;mA two-wire leakage</td><td>0.3 / 12.7&nbsp;&micro;A</td><td>up to 20 / 50&nbsp;&micro;A</td></tr>
    <tr><td>Signal idle, NO and NC, 10&nbsp;k&Omega; to 3.3&nbsp;V</td><td>0.034&nbsp;V</td><td>up to 0.2&nbsp;V</td></tr>
    <tr><td>Signal triggered, NO and NC</td><td>3.3&nbsp;V</td><td>3.0 to 3.35&nbsp;V</td></tr>
    <tr><td>Signal with the sensor supply lost, NO and NC</td><td>3.3&nbsp;V</td><td>3.0 to 3.35&nbsp;V</td></tr>
    <tr><td>Signal rise to half, 10&nbsp;k&Omega; and 10&nbsp;nF</td><td>0.069&nbsp;ms</td><td>up to 0.2&nbsp;ms</td></tr>
    <tr><td>Controller side from 3.3&nbsp;V: idle level, output gate</td><td>0.034&nbsp;V, 3.0&nbsp;V</td><td>up to 0.2&nbsp;V, at least 2.5&nbsp;V</td></tr>
    <tr><td>Smoothieboard V1 input (1&nbsp;k&Omega; to 5&nbsp;V): idle / triggered</td><td>0.47 / 5.0&nbsp;V</td><td>up to 0.8&nbsp;V / at least 4.9&nbsp;V</td></tr>
    <tr><td>Undervoltage switch-off, lowest / highest</td><td>5.57 / 5.81&nbsp;V</td><td>5.3 to 6.0&nbsp;V</td></tr>
    <tr><td>Overvoltage switch-off, lowest / highest</td><td>34.9 / 36.4&nbsp;V</td><td>34 to 37&nbsp;V</td></tr>
    <tr><td>OV light threshold</td><td>35.7&nbsp;V</td><td>34 to 37&nbsp;V</td></tr>
    <tr><td>FIELD light current at 6 / 36&nbsp;V</td><td>0.29 / 2.28&nbsp;mA</td><td>at least 0.2 / up to 2.5&nbsp;mA</td></tr>
    <tr><td>5V light current</td><td>3.21&nbsp;mA</td><td>1.0 to 4.0&nbsp;mA</td></tr>
    <tr><td>Supply optocoupler current and resistor power at 36&nbsp;V</td><td>3.48&nbsp;mA, 121&nbsp;mW</td><td>up to 5&nbsp;mA, 160&nbsp;mW</td></tr>
    <tr><td>REV light current and each resistor&rsquo;s power, reversed at 34&nbsp;V</td><td>13.1&nbsp;mA, 204&nbsp;mW</td><td>up to 20&nbsp;mA, 250&nbsp;mW</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated or measured: the eFuse current limit, start-up and fault timing, the spread of the optocouplers over temperature and age, the blinking light&rsquo;s oscillator, real sensors, static discharge and the fit to real controllers.

## Appendix: datasheets {#datasheets}

The first page of each important part&rsquo;s datasheet. Click a page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/inductive-proximity-sensor-adapter/datasheets/tlp291.pdf"><img src="/images/extensions/inductive-proximity-sensor-adapter/datasheets/tlp291-page1.png" alt="First page of the TLP291 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/inductive-proximity-sensor-adapter/datasheets/tlp291.pdf">TLP291 Photocoupler, IRED and photo-transistor</a> — Toshiba, 13 pages. The three optocouplers U1, U2 and U3.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/inductive-proximity-sensor-adapter/datasheets/tps2660.pdf"><img src="/images/extensions/inductive-proximity-sensor-adapter/datasheets/tps2660-page1.png" alt="First page of the TPS2660 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/inductive-proximity-sensor-adapter/datasheets/tps2660.pdf">TPS2660x 60-V, 2-A Industrial eFuse With Integrated Reverse Input Polarity Protection</a> — Texas Instruments, 55 pages. The sensor supply eFuse U4 (TPS26600).</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/inductive-proximity-sensor-adapter/datasheets/bss138bk.pdf"><img src="/images/extensions/inductive-proximity-sensor-adapter/datasheets/bss138bk-page1.png" alt="First page of the BSS138BK datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/inductive-proximity-sensor-adapter/datasheets/bss138bk.pdf">BSS138BK 60 V, 360 mA N-channel Trench MOSFET</a> — Nexperia, 16 pages. The output transistor.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/inductive-proximity-sensor-adapter/datasheets/pesd5v0s1ba.pdf"><img src="/images/extensions/inductive-proximity-sensor-adapter/datasheets/pesd5v0s1ba-page1.png" alt="First page of the PESD5V0S1BA datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/inductive-proximity-sensor-adapter/datasheets/pesd5v0s1ba.pdf">PESD5V0S1BA Bidirectional ESD protection diode</a> — Nexperia, 11 pages. The static protection diode on S.</figcaption>
</figure>
{:/nomarkdown}

Other parts: the current limiters use [BC846B](https://assets.nexperia.com/documents/data-sheet/BC846_SER.pdf) transistors, the surge diode is an [SMAJ36A](https://www.littelfuse.com/assetdocs/littelfuse-tvs-diode-smaj-datasheet?assetguid=6ac8c5e8-4d0b-4c3b-8b11-2c3e5bd7a0b9), the OV light uses a [TL431](https://www.ti.com/lit/ds/symlink/tl431.pdf), the NC inverter is a second BSS138BK and the TRIG light driver a [BSS84](https://www.diodes.com/assets/Datasheets/ds30149.pdf). The terminals are Phoenix Contact MKDS 1,5/4 ([1715747](https://www.phoenixcontact.com/en-pc/products/pcb-terminal-block-mkds-15-4-1715747)) and MKDS 1,5/2 ([1715721](https://www.phoenixcontact.com/en-pc/products/pcb-terminal-block-mkds-15-2-1715721)); the 2.54&nbsp;mm headers Samtec [TSW](https://www.samtec.com/products/tsw).

See all boards on the [extension boards](/extension-boards) page.
