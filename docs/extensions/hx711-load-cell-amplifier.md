---
layout: default
title: "HX711 load cell amplifier"
description: "A 24-bit HX711 load cell amplifier for Smoothieboard V2: wiring a bar load cell, terminal labels, lights, chaining, mounting, pinout and limits. Smoothieware has no HX711 support."
permalink: /extensions/hx711-load-cell-amplifier
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Sensors</p>
    <span id="hx711-load-cell-amplifier"></span>
    <p class="xb-lead">Weigh things with a strain-gauge load cell: the filament left on a spool, a part on a platform, the force on a tool. This board holds an HX711 24-bit converter, feeds the load cell a steady 4.3&nbsp;V excitation, and sends each reading to the controller over two pins of a ten-way ribbon cable. The load cell goes into a five-way screw terminal with a label beside every screw; a second, two-way terminal takes a second bridge signal. Four lights show the supplies, a supply fault and data ready, and a second socket passes the unused controller pins on to another board.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Firmware support</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-diagram.png" alt="Top view of the HX711 load cell amplifier: the HOST Y and CHAIN Y ribbon sockets on the left edge, a line of four lights and a two-way CHANNEL B screw terminal along the top edge, a five-way LOAD CELL A screw terminal on the right edge with two rows of unfitted header pins beside it, the HX711 converter in the middle, two cable-tie holes at the bottom right and a mounting hole in each corner.">
    <figcaption>Top view of revision v18, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>24-bit</b><span>HX711 converter, 10 or 80 readings per second</span></div>
  <div class="xb-stat"><b>A + B</b><span>channels: A at gain 128 or 64, B at gain 32</span></div>
  <div class="xb-stat"><b>4.3 V</b><span>load cell excitation, from the ribbon&rsquo;s 5 V</span></div>
  <div class="xb-stat"><b>4</b><span>lights: 3V3, 5V, FAULT, DOUT</span></div>
  <div class="xb-stat"><b>5 mm</b><span>screw terminals, 2.54 mm pin rows behind them</span></div>
  <div class="xb-stat"><b>47 × 47</b><span>millimetres, two layers</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Not built or tested yet.</b> Revision v18 exists as checked design files only: no board has been made or measured, and the figures on this page come from the design files, data sheets, calculations and circuit simulation. Expect changes once the first boards are tested.
</sl-alert>

<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <b>Smoothieware cannot read this board.</b> Neither Smoothieware V2 nor Smoothieware V1 has an HX711 or load cell module, so there is no configuration that makes the firmware read a weight. The board powers and checks the load cell on its own, but turning its readings into a weight needs software that Smoothieware does not have: see <a href="#configuration">firmware support</a>. If you need it, or the instructions here are unclear, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>. Include the board name, firmware version and what you want to weigh.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>A measuring board, not a safety device.</b> Never use a load cell reading to protect people or the machine.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Converter</td><td>AVIA HX711, 24 bits. Channel A at gain 128 or 64 (chosen by the reading software), channel B at a fixed gain 32</td></tr>
    <tr><td>Load cells</td><td>Four-wire strain-gauge bridges with a shield wire or without: bar, S-type, button or platform cells. Total bridge resistance on E+ and E&minus; 350&nbsp;&Omega; or more</td></tr>
    <tr><td>Excitation</td><td>About 4.3&nbsp;V on E+, regulated by the HX711 with a BCP51 transistor (simulated 4.30&nbsp;V); 12.3&nbsp;mA into a 350&nbsp;&Omega; cell. E&minus; is ground</td></tr>
    <tr><td>Input range</td><td>About &plusmn;16.8&nbsp;mV on channel A at gain 128, &plusmn;33.6&nbsp;mV at gain 64, &plusmn;67&nbsp;mV on channel B (calculated from the data sheet: &plusmn;0.5 &times; 4.3&nbsp;V / gain)</td></tr>
    <tr><td>Reading rate</td><td>10 per second as delivered (link JP10 closed), 80 per second with JP10 cut</td></tr>
    <tr><td>To the controller</td><td>Data (DOUT) on pin 3 and clock (PD_SCK) on pin 4 of HOST Y, each through 470&nbsp;&Omega;; 3.3&nbsp;V logic</td></tr>
    <tr><td>Supply</td><td>5&nbsp;V and 3.3&nbsp;V from the ribbon cable. The 5&nbsp;V feeds the load cell through a TPS2553-1 switch that limits the current to 50 to 100&nbsp;mA and latches off on an overload</td></tr>
    <tr><td>Lights</td><td>Green 3V3, red 5V, red FAULT (supply switch latched off), blue DOUT (a reading is ready). Each light has a cut link on the back</td></tr>
    <tr><td>Load cell connectors</td><td>LOAD CELL A: five 5&nbsp;mm screw terminals (Phoenix Contact MKDS 1,5, 1715747) on the right edge: SH, A&minus;, A+, E&minus;, E+ from the top. CHANNEL B: two 5&nbsp;mm terminals (1715721) on the top edge, B&minus; and B+. Behind each, a 2.54&nbsp;mm pin row with the same connections, not fitted as delivered</td></tr>
    <tr><td>Controller connectors</td><td>HOST Y and CHAIN Y on the left edge, 2×5 at 1.27&nbsp;mm (Gadgeteer type Y, Samtec SHF-105). CHAIN Y gets controller pins 5 to 9 on its pins 3 to 7</td></tr>
    <tr><td>Protection</td><td>Diode array on A+, A&minus;, B+ and B&minus;; a protection diode on E+; 100&nbsp;&Omega; resistors before the converter; current-limited excitation. Fitted, not tested</td></tr>
    <tr><td>Solder links (back)</td><td>JP10 reading rate; JP5 to JP9 chain links; JP11 to JP14 light links; R12 shield bond (0&nbsp;&Omega;)</td></tr>
    <tr><td>Test points</td><td>Pads on the back for 5V, 3V3, DVDD, VSUP, AVDD (excitation), SCK, DOUT, FAULT and ground</td></tr>
    <tr><td>Size</td><td>47 × 47&nbsp;mm, two copper layers, four M3 holes on a 40 × 40&nbsp;mm square, two cable-tie holes below the load cell terminal</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> (ribbon cable). No Smoothieware module reads it</td></tr>
    <tr><td>Status</td><td>Revision v18: design files checked, circuit simulation 10 of 10 checks passed; not built or tested</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the ribbon sockets on the left. The solder links and test pads are on the back; they are described under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-diagram.png" alt="Top view of the HX711 load cell amplifier with fourteen numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb xb-pl" href="#tour-1" style="left:8.9%;top:30.9%">1<span class="xb-pop"><b>HOST Y socket</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. It brings 3.3 V and 5 V in, and carries the converter&rsquo;s data on pin 3 and clock on pin 4. <i>Pin 1 is the top contact of the column at the board edge.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-2" style="left:8.9%;top:60.3%">2<span class="xb-pop"><b>CHAIN Y socket</b> — for a second board. It passes power on, and controller pins 5 to 9 moved down two places, to its pins 3 to 7.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-3" style="left:90.3%;top:49.9%">3<span class="xb-pop"><b>LOAD CELL A terminal</b> — five 5 mm screw terminals for the load cell: from the top SH, A&minus;, A+, E&minus;, E+. The wires enter from the right edge. <i>Each label is printed to the left of its screw, at the same height.</i></span></a>
      <a class="xb-mk" href="#tour-4" style="left:58.5%;top:53.1%">4<span class="xb-pop"><b>Five-pin row for load cell A</b> — the same five connections as the screw terminal, on 2.54 mm pins, for a crimped connector instead of screws. Not fitted as delivered. <i>Pins from the top SH, A&minus;, A+, E&minus;, E+, labels on the right.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:63.2%;top:13.8%">5<span class="xb-pop"><b>CHANNEL B terminal</b> — two 5 mm screw terminals for a second, less sensitive bridge signal: B&minus; on the left, B+ on the right, wires entering from the top edge. <i>The LOAD CELL A text printed beside it names the five-way terminal below.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:60.6%;top:31.7%">6<span class="xb-pop"><b>Two-pin row for channel B</b> — B&minus; and B+ on 2.54 mm pins, the same as the CHANNEL B terminal. Not fitted as delivered.</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:36.6%;top:41.7%">7<span class="xb-pop"><b>HX711 converter</b> — a 24-bit converter with an amplifier: channel A at gain 128 or 64, channel B at gain 32, 10 or 80 readings per second.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:37.9%;top:14.0%">8<span class="xb-pop"><b>Lights</b> — green 3V3, red 5V, red FAULT and blue DOUT, in one line along the top edge.</span></a>
      <a class="xb-mk xb-pl" href="#tour-9" style="left:21.1%;top:79.5%">9<span class="xb-pop"><b>Supply switch</b> — a TPS2553-1 between the controller&rsquo;s 5 V and the load cell supply. It limits the current to 50 to 100 mA and latches off on an overload.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:28.5%;top:61.5%">10<span class="xb-pop"><b>Excitation regulator</b> — a BCP51 transistor driven by the HX711, with the resistors R1 and R2 that set the load cell excitation to about 4.3 V.</span></a>
      <a class="xb-mk xb-pb" href="#tour-11" style="left:51.1%;top:42.3%">11<span class="xb-pop"><b>Input protection and filter</b> — a TPD4E001 diode array on the four signal wires, then 100 &Omega; resistors and capacitors that filter each input.</span></a>
      <a class="xb-mk xb-pb" href="#tour-12" style="left:44.8%;top:19.1%">12<span class="xb-pop"><b>DOUT light driver</b> — a small buffer that lights the blue DOUT light while the data line is low, without loading it.</span></a>
      <a class="xb-mk" href="#tour-13" style="left:70.3%;top:85.6%">13<span class="xb-pop"><b>Cable-tie holes</b> — a pair of holes below the load cell terminal for a cable tie around the load cell cable.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-14" style="left:9.1%;top:9.1%">14<span class="xb-pop"><b>Mounting holes</b> — four 3.2 mm holes for M3 screws on a 40 × 40 mm square, not connected to anything.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>HOST Y socket</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. It brings 3.3 V and 5 V in, and carries the converter&rsquo;s data on pin 3 and clock on pin 4. <small>Pin 1 is the top contact of the column at the board edge.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>CHAIN Y socket</b> — for a second board. It passes power on, and controller pins 5 to 9 moved down two places, to its pins 3 to 7.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>LOAD CELL A terminal</b> — five 5 mm screw terminals for the load cell: from the top SH, A&minus;, A+, E&minus;, E+. The wires enter from the right edge. <small>Each label is printed to the left of its screw, at the same height.</small></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Five-pin row for load cell A</b> — the same five connections as the screw terminal, on 2.54 mm pins, for a crimped connector instead of screws. Not fitted as delivered. <small>Pins from the top SH, A&minus;, A+, E&minus;, E+, labels on the right.</small></div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>CHANNEL B terminal</b> — two 5 mm screw terminals for a second, less sensitive bridge signal: B&minus; on the left, B+ on the right, wires entering from the top edge. <small>The LOAD CELL A text printed beside it names the five-way terminal below.</small></div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Two-pin row for channel B</b> — B&minus; and B+ on 2.54 mm pins, the same as the CHANNEL B terminal. Not fitted as delivered.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>HX711 converter</b> — a 24-bit converter with an amplifier: channel A at gain 128 or 64, channel B at gain 32, 10 or 80 readings per second.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Lights</b> — green 3V3, red 5V, red FAULT and blue DOUT, in one line along the top edge.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Supply switch</b> — a TPS2553-1 between the controller&rsquo;s 5 V and the load cell supply. It limits the current to 50 to 100 mA and latches off on an overload.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Excitation regulator</b> — a BCP51 transistor driven by the HX711, with the resistors R1 and R2 that set the load cell excitation to about 4.3 V.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Input protection and filter</b> — a TPD4E001 diode array on the four signal wires, then 100 &Omega; resistors and capacitors that filter each input.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>DOUT light driver</b> — a small buffer that lights the blue DOUT light while the data line is low, without loading it.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Cable-tie holes</b> — a pair of holes below the load cell terminal for a cable tie around the load cell cable.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Mounting holes</b> — four 3.2 mm holes for M3 screws on a 40 × 40 mm square, not connected to anything.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### HOST Y: controller socket

