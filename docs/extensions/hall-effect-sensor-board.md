---
layout: default
title: "Hall effect sensor"
description: "A magnetic field sensor board with a DRV5055A3 linear Hall sensor and a FIELD light: pinout, wiring, magnet placement, voltage-monitor readings on G_I, chaining, solder links, limits and files. Smoothieware can read it from the console but cannot act on it yet."
permalink: /extensions/hall-effect-sensor-board
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Sensors</p>
    <span id="hall-effect-sensor-board"></span>
    <p class="xb-lead">Measure a magnetic field. A <a href="/images/extensions/hall-effect-sensor-board/datasheets/drv5055.pdf">DRV5055A3</a> linear Hall sensor turns the field of a nearby magnet into a voltage: 1.65&nbsp;V with no field, higher for a south pole, lower for a north pole. Use it to tell how close a magnet is, whether a lid or lever is closed, or whether a tool sits in its dock. A blue FIELD light comes on when a magnet is close, with no firmware at all, and a second socket passes the remaining controller pins on to another board.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/hall-effect-sensor-board/v02/hall-effect-sensor-board-diagram.png" alt="Top view of the Hall effect sensor board: the J1 A IN and J2 CHAIN sockets side by side along the top edge, the green PWR and blue FIELD lights below them, two small comparators in the middle, the Hall sensor inside a printed ring marked SENSOR near the bottom edge, and a mounting hole near each corner.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  Smoothieware can read this board but cannot act on it. Smoothieware V2 reads its output as a <a href="/voltage-monitor">voltage monitor</a> on header G_I and prints the value with <code>get volts</code>, but no module uses that value to home, probe, stop the machine or switch an output. Smoothieware V1 has no module that reads it at all. If you have a use for this board, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>: we will implement it, or help you implement it, when it could serve others too, and possibly even otherwise.
</sl-alert>
<div class="xb-stats">
  <div class="xb-stat"><b>15 mV/mT</b><span>output change per millitesla at 3.3&nbsp;V, typical</span></div>
  <div class="xb-stat"><b>1.65 V</b><span>output with no field; up for south, down for north</span></div>
  <div class="xb-stat"><b>&plusmn;21 mT</b><span>field at which the FIELD light comes on, either pole</span></div>
  <div class="xb-stat"><b>G_I</b><span>read from the console with <code>get volts</code> (V2)</span></div>
  <div class="xb-stat"><b>2 lights</b><span>green PWR and blue FIELD</span></div>
  <div class="xb-stat"><b>31 &times; 24</b><span>millimetres, four M3 holes on a 20 &times; 10&nbsp;mm rectangle</span></div>
</div>
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  This board has not been built or tested. Nothing on this page has been measured on a real board: every figure comes from a data sheet, a calculation or a simulation. Two behaviours in particular need checking on hardware: how the FIELD light behaves with a very strong south pole, and how much steel screws in the mounting holes shift the reading.
</sl-alert>
{:/nomarkdown}

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Measure the strength and direction of a magnetic field, to tell how close a magnet is or where it is</td></tr>
    <tr><td>Sensor</td><td>Texas Instruments <a href="/images/extensions/hall-effect-sensor-board/datasheets/drv5055.pdf">DRV5055A3</a> ratiometric linear Hall sensor. It measures the field across the board, through the top of its package</td></tr>
    <tr><td>Output</td><td>An analog voltage on pin 3 of J1: 1.65&nbsp;V with no field, rising 15&nbsp;mV for every millitesla of south pole and falling as much for a north pole, linear to at least &plusmn;88&nbsp;mT. It passes through a 1&nbsp;k&Omega; and 100&nbsp;nF filter (corner 1.59&nbsp;kHz)</td></tr>
    <tr><td>FIELD light</td><td>Blue, lit beyond about &plusmn;21&nbsp;mT of either pole. Two <a href="/images/extensions/hall-effect-sensor-board/datasheets/lmv331.pdf">LMV331</a> comparators watch the sensor output against two fixed thresholds. No hysteresis</td></tr>
    <tr><td>Supply</td><td>3.3&nbsp;V from the controller, about 3.5&nbsp;mA with the FIELD light dark and 4.0&nbsp;mA with it lit (calculated, typical). The 5&nbsp;V pin is not used on the board</td></tr>
    <tr><td>Connectors</td><td>Two 10-pin Gadgeteer sockets (Samtec SHF-105, 1.27&nbsp;mm pitch): J1 A IN to the controller and J2 CHAIN to the next board</td></tr>
    <tr><td>Chaining</td><td>J2 CHAIN passes power and controller pins 4 to 9 on, through links that ship bridged. Pins 4 and 5 move down one place, so a second Hall board finds its own analog pin</td></tr>
    <tr><td>Size</td><td>31 &times; 24&nbsp;mm, four M3 holes on a 20 &times; 10&nbsp;mm rectangle (10&nbsp;mm grid)</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> header G_I, read as a voltage monitor from the console. Header G_H fits but the firmware cannot read it there</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the two sockets at the top.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/hall-effect-sensor-board/v02/hall-effect-sensor-board-diagram.png" alt="Top view of the Hall effect sensor board with 12 numbered markers that are explained in the list below.">
      <a class="xb-mk" href="#tour-1" style="left:50.0%;top:84.6%">1<span class="xb-pop"><b>Hall sensor</b> — The DRV5055A3, inside the printed ring marked SENSOR. It measures the field that passes straight through the board here. Bring the flat face of a magnet to this point. <i>The sensing element sits at the centre of the package, 0.65&nbsp;mm below its top face.</i></span></a>
      <a class="xb-mk" href="#tour-2" style="left:40.6%;top:84.6%">2<span class="xb-pop"><b>Supply capacitors</b> — 100&nbsp;nF beside the sensor and another beside the comparators keep the 3.3&nbsp;V supply steady.</span></a>
      <a class="xb-mk" href="#tour-3" style="left:37.0%;top:59.8%">3<span class="xb-pop"><b>Output filter</b> — 1&nbsp;k&Omega; in series and 100&nbsp;nF to ground between the sensor and pin 3. It smooths the sensor&rsquo;s noise and protects its output from the cable. Corner frequency 1.59&nbsp;kHz.</span></a>
      <a class="xb-mk" href="#tour-4" style="left:47.3%;top:60.8%">4<span class="xb-pop"><b>Window comparators</b> — Two LMV331. The upper one switches the FIELD light on above 1.96&nbsp;V (south pole), the lower one below 1.34&nbsp;V (north pole).</span></a>
      <a class="xb-mk" href="#tour-5" style="left:64.8%;top:63.5%">5<span class="xb-pop"><b>Threshold divider</b> — 10&nbsp;k&Omega;, 4.7&nbsp;k&Omega; and 10&nbsp;k&Omega; in a column. They set the two FIELD thresholds, 1.96&nbsp;V and 1.34&nbsp;V, from the 3.3&nbsp;V supply.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:45.5%;top:36.9%">6<span class="xb-pop"><b>PWR light</b> — Green, printed PWR: lit while 3.3&nbsp;V arrives from the controller.</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:54.5%;top:36.9%">7<span class="xb-pop"><b>FIELD light</b> — Blue, printed FIELD: lit while a magnet gives more than about 21&nbsp;mT at the sensor, either pole. <i>See what the lights tell you.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:36.4%;top:36.9%">8<span class="xb-pop"><b>Light resistors</b> — One 1&nbsp;k&Omega; resistor on each side of the lights, PWR on the left and FIELD on the right.</span></a>
      <a class="xb-mk xb-pb" href="#tour-9" style="left:27.6%;top:16.2%">9<span class="xb-pop"><b>J1 A IN socket</b> — The left socket, printed J1 A IN beside it. The ribbon cable from the controller plugs in here; pin 1 is at the triangle.</span></a>
      <a class="xb-mk xb-pb" href="#tour-10" style="left:72.4%;top:16.2%">10<span class="xb-pop"><b>J2 CHAIN socket</b> — The right socket, printed J2 CHAIN beside it. It passes power and controller pins 4 to 9 on to another board.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-11" style="left:80.3%;top:42.3%">11<span class="xb-pop"><b>Mounting holes</b> — Four M3 holes, 20&nbsp;mm apart across and 10&nbsp;mm apart down. Use brass or nylon screws: steel ones change the field at the sensor.</span></a>
      <a class="xb-mk xb-pr" href="#tour-12" style="left:93.0%;top:72.0%">12<span class="xb-pop"><b>Version label</b> — Printed <code>HALL v02</code> along the right edge.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Hall sensor</b> — The <a href="/images/extensions/hall-effect-sensor-board/datasheets/drv5055.pdf">DRV5055A3</a>, inside the printed ring marked SENSOR. It measures the field that passes straight through the board here. Bring the flat face of a magnet to this point. <small>The sensing element sits at the centre of the package, 0.65&nbsp;mm below its top face.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Supply capacitors</b> — 100&nbsp;nF beside the sensor and another beside the comparators keep the 3.3&nbsp;V supply steady.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Output filter</b> — 1&nbsp;k&Omega; in series and 100&nbsp;nF to ground between the sensor and pin 3. It smooths the sensor&rsquo;s noise and protects its output from the cable. Corner frequency 1.59&nbsp;kHz.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Window comparators</b> — Two <a href="/images/extensions/hall-effect-sensor-board/datasheets/lmv331.pdf">LMV331</a>. The upper one switches the FIELD light on above 1.96&nbsp;V (south pole), the lower one below 1.34&nbsp;V (north pole).</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Threshold divider</b> — 10&nbsp;k&Omega;, 4.7&nbsp;k&Omega; and 10&nbsp;k&Omega; in a column. They set the two FIELD thresholds, 1.96&nbsp;V and 1.34&nbsp;V, from the 3.3&nbsp;V supply.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>PWR light</b> — Green, printed PWR: lit while 3.3&nbsp;V arrives from the controller.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>FIELD light</b> — Blue, printed FIELD: lit while a magnet gives more than about 21&nbsp;mT at the sensor, either pole. <small>See <a href="#leds">what the lights tell you</a>.</small></div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Light resistors</b> — One 1&nbsp;k&Omega; resistor on each side of the lights, PWR on the left and FIELD on the right.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>J1 A IN socket</b> — The left socket, printed J1 A IN beside it. The ribbon cable from the controller plugs in here; pin 1 is at the triangle.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>J2 CHAIN socket</b> — The right socket, printed J2 CHAIN beside it. It passes power and controller pins 4 to 9 on to another board.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Mounting holes</b> — Four M3 holes, 20&nbsp;mm apart across and 10&nbsp;mm apart down. Use brass or nylon screws: steel ones change the field at the sensor.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Version label</b> — Printed <code>HALL v02</code> along the right edge.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

