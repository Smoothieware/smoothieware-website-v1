---
layout: default
title: "Filament progress sensor"
description: "An optical sensor board that watches the filament itself move, with a PixArt PAT9125EL laser tracking chip: pinout, wiring, holder, lights, chaining, solder links, limits and files. Smoothieware has no driver for it yet."
permalink: /extensions/filament-progress-sensor
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Sensors</p>
    <span id="filament-progress-sensor"></span>
    <p class="xb-lead">Watch the filament itself, not a wheel. A <a href="/images/extensions/filament-progress-sensor/pat9125el.pdf">PAT9125EL</a> optical tracking chip, a tiny infrared laser and camera like the ones in an optical mouse, looks at the filament through its window and counts how far it moves. A controller can then compare that with what the extruder pushed. One ribbon cable connects it, three lights show power, motion and bus activity, and a second socket passes the bus on to another board.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/filament-progress-sensor/v31/filament-progress-sensor-diagram.png" alt="Top view of the filament progress sensor: the S IN and CHAIN sockets side by side along the top edge, the optical sensor in the middle on the line marked FILAMENT, a row of three lights marked PWR, MOT and SPI along the bottom edge, and a mounting hole near each corner.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  Smoothieware has no driver for this sensor: neither Smoothieware V2 nor V1 has a module that reads the PAT9125EL, so the firmware cannot yet use the movement it measures. If you have a use for this board, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>: we will implement it, or help you implement it, when it could serve others too, and possibly even otherwise.
</sl-alert>
<div class="xb-stats">
  <div class="xb-stat"><b>PAT9125EL</b><span>optical tracking chip with an 850&nbsp;nm laser</span></div>
  <div class="xb-stat"><b>3 to 6 mm</b><span>filament above the sensor window, design target</span></div>
  <div class="xb-stat"><b>3.3 V</b><span>supply and logic; 5&nbsp;V is only passed on</span></div>
  <div class="xb-stat"><b>3 lights</b><span>PWR, MOT and SPI</span></div>
  <div class="xb-stat"><b>No driver</b><span>in Smoothieware V2 or V1</span></div>
  <div class="xb-stat"><b>31 &times; 27</b><span>millimetres, four M3 holes on a 20 &times; 10&nbsp;mm rectangle</span></div>
</div>
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  This board has not been built or tested. Nothing on this page has been measured on a real board: every figure comes from a data sheet, a calculation or a simulation. The holder that keeps the filament over the sensor is yours to design and print, and how well the chip tracks real filament (colour, gloss, transparent filament, dust) is not known yet.
</sl-alert>
{:/nomarkdown}

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Measure the movement of the filament itself, so that a controller can notice a jam, a slipping extruder or an empty spool</td></tr>
    <tr><td>Sensor</td><td>PixArt <a href="/images/extensions/filament-progress-sensor/pat9125el.pdf">PAT9125EL</a> optical tracking chip with a built-in 850&nbsp;nm infrared laser (VCSEL). It counts movement in two directions and reports it over a three-wire SPI port; a MOTION output goes low when it has counted movement</td></tr>
    <tr><td>Filament position</td><td>Along the line printed <code>&lt; FILAMENT &gt;</code>, over the sensor window, 3 to 6&nbsp;mm above it (design target). The holder is not part of the board</td></tr>
    <tr><td>Interface</td><td>SPI on the controller&rsquo;s SPI1 pins, a dedicated chip select, and the MOTION output. MISO passes through a buffer (<a href="/images/extensions/filament-progress-sensor/sn74lvc1g125.pdf">SN74LVC1G125</a>) that is switched off unless this board is selected; ESD protection (<a href="/images/extensions/filament-progress-sensor/tpd4e1u06.pdf">TPD4E1U06</a>) on the clock, MISO, MOTION and chip select</td></tr>
    <tr><td>Supply</td><td>3.3&nbsp;V from the controller, about 3.1&nbsp;mA with all lights on (calculated, typical). The 5&nbsp;V pin is not used on the board</td></tr>
    <tr><td>Lights</td><td>Green PWR; blue MOT, lit while MOTION is low; blue SPI, lit while this board is selected. A <a href="/images/extensions/filament-progress-sensor/74lvc3g17.pdf">74LVC3G17</a> drives the blue ones. Each can be switched off with a link on the back</td></tr>
    <tr><td>Connectors</td><td>Two 10-contact Gadgeteer sockets (Samtec SHF-105, 1.27&nbsp;mm pitch): S IN and CHAIN</td></tr>
    <tr><td>Chaining</td><td>CHAIN passes 3.3&nbsp;V, 5&nbsp;V, ground, the SPI bus and the two spare controller pins, through links that ship bridged</td></tr>
    <tr><td>Laser</td><td>The chip&rsquo;s maker states a Class 1 laser power level (IEC/EN 60825-1). The light is infrared and invisible. Printed <code>CLASS 1 LASER</code> on the front and <code>850NM CLASS 1 LASER</code> on the back</td></tr>
    <tr><td>Size</td><td>31 &times; 27&nbsp;mm, four M3 holes on a 20 &times; 10&nbsp;mm rectangle (10&nbsp;mm grid)</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> header G_E (wiring only: no firmware driver)</td></tr>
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
      <img src="/images/extensions/filament-progress-sensor/v31/filament-progress-sensor-diagram.png" alt="Top view of the filament progress sensor with 12 numbered markers that are explained in the list below.">
      <a class="xb-mk" href="#tour-1" style="left:50.0%;top:55.2%" aria-label="1: optical sensor">1<span class="xb-pop"><b>Optical sensor</b> — The PAT9125EL lights the filament with its infrared laser and follows the surface texture as it moves. Its window faces up; the filament passes 3 to 6&nbsp;mm above it. <i>Only parts 0.9&nbsp;mm high or lower stand within 5&nbsp;mm of its centre, and no white print.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-2" style="left:19.8%;top:55.0%" aria-label="2: filament line">2<span class="xb-pop"><b>Filament line</b> — Printed <code>&lt; FILAMENT &gt;</code>: the filament runs along this line, in either direction, 15&nbsp;mm from the top edge.</span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:62.4%;top:35.5%" aria-label="3: miso buffer">3<span class="xb-pop"><b>MISO buffer</b> — An SN74LVC1G125 passes the sensor&rsquo;s data to the MISO pin only while this board&rsquo;s chip select is low, so another board on the same bus can answer the rest of the time.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:48.2%;top:29.0%" aria-label="4: spi resistors">4<span class="xb-pop"><b>SPI resistors</b> — 3.3&nbsp;k&Omega; joins MOSI to the sensor&rsquo;s single data pin, the three-wire arrangement of the sensor&rsquo;s data sheet; 10&nbsp;k&Omega; holds the chip select high when the controller does not drive it.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:36.4%;top:31.7%" aria-label="5: protection array">5<span class="xb-pop"><b>Protection array</b> — A TPD4E1U06 clamps electrostatic discharges on the clock, MISO, MOTION and chip-select lines of the socket.</span></a>
      <a class="xb-mk" href="#tour-6" style="left:75.8%;top:55.2%" aria-label="6: supply capacitors">6<span class="xb-pop"><b>Supply capacitors</b> — Smooth the 3.3&nbsp;V supply of the sensor and its laser. A 4.7&nbsp;&micro;F capacitor beside the sensor steadies its internal 1.8&nbsp;V supply.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:50.0%;top:79.3%" aria-label="7: light driver">7<span class="xb-pop"><b>Light driver</b> — A 74LVC3G17 switches the MOT and SPI lights, so the lights never load the MOTION pin or the bus.</span></a>
      <a class="xb-mk xb-pl" href="#tour-8" style="left:23.0%;top:89.0%" aria-label="8: lights">8<span class="xb-pop"><b>Lights</b> — From left to right: green PWR, blue MOT, blue SPI, each with its 1&nbsp;k&Omega; resistor to its left. <i>See what the lights tell you.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-9" style="left:27.6%;top:14.5%" aria-label="9: s in socket">9<span class="xb-pop"><b>S IN socket</b> — The left socket, printed S IN beside it. The ribbon cable from the controller plugs in here; pin 1 is at the triangle.</span></a>
      <a class="xb-mk xb-pb" href="#tour-10" style="left:72.4%;top:14.5%" aria-label="10: chain socket">10<span class="xb-pop"><b>CHAIN socket</b> — The right socket, printed CHAIN beside it. It passes power, the SPI bus and the two spare controller pins on to a second board.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-11" style="left:80.3%;top:37.9%" aria-label="11: mounting holes">11<span class="xb-pop"><b>Mounting holes</b> — Four M3 holes, 20&nbsp;mm apart across and 10&nbsp;mm apart down, on either side of the filament line. The holder screws on here.</span></a>
      <a class="xb-mk xb-pr" href="#tour-12" style="left:93.0%;top:65.0%" aria-label="12: laser label">12<span class="xb-pop"><b>Laser label</b> — Printed <code>CLASS 1 LASER</code>: the sensor&rsquo;s maker states a Class 1 power level for its 850&nbsp;nm laser. The light is invisible.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Optical sensor</b> — The <a href="/images/extensions/filament-progress-sensor/pat9125el.pdf">PAT9125EL</a> lights the filament with its infrared laser and follows the surface texture as it moves. Its window faces up; the filament passes 3 to 6&nbsp;mm above it. <small>Only parts 0.9&nbsp;mm high or lower stand within 5&nbsp;mm of its centre, and no white print.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Filament line</b> — Printed <code>&lt; FILAMENT &gt;</code>: the filament runs along this line, in either direction, 15&nbsp;mm from the top edge.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>MISO buffer</b> — An <a href="/images/extensions/filament-progress-sensor/sn74lvc1g125.pdf">SN74LVC1G125</a> passes the sensor&rsquo;s data to the MISO pin only while this board&rsquo;s chip select is low, so another board on the same bus can answer the rest of the time.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>SPI resistors</b> — 3.3&nbsp;k&Omega; joins MOSI to the sensor&rsquo;s single data pin, the three-wire arrangement of the sensor&rsquo;s data sheet; 10&nbsp;k&Omega; holds the chip select high when the controller does not drive it.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Protection array</b> — A <a href="/images/extensions/filament-progress-sensor/tpd4e1u06.pdf">TPD4E1U06</a> clamps electrostatic discharges on the clock, MISO, MOTION and chip-select lines of the socket.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Supply capacitors</b> — Smooth the 3.3&nbsp;V supply of the sensor and its laser. A 4.7&nbsp;&micro;F capacitor beside the sensor steadies its internal 1.8&nbsp;V supply.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Light driver</b> — A <a href="/images/extensions/filament-progress-sensor/74lvc3g17.pdf">74LVC3G17</a> switches the MOT and SPI lights, so the lights never load the MOTION pin or the bus.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Lights</b> — From left to right: green PWR, blue MOT, blue SPI, each with its 1&nbsp;k&Omega; resistor to its left. <small>See <a href="#leds">what the lights tell you</a>.</small></div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>S IN socket</b> — The left socket, printed S IN beside it. The ribbon cable from the controller plugs in here; pin 1 is at the triangle.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>CHAIN socket</b> — The right socket, printed CHAIN beside it. It passes power, the SPI bus and the two spare controller pins on to a second board.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Mounting holes</b> — Four M3 holes, 20&nbsp;mm apart across and 10&nbsp;mm apart down, on either side of the filament line. The holder screws on here.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Laser label</b> — Printed <code>CLASS 1 LASER</code>: the sensor&rsquo;s maker states a Class 1 power level for its 850&nbsp;nm laser. The light is invisible.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

