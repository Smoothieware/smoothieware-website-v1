---
layout: default
title: "SPI Hub"
description: "Shares the SPI header of a Smoothieboard V2 between four SPI boards, each on its own socket, chip select and bus switch: wiring with real boards, four-thermocouple configuration, lights, pinout, limits and files."
permalink: /extensions/spi-hub
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Signal interfaces</p>
    <span id="spi-hub"></span>
    <p class="xb-lead">Plug up to four SPI boards into one SPI header of a Smoothieboard V2 Prime, each on its own socket. The hub gives every output its own chip select on pin&nbsp;6 and its own bus switch: only the output being read sees the clock and data, and only it can answer. Four thermocouple boards, for example, need one ribbon cable each and no link changes, and use the same controller pins as when they are chained.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/spi-hub/v15/spi-hub-diagram.png" alt="Top view of the SPI hub: one ten-pin ribbon socket S IN in the middle of the top edge, a line of six lights under it, four bus switch chips and four light timer chips in a row across the middle, and four ten-pin ribbon sockets OUT1 to OUT4 side by side along the bottom edge, with four mounting holes.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>4</b><span>output sockets, one chip select each</span></div>
  <div class="xb-stat"><b>Pin 6</b><span>chip select on every output, like every SPI board of the family</span></div>
  <div class="xb-stat"><b>max31855</b><span>sensor already in Smoothieware V2: no new driver</span></div>
  <div class="xb-stat"><b>4&nbsp;&Omega;</b><span>typical switch resistance; deselected outputs disconnected</span></div>
  <div class="xb-stat"><b>6</b><span>lights: 5V, 3V3 and CS1 to CS4 (being read)</span></div>
  <div class="xb-stat"><b>58 × 34</b><span>millimetres, four M3 holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Prototype design, not built or tested yet.</b> Revision v15 exists as design files only. The numbers on this page come from data sheets, calculations and circuit simulation, not from measurements on a real board.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>3.3&nbsp;V SPI with active-low chip selects, one output at a time.</b> Plug and unplug cables only with the controller off. The hub passes the controller&rsquo;s 3.3&nbsp;V and 5&nbsp;V to every output without a fuse of its own.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Share one SPI header between four SPI boards, each on its own socket and chip select</td></tr>
    <tr><td>Switches</td><td>Four <a href="/images/extensions/spi-hub/datasheets/sn74cb3q3125.pdf">SN74CB3Q3125</a> bus switches (Texas Instruments), one per output: SCK, MOSI and MISO of an output connect to the bus only while its chip select is low</td></tr>
    <tr><td>Input</td><td>S IN, a Gadgeteer type S socket: Smoothieboard V2 Prime header G_E with a ten-way ribbon cable. Pins 6, 3, 4 and 5 are the chip selects of OUT1 to OUT4</td></tr>
    <tr><td>Outputs</td><td>OUT1 to OUT4, four type S sockets on the bottom edge; each has its chip select on pin 6, SPI on pins 7 to 9, and 3.3&nbsp;V and 5&nbsp;V on pins 1 and 2</td></tr>
    <tr><td>Firmware</td><td>Smoothieware V2, <code>sensor = max31855</code> in a temperature control for each thermocouple board. No new driver needed</td></tr>
    <tr><td>SPI</td><td>3.3&nbsp;V logic; Smoothieware runs the bus at 1&nbsp;MHz in mode 0. SCK of each output idles low as delivered (modes 0 and 1); a rear link sets it high (modes 2 and 3)</td></tr>
    <tr><td>Supply</td><td>3.3&nbsp;V from the controller, about 5&nbsp;mA for the hub itself with all four outputs being read; 5&nbsp;V only for the red 5V light. Both rails pass on to every output</td></tr>
    <tr><td>Lights</td><td>Red 5V, green 3V3, blue CS1 to CS4 (lit while that output is being read); each with a cut link on the back</td></tr>
    <tr><td>Options</td><td>SCK idle level per output (three-way links JP1 to JP4); six light links; five test pads</td></tr>
    <tr><td>Size</td><td>58 &times; 34&nbsp;mm, four M3 holes on a 50 &times; 20&nbsp;mm pattern</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a>; on the outputs, the <a href="/extensions/spi-thermocouple-breakout">SPI thermocouple breakout</a>, the <a href="/extensions/spi-pt100-amplifier-board">SPI PT100 amplifier</a>, the <a href="/extensions/differential-spi-signal-extender">differential SPI extender</a> and other type S boards with their chip select on pin 6</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its conditions is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the input socket at the top and the four outputs at the bottom. The solder links and test pads are on the back; they are shown under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/spi-hub/v15/spi-hub-diagram.png" alt="Top view of the SPI hub with 9 numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:50.0%;top:11.7%">1<span class="xb-pop"><b>Controller socket S IN (J1)</b> — a 2&times;5, 1.27&nbsp;mm Gadgeteer socket for the ribbon cable from header G_E. It brings 3.3&nbsp;V, 5&nbsp;V, the SPI bus and four chip selects: pin 6 for OUT1, pins 3, 4 and 5 for OUT2, OUT3 and OUT4. <i>Printed S IN under it. Pin 1 is the inner left contact, under the small triangle.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:50.0%;top:27.8%">2<span class="xb-pop"><b>Supply lights (D1, D2)</b> — red 5V and green 3V3, on while the controller powers the hub. <i>Printed 5V and 3V3 beside them.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-3" style="left:11.1%;top:27.8%">3<span class="xb-pop"><b>Chip-select lights (D3 to D6)</b> — one blue light per output, above its switch, lit for about 47&nbsp;ms each time the controller reads that output, so a reading every 50&nbsp;ms keeps it on. <i>Printed CS1 to CS4 beside them.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-4" style="left:6.9%;top:39.4%">4<span class="xb-pop"><b>Light timers (U5 to U8)</b> — one SN74LVC1G123 one-shot per output, the same circuit as on the thermocouple board; the 10&nbsp;k&Omega; resistor and 4.7&nbsp;&micro;F capacitor under each set the time.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-5" style="left:17.8%;top:46.1%">5<span class="xb-pop"><b>Bus switches (U1 to U4)</b> — one SN74CB3Q3125 per output. While that output&rsquo;s chip select is low, it joins SCK, MOSI and MISO of S IN to the output; while it is high, the output is cut off from the bus. The 100&nbsp;nF capacitor above each decouples it.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:50.0%;top:46.1%">6<span class="xb-pop"><b>MISO pull-up (R1)</b> — 10&nbsp;k&Omega; to 3.3&nbsp;V on the controller side, so that an output with no board reads as all ones, which Smoothieware reports as &ldquo;no SPI slave present&rdquo;.</span></a>
      <a class="xb-mk xb-pl" href="#tour-7" style="left:19.6%;top:65.0%">7<span class="xb-pop"><b>Resistor rows (R2 to R17)</b> — a row of four under each switch (mirrored on OUT3 and OUT4): the 10&nbsp;k&Omega; chip-select pull-up (the output stays off while the controller restarts), 100&nbsp;&Omega; in MISO (limits the current if two outputs are ever selected together), 100&nbsp;k&Omega; MOSI to ground, and 100&nbsp;k&Omega; SCK to the idle level set by the link on the back.</span></a>
      <a class="xb-mk xb-pr" href="#tour-8" style="left:86.2%;top:88.3%">8<span class="xb-pop"><b>Output sockets OUT1 to OUT4 (J2 to J5)</b> — one per SPI board, along the bottom edge. Each passes 3.3&nbsp;V, 5&nbsp;V and ground straight through, the switched bus, and its own chip select on pin 6, where every SPI board of the family reads it. <i>Printed OUT1 to OUT4 above them. Turned half a turn: pin 1 is the inner right contact.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-9" style="left:8.3%;top:69.4%">9<span class="xb-pop"><b>Mounting holes</b> — four M3 holes on a 50&nbsp;&times;&nbsp;20&nbsp;mm rectangle, not connected to anything. See mounting dimensions.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller socket S IN (J1)</b> — a 2&times;5, 1.27&nbsp;mm Gadgeteer socket for the ribbon cable from header G_E. It brings 3.3&nbsp;V, 5&nbsp;V, the SPI bus and four chip selects: pin 6 for OUT1, pins 3, 4 and 5 for OUT2, OUT3 and OUT4. <small>Printed S IN under it. Pin 1 is the inner left contact, under the small triangle.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Supply lights (D1, D2)</b> — red 5V and green 3V3, on while the controller powers the hub. <small>Printed 5V and 3V3 beside them.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Chip-select lights (D3 to D6)</b> — one blue light per output, above its switch, lit for about 47&nbsp;ms each time the controller reads that output, so a reading every 50&nbsp;ms keeps it on. <small>Printed CS1 to CS4 beside them.</small></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Light timers (U5 to U8)</b> — one SN74LVC1G123 one-shot per output, the same circuit as on the thermocouple board; the 10&nbsp;k&Omega; resistor and 4.7&nbsp;&micro;F capacitor under each set the time.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Bus switches (U1 to U4)</b> — one SN74CB3Q3125 per output. While that output&rsquo;s chip select is low, it joins SCK, MOSI and MISO of S IN to the output; while it is high, the output is cut off from the bus. The 100&nbsp;nF capacitor above each decouples it.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>MISO pull-up (R1)</b> — 10&nbsp;k&Omega; to 3.3&nbsp;V on the controller side, so that an output with no board reads as all ones, which Smoothieware reports as &ldquo;no SPI slave present&rdquo;.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Resistor rows (R2 to R17)</b> — a row of four under each switch (mirrored on OUT3 and OUT4): the 10&nbsp;k&Omega; chip-select pull-up (the output stays off while the controller restarts), 100&nbsp;&Omega; in MISO (limits the current if two outputs are ever selected together), 100&nbsp;k&Omega; MOSI to ground, and 100&nbsp;k&Omega; SCK to the idle level set by the link on the back.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Output sockets OUT1 to OUT4 (J2 to J5)</b> — one per SPI board, along the bottom edge. Each passes 3.3&nbsp;V, 5&nbsp;V and ground straight through, the switched bus, and its own chip select on pin 6, where every SPI board of the family reads it. <small>Printed OUT1 to OUT4 above them. Turned half a turn: pin 1 is the inner right contact.</small></div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Mounting holes</b> — four M3 holes on a 50&nbsp;&times;&nbsp;20&nbsp;mm rectangle, not connected to anything. See <a href="#mounting">mounting dimensions</a>.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### S IN: controller socket