Connect HOST Y to a free ten-way header of the Smoothieboard V2 Prime with a straight ten-way cable, pin 1 to pin 1. This page uses header **G_F**. The board uses pins 3 and 4; the last column gives their names on G_F, checked against the V2 pin list.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>What it does</th><th>Prime pin (header G_F)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>The converter&rsquo;s digital side (through 100&nbsp;&Omega;), the DOUT light buffer and the green light. Passed to CHAIN Y pin 1</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>The load cell supply, through the supply switch. Passed to CHAIN Y pin 2</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">DOUT</span></td><td>Data from the HX711, through 470&nbsp;&Omega;. Low when a reading is ready</td><td><code>PB1</code></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">SCK</span></td><td>Clock to the HX711 (PD_SCK), through 470&nbsp;&Omega;. Held low by 47&nbsp;k&Omega; on the board; high for more than 60&nbsp;&micro;s switches the converter off</td><td><code>PJ4</code></td></tr>
    <tr><td>5 to 9</td><td><span class="xb-pill xb-p-sig">pass</span></td><td>Not used here; passed to CHAIN Y pins 3 to 7 through links JP5 to JP9</td><td><code>PA4</code>, <code>PG0</code>, <code>PJ3</code>, <code>PG1</code>, <code>PJ2</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td><td>GND</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Pins 3 and 4 on the other Prime headers: G_A <code>PJ6</code> and <code>PJ9</code>, G_B <code>PD9</code> and <code>PB9</code>, G_C <code>PD14</code> and <code>PD12</code>, G_D <code>PE7</code> and <code>PD8</code>, G_E <code>PE8</code> and <code>PJ7</code>, G_G <code>PH2</code> and <code>PH4</code>, G_H <code>PC3</code> and <code>PA3</code>, G_I <code>PF10</code> and <code>PF6</code>. <code>PB1</code>, <code>PE7</code> and <code>PE8</code>, and <code>PA4</code> and <code>PG1</code> further along G_F, are **not 5&nbsp;V tolerant**. This board never puts more than 3.3&nbsp;V on pins 3 and 4, so it is safe on any of them.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="HOST Y pin positions">
  <svg viewBox="0 0 1000 470" role="img" aria-labelledby="xb-hx-conn-t"><title id="xb-hx-conn-t">Socket HOST Y seen from above, as it sits on the left edge of the board: two columns of five pins. Odd pins 1, 3, 5, 7 and 9 are in the column at the board edge, from the top; even pins 2 to 10 are in the inner column. Pin 3 carries DOUT and pin 4 SCK. CHAIN Y below it has the same layout.</title><rect x="400" y="30" width="150" height="410" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><path d="M372 20V440" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="372" y="462" text-anchor="middle" font-size="14" fill="#ffcc33">board edge (west)</text><rect x="420" y="55" width="40" height="40" rx="5" fill="#c9a14a"/><text x="440" y="81" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="350" y="81" text-anchor="end" font-size="15" fill="#ff5d5d">3.3 V</text><rect x="490" y="55" width="40" height="40" rx="5" fill="#c9a14a"/><text x="510" y="81" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><path d="M530 75H570" stroke="#606060" stroke-width="1.5"/><text x="580" y="81" font-size="15" fill="#ff9f43">5 V</text><rect x="420" y="133" width="40" height="40" rx="5" fill="#c9a14a"/><text x="440" y="159" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="350" y="159" text-anchor="end" font-size="15" fill="#5fb3ff">DOUT (data)</text><rect x="490" y="133" width="40" height="40" rx="5" fill="#c9a14a"/><text x="510" y="159" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><path d="M530 153H570" stroke="#606060" stroke-width="1.5"/><text x="580" y="159" font-size="15" fill="#5fb3ff">SCK (clock)</text><rect x="420" y="211" width="40" height="40" rx="5" fill="#c9a14a"/><text x="440" y="237" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="350" y="237" text-anchor="end" font-size="15" fill="#b3b3b3">to CHAIN pin 3</text><rect x="490" y="211" width="40" height="40" rx="5" fill="#c9a14a"/><text x="510" y="237" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><path d="M530 231H570" stroke="#606060" stroke-width="1.5"/><text x="580" y="237" font-size="15" fill="#b3b3b3">to CHAIN pin 4</text><rect x="420" y="289" width="40" height="40" rx="5" fill="#c9a14a"/><text x="440" y="315" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="350" y="315" text-anchor="end" font-size="15" fill="#b3b3b3">to CHAIN pin 5</text><rect x="490" y="289" width="40" height="40" rx="5" fill="#c9a14a"/><text x="510" y="315" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><path d="M530 309H570" stroke="#606060" stroke-width="1.5"/><text x="580" y="315" font-size="15" fill="#b3b3b3">to CHAIN pin 6</text><rect x="420" y="367" width="40" height="40" rx="5" fill="#c9a14a"/><text x="440" y="393" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="350" y="393" text-anchor="end" font-size="15" fill="#b3b3b3">to CHAIN pin 7</text><rect x="490" y="367" width="40" height="40" rx="5" fill="#c9a14a"/><text x="510" y="393" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><path d="M530 387H570" stroke="#606060" stroke-width="1.5"/><text x="580" y="393" font-size="15" fill="#939393">GND</text></svg>
  </div>
  <figcaption>HOST Y seen from above, enlarged, in the same orientation as the board tour. CHAIN Y has the same layout; its pins are listed under <a href="#chaining">chaining</a>.</figcaption>
</figure>
{:/nomarkdown}

### LOAD CELL A: the load cell terminal {#load-cell-terminal}

The five screws on the right edge, read from the top of the board. The wires go in from the right; the label of each screw is printed to its **left, at the same height**. The 2.54&nbsp;mm row further left (the five-pin row, not fitted) has the same order, with its own labels on its right.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Position (from the top)</th><th>Printed</th><th>Signal</th><th>What it does</th><th>Common wire colour</th><th>Pin number</th></tr></thead>
  <tbody>
    <tr><td>1st (top)</td><td>SH</td><td><span class="xb-pill xb-p-gnd">Shield</span></td><td>Cable shield, tied to ground by R12</td><td>Bare or yellow, often none</td><td>5</td></tr>
    <tr><td>2nd</td><td>A&minus;</td><td><span class="xb-pill xb-p-sig">Signal &minus;</span></td><td>Bridge output &minus;, to HX711 INA&minus;</td><td>White</td><td>4</td></tr>
    <tr><td>3rd (middle)</td><td>A+</td><td><span class="xb-pill xb-p-sig">Signal +</span></td><td>Bridge output +, to HX711 INA+</td><td>Green</td><td>3</td></tr>
    <tr><td>4th</td><td>E&minus;</td><td><span class="xb-pill xb-p-gnd">Excitation &minus;</span></td><td>Ground</td><td>Black</td><td>2</td></tr>
    <tr><td>5th (bottom)</td><td>E+</td><td><span class="xb-pill xb-p-5v">Excitation +</span></td><td>About 4.3&nbsp;V to the bridge</td><td>Red</td><td>1</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

**Wire colours vary between makers.** Red, black, green and white is common, but some cells swap green and white or use other colours entirely. Go by your cell&rsquo;s data sheet. Without one, measure with the cell unplugged: the two wires with the higher resistance between them are usually the excitation pair, and the other two the signal pair.

### CHANNEL B: the second input