The back carries the eight solder links (see [Options](#options)) and three round test pads, printed **3V3**, **GND** and **OUT** (see [Test pads](#test-pads)). It also reads **LINKS JP9 8 7 6 5 4**, **LED OFF: CUT JP1 JP2**, **CHAIN 3=IN4 4=IN5 5=NC 6-9=IN6-9**, **3V3 ONLY**, the date, the licence and the address of this page.

## Pinout {#pinout}

### J1 A IN: controller connector

Plug J1 into header **G_I** of the Smoothieboard V2 Prime with a straight ten-way ribbon cable. G_I brings pins of the controller&rsquo;s ADC3 converter on pins 3, 4 and 5, which the firmware can read as voltage monitors. Header G_H has analog pins in the same places, but on ADC1, which the firmware only reads as thermistors: the board works there electrically, but its value cannot be read.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>On this board</th><th>Prime G_I</th><th>Prime G_H (not readable)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Supplies the whole board; passed on to CHAIN pin 1</td><td>3.3 V</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Not used on this board; passed on to CHAIN pin 2</td><td>5 V</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">OUT</span></td><td>Sensor output, 0.2 to 3.1&nbsp;V, 1.65&nbsp;V with no field</td><td><code>PF10</code>, ADC3_1</td><td><code>PC3</code>, ADC1_5</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">P4</span></td><td>Not used here; leaves on CHAIN pin 3 through link JP4</td><td><code>PF6</code>, ADC3_3</td><td><code>PA3</code>, ADC1_6</td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">P5</span></td><td>Not used here; leaves on CHAIN pin 4 through link JP5</td><td><code>PF4</code>, ADC3_4</td><td><code>PC2</code>, ADC1_4</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">P6</span></td><td>Not used here; passed on to CHAIN pin 6 through link JP6</td><td><code>PI8</code></td><td><code>PF2</code></td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">P7</span></td><td>Not used here; passed on to CHAIN pin 7 through link JP7</td><td><code>PE4</code></td><td><code>PI10</code></td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">P8</span></td><td>Not used here; passed on to CHAIN pin 8 through link JP8</td><td><code>PI9</code></td><td><code>PH7</code></td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">P9</span></td><td>Not used here; passed on to CHAIN pin 9 through link JP9</td><td><code>PC13</code></td><td><code>PB12</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground; passed on to CHAIN pin 10</td><td>GND</td><td>GND</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="J1 pin positions">
  <svg viewBox="0 0 1000 320" role="img" aria-labelledby="xb-hall-conn"><title id="xb-hall-conn">J1 seen from above with the board edge at the top: even pins 2, 4, 6, 8 and 10 in the top row from left to right, odd pins 1, 3, 5, 7 and 9 in the bottom row; pin 1 at the bottom left.</title><path d="M240 38H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="26" text-anchor="middle" font-size="14" fill="#ffcc33">board edge</text><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><path d="M340 108V76" stroke="#606060" stroke-width="1.5"/><text x="340" y="70" text-anchor="middle" font-size="16" fill="#ff9f43">5 V</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><path d="M420 108V76" stroke="#606060" stroke-width="1.5"/><text x="420" y="70" text-anchor="middle" font-size="16" fill="#5fb3ff">P4</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><path d="M500 108V76" stroke="#606060" stroke-width="1.5"/><text x="500" y="70" text-anchor="middle" font-size="16" fill="#5fb3ff">P6</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><path d="M580 108V76" stroke="#606060" stroke-width="1.5"/><text x="580" y="70" text-anchor="middle" font-size="16" fill="#5fb3ff">P8</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><path d="M660 108V76" stroke="#606060" stroke-width="1.5"/><text x="660" y="70" text-anchor="middle" font-size="16" fill="#b3b3b3">GND</text><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="16" fill="#ff5d5d">3.3 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="16" fill="#4be07f">OUT</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">P5</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">P7</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">P9</text><path d="M330 232L340 222L350 232Z" fill="#e4e4e4"/><text x="500" y="300" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 1 is at the triangle, bottom left</text></svg>
  </div>
  <figcaption>J1 seen from above, in the same orientation as the board tour, with the board edge at the top. J2 CHAIN has the same layout. The drawing is enlarged; the real pins are 1.27&nbsp;mm apart.</figcaption>
</figure>
{:/nomarkdown}

The board never puts more than 3.3&nbsp;V on a signal pin: the sensor output stays between 0.2 and 3.1&nbsp;V. `PF10`, `PF6` and `PF4` on G_I are analog inputs and do not accept 5&nbsp;V, so a board plugged into CHAIN must not put 5&nbsp;V on its pins 3 to 5 either. Pin 2 carries the controller&rsquo;s 5&nbsp;V as a supply only; the back is printed **3V3 ONLY**. Plug and unplug the cable with the controller off.

### J2 CHAIN socket

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>On CHAIN</th><th>Comes from</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>J1 pin 1, not fused</td><td>Passed on</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>J1 pin 2, not fused</td><td>Passed on</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">P3</span></td><td>J1 pin 4 (<code>PF6</code>, ADC3_3 on G_I) through link JP4</td><td>Passed on: JP4 bridged</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">P4</span></td><td>J1 pin 5 (<code>PF4</code>, ADC3_4 on G_I) through link JP5</td><td>Passed on: JP5 bridged</td></tr>
    <tr><td>5</td><td>Not connected</td><td>—</td><td>Never connected</td></tr>
    <tr><td>6 to 9</td><td><span class="xb-pill xb-p-sig">P6 to P9</span></td><td>J1 pins 6 to 9 through links JP6 to JP9</td><td>Passed on: links bridged</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>J1 pin 10</td><td>Passed on</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The sensor output (pin 3) stays on this board. **Pin 4 leaves on CHAIN pin 3 and pin 5 leaves on CHAIN pin 4**; pins 6 to 9 pass straight. A second Hall board on CHAIN therefore finds a free analog pin on its own pin 3. [Chaining a second board](#chaining) explains how far that goes.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime with header G_I free, for readings in the console. For the FIELD light alone, any 3.3&nbsp;V supply on pins 1 and 10.</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>1.27&nbsp;mm pitch, 2&times;5 cable connectors at both ends, wired pin 1 to pin 1.</span></div><div class="xb-card"><b>A magnet</b><span>A small neodymium disc or block magnetised through its thickness, so that its flat faces are the poles. Fix it to the moving part.</span></div><div class="xb-card"><b>Four M3 screws</b><span>Brass or nylon. Steel screws in the holes, 10&nbsp;mm from the sensor, change the field it measures.</span></div><div class="xb-card"><b>Firmware</b><span>Smoothieware V2, with a voltage monitor in the configuration file. Reading only: see the box at the top.</span></div><div class="xb-card"><b>Meter (optional)</b><span>To read the output on the OUT test pad, or to check a cut link.</span></div></div>
{:/nomarkdown}

### Where to put the magnet {#magnet}

The sensor measures only the part of the field that passes straight through the board. Point a pole at the sensor; a magnet lying on its side, with its poles to the left and right of the sensor, gives almost nothing. A south pole facing the component side raises the output, a north pole lowers it. Through the board works too, because the board is not magnetic, but from behind the direction is reversed: a south pole under the board lowers the output.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Three ways to place the magnet">
  <svg viewBox="0 0 1200 470" role="img" aria-labelledby="xb-hall-mag-t"><title id="xb-hall-mag-t">Three ways to place the magnet, each shown from the side with the board edge-on and the sensor on its top face. Left, head-on: the magnet moves straight towards the sensor, south face down, and the reading rises as the gap closes. Middle, slide-by: the magnet passes over the sensor at a fixed height and the reading peaks when it is right above. Right, lever or door: the magnet sits on a hinged arm; closed, it rests over the sensor and the reading is high; open, the reading returns to its rest value.</title>
    <g font-size="18" font-weight="700" fill="#eaeaea" text-anchor="middle"><text x="200" y="40">Head-on: distance</text><text x="600" y="40">Slide-by: position</text><text x="1000" y="40">Lever or door: open or closed</text></g>
    <path d="M400 60V440M800 60V440" stroke="#3a3f47" stroke-width="1.5"/>
    <g fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"><rect x="70" y="330" width="260" height="14"/><rect x="470" y="330" width="260" height="14"/><rect x="870" y="330" width="260" height="14"/></g>
    <g fill="#292929" stroke="#e4e4e4" stroke-width="1.2"><rect x="185" y="319" width="30" height="11"/><rect x="585" y="319" width="30" height="11"/><rect x="985" y="319" width="30" height="11"/></g>
    <g fill="#ffcc33"><circle cx="200" cy="324" r="3"/><circle cx="600" cy="324" r="3"/><circle cx="1000" cy="324" r="3"/></g>
    <g font-size="13" fill="#b3b3b3" text-anchor="middle"><text x="200" y="364">sensor, board edge-on</text><text x="600" y="364">sensor, board edge-on</text><text x="1000" y="364">sensor, board edge-on</text></g>
    <rect x="170" y="150" width="60" height="18" fill="#d4553c"/><rect x="170" y="168" width="60" height="18" fill="#3d7ccc"/>
    <g font-size="14" font-weight="700" fill="#ffffff" text-anchor="middle"><text x="200" y="164">N</text><text x="200" y="182">S</text></g>
    <path d="M130 150V300M124 160L130 148L136 160M124 290L130 302L136 290" fill="none" stroke="#ffcc33" stroke-width="2.5"/>
    <path d="M200 192V312" stroke="#5fb3ff" stroke-width="1.5" stroke-dasharray="5 5"/>
    <path d="M260 192V314" stroke="#a9b4c2" stroke-width="1.2"/><path d="M254 192H266M254 314H266" stroke="#a9b4c2" stroke-width="1.2"/>
    <text x="272" y="258" font-size="15" fill="#a9b4c2">gap</text>
    <g fill="none" stroke="#a9b4c2" stroke-width="1.5" stroke-dasharray="5 4"><rect x="480" y="220" width="60" height="36"/><rect x="660" y="220" width="60" height="36"/></g>
    <rect x="570" y="220" width="60" height="18" fill="#d4553c"/><rect x="570" y="238" width="60" height="18" fill="#3d7ccc"/>
    <g font-size="14" font-weight="700" fill="#ffffff" text-anchor="middle"><text x="600" y="234">N</text><text x="600" y="252">S</text></g>
    <path d="M480 200H720M490 194L478 200L490 206M710 194L722 200L710 206" fill="none" stroke="#ffcc33" stroke-width="2.5"/>
    <path d="M600 262V312" stroke="#5fb3ff" stroke-width="1.5" stroke-dasharray="5 5"/>
    <circle cx="880" cy="262" r="9" fill="#8a8f96" stroke="#0d0f12" stroke-width="1.5"/>
    <path d="M880 262H1050" stroke="#8a8f96" stroke-width="8" stroke-linecap="round"/>
    <path d="M880 262L1020 140" stroke="#8a8f96" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 7" opacity=".7"/>
    <rect x="970" y="267" width="60" height="16" fill="#d4553c"/><rect x="970" y="283" width="60" height="16" fill="#3d7ccc"/>
    <g font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle"><text x="1000" y="280">N</text><text x="1000" y="296">S</text></g>
    <path d="M1060 245A180 180 0 0 0 1035 165" fill="none" stroke="#ffcc33" stroke-width="2.5"/><path d="M1029 175L1033 162L1043 171" fill="none" stroke="#ffcc33" stroke-width="2.5"/>
    <g font-size="13" fill="#b3b3b3"><text x="866" y="292" text-anchor="end">hinge</text><text x="1030" y="132">open</text><text x="1058" y="272">closed</text></g>
    <g font-size="15" fill="#d0d0d0" text-anchor="middle">
      <text x="200" y="392">South face towards the sensor.</text><text x="200" y="414">The reading rises as the gap closes.</text><text x="200" y="436" fill="#a9b4c2">Uses: clamp, lid, gap check</text>
      <text x="600" y="392">Fixed height, moving sideways.</text><text x="600" y="414">The reading peaks right above the sensor.</text><text x="600" y="436" fill="#a9b4c2">Uses: carriage or slide passing a point</text>
      <text x="1000" y="392">Closed: magnet over the sensor, high.</text><text x="1000" y="414">Open: back to the rest value.</text><text x="1000" y="436" fill="#a9b4c2">Uses: door, cover, tool in its dock</text>
    </g>
  </svg>
  </div>
  <figcaption>Side views, not to scale; the yellow dot is the sensing point. Red is the north pole, blue the south pole. With the north face towards the sensor the reading falls instead of rising, by the same amount. The FIELD light comes on for either pole once the field passes about 21&nbsp;mT.</figcaption>
</figure>
{:/nomarkdown}

How close the magnet needs to be depends on the magnet: try it with the board powered and watch the FIELD light or the reading. A strong magnet touching the package can push the output to its end, 3.1&nbsp;V or 0.2&nbsp;V; move it away until the reading changes again with distance. The field falls steeply with distance, so for a reading that changes evenly over a long travel, the slide-by arrangement or a weaker magnet works better than a strong magnet head-on.

## Get started {#get-started}

This first setup checks the board with a magnet in your hand, then reads it from the console.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1200 600" role="img" aria-labelledby="xb-hall-start-t"><title id="xb-hall-start-t">Get started: a ribbon cable joins header G_I of the Smoothieboard V2 Prime to J1 A IN, the left socket at the top of the Hall effect sensor board. A magnet is held with its south face towards the SENSOR ring.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="100" width="440" height="440"/><image href="/images/extensions/hall-effect-sensor-board/v02/hall-effect-sensor-board-diagram.png" x="700" y="170" width="330" height="260"/><path d="M220.1 438.1 H600 V100 H791.1 V212.1" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M220.1 438.1 H600 V100 H791.1 V212.1" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="220.1" cy="438.1" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="791.1" cy="212.1" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1120" cy="390" r="28" fill="#3d7ccc" stroke="#0d0f12" stroke-width="2"/><text x="1120" y="397" text-anchor="middle" font-size="20" font-weight="700" fill="#ffffff">S</text><path d="M1088 390H902M914 382L900 390L914 398" fill="none" stroke="#ffcc33" stroke-width="3"/><text x="1120" y="446" text-anchor="middle" font-size="17" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">magnet,</text><text x="1120" y="468" text-anchor="middle" font-size="17" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">south face down</text><text x="230" y="572" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="588" y="84" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_I to J1 A IN</text><text x="865" y="470" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Hall effect sensor board</text></svg>
  </div>
  <figcaption>One ribbon cable from header G_I to J1 A IN, the left socket. Nothing goes into J2 CHAIN. The magnet is held over the SENSOR ring, flat face down.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Plug in the ribbon cable</h3>
    <p>With the controller off, plug the ribbon cable into header <b>G_I</b> of the Prime and into <b>J1 A IN</b> on this board, pin 1 to pin 1 (the triangle on the socket). Leave J2 CHAIN empty. All solder links stay as delivered.</p>
  </li>
  <li class="xb-step">
    <h3>Power on</h3>
    <p>Switch the controller on.</p>
    <p class="xb-expect">The green PWR light is on and the blue FIELD light is dark.</p>
  </li>
  <li class="xb-step">
    <h3>Bring a magnet close</h3>
    <p>Move the flat face of a magnet slowly towards the SENSOR ring, then turn the magnet over and do it again.</p>
    <p class="xb-expect">The FIELD light comes on when the magnet is close, with either face. It may flicker for a moment as it crosses the threshold. That is normal: the light has no hysteresis.</p>
  </li>
  <li class="xb-step">
    <h3>Add the configuration</h3>
    <p>Add the lines of <a href="#config-distance">example 1</a> to the configuration file on the SD card and restart the controller.</p>
  </li>
  <li class="xb-step">
    <h3>Read the field</h3>
    <p>Type <code>get volts hall</code> in the console, with the magnet away, then with its south face close to the sensor, then with its north face.</p>
    <p class="xb-expect">About <code>hall: 110.000000 v</code> with no magnet (anywhere from 106 to 114 on a given board), higher with the south face and lower with the north face, by about 1 for every millitesla. The unit printed is always <code>v</code>.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Smoothieware V2 reads this board through a [voltage monitor](/voltage-monitor): a named entry in the `[voltage monitor]` section of the configuration file, made of an ADC3 channel and a scale. The console command `get volts` prints every monitor, and `get volts NAME` prints one, as the pin voltage multiplied by the scale (the scale is 11 when you leave it out). Only channels ADC3_0 to ADC3_5 are accepted. The Prime already uses ADC3_5 for `vmotor` and ADC3_2 for `vfet`; header G_I brings ADC3_1, ADC3_3 and ADC3_4, which are free. Use each channel once.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Tell how close a magnet is: a clamp, a lid, a lever</td><td>Voltage monitor (V2)</td><td><a href="#config-distance">1. One sensor, magnet distance</a></td></tr>
    <tr><td>See which of three tool docks hold a tool</td><td>Voltage monitor (V2)</td><td><a href="#config-docks">2. Three boards in a chain</a></td></tr>
    <tr><td>A magnet and a knob on the same header</td><td>Voltage monitor (V2) and the <a href="/extensions/rotary-potentiometer-board">rotary potentiometer board</a></td><td><a href="#config-knob">3. Sensor and rotary potentiometer board</a></td></tr>
    <tr><td>Check a magnet by eye, with no firmware</td><td>None</td><td><a href="#config-light">4. The FIELD light alone</a></td></tr>
    <tr><td>Home, probe, stop the machine or switch an output on the field</td><td>Not supported, in V2 or V1</td><td><a href="#config-cannot">5. What the firmware cannot do yet</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

**From reading to millitesla.** A scale of 66.67 (that is 1 &divide; 0.015&nbsp;V per mT) makes the reading about 110 with no field and moves it by 1 per millitesla: 140 means about 30&nbsp;mT of south pole, 80 about 30&nbsp;mT of north pole. The sensor&rsquo;s rest voltage and its sensitivity both vary by about 5&nbsp;% between parts, so note the reading with no magnet once and use your value in place of 110. A scale of 1 gives the plain pin voltage instead. Each `get volts` is a single conversion; read several times and average when the magnet moves.

### 1. One sensor, magnet distance (voltage monitor) {#config-distance}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> One board on G_I, wired as in <a href="#get-started">Get started</a>; a magnet on the part that moves, placed head-on or on a lever as in <a href="#magnet">Where to put the magnet</a>.</p>{:/nomarkdown}

For example, a magnet glued to a cover or a clamp lever, south face towards the sensor when it is closed. Closed reads well above 110; open, the reading drops back to about 110.

```ini
[voltage monitor]
hall = ADC3_1,66.67      # G_I pin 3 (PF10): about 110 with no field, +1 per mT of south pole
```

`get volts hall` prints a line such as `hall: 142.300000 v`: about 32&nbsp;mT of south pole at the sensor. Pick a threshold halfway between your open and closed readings, so that the magnet&rsquo;s position does not have to be exact.

### 2. Three boards in a chain (voltage monitor) {#config-docks}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> Three Hall boards on G_I, each plugged into the CHAIN socket of the one before; one magnet on each tool.</p>{:/nomarkdown}

A tool changer with three docks: each dock holds a board under the place where the tool rests, and each tool carries a magnet, south face down. A tool in its dock reads high on that dock&rsquo;s board; an empty dock reads about 110. Because CHAIN moves pin 4 to pin 3, each board&rsquo;s output reaches a different analog pin of G_I.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Three boards in a chain">
  <svg viewBox="0 0 1200 600" role="img" aria-labelledby="xb-hall-docks-t"><title id="xb-hall-docks-t">Three boards in a chain: a ribbon cable joins header G_I of the Prime to J1 A IN of the first Hall board; a second ribbon cable joins its J2 CHAIN to J1 A IN of the second board; a third joins the second board's J2 CHAIN to J1 A IN of the third board.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="140" width="420" height="420"/><image href="/images/extensions/hall-effect-sensor-board/v02/hall-effect-sensor-board-diagram.png" x="470" y="300" width="230" height="181.2"/><image href="/images/extensions/hall-effect-sensor-board/v02/hall-effect-sensor-board-diagram.png" x="715" y="300" width="230" height="181.2"/><image href="/images/extensions/hall-effect-sensor-board/v02/hall-effect-sensor-board-diagram.png" x="960" y="300" width="230" height="181.2"/><path d="M210.6 462.7 H450 V250 H533.5 V329.4" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M210.6 462.7 H450 V250 H533.5 V329.4" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><path d="M636.5 329.4 V220 H778.5 V329.4" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M636.5 329.4 V220 H778.5 V329.4" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><path d="M881.5 329.4 V220 H1023.5 V329.4" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M881.5 329.4 V220 H1023.5 V329.4" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="210.6" cy="462.7" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="533.5" cy="329.4" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="636.5" cy="329.4" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="778.5" cy="329.4" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="881.5" cy="329.4" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1023.5" cy="329.4" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><text x="220" y="590" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="492" y="236" font-size="18" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_I to J1</text><text x="707" y="206" font-size="18" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">J2 to J1</text><text x="952" y="206" font-size="18" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">J2 to J1</text><text x="585" y="514" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Dock 1</text><text x="585" y="538" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ADC3_1, PF10</text><text x="830" y="514" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Dock 2</text><text x="830" y="538" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ADC3_3, PF6</text><text x="1075" y="514" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Dock 3</text><text x="1075" y="538" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ADC3_4, PF4</text></svg>
  </div>
  <figcaption>Each ribbon cable runs from the right socket, J2 CHAIN, of one board to the left socket, J1 A IN, of the next. All links stay as delivered. A fourth board on the third board&rsquo;s CHAIN would get no analog pin.</figcaption>
</figure>
{:/nomarkdown}

```ini
[voltage monitor]
dock_1 = ADC3_1,66.67    # first board, G_I pin 3 (PF10)
dock_2 = ADC3_3,66.67    # second board, arrives on G_I pin 4 (PF6)
dock_3 = ADC3_4,66.67    # third board, arrives on G_I pin 5 (PF4)
```

`get volts` with no name prints all three, together with the built-in `vmotor` and `vfet`. All three boards run from the controller&rsquo;s 3.3&nbsp;V through G_I, about 4&nbsp;mA each.

### 3. Sensor and rotary potentiometer board (voltage monitor) {#config-knob}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> This board on G_I, the <a href="/extensions/rotary-potentiometer-board">rotary potentiometer board</a> on its CHAIN socket.</p>{:/nomarkdown}

The rotary potentiometer board has its wiper on pin 3 as delivered. Behind this board that pin is G_I pin 4, ADC3_3, and reads 0 to 3.3&nbsp;V over the knob&rsquo;s travel. The magnet here watches a cover, as in example 1.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Sensor and rotary potentiometer board">
  <svg viewBox="0 0 1200 600" role="img" aria-labelledby="xb-hall-knob-t"><title id="xb-hall-knob-t">Sensor and rotary potentiometer board: a ribbon cable joins header G_I of the Prime to J1 A IN of the Hall board; a second ribbon cable joins its J2 CHAIN socket to the A IN socket of the rotary potentiometer board.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="140" width="420" height="420"/><image href="/images/extensions/hall-effect-sensor-board/v02/hall-effect-sensor-board-diagram.png" x="470" y="290" width="330" height="260"/><image href="https://assets.smoothieware.org/images/extensions/rotary-potentiometer-board/rotary-potentiometer-board-diagram.webp" x="870" y="250" width="300" height="300"/><path d="M210.6 462.7 H450 V240 H561.1 V332.1" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M210.6 462.7 H450 V240 H561.1 V332.1" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><path d="M708.9 332.1 V240 H835 V382.6 H902.4" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M708.9 332.1 V240 H835 V382.6 H902.4" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="210.6" cy="462.7" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="561.1" cy="332.1" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="708.9" cy="332.1" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="902.4" cy="382.6" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><text x="220" y="590" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="505" y="226" font-size="18" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_I to J1 A IN</text><text x="772" y="226" font-size="18" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">J2 CHAIN to A IN</text><text x="635" y="584" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Hall board: cover, ADC3_1</text><text x="1020" y="584" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Knob, ADC3_3</text></svg>
  </div>
  <figcaption>The second ribbon cable runs from J2 CHAIN to the potentiometer board&rsquo;s A IN socket. All links stay as delivered on both boards.</figcaption>
</figure>
{:/nomarkdown}

```ini
[voltage monitor]
cover = ADC3_1,66.67     # Hall board, G_I pin 3 (PF10)
knob  = ADC3_3,1         # potentiometer wiper, its pin 3 arrives on G_I pin 4 (PF6): 0 to 3.3
```

No Smoothieware V2 module uses a voltage monitor as a setting, so both are read from the console. ADC3_4 (G_I pin 5) reaches the potentiometer board&rsquo;s pin 4, which that board passes on unused.

### 4. The FIELD light alone {#config-light}

No configuration. The FIELD light works from the 3.3&nbsp;V supply alone, so the board can be used on the bench to find where a magnet&rsquo;s field is strong enough, or to set up a magnet&rsquo;s position before you fix it. Any 3.3&nbsp;V supply on pin 1 (plus) and pin 10 (ground) is enough.

The light does not tell the poles apart. To find the south face of a magnet, put a meter on the **OUT** test pad on the back, against **GND**: above 1.65&nbsp;V means the face towards the sensor is south.

### 5. What the firmware cannot do yet {#config-cannot}

- **Home, probe or stop on the field.** No module treats a voltage monitor as an endstop, a probe or an alarm; the only firmware code that uses a monitor is the motor-voltage check on `vmotor`. For a magnetic endstop, use the [Hall endstop board](/extensions/hall-endstop-breakout), which gives a clean on or off signal.
- **Read pin 3 as a digital input.** With no field the output is 1.65&nbsp;V, between the controller&rsquo;s low limit (0.99&nbsp;V) and its high limit (2.31&nbsp;V), so the pin reads unpredictably; the change is also gradual. That is not a usable switch.
- **Switch an output on the field.** The Switch module has no analog input, and Temperature switch watches temperatures only.
- **Read the board on G_H.** Temperature control would read an ADC1 pin, but only as a thermistor, which turns the voltage into a meaningless temperature.
- **Anything on Smoothieware V1.** Only its temperature control reads analog pins.

Until then, a program on the host can send `get volts hall` over the USB serial console every second or so, read the line `hall: 142.300000 v`, and react, for example by sending Ctrl-X (the single character 0x18), which puts Smoothieware V2 into its halt state. If you need any of this in the firmware, email [wolf.arthur@gmail.com](mailto:wolf.arthur@gmail.com).

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>get volts</code></td><td>Prints every voltage monitor, one per line, as <code>name: value v</code></td></tr>
    <tr><td><code>get volts hall</code></td><td>Prints only the monitor named <code>hall</code></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

See the [console commands](/console-commands) page for the rest.

### Good to know {#good-to-know}

- Steel screws or a steel bracket near the sensor bend the field and shift the reading. The two lower holes are 10&nbsp;mm from the sensor: use brass or nylon screws there, and note the rest reading again once the board is mounted.
- The FIELD threshold of 21&nbsp;mT is a typical value. The sensor&rsquo;s sensitivity varies by about 5&nbsp;% between parts, which moves it by a few millitesla.
- The sensitivity rises by about 0.12&nbsp;% per &deg;C, to compensate the usual weakening of magnets as they warm. The rest voltage moves by at most about 33&nbsp;mV (about 2&nbsp;mT) between &minus;40 and 125&nbsp;&deg;C.
- The reading follows the 3.3&nbsp;V supply: the sensor and the controller&rsquo;s converter both use it, so a small change in that supply cancels out.
- The output filter limits the response to about 1.6&nbsp;kHz and settles in under 0.5&nbsp;ms, far faster than you can read it from the console.

## How it works {#how-it-works}

The <a href="/images/extensions/hall-effect-sensor-board/datasheets/drv5055.pdf">DRV5055A3</a> contains a Hall element, a thin plate carrying a current. A magnetic field across the plate pushes the moving charges to one side, which creates a small voltage across it: the Hall effect. The chip amplifies that voltage and adds it to half its supply, so its output sits at 1.65&nbsp;V with no field and moves by 15&nbsp;mV per millitesla, up for a south pole facing the top of the package and down for a north pole. Only the field crossing the package from top to bottom counts.

The output passes through 1&nbsp;k&Omega; and 100&nbsp;nF to pin 3. The filter takes out most of the sensor&rsquo;s noise and keeps the cable from loading its output directly.

The FIELD light is driven by a window comparator: two <a href="/images/extensions/hall-effect-sensor-board/datasheets/lmv331.pdf">LMV331</a> comparators, one checking whether the output is above 1.96&nbsp;V (about 21&nbsp;mT of south pole), the other whether it is below 1.34&nbsp;V (about 21&nbsp;mT of north pole). A 10&nbsp;k&Omega;, 4.7&nbsp;k&Omega; and 10&nbsp;k&Omega; divider on the 3.3&nbsp;V supply sets the two levels. Each comparator can pull the light&rsquo;s cathode to ground, so either one lights it. They watch the sensor output before the filter, so a board on the cable cannot affect the light. There is no hysteresis: with the magnet right at the threshold, the light can flicker.

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-green"></span>PWR</th><th><span class="xb-led xb-led-blue"></span>FIELD</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Below the sockets, left of centre</td><td>Below the sockets, right of centre</td></tr>
    <tr><td>Lit means</td><td>3.3&nbsp;V is present</td><td>The field at the sensor is stronger than about 21&nbsp;mT, either pole</td></tr>
    <tr><td>Flickering means</td><td>—</td><td>The field is right at the threshold (no hysteresis)</td></tr>
    <tr><td>Dark means</td><td>No 3.3&nbsp;V, or link JP1 cut</td><td>Weaker field, no 3.3&nbsp;V, or link JP2 cut</td></tr>
    <tr><td>Turn off by cutting</td><td>JP1</td><td>JP2</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The green light draws 1.3&nbsp;mA and the blue one 0.6&nbsp;mA while lit (simulated). The blue light may be dim. With a very strong south pole, beyond about 57&nbsp;mT, the sensor output rises above the range the comparators are specified for; the comparator&rsquo;s data sheet says the light should then stay lit, but this has not been checked on a board.

## Options {#options}

All eight solder links are on the back, and all ship bridged: the action is to **cut** one, never to add solder. Seen from the back, with the sockets at the top, the six chain links sit in one row under the sockets and read **JP9 JP8 JP7 JP6 JP5 JP4** from left to right, as printed under them (**LINKS JP9 8 7 6 5 4**). The two light links sit in the middle, **JP2** on the left and **JP1** on the right, each printed with its name. Under them the board reads **LED OFF: CUT JP1 JP2**.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Solder links on the back">
  <svg viewBox="0 0 1200 480" role="img" aria-labelledby="xb-hall-links-t"><title id="xb-hall-links-t">The back of the board with the six chain links in a row under the sockets, the two light links in the middle and the three test pads at the bottom marked. On the right, one link enlarged as delivered, bridged, and after it has been cut.</title>
    <image href="/images/extensions/hall-effect-sensor-board/v02/hall-effect-sensor-board-back.png" x="20" y="60" width="460" height="356.2"/>
    <rect x="105" y="126" width="306" height="40" rx="2" fill="none" stroke="#ffcc33" stroke-width="2.5"/>
    <rect x="156" y="200" width="188" height="40" rx="2" fill="none" stroke="#ffcc33" stroke-width="2.5"/>
    <rect x="172" y="362" width="156" height="40" rx="2" fill="none" stroke="#a9b4c2" stroke-width="2"/>
    <text x="250" y="40" text-anchor="middle" font-size="18" font-weight="700" fill="#eaeaea">Back of the board</text>
    <text x="417" y="151" font-size="15" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">chain links</text>
    <text x="350" y="225" font-size="15" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">light links</text>
    <text x="334" y="387" font-size="15" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">test pads</text>
    <g font-size="15" fill="#eaeaea" text-anchor="middle"><text x="700" y="60" font-weight="700">As delivered: bridged</text><text x="1000" y="60" font-weight="700">Cut</text></g>
    <g fill="#c9a14a"><rect x="680" y="90" width="40" height="26" rx="5"/><rect x="680" y="120" width="40" height="26" rx="5"/><rect x="694" y="112" width="12" height="12"/><rect x="980" y="90" width="40" height="26" rx="5"/><rect x="980" y="120" width="40" height="26" rx="5"/></g>
    <path d="M972 118H1028" stroke="#ff5d5d" stroke-width="3"/>
    <g font-size="15" fill="#d0d0d0" text-anchor="middle"><text x="700" y="176">a thin copper bridge joins the pads</text><text x="1000" y="176">cut it with a sharp knife</text></g>
    <g font-size="15" fill="#eaeaea"><text x="560" y="240">JP4 cut: <tspan fill="#b3b3b3">PF6 no longer reaches CHAIN pin 3</tspan></text><text x="560" y="268">JP5 cut: <tspan fill="#b3b3b3">PF4 no longer reaches CHAIN pin 4</tspan></text><text x="560" y="296">JP6 to JP9 cut: <tspan fill="#b3b3b3">that pin stops at this board</tspan></text><text x="560" y="324">JP1, JP2 cut: <tspan fill="#b3b3b3">PWR, FIELD light off</tspan></text></g>
    <text x="850" y="390" text-anchor="middle" font-size="15" fill="#ffcc33">Check with a meter that the cut link is open.</text>
    <text x="850" y="414" text-anchor="middle" font-size="15" fill="#ffcc33">To undo a cut, bridge the two pads again with solder.</text>
  </svg>
  </div>
  <figcaption>Left: a render of the back, with the sockets at the top, so left and right are swapped compared with the board tour. Right: one link as delivered and after cutting.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Printed</th><th>As delivered</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td>JP4</td><td>LINKS JP9 8 7 6 5 <b>4</b>: last in the row</td><td>Bridged</td><td>Passes controller pin 4 (<code>PF6</code> on G_I) to CHAIN pin 3</td></tr>
    <tr><td>JP5</td><td>LINKS JP9 8 7 6 <b>5</b> 4: fifth</td><td>Bridged</td><td>Passes controller pin 5 (<code>PF4</code> on G_I) to CHAIN pin 4</td></tr>
    <tr><td>JP6</td><td>LINKS JP9 8 7 <b>6</b> 5 4: fourth</td><td>Bridged</td><td>Passes pin 6 to CHAIN pin 6</td></tr>
    <tr><td>JP7</td><td>LINKS JP9 8 <b>7</b> 6 5 4: third</td><td>Bridged</td><td>Passes pin 7 to CHAIN pin 7</td></tr>
    <tr><td>JP8</td><td>LINKS JP9 <b>8</b> 7 6 5 4: second</td><td>Bridged</td><td>Passes pin 8 to CHAIN pin 8</td></tr>
    <tr><td>JP9</td><td>LINKS <b>JP9</b> 8 7 6 5 4: first</td><td>Bridged</td><td>Passes pin 9 to CHAIN pin 9</td></tr>
    <tr><td>JP1</td><td>JP1, middle, right</td><td>Bridged</td><td>Green PWR light; cut to switch it off</td></tr>
    <tr><td>JP2</td><td>JP2, middle, left</td><td>Bridged</td><td>Blue FIELD light; cut to switch it off</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The sensor output on pin 3 has no link: it is always connected. Cut a chain link when the board on CHAIN must not see that controller pin, for example to keep a pin free for something else on the cable.

### Test pads {#test-pads}

Three round pads in a row at the bottom of the back, for a meter or an oscilloscope probe, each printed with its name: **3V3**, **GND** and **OUT**. Seen from the back they read OUT, GND, 3V3 from left to right. OUT is the sensor output after the filter, the same voltage as pin 3.

## Chaining a second board {#chaining}

One G_I header, several boards. CHAIN gives the next board power and controller pins 4 to 9. Pins 4 and 5 move down one place on the way, so the analog pins of G_I come out one after the other on the next board&rsquo;s pin 3: up to three Hall boards on one header, each with its own analog pin, as in [example 2](#config-docks).

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="How the controller pins reach CHAIN">
  <svg viewBox="0 0 1000 440" role="img" aria-labelledby="xb-hall-map-t"><title id="xb-hall-map-t">Pin mapping between J1 A IN and J2 CHAIN. Pins 1, 2 and 10 pass straight through. Pin 3 carries the sensor output and ends on this board. Pin 4 goes through JP4 to CHAIN pin 3. Pin 5 goes through JP5 to CHAIN pin 4. Pins 6 to 9 go through JP6 to JP9 to CHAIN pins 6 to 9. CHAIN pin 5 is not connected.</title>
    <rect x="200" y="20" width="600" height="400" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/>
    <text x="500" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Hall effect sensor board</text>
    <text x="100" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#ffcc33">J1 A IN</text><text x="900" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#ffcc33">J2 CHAIN</text>
    <g font-size="14" fill="#eaeaea">
      <text x="20" y="85">1, 2, 10 power</text><text x="980" y="85" text-anchor="end">1, 2, 10</text>
      <text x="20" y="135">3 OUT <tspan fill="#b3b3b3">PF10</tspan></text>
      <text x="20" y="185">4 <tspan fill="#b3b3b3">PF6</tspan></text><text x="980" y="185" text-anchor="end">3</text>
      <text x="20" y="235">5 <tspan fill="#b3b3b3">PF4</tspan></text><text x="980" y="235" text-anchor="end">4</text>
      <text x="20" y="285">6 to 9</text><text x="980" y="285" text-anchor="end">6 to 9</text>
      <text x="980" y="404" text-anchor="end">5: nothing</text>
    </g>
    <g stroke-width="3" fill="none">
      <path d="M130 80H915" stroke="#ff5d5d"/>
      <path d="M130 130H380" stroke="#4be07f"/>
      <path d="M130 180H460" stroke="#5fb3ff"/><path d="M494 180H915" stroke="#5fb3ff"/>
      <path d="M130 230H460" stroke="#5fb3ff"/><path d="M494 230H915" stroke="#5fb3ff"/>
      <path d="M130 280H460" stroke="#5fb3ff"/><path d="M494 280H915" stroke="#5fb3ff"/>
    </g>
    <g fill="#e0b84a" stroke="#6b5310"><rect x="460" y="172" width="16" height="16" rx="2"/><rect x="478" y="172" width="16" height="16" rx="2"/><rect x="460" y="222" width="16" height="16" rx="2"/><rect x="478" y="222" width="16" height="16" rx="2"/><rect x="460" y="272" width="16" height="16" rx="2"/><rect x="478" y="272" width="16" height="16" rx="2"/></g>
    <g fill="#e0b84a"><rect x="472" y="177" width="10" height="6"/><rect x="472" y="227" width="10" height="6"/><rect x="472" y="277" width="10" height="6"/></g>
    <g font-size="13" fill="#b3b3b3">
      <text x="388" y="134">sensor output, through 1 kΩ</text>
      <text x="458" y="164">JP4</text><text x="458" y="214">JP5</text><text x="446" y="264">JP6 to JP9</text>
      <text x="560" y="72">passed straight on</text><text x="700" y="172">pin 4 leaves on pin 3</text><text x="700" y="222">pin 5 leaves on pin 4</text><text x="700" y="272">passed straight on</text>
    </g>
  </svg>
  </div>
  <figcaption>As delivered every link is bridged. The sensor output stops at this board; pins 4 and 5 move down one place, pins 6 to 9 do not.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Controller pin (G_I)</th><th>Arrives on J1 pin</th><th>Leaves on CHAIN pin</th><th>How</th><th>What the next board can use it for</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V, 5&nbsp;V, ground</td><td>1, 2, 10</td><td>1, 2, 10</td><td>Straight through, not fused</td><td>Power; every board draws from the controller</td></tr>
    <tr><td><code>PF10</code>, ADC3_1</td><td>3</td><td>—</td><td>This board&rsquo;s output</td><td>—</td></tr>
    <tr><td><code>PF6</code>, ADC3_3</td><td>4</td><td>3</td><td>JP4, bridged</td><td>An analog input: a second Hall board&rsquo;s output, or a potentiometer wiper</td></tr>
    <tr><td><code>PF4</code>, ADC3_4</td><td>5</td><td>4</td><td>JP5, bridged</td><td>An analog input; behind a second Hall board it becomes a third board&rsquo;s pin 3</td></tr>
    <tr><td><code>PI8</code>, <code>PE4</code>, <code>PI9</code>, <code>PC13</code></td><td>6 to 9</td><td>6 to 9</td><td>JP6 to JP9, bridged</td><td>Digital inputs or outputs</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Where each Hall board&rsquo;s output arrives, with every link as delivered:

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Board in the chain</th><th>Its pin 3 is G_I pin</th><th>Controller pin</th><th>Voltage monitor</th></tr></thead>
  <tbody>
    <tr><td>First, on G_I</td><td>3</td><td><code>PF10</code></td><td><code>ADC3_1</code></td></tr>
    <tr><td>Second</td><td>4</td><td><code>PF6</code></td><td><code>ADC3_3</code></td></tr>
    <tr><td>Third</td><td>5</td><td><code>PF4</code></td><td><code>ADC3_4</code></td></tr>
    <tr><td>Fourth</td><td>none: CHAIN pin 5 of the first board is not connected</td><td>—</td><td>—</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Two rules. A board behind this one must not drive CHAIN pin 3 or 4 with more than 3.3&nbsp;V, since those are analog pins of the controller. And CHAIN pin 5 carries nothing, so a board that needs a signal there does not work behind this one. Other boards with an analog output on pin 3, such as the [rotary potentiometer board](/extensions/rotary-potentiometer-board), chain the same way, as in [example 3](#config-knob).

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>Green PWR light dark</td><td>No 3.3&nbsp;V: cable reversed, in the wrong header, or in J2 CHAIN instead of J1 A IN; or JP1 cut</td><td>Controller off; check that the cable goes from G_I to the left socket, pin 1 to pin 1</td></tr>
    <tr><td><code>get volts hall</code> prints nothing, or the monitor is missing from <code>get volts</code></td><td>The section or the channel name is wrong, or the channel is already used (ADC3_2 and ADC3_5 belong to <code>vfet</code> and <code>vmotor</code>)</td><td>Check the spelling of <code>[voltage monitor]</code> and <code>ADC3_1</code>; restart after editing</td></tr>
    <tr><td>The reading wanders and ignores the magnet</td><td>The board is not on G_I: the pin read is not connected to anything</td><td>Move the cable to G_I; on G_H the board cannot be read</td></tr>
    <tr><td>The reading barely changes with the magnet</td><td>The magnet is side-on, with its poles beside the sensor, or too far away</td><td>Point a flat face of the magnet straight at the SENSOR ring</td></tr>
    <tr><td>The reading falls instead of rising</td><td>The north face points at the sensor, or the magnet is behind the board</td><td>Turn the magnet over, or use the falling reading</td></tr>
    <tr><td>The reading stops at about 3.1 &times; scale (or 0.2 &times; scale)</td><td>The field is beyond the sensor&rsquo;s range</td><td>Move the magnet further away or use a weaker one</td></tr>
    <tr><td>Rest reading moved after mounting</td><td>Steel screws, a steel bracket or another magnet nearby</td><td>Use brass or nylon screws; note the new rest value</td></tr>
    <tr><td>FIELD light flickers</td><td>The field is right at the threshold; the light has no hysteresis</td><td>Expected. Move the magnet a little closer or further</td></tr>
    <tr><td>Reading changes but the FIELD light stays dark</td><td>The field is under 21&nbsp;mT, JP2 is cut, or the blue light is too dim to see</td><td>Bring the magnet closer; check JP2; look at the light in shade</td></tr>
    <tr><td>FIELD light goes dark with a very strong south pole</td><td>Not expected from the comparator&rsquo;s data sheet, but not checked on a board yet</td><td>Please report it, with the reading at the time</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) and include your configuration file, the output of `get volts` and a photograph of the board and magnet.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/hall-effect-sensor-board/v02/hall-effect-sensor-board-v02-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram, version v02</td></tr>
    <tr><td><a href="/images/extensions/hall-effect-sensor-board/v02/hall-effect-sensor-board-v02-bom.csv">Parts list (CSV)</a></td><td>Every component with its value, footprint, maker and part number</td></tr>
    <tr><td><a href="/images/extensions/hall-effect-sensor-board/v02/hall-effect-sensor-board-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/hall-effect-sensor-board/v02/hall-effect-sensor-board-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-hall-mount-t">
  <title id="xb-hall-mount-t">Mounting drawing of the Hall effect sensor board, component side: outline 31 by 24 millimetres with 4 mounting holes and the sensor centre at 15.50, 21.00. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="260.4" y="78.0" width="439.2" height="340.0" rx="14.2" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M260.4 56H699.6"/><path d="M260.4 50V62"/><path d="M699.6 50V62"/><path d="M725.6 78.0V418.0"/><path d="M719.6 78.0h12"/><path d="M719.6 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">31</text>
  <text x="737.6" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">24</text>
  <circle cx="260.4" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="248.4" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M202.4 104.0h30" fill="none"/><path d="M236.4 104.0l-8 -4v8z"/><path d="M202.4 104.0v30" fill="none"/><path d="M202.4 138.0l-4 -8h8z"/></g>
  <text x="240.4" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="198.4" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="338.3" cy="219.7" r="22.7" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M311.7 219.7h53.3M338.3 193.0v53.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="315.7" y="262.3" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.50, 10.00</text>
  <circle cx="621.7" cy="219.7" r="22.7" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M595.0 219.7h53.3M621.7 193.0v53.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="644.3" y="262.3" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  25.50, 10.00</text>
  <circle cx="338.3" cy="361.3" r="22.7" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M311.7 361.3h53.3M338.3 334.7v53.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="315.7" y="328.7" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.50, 20.00</text>
  <circle cx="621.7" cy="361.3" r="22.7" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M595.0 361.3h53.3M621.7 334.7v53.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="644.3" y="328.7" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  25.50, 20.00</text>
  <path d="M468.0 375.5H492.0M480.0 363.5V387.5" stroke="#e0a877" stroke-width="2"/>
  <circle cx="480.0" cy="375.5" r="5" fill="#e0a877"/>
  <path d="M480.0 392V426" stroke="#e0a877" stroke-width="1.2"/>
  <text x="480.0" y="442" text-anchor="middle" font-size="13" fill="#e0a877">sensor centre 15.50, 21.00</text>
  <text x="480.0" y="468.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 31 × 24&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour. Holes 3.2&nbsp;mm for M3 screws.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Feature</th><th>X (mm)</th><th>Y (mm)</th><th>Size</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>Hole 1</td><td>5.50</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>Hole 2</td><td>25.50</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>Hole 3</td><td>5.50</td><td>20.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>Hole 4</td><td>25.50</td><td>20.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>Sensor (package centre)</td><td>15.50</td><td>21.00</td><td>SOT-23</td><td>The point to aim the magnet at; the sensing element is 0.65&nbsp;mm below the top of the package</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Positions are centres, in millimetres, measured from the top-left corner with the board seen from the component side. The two sockets stand along the top edge, facing outwards, and each has two small locating pegs through the board (1.19&nbsp;mm holes at X 2.23, 13.97, 17.03 and 28.77, Y 3.20); leave room above them for the ribbon plugs. The holes are on a 10&nbsp;mm grid, so the board fits a perforated mounting plate with that pitch. The holes are not connected to anything. The two lower holes are 10&nbsp;mm from the sensor: use brass or nylon screws.

## Appendix: electrical specifications {#electrical}

Every figure is from a data sheet, calculated from the design, simulated, or a design target, as the last column says. Nothing on this page has been measured on a built board.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage</td><td>J1 pin 1</td><td>3.0&nbsp;V</td><td>3.3&nbsp;V</td><td>3.63&nbsp;V</td><td>Data sheet: the DRV5055&rsquo;s 3.3&nbsp;V operating range. The comparators accept 2.7 to 5.5&nbsp;V</td></tr>
    <tr><td>Supply current</td><td>J1 pin 1</td><td>—</td><td>3.5&nbsp;mA, FIELD dark; 4.0&nbsp;mA, lit</td><td>6.3&nbsp;mA</td><td>Calculated. Typical: sensor 2&nbsp;mA, comparators 26&nbsp;&micro;A each, divider 134&nbsp;&micro;A, PWR light 1.27&nbsp;mA, FIELD light 0.56&nbsp;mA (lights and divider simulated). Upper: sensor 4&nbsp;mA maximum, comparators 150&nbsp;&micro;A maximum each (5&nbsp;V table, &minus;40 to 125&nbsp;&deg;C)</td></tr>
    <tr><td>5&nbsp;V</td><td>J1 pin 2</td><td>—</td><td>—</td><td>—</td><td>Not used on the board; passed to CHAIN pin 2</td></tr>
    <tr><td>Output with no field</td><td>J1 pin 3</td><td>1.59&nbsp;V</td><td>1.65&nbsp;V</td><td>1.71&nbsp;V</td><td>Data sheet, DRV5055 at 3.3&nbsp;V, 25&nbsp;&deg;C</td></tr>
    <tr><td>Sensitivity</td><td>J1 pin 3</td><td>14.3&nbsp;mV/mT</td><td>15&nbsp;mV/mT</td><td>15.8&nbsp;mV/mT</td><td>Data sheet, DRV5055A3 at 3.3&nbsp;V, 25&nbsp;&deg;C. Rises by 0.04 to 0.2&nbsp;%/&deg;C (0.12 typical)</td></tr>
    <tr><td>Linear field range</td><td>Sensor</td><td>&minus;88&nbsp;mT</td><td>—</td><td>+88&nbsp;mT</td><td>Data sheet, minimum range at 3.3&nbsp;V, 25&nbsp;&deg;C</td></tr>
    <tr><td>Output range</td><td>J1 pin 3</td><td>0.2&nbsp;V</td><td>—</td><td>3.1&nbsp;V</td><td>Data sheet: linear output range, supply minus 0.2&nbsp;V</td></tr>
    <tr><td>Output resistance</td><td>J1 pin 3</td><td>—</td><td>1&nbsp;k&Omega;</td><td>—</td><td>Design: series resistor, with 100&nbsp;nF to ground</td></tr>
    <tr><td>Output filter corner</td><td>J1 pin 3</td><td>—</td><td>1.59&nbsp;kHz</td><td>—</td><td>Simulated. The sensor alone reaches 20&nbsp;kHz (data sheet)</td></tr>
    <tr><td>Settling after a field step</td><td>J1 pin 3</td><td>—</td><td>0.46&nbsp;ms</td><td>1&nbsp;ms</td><td>Simulated, to 99&nbsp;%; upper value is the design limit</td></tr>
    <tr><td>Noise</td><td>Sensor</td><td>—</td><td>0.2&nbsp;mT peak to peak</td><td>—</td><td>Data sheet, typical, at 3.3&nbsp;V over the full 20&nbsp;kHz; the filter reduces it</td></tr>
    <tr><td>FIELD threshold, south</td><td>FIELD light</td><td>—</td><td>+20.9&nbsp;mT (1.96&nbsp;V)</td><td>—</td><td>Simulated with the typical sensitivity; the sensitivity tolerance moves it by a few millitesla</td></tr>
    <tr><td>FIELD threshold, north</td><td>FIELD light</td><td>—</td><td>&minus;20.9&nbsp;mT (1.34&nbsp;V)</td><td>—</td><td>As above</td></tr>
    <tr><td>FIELD hysteresis</td><td>FIELD light</td><td>—</td><td>0</td><td>—</td><td>Design: none, so the light can flicker at the threshold</td></tr>
    <tr><td>FIELD with a strong south pole</td><td>Beyond about +57&nbsp;mT</td><td>—</td><td>—</td><td><b>Open</b></td><td>The sensor output then exceeds the comparators&rsquo; specified input range. Not simulated (ideal comparator model) and not checked on a board</td></tr>
    <tr><td>Green light current</td><td>PWR, 1&nbsp;k&Omega;</td><td>—</td><td>1.27&nbsp;mA</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Blue light current</td><td>FIELD while lit, 1&nbsp;k&Omega;</td><td>—</td><td>0.56&nbsp;mA</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Operating temperature</td><td>Sensor and comparators</td><td>&minus;40&nbsp;&deg;C</td><td>—</td><td>125&nbsp;&deg;C</td><td>Data sheets</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These are the limits of the parts, from their data sheets: values never to be reached, not operating conditions.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>Sensor</td><td>Supply voltage of the <a href="/images/extensions/hall-effect-sensor-board/datasheets/drv5055.pdf">DRV5055</a></td><td>&minus;0.3 to 7&nbsp;V</td></tr>
    <tr><td>Sensor</td><td>Output voltage</td><td>&minus;0.3&nbsp;V to supply + 0.3&nbsp;V: never drive pin 3 from outside</td></tr>
    <tr><td>Sensor</td><td>Output current (recommended operating maximum)</td><td>&plusmn;1&nbsp;mA</td></tr>
    <tr><td>Sensor</td><td>Magnetic field</td><td>Unlimited: no magnet damages it</td></tr>
    <tr><td>Sensor</td><td>Static discharge, human body model</td><td>&plusmn;2.5&nbsp;kV</td></tr>
    <tr><td>Comparators</td><td>Supply voltage of the <a href="/images/extensions/hall-effect-sensor-board/datasheets/lmv331.pdf">LMV331</a></td><td>5.5&nbsp;V</td></tr>
    <tr><td>Comparators</td><td>Voltage on either input</td><td>0&nbsp;V to the supply</td></tr>
    <tr><td>Comparators</td><td>Static discharge, human body model</td><td>&plusmn;2&nbsp;kV</td></tr>
    <tr><td>Capacitors</td><td>C1, C2, C3, 100&nbsp;nF X7R</td><td>50&nbsp;V rated</td></tr>
    <tr><td>Storage</td><td>Both chips</td><td>&minus;65 to 150&nbsp;&deg;C</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

The board&rsquo;s circuit was simulated with ngspice: the output filter, and the FIELD window comparator with its divider and both lights.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Simulated quantity</th><th>Result</th><th>Limit</th></tr></thead>
  <tbody>
    <tr><td>Settling of pin 3 after a field step, to 99&nbsp;%</td><td>0.46&nbsp;ms</td><td>below 1&nbsp;ms</td></tr>
    <tr><td>Output filter corner frequency</td><td>1.59&nbsp;kHz</td><td>1 to 2&nbsp;kHz</td></tr>
    <tr><td>FIELD light threshold, south pole (15&nbsp;mV/mT)</td><td>+20.9&nbsp;mT</td><td>15 to 30&nbsp;mT</td></tr>
    <tr><td>FIELD light threshold, north pole</td><td>&minus;20.9&nbsp;mT</td><td>&minus;30 to &minus;15&nbsp;mT</td></tr>
    <tr><td>Blue FIELD light current while lit</td><td>0.56&nbsp;mA</td><td>0.2 to 1.5&nbsp;mA</td></tr>
    <tr><td>Green PWR light current</td><td>1.27&nbsp;mA</td><td>0.5 to 2.0&nbsp;mA</td></tr>
    <tr><td>Threshold divider current</td><td>134&nbsp;&micro;A</td><td>below 200&nbsp;&micro;A</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated: the magnetic response itself, its offset and temperature drift (there is no model of the sensor; it is replaced by a voltage source); the comparators&rsquo; behaviour above their input range (an ideal comparator was used); and the real forward voltage and brightness of the lights.

## Appendix: datasheets {#datasheets}

{::nomarkdown}
<div class="xb-cards">
<figure class="xb-fig"><a href="/images/extensions/hall-effect-sensor-board/datasheets/drv5055.pdf"><img src="/images/extensions/hall-effect-sensor-board/datasheets/drv5055-page1.png" alt="First page of the DRV5055 datasheet" loading="lazy" width="300"></a><figcaption><a href="/images/extensions/hall-effect-sensor-board/datasheets/drv5055.pdf">DRV5055 Ratiometric Linear Hall Effect Sensor (Rev. C)</a> · Texas Instruments · 35 pages. The Hall sensor; this board uses the A3 sensitivity.</figcaption></figure>
<figure class="xb-fig"><a href="/images/extensions/hall-effect-sensor-board/datasheets/lmv331.pdf"><img src="/images/extensions/hall-effect-sensor-board/datasheets/lmv331-page1.png" alt="First page of the LMV331 datasheet" loading="lazy" width="300"></a><figcaption><a href="/images/extensions/hall-effect-sensor-board/datasheets/lmv331.pdf">LMV331 Single, LMV393 Dual, LMV339 Quad General-Purpose Low-Voltage Comparators (Rev. V)</a> · Texas Instruments · 44 pages. The two FIELD light comparators.</figcaption></figure>
</div>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