Connect S IN to header **G_E** of the Smoothieboard V2 Prime with a straight ten-way cable. G_E is the Prime header with the SPI1 bus that Smoothieware&rsquo;s MAX31855 sensor uses (<code>spi_channel = 0</code>). The last column gives each pin on G_E, checked against the V2 pin list.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>On this board</th><th>Prime G_E</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Supply of the switches, the light timers and the 3V3 light; passed to pin 1 of every output</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Only the red 5V light; passed to pin 2 of every output</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">CS2</span></td><td>Chip select of OUT2 (arrives on OUT2 pin 6); 10&nbsp;k&Omega; pull-up</td><td><code>PE8</code></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">CS3</span></td><td>Chip select of OUT3 (arrives on OUT3 pin 6); 10&nbsp;k&Omega; pull-up</td><td><code>PJ7</code></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">CS4</span></td><td>Chip select of OUT4 (arrives on OUT4 pin 6); 10&nbsp;k&Omega; pull-up</td><td><code>PJ8</code></td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">CS1</span></td><td>Chip select of OUT1 (arrives on OUT1 pin 6); 10&nbsp;k&Omega; pull-up</td><td><code>PD15</code></td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">MOSI</span></td><td>Data to the outputs, through the switch of the selected output</td><td><code>PB5</code></td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">MISO</span></td><td>Data from the selected output; 10&nbsp;k&Omega; pull-up to 3.3&nbsp;V</td><td><code>PA6</code></td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">SCK</span></td><td>Clock to the outputs, through the switch of the selected output</td><td><code>PA5</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground, passed to pin 10 of every output</td><td>GND</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Socket contact layout">
  <svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-hub-sin-t"><title id="xb-hub-sin-t">Socket S IN seen from above with the board edge at the top: even pins 2, 4, 6, 8 and 10 in the row along the edge from left to right, odd pins 1, 3, 5, 7 and 9 in the inner row; pin 1 at the inner left, under the small triangle. Pin 6 is CS1, pin 3 CS2, pin 4 CS3, pin 5 CS4.</title><path d="M240 40H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="28" text-anchor="middle" font-size="14" fill="#ffcc33">board edge (north)</text><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="14" fill="#ff5d5d">3.3 V</text><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><text x="340" y="82" text-anchor="middle" font-size="14" fill="#ff9f43">5 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">CS2</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><text x="420" y="82" text-anchor="middle" font-size="14" fill="#5fb3ff">CS3</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">CS4</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><text x="500" y="82" text-anchor="middle" font-size="14" fill="#5fb3ff">CS1</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">MOSI</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><text x="580" y="82" text-anchor="middle" font-size="14" fill="#5fb3ff">MISO</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">SCK</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><text x="660" y="82" text-anchor="middle" font-size="14" fill="#939393">GND</text><path d="M330 222 l10 -14 l10 14z" fill="#e4e4e4"/></svg>
  </div>
  <figcaption>S IN seen from the component side, board edge at the top.</figcaption>