The two screws on the top edge, with the wires going in from the top: **B&minus; on the left, B+ on the right**. Their labels are printed between the terminal and its unfitted two-pin row, so each label names the screw above it and the pin below it. CHANNEL B has no excitation screws of its own: see [using channel B](#channel-b).

### Which label belongs to which terminal {#terminal-labels}

The labels sit close together in the top right corner. In particular, the **SH** and **A&minus;** labels of LOAD CELL A are printed just to the right of the channel B pins, but they belong to the top two screws of the five-way terminal, at their right. The **LOAD CELL A** text is printed beside the CHANNEL B terminal, above the five-way terminal it names.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Load cell terminal labels">
  <svg viewBox="0 0 1000 800" role="img" aria-labelledby="xb-hx-labels-t"><title id="xb-hx-labels-t">Enlarged top right corner of the board. Blue marks the load cell A connections: the five-way terminal on the right edge, whose printed labels SH, A−, A+, E− and E+ sit in a column to its left at the height of each screw, and the five-pin row further left with its own labels. Orange marks channel B: the two-way terminal on the top edge and the two-pin row below it, with B− and B+ printed between them. The SH and A− labels of load cell A sit close to the channel B pins but belong to the five-way terminal at their right.</title><svg x="240" y="40" width="470.0" height="740" viewBox="24 -0.5 23.5 37"><image href="/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-diagram.png" x="-0.95" y="-0.95" width="49" height="49"/></svg><rect x="435.0" y="707.0" width="34.0" height="26" rx="5" fill="none" stroke="#5fb3ff" stroke-width="2.5"/><path d="M470.0 720.0 H551.0" stroke="#5fb3ff" stroke-width="2.5"/><circle cx="589.0" cy="720.0" r="38.0" fill="none" stroke="#5fb3ff" stroke-width="3"/><rect x="435.0" y="607.0" width="34.0" height="26" rx="5" fill="none" stroke="#5fb3ff" stroke-width="2.5"/><path d="M470.0 620.0 H551.0" stroke="#5fb3ff" stroke-width="2.5"/><circle cx="589.0" cy="620.0" r="38.0" fill="none" stroke="#5fb3ff" stroke-width="3"/><rect x="435.0" y="507.0" width="34.0" height="26" rx="5" fill="none" stroke="#5fb3ff" stroke-width="2.5"/><path d="M470.0 520.0 H551.0" stroke="#5fb3ff" stroke-width="2.5"/><circle cx="589.0" cy="520.0" r="38.0" fill="none" stroke="#5fb3ff" stroke-width="3"/><rect x="435.0" y="407.0" width="34.0" height="26" rx="5" fill="none" stroke="#5fb3ff" stroke-width="2.5"/><path d="M470.0 420.0 H551.0" stroke="#5fb3ff" stroke-width="2.5"/><circle cx="589.0" cy="420.0" r="38.0" fill="none" stroke="#5fb3ff" stroke-width="3"/><rect x="435.0" y="307.0" width="34.0" height="26" rx="5" fill="none" stroke="#5fb3ff" stroke-width="2.5"/><path d="M470.0 320.0 H551.0" stroke="#5fb3ff" stroke-width="2.5"/><circle cx="589.0" cy="320.0" r="38.0" fill="none" stroke="#5fb3ff" stroke-width="3"/><circle cx="314.0" cy="653.2" r="19.0" fill="none" stroke="#5fb3ff" stroke-width="2.5"/><circle cx="314.0" cy="602.4" r="19.0" fill="none" stroke="#5fb3ff" stroke-width="2.5"/><circle cx="314.0" cy="551.6" r="19.0" fill="none" stroke="#5fb3ff" stroke-width="2.5"/><circle cx="314.0" cy="500.8" r="19.0" fill="none" stroke="#5fb3ff" stroke-width="2.5"/><circle cx="314.0" cy="450.0" r="19.0" fill="none" stroke="#5fb3ff" stroke-width="2.5"/><rect x="358.0" y="436.0" width="34.0" height="231.2" rx="6" fill="none" stroke="#5fb3ff" stroke-width="2" stroke-dasharray="6 4"/><rect x="292.6" y="278.0" width="34.0" height="26" rx="5" fill="none" stroke="#ff9f43" stroke-width="2.5"/><path d="M309.6 278.0 L310.0 198.8" stroke="#ff9f43" stroke-width="2.5"/><path d="M309.6 304.0 L309.2 323.0" stroke="#ff9f43" stroke-width="2.5"/><circle cx="310.0" cy="160.8" r="38.0" fill="none" stroke="#ff9f43" stroke-width="3"/><circle cx="309.2" cy="342.0" r="19.0" fill="none" stroke="#ff9f43" stroke-width="2.5"/><rect x="368.0" y="278.0" width="34.0" height="26" rx="5" fill="none" stroke="#ff9f43" stroke-width="2.5"/><path d="M385.0 278.0 L410.0 198.8" stroke="#ff9f43" stroke-width="2.5"/><path d="M385.0 304.0 L360.0 323.0" stroke="#ff9f43" stroke-width="2.5"/><circle cx="410.0" cy="160.8" r="38.0" fill="none" stroke="#ff9f43" stroke-width="3"/><circle cx="360.0" cy="342.0" r="19.0" fill="none" stroke="#ff9f43" stroke-width="2.5"/><text x="728.0" y="726.0" font-size="17" text-anchor="start" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">E+  excitation +</text><text x="728.0" y="626.0" font-size="17" text-anchor="start" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">E−  excitation −</text><text x="728.0" y="526.0" font-size="17" text-anchor="start" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">A+  signal +</text><text x="728.0" y="426.0" font-size="17" text-anchor="start" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">A−  signal −</text><text x="728.0" y="326.0" font-size="17" text-anchor="start" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">SH  shield</text><text x="728.0" y="194.0" font-size="17" text-anchor="start" fill="#5fb3ff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">LOAD CELL A</text><text x="728.0" y="216.0" font-size="15" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">(printed here, names</text><text x="728.0" y="236.0" font-size="15" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">the five-way terminal below)</text><path d="M452.0 370.0 H504.0" stroke="#ffcc33" stroke-width="0"/><text x="222.0" y="150.8" font-size="17" text-anchor="end" fill="#ff9f43" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">CHANNEL B</text><text x="222.0" y="172.8" font-size="15" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">two-way terminal, top edge</text><text x="222.0" y="287.0" font-size="15" text-anchor="end" fill="#ff9f43" stroke="#0d0f12" stroke-width="4" paint-order="stroke">B−  B+ printed between</text><text x="222.0" y="307.0" font-size="15" text-anchor="end" fill="#ff9f43" stroke="#0d0f12" stroke-width="4" paint-order="stroke">the terminal and its row</text><text x="222.0" y="382.0" font-size="15" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">two-pin row (channel B)</text><text x="222.0" y="541.6" font-size="15" text-anchor="end" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">five-pin row (load cell A)</text><text x="222.0" y="561.6" font-size="15" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">SH A− A+ E− E+ from the top,</text><text x="222.0" y="581.6" font-size="15" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">labels on its right</text><rect x="429.0" y="302.0" width="46.0" height="136.0" rx="8" fill="none" stroke="#ffcc33" stroke-width="2.5" stroke-dasharray="7 4"/><path d="M475.0 370.0 H722.0" fill="none" stroke="#ffcc33" stroke-width="2"/><path d="M722.0 188.0 L646.0 218.0" stroke="#5fb3ff" stroke-width="1.5"/><text x="728.0" y="376.0" font-size="16" text-anchor="start" fill="#ffcc33" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">SH and A− belong</text><text x="728.0" y="396.0" font-size="16" text-anchor="start" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">to the screws at their right</text></svg>
  </div>
  <figcaption>The top right corner of the drawing, enlarged. Blue: load cell A, the five-way terminal and its five-pin row. Orange: channel B, the two-way terminal and its two-pin row. Each load cell A label sits at the height of its screw or pin; each channel B label sits between its screw above and its pin below.</figcaption>
</figure>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime with a free ten-way header. Reading the weight also needs software that Smoothieware does not have.</span></div><div class="xb-card"><b>Load cell</b><span>A four-wire strain-gauge load cell of 350&nbsp;&Omega; or more, with a capacity well above the heaviest load, for example a bar cell for a spool scale.</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>1.27&nbsp;mm pitch, 2×5 connectors at both ends, wired pin 1 to pin 1.</span></div><div class="xb-card"><b>Wire ferrules and a small screwdriver</b><span>Ferrules on the thin load cell wires make the screw terminals hold reliably.</span></div><div class="xb-card"><b>Mounting hardware</b><span>Screws for the load cell&rsquo;s threaded holes, spacers, and a bracket: see <a href="#mounting-cells">mounting a load cell</a>. Four M3 screws and spacers for the board.</span></div><div class="xb-card"><b>Multimeter</b><span>To check the excitation and the load cell signal on the bench.</span></div></div>
{:/nomarkdown}

## Get started {#get-started}

Start on the bench with the load cell loose on the table. The lights and a multimeter check the board and the wiring without any firmware.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1200 760" role="img" aria-labelledby="xb-hx-start-t"><title id="xb-hx-start-t">Get started: a ten-way ribbon cable joins Prime header G_F to socket HOST Y of the HX711 board. A bar load cell below the board has five wire ends: red to E+, black to E−, green to A+, white to A− and the bare shield to SH, the five screws of the LOAD CELL A terminal on the right edge. The two-way CHANNEL B terminal on the top edge stays empty.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="150" width="440" height="440"/><image href="/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-diagram.png" x="520" y="120" width="440" height="440"/><path d="M220.2 390.2 H495 V256.0 H559.1" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M220.2 390.2 H495 V256.0 H559.1" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><image href="/images/extensions/hx711-load-cell-amplifier/v18/equipment/bar-load-cell-generic.png" x="540" y="600" width="510" height="136"/><path d="M941.6 429.3 H1068.0 V647.6 H1044.9" fill="none" stroke="#0d0f12" stroke-width="7.5" stroke-linejoin="round"/><path d="M941.6 429.3 H1068.0 V647.6 H1044.9" fill="none" stroke="#e03131" stroke-width="4" stroke-linejoin="round"/><circle cx="941.6" cy="429.3" r="4.6" fill="#e03131" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1044.9" cy="647.6" r="4.6" fill="#e03131" stroke="#0d0f12" stroke-width="1.5"/><path d="M941.6 384.4 H1083.0 V657.8 H1044.9" fill="none" stroke="#8a9099" stroke-width="7.5" stroke-linejoin="round"/><path d="M941.6 384.4 H1083.0 V657.8 H1044.9" fill="none" stroke="#1d1f22" stroke-width="4" stroke-linejoin="round"/><circle cx="941.6" cy="384.4" r="4.6" fill="#1d1f22" stroke="#8a9099" stroke-width="1.5"/><circle cx="1044.9" cy="657.8" r="4.6" fill="#1d1f22" stroke="#8a9099" stroke-width="1.5"/><path d="M941.6 339.6 H1098.0 V668.0 H1044.9" fill="none" stroke="#0d0f12" stroke-width="7.5" stroke-linejoin="round"/><path d="M941.6 339.6 H1098.0 V668.0 H1044.9" fill="none" stroke="#2f9e44" stroke-width="4" stroke-linejoin="round"/><circle cx="941.6" cy="339.6" r="4.6" fill="#2f9e44" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1044.9" cy="668.0" r="4.6" fill="#2f9e44" stroke="#0d0f12" stroke-width="1.5"/><path d="M941.6 294.7 H1113.0 V678.2 H1044.9" fill="none" stroke="#0d0f12" stroke-width="7.5" stroke-linejoin="round"/><path d="M941.6 294.7 H1113.0 V678.2 H1044.9" fill="none" stroke="#f1f3f5" stroke-width="4" stroke-linejoin="round"/><circle cx="941.6" cy="294.7" r="4.6" fill="#f1f3f5" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1044.9" cy="678.2" r="4.6" fill="#f1f3f5" stroke="#0d0f12" stroke-width="1.5"/><path d="M941.6 249.8 H1128.0 V688.4 H1044.9" fill="none" stroke="#0d0f12" stroke-width="7.5" stroke-linejoin="round"/><path d="M941.6 249.8 H1128.0 V688.4 H1044.9" fill="none" stroke="#a6a6a6" stroke-width="4" stroke-linejoin="round" stroke-dasharray="6 3"/><circle cx="941.6" cy="249.8" r="4.6" fill="#a6a6a6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1044.9" cy="688.4" r="4.6" fill="#a6a6a6" stroke="#0d0f12" stroke-width="1.5"/><text x="230.0" y="618.0" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="470.0" y="135.0" font-size="20" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to HOST Y</text><text x="740.0" y="106.0" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">HX711 load cell amplifier</text><text x="720.0" y="750.0" font-size="19" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">bar load cell (wire colours vary)</text><text x="20.0" y="676.0" font-size="17" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">common colours: E+ red · E− black</text><text x="20.0" y="700.0" font-size="17" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">A+ green · A− white · SH bare</text></svg>
  </div>
  <figcaption>Minimal wiring for a Smoothieboard V2 Prime: the ribbon cable from header G_F to HOST Y, and one load cell on LOAD CELL A. Red, black, green and white is one common colour scheme; your cell&rsquo;s data sheet decides.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Leave the links as delivered</h3>
    <p>All links on the back are closed: 10 readings per second, all four lights on, shield bonded to ground. Nothing needs soldering.</p>
  </li>
  <li class="xb-step">
    <h3>Wire the load cell</h3>
    <p>With all power off, put ferrules on the five wires and screw them into LOAD CELL A, each into the screw with the matching label to its left: from the top SH (shield), A&minus;, A+, E&minus;, E+. With the common colours that is bare, white, green, black, red. A cell without a shield wire leaves SH empty.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the controller</h3>
    <p>Plug the ribbon cable into header <b>G_F</b> and into <b>HOST Y</b>, pin 1 to pin 1.</p>
  </li>
  <li class="xb-step">
    <h3>Power the controller</h3>
    <p class="xb-expect">Green 3V3 and red 5V are on, red FAULT is dark. Blue DOUT comes on within about half a second (the data sheet gives 400&nbsp;ms to settle at 10 readings per second) and stays on: the HX711 has a reading ready and nothing is reading it.</p>
  </li>
  <li class="xb-step">
    <h3>Check the load cell with a meter</h3>
    <p>Measure between the E+ and E&minus; screws, then between A+ and A&minus;, and press on the free end of the cell.</p>
    <p class="xb-expect">E+ to E&minus; reads about 4.3&nbsp;V. A+ to A&minus; reads a few millivolts at most and changes as you press. A cell rated 1&nbsp;mV/V gives about 4.3&nbsp;mV at its full load (calculated).</p>
  </li>
  <li class="xb-step">
    <h3>Read the weight</h3>
    <p>This needs software that clocks the HX711 and turns its readings into a weight. Smoothieware has none: see <a href="#configuration">firmware support</a>.</p>
  </li>
</ol>
{:/nomarkdown}

### Mounting a load cell {#mounting-cells}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Load cell mounting">
  <svg viewBox="0 -64 1200 616" role="img" aria-labelledby="xb-hx-cells-t"><title id="xb-hx-cells-t">Two ways to mount a bar load cell, side views. Left: a filament spool scale. The fixed end of the cell is bolted under a bracket on the printer frame with two screws and a spacer; the spool holder is bolted on top of the free end with its own spacer, so the spool weight bends the cell. Right: a platform scale. The cell sits between a base plate and a top platform, bolted to the base at one end and to the platform at the other, with spacers so the middle of the cell touches nothing.</title><rect x="40" y="60" width="40" height="420" fill="#4a5058" stroke="#0d0f12" stroke-width="2"/><text x="60.0" y="50.0" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">frame</text><rect x="80" y="160" width="150" height="26" fill="#7d8792" stroke="#0d0f12" stroke-width="2"/><rect x="120" y="186" width="80" height="12" fill="#5c6670"/><rect x="110" y="198" width="300" height="48" rx="3" fill="#c9ced4" stroke="#5f666e" stroke-width="2"/><circle cx="242.0" cy="222.0" r="15" fill="#2b2f35"/><circle cx="278.0" cy="222.0" r="15" fill="#2b2f35"/><rect x="242.0" y="216.0" width="36" height="12" fill="#2b2f35"/><path d="M326.0 206 V234" stroke="#3b4148" stroke-width="3"/><path d="M326.0 240 l-6 -10 h12z" fill="#3b4148"/><path d="M140 160 V230" stroke="#ffcc33" stroke-width="4"/><path d="M162 160 V230" stroke="#ffcc33" stroke-width="4"/><rect x="330" y="186" width="70" height="12" fill="#5c6670"/><rect x="300" y="160" width="130" height="26" fill="#7d8792" stroke="#0d0f12" stroke-width="2"/><path d="M352 160 V246" stroke="#ffcc33" stroke-width="4"/><path d="M374 160 V246" stroke="#ffcc33" stroke-width="4"/><rect x="340" y="60" width="18" height="100" fill="#7d8792" stroke="#0d0f12" stroke-width="2"/><circle cx="349" cy="60" r="95" fill="none" stroke="#3d7ea6" stroke-width="16" opacity="0.85"/><circle cx="349" cy="60" r="32" fill="#2b2f35" stroke="#7d8792" stroke-width="4"/><path d="M470 120 V200" stroke="#ffcc33" stroke-width="4"/><path d="M470 210 l-9 -14 h18z" fill="#ffcc33"/><text x="480.0" y="130.0" font-size="16" text-anchor="start" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">weight</text><text x="160.0" y="275.0" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">fixed end</text><text x="375.0" y="275.0" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">loaded end</text><text x="260.0" y="340.0" font-size="20" text-anchor="middle" fill="#ffffff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Spool scale</text><text x="260.0" y="366.0" font-size="15" text-anchor="middle" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">cell under a bracket, spool holder on the free end</text><text x="260.0" y="388.0" font-size="15" text-anchor="middle" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">cable leaves the fixed end</text><rect x="640" y="380" width="480" height="24" fill="#4a5058" stroke="#0d0f12" stroke-width="2"/><text x="880.0" y="430.0" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">base plate</text><rect x="700" y="368" width="80" height="12" fill="#5c6670"/><rect x="730" y="320" width="300" height="48" rx="3" fill="#c9ced4" stroke="#5f666e" stroke-width="2"/><circle cx="862.0" cy="344.0" r="15" fill="#2b2f35"/><circle cx="898.0" cy="344.0" r="15" fill="#2b2f35"/><rect x="862.0" y="338.0" width="36" height="12" fill="#2b2f35"/><path d="M946.0 328 V356" stroke="#3b4148" stroke-width="3"/><path d="M946.0 362 l-6 -10 h12z" fill="#3b4148"/><path d="M720 320 V404" stroke="#ffcc33" stroke-width="4"/><path d="M742 320 V404" stroke="#ffcc33" stroke-width="4"/><rect x="960" y="308" width="80" height="12" fill="#5c6670"/><rect x="640" y="284" width="480" height="24" fill="#7d8792" stroke="#0d0f12" stroke-width="2"/><path d="M988 284 V368" stroke="#ffcc33" stroke-width="4"/><path d="M1010 284 V368" stroke="#ffcc33" stroke-width="4"/><text x="880.0" y="274.0" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">platform</text><path d="M880 170 V258" stroke="#ffcc33" stroke-width="4"/><path d="M880 268 l-9 -14 h18z" fill="#ffcc33"/><text x="892.0" y="200.0" font-size="16" text-anchor="start" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">load anywhere on the platform</text><text x="880.0" y="466.0" font-size="20" text-anchor="middle" fill="#ffffff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Platform scale</text><text x="880.0" y="492.0" font-size="15" text-anchor="middle" fill="#b3b3b3" stroke="#0d0f12" stroke-width="4" paint-order="stroke">base at one end, platform at the other; spacers keep the middle free</text><text x="600.0" y="512.0" font-size="14" text-anchor="middle" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">yellow: screws into the cell’s own threaded holes</text></svg>
  </div>
  <figcaption>Side views of two common ways to mount a bar load cell. Illustration, not to scale.</figcaption>
</figure>
{:/nomarkdown}

A bar load cell measures by bending a little in its middle, where the strain gauges sit under the white potting. Mount it so that only its two end blocks touch anything:

- **Fixed end and loaded end.** Bolt one end to the frame and the load to the other end, through the cell&rsquo;s own threaded holes. Use spacers or a stepped bracket so that the middle of the cell, and the part of the bracket over it, never touches.
- **Load direction.** Many cells have an arrow on the end: it points in the direction of the load, down for a spool hanging on the free end.
- **Capacity.** Pick a cell rated well above the heaviest total load, including the spool holder or platform. A shock or a screw tightened against the free end can overload a small cell: hold the end you are tightening.
- **Cable.** The cable normally leaves the fixed end. Fix it to the frame, and to the board with a cable tie through the two holes below LOAD CELL A. Keep it away from motor and heater wires. Many makers advise against shortening a four-wire cable; coil the extra length instead.

**Spool scale.** One bar cell under the spool holder, as in the left half of the drawing, weighs the spool. The difference from the weight of the empty spool and holder is the filament left. With two spools, use two boards: see [chaining](#chaining).

**Platform scale.** A bar cell between a base plate and a platform, as in the right half, weighs whatever sits on the platform. A single-point cell of this kind is designed to read the same wherever the load sits on a platform of its rated size.

### Using channel B {#channel-b}

Channel B reads a second bridge signal on B+ and B&minus;, at a fixed gain of 32: about a quarter of the resolution of channel A at gain 128. The HX711 reads one channel at a time, chosen by the reading software.

Channel B has no excitation of its own. A second load cell on channel B takes its E+ and E&minus; from the LOAD CELL A screws, together with the first cell: both E+ wires share the E+ screw and both E&minus; wires the E&minus; screw. Both cells then share the excitation: their bridges in parallel must still be **350&nbsp;&Omega; or more**. Two 350&nbsp;&Omega; cells (175&nbsp;&Omega; together) are too low; two 1&nbsp;k&Omega; cells (500&nbsp;&Omega;) are fine. For two equal cells, two chained boards each on channel A give better resolution.

## Firmware support {#configuration}

**Smoothieware has no HX711 support.** Neither the Smoothieware V2 nor the Smoothieware V1 source code contains a module, driver or configuration setting for the HX711 or for load cells, and none of the sample configurations mentions one. So there is no configuration to copy: no setting in the configuration file makes Smoothieware read this board, and this page does not invent one.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Works?</th></tr></thead>
  <tbody>
    <tr><td>Power the board and the load cell from the controller</td><td>Yes: the ribbon cable supplies everything</td></tr>
    <tr><td>Check the wiring and the load cell</td><td>Yes: with the lights and a multimeter, as in <a href="#get-started">get started</a></td></tr>
    <tr><td>Read a weight in Smoothieware, show it, or report it over the serial port</td><td>No: no Smoothieware module reads the HX711</td></tr>
    <tr><td>Detect an empty spool, probe with a load cell, or stop on a force</td><td>No: Smoothieware has no load cell input</td></tr>
    <tr><td>Read it with your own software</td><td>Possible: any processor that can drive pin 4 and read pin 3 can read the HX711 (see below)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

What the configuration can do is keep the board&rsquo;s pins free. With the board on G_F, do not assign <code>PB1</code> (pin 3) or <code>PJ4</code> (pin 4) to anything else. In particular:

- **A pin configured as an output on pin 4 can switch the converter off.** PD_SCK held high for more than 60&nbsp;&micro;s powers the HX711 down; the blue DOUT light then stays dark.
- **The V2 sample configuration for external stepper drivers** (`external-drivers.ini`) uses every signal pin of G_F: <code>PJ4</code> and <code>PB1</code> for the gamma driver, <code>PA4</code> and <code>PJ3</code> for beta, <code>PG0</code>, <code>PG1</code> and <code>PJ2</code> for alpha. If you use it, put this board on another header.
- **The button box sample** (`button-box.ini`) also uses every signal pin of G_F: buttons on <code>PB1</code>, <code>PJ4</code>, <code>PA4</code> and <code>PG0</code>, and a 4×4 keypad on those four plus <code>PJ3</code>, <code>PG1</code> and <code>PJ2</code>. With this board on G_F, take those entries out or move them to another header.

**For anyone writing software for it**, this is how the HX711 data sheet says it is read. When DOUT goes low a reading is ready. The reader then sends 25 to 27 clock pulses on PD_SCK: the first 24 shift out the reading, most significant bit first, as a 24-bit two&rsquo;s complement number; the number of extra pulses chooses the channel and gain for the *next* reading (25 pulses: channel A, gain 128; 26: channel B, gain 32; 27: channel A, gain 64). PD_SCK must stay low between readings. The 470&nbsp;&Omega; resistors on both lines and the 47&nbsp;k&Omega; pull-down on PD_SCK are on the board.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal and supply paths">
  <svg viewBox="0 0 1000 380" role="img" aria-labelledby="xb-hx-how-t"><title id="xb-hx-how-t">Signal and supply paths. Signal: load cell, protection array, filter, HX711 converter, then data and clock to the controller through 470 ohm resistors. Supply: 5 V from the ribbon passes a current-limiting switch that latches off on overload, then a transistor controlled by the HX711 makes the 4.3 V excitation that feeds the load cell and the converter’s analogue part.</title><rect x="20" y="40" width="175" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="107.5" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Load cell</text><text x="107.5" y="96" text-anchor="middle" font-size="14" fill="#b3b3b3">bridge, 350 Ω</text><text x="107.5" y="116" text-anchor="middle" font-size="14" fill="#b3b3b3">or more</text><rect x="215" y="40" width="175" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="302.5" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Protection</text><text x="302.5" y="96" text-anchor="middle" font-size="14" fill="#b3b3b3">TPD4E001 array</text><text x="302.5" y="116" text-anchor="middle" font-size="14" fill="#b3b3b3">on A+ A− B+ B−</text><rect x="410" y="40" width="175" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="497.5" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Filter</text><text x="497.5" y="96" text-anchor="middle" font-size="14" fill="#b3b3b3">100 Ω per leg</text><text x="497.5" y="116" text-anchor="middle" font-size="14" fill="#b3b3b3">100 nF + 1 nF</text><rect x="605" y="40" width="175" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="692.5" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">HX711</text><text x="692.5" y="96" text-anchor="middle" font-size="14" fill="#b3b3b3">gain 128 / 64 / 32</text><text x="692.5" y="116" text-anchor="middle" font-size="14" fill="#b3b3b3">24-bit, 10 or 80 SPS</text><rect x="800" y="40" width="175" height="110" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="887.5" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">To controller</text><text x="887.5" y="96" text-anchor="middle" font-size="14" fill="#b3b3b3">DOUT pin 3, SCK pin 4</text><text x="887.5" y="116" text-anchor="middle" font-size="14" fill="#b3b3b3">each through 470 Ω</text><path d="M195 95H207" stroke="#5fb3ff" stroke-width="3"/><path d="M215 95l-10 -6v12z" fill="#5fb3ff"/><path d="M390 95H402" stroke="#5fb3ff" stroke-width="3"/><path d="M410 95l-10 -6v12z" fill="#5fb3ff"/><path d="M585 95H597" stroke="#5fb3ff" stroke-width="3"/><path d="M605 95l-10 -6v12z" fill="#5fb3ff"/><path d="M780 95H792" stroke="#5fb3ff" stroke-width="3"/><path d="M800 95l-10 -6v12z" fill="#5fb3ff"/><rect x="20" y="220" width="190" height="100" rx="8" fill="#1f2226" stroke="#ff9f43" stroke-width="1.5"/><text x="115" y="250" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">5 V in</text><text x="115" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">HOST Y pin 2</text><text x="115" y="296" text-anchor="middle" font-size="14" fill="#b3b3b3"></text><rect x="240" y="220" width="190" height="100" rx="8" fill="#1f2226" stroke="#ff9f43" stroke-width="1.5"/><text x="335" y="250" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">TPS2553-1</text><text x="335" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">limit 50 to 100 mA</text><text x="335" y="296" text-anchor="middle" font-size="14" fill="#b3b3b3">latches off</text><rect x="460" y="220" width="190" height="100" rx="8" fill="#1f2226" stroke="#ff9f43" stroke-width="1.5"/><text x="555" y="250" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">BCP51 + HX711</text><text x="555" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">regulator loop</text><text x="555" y="296" text-anchor="middle" font-size="14" fill="#b3b3b3">R1 20 kΩ, R2 8.2 kΩ</text><rect x="680" y="220" width="190" height="100" rx="8" fill="#1f2226" stroke="#ff9f43" stroke-width="1.5"/><text x="775" y="250" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">E+ 4.3 V</text><text x="775" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">excitation and</text><text x="775" y="296" text-anchor="middle" font-size="14" fill="#b3b3b3">HX711 AVDD</text><path d="M210 270H232" stroke="#ff9f43" stroke-width="3"/><path d="M240 270l-10 -6v12z" fill="#ff9f43"/><path d="M430 270H452" stroke="#ff9f43" stroke-width="3"/><path d="M460 270l-10 -6v12z" fill="#ff9f43"/><path d="M650 270H672" stroke="#ff9f43" stroke-width="3"/><path d="M680 270l-10 -6v12z" fill="#ff9f43"/><path d="M870 270 H930 V180 H107 V150" fill="none" stroke="#ff9f43" stroke-width="3" stroke-dasharray="7 5"/><path d="M107 150 l-6 10 h12z" fill="#ff9f43"/><text x="520" y="200" text-anchor="middle" font-size="14" fill="#ff9f43">E+ and E− feed the load cell: the signal scales with the same voltage the converter measures against</text><text x="500" y="360" text-anchor="middle" font-size="14" fill="#b3b3b3">3.3 V from HOST Y pin 1 supplies the HX711 digital side (through 100 Ω), the DOUT light buffer and the green light</text></svg>
  </div>
  <figcaption>The signal path along the top, the supply path along the bottom.</figcaption>
</figure>
{:/nomarkdown}

A load cell is a bridge of four strain gauges. Fed with a voltage on E+ and E&minus;, it gives a small voltage on its two signal wires that is proportional to both the load and the feed voltage, typically 1 to 2&nbsp;mV per volt at full load. That is why the HX711 measures against the same voltage it feeds the cell: if the excitation drifts, the signal drifts with it and the reading stays the same.

The HX711 makes that excitation itself. It drives the BCP51 transistor so that the voltage set by R1 and R2 matches its internal 1.25&nbsp;V reference, which gives about 4.3&nbsp;V on E+. The transistor takes its current from the controller&rsquo;s 5&nbsp;V through the TPS2553-1 switch, which limits the current to 50 to 100&nbsp;mA and latches off on an overload, for example a short between E+ and E&minus;. Only switching the controller off and on resets it.

The signal wires first meet a diode array that diverts static discharge to the supply and ground, then 100&nbsp;&Omega; resistors with a 100&nbsp;nF capacitor across each pair and 1&nbsp;nF to ground on each wire. These filter out radio-frequency noise before the converter&rsquo;s amplifier: about 7.9&nbsp;kHz for the difference signal and 1.6&nbsp;MHz for noise on both wires together (simulated).

The converter&rsquo;s digital side runs from the controller&rsquo;s 3.3&nbsp;V, so DOUT never goes above 3.3&nbsp;V. A small open-drain buffer copies DOUT to the blue light without loading the data line.

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-green"></span>3V3</th><th><span class="xb-led xb-led-red"></span>5V</th><th><span class="xb-led xb-led-red"></span>FAULT</th><th><span class="xb-led xb-led-blue"></span>DOUT</th></tr></thead><tbody><tr><th>Where</th><td>Top edge, first from the left</td><td>Second from the left</td><td>Third from the left</td><td>Fourth from the left, nearest the CHANNEL B terminal</td></tr><tr><th>Lit means</th><td>3.3&nbsp;V arrives on HOST Y pin 1</td><td>The load cell supply is on: the switch passes the 5&nbsp;V</td><td>The supply switch has latched off after an overload on the load cell supply</td><td>A reading is ready. Steady when nothing reads the board; flickering or dim while software reads it</td></tr><tr><th>Dark means</th><td>No 3.3&nbsp;V, or its link is cut</td><td>No 5&nbsp;V, the switch is off, or its link is cut</td><td>Normal</td><td>Converting, switched off by a high clock line, without supply, or its link cut</td></tr><tr><th>Turn off by cutting</th><td>JP11</td><td>JP12</td><td>JP13</td><td>JP14</td></tr></tbody></table></div>
{:/nomarkdown}

## Options {#options}

All solder links are on the back of the board, printed beside their pads. A [render of the back](/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-back.png) shows where they are.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Printed on the back</th><th>As delivered</th><th>Cut or removed</th></tr></thead>
  <tbody>
    <tr><td>JP5 to JP9</td><td>LINKS 5-9, CHAIN 3-7=IN 5-9, 8,9 NC</td><td>Closed: HOST Y pins 5 to 9 reach CHAIN Y pins 3 to 7</td><td>That controller pin no longer reaches the chained board</td></tr>
    <tr><td>JP10</td><td>CUT JP10: 80SPS</td><td>Closed: 10 readings per second</td><td>80 readings per second</td></tr>
    <tr><td>JP11, JP12, JP13, JP14</td><td>LIGHT OFF: CUT LINK, DOUT FLT 5V 3V3</td><td>Closed: lights 3V3, 5V, FAULT, DOUT work</td><td>That light stays dark; nothing else changes</td></tr>
    <tr><td>R12 (0&nbsp;&Omega;)</td><td>SH BOND R12</td><td>Fitted: SH joined to ground</td><td>Desoldered: the shield is not connected on the board</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Reading rate JP10

JP10, printed CUT JP10: 80SPS, is closed as delivered and sets 10 readings per second. Cut it for 80 per second. The data sheet gives less noise at 10 per second (50 against 90&nbsp;nV rms at gain 128) and a settling time of 400&nbsp;ms against 50&nbsp;ms. A scale is usually best at 10.

### Shield bond R12

R12, printed SH BOND R12, is a 0&nbsp;&Omega; resistor that joins the SH screw to ground. Leave it fitted. Remove it only if the cable&rsquo;s shield is also connected to ground at the load cell end and the two connections cause hum in the readings.

### Chain links JP5 to JP9

Each link joins HOST Y pin 5 to 9 to CHAIN Y pin 3 to 7. All are closed as delivered. Cut one to keep that controller pin away from the chained board. The back reads LINKS 5-9, CHAIN 3-7=IN 5-9 and 8,9 NC.

### Light links JP11 to JP14

Each light has a link, closed as delivered; the back reads LIGHT OFF: CUT LINK and, beside the four links, DOUT FLT 5V 3V3: their order as seen from the back. JP11 is 3V3, JP12 5V, JP13 FAULT and JP14 DOUT. The board works the same with its lights off.

### Pin rows instead of screw terminals

The five-pin row behind LOAD CELL A and the two-pin row behind CHANNEL B are wired in parallel with the screw terminals: the same connections in the same order. Solder in 2.54&nbsp;mm pin headers to use crimped connectors instead of screws ([render with the rows fitted](/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-header-variant.png)). Connect only one load cell to each channel, on the screws or on the pins.

### Test pads

The back has round pads along the bottom edge for **5V**, **3V3**, **DVDD** (the converter&rsquo;s digital supply), **VSUP** (5&nbsp;V after the switch) and **AVDD** (the excitation, about 4.3&nbsp;V); near the top for **SCK** and **DOUT** on the converter side of the 470&nbsp;&Omega; resistors; and in the middle for **FLT** (the switch&rsquo;s fault line, low when latched off) and two **GND**.

## Chaining a second board {#chaining}

CHAIN Y passes power and the five controller pins 5 to 9 to a second board, **moved down two places**: the next board finds the controller&rsquo;s pin 5 on its own pin 3 and pin 6 on its pin 4. Pins 8 and 9 of CHAIN Y have nothing. Because this board uses two pins, pins 3 and 4, a second HX711 board behind it gets its own data and clock pins.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chain contact map">
  <svg viewBox="0 0 1000 490" role="img" aria-labelledby="xb-hx-chain-t"><title id="xb-hx-chain-t">Contact map from HOST Y to CHAIN Y: pins 1, 2 and 10 pass straight through; HOST Y pins 3 and 4 carry this board’s data and clock and stop here; HOST Y pins 5 to 9 leave on CHAIN Y pins 3 to 7 through links JP5 to JP9; CHAIN Y pins 8 and 9 are not connected.</title><text x="250" y="40" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea">HOST Y (from the controller)</text><text x="750" y="40" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea">CHAIN Y (to the next board)</text><rect x="234" y="56" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">1</text><text x="220" y="75" text-anchor="end" font-size="15" fill="#d0d0d0">3.3 V</text><rect x="734" y="56" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">1</text><text x="780" y="75" text-anchor="start" font-size="15" fill="#d0d0d0">3.3 V</text><rect x="234" y="96" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="115" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">2</text><text x="220" y="115" text-anchor="end" font-size="15" fill="#d0d0d0">5 V</text><rect x="734" y="96" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="115" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">2</text><text x="780" y="115" text-anchor="start" font-size="15" fill="#d0d0d0">5 V</text><rect x="234" y="136" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="155" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">3</text><text x="220" y="155" text-anchor="end" font-size="15" fill="#d0d0d0">DOUT</text><rect x="734" y="136" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="155" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">3</text><text x="780" y="155" text-anchor="start" font-size="15" fill="#d0d0d0">host pin 5</text><rect x="234" y="176" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="195" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">4</text><text x="220" y="195" text-anchor="end" font-size="15" fill="#d0d0d0">SCK</text><rect x="734" y="176" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="195" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">4</text><text x="780" y="195" text-anchor="start" font-size="15" fill="#d0d0d0">host pin 6</text><rect x="234" y="216" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="235" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">5</text><text x="220" y="235" text-anchor="end" font-size="15" fill="#d0d0d0">G_F pin 5</text><rect x="734" y="216" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="235" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">5</text><text x="780" y="235" text-anchor="start" font-size="15" fill="#d0d0d0">host pin 7</text><rect x="234" y="256" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="275" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">6</text><text x="220" y="275" text-anchor="end" font-size="15" fill="#d0d0d0">pin 6</text><rect x="734" y="256" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="275" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">6</text><text x="780" y="275" text-anchor="start" font-size="15" fill="#d0d0d0">host pin 8</text><rect x="234" y="296" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="315" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">7</text><text x="220" y="315" text-anchor="end" font-size="15" fill="#d0d0d0">pin 7</text><rect x="734" y="296" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="315" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">7</text><text x="780" y="315" text-anchor="start" font-size="15" fill="#d0d0d0">host pin 9</text><rect x="234" y="336" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="355" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">8</text><text x="220" y="355" text-anchor="end" font-size="15" fill="#d0d0d0">pin 8</text><rect x="734" y="336" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="355" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">8</text><text x="780" y="355" text-anchor="start" font-size="15" fill="#b3b3b3">not connected</text><rect x="234" y="376" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="395" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">9</text><text x="220" y="395" text-anchor="end" font-size="15" fill="#d0d0d0">pin 9</text><rect x="734" y="376" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="395" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">9</text><text x="780" y="395" text-anchor="start" font-size="15" fill="#b3b3b3">not connected</text><rect x="234" y="416" width="32" height="28" rx="4" fill="#c9a14a"/><text x="250" y="435" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">10</text><text x="220" y="435" text-anchor="end" font-size="15" fill="#d0d0d0">GND</text><rect x="734" y="416" width="32" height="28" rx="4" fill="#c9a14a"/><text x="750" y="435" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">10</text><text x="780" y="435" text-anchor="start" font-size="15" fill="#d0d0d0">GND</text><path d="M266 70 C450 70 550 70 734 70" fill="none" stroke="#ff5d5d" stroke-width="3"/><path d="M266 110 C450 110 550 110 734 110" fill="none" stroke="#ff9f43" stroke-width="3"/><path d="M266 430 C450 430 550 430 734 430" fill="none" stroke="#939393" stroke-width="3"/><path d="M266 230 C450 230 550 150 734 150" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M266 270 C450 270 550 190 734 190" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M266 310 C450 310 550 230 734 230" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M266 350 C450 350 550 270 734 270" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M266 390 C450 390 550 310 734 310" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M266 150 H370" stroke="#5fb3ff" stroke-width="3"/><circle cx="370" cy="150" r="5" fill="#5fb3ff"/><path d="M266 190 H370" stroke="#5fb3ff" stroke-width="3"/><circle cx="370" cy="190" r="5" fill="#5fb3ff"/><text x="380" y="155" font-size="14" fill="#5fb3ff">HX711 data, stops here</text><text x="380" y="195" font-size="14" fill="#5fb3ff">HX711 clock, stops here</text><text x="500" y="478" text-anchor="middle" font-size="14" fill="#b3b3b3">blue: through links JP5 to JP9 on the back, closed as delivered</text></svg>
  </div>
  <figcaption>Contact map from HOST Y to CHAIN Y. Pins 1, 2 and 10 pass straight through; pins 3 and 4 stop at this board.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>What</th><th>Arrives on HOST Y</th><th>Leaves on CHAIN Y</th><th>Prime pin with header G_F</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V</td><td>Pin 1</td><td>Pin 1</td><td>3.3 V</td></tr>
    <tr><td>5&nbsp;V</td><td>Pin 2</td><td>Pin 2</td><td>5 V</td></tr>
    <tr><td>This board&rsquo;s DOUT and SCK</td><td>Pins 3, 4</td><td>Not passed on</td><td><code>PB1</code>, <code>PJ4</code></td></tr>
    <tr><td>Controller pins</td><td>Pins 5, 6, 7, 8, 9</td><td>Pins 3, 4, 5, 6, 7 (through JP5 to JP9)</td><td><code>PA4</code>, <code>PG0</code>, <code>PJ3</code>, <code>PG1</code>, <code>PJ2</code></td></tr>
    <tr><td>Nothing</td><td>—</td><td>Pins 8, 9</td><td>—</td></tr>
    <tr><td>Ground</td><td>Pin 10</td><td>Pin 10</td><td>GND</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

**Example: two spool scales on one header.** Two HX711 boards in a chain, each with a bar cell under its own spool holder.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chained boards">
  <svg viewBox="0 0 1240 850" role="img" aria-labelledby="xb-hx-chainset-t"><title id="xb-hx-chainset-t">Two spool scales on one header: a ribbon joins Prime header G_F to HOST Y of the first HX711 board, and a second ribbon joins CHAIN Y of the first board to HOST Y of the second. Each board has its own bar load cell wired to its LOAD CELL A terminal: red E+, black E−, green A+, white A−, bare shield SH.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="250" width="360" height="360"/><image href="/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-diagram.png" x="480" y="40" width="300" height="300"/><image href="/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-diagram.png" x="480" y="470" width="300" height="300"/><path d="M182.0 446.5 H410 V132.8 H506.6" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M182.0 446.5 H410 V132.8 H506.6" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M506.6 220.9 H442 V562.8 H506.6" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M506.6 220.9 H442 V562.8 H506.6" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><image href="/images/extensions/hx711-load-cell-amplifier/v18/equipment/bar-load-cell-generic.png" x="790" y="290" width="360" height="96"/><image href="/images/extensions/hx711-load-cell-amplifier/v18/equipment/bar-load-cell-generic.png" x="790" y="720" width="360" height="96"/><path d="M767.4 250.9 H1172.0 V323.6 H1146.4" fill="none" stroke="#0d0f12" stroke-width="6.5" stroke-linejoin="round"/><path d="M767.4 250.9 H1172.0 V323.6 H1146.4" fill="none" stroke="#e03131" stroke-width="3" stroke-linejoin="round"/><circle cx="767.4" cy="250.9" r="3.7" fill="#e03131" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1146.4" cy="323.6" r="3.7" fill="#e03131" stroke="#0d0f12" stroke-width="1.5"/><path d="M767.4 220.3 H1184.0 V330.8 H1146.4" fill="none" stroke="#8a9099" stroke-width="6.5" stroke-linejoin="round"/><path d="M767.4 220.3 H1184.0 V330.8 H1146.4" fill="none" stroke="#1d1f22" stroke-width="3" stroke-linejoin="round"/><circle cx="767.4" cy="220.3" r="3.7" fill="#1d1f22" stroke="#8a9099" stroke-width="1.5"/><circle cx="1146.4" cy="330.8" r="3.7" fill="#1d1f22" stroke="#8a9099" stroke-width="1.5"/><path d="M767.4 189.7 H1196.0 V338.0 H1146.4" fill="none" stroke="#0d0f12" stroke-width="6.5" stroke-linejoin="round"/><path d="M767.4 189.7 H1196.0 V338.0 H1146.4" fill="none" stroke="#2f9e44" stroke-width="3" stroke-linejoin="round"/><circle cx="767.4" cy="189.7" r="3.7" fill="#2f9e44" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1146.4" cy="338.0" r="3.7" fill="#2f9e44" stroke="#0d0f12" stroke-width="1.5"/><path d="M767.4 159.1 H1208.0 V345.2 H1146.4" fill="none" stroke="#0d0f12" stroke-width="6.5" stroke-linejoin="round"/><path d="M767.4 159.1 H1208.0 V345.2 H1146.4" fill="none" stroke="#f1f3f5" stroke-width="3" stroke-linejoin="round"/><circle cx="767.4" cy="159.1" r="3.7" fill="#f1f3f5" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1146.4" cy="345.2" r="3.7" fill="#f1f3f5" stroke="#0d0f12" stroke-width="1.5"/><path d="M767.4 128.5 H1220.0 V352.4 H1146.4" fill="none" stroke="#0d0f12" stroke-width="6.5" stroke-linejoin="round"/><path d="M767.4 128.5 H1220.0 V352.4 H1146.4" fill="none" stroke="#a6a6a6" stroke-width="3" stroke-linejoin="round" stroke-dasharray="6 3"/><circle cx="767.4" cy="128.5" r="3.7" fill="#a6a6a6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1146.4" cy="352.4" r="3.7" fill="#a6a6a6" stroke="#0d0f12" stroke-width="1.5"/><path d="M767.4 680.9 H1172.0 V753.6 H1146.4" fill="none" stroke="#0d0f12" stroke-width="6.5" stroke-linejoin="round"/><path d="M767.4 680.9 H1172.0 V753.6 H1146.4" fill="none" stroke="#e03131" stroke-width="3" stroke-linejoin="round"/><circle cx="767.4" cy="680.9" r="3.7" fill="#e03131" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1146.4" cy="753.6" r="3.7" fill="#e03131" stroke="#0d0f12" stroke-width="1.5"/><path d="M767.4 650.3 H1184.0 V760.8 H1146.4" fill="none" stroke="#8a9099" stroke-width="6.5" stroke-linejoin="round"/><path d="M767.4 650.3 H1184.0 V760.8 H1146.4" fill="none" stroke="#1d1f22" stroke-width="3" stroke-linejoin="round"/><circle cx="767.4" cy="650.3" r="3.7" fill="#1d1f22" stroke="#8a9099" stroke-width="1.5"/><circle cx="1146.4" cy="760.8" r="3.7" fill="#1d1f22" stroke="#8a9099" stroke-width="1.5"/><path d="M767.4 619.7 H1196.0 V768.0 H1146.4" fill="none" stroke="#0d0f12" stroke-width="6.5" stroke-linejoin="round"/><path d="M767.4 619.7 H1196.0 V768.0 H1146.4" fill="none" stroke="#2f9e44" stroke-width="3" stroke-linejoin="round"/><circle cx="767.4" cy="619.7" r="3.7" fill="#2f9e44" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1146.4" cy="768.0" r="3.7" fill="#2f9e44" stroke="#0d0f12" stroke-width="1.5"/><path d="M767.4 589.1 H1208.0 V775.2 H1146.4" fill="none" stroke="#0d0f12" stroke-width="6.5" stroke-linejoin="round"/><path d="M767.4 589.1 H1208.0 V775.2 H1146.4" fill="none" stroke="#f1f3f5" stroke-width="3" stroke-linejoin="round"/><circle cx="767.4" cy="589.1" r="3.7" fill="#f1f3f5" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1146.4" cy="775.2" r="3.7" fill="#f1f3f5" stroke="#0d0f12" stroke-width="1.5"/><path d="M767.4 558.5 H1220.0 V782.4 H1146.4" fill="none" stroke="#0d0f12" stroke-width="6.5" stroke-linejoin="round"/><path d="M767.4 558.5 H1220.0 V782.4 H1146.4" fill="none" stroke="#a6a6a6" stroke-width="3" stroke-linejoin="round" stroke-dasharray="6 3"/><circle cx="767.4" cy="558.5" r="3.7" fill="#a6a6a6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1146.4" cy="782.4" r="3.7" fill="#a6a6a6" stroke="#0d0f12" stroke-width="1.5"/><text x="190.0" y="636.0" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="790.0" y="58.0" font-size="19" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Board 1: data PB1, clock PJ4</text><text x="790.0" y="488.0" font-size="19" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Board 2: data PA4, clock PG0</text><text x="960.0" y="398.0" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">spool 1 load cell</text><text x="960.0" y="828.0" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">spool 2 load cell</text><text x="400.0" y="228.0" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_F to HOST Y</text><text x="452.0" y="420.0" font-size="18" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">CHAIN Y to HOST Y</text></svg>
  </div>
  <figcaption>Two spool scales on header G_F: the second board on the first board&rsquo;s CHAIN Y. Wire colours as in <a href="#get-started">get started</a>.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Board in the chain</th><th>Its DOUT (pin 3)</th><th>Its SCK (pin 4)</th></tr></thead>
  <tbody>
    <tr><td>1st, on G_F</td><td><code>PB1</code></td><td><code>PJ4</code></td></tr>
    <tr><td>2nd, on the 1st board&rsquo;s CHAIN Y</td><td><code>PA4</code></td><td><code>PG0</code></td></tr>
    <tr><td>3rd, on the 2nd board&rsquo;s CHAIN Y</td><td><code>PJ3</code></td><td><code>PG1</code></td></tr>
    <tr><td>4th</td><td><code>PJ2</code></td><td>None: a fourth board has no clock pin</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

So up to three boards fit on one header. All of them draw their 5&nbsp;V and 3.3&nbsp;V from the same two pins of G_F: about 15&nbsp;mA of 5&nbsp;V each with a 350&nbsp;&Omega; cell (calculated; see the [electrical specifications](#electrical)). <code>PA4</code> and <code>PG1</code> are not 5&nbsp;V tolerant, which is no problem for these boards: their data lines stay at 3.3&nbsp;V.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>No light at all</td><td>No supply: the cable is on the wrong socket or the wrong way round.</td><td>Plug the ribbon into HOST Y, pin 1 to pin 1; check the other end is on a powered header.</td></tr>
    <tr><td>3V3 on, 5V dark, FAULT on</td><td>The supply switch latched off: too much current on E+, from a short between E+ and E&minus;, a wrong wire, or a bridge below 350&nbsp;&Omega;.</td><td>Switch off, check the wiring and the cell&rsquo;s resistance, then switch the controller off and on: only that resets the switch.</td></tr>
    <tr><td>3V3 on, 5V and FAULT dark</td><td>No 5&nbsp;V on HOST Y pin 2, or JP12 is cut.</td><td>Measure the 5V and VSUP test pads.</td></tr>
    <tr><td>DOUT never lights</td><td>The converter is off: a controller pin holds SCK high, there is no excitation, or JP14 is cut.</td><td>Free pin 4 in the configuration; measure AVDD (about 4.3&nbsp;V) and SCK (low) on the test pads.</td></tr>
    <tr><td>E+ to E&minus; far from 4.3&nbsp;V</td><td>The excitation is overloaded or miswired.</td><td>Check that the red and black wires (or your cell&rsquo;s excitation pair) are on E+ and E&minus;.</td></tr>
    <tr><td>A+ to A&minus; does not change when you press the cell</td><td>The signal and excitation wires are mixed up, the cell is mounted so it cannot bend, or a wire is broken.</td><td>Check the colours against the cell&rsquo;s data sheet; check that only the end blocks touch anything.</td></tr>
    <tr><td>The reading falls as the load rises</td><td>A+ and A&minus; are swapped, or the cell is loaded against its arrow.</td><td>Swap A+ and A&minus;, or let the software invert the sign.</td></tr>
    <tr><td>Noisy or drifting readings</td><td>Interference on the cable, a loose terminal, the middle of the cell touching something, or temperature change.</td><td>Route the cable away from motor wires, use the shield, tighten the screws, keep the rate at 10 per second, let the cell warm up.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include the text printed on your board, which lights are on, and the voltages from E+ to E&minus; and from A+ to A&minus;.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram of revision v18</td></tr>
    <tr><td><a href="/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and, where chosen, the manufacturer part number</td></tr>
    <tr><td><a href="/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
    <tr><td><a href="/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-isometric.png">Perspective view (PNG)</a></td><td>A render of the assembled board</td></tr>
    <tr><td><a href="/images/extensions/hx711-load-cell-amplifier/v18/hx711-load-cell-amplifier-header-variant.png">Pin row variant (PNG)</a></td><td>A render with the 2.54&nbsp;mm pin rows fitted instead of the screw terminals</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Positions are hole centres in millimetres from the corner marked 0, 0, seen from the component side. The four numbered holes take M3 screws; the two unnumbered holes below LOAD CELL A are for a cable tie. The small locating holes of the two ribbon sockets are not shown.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-hx-mount-t">
  <title id="xb-hx-mount-t">Mounting drawing of the HX711 load cell amplifier, component side: outline 47 by 47 millimetres with 4 mounting holes and 2 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="310.0" y="78.0" width="340.0" height="340.0" rx="7.2" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M310.0 56H650.0"/><path d="M310.0 50V62"/><path d="M650.0 50V62"/><path d="M676.0 78.0V418.0"/><path d="M670.0 78.0h12"/><path d="M670.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">47</text>
  <text x="688.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">47</text>
  <circle cx="310.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="298.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M252.0 104.0h30" fill="none"/><path d="M286.0 104.0l-8 -4v8z"/><path d="M252.0 104.0v30" fill="none"/><path d="M252.0 138.0l-4 -8h8z"/></g>
  <text x="290.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="248.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="335.3" cy="103.3" r="11.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M319.7 103.3h31.1M335.3 87.7v31.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="323.7" y="134.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  3.50, 3.50</text>
  <circle cx="624.7" cy="103.3" r="11.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M609.1 103.3h31.1M624.7 87.7v31.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="636.3" y="134.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  43.50, 3.50</text>
  <circle cx="335.3" cy="392.7" r="11.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M319.7 392.7h31.1M335.3 377.1v31.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="323.7" y="371.1" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  3.50, 43.50</text>
  <circle cx="624.7" cy="392.7" r="11.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M609.1 392.7h31.1M624.7 377.1v31.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="636.3" y="352.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  43.50, 43.50</text>
  <circle cx="527.0" cy="374.6" r="11.6" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="577.7" cy="374.6" r="11.6" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="552.3" y="404.2" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 47 × 47&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>3.50</td><td>3.50</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>43.50</td><td>3.50</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>3.50</td><td>43.50</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>43.50</td><td>43.50</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>30.00</td><td>41.00</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>37.00</td><td>41.00</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Values with a 350&nbsp;&Omega; load cell and the controller&rsquo;s 5&nbsp;V and 3.3&nbsp;V unless stated. Nothing here has been measured on a real board.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Excitation voltage</td><td>E+ to E&minus;</td><td>—</td><td>4.30&nbsp;V</td><td>—</td><td>Simulated with the reference at its typical 1.25&nbsp;V and an ideal amplifier; R1 20.0&nbsp;k&Omega; and R2 8.2&nbsp;k&Omega;, 0.1&nbsp;%. Scales with the HX711 reference</td></tr>
    <tr><td>Excitation current</td><td>350&nbsp;&Omega; bridge</td><td>—</td><td>12.3&nbsp;mA</td><td>—</td><td>Simulated; 52.8&nbsp;mW in the bridge</td></tr>
    <tr><td>Bridge resistance</td><td>All cells on E+ and E&minus; together</td><td>350&nbsp;&Omega;</td><td>—</td><td>—</td><td>Design limit</td></tr>
    <tr><td>Supply switch current limit</td><td>5&nbsp;V to the excitation</td><td>50&nbsp;mA</td><td>75&nbsp;mA</td><td>100&nbsp;mA</td><td>TPS2553-1 data sheet, current-limit pin tied to its input; latches off until the power is cycled</td></tr>
    <tr><td>Input range, channel A</td><td>Gain 128 / 64</td><td>—</td><td>&plusmn;16.8 / &plusmn;33.6&nbsp;mV</td><td>—</td><td>Calculated, &plusmn;0.5 &times; 4.3&nbsp;V / gain (data sheet formula)</td></tr>
    <tr><td>Input range, channel B</td><td>Gain 32</td><td>—</td><td>&plusmn;67&nbsp;mV</td><td>—</td><td>Calculated, as above</td></tr>
    <tr><td>Reading rate</td><td>JP10 closed / cut</td><td>—</td><td>10 / 80 per second</td><td>—</td><td>Data sheet, internal oscillator; settling time 400 / 50&nbsp;ms</td></tr>
    <tr><td>Input noise</td><td>Gain 128, 10 / 80 per second</td><td>—</td><td>50 / 90&nbsp;nV rms</td><td>—</td><td>Data sheet</td></tr>
    <tr><td>Input filter</td><td>A and B</td><td>—</td><td>7.9&nbsp;kHz / 1.6&nbsp;MHz</td><td>—</td><td>Simulated corner for the difference signal / for common noise</td></tr>
    <tr><td>5&nbsp;V current</td><td>HOST Y pin 2</td><td>—</td><td>about 15&nbsp;mA</td><td>—</td><td>Calculated: bridge 12.3, red 5V light 1.0, blue light up to 0.7, divider 0.15&nbsp;mA, plus the HX711&rsquo;s analogue share of under 1.5&nbsp;mA (data sheet)</td></tr>
    <tr><td>3.3&nbsp;V current</td><td>HOST Y pin 1</td><td>—</td><td>under 3&nbsp;mA</td><td>—</td><td>Calculated: green light 1.3&nbsp;mA (simulated) plus the HX711&rsquo;s digital share of under 1.5&nbsp;mA (data sheet)</td></tr>
    <tr><td>DOUT high level</td><td>HOST Y pin 3</td><td>—</td><td>3.3&nbsp;V</td><td>3.3&nbsp;V</td><td>HX711 digital supply from the ribbon&rsquo;s 3.3&nbsp;V through 100&nbsp;&Omega;; 470&nbsp;&Omega; in series</td></tr>
    <tr><td>Light currents</td><td>Green 3V3 / red 5V / red FAULT / blue DOUT, lit</td><td>—</td><td>1.27 / 1.00 / 0.94 / 0.66&nbsp;mA</td><td>—</td><td>Simulated with model light-emitting diodes; real parts differ</td></tr>
    <tr><td>Operating temperature</td><td>Board</td><td><b>Open</b></td><td>—</td><td><b>Open</b></td><td>Not established; the HX711 is rated &minus;40 to +85&nbsp;&deg;C (data sheet)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These limits apply to the individual parts. Use the operating values in the table above when wiring the board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>A+, A&minus;, B+, B&minus;</td><td>Static discharge</td><td>&plusmn;8&nbsp;kV contact, &plusmn;15&nbsp;kV air (TPD4E001 data sheet, IEC 61000-4-2); board not tested</td></tr>
    <tr><td>A+, A&minus;, B+, B&minus;</td><td>Voltage from outside</td><td><b>Open</b>: connect only a passive load cell bridge</td></tr>
    <tr><td>E+</td><td>Current</td><td>50 to 100&nbsp;mA, then the switch latches off (data sheet)</td></tr>
    <tr><td>HX711 supplies</td><td>Voltage</td><td>2.6 to 5.5&nbsp;V operating range (data sheet)</td></tr>
    <tr><td>3.3&nbsp;V and 5&nbsp;V to CHAIN Y</td><td>Current</td><td><b>Open</b>: not fused</td></tr>
    <tr><td>Resistors, lights, transistor</td><td>Power and current</td><td><b>Open</b></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

Four parts of the circuit were simulated in ngspice: the excitation and its load, the input filter for the difference signal and for common noise, and the light currents. All ten checks passed. These are not measurements.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Check</th><th>Result</th><th>Accepted range</th></tr></thead>
  <tbody>
    <tr><td>Excitation voltage E+</td><td>4.299&nbsp;V</td><td>4.2 to 4.4&nbsp;V</td></tr>
    <tr><td>Bridge current, 350&nbsp;&Omega; cell</td><td>12.28&nbsp;mA</td><td>up to 13&nbsp;mA</td></tr>
    <tr><td>Bridge power, 350&nbsp;&Omega; cell</td><td>52.8&nbsp;mW</td><td>up to 60&nbsp;mW</td></tr>
    <tr><td>Feedback divider current</td><td>152&nbsp;&micro;A</td><td>up to 200&nbsp;&micro;A</td></tr>
    <tr><td>Input filter corner, difference signal</td><td>7.92&nbsp;kHz</td><td>5 to 12&nbsp;kHz</td></tr>
    <tr><td>Input filter corner, common noise</td><td>1.59&nbsp;MHz</td><td>1 to 3&nbsp;MHz</td></tr>
    <tr><td>Red 5V light current</td><td>1.00&nbsp;mA</td><td>0.5 to 1.5&nbsp;mA</td></tr>
    <tr><td>Blue DOUT light current, lit</td><td>0.66&nbsp;mA</td><td>0.3 to 1.5&nbsp;mA</td></tr>
    <tr><td>Red FAULT light current, lit</td><td>0.94&nbsp;mA</td><td>0.5 to 1.5&nbsp;mA</td></tr>
    <tr><td>Green 3V3 light current</td><td>1.27&nbsp;mA</td><td>0.5 to 2&nbsp;mA</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated or measured: the HX711&rsquo;s own regulator loop with the BCP51 (the simulation uses an ideal amplifier), converter noise, offset and drift, load cell creep and temperature behaviour, the switch&rsquo;s current limit and latch timing, and the real forward voltages of the lights.

## Appendix: datasheets {#datasheets}

The first page of each important part&rsquo;s datasheet. Click a page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/hx711-load-cell-amplifier/datasheets/hx711.pdf"><img src="/images/extensions/hx711-load-cell-amplifier/datasheets/hx711-page1.png" alt="First page of the HX711 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/hx711-load-cell-amplifier/datasheets/hx711.pdf">HX711 24-Bit Analog-to-Digital Converter (ADC) for Weigh Scales</a> — AVIA Semiconductor, 9 pages.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/hx711-load-cell-amplifier/datasheets/tps2553-1.pdf"><img src="/images/extensions/hx711-load-cell-amplifier/datasheets/tps2553-1-page1.png" alt="First page of the TPS2553 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/hx711-load-cell-amplifier/datasheets/tps2553-1.pdf">TPS255xx Precision Adjustable Current-Limited Power-Distribution Switches (TPS2553-1)</a> — Texas Instruments, 44 pages.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/hx711-load-cell-amplifier/datasheets/tpd4e001.pdf"><img src="/images/extensions/hx711-load-cell-amplifier/datasheets/tpd4e001-page1.png" alt="First page of the TPD4E001 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/hx711-load-cell-amplifier/datasheets/tpd4e001.pdf">TPD4E001 Low-Capacitance 4-Channel ESD-Protection for High-Speed Data Interfaces</a> — Texas Instruments, 32 pages.</figcaption>
</figure>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
