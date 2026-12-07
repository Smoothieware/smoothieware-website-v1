---
layout: default
title: "Filament encoder board"
description: "A magnetic encoder board that reads a wheel turned by the filament and sends pulses to the controller, so a jam or a break pauses the print: pinout, wiring, configuration for Smoothieware V2 and V1, chaining, solder links, limits and files."
permalink: /extensions/filament-encoder-board
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Sensors</p>
    <span id="filament-encoder-board"></span>
    <p class="xb-lead">Pause the print when the filament stops moving. A magnet in a small wheel turned by the filament spins over an <a href="/images/extensions/filament-encoder-board/as5047p.pdf">AS5047P</a> magnetic encoder; the board sends its pulses to the controller through one ribbon cable, and the filament detector pauses the job when the extruder pushes but no pulses arrive. Four lights show power and the three encoder signals.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/filament-encoder-board/v16/filament-encoder-board-diagram.png" alt="Top view of the filament encoder board: the input socket and the CHAIN socket side by side along the top edge, the encoder chip in the middle, a row of four lights marked PWR, A, B and I along the bottom edge, and a mounting hole near each corner.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>
<div class="xb-stats">
  <div class="xb-stat"><b>1000</b><span>pulses per wheel turn, as the chip is supplied</span></div>
  <div class="xb-stat"><b>26.5 /mm</b><span>pulses per millimetre, calculated for a 12&nbsp;mm wheel; measure yours</span></div>
  <div class="xb-stat"><b>A only</b><span>the firmware counts the A pulses; it does not read direction</span></div>
  <div class="xb-stat"><b>3.3 V</b><span>supply and logic; 5&nbsp;V is only passed on</span></div>
  <div class="xb-stat"><b>4 lights</b><span>PWR, A, B and I</span></div>
  <div class="xb-stat"><b>40 &times; 40</b><span>millimetres, four M3 holes on a 30 &times; 20&nbsp;mm rectangle</span></div>
</div>
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  The board has no wheel and no magnet: the wheel, the magnet, the idler that presses the filament on the wheel and the bracket are yours to build. The firmware only checks for <em>no pulses at all</em> while the extruder pushes, so a wheel that slips part of the time, or stray pulses from vibration, can hide a jam.
</sl-alert>
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  Smoothieware counts the A pulses of this board to notice a jam or a break. It does not read the direction (B), the once-per-turn index (I) or the angle over the SPI pins. If you have a use for these that the firmware does not support, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>: we will implement it, or help you implement it, when it could serve others too, and possibly even otherwise.
</sl-alert>
{:/nomarkdown}

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Notice that the extruder pushes but the filament does not move (a jam, a tangle, an empty spool, a broken strand)</td></tr>
    <tr><td>Sensor</td><td>ams OSRAM <a href="/images/extensions/filament-encoder-board/as5047p.pdf">AS5047P</a> magnetic rotary encoder: A and B pulses, an index pulse once per turn, and an SPI port. As supplied by its maker it gives 1000 pulses per turn on A; nothing has to be programmed.</td></tr>
    <tr><td>Signal outputs</td><td>A, B and I through a Schmitt-trigger buffer (<a href="/images/extensions/filament-encoder-board/74lvc3g17.pdf">74LVC3G17</a>), 100&nbsp;&Omega; series resistors and ESD protection arrays (<a href="/images/extensions/filament-encoder-board/tpd4e1u06.pdf">TPD4E1U06</a>); 3.3&nbsp;V logic</td></tr>
    <tr><td>Magnet and wheel</td><td>Not part of the board. Design target: a diametrically magnetised N35 or stronger magnet, 8&nbsp;mm across and 3&nbsp;mm thick, in a 12&nbsp;mm wheel; 2.0&nbsp;&plusmn;&nbsp;0.5&nbsp;mm between magnet and chip; magnet axis within 0.5&nbsp;mm of the chip centre</td></tr>
    <tr><td>Supply</td><td>3.3&nbsp;V from the controller, 18&nbsp;mA at most (calculated). The 5&nbsp;V pin is not used on the board</td></tr>
    <tr><td>Lights</td><td>Green PWR; blue A, B and I, lit while that signal is high. Each can be switched off with a link on the back</td></tr>
    <tr><td>Connectors</td><td>Two 10-contact Gadgeteer sockets (Samtec SHF-105, 1.27&nbsp;mm pitch): the input socket and CHAIN</td></tr>
    <tr><td>Chaining</td><td>CHAIN passes 3.3&nbsp;V, 5&nbsp;V and ground. Solder links can hand the controller pins of B and I to the next board instead</td></tr>
    <tr><td>Size</td><td>40 &times; 40&nbsp;mm, four M3 holes on a 30 &times; 20&nbsp;mm rectangle (10&nbsp;mm grid)</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> header G_E and the <a href="/filament-detector">filament detector</a> of Smoothieware V2; <a href="/smoothieboard-v1">Smoothieboard V1</a> with three wires and the V1 filament detector</td></tr>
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
      <img src="/images/extensions/filament-encoder-board/v16/filament-encoder-board-diagram.png" alt="Top view of the filament encoder board with 11 numbered markers that are explained in the list below.">
      <a class="xb-mk" href="#tour-1" style="left:37.0%;top:54.8%" aria-label="1: encoder chip">1<span class="xb-pop"><b>Encoder chip</b> — The AS5047P reads the angle of the magnet above it and turns it into A, B and index pulses. The magnet axis goes over the centre of this chip. <i>Keep the area within 8&nbsp;mm of it free for the wheel.</i></span></a>
      <a class="xb-mk" href="#tour-2" style="left:72.0%;top:53.3%" aria-label="2: sensor capacitors">2<span class="xb-pop"><b>Sensor capacitors</b> — Smooth the chip&rsquo;s 3.3&nbsp;V supply right beside it.</span></a>
      <a class="xb-mk" href="#tour-3" style="left:40.0%;top:69.0%" aria-label="3: signal buffer">3<span class="xb-pop"><b>Signal buffer</b> — A 74LVC3G17 Schmitt trigger: it gives A, B and I clean edges and drives the cable, so the chip itself never sees the cable.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:29.0%;top:33.3%" aria-label="4: series resistors">4<span class="xb-pop"><b>Series resistors</b> — Seven 100&nbsp;&Omega; resistors, one in every signal line to the input socket, limit the current if a line is shorted.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:37.0%;top:41.9%" aria-label="5: spi resistors">5<span class="xb-pop"><b>SPI resistors</b> — Hold the chip select high and the SPI clock and data low when the controller does not drive them, so the chip stays quiet.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:31.0%;top:20.7%" aria-label="6: protection arrays">6<span class="xb-pop"><b>Protection arrays</b> — Three TPD4E1U06 arrays clamp electrostatic discharges on the signal pins of both sockets.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-7" style="left:11.0%;top:10.0%" aria-label="7: input socket">7<span class="xb-pop"><b>Input socket</b> — The left socket. The ribbon cable from the controller plugs in here; pin 1 is at the triangle. <i>The drawing shows its printed name, S IN; on the board that marking sits under the socket body and is hidden once the socket is fitted.</i></span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-8" style="left:89.0%;top:10.0%" aria-label="8: chain socket">8<span class="xb-pop"><b>CHAIN socket</b> — The right socket, printed CHAIN P3=B P4=I underneath. It passes power on to a second board, and can pass the controller pins of B and I too.</span></a>
      <a class="xb-mk xb-pr" href="#tour-9" style="left:87.0%;top:90.5%" aria-label="9: light driver">9<span class="xb-pop"><b>Light driver</b> — A second 74LVC3G17 drives the three blue lights, so the lights do not load the signals going to the controller.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:28.0%;top:89.0%" aria-label="10: lights">10<span class="xb-pop"><b>Lights</b> — From left to right: green PWR, then blue A, B and I, each lit while that signal is high. <i>See what the lights tell you.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-11" style="left:22.0%;top:26.2%" aria-label="11: mounting holes">11<span class="xb-pop"><b>Mounting holes</b> — Four M3 holes, 30&nbsp;mm apart across and 20&nbsp;mm apart down.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Encoder chip</b> — The <a href="/images/extensions/filament-encoder-board/as5047p.pdf">AS5047P</a> reads the angle of the magnet above it and turns it into A, B and index pulses. The magnet axis goes over the centre of this chip. <i>Keep the area within 8&nbsp;mm of it free for the wheel.</i></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Sensor capacitors</b> — Smooth the chip&rsquo;s 3.3&nbsp;V supply right beside it.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Signal buffer</b> — A <a href="/images/extensions/filament-encoder-board/74lvc3g17.pdf">74LVC3G17</a> Schmitt trigger: it gives A, B and I clean edges and drives the cable, so the chip itself never sees the cable.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Series resistors</b> — Seven 100&nbsp;&Omega; resistors, one in every signal line to the input socket, limit the current if a line is shorted.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>SPI resistors</b> — Hold the chip select high and the SPI clock and data low when the controller does not drive them, so the chip stays quiet.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Protection arrays</b> — Three <a href="/images/extensions/filament-encoder-board/tpd4e1u06.pdf">TPD4E1U06</a> arrays clamp electrostatic discharges on the signal pins of both sockets.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Input socket</b> — The left socket. The ribbon cable from the controller plugs in here; pin 1 is at the triangle. <i>The drawing shows its printed name, S IN; on the board that marking sits under the socket body and is hidden once the socket is fitted.</i></div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>CHAIN socket</b> — The right socket, printed CHAIN P3=B P4=I underneath. It passes power on to a second board, and can pass the controller pins of B and I too.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Light driver</b> — A second <a href="/images/extensions/filament-encoder-board/74lvc3g17.pdf">74LVC3G17</a> drives the three blue lights, so the lights do not load the signals going to the controller.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Lights</b> — From left to right: green PWR, then blue A, B and I, each lit while that signal is high. <i>See <a href="#leds">what the lights tell you</a>.</i></div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Mounting holes</b> — Four M3 holes, 30&nbsp;mm apart across and 20&nbsp;mm apart down.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