</figure>
{:/nomarkdown}

### OUT1 to OUT4: output sockets

All four outputs are wired the same way, each to its own chip select. Plug each output into the S IN socket of one SPI board, pin 1 to pin 1.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>On this board</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>From S IN pin 1</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>From S IN pin 2</td></tr>
    <tr><td>3, 4, 5</td><td><span class="xb-pill xb-p-nc">—</span></td><td>Not connected</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">CS</span></td><td>This output&rsquo;s chip select, straight from S IN: OUT1 from pin 6, OUT2 from pin 3, OUT3 from pin 4, OUT4 from pin 5</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">MOSI</span></td><td>Through the switch while CS is low; 100&nbsp;k&Omega; to ground</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">MISO</span></td><td>Through 100&nbsp;&Omega; and the switch while CS is low</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">SCK</span></td><td>Through the switch while CS is low; 100&nbsp;k&Omega; to ground (as delivered) or to 3.3&nbsp;V, set by this output&rsquo;s link</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Socket contact layout">
  <svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-hub-sout-t"><title id="xb-hub-sout-t">An output socket seen from above with the board edge at the bottom: the socket is turned half a turn, so pin 1 is at the inner right, under the small triangle, and the pins count from right to left. Even pins 2 to 10 are in the row along the edge. Pin 6 is the output&rsquo;s chip select; pins 3, 4 and 5 are not connected.</title><path d="M240 290H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="314" text-anchor="middle" font-size="14" fill="#ffcc33">board edge (south)</text><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="660" y="82" text-anchor="middle" font-size="14" fill="#ff5d5d">3.3 V</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><text x="660" y="258" text-anchor="middle" font-size="14" fill="#ff9f43">5 V</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="580" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">—</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><text x="580" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">—</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">—</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><text x="500" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">CS</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="420" y="82" text-anchor="middle" font-size="14" fill="#5fb3ff">MOSI</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><text x="420" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">MISO</text><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="340" y="82" text-anchor="middle" font-size="14" fill="#5fb3ff">SCK</text><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><text x="340" y="258" text-anchor="middle" font-size="14" fill="#939393">GND</text><path d="M650 98 l10 14 l10 -14z" fill="#e4e4e4"/></svg>
  </div>
  <figcaption>OUT1 to OUT4 seen from the component side, board edge at the bottom. The sockets are turned half a turn: pin 1 is at the inner right. A keyed ribbon plug only fits one way.</figcaption>