The back carries the eight solder links (see [Options](#options)) and six round test pads, printed **5V**, **3V3**, **GND**, **VDDA**, **SDIO** and **MOT** (see [Test pads](#test-pads)). It also reads **CHAIN 3=IN4 6=IN5 7-9=SPI**, **3V3 LOGIC, NO HOT-PLUG**, **CUT JP9 8 7 5 4**, **LED OFF: CUT JP1-3**, **850NM CLASS 1 LASER**, the licence and the address of this page.

## Pinout {#pinout}

### S IN: controller connector

Plug S IN into header **G_E** of the Smoothieboard V2 Prime with a straight ten-way ribbon cable. G_E has the SPI1 bus on pins 7, 8 and 9 in the order this board uses, and interrupt-capable `PE8` on pin 3 for MOTION. The last column is the name a configuration file would use.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>What it does</th><th>Prime pin (header G_E)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Supplies the whole board, sensor and laser included; passed on to CHAIN pin 1</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Not used on this board; passed on to CHAIN pin 2</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">MOT</span></td><td>MOTION output of the sensor, active low: goes low when the sensor has counted movement</td><td><code>PE8</code></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">P4</span></td><td>Not used here; passed on to CHAIN pin 3 through link JP4</td><td><code>PJ7</code></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">P5</span></td><td>Not used here; passed on to CHAIN pin 6 through link JP5</td><td><code>PJ8</code></td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">CS</span></td><td>Chip select of this board, active low, held high by 10&nbsp;k&Omega;. Also switches on the MISO buffer and the SPI light</td><td><code>PD15</code></td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">MOSI</span></td><td>Data into the sensor, through 3.3&nbsp;k&Omega;; passed on to CHAIN pin 7</td><td><code>PB5</code> (SPI1 MOSI)</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">MISO</span></td><td>Data out of the sensor, through the buffer; released while CS is high. Passed on to CHAIN pin 8</td><td><code>PA6</code> (SPI1 MISO)</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">SCK</span></td><td>SPI clock into the sensor; passed on to CHAIN pin 9</td><td><code>PA5</code> (SPI1 SCK)</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground; passed on to CHAIN pin 10</td><td>GND</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="S IN pin positions">
  <svg viewBox="0 0 1000 320" role="img" aria-labelledby="xb-fps-conn"><title id="xb-fps-conn">S IN seen from above with the board edge at the top: even pins 2, 4, 6, 8 and 10 in the top row from left to right, odd pins 1, 3, 5, 7 and 9 in the bottom row; pin 1 at the bottom left.</title><path d="M240 38H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="26" text-anchor="middle" font-size="14" fill="#ffcc33">board edge</text><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><path d="M340 108V76" stroke="#606060" stroke-width="1.5"/><text x="340" y="70" text-anchor="middle" font-size="16" fill="#ff9f43">5 V</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><path d="M420 108V76" stroke="#606060" stroke-width="1.5"/><text x="420" y="70" text-anchor="middle" font-size="16" fill="#5fb3ff">P4</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><path d="M500 108V76" stroke="#606060" stroke-width="1.5"/><text x="500" y="70" text-anchor="middle" font-size="16" fill="#5fb3ff">CS</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><path d="M580 108V76" stroke="#606060" stroke-width="1.5"/><text x="580" y="70" text-anchor="middle" font-size="16" fill="#5fb3ff">MISO</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><path d="M660 108V76" stroke="#606060" stroke-width="1.5"/><text x="660" y="70" text-anchor="middle" font-size="16" fill="#b3b3b3">GND</text><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="16" fill="#ff5d5d">3.3 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">MOT</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">P5</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">MOSI</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">SCK</text><path d="M330 232L340 222L350 232Z" fill="#e4e4e4"/><text x="500" y="300" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 1 is at the triangle, bottom left</text></svg>
  </div>
  <figcaption>S IN seen from above, in the same orientation as the board tour, with the board edge at the top. CHAIN has the same layout. The drawing is enlarged; the real pins are 1.27&nbsp;mm apart.</figcaption>
</figure>
{:/nomarkdown}

The board never puts more than 3.3&nbsp;V on a signal pin, and its signal inputs are 3.3&nbsp;V logic: the sensor accepts no more than its own supply on any input. `PE8` and `PA5` on G_E do not accept 5&nbsp;V either, so a board plugged into CHAIN must not put 5&nbsp;V on any signal. Pin 2 carries the controller&rsquo;s 5&nbsp;V as a supply only. Plug and unplug the cable with the controller off: the back is printed **NO HOT-PLUG**.

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  Do not plug this board into header <b>G_A</b>. On G_A, pins 7, 8 and 9 are the SPI bus of the motor drivers, and pins 7 and 8 are the other way round: this board&rsquo;s data output would meet the controller&rsquo;s data output. Use G_E.
</sl-alert>
{:/nomarkdown}

### CHAIN socket

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>On CHAIN</th><th>Comes from</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>S IN pin 1, not fused</td><td>Passed on</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>S IN pin 2, not fused</td><td>Passed on</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">P3</span></td><td>S IN pin 4 (<code>PJ7</code>) through link JP4</td><td>Passed on: JP4 bridged</td></tr>
    <tr><td>4, 5</td><td>Not connected</td><td>—</td><td>Never connected</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">P6</span></td><td>S IN pin 5 (<code>PJ8</code>) through link JP5</td><td>Passed on: JP5 bridged</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">MOSI</span></td><td>S IN pin 7 through link JP7</td><td>Passed on: JP7 bridged</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">MISO</span></td><td>S IN pin 8 through link JP8</td><td>Passed on: JP8 bridged</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">SCK</span></td><td>S IN pin 9 through link JP9</td><td>Passed on: JP9 bridged</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>S IN pin 10</td><td>Passed on</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The two spare controller pins change position on the way through: **pin 4 leaves on CHAIN pin 3, pin 5 leaves on CHAIN pin 6**. The SPI pins 7, 8 and 9 pass straight. MOTION (pin 3) and this board&rsquo;s chip select (pin 6) stay on this board. A second sensor on CHAIN therefore finds its MOTION and chip-select pins where this one has them. [Chaining a second board](#chaining) explains how to use them.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime with header G_E free.</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>1.27&nbsp;mm pitch, 2&times;5 cable connectors at both ends, wired pin 1 to pin 1.</span></div><div class="xb-card"><b>Printed holder</b><span>Your own design: it guides the filament along the FILAMENT line, 3 to 6&nbsp;mm above the sensor window, and closes over the sensor against stray light and dust.</span></div><div class="xb-card"><b>Four M3 screws</b><span>To fix the board to the holder through the four corner holes.</span></div><div class="xb-card"><b>Firmware</b><span>A driver that reads the sensor. Smoothieware has none yet: see the box at the top.</span></div><div class="xb-card"><b>Soldering iron</b><span>Only to restore a link you cut on the back. Cutting a link needs only a sharp knife.</span></div></div>
{:/nomarkdown}

### The holder and the filament

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Board, holder and filament">
  <svg viewBox="0 0 1000 500" role="img" aria-labelledby="xb-fps-mech-t"><title id="xb-fps-mech-t">Two views of the sensor assembly. Left, the board from the component side with a dashed outline of a printed holder screwed through the four corner holes, and the filament running left to right along the FILAMENT line over the sensor. Right, seen along the filament: the board edge-on, the sensor on its top face, the filament 3 to 6 millimetres above the sensor window inside the holder, the two screws through the holes on either side, the sockets at the left end and the lights at the right end.</title>
    <text x="238" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#eaeaea">Component side</text>
    <text x="750" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#eaeaea">Seen along the filament</text>
    <image href="/images/extensions/filament-progress-sensor/v31/filament-progress-sensor-diagram.png" x="40" y="80" width="396" height="348"/>
    <rect x="85" y="180" width="305" height="182" rx="10" fill="none" stroke="#ffcc33" stroke-width="2.5" stroke-dasharray="9 6"/>
    <g fill="none" stroke="#ffcc33" stroke-width="2"><circle cx="117.4" cy="211.4" r="17"/><circle cx="357.4" cy="211.4" r="17"/><circle cx="117.4" cy="331.4" r="17"/><circle cx="357.4" cy="331.4" r="17"/></g>
    <path d="M10 271.4H470" stroke="#0d0f12" stroke-width="13"/><path d="M10 271.4H470" stroke="#e8e8e8" stroke-width="10.5"/>
    <circle cx="233.0" cy="271.4" r="5" fill="#d4553c" stroke="#0d0f12" stroke-width="1.5"/>
    <text x="20" y="258" font-size="14" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">filament</text>
    <text x="238" y="456" text-anchor="middle" font-size="14" fill="#ffcc33">dashed: your printed holder, four M3 screws</text>
    <text x="238" y="478" text-anchor="middle" font-size="14" fill="#d0d0d0">filament along the FILAMENT line, 15 mm from the top edge</text>
    <rect x="560" y="400" width="378" height="22" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/>
    <rect x="560" y="274" width="90" height="126" rx="3" fill="#2a2c30" stroke="#b3b3b3" stroke-width="1.5"/>
    <text x="605" y="262" text-anchor="middle" font-size="13" fill="#b3b3b3">sockets</text>
    <rect x="901.5" y="390" width="11" height="10" fill="#5fb3ff"/>
    <text x="907" y="442" text-anchor="middle" font-size="13" fill="#b3b3b3">lights</text>
    <path d="M676 400V240H864V400H822V280H718V400Z" fill="#4a4f57" fill-opacity=".75" stroke="#ffcc33" stroke-width="2" stroke-dasharray="9 6"/>
    <g stroke="#8a8f96" stroke-width="7"><path d="M700 252V436"/><path d="M840 252V436"/></g>
    <g fill="#8a8f96"><rect x="688" y="240" width="24" height="10" rx="2"/><rect x="828" y="240" width="24" height="10" rx="2"/></g>
    <rect x="747.6" y="386" width="44.8" height="14" fill="#292929" stroke="#e4e4e4" stroke-width="1.2"/>
    <path d="M757 386H783" stroke="#d4553c" stroke-width="3"/>
    <path d="M770 386V323" stroke="#d4553c" stroke-width="1.5" stroke-dasharray="4 4"/>
    <circle cx="770" cy="310.75" r="12.25" fill="#e8e8e8" stroke="#0d0f12" stroke-width="2"/>
    <g stroke="#ffcc33" stroke-width="1.2" fill="none" stroke-dasharray="3 3"><path d="M792 386H900"/><path d="M782 323H900"/></g>
    <path d="M890 330V379" stroke="#ffcc33" stroke-width="1.5"/><path d="M885 331L890 323L895 331M885 378L890 386L895 378" fill="none" stroke="#ffcc33" stroke-width="1.5"/>
    <text x="904" y="352" font-size="14" fill="#ffcc33">3 to 6</text><text x="904" y="370" font-size="14" fill="#ffcc33">mm</text>
    <text x="770" y="226" text-anchor="middle" font-size="14" fill="#d0d0d0">holder closes over the sensor</text>
    <path d="M700 456H840" stroke="#e0a877" stroke-width="1.5"/><path d="M700 450V462M840 450V462" stroke="#e0a877" stroke-width="1.5"/>
    <text x="770" y="482" text-anchor="middle" font-size="13" fill="#e0a877">10 mm: parts 0.9 mm high or lower only</text>
  </svg>
  </div>
  <figcaption>The board drawing on the left is to scale; the holder, screws and filament are drawn to show the arrangement. Right: the cross-section at the sensor, roughly to scale, with the sockets standing at one end and the lights at the other. The 3 to 6&nbsp;mm gap and the filament line are the design target the board was laid out for; the holder is your own design.</figcaption>
</figure>
{:/nomarkdown}

The holder has four jobs: keep the filament on the line at a fixed height over the window, let it slide freely in both directions, keep outside light and dust off the sensor, and leave a way to clean the window. The two screws on each side of the line are 10&nbsp;mm apart, centred on the sensor, so the holder can bridge over it. Stand the holder only on the board&rsquo;s edges and corners, not on the parts around the sensor. The chip&rsquo;s maker specifies its tracking on stainless steel; how far from the window it best follows real filament is one of the things not tested yet.

## Get started {#get-started}

With no firmware driver, getting started means checking that the board is powered and that its sensor wakes up. Do it on the bench, before you print the holder.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1200 600" role="img" aria-labelledby="xb-fps-start-t"><title id="xb-fps-start-t">Get started: a ribbon cable joins header G_E of the Smoothieboard V2 Prime to S IN, the left socket at the top of the filament progress sensor. A length of filament is held by hand along the FILAMENT line, over the sensor.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="100" width="440" height="440"/><image href="/images/extensions/filament-progress-sensor/v31/filament-progress-sensor-diagram.png" x="700" y="170" width="330" height="290"/><path d="M220.2 307.4 H600 V100 H790.5 V211.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M220.2 307.4 H600 V100 H790.5 V211.5" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="220.2" cy="307.4" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="790.5" cy="211.5" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><path d="M660 329.5H1070" stroke="#0d0f12" stroke-width="13"/><path d="M660 329.5H1070" stroke="#e8e8e8" stroke-width="10.5"/><path d="M1080 360H1160M1088 352L1078 360L1088 368M1152 352L1162 360L1152 368" fill="none" stroke="#ffcc33" stroke-width="2.5"/><text x="1120" y="322" text-anchor="middle" font-size="18" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">filament,</text><text x="1120" y="395" text-anchor="middle" font-size="18" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">moved by hand</text><text x="230" y="572" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="588" y="84" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_E to S IN</text><text x="865" y="500" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Filament progress sensor</text></svg>
  </div>
  <figcaption>One ribbon cable from header G_E to S IN, the left socket. Nothing goes into CHAIN.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Plug in the ribbon cable</h3>
    <p>With the controller off, plug the ribbon cable into header <b>G_E</b> of the Prime and into <b>S IN</b> on this board, pin 1 to pin 1 (the triangle on the socket). Leave CHAIN empty. All solder links stay as delivered.</p>
  </li>
  <li class="xb-step">
    <h3>Power on</h3>
    <p>Switch the controller on. No configuration is needed for this check.</p>
    <p class="xb-expect">The green PWR light is on and the blue SPI light is dark, because nothing selects the board.</p>
  </li>
  <li class="xb-step">
    <h3>Check the supplies on the back</h3>
    <p>With a meter, measure the test pads against the pad printed <b>GND</b>.</p>
    <p class="xb-expect"><b>3V3</b> reads about 3.3&nbsp;V and <b>VDDA</b> about 1.8&nbsp;V, the sensor&rsquo;s own internal supply. VDDA at 0&nbsp;V means the sensor is not powered or not soldered.</p>
  </li>
  <li class="xb-step">
    <h3>Move filament over the window</h3>
    <p>Hold a piece of filament along the FILAMENT line, a few millimetres above the sensor, and slide it.</p>
    <p class="xb-expect">The blue MOT light may come on and stay on. That is expected without a driver: the chip&rsquo;s data sheet does not say when MOTION goes high again, and the design assumes it waits until the movement has been read. A light that stays dark is not a fault either: the chip may need to be set up over SPI before it tracks.</p>
  </li>
  <li class="xb-step">
    <h3>Build the holder</h3>
    <p>Print the holder (<a href="#what-you-need">The holder and the filament</a>) and screw the board to it. Reading the movement then needs firmware support: see the box at the top.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

No Smoothieware module reads this sensor, in V2 or in V1, so there is no configuration for the board itself. Its CHAIN socket is still useful today: a second board on it gets two controller pins. This page has therefore one example instead of five, and it configures the board on CHAIN.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Read the filament movement and pause on a jam</td><td>None, in V2 or V1</td><td>Not supported by the firmware: see the box at the top</td></tr>
    <tr><td>Pause when the spool runs empty, with a switch on a board on CHAIN</td><td><a href="/filament-detector">Filament detector</a> (V2) and the <a href="/extensions/endstop-inputs-basic">endstop inputs board</a> on CHAIN</td><td><a href="#config-runout">1. Run-out switch through CHAIN</a></td></tr>
    <tr><td>Use MOTION alone as a &ldquo;filament moved&rdquo; signal</td><td><a href="/filament-detector">Filament detector</a> <code>encoder_pin</code>, or a switch module</td><td>Not recommended: see <a href="#good-to-know">Good to know</a></td></tr>
    <tr><td>A second sensor for a second extruder</td><td>None (no driver)</td><td>Wiring only: see <a href="#chaining">Chaining</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### 1. Run-out switch through CHAIN (Filament detector module) {#config-runout}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> This board on G_E, the <a href="/extensions/endstop-inputs-basic">endstop inputs board</a> on its CHAIN socket, a lever switch on input INP0.</p>{:/nomarkdown}

A lever switch held closed by the filament notices the end of the spool before the last piece reaches the extruder. Controller pin `PJ7` reaches CHAIN pin 3 through link JP4, as delivered, and CHAIN pin 3 is input INP0 of the endstop inputs board. On the back of this board, cut links **JP7**, **JP8** and **JP9** (see [Options](#options)), so that the SPI bus does not reach inputs INP4 to INP6 of the endstop inputs board.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Run-out switch through CHAIN">
  <svg viewBox="0 0 1200 760" role="img" aria-labelledby="xb-fps-run-t"><title id="xb-fps-run-t">Run-out switch through CHAIN: a ribbon cable joins header G_E of the Prime to S IN of the filament progress sensor; a second ribbon cable joins its CHAIN socket to the INPUT socket of the endstop inputs board. A lever switch on INP0 of the endstop inputs board is held closed by the filament; its C tab is wired to the minus pin and its NO tab to the S pin.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="160" width="440" height="440"/><image href="/images/extensions/filament-progress-sensor/v31/filament-progress-sensor-diagram.png" x="500" y="40" width="330" height="290"/><image href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-diagram.png" x="680" y="470" width="474" height="234"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/lever-microswitch-generic.png" x="980" y="220" width="168" height="162"/><path d="M940 219 H1160" stroke="#0d0f12" stroke-width="13"/><path d="M940 219 H1160" stroke="#e8e8e8" stroke-width="10.5"/><path d="M220.2 367.4 H470 V20 H590.5 V81.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M220.2 367.4 H470 V20 H590.5 V81.5" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><path d="M738.5 81.5 V20 H1180 V740 H866 V675.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M738.5 81.5 V20 H1180 V740 H866 V675.2" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><path d="M1016 361.6 V420 H755 V497" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1016 361.6 V420 H755 V497" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M1064 361.6 V440 H770.2 V497" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1064 361.6 V440 H770.2 V497" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="220.2" cy="367.4" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="590.5" cy="81.5" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="738.5" cy="81.5" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="866" cy="675.2" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1016" cy="361.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="755" cy="497" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1064" cy="361.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="770.2" cy="497" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="230" y="630" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="458" y="120" font-size="20" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_E to S IN</text><text x="1168" y="60" font-size="20" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: CHAIN to INPUT</text><text x="665" y="360" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Filament progress sensor</text><text x="665" y="384" font-size="18" text-anchor="middle" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">on the back: JP7, JP8, JP9 cut</text><text x="850" y="732" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Endstop inputs board</text><text x="1064" y="175" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">INP0: run-out switch</text><text x="1064" y="197" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">C to −, NO to S</text><text x="934" y="224" font-size="17" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">filament</text></svg>
  </div>
  <figcaption>The CHAIN socket feeds the second board&rsquo;s INPUT socket with one more ribbon cable. INP0 of the endstop inputs board is controller pin <code>PJ7</code>, through link JP4. The switch is a typical lever microswitch, not a specific model.</figcaption>
</figure>
{:/nomarkdown}

```ini
[filament detector]
enable = true                # load the module
detector_pin = PJ7^          # INP0 of the endstop inputs board, through CHAIN pin 3; high when the filament runs out
leave_heaters_on = false     # when it pauses, switch the heaters off
```

The switch is held closed by the filament, so INP0 reads low while filament is present and high when it runs out. The module reads the pin 100 times a second; when it is high it prints `Filament Detector has detected a filament jam/break` and pauses the job with `M600`. Load new filament, then send `M601` to continue. No `encoder_pin` is set, because this board sends no pulses the module can count.

On the endstop inputs board behind this one, INP3 is controller pin `PJ8` (through link JP5) and can read a second switch, for example a [door switch or endstop](/endstops) that the firmware polls. INP1 and INP2 receive nothing, and INP4 to INP6 are cut off by JP7 to JP9: leave those five inputs empty. The endstop inputs board takes its power from CHAIN; its lights add to the current drawn from G_E.

### Commands

These belong to the filament detector module used in example 1.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M404</code></td><td>Prints the settings. <code>M404 H1</code> keeps the heaters on when it pauses, <code>H0</code> switches them off, until the next restart</td></tr>
    <tr><td><code>M405</code></td><td>Turns the detector off</td></tr>
    <tr><td><code>M406</code></td><td>Turns the detector on</td></tr>
    <tr><td><code>M407</code></td><td>Reports whether the detector has fired, whether the job is paused, whether the detector is on, and the heater setting</td></tr>
    <tr><td><code>M601</code></td><td>Resumes the job after the pause</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know {#good-to-know}

- The firmware does not read the sensor. The PWR, MOT and SPI lights and the test pads are the only ways to see the board work until a driver exists.
- MOTION alone is not a usable &ldquo;filament moved&rdquo; signal. The design assumes it goes low on the first movement and stays low until the movement is read over SPI, so with nothing reading it, it changes once and then stays low. The filament detector&rsquo;s `encoder_pin` counts rising edges and would see none; a switch module would see one change. The data sheet does not describe this behaviour, which is why it is labelled an assumption.
- The chip&rsquo;s range, speed and resolution figures in the data sheet are measured on stainless steel, not filament. Coloured, glossy and especially transparent filament can behave differently.
- The three lights sit on the same face as the sensor, 9.8 to 13.5&nbsp;mm from its window. Whether their light disturbs the tracking has not been tested; cut links JP1 to JP3 if it does (see [Options](#options)).

## How it works {#how-it-works}

The <a href="/images/extensions/filament-progress-sensor/pat9125el.pdf">PAT9125EL</a> works like the sensor of an optical mouse. Its laser lights a small patch of the surface in front of the window, and a tiny camera takes pictures of that patch many times a second. By comparing each picture with the last one, the chip works out how far the surface moved and in which direction, and adds the distance to two counters, one for each direction. When it has counted something, it pulls its MOTION output low. A controller reads the counters over SPI and compares the movement with what the extruder pushed.

The chip has a single data pin for both directions, so this board joins it to the controller&rsquo;s two SPI data lines the way the chip&rsquo;s data sheet shows: MOSI through a 3.3&nbsp;k&Omega; resistor, so the chip can answer without fighting the controller, and MISO through the <a href="/images/extensions/filament-progress-sensor/sn74lvc1g125.pdf">SN74LVC1G125</a> buffer. The buffer only drives MISO while this board&rsquo;s chip select is low; the rest of the time it lets go of the line, so other boards on the same bus can use it. That is what makes a second sensor on CHAIN possible.

The <a href="/images/extensions/filament-progress-sensor/74lvc3g17.pdf">74LVC3G17</a> switches the MOT and SPI lights from the MOTION and chip-select lines, so the lights draw nothing from those signals. The <a href="/images/extensions/filament-progress-sensor/tpd4e1u06.pdf">TPD4E1U06</a> array protects the socket&rsquo;s signal lines against static discharge.

### The laser {#laser}

The sensor&rsquo;s light comes from an 850&nbsp;nm laser inside the chip. Its maker states that the output is at the Class 1 power level of IEC/EN 60825-1, the eye-safety standard for lasers, and that it was calibrated in the factory, so nothing on the board adjusts it. The light is infrared: you cannot see whether it is on. The board is printed **CLASS 1 LASER** on the front and **850NM CLASS 1 LASER** on the back. The Class 1 rating is the chip maker&rsquo;s statement about the chip; the board as a whole has not been assessed against the standard.

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-green"></span>PWR</th><th><span class="xb-led xb-led-blue"></span>MOT</th><th><span class="xb-led xb-led-blue"></span>SPI</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Bottom edge, left</td><td>Bottom edge, middle</td><td>Bottom edge, right</td></tr>
    <tr><td>Lit means</td><td>3.3&nbsp;V is present</td><td>MOTION is low: the sensor has counted movement that has not been read yet (assumed, see <a href="#good-to-know">Good to know</a>)</td><td>The controller is selecting this board: its chip select is low</td></tr>
    <tr><td>Blinking means</td><td>—</td><td>A driver is reading the movement as it happens</td><td>A driver is talking to the sensor</td></tr>
    <tr><td>Dark means</td><td>No 3.3&nbsp;V, or link JP1 cut</td><td>No unread movement, or link JP2 cut</td><td>Board not selected, or link JP3 cut</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The green light draws 1.3&nbsp;mA and each blue one 0.6&nbsp;mA while lit (simulated). The blue lights may be dim. Their light can reach the sensor window, on the same face of the board; if it disturbs the tracking, cut the links (see [Options](#options)).

## Options {#options}

All eight solder links are on the back, and all ship bridged: the action is to **cut** one, never to add solder. Seen from the back, with the sockets at the top, the five chain links sit in one row in the middle and read **JP9 JP8 JP7 JP5 JP4** from left to right, as printed above them (**CUT JP9 8 7 5 4**). The three light links sit along the bottom edge, **JP3**, **JP2** and **JP1** from left to right, each printed with its name. The edge reads **LED OFF: CUT JP1-3**.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Solder links on the back">
  <svg viewBox="0 0 1200 480" role="img" aria-labelledby="xb-fps-links-t"><title id="xb-fps-links-t">The back of the board with the five chain links in a row in the middle, the six test pads under them and the three light links along the bottom edge marked. On the right, one link enlarged as delivered, bridged, and after it has been cut.</title>
    <image href="/images/extensions/filament-progress-sensor/v31/filament-progress-sensor-back.png" x="20" y="50" width="460" height="400.3"/>
    <rect x="150" y="200" width="200" height="50" rx="2" fill="none" stroke="#ffcc33" stroke-width="2.5"/>
    <rect x="138" y="300" width="237" height="84" rx="2" fill="none" stroke="#a9b4c2" stroke-width="2"/>
    <rect x="100" y="398" width="355" height="42" rx="2" fill="none" stroke="#ffcc33" stroke-width="2.5"/>
    <text x="250" y="34" text-anchor="middle" font-size="18" font-weight="700" fill="#eaeaea">Back of the board</text>
    <text x="356" y="230" font-size="15" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">chain links</text>
    <text x="381" y="346" font-size="15" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">test pads</text>
    <text x="462" y="424" font-size="15" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">light links</text>
    <g font-size="15" fill="#eaeaea" text-anchor="middle"><text x="700" y="60" font-weight="700">As delivered: bridged</text><text x="1000" y="60" font-weight="700">Cut</text></g>
    <g fill="#c9a14a"><rect x="680" y="90" width="40" height="26" rx="5"/><rect x="680" y="120" width="40" height="26" rx="5"/><rect x="694" y="112" width="12" height="12"/><rect x="980" y="90" width="40" height="26" rx="5"/><rect x="980" y="120" width="40" height="26" rx="5"/></g>
    <path d="M972 118H1028" stroke="#ff5d5d" stroke-width="3"/>
    <g font-size="15" fill="#d0d0d0" text-anchor="middle"><text x="700" y="176">a thin copper bridge joins the pads</text><text x="1000" y="176">cut it with a sharp knife</text></g>
    <g font-size="15" fill="#eaeaea"><text x="560" y="240">JP4 cut: <tspan fill="#b3b3b3">PJ7 no longer reaches CHAIN pin 3</tspan></text><text x="560" y="268">JP5 cut: <tspan fill="#b3b3b3">PJ8 no longer reaches CHAIN pin 6</tspan></text><text x="560" y="296">JP7, JP8, JP9 cut: <tspan fill="#b3b3b3">the SPI bus stops at this board</tspan></text><text x="560" y="324">JP1, JP2, JP3 cut: <tspan fill="#b3b3b3">PWR, MOT, SPI light off</tspan></text></g>
    <text x="850" y="390" text-anchor="middle" font-size="15" fill="#ffcc33">Check with a meter that the cut link is open.</text>
    <text x="850" y="414" text-anchor="middle" font-size="15" fill="#ffcc33">To undo a cut, bridge the two pads again with solder.</text>
  </svg>
  </div>
  <figcaption>Left: a render of the back, with the sockets at the top, so left and right are swapped compared with the board tour. Right: one link as delivered and after cutting.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Printed</th><th>As delivered</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td>JP4</td><td>CUT JP9 8 7 5 <b>4</b>: last in the middle row</td><td>Bridged</td><td>Passes controller pin 4 (<code>PJ7</code>) to CHAIN pin 3</td></tr>
    <tr><td>JP5</td><td>CUT JP9 8 7 <b>5</b> 4: fourth</td><td>Bridged</td><td>Passes controller pin 5 (<code>PJ8</code>) to CHAIN pin 6</td></tr>
    <tr><td>JP7</td><td>CUT JP9 8 <b>7</b> 5 4: third</td><td>Bridged</td><td>Passes MOSI to CHAIN pin 7</td></tr>
    <tr><td>JP8</td><td>CUT JP9 <b>8</b> 7 5 4: second</td><td>Bridged</td><td>Passes MISO to CHAIN pin 8</td></tr>
    <tr><td>JP9</td><td>CUT <b>JP9</b> 8 7 5 4: first</td><td>Bridged</td><td>Passes SCK to CHAIN pin 9</td></tr>
    <tr><td>JP1</td><td>JP1, bottom right</td><td>Bridged</td><td>Green PWR light; cut to switch it off</td></tr>
    <tr><td>JP2</td><td>JP2, bottom middle</td><td>Bridged</td><td>Blue MOT light; cut to switch it off</td></tr>
    <tr><td>JP3</td><td>JP3, bottom left</td><td>Bridged</td><td>Blue SPI light; cut to switch it off</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The chain links only decide what reaches CHAIN; this board&rsquo;s own sensor stays connected to MOSI, MISO and SCK whatever they are set to. Cut JP7 to JP9 when the board on CHAIN is not an SPI board, so that the bus does not reach pins it was not meant for.

### Test pads {#test-pads}

Six round pads in one row on the back, between the lower holes, for a meter or an oscilloscope probe, each printed with its name: **5V**, **3V3**, **GND**, **VDDA**, **SDIO** and **MOT**. Seen from the back they read MOT, SDIO, VDDA, GND, 3V3, 5V from left to right. VDDA is the sensor&rsquo;s internal 1.8&nbsp;V supply: measure it, never load it. SDIO is the sensor&rsquo;s data pin and MOT its MOTION output.

## Chaining a second board {#chaining}

One G_E header, two boards. CHAIN gives the next board power, the whole SPI bus and two controller pins, all as delivered. The pins arrive where a second filament progress sensor expects its MOTION (pin 3) and its chip select (pin 6), so two sensors can share one header, each with its own chip select.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="How the controller pins reach CHAIN">
  <svg viewBox="0 0 1000 440" role="img" aria-labelledby="xb-fps-map-t"><title id="xb-fps-map-t">Pin mapping between S IN and CHAIN. Pins 1, 2 and 10 pass straight through. Pin 3, MOTION, ends on this board. Pin 4 goes through JP4 to CHAIN pin 3. Pin 5 goes through JP5 to CHAIN pin 6. Pin 6, chip select, ends on this board. Pins 7 to 9, SPI, go to the sensor and through JP7 to JP9 to CHAIN pins 7 to 9. CHAIN pins 4 and 5 are not connected.</title>
    <rect x="200" y="20" width="600" height="400" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/>
    <text x="500" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Filament progress sensor</text>
    <text x="100" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#ffcc33">S IN</text><text x="900" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#ffcc33">CHAIN</text>
    <g font-size="14" fill="#eaeaea">
      <text x="20" y="85">1, 2, 10 power</text><text x="980" y="85" text-anchor="end">1, 2, 10</text>
      <text x="20" y="135">3 MOT <tspan fill="#b3b3b3">PE8</tspan></text>
      <text x="20" y="185">4 <tspan fill="#b3b3b3">PJ7</tspan></text><text x="980" y="185" text-anchor="end">3</text>
      <text x="20" y="235">5 <tspan fill="#b3b3b3">PJ8</tspan></text><text x="980" y="235" text-anchor="end">6</text>
      <text x="20" y="285">6 CS <tspan fill="#b3b3b3">PD15</tspan></text>
      <text x="20" y="335">7 to 9 SPI</text><text x="980" y="335" text-anchor="end">7 to 9</text>
      <text x="980" y="404" text-anchor="end">4, 5: nothing</text>
    </g>
    <g stroke-width="3" fill="none">
      <path d="M130 80H915" stroke="#ff5d5d"/>
      <path d="M130 130H380" stroke="#5fb3ff"/>
      <path d="M130 180H460" stroke="#5fb3ff"/><path d="M494 180H915" stroke="#5fb3ff"/>
      <path d="M130 230H460" stroke="#5fb3ff"/><path d="M494 230H915" stroke="#5fb3ff"/>
      <path d="M130 280H380" stroke="#5fb3ff"/>
      <path d="M130 330H460" stroke="#5fb3ff"/><path d="M494 330H915" stroke="#5fb3ff"/>
      <path d="M420 330V370H380" stroke="#5fb3ff"/>
    </g>
    <g fill="#e0b84a" stroke="#6b5310"><rect x="460" y="172" width="16" height="16" rx="2"/><rect x="478" y="172" width="16" height="16" rx="2"/><rect x="460" y="222" width="16" height="16" rx="2"/><rect x="478" y="222" width="16" height="16" rx="2"/><rect x="460" y="322" width="16" height="16" rx="2"/><rect x="478" y="322" width="16" height="16" rx="2"/></g>
    <g fill="#e0b84a"><rect x="472" y="177" width="10" height="6"/><rect x="472" y="227" width="10" height="6"/><rect x="472" y="327" width="10" height="6"/></g>
    <g font-size="13" fill="#b3b3b3">
      <text x="388" y="134">sensor MOTION</text><text x="388" y="284">sensor chip select</text><text x="310" y="374">sensor</text>
      <text x="458" y="164">JP4</text><text x="458" y="214">JP5</text><text x="446" y="314">JP7 to JP9</text>
      <text x="560" y="72" fill="#4be07f">passed straight on</text><text x="700" y="172">pin 4 leaves on pin 3</text><text x="700" y="222">pin 5 leaves on pin 6</text><text x="700" y="322">passed straight on</text>
    </g>
  </svg>
  </div>
  <figcaption>As delivered every link is bridged. MOTION and the chip select stop at this board; the two spare pins change position, the SPI pins do not.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Controller pin (G_E)</th><th>Arrives on S IN pin</th><th>Leaves on CHAIN pin</th><th>How</th><th>What the next board can use it for</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V, 5&nbsp;V, ground</td><td>1, 2, 10</td><td>1, 2, 10</td><td>Straight through, not fused</td><td>Power; both boards draw from the controller</td></tr>
    <tr><td><code>PE8</code></td><td>3</td><td>—</td><td>Used by MOTION on this board</td><td>—</td></tr>
    <tr><td><code>PJ7</code></td><td>4</td><td>3</td><td>JP4, bridged</td><td>A digital input or output, interrupt line 7: a second sensor&rsquo;s MOTION, or a switch input</td></tr>
    <tr><td><code>PJ8</code></td><td>5</td><td>6</td><td>JP5, bridged</td><td>A digital input or output: a second sensor&rsquo;s chip select, or a switch input read by polling. Its interrupt line 8 is shared with <code>PE8</code></td></tr>
    <tr><td><code>PD15</code></td><td>6</td><td>—</td><td>This board&rsquo;s chip select</td><td>—</td></tr>
    <tr><td><code>PB5</code>, <code>PA6</code>, <code>PA5</code> (SPI1)</td><td>7, 8, 9</td><td>7, 8, 9</td><td>JP7 to JP9, bridged; also used here</td><td>The SPI bus, shared: only a board with its own chip select and a MISO that lets go when not selected</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Two rules. CHAIN pins 7 to 9 carry a bus this board also uses, so a board behind it must not drive them: either it is an SPI board selected by CHAIN pin 6, or you cut JP7 to JP9. CHAIN pins 4 and 5 carry nothing, so a board that needs a signal there does not work behind this one.

Two practical chains. The [endstop inputs board](/extensions/endstop-inputs-basic) reads a run-out switch on INP0 through CHAIN pin 3, as in [example 1](#config-runout). Or a second filament progress sensor watches a second extruder&rsquo;s filament, as below; like the first, it needs a firmware driver before it does anything useful.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Two sensors on one header">
  <svg viewBox="0 0 1200 570" role="img" aria-labelledby="xb-fps-two-t"><title id="xb-fps-two-t">Two filament progress sensors on one header: a ribbon cable joins header G_E of the Prime to S IN of the first sensor; a second ribbon cable joins the first sensor's CHAIN socket to S IN of the second sensor.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="80" width="440" height="440"/><image href="/images/extensions/filament-progress-sensor/v31/filament-progress-sensor-diagram.png" x="500" y="190" width="330" height="290"/><image href="/images/extensions/filament-progress-sensor/v31/filament-progress-sensor-diagram.png" x="860" y="190" width="330" height="290"/><path d="M220.2 287.4 H470 V110 H590.5 V231.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M220.2 287.4 H470 V110 H590.5 V231.5" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><path d="M738.5 231.5 V150 H950.5 V231.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M738.5 231.5 V150 H950.5 V231.5" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="220.2" cy="287.4" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="590.5" cy="231.5" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="738.5" cy="231.5" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="950.5" cy="231.5" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><text x="230" y="552" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="530" y="96" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_E to S IN</text><text x="845" y="136" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: CHAIN to S IN</text><text x="665" y="512" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Sensor 1, extruder 1</text><text x="665" y="536" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">MOTION PE8, select PD15</text><text x="1025" y="512" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Sensor 2, extruder 2</text><text x="1025" y="536" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">MOTION PJ7, select PJ8</text></svg>
  </div>
  <figcaption>Both sensors share the SPI bus; each answers only when its own chip select is low. The second sensor&rsquo;s CHAIN socket passes on power and the bus only: its pins 3 and 6 receive nothing, because pins 4 and 5 of the first sensor&rsquo;s CHAIN are not connected.</figcaption>
</figure>
{:/nomarkdown}

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>Green PWR light dark</td><td>No 3.3&nbsp;V: cable reversed, in the wrong header, or in CHAIN instead of S IN; or JP1 cut</td><td>Controller off; check that the cable goes from G_E to the left socket, pin 1 to pin 1</td></tr>
    <tr><td>PWR on, VDDA pad at 0&nbsp;V</td><td>The sensor gets no supply or is badly soldered</td><td>Check 3V3 on its pad; inspect the sensor&rsquo;s solder joints</td></tr>
    <tr><td>MOT light stays lit</td><td>Expected without a driver: movement was counted and nothing read it (assumed)</td><td>Nothing to do until firmware reads the sensor</td></tr>
    <tr><td>SPI light stays lit</td><td>Something holds this board&rsquo;s chip select low</td><td>Check that no configuration uses <code>PD15</code> as an output</td></tr>
    <tr><td>Run-out switch never pauses the job</td><td>Detector off, wrong pin, switch on the wrong input, or JP4 cut</td><td>Send <code>M407</code>; check <code>detector_pin = PJ7^</code>, the switch on INP0, and JP4 with a meter</td></tr>
    <tr><td>Job pauses as soon as it starts, with filament loaded</td><td>The switch is wired to NC instead of NO, or not held closed by the filament</td><td>Wire C to −, NO to S; check that the filament presses the lever</td></tr>
    <tr><td>Board on CHAIN misbehaves while the SPI light flickers</td><td>The SPI bus reaches pins the second board uses for something else</td><td>Cut JP7, JP8 and JP9</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) and include your configuration file, the output of `M407` and a photograph of the board and holder.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/filament-progress-sensor/v31/filament-progress-sensor-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/filament-progress-sensor/v31/filament-progress-sensor-bom.csv">Parts list (CSV)</a></td><td>Every component with its value, footprint, maker and part number</td></tr>
    <tr><td><a href="/images/extensions/filament-progress-sensor/v31/filament-progress-sensor-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/filament-progress-sensor/v31/filament-progress-sensor-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-fps-mount-t">
  <title id="xb-fps-mount-t">Mounting drawing of the filament progress sensor, component side: outline 31 by 27 millimetres with 4 mounting holes, the sensor centre at 15.13, 15.00 and the filament line across the board at 15 millimetres from the top edge. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="284.8" y="78.0" width="390.4" height="340.0" rx="12.6" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M284.8 56H675.2"/><path d="M284.8 50V62"/><path d="M675.2 50V62"/><path d="M701.2 78.0V418.0"/><path d="M695.2 78.0h12"/><path d="M695.2 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">31</text>
  <text x="713.2" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">27</text>
  <circle cx="284.8" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="272.8" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M226.8 104.0h30" fill="none"/><path d="M260.8 104.0l-8 -4v8z"/><path d="M226.8 104.0v30" fill="none"/><path d="M226.8 138.0l-4 -8h8z"/></g>
  <text x="264.8" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="222.8" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <path d="M240 266.9H690" stroke="#e0a877" stroke-width="2" stroke-dasharray="10 5 2 5"/>
  <path d="M463.3 266.9H487.3M475.3 254.9V278.9" stroke="#e0a877" stroke-width="2"/>
  <circle cx="475.3" cy="266.9" r="5" fill="#e0a877"/>
  <text x="234" y="262" text-anchor="end" font-size="13" fill="#e0a877">filament line, Y 15</text>
  <text x="234" y="280" text-anchor="end" font-size="13" fill="#e0a877">sensor centre 15.13, 15</text>
  <circle cx="354.1" cy="203.9" r="20.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M329.9 203.9h48.3M354.1 179.8v48.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="333.9" y="244.1" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.50, 10.00</text>
  <circle cx="605.9" cy="203.9" r="20.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M581.8 203.9h48.3M605.9 179.8v48.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="626.1" y="244.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  25.50, 10.00</text>
  <circle cx="354.1" cy="329.9" r="20.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M329.9 329.9h48.3M354.1 305.7v48.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="333.9" y="299.7" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.50, 20.00</text>
  <circle cx="605.9" cy="329.9" r="20.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M581.8 329.9h48.3M605.9 305.7v48.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="626.1" y="299.7" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  25.50, 20.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 31 × 27&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour. Holes 3.2&nbsp;mm for M3 screws.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Feature</th><th>X (mm)</th><th>Y (mm)</th><th>Size</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>Hole 1</td><td>5.50</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>Hole 2</td><td>25.50</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>Hole 3</td><td>5.50</td><td>20.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>Hole 4</td><td>25.50</td><td>20.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>Sensor optical centre</td><td>15.13</td><td>15.00</td><td>—</td><td>The filament passes over this point</td></tr>
    <tr><td>Filament line</td><td>—</td><td>15.00</td><td>Across the whole board</td><td>Filament axis, 3 to 6&nbsp;mm above the sensor window (design target)</td></tr>
    <tr><td>Optical zone</td><td>15.13</td><td>15.00</td><td>5&nbsp;mm radius</td><td>Only parts 0.9&nbsp;mm high or lower; no vias, no white print near the sensor</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Positions are centres, in millimetres, measured from the top-left corner with the board seen from the component side. The two sockets stand along the top edge, facing outwards, and each has two small locating pegs through the board; leave room above them for the ribbon plugs. The holes are on a 10&nbsp;mm grid, so the board fits a perforated mounting plate with that pitch. The holes are not connected to anything.

## Appendix: electrical specifications {#electrical}

Every figure is from a data sheet, calculated from the design, simulated, or a design target, as the last column says. Nothing on this page has been measured on a built board.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage</td><td>S IN pin 1</td><td>2.7&nbsp;V</td><td>3.3&nbsp;V</td><td>3.6&nbsp;V</td><td>Data sheet: laser supply range of the PAT9125EL; its logic supply accepts 2.1 to 3.6&nbsp;V. Both are fed from pin 1</td></tr>
    <tr><td>Supply noise</td><td>S IN pin 1</td><td>—</td><td>—</td><td>100&nbsp;mV peak to peak</td><td>Data sheet, 10&nbsp;kHz to 80&nbsp;MHz</td></tr>
    <tr><td>Supply current</td><td>S IN pin 1</td><td>—</td><td>3.1&nbsp;mA</td><td><b>Open</b></td><td>Calculated, typical: sensor 0.7&nbsp;mA while tracking (data sheet, typical only, depends on speed), PWR light 1.27&nbsp;mA and two blue lights 0.56&nbsp;mA each (simulated). The data sheet gives no maximum</td></tr>
    <tr><td>Sensor power-down current</td><td>Sensor only</td><td>—</td><td>5&nbsp;&micro;A</td><td>10&nbsp;&micro;A</td><td>Data sheet, at 3.3&nbsp;V</td></tr>
    <tr><td>5&nbsp;V</td><td>S IN pin 2</td><td>—</td><td>—</td><td>—</td><td>Not used on the board; passed to CHAIN pin 2</td></tr>
    <tr><td>Input high level</td><td>SCK, CS, data at the sensor</td><td>2.31&nbsp;V</td><td>—</td><td>3.3&nbsp;V</td><td>Data sheet: 0.7 &times; supply, at 3.3&nbsp;V</td></tr>
    <tr><td>Input low level</td><td>SCK, CS, data at the sensor</td><td>0&nbsp;V</td><td>—</td><td>0.99&nbsp;V</td><td>Data sheet: 0.3 &times; supply, at 3.3&nbsp;V</td></tr>
    <tr><td>Output levels</td><td>MOTION</td><td>—</td><td>—</td><td>0.4&nbsp;V low; 2.9&nbsp;V or more high</td><td>Data sheet, at 3.3&nbsp;V</td></tr>
    <tr><td>Sensor data pin low</td><td>SDIO, while MOSI drives high through 3.3&nbsp;k&Omega;</td><td>—</td><td>0.05&nbsp;V</td><td>0.8&nbsp;V</td><td>Simulated; upper value is the design limit</td></tr>
    <tr><td>MOSI current in that case</td><td>S IN pin 7</td><td>—</td><td>0.99&nbsp;mA</td><td>2.0&nbsp;mA</td><td>Simulated; upper value is the design limit</td></tr>
    <tr><td>Filament to window</td><td>Gap above the sensor</td><td>3&nbsp;mm</td><td>—</td><td>6&nbsp;mm</td><td>Design target. The data sheet allows 1 to 30&nbsp;mm on stainless steel</td></tr>
    <tr><td>Tracking speed</td><td>Surface under the sensor</td><td>—</td><td>—</td><td>762&nbsp;mm/s (30&nbsp;in/s)</td><td>Data sheet, flat stainless steel at 3&nbsp;mm or more; 254&nbsp;mm/s (10&nbsp;in/s) at 1 to 3&nbsp;mm</td></tr>
    <tr><td>Resolution</td><td>Movement counts</td><td>—</td><td>—</td><td>about 1275 per inch (50 per mm)</td><td>Data sheet, programmable, on flat stainless steel</td></tr>
    <tr><td>Laser</td><td>Sensor light source</td><td>—</td><td>850&nbsp;nm</td><td>—</td><td>Data sheet: infrared VCSEL, Class 1 power level per IEC/EN 60825-1 (statement about the chip)</td></tr>
    <tr><td>Operating temperature</td><td>Sensor</td><td>&minus;20&nbsp;&deg;C</td><td>—</td><td>60&nbsp;&deg;C</td><td>Data sheet</td></tr>
    <tr><td>Green light current</td><td>PWR, 1&nbsp;k&Omega;</td><td>—</td><td>1.3&nbsp;mA</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Blue light current</td><td>MOT, SPI while lit, 1&nbsp;k&Omega;</td><td>—</td><td>0.6&nbsp;mA</td><td>—</td><td>Simulated</td></tr>
    <tr><td>SPI clock</td><td>S IN pin 9</td><td>—</td><td>—</td><td><b>Open</b></td><td>The data sheet gives no SPI timing</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These are the limits of the parts, from their data sheets: values never to be reached, not operating conditions.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V supply</td><td>Supply pins of the <a href="/images/extensions/filament-progress-sensor/pat9125el.pdf">PAT9125EL</a></td><td>&minus;0.3 to 3.9&nbsp;V</td></tr>
    <tr><td>Sensor inputs</td><td>Any input pin of the PAT9125EL</td><td>&minus;0.3&nbsp;V to its supply voltage</td></tr>
    <tr><td>Sensor</td><td>Static discharge, human body model</td><td>2&nbsp;kV</td></tr>
    <tr><td>Sensor</td><td>Storage temperature</td><td>&minus;40 to 85&nbsp;&deg;C</td></tr>
    <tr><td>MISO buffer</td><td>Supply voltage of the <a href="/images/extensions/filament-progress-sensor/sn74lvc1g125.pdf">SN74LVC1G125</a></td><td>&minus;0.5 to 6.5&nbsp;V</td></tr>
    <tr><td>MISO buffer</td><td>Continuous output current</td><td>&plusmn;50&nbsp;mA</td></tr>
    <tr><td>Light driver</td><td>Supply and input voltage of the <a href="/images/extensions/filament-progress-sensor/74lvc3g17.pdf">74LVC3G17</a></td><td>&minus;0.5 to 6.5&nbsp;V</td></tr>
    <tr><td>Light driver</td><td>Output current per pin</td><td>&plusmn;50&nbsp;mA</td></tr>
    <tr><td>Protection array</td><td>Working voltage of the <a href="/images/extensions/filament-progress-sensor/tpd4e1u06.pdf">TPD4E1U06</a></td><td>5.5&nbsp;V</td></tr>
    <tr><td>Protection array</td><td>Static discharge, IEC 61000-4-2, contact and air</td><td>&plusmn;15&nbsp;kV (rating of the part, not of the assembled board)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

The board&rsquo;s circuit was simulated with ngspice: the three lights, and the three-wire data connection between MOSI, the 3.3&nbsp;k&Omega; resistor and the sensor&rsquo;s data pin.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Simulated quantity</th><th>Result</th><th>Limit</th></tr></thead>
  <tbody>
    <tr><td>Green PWR light current through 1&nbsp;k&Omega;</td><td>1.27&nbsp;mA</td><td>0.5 to 2.0&nbsp;mA</td></tr>
    <tr><td>Blue light current, driver output low (signal active)</td><td>0.56&nbsp;mA</td><td>0.2 to 1.5&nbsp;mA</td></tr>
    <tr><td>Blue light current, driver output high (signal idle)</td><td>0</td><td>below 1&nbsp;&micro;A</td></tr>
    <tr><td>Sensor data pin low level while MOSI drives high through 3.3&nbsp;k&Omega;</td><td>0.05&nbsp;V</td><td>below 0.8&nbsp;V</td></tr>
    <tr><td>MOSI current in that case</td><td>0.99&nbsp;mA</td><td>below 2.0&nbsp;mA</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated: the optics on real filament (colour, gloss, transparency, distance), which need the printed holder; stray light from the lights into the sensor window, which needs the holder and a bench test; and the clamping of the protection array (no maker model was used).

## Appendix: datasheets {#datasheets}

{::nomarkdown}
<div class="xb-cards">
<figure class="xb-fig"><a href="/images/extensions/filament-progress-sensor/pat9125el.pdf"><img src="/images/extensions/filament-progress-sensor/pat9125el-datasheet-cover.png" alt="First page of the PAT9125EL datasheet" loading="lazy" width="300"></a><figcaption><a href="/images/extensions/filament-progress-sensor/pat9125el.pdf">PAT9125EL Product Datasheet</a> · PixArt Imaging · 13 pages. The optical tracking sensor.</figcaption></figure>
<figure class="xb-fig"><a href="/images/extensions/filament-progress-sensor/sn74lvc1g125.pdf"><img src="/images/extensions/filament-progress-sensor/sn74lvc1g125-datasheet-cover.png" alt="First page of the SN74LVC1G125 datasheet" loading="lazy" width="300"></a><figcaption><a href="/images/extensions/filament-progress-sensor/sn74lvc1g125.pdf">SN74LVC1G125 Single Bus Buffer Gate With 3-State Output</a> · Texas Instruments · 52 pages. The MISO buffer.</figcaption></figure>
<figure class="xb-fig"><a href="/images/extensions/filament-progress-sensor/74lvc3g17.pdf"><img src="/images/extensions/filament-progress-sensor/74lvc3g17-datasheet-cover.png" alt="First page of the 74LVC3G17 datasheet" loading="lazy" width="300"></a><figcaption><a href="/images/extensions/filament-progress-sensor/74lvc3g17.pdf">74LVC3G17 Triple non-inverting Schmitt trigger with 5 V tolerant input</a> · Nexperia · 17 pages. The light driver.</figcaption></figure>
<figure class="xb-fig"><a href="/images/extensions/filament-progress-sensor/tpd4e1u06.pdf"><img src="/images/extensions/filament-progress-sensor/tpd4e1u06-datasheet-cover.png" alt="First page of the TPD4E1U06 datasheet" loading="lazy" width="300"></a><figcaption><a href="/images/extensions/filament-progress-sensor/tpd4e1u06.pdf">TPD4E1U06 Quad-Channel, High-Speed ESD Protection Device</a> · Texas Instruments · 23 pages. The protection array.</figcaption></figure>
</div>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