The back carries the eight solder links (see [Options](#options)) and six round test pads, printed **3V3**, **A**, **B**, **I** and twice **GND**. A, B and I are the buffered signals, before the series resistors. The back also reads **3V3 LOGIC ONLY**.

## Pinout {#pinout}

### Input socket: controller connector

Plug the input socket into header **G_E** of the Smoothieboard V2 Prime with a straight ten-way ribbon cable. G_E is the header whose pins match this board one for one: interrupt-capable `PE8` on pin 3 for the A pulses, and the SPI1 bus on pins 7, 8 and 9 in the same order as the chip. The last column is the name you use in the configuration file.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>What it does</th><th>Prime pin (header G_E)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Supplies the whole board; passed on to CHAIN pin 1</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Not used on this board; passed on to CHAIN pin 2</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">A</span></td><td>Encoder pulses A, 1000 per turn. The filament detector counts these</td><td><code>PE8</code></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">B</span></td><td>Encoder pulses B, a quarter step behind or ahead of A (link JP5, closed). Or the controller pin passed on to CHAIN pin 3</td><td><code>PJ7</code></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">I</span></td><td>Index: one short pulse per turn (link JP7, closed). Or the controller pin passed on to CHAIN pin 4</td><td><code>PJ8</code></td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">CS</span></td><td>SPI chip select into the encoder chip, held high by 10&nbsp;k&Omega;</td><td><code>PD15</code></td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">MOSI</span></td><td>SPI data into the chip, held low by 10&nbsp;k&Omega;</td><td><code>PB5</code> (SPI1 MOSI)</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">MISO</span></td><td>SPI data out of the chip</td><td><code>PA6</code> (SPI1 MISO)</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">SCK</span></td><td>SPI clock into the chip, held low by 10&nbsp;k&Omega;</td><td><code>PA5</code> (SPI1 SCK)</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground; passed on to CHAIN pin 10</td><td>GND</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Input socket pin positions">
  <svg viewBox="0 0 1000 320" role="img" aria-labelledby="xb-fe-conn"><title id="xb-fe-conn">The input socket seen from above with the board edge at the top: even pins 2, 4, 6, 8 and 10 in the top row from left to right, odd pins 1, 3, 5, 7 and 9 in the bottom row; pin 1 at the bottom left.</title><path d="M240 38H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="26" text-anchor="middle" font-size="14" fill="#ffcc33">board edge</text><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><path d="M340 108V76" stroke="#606060" stroke-width="1.5"/><text x="340" y="70" text-anchor="middle" font-size="16" fill="#ff9f43">5 V</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><path d="M420 108V76" stroke="#606060" stroke-width="1.5"/><text x="420" y="70" text-anchor="middle" font-size="16" fill="#5fb3ff">B</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><path d="M500 108V76" stroke="#606060" stroke-width="1.5"/><text x="500" y="70" text-anchor="middle" font-size="16" fill="#5fb3ff">CS</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><path d="M580 108V76" stroke="#606060" stroke-width="1.5"/><text x="580" y="70" text-anchor="middle" font-size="16" fill="#5fb3ff">MISO</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><path d="M660 108V76" stroke="#606060" stroke-width="1.5"/><text x="660" y="70" text-anchor="middle" font-size="16" fill="#b3b3b3">GND</text><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="16" fill="#ff5d5d">3.3 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">A</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">I</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">MOSI</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">SCK</text><path d="M330 232L340 222L350 232Z" fill="#e4e4e4"/><text x="500" y="300" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 1 is at the triangle, bottom left</text></svg>
  </div>
  <figcaption>The input socket seen from above, in the same orientation as the board tour, with the board edge at the top. CHAIN has the same layout. The drawing is enlarged; the real pins are 1.27&nbsp;mm apart.</figcaption>
</figure>
{:/nomarkdown}

The board never puts more than 3.3&nbsp;V on a signal pin. `PE8` and `PA5` on G_E do not accept 5&nbsp;V, so a board plugged into CHAIN must not put 5&nbsp;V on them either. Pin 2 carries the controller&rsquo;s 5&nbsp;V as a supply only: no signal on this board accepts it.

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  Do not plug this board into header <b>G_A</b>. On G_A, pins 7, 8 and 9 are the SPI bus of the motor drivers, and pins 7 and 8 are the other way round: this board&rsquo;s data input would meet the drivers&rsquo; data output, and its data output the controller&rsquo;s. Use G_E.
</sl-alert>
{:/nomarkdown}

### CHAIN socket

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>On CHAIN</th><th>Comes from</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Input socket pin 1, not fused</td><td>Passed on</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Input socket pin 2, not fused</td><td>Passed on</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">P3</span></td><td>Input socket pin 4 (<code>PJ7</code>) through link JP6</td><td>Nothing: JP6 open, the pin belongs to B</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">P4</span></td><td>Input socket pin 5 (<code>PJ8</code>) through link JP8</td><td>Nothing: JP8 open, the pin belongs to I</td></tr>
    <tr><td>5 to 9</td><td>Not connected</td><td>—</td><td>Never connected: the SPI pins and A stay on this board</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Input socket pin 10</td><td>Passed on</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Each passed signal moves **down one pin**: controller pin 4 leaves on CHAIN pin 3, controller pin 5 on CHAIN pin 4. [Chaining a second board](#chaining) explains how to use them.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime running Smoothieware V2, with header G_E free. Or a Smoothieboard V1, see <a href="#config-v1">example 2</a>.</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>1.27&nbsp;mm pitch, 2&times;5 cable connectors at both ends, wired pin 1 to pin 1.</span></div><div class="xb-card"><b>Magnet</b><span>Diametrically magnetised (the poles are on the two halves of the round face), 8&nbsp;mm across and 3&nbsp;mm thick, N35 or stronger.</span></div><div class="xb-card"><b>Wheel and idler</b><span>A 12&nbsp;mm wheel that the filament turns without slipping, a bearing that presses the filament on it, and the magnet in the end of the wheel&rsquo;s axle.</span></div><div class="xb-card"><b>Bracket</b><span>Holds the board facing the magnet, 2&nbsp;mm away, with four M3 screws and spacers.</span></div><div class="xb-card"><b>Soldering iron</b><span>Only to change a link on the back, for chaining or to switch a light off.</span></div></div>
{:/nomarkdown}

### The wheel and the magnet

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Filament, wheel and magnet assembly">
  <svg viewBox="0 0 1000 460" role="img" aria-labelledby="xb-fe-mech-t"><title id="xb-fe-mech-t">Two views of the sensing assembly. Left, seen along the wheel axle: the filament runs left to right between a 12 millimetre wheel below and an idler bearing above that presses it onto the wheel; the magnet sits in the middle of the wheel. Right, seen from the side: the wheel on its axle, the magnet in the end of the axle, a 2 millimetre gap, then the encoder chip on the board, facing the magnet, with the magnet axis through the centre of the chip.</title>
    <text x="230" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#eaeaea">Seen along the axle</text>
    <text x="740" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#eaeaea">Seen from the side</text>
    <circle cx="230" cy="118" r="40" fill="#3a3d42" stroke="#b3b3b3" stroke-width="2"/><circle cx="230" cy="118" r="10" fill="#202226" stroke="#b3b3b3" stroke-width="1.5"/>
    <path d="M230 50V72" stroke="#b3b3b3" stroke-width="2"/><path d="M222 64L230 76L238 64" fill="none" stroke="#b3b3b3" stroke-width="2"/>
    <text x="290" y="96" font-size="14" fill="#b3b3b3">idler bearing, pressed down</text>
    <path d="M30 167H430" stroke="#0d0f12" stroke-width="21"/><path d="M30 167H430" stroke="#e8e8e8" stroke-width="17.5"/>
    <path d="M60 195H130" stroke="#ffcc33" stroke-width="2.5"/><path d="M122 189L134 195L122 201" fill="none" stroke="#ffcc33" stroke-width="2.5"/><text x="40" y="150" font-size="14" fill="#d0d0d0">filament, 1.75 mm</text>
    <circle cx="230" cy="236" r="60" fill="#5a5f66" stroke="#d0d0d0" stroke-width="2" stroke-dasharray="3 3"/>
    <path d="M190 236A40 40 0 0 1 270 236Z" fill="#d4553c"/><path d="M190 236A40 40 0 0 0 270 236Z" fill="#4b93c4"/>
    <text x="230" y="231" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">N</text><text x="230" y="258" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">S</text>
    <text x="305" y="240" font-size="14" fill="#b3b3b3">wheel, 12 mm,</text><text x="305" y="258" font-size="14" fill="#b3b3b3">knurled edge</text>
    <text x="230" y="330" text-anchor="middle" font-size="14" fill="#d0d0d0">magnet 8 &times; 3 mm, magnetised</text><text x="230" y="348" text-anchor="middle" font-size="14" fill="#d0d0d0">across its diameter</text>
    <path d="M520 236H700" stroke="#8a8f96" stroke-width="10"/>
    <rect x="580" y="176" width="50" height="120" rx="4" fill="#5a5f66" stroke="#d0d0d0" stroke-width="2"/>
    <circle cx="605" cy="167" r="9" fill="#e8e8e8" stroke="#0d0f12" stroke-width="2"/><text x="605" y="148" text-anchor="middle" font-size="14" fill="#d0d0d0">filament</text>
    <rect x="700" y="196" width="30" height="40" fill="#d4553c"/><rect x="700" y="236" width="30" height="40" fill="#4b93c4"/>
    <text x="715" y="222" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">N</text><text x="715" y="262" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">S</text>
    <rect x="750" y="211" width="10" height="50" fill="#2a2c30" stroke="#b3b3b3" stroke-width="1.5"/>
    <rect x="760" y="80" width="16" height="320" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/>
    <path d="M500 236H790" stroke="#ffcc33" stroke-width="1.2" stroke-dasharray="10 5 2 5"/>
    <path d="M730 300V330M750 300V330" stroke="#b3b3b3" stroke-width="1.2"/><path d="M700 322H730M750 322H780" stroke="#ffcc33" stroke-width="1.5"/><path d="M722 317L730 322L722 327M758 317L750 322L758 327" fill="none" stroke="#ffcc33" stroke-width="1.5"/>
    <text x="740" y="352" text-anchor="middle" font-size="14" fill="#ffcc33">2.0 &plusmn; 0.5 mm</text>
    <text x="800" y="170" font-size="14" fill="#d0d0d0">encoder chip, on the</text><text x="800" y="188" font-size="14" fill="#d0d0d0">component side, facing</text><text x="800" y="206" font-size="14" fill="#d0d0d0">the magnet</text>
    <text x="800" y="100" font-size="14" fill="#d0d0d0">the board, seen</text><text x="800" y="118" font-size="14" fill="#d0d0d0">edge-on</text>
    <text x="800" y="262" font-size="13" fill="#ffcc33">magnet axis, within</text><text x="800" y="279" font-size="13" fill="#ffcc33">0.5 mm of the chip centre</text>
    <text x="540" y="226" font-size="14" fill="#b3b3b3">axle</text>
    <text x="500" y="420" text-anchor="middle" font-size="14" fill="#b3b3b3">Nothing taller than 1.2 mm may stand on the board within 8 mm of the chip centre:</text>
    <text x="500" y="440" text-anchor="middle" font-size="14" fill="#b3b3b3">the wheel and the magnet can come close to the component side there.</text>
  </svg>
  </div>
  <figcaption>The sensing assembly, drawn to show the arrangement, not to scale. The sizes and the gap are the design target the board was laid out for; your wheel, idler and bracket are your own design.</figcaption>
</figure>
{:/nomarkdown}

The magnet turns once per wheel turn, so a 12&nbsp;mm wheel (37.7&nbsp;mm around) gives 1000 A pulses per 37.7&nbsp;mm of filament: 26.5 per millimetre, calculated. Measure the real figure after building, because the filament&rsquo;s contact point, its diameter and the knurling change it (see [Measure the pulses per millimetre](#calibrate)).

## Get started {#get-started}

Start with the board on the bench and a magnet in your fingers: check that the lights and the pulse count respond before you build the wheel and bracket.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1200 600" role="img" aria-labelledby="xb-fe-start-t"><title id="xb-fe-start-t">Get started: a ribbon cable joins header G_E of the Smoothieboard V2 Prime to the input socket, the left socket at the top of the filament encoder board. A magnet is held over the encoder chip in the middle of the board.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="100" width="440" height="440"/><image href="/images/extensions/filament-encoder-board/v16/filament-encoder-board-diagram.png" x="640" y="150" width="380" height="380"/><path d="M220.2 307.4 H560 V100 H762.6 V187.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M220.2 307.4 H560 V100 H762.6 V187.5" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="220.2" cy="307.4" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="762.6" cy="187.5" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="829.5" cy="357.6" r="36" fill="none" stroke="#d4553c" stroke-width="3" stroke-dasharray="7 5"/><path d="M866 357.6H1034" stroke="#d4553c" stroke-width="2" stroke-dasharray="6 4"/><path d="M1040 336A22 22 0 0 1 1084 336Z" fill="#d4553c" transform="translate(0 22)"/><path d="M1040 358A22 22 0 0 0 1084 358Z" fill="#4b93c4"/><text x="1062" y="400" text-anchor="middle" font-size="18" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">magnet,</text><text x="1062" y="421" text-anchor="middle" font-size="18" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">turned by hand</text><text x="1062" y="442" text-anchor="middle" font-size="18" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">over the chip</text><text x="230" y="572" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="548" y="84" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_E to the input socket</text><text x="830" y="572" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Filament encoder board</text></svg>
  </div>
  <figcaption>One ribbon cable from header G_E to the input socket (the left one). Nothing goes into CHAIN.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Plug in the ribbon cable</h3>
    <p>With the controller off, plug the ribbon cable into header <b>G_E</b> of the Prime and into the left socket of this board, pin 1 to pin 1 (the triangle on the socket). Leave CHAIN empty. All solder links are as delivered: nothing to change.</p>
  </li>
  <li class="xb-step">
    <h3>Add the configuration</h3>
    <p>Paste <a href="#config-v2">example 1</a> into the configuration file, then send <code>M405</code> once the controller is up, so the detector cannot pause anything while you test.</p>
  </li>
  <li class="xb-step">
    <h3>Power on</h3>
    <p>Switch the controller on and look at the start-up messages: there must be no <code>illegal interrupt pin</code> error.</p>
    <p class="xb-expect">The green PWR light is on.</p>
  </li>
  <li class="xb-step">
    <h3>Turn a magnet over the chip</h3>
    <p>Hold the magnet flat, 2 to 3&nbsp;mm above the middle of the encoder chip, and turn it slowly about its own axis. Then send <code>M407</code>.</p>
    <p class="xb-expect">The blue A and B lights blink one after the other as the magnet turns, and <code>M407</code> reports a number of encoder pulses that grows by about 1000 per turn. The I light is lit only within a very small angle once per turn, so you may not see it.</p>
  </li>
  <li class="xb-step">
    <h3>Build the wheel and calibrate</h3>
    <p>Mount the board facing the magnet in your wheel (<a href="#what-you-need">The wheel and the magnet</a>), <a href="#calibrate">measure the pulses per millimetre</a>, put the measured value in the configuration and send <code>M406</code> to turn the detector on.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Only the filament detector module reads pulses this way, so this page has three examples instead of five, one per controller and one with a second board on CHAIN.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Pause the print on a jam or break, Smoothieboard V2</td><td><a href="/filament-detector">Filament detector</a> (V2)</td><td><a href="#config-v2">1. Jam or break detector on V2</a></td></tr>
    <tr><td>The same on a Smoothieboard V1</td><td><a href="/filament-detector">Filament detector</a> (V1)</td><td><a href="#config-v1">2. Jam or break detector on V1</a></td></tr>
    <tr><td>Also pause when the spool runs empty, with a switch</td><td><a href="/filament-detector">Filament detector</a> (V2) and the <a href="/extensions/endstop-inputs-basic">endstop inputs board</a> on CHAIN</td><td><a href="#config-runout">3. Jam detector plus run-out switch</a></td></tr>
    <tr><td>Direction, the index pulse, the angle over SPI</td><td>None</td><td>Not supported by the firmware: see the box at the top</td></tr>
    <tr><td>Use the board as a jog hand wheel</td><td><a href="/mpg">MPG</a> (V2)</td><td>Not recommended: see <a href="#good-to-know">Good to know</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

One pin can be claimed by one entry only. The three examples replace one another: use one of them.

### 1. Jam or break detector on V2 (Filament detector module) {#config-v2}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> Board on header G_E, as in <a href="#get-started">Get started</a>.</p>{:/nomarkdown}

```ini
[filament detector]
enable = true                # load the module
encoder_pin = PE8            # G_E pin 3: the A pulses, counted on each rising edge
pulses_per_mm = 26.53        # calculated for a 12 mm wheel: replace with your measured value
seconds_per_check = 2        # compare pulses with extruder movement every 2 s
leave_heaters_on = false     # when it pauses, switch the heaters off
```

Every `seconds_per_check` seconds the module looks at how far the extruder pushed. If that distance should have given at least one pulse and no pulse arrived, it prints `Filament Detector has detected a filament jam/break` and pauses the job with `M600`. Clear the jam, then send `M601` to continue. `encoder_pin` needs an interrupt pin: `PE8` uses interrupt line 8, so no other interrupt input on any `P_8` pin (such as `PJ8`) can be used at the same time.

### 2. Jam or break detector on V1 (Filament detector module) {#config-v1}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V1</span> Three wires: 3.3&nbsp;V, ground and A.</p>{:/nomarkdown}

A Smoothieboard V1 has no ribbon headers. Make a cable with a 2&times;5, 1.27&nbsp;mm ribbon connector on one end for the input socket, and on the other end separate conductors 1 (3.3&nbsp;V), 3 (A) and 10 (ground) and fit them with 2.54&nbsp;mm crimp housings. Leave every other conductor unconnected.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Smoothieboard V1 wiring">
  <svg viewBox="0 0 1200 640" role="img" aria-labelledby="xb-fe-v1-t"><title id="xb-fe-v1-t">Smoothieboard V1 wiring: a short ribbon cable leaves the input socket of the filament encoder board; its conductor 1 goes as a red wire to the 3V3 pin of the VBB, 3V3, GND header in the middle of the Smoothieboard, conductor 10 as a grey wire to the GND pin of that header, and conductor 3 as a blue wire to the pin marked P2.11 near the play button. The VBB pin stays free.</title><image href="/images/extensions/filament-encoder-board/v16/equipment/smoothieboard-v1.png" x="10" y="60" width="640" height="524.2"/><image href="/images/extensions/filament-encoder-board/v16/filament-encoder-board-diagram.png" x="800" y="220" width="380" height="380"/><path d="M922.6 257.5 V170 H700" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M922.6 257.5 V170 H700" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><path d="M700 163 H340 V219.3 H289.2" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M700 163 H340 V219.3 H289.2" fill="none" stroke="#d4553c" stroke-width="4" stroke-linejoin="round"/><path d="M700 170 H360 V231.2 H289.2" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M700 170 H360 V231.2 H289.2" fill="none" stroke="#aeb5bb" stroke-width="4" stroke-linejoin="round"/><path d="M700 177 H600 V500 H229.7 V448.5" fill="none" stroke="#0d0f12" stroke-width="7" stroke-linejoin="round"/><path d="M700 177 H600 V500 H229.7 V448.5" fill="none" stroke="#4b93c4" stroke-width="4" stroke-linejoin="round"/><circle cx="289.2" cy="219.3" r="4" fill="#d4553c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="289.2" cy="231.2" r="4" fill="#aeb5bb" stroke="#0d0f12" stroke-width="1.5"/><circle cx="229.7" cy="448.5" r="4" fill="#4b93c4" stroke="#0d0f12" stroke-width="1.5"/><circle cx="922.6" cy="257.5" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><text x="330" y="26" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V1</text><text x="330" y="50" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">3.3 V and GND from the VBB / 3V3 / GND header: never VBB</text><text x="230" y="612" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">A to the pin marked P2.11</text><text x="1190" y="150" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon conductors 1, 3, 10</text><text x="990" y="630" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Filament encoder board</text></svg>
  </div>
  <figcaption>Red: conductor 1 to 3V3. Grey: conductor 10 to GND. Blue: conductor 3 (A) to P2.11. The pin above 3V3 is VBB, the motor supply: a wire on it destroys the board. Smoothieboard V1 artwork by Bouni, CC BY-SA 3.0.</figcaption>
</figure>
{:/nomarkdown}

```ini
filament_detector.enable                 true     # load the module
filament_detector.encoder_pin            2.11     # the A pulses; must be a pin on port 0 or 2
filament_detector.pulses_per_mm          26.53    # calculated for a 12 mm wheel: replace with your measured value
filament_detector.seconds_per_check      2        # compare pulses with extruder movement every 2 s
filament_detector.leave_heaters_on       false    # when it pauses, switch the heaters off
```

The V1 module counts the rising edges of A and, on a jam, sends `M600` (or `M600.1` with the heaters left on); send `M601` to resume. It is part of the standard V1 firmware but not of the CNC build. `2.11` is free on a standard V1 configuration; `2.12` next to it is the play/pause button. The commands below work the same way on V1.

### 3. Jam detector plus run-out switch (Filament detector module) {#config-runout}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> This board on G_E, the <a href="/extensions/endstop-inputs-basic">endstop inputs board</a> on its CHAIN socket, a lever switch on input INP0.</p>{:/nomarkdown}

The encoder notices a jam; a lever switch held closed by the filament notices the end of the spool before the last piece reaches the extruder. One module handles both. On the back of this board, cut link **JP5** and bridge **JP6** (see [Options](#options)): controller pin `PJ7` then reaches CHAIN pin 3, which is input INP0 of the endstop inputs board.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Encoder and run-out switch">
  <svg viewBox="0 0 1200 760" role="img" aria-labelledby="xb-fe-run-t"><title id="xb-fe-run-t">Jam detector plus run-out switch: a ribbon cable joins header G_E of the Prime to the input socket of the filament encoder board; a second ribbon cable joins its CHAIN socket to the INPUT socket of the endstop inputs board. A lever switch on INP0 of the endstop inputs board is held closed by the filament; its C tab is wired to the minus pin and its NO tab to the S pin.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="160" width="440" height="440"/><image href="/images/extensions/filament-encoder-board/v16/filament-encoder-board-diagram.png" x="500" y="40" width="300" height="300"/><image href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-diagram.png" x="680" y="470" width="474" height="234"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/lever-microswitch-generic.png" x="980" y="220" width="168" height="162"/><path d="M940 219 H1160" stroke="#0d0f12" stroke-width="13"/><path d="M940 219 H1160" stroke="#e8e8e8" stroke-width="10.5"/><path d="M220.2 367.4 H470 V22 H596.8 V69.6" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M220.2 367.4 H470 V22 H596.8 V69.6" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><path d="M702.5 69.6 V22 H1180 V740 H866 V675.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M702.5 69.6 V22 H1180 V740 H866 V675.2" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><path d="M1016 361.6 V420 H755 V497" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1016 361.6 V420 H755 V497" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M1064 361.6 V440 H770.2 V497" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1064 361.6 V440 H770.2 V497" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="220.2" cy="367.4" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="596.8" cy="69.6" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="702.5" cy="69.6" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="866" cy="675.2" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1016" cy="361.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="755" cy="497" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1064" cy="361.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="770.2" cy="497" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="230" y="630" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="458" y="120" font-size="20" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_E to the input socket</text><text x="1168" y="60" font-size="20" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: CHAIN to INPUT</text><text x="650" y="368" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Filament encoder board</text><text x="650" y="392" font-size="18" text-anchor="middle" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">on the back: JP5 cut, JP6 bridged</text><text x="850" y="732" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Endstop inputs board</text><text x="1064" y="175" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">INP0: run-out switch</text><text x="1064" y="197" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">C to −, NO to S</text><text x="934" y="224" font-size="17" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">filament</text></svg>
  </div>
  <figcaption>The CHAIN socket feeds the second board&rsquo;s INPUT socket with one more ribbon cable. With JP5 cut and JP6 bridged, INP0 of the endstop inputs board is controller pin <code>PJ7</code>. The switch is a typical lever microswitch, not a specific model.</figcaption>
</figure>
{:/nomarkdown}

```ini
[filament detector]
enable = true                # load the module
encoder_pin = PE8            # G_E pin 3: the A pulses of this board
detector_pin = PJ7^          # INP0 of the endstop inputs board, through CHAIN pin 3; high when the filament runs out
pulses_per_mm = 26.53        # replace with your measured value
seconds_per_check = 2
leave_heaters_on = false
```

The switch is held closed by the filament, so INP0 reads low while filament is present and high when it runs out; the module checks it 100 times a second and pauses with `M600`. B no longer reaches the controller, which the filament detector does not use anyway; the blue B light still works. The endstop inputs board takes its power from CHAIN; its own lights add to the current drawn from G_E.

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M404</code></td><td>Prints the settings. <code>M404 S3 P25.8 H1</code> changes, until the next restart, the check interval (S, seconds), the pulses per millimetre (P) and whether the heaters stay on (H1) or go off (H0) when it pauses</td></tr>
    <tr><td><code>M405</code></td><td>Turns the detector off and clears the pulse count. Pulses keep being counted</td></tr>
    <tr><td><code>M406</code></td><td>Turns the detector on and clears the pulse count</td></tr>
    <tr><td><code>M407</code></td><td>Reports the extruder movement and the encoder pulses since the last check, whether the detector has fired, whether the job is paused, whether the detector is on, and the heater setting</td></tr>
    <tr><td><code>M601</code></td><td>Resumes the job after the pause</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Measure the pulses per millimetre {#calibrate}

With the wheel built, the machine idle and the heaters off:

1. Send `M405`. The detector is off, the count is zero, and pulses keep being counted.
2. Mark the filament, push 100&nbsp;mm of it through the wheel by hand in one direction, and stop.
3. Send `M407` and divide the encoder pulses by 100. Repeat twice, with `M405` before each try, and take the average.
4. Put that number in `pulses_per_mm`, restart, and send `M406`.

Pulling the filament back also adds pulses, because only A is counted and A does not tell the direction. Move it one way during each measurement.

### Good to know {#good-to-know}

- The detector starts switched on when the controller starts. A restart or a halt clears its count.
- The alarm needs **zero** pulses. A wheel that slips, but still turns a little, does not raise it. Lower `pulses_per_mm` does not make it more sensitive; a shorter `seconds_per_check` reacts sooner but needs enough extrusion in each interval to expect at least one pulse.
- Retractions, and the first forward move after a retraction, are ignored.
- With no magnet near the chip, the A, B and I outputs are not defined: they can stay high, stay low or flicker, and stray pulses can hide a jam. Check the magnet gap first when the counts look odd.
- The [MPG](/mpg) hand-wheel module can read A and B on `PE8` and `PJ7`. It is not recommended: in the current Smoothieware V2 source its task ends if the knob turns while a move is running, and a task that ends stops the firmware. Turning this board into a jog wheel is a use to ask for at the address in the box at the top.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 250" role="img" aria-labelledby="xb-fe-how-t"><title id="xb-fe-how-t">Signal path: the magnet turns over the encoder chip; its A, B and I outputs go through the Schmitt buffer, the series resistors and the protection arrays to the input socket. B and I pass a pair of solder links that can send the controller pin to CHAIN instead. A second buffer drives the blue lights from the buffered signals. SPI goes straight from the socket to the chip.</title>
    <g font-size="14" text-anchor="middle" fill="#eaeaea">
      <rect x="10" y="60" width="130" height="66" rx="2" fill="#1f2226" stroke="#e0a877" stroke-width="1.5"/><text x="75" y="88" font-weight="700">Magnet</text><text x="75" y="108" fill="#b3b3b3">on the wheel</text>
      <rect x="180" y="60" width="130" height="66" rx="2" fill="#292929" stroke="#e4e4e4" stroke-width="1.5"/><text x="245" y="88" font-weight="700">AS5047P</text><text x="245" y="108" fill="#b3b3b3">A, B, I</text>
      <rect x="350" y="60" width="130" height="66" rx="2" fill="#292929" stroke="#e4e4e4" stroke-width="1.5"/><text x="415" y="88" font-weight="700">Buffer</text><text x="415" y="108" fill="#b3b3b3">Schmitt trigger</text>
      <rect x="520" y="60" width="150" height="66" rx="2" fill="#292929" stroke="#e4e4e4" stroke-width="1.5"/><text x="595" y="88" font-weight="700">100 &#937; + links</text><text x="595" y="108" fill="#b3b3b3">JP5, JP7 closed</text>
      <rect x="710" y="60" width="120" height="66" rx="2" fill="#292929" stroke="#e4e4e4" stroke-width="1.5"/><text x="770" y="88" font-weight="700">Protection</text><text x="770" y="108" fill="#b3b3b3">arrays</text>
      <rect x="870" y="40" width="120" height="106" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="930" y="88" font-weight="700">Input</text><text x="930" y="108" font-weight="700">socket</text>
      <rect x="350" y="170" width="130" height="60" rx="2" fill="#292929" stroke="#e4e4e4" stroke-width="1.5"/><text x="415" y="196" font-weight="700">Light driver</text><text x="415" y="216" fill="#b3b3b3">second buffer</text>
      <rect x="560" y="170" width="150" height="60" rx="2" fill="#292929" stroke="#5fb3ff" stroke-width="1.5"/><text x="635" y="196" font-weight="700">Lights A, B, I</text><text x="635" y="216" fill="#b3b3b3">links JP2 to JP4</text>
    </g>
    <g stroke-width="3" fill="none"><path d="M140 93H180" stroke="#e0a877" stroke-dasharray="6 4"/><path d="M310 93H350M480 93H520M670 93H710M830 93H870" stroke="#5fb3ff"/><path d="M415 126V170M480 200H560" stroke="#5fb3ff"/><path d="M870 50H245V60" stroke="#b3b3b3"/></g>
    <text x="560" y="44" font-size="13" text-anchor="middle" fill="#b3b3b3">SPI, straight to the chip, with 10 k&#937; pull resistors</text>
  </svg>
  </div>
  <figcaption>From the magnet to the input socket. The blue lights take their signal after the buffer, so they show the encoder whatever the links are set to.</figcaption>
</figure>
{:/nomarkdown}

The magnet in the wheel has its north and south poles side by side, so as the wheel turns, the direction of the field over the chip turns with it. The <a href="/images/extensions/filament-encoder-board/as5047p.pdf">AS5047P</a> measures that direction 14 bits deep and produces two square waves, A and B, each 1000 periods per turn and a quarter period apart, and a short index pulse once per turn. Which of A and B leads tells the direction; the firmware only counts the rising edges of A.

The <a href="/images/extensions/filament-encoder-board/74lvc3g17.pdf">74LVC3G17</a> buffer sharpens the edges and drives the cable; its output reaches the controller pin in about 15&nbsp;ns (simulated, into 50&nbsp;pF). At 300&nbsp;mm/s of filament, A runs at about 8&nbsp;kHz (calculated), far below what the buffer and the controller input handle. The series resistors and the <a href="/images/extensions/filament-encoder-board/tpd4e1u06.pdf">TPD4E1U06</a> arrays protect both ends of the cable against static discharge and short circuits.

The SPI pins go straight from the socket to the chip. They let a program read the exact angle, the magnet strength and the error flags, and change the pulse count per turn. No Smoothieware module uses them; the resistors keep the chip deselected when nothing drives them.

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-green"></span>PWR</th><th><span class="xb-led xb-led-blue"></span>A</th><th><span class="xb-led xb-led-blue"></span>B</th><th><span class="xb-led xb-led-blue"></span>I</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Bottom edge, first from the left</td><td>Bottom edge, second</td><td>Bottom edge, third</td><td>Bottom edge, fourth</td></tr>
    <tr><td>Lit means</td><td>3.3&nbsp;V is present</td><td>A is high</td><td>B is high</td><td>The index pulse: the magnet is at its zero angle</td></tr>
    <tr><td>Blinking means</td><td>—</td><td colspan="2">The magnet is turning: A and B blink one after the other. Above a few turns per second they look half lit</td><td>Usually too short to see</td></tr>
    <tr><td>Dark means</td><td>No 3.3&nbsp;V, or link JP1 cut</td><td colspan="3">That signal is low, or its link (JP2 for A, JP3 for B, JP4 for I) is cut</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

When the wheel stops, A and B can stay lit or dark, depending on where it stopped. The lights show the encoder&rsquo;s signals even when B or I is handed to CHAIN. The green light draws 1.3&nbsp;mA and each blue one 0.6&nbsp;mA while lit (simulated). The blue lights are deliberately dim.

## Options {#options}

All eight solder links are on the back, printed with their names. Seen from the back, with the sockets at the top, the four signal links read **JP8 JP7 JP6 JP5** from left to right, and the four light links sit along the bottom edge, **JP4** on the left to **JP1** on the right. The back is also printed **LOCAL JP5 JP7**, **CHAIN JP6 JP8**, **CUT LOCAL FIRST** and **LED OFF: CUT JP1-JP4**.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Solder links on the back">
  <svg viewBox="0 0 1200 520" role="img" aria-labelledby="xb-fe-links-t"><title id="xb-fe-links-t">The back of the board with the links marked, and the two settings of the B and I links drawn enlarged. As delivered, JP5 and JP7 are closed and JP6 and JP8 open. To pass B's controller pin to CHAIN pin 3, JP5 is cut and JP6 bridged with solder; to pass I's pin to CHAIN pin 4, JP7 is cut and JP8 bridged.</title>
    <image href="/images/extensions/filament-encoder-board/v16/filament-encoder-board-back.png" x="20" y="40" width="460" height="460"/>
    <rect x="148" y="122" width="136" height="44" rx="2" fill="none" stroke="#ffcc33" stroke-width="2.5"/>
    <rect x="165" y="416" width="196" height="48" rx="2" fill="none" stroke="#ffcc33" stroke-width="2.5"/>
    <text x="250" y="28" text-anchor="middle" font-size="18" font-weight="700" fill="#eaeaea">Back of the board</text>
    <text x="300" y="116" font-size="15" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">signal links</text>
    <text x="368" y="436" font-size="15" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">light links</text>
    <g font-size="15" fill="#eaeaea" text-anchor="middle">
      <text x="680" y="40" font-weight="700">As delivered</text><text x="980" y="40" font-weight="700">Pin handed to CHAIN</text>
      <text x="530" y="120" text-anchor="start" fill="#b3b3b3">B</text><text x="530" y="300" text-anchor="start" fill="#b3b3b3">I</text>
    </g>
    <g fill="#c9a14a">
      <rect x="600" y="80" width="34" height="22" rx="4"/><rect x="600" y="106" width="34" height="22" rx="4"/><rect x="612" y="100" width="10" height="8"/>
      <rect x="700" y="80" width="34" height="22" rx="4"/><rect x="700" y="106" width="34" height="22" rx="4"/>
      <rect x="900" y="80" width="34" height="22" rx="4"/><rect x="900" y="106" width="34" height="22" rx="4"/>
      <rect x="1000" y="80" width="34" height="22" rx="4"/><rect x="1000" y="106" width="34" height="22" rx="4"/>
      <rect x="600" y="260" width="34" height="22" rx="4"/><rect x="600" y="286" width="34" height="22" rx="4"/><rect x="612" y="280" width="10" height="8"/>
      <rect x="700" y="260" width="34" height="22" rx="4"/><rect x="700" y="286" width="34" height="22" rx="4"/>
      <rect x="900" y="260" width="34" height="22" rx="4"/><rect x="900" y="286" width="34" height="22" rx="4"/>
      <rect x="1000" y="260" width="34" height="22" rx="4"/><rect x="1000" y="286" width="34" height="22" rx="4"/>
    </g>
    <path d="M900 104H934" stroke="#ff5d5d" stroke-width="3"/><ellipse cx="1017" cy="104" rx="22" ry="18" fill="#d9d9d9"/>
    <path d="M900 284H934" stroke="#ff5d5d" stroke-width="3"/><ellipse cx="1017" cy="284" rx="22" ry="18" fill="#d9d9d9"/>
    <g font-size="14" text-anchor="middle" fill="#eaeaea">
      <text x="617" y="150">JP5 closed</text><text x="717" y="150">JP6 open</text><text x="917" y="150" fill="#ff5d5d">JP5 cut</text><text x="1017" y="150">JP6 soldered</text>
      <text x="617" y="330">JP7 closed</text><text x="717" y="330">JP8 open</text><text x="917" y="330" fill="#ff5d5d">JP7 cut</text><text x="1017" y="330">JP8 soldered</text>
      <text x="667" y="180" fill="#b3b3b3">controller pin 4 (PJ7) carries B</text><text x="967" y="180" fill="#b3b3b3">PJ7 leaves on CHAIN pin 3</text>
      <text x="667" y="360" fill="#b3b3b3">controller pin 5 (PJ8) carries I</text><text x="967" y="360" fill="#b3b3b3">PJ8 leaves on CHAIN pin 4</text>
    </g>
    <text x="820" y="440" text-anchor="middle" font-size="15" fill="#ffcc33">Cut the closed link first, check with a meter, then solder the open one.</text>
    <text x="820" y="462" text-anchor="middle" font-size="15" fill="#ffcc33">Never close both links of one pair.</text>
  </svg>
  </div>
  <figcaption>Left: a render of the back, with the sockets at the top; the links in the upper box are JP8, JP7, JP6, JP5 from left to right. Right: the B pair and the I pair enlarged, as delivered and handed to CHAIN.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Printed</th><th>As delivered</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td>JP5</td><td>JP5, under LOCAL</td><td>Closed</td><td>Connects B to controller pin 4 (<code>PJ7</code>)</td></tr>
    <tr><td>JP6</td><td>JP6, under CHAIN</td><td>Open</td><td>Connects controller pin 4 to CHAIN pin 3</td></tr>
    <tr><td>JP7</td><td>JP7, under LOCAL</td><td>Closed</td><td>Connects I to controller pin 5 (<code>PJ8</code>)</td></tr>
    <tr><td>JP8</td><td>JP8, under CHAIN</td><td>Open</td><td>Connects controller pin 5 to CHAIN pin 4</td></tr>
    <tr><td>JP1</td><td>JP1, right of the bottom row</td><td>Closed</td><td>Green PWR light; cut to switch it off</td></tr>
    <tr><td>JP2, JP3, JP4</td><td>Bottom row, right to left after JP1</td><td>Closed</td><td>Blue lights A, B and I; cut one to switch that light off</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

If both links of a pair were closed, the encoder&rsquo;s B or I output and the board on CHAIN would drive the same controller pin. To go back, remove the solder from the CHAIN link, check that it is open, and bridge the LOCAL link again. The lights work the same whatever the signal links are set to.

### Test pads

Six round pads on the back, for a meter or an oscilloscope probe: **3V3**, **A**, **B**, **I** and two **GND**. Seen from the back, 3V3, B and I are on the left edge, the two GND pads and A on the right.

## Chaining a second board {#chaining}

One G_E header, two boards. As delivered, CHAIN gives the next board only power and ground: every signal pin of the controller is used by this board. To give the next board one or two pins, give up B or I here, because the filament detector does not use them.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="How the controller pins reach CHAIN">
  <svg viewBox="0 0 1000 400" role="img" aria-labelledby="xb-fe-map-t"><title id="xb-fe-map-t">Pin mapping between the input socket and CHAIN. Pins 1, 2 and 10 pass straight through. Pin 3, A, ends on this board. Pin 4 goes to B through JP5, or to CHAIN pin 3 through JP6. Pin 5 goes to I through JP7, or to CHAIN pin 4 through JP8. Pins 6 to 9, SPI, end on this board; CHAIN pins 5 to 9 are not connected.</title>
    <rect x="200" y="20" width="600" height="360" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/>
    <text x="500" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Filament encoder board</text>
    <text x="100" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#ffcc33">Input socket</text><text x="900" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#ffcc33">CHAIN</text>
    <g font-size="14" fill="#eaeaea">
      <text x="20" y="84">1, 2, 10 power</text><text x="980" y="84" text-anchor="end">1, 2, 10</text>
      <text x="20" y="134">3 A <tspan fill="#b3b3b3">PE8</tspan></text>
      <text x="20" y="194">4 <tspan fill="#b3b3b3">PJ7</tspan></text><text x="980" y="244" text-anchor="end">3</text>
      <text x="20" y="284">5 <tspan fill="#b3b3b3">PJ8</tspan></text><text x="980" y="314" text-anchor="end">4</text>
      <text x="20" y="354">6 to 9 SPI</text><text x="980" y="354" text-anchor="end">5 to 9: nothing</text>
    </g>
    <g stroke-width="3" fill="none">
      <path d="M130 80H940" stroke="#ff5d5d"/>
      <path d="M130 130H380" stroke="#5fb3ff"/>
      <path d="M130 190H460" stroke="#5fb3ff"/><path d="M494 190H600" stroke="#5fb3ff"/>
      <path d="M440 190V240H460" stroke="#5fb3ff"/><path d="M494 240H940" stroke="#5fb3ff" stroke-dasharray="6 5"/>
      <path d="M130 280H460" stroke="#5fb3ff"/><path d="M494 280H600" stroke="#5fb3ff"/>
      <path d="M440 280V310H460" stroke="#5fb3ff"/><path d="M494 310H940" stroke="#5fb3ff" stroke-dasharray="6 5"/>
      <path d="M130 350H380" stroke="#b3b3b3"/>
    </g>
    <g fill="#e0b84a" stroke="#6b5310"><rect x="460" y="182" width="16" height="16" rx="2"/><rect x="478" y="182" width="16" height="16" rx="2"/><rect x="460" y="232" width="16" height="16" rx="2"/><rect x="478" y="232" width="16" height="16" rx="2"/><rect x="460" y="272" width="16" height="16" rx="2"/><rect x="478" y="272" width="16" height="16" rx="2"/><rect x="460" y="302" width="16" height="16" rx="2"/><rect x="478" y="302" width="16" height="16" rx="2"/></g>
    <rect x="472" y="187" width="10" height="6" fill="#e0b84a"/><rect x="472" y="277" width="10" height="6" fill="#e0b84a"/>
    <g font-size="13" fill="#b3b3b3">
      <text x="388" y="134">encoder A</text><text x="608" y="194">encoder B</text><text x="608" y="284">encoder I</text><text x="388" y="354">encoder chip</text>
      <text x="468" y="176">JP5 closed</text><text x="500" y="236">JP6 open</text><text x="468" y="268">JP7 closed</text><text x="500" y="326">JP8 open</text>
      <text x="560" y="72" fill="#4be07f">passed straight on</text><text x="720" y="228" fill="#b3b3b3">pin 4 leaves on pin 3</text><text x="720" y="298" fill="#b3b3b3">pin 5 leaves on pin 4</text>
    </g>
  </svg>
  </div>
  <figcaption>As delivered: the dashed lines carry nothing until you cut JP5 or JP7 and bridge JP6 or JP8. Each passed pin moves down one position.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Controller pin (G_E)</th><th>Arrives on input pin</th><th>Leaves on CHAIN pin</th><th>How</th><th>What the next board can use it for</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V, 5&nbsp;V, ground</td><td>1, 2, 10</td><td>1, 2, 10</td><td>Straight through, not fused</td><td>Power; both boards draw from the controller</td></tr>
    <tr><td><code>PE8</code></td><td>3</td><td>—</td><td>Used by A on this board</td><td>—</td></tr>
    <tr><td><code>PJ7</code></td><td>4</td><td>3</td><td>Cut JP5, bridge JP6</td><td>A digital input or output, interrupt line 7 (free when nothing else uses a <code>P_7</code> pin as an interrupt)</td></tr>
    <tr><td><code>PJ8</code></td><td>5</td><td>4</td><td>Cut JP7, bridge JP8</td><td>A digital input or output read by polling: its interrupt line 8 is taken by <code>PE8</code> when the filament detector runs</td></tr>
    <tr><td><code>PD15</code>, <code>PB5</code>, <code>PA6</code>, <code>PA5</code> (SPI)</td><td>6 to 9</td><td>—</td><td>Used by the encoder chip</td><td>—</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Two rules. Two boards never drive the same pin: cut the LOCAL link of a pair before you bridge its CHAIN link. A pin used by this board is not free for the next one: CHAIN pins 5 to 9 carry nothing, so a board that needs SPI, a serial port or PWM there does not work behind this one.

A board whose input pin 3 is an input fits best: the [endstop inputs board](/extensions/endstop-inputs-basic) reads a switch on INP0 through CHAIN pin 3, as in [example 3](#config-runout), and a second switch on INP1 through CHAIN pin 4 once JP7 is cut and JP8 bridged (for example `PJ8^` as a [door switch or endstop](/endstops), which the firmware polls).

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>Green PWR light dark</td><td>No 3.3&nbsp;V: cable reversed, in the wrong header, or in CHAIN instead of the input socket</td><td>Controller off; check the cable goes from G_E to the left socket, pin 1 to pin 1</td></tr>
    <tr><td><code>illegal interrupt pin</code> at start-up</td><td>Another module already uses interrupt line 8, or <code>encoder_pin</code> has a typing error</td><td>Look for any other pin ending in 8 used as an interrupt (an MPG, a button) and move it</td></tr>
    <tr><td>Blue lights never change and <code>M407</code> shows no pulses while the magnet turns</td><td>Magnet too far, not magnetised across its diameter, or off the axis</td><td>Bring it to 2&nbsp;mm over the chip centre; try another magnet</td></tr>
    <tr><td>Blue lights change but <code>M407</code> shows no pulses</td><td>Wrong pin in the configuration, or the configuration was not reloaded</td><td>Check <code>encoder_pin = PE8</code> and restart</td></tr>
    <tr><td>Pauses with a jam message while printing normally</td><td>Wheel slips, <code>seconds_per_check</code> too short for slow extrusion, or <code>pulses_per_mm</code> far too high</td><td>Increase the idler pressure; measure the pulses per millimetre; try 3 or 4 seconds</td></tr>
    <tr><td>A real jam is not noticed</td><td>Stray pulses arrive while the filament stands still (vibration, a weak magnet), or the detector is off</td><td>Send <code>M407</code> during a jam test; check the magnet; send <code>M406</code></td></tr>
    <tr><td>Count goes up when the filament goes back</td><td>Normal: only A is counted, without direction</td><td>Nothing to do</td></tr>
    <tr><td>Second board on CHAIN does not see its pin</td><td>The CHAIN link is still open, or the LOCAL link still closed</td><td>Check JP5/JP6 or JP7/JP8 with a meter, as in <a href="#options">Options</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) and include your configuration file, the output of `M407` and a photograph of the wheel and board.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/filament-encoder-board/v16/filament-encoder-board-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/filament-encoder-board/v16/filament-encoder-board-bom.csv">Parts list (CSV)</a></td><td>Every component with its value, footprint, maker and part number</td></tr>
    <tr><td><a href="/images/extensions/filament-encoder-board/v16/filament-encoder-board-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/filament-encoder-board/v16/filament-encoder-board-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-fe-mount-t">
  <title id="xb-fe-mount-t">Mounting drawing of the filament encoder board, component side: outline 40 by 40 millimetres with 4 mounting holes, the encoder chip centre at 20, 22 and the 8 millimetre wheel clearance circle around it. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="310.0" y="78.0" width="340.0" height="340.0" rx="8.5" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M310.0 56H650.0"/><path d="M310.0 50V62"/><path d="M650.0 50V62"/><path d="M676.0 78.0V418.0"/><path d="M670.0 78.0h12"/><path d="M670.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">40</text>
  <text x="688.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">40</text>
  <circle cx="310.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="298.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M252.0 104.0h30" fill="none"/><path d="M286.0 104.0l-8 -4v8z"/><path d="M252.0 104.0v30" fill="none"/><path d="M252.0 138.0l-4 -8h8z"/></g>
  <text x="290.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="248.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="352.5" cy="163.0" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M334.9 163.0h35.2M352.5 145.4v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="338.9" y="196.6" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 10.00</text>
  <circle cx="607.5" cy="163.0" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M589.9 163.0h35.2M607.5 145.4v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="621.1" y="196.6" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  35.00, 10.00</text>
  <circle cx="352.5" cy="333.0" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M334.9 333.0h35.2M352.5 315.4v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="338.9" y="309.4" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 30.00</text>
  <circle cx="607.5" cy="333.0" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M589.9 333.0h35.2M607.5 315.4v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="621.1" y="309.4" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  35.00, 30.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  <circle cx="480" cy="265" r="68" fill="none" stroke="#e0a877" stroke-width="2" stroke-dasharray="8 5"/>
  <path d="M468 265H492M480 253V277" stroke="#e0a877" stroke-width="2"/>
  <path d="M300 265H410" stroke="#e0a877" stroke-width="1.2"/><text x="294" y="261" text-anchor="end" font-size="13" fill="#e0a877">chip centre 20, 22</text><text x="294" y="279" text-anchor="end" font-size="13" fill="#e0a877">wheel clearance R8</text>
  
  </svg>
  </div>
  <figcaption>Board outline 40 × 40&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour. Holes 3.2&nbsp;mm for M3 screws.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Feature</th><th>X (mm)</th><th>Y (mm)</th><th>Size</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>Hole 1</td><td>5.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>Hole 2</td><td>35.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>Hole 3</td><td>5.00</td><td>30.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>Hole 4</td><td>35.00</td><td>30.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>Encoder chip centre</td><td>20.00</td><td>22.00</td><td>—</td><td>Magnet axis</td></tr>
    <tr><td>Wheel clearance</td><td>20.00</td><td>22.00</td><td>8&nbsp;mm radius</td><td>Only parts 1.2&nbsp;mm high or lower on the component side</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Positions are centres, in millimetres, measured from the top-left corner with the board seen from the component side. The two sockets stand 9&nbsp;mm above the board along the top edge, and each has two small locating pegs through the board; leave room above them for the ribbon plugs. The holes are on a 10&nbsp;mm grid, so the board fits a perforated mounting plate with that pitch.

## Appendix: electrical specifications {#electrical}

Every figure is from a data sheet, calculated from the design, simulated, or a design target, as the last column says. Nothing on this page has been measured on a built board.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage</td><td>Input pin 1</td><td>3.0&nbsp;V</td><td>3.3&nbsp;V</td><td>3.6&nbsp;V</td><td>Data sheet, operating range of the AS5047P</td></tr>
    <tr><td>Supply current</td><td>Input pin 1</td><td>—</td><td><b>Open</b></td><td>18&nbsp;mA</td><td>Calculated: encoder chip 15&nbsp;mA maximum (data sheet), PWR light 1.3&nbsp;mA and three blue lights 0.6&nbsp;mA each (simulated); buffers negligible</td></tr>
    <tr><td>5&nbsp;V</td><td>Input pin 2</td><td>—</td><td>—</td><td>—</td><td>Not used on the board; passed to CHAIN pin 2</td></tr>
    <tr><td>Signal levels</td><td>A, B, I at the input socket</td><td>0&nbsp;V</td><td>—</td><td>3.3&nbsp;V</td><td>Buffer outputs, supplied from the 3.3&nbsp;V pin</td></tr>
    <tr><td>Rise time, 10 to 90&nbsp;%</td><td>A, B, I into 50&nbsp;pF</td><td>—</td><td>14&nbsp;ns</td><td>50&nbsp;ns</td><td>Simulated through the 100&nbsp;&Omega; resistor; upper value is the design limit</td></tr>
    <tr><td>Delay, buffer to controller pin</td><td>A, B, I</td><td>—</td><td>4.5&nbsp;ns</td><td>20&nbsp;ns</td><td>Simulated at the 50&nbsp;% points; upper value is the design limit</td></tr>
    <tr><td>Pulses per turn</td><td>A, B</td><td>—</td><td>1000</td><td>—</td><td>Data sheet, setting as supplied</td></tr>
    <tr><td>Pulse density</td><td>A</td><td>—</td><td>26.53 per mm</td><td>—</td><td>Calculated for a 12&nbsp;mm wheel</td></tr>
    <tr><td>Pulse rate at 300&nbsp;mm/s</td><td>A</td><td>—</td><td>8.0&nbsp;kHz</td><td>—</td><td>Calculated for a 12&nbsp;mm wheel</td></tr>
    <tr><td>Wheel speed</td><td>Encoder chip</td><td>—</td><td>—</td><td>28&nbsp;000 turns per minute</td><td>Data sheet</td></tr>
    <tr><td>Magnetic field</td><td>At the chip</td><td>35&nbsp;mT</td><td>—</td><td>70&nbsp;mT</td><td>Data sheet, normal operation</td></tr>
    <tr><td>Magnet to chip</td><td>Air gap</td><td>1.5&nbsp;mm</td><td>2.0&nbsp;mm</td><td>2.5&nbsp;mm</td><td>Design target for an 8 &times; 3&nbsp;mm N35 magnet</td></tr>
    <tr><td>Magnet axis offset</td><td>From the chip centre</td><td>—</td><td>—</td><td>0.5&nbsp;mm</td><td>Design target</td></tr>
    <tr><td>Green light current</td><td>PWR, 1&nbsp;k&Omega;</td><td>—</td><td>1.3&nbsp;mA</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Blue light current</td><td>A, B, I while lit, 1&nbsp;k&Omega;</td><td>—</td><td>0.6&nbsp;mA</td><td>—</td><td>Simulated</td></tr>
    <tr><td>SPI clock</td><td>Input pins 6 to 9</td><td>—</td><td>Mode 1</td><td>1&nbsp;MHz</td><td>Design recommendation with a cable up to 0.3&nbsp;m</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These are the limits of the parts, from their data sheets: values never to be reached, not operating conditions.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V supply</td><td>Supply pin of the <a href="/images/extensions/filament-encoder-board/as5047p.pdf">AS5047P</a></td><td>&minus;0.3 to 5.0&nbsp;V</td></tr>
    <tr><td>Encoder chip outputs</td><td>A, B, I output current (before the buffer)</td><td>1&nbsp;mA</td></tr>
    <tr><td>SPI data out</td><td>MISO output current</td><td>4&nbsp;mA</td></tr>
    <tr><td>Buffers</td><td>Supply and input voltage of the <a href="/images/extensions/filament-encoder-board/74lvc3g17.pdf">74LVC3G17</a></td><td>&minus;0.5 to 6.5&nbsp;V</td></tr>
    <tr><td>Buffers</td><td>Output current per pin</td><td>&plusmn;50&nbsp;mA</td></tr>
    <tr><td>Protection arrays</td><td>Working voltage of the <a href="/images/extensions/filament-encoder-board/tpd4e1u06.pdf">TPD4E1U06</a></td><td>5.5&nbsp;V</td></tr>
    <tr><td>Protection arrays</td><td>Static discharge, IEC 61000-4-2, contact and air</td><td>&plusmn;15&nbsp;kV (rating of the part, not of the assembled board)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

The board&rsquo;s circuit was simulated with ngspice: the four lights and the path from the buffer through the 100&nbsp;&Omega; resistor and a 50&nbsp;pF cable and input load to the controller pin.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Simulated quantity</th><th>Result</th><th>Limit</th></tr></thead>
  <tbody>
    <tr><td>Green PWR light current through 1&nbsp;k&Omega;</td><td>1.27&nbsp;mA</td><td>0.5 to 2.0&nbsp;mA</td></tr>
    <tr><td>Blue light current, buffer output high</td><td>0.56&nbsp;mA</td><td>0.2 to 1.5&nbsp;mA</td></tr>
    <tr><td>Blue light current, buffer output low</td><td>0</td><td>below 1&nbsp;&micro;A</td></tr>
    <tr><td>A, B, I rise time, 10 to 90&nbsp;%, into 50&nbsp;pF through 100&nbsp;&Omega;</td><td>14&nbsp;ns</td><td>below 50&nbsp;ns</td></tr>
    <tr><td>Delay from buffer output to controller pin, 50&nbsp;% points</td><td>4.5&nbsp;ns</td><td>below 20&nbsp;ns</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated: the magnet, the wheel and its slip (they need the real assembly), the real forward voltage and brightness of the lights, and the clamping of the protection arrays (no maker model was used).

## Appendix: datasheets {#datasheets}

{::nomarkdown}
<div class="xb-cards">
<figure class="xb-fig"><a href="/images/extensions/filament-encoder-board/as5047p.pdf"><img src="/images/extensions/filament-encoder-board/as5047p-datasheet-cover.png" alt="First page of the AS5047P datasheet" loading="lazy" width="300"></a><figcaption><a href="/images/extensions/filament-encoder-board/as5047p.pdf">AS5047P 14-Bit On-Axis Magnetic Rotary Position Sensor with 12-Bit Decimal and Binary Incremental Pulse Count for 28krpm High Speed Capability</a> · ams OSRAM · 42 pages. The encoder chip.</figcaption></figure>
<figure class="xb-fig"><a href="/images/extensions/filament-encoder-board/74lvc3g17.pdf"><img src="/images/extensions/filament-encoder-board/74lvc3g17-datasheet-cover.png" alt="First page of the 74LVC3G17 datasheet" loading="lazy" width="300"></a><figcaption><a href="/images/extensions/filament-encoder-board/74lvc3g17.pdf">74LVC3G17 Triple non-inverting Schmitt trigger with 5 V tolerant input</a> · Nexperia · 17 pages. The signal buffer and the light driver.</figcaption></figure>
<figure class="xb-fig"><a href="/images/extensions/filament-encoder-board/tpd4e1u06.pdf"><img src="/images/extensions/filament-encoder-board/tpd4e1u06-datasheet-cover.png" alt="First page of the TPD4E1U06 datasheet" loading="lazy" width="300"></a><figcaption><a href="/images/extensions/filament-encoder-board/tpd4e1u06.pdf">TPD4E1U06 Quad-Channel, High-Speed ESD Protection Device</a> · Texas Instruments · 23 pages. The protection arrays.</figcaption></figure>
</div>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