</figure>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime with Smoothieware V2 and header G_E free.</span></div><div class="xb-card"><b>Five 10-way ribbon cables</b><span>1.27&nbsp;mm pitch, 2&times;5 connectors at both ends, wired pin 1 to pin 1: one from G_E to S IN, one from each output used to its board.</span></div><div class="xb-card"><b>Up to four SPI boards</b><span>Type S boards that read their chip select on pin 6, for example <a href="/extensions/spi-thermocouple-breakout">SPI thermocouple breakouts</a>.</span></div><div class="xb-card"><b>Four M3 screws and spacers</b><span>To mount the hub; the holes are not connected to anything.</span></div></div>
{:/nomarkdown}

## Get started {#get-started}

Start on the bench with one thermocouple board on OUT1: check that `M305` reads it, then add the other boards one by one.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1200 760" role="img" aria-labelledby="xb-hub-start-t"><title id="xb-hub-start-t">Get started: a ten-way ribbon cable joins header G_E of a Smoothieboard V2 Prime to the S IN socket at the top of the hub. Four more ribbon cables join OUT1 to OUT4 at the bottom of the hub to the S IN sockets of four SPI thermocouple boards.</title><image href="/images/smoothieboard-v2-prime/prime-2660-tour.png" x="10.0" y="150.0" width="400.0" height="400.0"/><image href="/images/extensions/spi-hub/v15/spi-hub-diagram.png" x="560.0" y="60.0" width="600.0" height="360.0"/><path d="M201.1 338.6 L480.0 338.6 L480.0 30.0 L860.0 30.0 L860.0 96.1" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 338.6 L480.0 338.6 L480.0 30.0 L860.0 30.0 L860.0 96.1" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><image href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-diagram.png" x="608.2" y="560.0" width="130.0" height="146.2"/><path d="M642.8 383.9 L642.8 581.1" fill="none" stroke="#0d0f12" stroke-width="12" stroke-linejoin="round"/><path d="M642.8 383.9 L642.8 581.1" fill="none" stroke="#a3a3a3" stroke-width="8" stroke-linejoin="round"/><text x="673.2" y="730.2" text-anchor="middle" font-size="16" fill="#e4e4e4">board 1 on OUT1</text><image href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-diagram.png" x="752.8" y="560.0" width="130.0" height="146.2"/><path d="M787.4 383.9 L787.4 581.1" fill="none" stroke="#0d0f12" stroke-width="12" stroke-linejoin="round"/><path d="M787.4 383.9 L787.4 581.1" fill="none" stroke="#a3a3a3" stroke-width="8" stroke-linejoin="round"/><text x="817.8" y="730.2" text-anchor="middle" font-size="16" fill="#e4e4e4">board 2 on OUT2</text><image href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-diagram.png" x="898.0" y="560.0" width="130.0" height="146.2"/><path d="M932.6 383.9 L932.6 581.1" fill="none" stroke="#0d0f12" stroke-width="12" stroke-linejoin="round"/><path d="M932.6 383.9 L932.6 581.1" fill="none" stroke="#a3a3a3" stroke-width="8" stroke-linejoin="round"/><text x="963.0" y="730.2" text-anchor="middle" font-size="16" fill="#e4e4e4">board 3 on OUT3</text><image href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-diagram.png" x="1042.6" y="560.0" width="130.0" height="146.2"/><path d="M1077.2 383.9 L1077.2 581.1" fill="none" stroke="#0d0f12" stroke-width="12" stroke-linejoin="round"/><path d="M1077.2 383.9 L1077.2 581.1" fill="none" stroke="#a3a3a3" stroke-width="8" stroke-linejoin="round"/><text x="1107.6" y="730.2" text-anchor="middle" font-size="16" fill="#e4e4e4">board 4 on OUT4</text><text x="210" y="580" text-anchor="middle" font-size="16" fill="#e4e4e4">Smoothieboard V2 Prime, header G_E</text></svg>
  </div>
  <figcaption>Wiring: one ribbon from header G_E to S IN, and one from each output to the S IN socket of an SPI board, pin 1 to pin 1. Start with one board on OUT1.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Switch the controller off</h3>
    <p>Leave every solder link as delivered, on the hub and on the thermocouple boards.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the hub</h3>
    <p>Plug a ribbon cable into header <b>G_E</b> of the Prime and into <b>S IN</b> of the hub, pin 1 to pin 1 (the triangle on each socket).</p>
  </li>
  <li class="xb-step">
    <h3>Connect the first board</h3>
    <p>Plug a second ribbon cable into <b>OUT1</b> of the hub and into <b>S IN</b> of the thermocouple board, pin 1 to pin 1. Connect its probe as its own page explains.</p>
  </li>
  <li class="xb-step">
    <h3>Configure and power up</h3>
    <p>Add the first block of <a href="#config-four">the example</a> (chip select <code>PD15</code>) to the configuration file and restart.</p>
    <p class="xb-expect">Red 5V and green 3V3 on the hub are on. Blue CS1 on the hub and CS on the thermocouple board light as soon as Smoothieware starts reading it; CS2 to CS4 stay dark.</p>
  </li>
  <li class="xb-step">
    <h3>Read it</h3>
    <p>Send <code>M105</code>, then <code>M305</code>.</p>
    <p class="xb-expect"><code>M105</code> reports the new temperature, close to room temperature. <code>M305</code> prints <code>MAX31855 raw read</code> with the thermocouple and internal temperatures.</p>
  </li>
  <li class="xb-step">
    <h3>Add the other boards</h3>
    <p>With the controller off, plug the next boards into OUT2, OUT3 and OUT4 and add their blocks of the example: <code>PE8</code>, <code>PJ7</code>, <code>PJ8</code>.</p>
    <p class="xb-expect">Each output&rsquo;s blue light comes on once its board is configured.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

The hub itself needs no configuration: each board on it is configured as if it sat directly on G_E, with the chip select of the output it is plugged into. The settings below were checked against the Smoothieware V2 source code (the <code>max31855</code> temperature sensor) and the V2 pin list.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Output</th><th>Chip select arrives from</th><th>Prime pin with header G_E</th><th>Configuration</th></tr></thead>
  <tbody>
    <tr><td>OUT1</td><td>S IN pin 6</td><td><code>PD15</code></td><td><code>spi_select_pin = PD15</code></td></tr>
    <tr><td>OUT2</td><td>S IN pin 3</td><td><code>PE8</code></td><td><code>spi_select_pin = PE8</code></td></tr>
    <tr><td>OUT3</td><td>S IN pin 4</td><td><code>PJ7</code></td><td><code>spi_select_pin = PJ7</code></td></tr>
    <tr><td>OUT4</td><td>S IN pin 5</td><td><code>PJ8</code></td><td><code>spi_select_pin = PJ8</code></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Read up to four thermocouples on one header</td><td><a href="/temperaturecontrol">Temperature control</a></td><td><a href="#config-four">Four thermocouples</a></td></tr>
    <tr><td>Control a hotend heater from a board on the hub</td><td><a href="/temperaturecontrol">Temperature control</a></td><td><a href="#config-four">Four thermocouples</a>, first two blocks</td></tr>
    <tr><td>Only show a temperature, with no heater</td><td><a href="/temperaturecontrol">Temperature control</a>, read-only</td><td><a href="#config-four">Four thermocouples</a>, last two blocks</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

These are the same pins, in the same order, as boards 1 to 4 of a [thermocouple chain](/extensions/spi-thermocouple-breakout#chaining): a board moved from a chain to the hub keeps its configuration.

- **`sensor = max31855`** selects the thermocouple driver.
- **`spi_channel = 0`** is SPI1, the bus on header G_E. Every `max31855` sensor must use the same channel.
- **`spi_select_pin`** is the chip select of the output, from the table above.
- **`readings_per_second`** (default 20) sets how often each board is read.

### Four thermocouples (Temperature control) {#config-four}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> Four <a href="/extensions/spi-thermocouple-breakout">thermocouple boards</a>, one on each output, wired as in <a href="#get-started">Get started</a>: two hotends with heaters and two read-only temperatures.</p>{:/nomarkdown}

```ini
[temperature control]
hotend.enable = true              # board on OUT1
hotend.sensor = max31855          # thermocouple board
hotend.spi_channel = 0            # SPI1, the bus on header G_E; the same for every max31855
hotend.spi_select_pin = PD15      # G_E pin 6, hub OUT1
hotend.heater_pin = PE0           # the heater output this hotend uses
hotend.designator = T             # reported as T in M105
hotend.tool_id = 0                # T0 selects it

hotend2.enable = true             # board on OUT2
hotend2.sensor = max31855
hotend2.spi_channel = 0
hotend2.spi_select_pin = PE8      # G_E pin 3, hub OUT2
hotend2.heater_pin = PB8
hotend2.designator = T2
hotend2.tool_id = 1

chamber.enable = true             # board on OUT3
chamber.sensor = max31855
chamber.spi_channel = 0
chamber.spi_select_pin = PJ7      # G_E pin 4, hub OUT3
chamber.heater_pin = nc           # no heater: read-only
chamber.designator = C

enclosure.enable = true           # board on OUT4
enclosure.sensor = max31855
enclosure.spi_channel = 0
enclosure.spi_select_pin = PJ8    # G_E pin 5, hub OUT4
enclosure.heater_pin = nc
enclosure.designator = C2
```

Leave out the blocks of the outputs you do not use. Pins 3, 4 and 5 of G_E (`PE8`, `PJ7`, `PJ8`) carry the chip selects of OUT2 to OUT4: do not use them for anything else while a board is plugged into those outputs. Tune each heater with `M303` as the [thermocouple page](/extensions/spi-thermocouple-breakout#config-hotend) explains.

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M105</code></td><td>Reports every temperature under its designator (<code>T</code>, <code>T2</code>, <code>C</code>, <code>C2</code>). A fault shows as &minus;100 in V2.</td></tr>
    <tr><td><code>M305</code></td><td>For each temperature control, prints the raw word read from that board and its fault in words: <code>open circuit</code>, <code>short to ground</code>, <code>short to Vcc</code> or <code>no SPI slave present</code> (nothing answered on that chip select).</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know

- **One output at a time.** Smoothieware reads the boards one after the other, so only one chip select is low at a time. If two were ever low together, both outputs would answer on MISO at once; the 100&nbsp;&Omega; resistor in each MISO path limits that current to about 13&nbsp;mA (simulated) and the reading is wrong, but nothing is damaged.
- **The MISO pull-up of each thermocouple board can stay closed.** A deselected output is disconnected from the bus, so only the pull-up of the board being read adds to the hub&rsquo;s own.
- **Do not chain behind an output.** Pins 3, 4 and 5 of the outputs are not connected, so a board on the CHAIN socket of a board on the hub gets no chip select.
- **Other SPI boards.** Any type S board that reads its chip select on pin 6 works on an output, also one whose MISO does not let go of the line, since the switch disconnects it. Its driver must use the same SPI channel and an SPI mode the SCK link supports.

## How it works {#how-it-works}

Each output has its own SN74CB3Q3125, four field-effect switches in one chip. Three of them connect the output&rsquo;s SCK, MOSI and MISO to the bus; all three are turned on by that output&rsquo;s chip select, which goes low while Smoothieware reads the board. A closed switch is a resistance of about 4&nbsp;&Omega; that adds a fraction of a nanosecond; an open one leaves the output&rsquo;s lines held by its own resistors: MOSI and SCK at a steady idle level (100&nbsp;k&Omega;), so the board sees no stray clock, and MISO cut off from the bus.

The chip select itself goes straight from S IN to pin 6 of its output, with a 10&nbsp;k&Omega; pull-up that keeps every switch open while the controller starts up. The bus side of MISO has its own 10&nbsp;k&Omega; pull-up: an output with nothing on it reads all ones, which Smoothieware reports as <code>no SPI slave present</code>.

Each chip select also starts a timer (an <a href="/images/extensions/spi-hub/datasheets/sn74lvc1g123.pdf">SN74LVC1G123</a> one-shot) that lights that output&rsquo;s blue CS light for about 50&nbsp;ms. At 20 reads per second the light stays on while the board is being read, and goes dark when reading stops.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Situation</th><th>The hub does</th><th>Smoothieware shows</th></tr></thead>
  <tbody>
    <tr><td>Normal: one board on each configured output</td><td>Connects each output in turn as it is read</td><td>Each temperature</td></tr>
    <tr><td>Configured output with nothing plugged in</td><td>MISO stays high through the pull-up: all ones</td><td>&minus;100, <code>no SPI slave present</code></td></tr>
    <tr><td>Board on an output that is not configured</td><td>Keeps that output disconnected</td><td>Nothing; that output&rsquo;s light stays dark</td></tr>
    <tr><td>Wrong <code>spi_select_pin</code></td><td>Connects a different output, or none</td><td>Another board&rsquo;s temperature, or <code>no SPI slave present</code></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-red"></span>5V</th><th><span class="xb-led xb-led-green"></span>3V3</th><th><span class="xb-led xb-led-blue"></span>CS1 to CS4</th></tr></thead><tbody>
<tr><th>Where</th><td>Under S IN, left of the middle</td><td>Under S IN, right of the middle</td><td>One above each output, in the same line</td></tr>
<tr><th>Lit means</th><td>The 5&nbsp;V of the controller reaches the hub and its outputs</td><td>The 3.3&nbsp;V reaches the switches and the outputs</td><td>The controller is reading the board on that output: each read lights it for about 50&nbsp;ms</td></tr>
<tr><th>Normal</th><td>On</td><td>On</td><td>Looks steady for every configured output (20 reads a second); dark for the others</td></tr>
<tr><th>Turn off by cutting</th><td>JP5</td><td>JP6</td><td>JP7 to JP10</td></tr></tbody></table></div>
{:/nomarkdown}

Cutting a light link turns that light off only; the hub works the same.

## Options {#options}

### SCK idle level: links JP1 to JP4 {#sck-idle}

Each output has a three-pad link on the back that chooses where its SCK rests while the output is not selected: as delivered the middle pad is joined to the **L** pad (100&nbsp;k&Omega; to ground, idle low, SPI modes 0 and 1, which Smoothieware&rsquo;s <code>max31855</code> driver uses). For a board that runs in mode 2 or 3 (clock idle high), cut the joint to the L pad and bridge the middle pad to the pad at the other end (no letter printed) with solder. JP1 belongs to OUT1, JP4 to OUT4; an <b>L</b> on the back marks the low end of each link, and the back reads SCK IDLE JP1-JP4: L END = MODE 0/1.

### Light links JP5 to JP10

One link per light, closed as delivered: JP5 for 5V, JP6 for 3V3, JP7 to JP10 for CS1 to CS4. Cut one with a sharp knife to turn that light off.

### Test pads {#test-pads}

Five round pads on the back, each named beside it: **GND**, **+3V3**, **SCK**, **MOSI** and **MISO**, all on the bus side of the switches. Use them to watch the bus with a logic analyser.

{::nomarkdown}
<figure class="xb-fig">
  <img src="/images/extensions/spi-hub/v15/spi-hub-back.png" alt="Back of the board, seen from behind so that left and right are swapped: along the top the pins of S IN and five round test pads named MISO, MOSI, SCK, +3V3 and GND; under them six small light links JP5 to JP10; in the middle the text SCK IDLE JP1-JP4: L END = MODE 0/1, the version v15 CERN-OHL-S-2.0, the page address and the chip-select order CS: IN P6>OUT1 P3>OUT2 P4>OUT3 P5>OUT4; lower down the four three-pad links JP1 to JP4, each with an L at its low end; along the bottom the pins of the four output sockets." loading="lazy" style="max-width:100%">
  <figcaption>The back of the board, seen from behind (left and right swapped), with the links and test pads. A render of the design files.</figcaption>
</figure>
{:/nomarkdown}

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>3V3 and 5V dark</td><td>No supply: the cable to S IN is unplugged, on the wrong header or the wrong way round.</td><td>Check the cable is pin 1 to pin 1; measure +3V3 against GND on the test pads.</td></tr>
    <tr><td>3V3 on, a CS light dark</td><td>Smoothieware does not read that output: its temperature control is missing or has an error, or its <code>spi_select_pin</code> belongs to another output.</td><td>Check the startup messages for <code>MAX31855</code> errors; check the pin against the <a href="#configuration">output table</a>.</td></tr>
    <tr><td>Two temperatures swapped</td><td>Two boards are on each other&rsquo;s outputs.</td><td>Swap the cables, or swap the two <code>spi_select_pin</code> values.</td></tr>
    <tr><td><code>M305</code>: <code>no SPI slave present</code></td><td>Nothing answers on that output: no board, a cable the wrong way round, or a board that takes its chip select from another pin.</td><td>Check the cable and that the board reads its chip select on pin 6.</td></tr>
    <tr><td>Readings jump between two boards&rsquo; values</td><td>Two outputs are selected at once: another device or configuration uses one of the chip-select pins.</td><td>Make sure <code>PD15</code>, <code>PE8</code>, <code>PJ7</code> and <code>PJ8</code> are used only by the hub&rsquo;s outputs.</td></tr>
    <tr><td><code>open circuit</code>, <code>short to ground</code></td><td>A fault of the thermocouple on that board, not of the hub.</td><td>See the <a href="/extensions/spi-thermocouple-breakout#troubleshooting">thermocouple troubleshooting</a>.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include your temperature control lines, which board is on which output, and what `M305` replies.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/spi-hub/v15/spi-hub-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/spi-hub/v15/spi-hub-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and footprint</td></tr>
    <tr><td><a href="/images/extensions/spi-hub/v15/spi-hub-gerbers.zip">Manufacturing files (ZIP)</a></td><td>Gerber and drill files</td></tr>
    <tr><td><a href="/images/extensions/spi-hub/v15/spi-hub-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/spi-hub/v15/spi-hub-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
    <tr><td><a href="/images/extensions/spi-hub/v15/spi-hub-isometric.png">Perspective view (PNG)</a></td><td>A render of the assembled board</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Positions are hole centres in millimetres from the corner marked 0, 0, seen from the component side. The four holes take M3 screws; the small locating holes of the five ten-pin sockets are not shown.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-hub-mount-mount-t">
  <title id="xb-hub-mount-mount-t">Mounting drawing of the SPI hub, component side: outline 58 by 34 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="190.0" y="78.0" width="580.0" height="340.0" rx="10.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M190.0 56H770.0"/><path d="M190.0 50V62"/><path d="M770.0 50V62"/><path d="M796.0 78.0V418.0"/><path d="M790.0 78.0h12"/><path d="M790.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">58</text>
  <text x="808.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">34</text>
  <circle cx="190.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="178.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M132.0 104.0h30" fill="none"/><path d="M166.0 104.0l-8 -4v8z"/><path d="M132.0 104.0v30" fill="none"/><path d="M132.0 138.0l-4 -8h8z"/></g>
  <text x="170.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="128.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="230.0" cy="118.0" r="16.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M210.0 118.0h40.0M230.0 98.0v40.0" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="214.0" y="154.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  4.00, 4.00</text>
  <circle cx="730.0" cy="118.0" r="16.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M710.0 118.0h40.0M730.0 98.0v40.0" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="746.0" y="154.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  54.00, 4.00</text>
  <circle cx="230.0" cy="318.0" r="16.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M210.0 318.0h40.0M230.0 298.0v40.0" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="214.0" y="292.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  4.00, 24.00</text>
  <circle cx="730.0" cy="318.0" r="16.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M710.0 318.0h40.0M730.0 298.0v40.0" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="746.0" y="292.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  54.00, 24.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 58 × 34&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>4.00</td><td>4.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>54.00</td><td>4.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>4.00</td><td>24.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>54.00</td><td>24.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Values at 3.3&nbsp;V and 5&nbsp;V from the controller unless stated. The last column says where each value comes from: a data sheet, a calculation or the simulation below.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage</td><td>S IN pin 1 (3.3&nbsp;V)</td><td>3.0&nbsp;V</td><td>3.3&nbsp;V</td><td>3.6&nbsp;V</td><td>SN74CB3Q3125 ron is specified from 3&nbsp;V; operating range 2.3 to 3.6&nbsp;V (data sheet)</td></tr>
    <tr><td>Supply current, the hub itself</td><td>S IN pin 1 (3.3&nbsp;V)</td><td>—</td><td>about 5&nbsp;mA</td><td>about 9&nbsp;mA</td><td>Switches 0.3&nbsp;mA typical, 1&nbsp;mA maximum each (data sheet); light timers about 0.28&nbsp;mA each while active (data sheet); 3V3 light 1.26&nbsp;mA and each CS light 0.32&nbsp;mA (simulated); pull-ups 0.33&nbsp;mA while their line is low (calculated). All four outputs being read</td></tr>
    <tr><td>Supply current</td><td>S IN pin 2 (5&nbsp;V)</td><td>—</td><td>1.03&nbsp;mA</td><td>—</td><td>5V light only (simulated); the rest of the 5&nbsp;V goes to the outputs</td></tr>
    <tr><td>Pass-through to the outputs</td><td>Pins 1 and 2 of OUT1 to OUT4</td><td>—</td><td>—</td><td><b>Not rated</b></td><td>Straight 0.4&nbsp;mm tracks from S IN, no fuse; the controller&rsquo;s supply and the 1.27&nbsp;mm ribbon set the limit. Four thermocouple boards take about 11&nbsp;mA at 3.3&nbsp;V and 4&nbsp;mA at 5&nbsp;V (their page)</td></tr>
    <tr><td>Switch on-resistance</td><td>SCK, MOSI, MISO of the selected output</td><td>—</td><td>4&nbsp;&Omega;</td><td>8&nbsp;&Omega;</td><td>At 3&nbsp;V supply (data sheet); MISO has 100&nbsp;&Omega; more in series</td></tr>
    <tr><td>Switch on and off time</td><td>Chip select to SCK, MOSI, MISO</td><td>—</td><td>—</td><td>6.6&nbsp;ns on, 11.2&nbsp;ns off</td><td>At 3.3&nbsp;V (data sheet); far shorter than the setup time any SPI device needs after its chip select</td></tr>
    <tr><td>Added capacitance on the bus</td><td>SCK and MOSI at S IN</td><td>—</td><td>about 22&nbsp;pF</td><td>25&nbsp;pF</td><td>One closed switch 8 to 10&nbsp;pF plus three open ones 4 to 5&nbsp;pF each (data sheet)</td></tr>
    <tr><td>SCK rise time at a selected output</td><td>SCK, 30&nbsp;pF load</td><td>—</td><td>2.1&nbsp;ns</td><td>10&nbsp;ns</td><td>Simulated: 25&nbsp;&Omega; driver, one closed switch, 30&nbsp;pF for a short ribbon and one board</td></tr>
    <tr><td>SPI clock</td><td>SCK</td><td>—</td><td>1&nbsp;MHz</td><td><b>Not qualified</b></td><td>Smoothieware V2 runs the <code>max31855</code> bus at 1&nbsp;MHz (firmware). Faster clocks and long cables are not tested</td></tr>
    <tr><td>Two outputs selected at once</td><td>MISO</td><td>—</td><td>12.8&nbsp;mA</td><td>20&nbsp;mA</td><td>Simulated: two drivers fighting through two switches and two 100&nbsp;&Omega; resistors; a fault case, not normal use</td></tr>
    <tr><td>Light timer pulse</td><td>CS1 to CS4 lights</td><td>—</td><td>about 47&nbsp;ms</td><td>—</td><td>10&nbsp;k&Omega; and 4.7&nbsp;&micro;F (calculated from the data sheet)</td></tr>
    <tr><td>Operating temperature</td><td>Board</td><td><b>Open</b></td><td>—</td><td><b>Open</b></td><td>Not established; the switches are rated &minus;40 to +85&nbsp;&deg;C (data sheet)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

Three circuits were simulated in ngspice: the lights, two outputs selected at once, and the clock edge at a selected output. The switches and timers have no simulation model here; their timing comes from the data sheets. These are not measurements.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Check</th><th>Result</th><th>Accepted range</th></tr></thead>
  <tbody>
    <tr><td>3V3 light current (green, 1&nbsp;k&Omega;)</td><td>1.26&nbsp;mA</td><td>0.5 to 2.0&nbsp;mA</td></tr>
    <tr><td>5V light current (red, 3.3&nbsp;k&Omega;)</td><td>1.03&nbsp;mA</td><td>0.4 to 1.5&nbsp;mA</td></tr>
    <tr><td>CS light current (blue, 680&nbsp;&Omega; from the timer output)</td><td>0.32&nbsp;mA</td><td>0.1 to 2.0&nbsp;mA</td></tr>
    <tr><td>MISO current with two outputs selected, one board driving high and one low (25&nbsp;&Omega; drivers)</td><td>12.8&nbsp;mA</td><td>up to 20&nbsp;mA</td></tr>
    <tr><td>SCK 10 to 90&nbsp;% rise time at a selected output (25&nbsp;&Omega; driver, 4&nbsp;&Omega; switch, 30&nbsp;pF)</td><td>2.1&nbsp;ns</td><td>up to 10&nbsp;ns</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated: the switch enable and disable times (data sheet values are used), reflections and crosstalk on the ribbon (one lumped 30&nbsp;pF load only) and the light timer pulse (calculated). The LED models are generic, so the light currents are indicative.

## Appendix: datasheets {#datasheets}

The first page of each important part&rsquo;s datasheet. Click a page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/spi-hub/datasheets/sn74cb3q3125.pdf"><img src="/images/extensions/spi-hub/datasheets/sn74cb3q3125-page1.png" alt="First page of the SN74CB3Q3125 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/spi-hub/datasheets/sn74cb3q3125.pdf">SN74CB3Q3125 Quadruple FET Bus Switch, 2.5&nbsp;V/3.3&nbsp;V Low-Voltage, High-Bandwidth Bus Switch</a> — Texas Instruments, revision E (SCDS143E), 27 pages. The bus switches U1 to U4, one per output.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/spi-hub/datasheets/sn74lvc1g123.pdf"><img src="/images/extensions/spi-hub/datasheets/sn74lvc1g123-page1.png" alt="First page of the SN74LVC1G123 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/spi-hub/datasheets/sn74lvc1g123.pdf">SN74LVC1G123 Single Retriggerable Monostable Multivibrator With Schmitt-Trigger Inputs</a> — Texas Instruments, revision E, 32 pages. The CS light timers U5 to U8.</figcaption>
</figure>
{:/nomarkdown}

Other parts: the sockets are Samtec SHF-105-01-L-D-TH-LC.

See all boards on the [extension boards](/extension-boards) page.
