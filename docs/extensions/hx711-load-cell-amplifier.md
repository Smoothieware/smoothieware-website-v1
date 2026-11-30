---
layout: default
title: "HX711 load-cell amplifier"
description: "A load-cell amplifier built on the HX711 24-bit converter for weighing and low-speed force measurement, with a chain socket: pinout, links and wiring."
permalink: /extensions/hx711-load-cell-amplifier
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Sensors</p>
    <h1 id="hx711-load-cell-amplifier">HX711 load-cell amplifier</h1>
    <p class="xb-lead">Reads a resistive Wheatstone-bridge load cell with an AVIA HX711 and reports signed 24-bit conversions over a data and a clock line (it is not I2C). It suits weighing, such as a filament spool, and slow force measurements. It is not an overload interlock.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#how-it-works">How it works</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/hx711-load-cell-amplifier/hx711-load-cell-amplifier-assembly-diagram.png" alt="Top view of the HX711 load-cell amplifier: two sockets on the left, the converter in the middle and two green screw terminals on the right.">
    <figcaption>Top-view drawing with screw terminals fitted.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>HX711</b><span>24-bit converter, 10 conversions per second by default</span></div>
  <div class="xb-stat"><b>4.29878 V</b><span>nominal bridge excitation from a feedback network</span></div>
  <div class="xb-stat"><b>2 channels</b><span>A with gain 128 or 64, B with gain 32</span></div>
  <div class="xb-stat"><b>≥ 350 Ω</b><span>minimum combined bridge resistance</span></div>
  <div class="xb-stat"><b>No driver</b><span>Smoothieware has no HX711 code</span></div>
  <div class="xb-stat"><b>60 × 48</b><span>millimetres, four M3 holes and two cable-tie holes</span></div>
</div>

<nav class="xb-nav" aria-label="On this page">
  <a href="#specs">Tech specs</a>
  <a href="#tour">Board tour</a>
  <a href="#pinout">Pinout</a>
  <a href="#what-you-need">What you need</a>
  <a href="#get-started">Get started</a>
  <a href="#configuration">Configuration</a>
  <a href="#how-it-works">How it works</a>
  <a href="#troubleshooting">Troubleshooting</a>
  <a href="#downloads">Downloads</a>
  <a href="#mounting">Mounting</a>
  <a href="#electrical">Electrical</a>
  <a href="#connector-revision">Connector revision</a>
  <a href="#datasheets">Datasheets</a>
</nav>
{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Smoothieware has no HX711 driver, so reading the board needs your own firmware. This design is not physically qualified: verify the actual host cable and rail capacity, load-cell excitation rating, bridge resistance and calibration before use. The target excitation is about 4.3&nbsp;V.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Read a resistive bridge load cell, for calibrated weighing or low-bandwidth force experiments</td></tr>
    <tr><td>Converter</td><td>AVIA HX711, signed 24-bit. Channel A gain 128 or 64, channel B gain 32, chosen by the number of clock pulses (25, 27 or 26) after each reading. Default 10 samples per second; 80 per second is a strap option.</td></tr>
    <tr><td>Excitation</td><td>Nominal 4.29878&nbsp;V from the HX711 driving a PNP transistor, with a 20&nbsp;k&Omega; and 8.2&nbsp;k&Omega; feedback network, from the 5&nbsp;V rail</td></tr>
    <tr><td>Logic</td><td>3.3&nbsp;V from the controller, so the data and clock lines suit the host input</td></tr>
    <tr><td>Supply budget</td><td>25&nbsp;mA from 5&nbsp;V and 2&nbsp;mA from 3.3&nbsp;V; check that the host rails can supply it</td></tr>
    <tr><td>Input range</td><td>&plusmn;0.5 &times; AVDD / gain, with both inputs between AGND + 1.2&nbsp;V and AVDD &minus; 1.3&nbsp;V</td></tr>
    <tr><td>Protection</td><td>A TPS2553 switch with fault output on the 5&nbsp;V branch and TPD4E001 / TPD1E10B06 surge-protection parts on the lines</td></tr>
    <tr><td>Sockets</td><td>Two 10-contact Gadgeteer Y sockets (Samtec SHF-105, 1.27&nbsp;mm), host and chain. The chain passes the lines on; it is not an addressed bus.</td></tr>
    <tr><td>Terminals</td><td>Five-screw terminal J3 (channel A, excitation, shield) and two-screw terminal J4 (channel B), 5.08&nbsp;mm Phoenix style</td></tr>
    <tr><td>Test points</td><td>Twenty-three, covering supplies, the bridge nodes, clock and data, the fault line and the chain rails (not drawn in the top view)</td></tr>
    <tr><td>Size</td><td>60 &times; 48&nbsp;mm with four M3 mounting holes and two cable-tie holes</td></tr>
    <tr><td>Intended host</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a>; host connection unqualified and no Smoothieware HX711 driver</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The electrical figures are in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side. The mounting holes, test points and solder links are not marked on the drawing.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/hx711-load-cell-amplifier/hx711-load-cell-amplifier-assembly-diagram.png" alt="Top view of the HX711 load-cell amplifier board with eleven numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb xb-pl" href="#tour-1" style="left:11.29%;top:32.00%" aria-label="1: host socket">1<span class="xb-pop"><b>Host socket HOST Y (J1)</b> — the Gadgeteer socket to the controller. Contact 3 is the data line from the board and contact 4 the clock to it. <i>See the pinout.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-2" style="left:11.29%;top:68.00%" aria-label="2: chain socket">2<span class="xb-pop"><b>Chain socket CHAIN Y (J2)</b> — a second socket that passes the host lines on to another board through eight solder links.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-3" style="left:88.71%;top:72.00%" aria-label="3: load cell terminal">3<span class="xb-pop"><b>Load cell terminal (J3)</b> — a 5-screw terminal for a four-wire load cell on channel A, plus the shield. The bottom screw in the tour is contact 1. <i>See the pinout.</i></span></a>
      <a class="xb-mk xb-pr" href="#tour-4" style="left:56.45%;top:86.00%" aria-label="4: channel B terminal">4<span class="xb-pop"><b>Channel B terminal (J4)</b> — a 2-screw terminal for the auxiliary channel B differential input.</span></a>
      <a class="xb-mk" href="#tour-5" style="left:64.52%;top:52.00%" aria-label="5: converter">5<span class="xb-pop"><b>Converter (U1)</b> — the AVIA HX711 24-bit converter for a resistive bridge, read over a data and a clock line.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:54.84%;top:26.00%" aria-label="6: excitation transistor">6<span class="xb-pop"><b>Excitation transistor (Q1)</b> — a BCP51-16 PNP transistor that the HX711 controls to make the bridge excitation voltage (nominally 4.29878&nbsp;V).</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:43.55%;top:26.00%" aria-label="7: supply switch">7<span class="xb-pop"><b>Supply switch (U2)</b> — a TPS2553 power switch for the 5&nbsp;V analogue branch, with a fault output.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-8" style="left:70.97%;top:24.00%" aria-label="8: input protection">8<span class="xb-pop"><b>Input protection (U3)</b> — a TPD4E001 surge-protection array on the load cell inputs (it blocks ESD pulses, not a current limit).</span></a>
      <a class="xb-mk" href="#tour-9" style="left:19.35%;top:86.00%" aria-label="9: host protection">9<span class="xb-pop"><b>Host-line protection (U4, U5)</b> — two TPD4E001 arrays on the host data, clock and spare lines.</span></a>
      <a class="xb-mk xb-pb" href="#tour-10" style="left:45.16%;top:40.00%" aria-label="10: bulk capacitor">10<span class="xb-pop"><b>Supply capacitors (C5, C7)</b> — 10&nbsp;&micro;F capacitors on the analogue supply; further 1&nbsp;&micro;F and 100&nbsp;nF capacitors fill the board.</span></a>
      <a class="xb-mk" href="#tour-11" style="left:38.71%;top:92.00%" aria-label="11: cable-tie holes">11<span class="xb-pop"><b>Cable-tie holes (CT1, CT2)</b> — two 2.5&nbsp;mm holes for strain relief of the load cell cable.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Host socket HOST Y (J1)</b> — the Gadgeteer socket to the controller. Contact 3 is the data line from the board and contact 4 the clock to it. <i>See the pinout.</i></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket CHAIN Y (J2)</b> — a second socket that passes the host lines on to another board through eight solder links.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Load cell terminal (J3)</b> — a 5-screw terminal for a four-wire load cell on channel A, plus the shield. The bottom screw in the tour is contact 1. <i>See the pinout.</i></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Channel B terminal (J4)</b> — a 2-screw terminal for the auxiliary channel B differential input.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Converter (U1)</b> — the AVIA HX711 24-bit converter for a resistive bridge, read over a data and a clock line.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Excitation transistor (Q1)</b> — a BCP51-16 PNP transistor that the HX711 controls to make the bridge excitation voltage (nominally 4.29878&nbsp;V).</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Supply switch (U2)</b> — a TPS2553 power switch for the 5&nbsp;V analogue branch, with a fault output.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Input protection (U3)</b> — a TPD4E001 surge-protection array on the load cell inputs (it blocks ESD pulses, not a current limit).</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Host-line protection (U4, U5)</b> — two TPD4E001 arrays on the host data, clock and spare lines.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Supply capacitors (C5, C7)</b> — 10&nbsp;&micro;F capacitors on the analogue supply; further 1&nbsp;&micro;F and 100&nbsp;nF capacitors fill the board.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Cable-tie holes (CT1, CT2)</b> — two 2.5&nbsp;mm holes for strain relief of the load cell cable.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### J1: host socket (HOST Y)

Contact 1 is the pad next to the arrow at the lower end of the socket in the tour. The contacts count up from there; check numbered continuity before powering.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Function</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>HX711 logic supply</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Analogue supply and excitation, through the supply switch</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">DOUT</span></td><td>Data and data-ready, from the board to the host</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">PD_SCK</span></td><td>Clock, from the host to the board</td></tr>
    <tr><td>5 to 9</td><td><span class="xb-pill xb-p-sig">GPIO 5 to 9</span></td><td>Not used on this board; shifted to J2 pins 3–7 through SJ5 to SJ9</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### J3: load cell, channel A

The bottom screw in the tour is contact 1 and the top screw is contact 5.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Function</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-5v">E+</span> bridge excitation, nominal 4.29878&nbsp;V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-gnd">E&minus;</span> excitation return</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">A+</span> positive differential input</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">A&minus;</span> negative differential input</td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-gnd">SHIELD</span> cable shield, joined to ground through a 0&nbsp;&Omega; link R12</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### J4: channel B

The bottom screw in the tour is contact 1.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Function</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-sig">B+</span> positive differential input</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-sig">B&minus;</span> negative differential input</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Connect each load cell wire by its function from the cell&rsquo;s own data sheet, not by colour.

### J2: chain socket and solder links

The board uses J1 pins 3 and 4 for its own converter. The five rear signal links shift the remaining inputs by two positions. Rails and ground retain their contact numbers.

| Link | J1 pin | J2 pin | Default |
| --- | ---: | ---: | --- |
| SJ1 | 1 (3.3 V) | 1 | Closed |
| SJ2 | 2 (5 V) | 2 | Closed |
| SJ5 | 5 | 3 | Closed |
| SJ6 | 6 | 4 | Closed |
| SJ7 | 7 | 5 | Closed |
| SJ8 | 8 | 6 | Closed |
| SJ9 | 9 | 7 | Closed |
| SJ10 | 10 (ground) | 10 | Closed |

J2 pins 8 and 9 are open. SJ11 selects 10 samples per second when closed. The rear SJ12 and SJ13 links independently disable the red 5 V and blue DOUT indicators.

For two independent scales on Prime header G_F (J37), connect the controller to the first board, then its chain socket to the second board's host socket. The first board uses PB1 for data and PJ4 for clock. The second uses PA4 for data and PG0 for clock. Use a driver that supports two independent HX711 instances. The chain's 5 V feed comes from the host ahead of the local current limiter. Keep ground connected and include both boards in the host and cable power budgets.

![Two load-cell amplifier boards on Smoothieboard V2 Prime connector G_F.](/images/extensions/hx711-load-cell-amplifier/chaining.png)

### Test points

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Group</th><th>Names</th></tr></thead>
  <tbody>
    <tr><td>Host supplies</td><td>TP1 (3.3&nbsp;V), TP2 (5&nbsp;V), TP17, TP18, TP19 (ground)</td></tr>
    <tr><td>Analogue branch</td><td>TP4 (DVDD 3.3&nbsp;V), TP6 (switched 5&nbsp;V), TP7 (AVDD 4.3&nbsp;V), TP8 (feedback), TP9 (reference), TP12 (fault)</td></tr>
    <tr><td>Reverse-polarity sense</td><td>TP3 (3.3&nbsp;V), TP5 (5&nbsp;V)</td></tr>
    <tr><td>Bridge inputs</td><td>TP13 (A+), TP14 (A&minus;), TP15 (B+), TP16 (B&minus;)</td></tr>
    <tr><td>Clock, data, rate</td><td>TP10 (local clock), TP11 (local data), TP23 (rate select)</td></tr>
    <tr><td>Chain rails</td><td>TP20 (3.3&nbsp;V), TP21 (5&nbsp;V), TP22 (ground)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>A bridge load cell</b><span>Four-wire, with at least 350&nbsp;&Omega; bridge resistance and an excitation rating that includes about 4.3&nbsp;V.</span></div>
  <div class="xb-card"><b>Five host wires</b><span>3.3&nbsp;V, 5&nbsp;V, data, clock and ground to the controller.</span></div>
  <div class="xb-card"><b>A driver</b><span>Firmware that clocks the HX711 and reads its data. Smoothieware does not include it.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Wiring">
  <svg viewBox="0 0 1000 696" role="img" aria-labelledby="xb-hx711-load-cell-amplifier-wire"><title id="xb-hx711-load-cell-amplifier-wire">Wiring: controller contact 1 to J1 contact 1; controller contact 2 to J1 contact 2; controller contact 3 to J1 contact 3; controller contact 4 to J1 contact 4; controller contact 10 to J1 contact 10; J3 contact 1 to E+ excitation; J3 contact 2 to E− return; J3 contact 3 to A+ input; J3 contact 4 to A− input.</title><image href="/images/extensions/hx711-load-cell-amplifier/hx711-load-cell-amplifier-assembly-diagram.png" x="359" y="14" width="282" height="230"/><circle cx="392" cy="87" r="17" fill="none" stroke="#ffcc33" stroke-width="3"/><rect x="373" y="106" width="38" height="19" rx="9" fill="#ffcc33" stroke="#ffcc33" stroke-width="1.5"/><text x="392" y="120" text-anchor="middle" font-size="13" font-weight="700" fill="#111">J1</text><circle cx="611" cy="110" r="17" fill="none" stroke="#ffcc33" stroke-width="3"/><rect x="592" y="129" width="38" height="19" rx="9" fill="#ffcc33" stroke="#ffcc33" stroke-width="1.5"/><text x="611" y="143" text-anchor="middle" font-size="13" font-weight="700" fill="#111">J3</text><text x="130" y="292" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Prime header G_F/J37</text><text x="870" y="292" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">J1 on this board</text><rect x="30" y="304" width="200" height="180" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="130" y="390" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Smoothieboard</text><text x="130" y="410" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">V2 Prime</text><rect x="770" y="304" width="200" height="180" rx="8" fill="#2f2f2f" stroke="#a1a1a1" stroke-width="1.5"/><path d="M230 334.0H770" fill="none" stroke="#d92d2d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="334" r="5" fill="#d92d2d" stroke="#fff" stroke-width="1.5"/><circle cx="770" cy="334" r="5" fill="#d92d2d" stroke="#fff" stroke-width="1.5"/><text x="216" y="339" text-anchor="end" font-size="14" font-weight="700" fill="#eaeaea">1</text><text x="784" y="339" text-anchor="start" font-size="14" fill="#eaeaea">1  3.3 V</text><rect x="400" y="323" width="200" height="22" rx="11" fill="#d92d2d" stroke="#d92d2d" stroke-width="1.5"/><text x="500" y="339" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">1 to 1: 3.3 V</text><path d="M230 364.0H770" fill="none" stroke="#e8820c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="364" r="5" fill="#e8820c" stroke="#fff" stroke-width="1.5"/><circle cx="770" cy="364" r="5" fill="#e8820c" stroke="#fff" stroke-width="1.5"/><text x="216" y="369" text-anchor="end" font-size="14" font-weight="700" fill="#eaeaea">2</text><text x="784" y="369" text-anchor="start" font-size="14" fill="#eaeaea">2  5 V</text><rect x="400" y="353" width="200" height="22" rx="11" fill="#e8820c" stroke="#e8820c" stroke-width="1.5"/><text x="500" y="369" text-anchor="middle" font-size="13" font-weight="700" fill="#111">2 to 2: 5 V</text><path d="M230 394.0H770" fill="none" stroke="#2f7fe0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="394" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><circle cx="770" cy="394" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><text x="216" y="399" text-anchor="end" font-size="14" font-weight="700" fill="#eaeaea">3</text><text x="784" y="399" text-anchor="start" font-size="14" fill="#eaeaea">3  DOUT</text><rect x="400" y="383" width="200" height="22" rx="11" fill="#2f7fe0" stroke="#2f7fe0" stroke-width="1.5"/><text x="500" y="399" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">3 to 3: DOUT</text><path d="M230 424.0H770" fill="none" stroke="#2f7fe0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="424" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><circle cx="770" cy="424" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><text x="216" y="429" text-anchor="end" font-size="14" font-weight="700" fill="#eaeaea">4</text><text x="784" y="429" text-anchor="start" font-size="14" fill="#eaeaea">4  PD_SCK</text><rect x="400" y="413" width="200" height="22" rx="11" fill="#2f7fe0" stroke="#2f7fe0" stroke-width="1.5"/><text x="500" y="429" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">4 to 4: PD_SCK</text><path d="M230 454.0H770" fill="none" stroke="#939393" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="454" r="5" fill="#939393" stroke="#fff" stroke-width="1.5"/><circle cx="770" cy="454" r="5" fill="#939393" stroke="#fff" stroke-width="1.5"/><text x="216" y="459" text-anchor="end" font-size="14" font-weight="700" fill="#eaeaea">10</text><text x="784" y="459" text-anchor="start" font-size="14" fill="#eaeaea">10  GND</text><rect x="400" y="443" width="200" height="22" rx="11" fill="#939393" stroke="#939393" stroke-width="1.5"/><text x="500" y="459" text-anchor="middle" font-size="13" font-weight="700" fill="#111">10 to 10: GND</text><text x="130" y="516" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">J3 on this board</text><text x="870" y="516" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Load cell</text><rect x="700" y="528" width="270" height="150" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="815" y="553" width="130" height="100" rx="8" fill="#20365c" stroke="#7fa6e0" stroke-width="1.5"/><rect x="858" y="583" width="44" height="40" rx="3" fill="#171717" stroke="#939393" stroke-width="1.5"/><circle cx="828" cy="569" r="4" fill="#d9b45a" stroke="#0d0f12" stroke-width="1.5"/><circle cx="828" cy="586" r="4" fill="#d9b45a" stroke="#0d0f12" stroke-width="1.5"/><circle cx="828" cy="603" r="4" fill="#d9b45a" stroke="#0d0f12" stroke-width="1.5"/><circle cx="828" cy="620" r="4" fill="#d9b45a" stroke="#0d0f12" stroke-width="1.5"/><circle cx="828" cy="637" r="4" fill="#d9b45a" stroke="#0d0f12" stroke-width="1.5"/><circle cx="930" cy="567" r="6" fill="#0d0f12" stroke="#c9c9c9" stroke-width="1.5"/><circle cx="930" cy="639" r="6" fill="#0d0f12" stroke="#c9c9c9" stroke-width="1.5"/><rect x="908" y="597" width="18" height="10" rx="1" fill="#c9a66b" stroke="#c9a66b" stroke-width="1.5"/><rect x="30" y="528" width="200" height="150" rx="8" fill="#2f2f2f" stroke="#a1a1a1" stroke-width="1.5"/><path d="M230 558.0H700" fill="none" stroke="#2f7fe0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="558" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><circle cx="700" cy="558" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><text x="216" y="563" text-anchor="end" font-size="14" fill="#eaeaea">E+ bridge…  1</text><text x="712" y="563" text-anchor="start" font-size="13" fill="#eaeaea">E+ excitation</text><rect x="340" y="547" width="220" height="22" rx="11" fill="#2f7fe0" stroke="#2f7fe0" stroke-width="1.5"/><text x="450" y="563" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">1: E+ excitation</text><path d="M230 588.0H700" fill="none" stroke="#2f7fe0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="588" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><circle cx="700" cy="588" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><text x="216" y="593" text-anchor="end" font-size="14" fill="#eaeaea">E− excitation…  2</text><text x="712" y="593" text-anchor="start" font-size="13" fill="#eaeaea">E− return</text><rect x="340" y="577" width="220" height="22" rx="11" fill="#2f7fe0" stroke="#2f7fe0" stroke-width="1.5"/><text x="450" y="593" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">2: E− return</text><path d="M230 618.0H700" fill="none" stroke="#2f7fe0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="618" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><circle cx="700" cy="618" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><text x="216" y="623" text-anchor="end" font-size="14" fill="#eaeaea">A+ positive…  3</text><text x="712" y="623" text-anchor="start" font-size="13" fill="#eaeaea">A+ input</text><rect x="340" y="607" width="220" height="22" rx="11" fill="#2f7fe0" stroke="#2f7fe0" stroke-width="1.5"/><text x="450" y="623" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">3: A+ input</text><path d="M230 648.0H700" fill="none" stroke="#2f7fe0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230" cy="648" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><circle cx="700" cy="648" r="5" fill="#2f7fe0" stroke="#fff" stroke-width="1.5"/><text x="216" y="653" text-anchor="end" font-size="14" fill="#eaeaea">A− negative…  4</text><text x="712" y="653" text-anchor="start" font-size="13" fill="#eaeaea">A− input</text><rect x="340" y="637" width="220" height="22" rx="11" fill="#2f7fe0" stroke="#2f7fe0" stroke-width="1.5"/><text x="450" y="653" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">4: A− input</text></svg>
  </div>
  <figcaption>Check the board supplies before connecting a load cell. Shield goes to J3 too; a matching driver is needed to read it. Equipment is drawn as a typical unit, not a specific model.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Check the load cell</h3>
    <p>Read its data sheet: bridge resistance, rated excitation and wire functions. A three-wire half bridge needs an external combiner that this board does not have.</p>
  </li>
  <li class="xb-step">
    <h3>Wire the controller</h3>
    <p>With the power off, connect header G_F (J37) contacts 1, 2, 3, 4 and 10 to J1 contacts 1, 2, 3, 4 and 10: 3.3&nbsp;V, 5&nbsp;V, data on PB1, clock on PJ4 and ground. Leave contacts 5 to 9 and the chain socket unconnected. Check numbered continuity and the connector orientation first.</p>
    <p class="xb-expect">Check the rail positions on the Prime&rsquo;s physical header before powering; see the Prime header note in the electrical appendix. Check the available current of the 5&nbsp;V and 3.3&nbsp;V rails.</p>
  </li>
  <li class="xb-step">
    <h3>Check the board supplies first</h3>
    <p>Before connecting a load cell, measure the analogue supply at TP7 and the excitation node, and confirm the fault line TP12 is not asserted.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the load cell and read it</h3>
    <p>Join E+, E&minus;, A+, A&minus; and the shield to J3. A driver must read the 24 data bits and then send the gain-selection clock pulses. Smoothieware does not include such a driver.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Read a weight or force</td><td>None</td><td>No driver in Smoothieware</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

For custom firmware, start with channel A at gain 128 and the board's default rate of 10 samples per second. Verify that the clock idles low and wait for DOUT to fall before each read. Use an unloaded reading as the zero offset and a known load within the cell's rating to determine the conversion factor. Repeat the unloaded and loaded readings to check repeatability before relying on the result.

For a filament scale, tare the empty holder, then record the change in counts with a known mass placed where the spool bears on the holder. Divide the change in counts by the known mass to get counts per gram. After weighing the loaded spool, subtract the mass of the empty spool to estimate the filament remaining. Let the reading settle and keep feeder tension and cable pull off the scale while taking each measurement.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 170" role="img" aria-labelledby="xb-how-t">
    <title id="xb-how-t">The 5 volt supply passes a switch and a transistor to excite the load cell, whose differential signal passes protection to the HX711 and is read by the host over data and clock lines.</title>
    <g font-size="13" font-weight="700" text-anchor="middle" fill="#eaeaea">
      <rect x="20" y="55" width="150" height="60" rx="8" fill="#292929" stroke="#e0a877"/><text x="95" y="80">Supply switch</text><text x="95" y="100" font-weight="400" fill="#b3b3b3">U2, from 5 V</text>
      <rect x="230" y="55" width="150" height="60" rx="8" fill="#292929" stroke="#e0a877"/><text x="305" y="80">Q1</text><text x="305" y="100" font-weight="400" fill="#b3b3b3">excitation 4.3 V</text>
      <rect x="440" y="55" width="150" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="515" y="80">Load cell</text><text x="515" y="100" font-weight="400" fill="#b3b3b3">bridge on J3</text>
      <rect x="650" y="55" width="170" height="60" rx="8" fill="#292929" stroke="#6fe08a"/><text x="735" y="80">HX711</text><text x="735" y="100" font-weight="400" fill="#b3b3b3">24-bit converter</text>
      <rect x="870" y="55" width="110" height="60" rx="8" fill="#1f2226" stroke="#e4e4e4"/><text x="925" y="90">J1</text>
    </g>
    <g stroke-width="3" fill="none" stroke="#b3b3b3"><path d="M170 85H230"/><path d="M380 85H440"/><path d="M590 85H650"/><path d="M820 85H870"/></g>
  </svg>
  </div>
  <figcaption>Power flows to the load cell; the signal returns to the converter and out to the host.</figcaption>
</figure>
{:/nomarkdown}

The HX711 turns the small differential voltage of a bridge into a signed 24-bit number. When DOUT goes low, wait at least 0.1&nbsp;&micro;s before the first rising clock edge, then clock out 24 bits. The total number of pulses selects the **next** conversion. Send 25 for channel A at gain 128, 26 for channel B at gain 32, or 27 for channel A at gain 64. Keep clock highs between 0.2 and 50&nbsp;&micro;s and lows at least 0.2&nbsp;&micro;s. A high longer than 60&nbsp;&micro;s powers down the converter. Allow the output to settle after a change of channel or gain. [HX711 datasheet](https://cdn.sparkfun.com/assets/0/2/7/d/1/HX711_datasheet.pdf)

The data line is a single output, so a second HX711 cannot share it.

## Chaining and connector options {#connector-revision}

Each load-cell input has room for a 5.08 mm screw terminal or a matching 2.54 mm pin row behind it. Fit one connector per input. The red power light monitors the protected 5 V rail. The blue light follows DOUT low, which can occur when a conversion is ready and during a read. Each light has a rear disable link.

| Input | Screw terminal | Alternate pin row | Contact order |
| --- | --- | --- | --- |
| Channel A and excitation | J3 | J5 | EXC+, EXC−, A+, A−, SHIELD |
| Channel B | J4 | J6 | B+, B− |

Input pins 3 and 4 serve its own data and clock. Five normally connected links forward input pins 5–9 to chain pins 3–7 in order. Chain pins 8 and 9 are open.

The board has two 2.5 mm cable-tie holes beside the channel B terminal. Anchor the east-facing channel A cable to the enclosure, with enough slack to service its connector.

For a two-scale setup, the first converter would use PB1 for data and PJ4 for clock on the Prime TMC2660's G_F header. A second converter on its chain would use PA4 for data and PG0 for clock. The controller needs a custom driver that treats these as two independent channels. Check that those pins are available on the exact controller and that the host and ribbon can supply both boards.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Check</th></tr></thead>
  <tbody>
    <tr><td>No analogue supply</td><td>Measure TP6 and TP7; check TP12, the fault line, for an asserted fault.</td></tr>
    <tr><td>No excitation on J3</td><td>The 5&nbsp;V rail, the switch U2 and Q1; measure at TP7.</td></tr>
    <tr><td>Reading stuck</td><td>Clock held high too long (power-down), or an input outside the permitted common-mode range.</td></tr>
    <tr><td>Noisy reading</td><td>Cable length, shield connection (R12) and settling time after a channel change.</td></tr>
    <tr><td>Chain board silent</td><td>Check that J1 pins 5 and 6 reach J2 pins 3 and 4 through SJ5 and SJ6, and that the downstream driver uses the matching host pins.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Use the test points in the pinout to troubleshoot v17.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <caption>v17 revision indicators</caption>
  <thead><tr><th>Light</th><th>Lit means</th></tr></thead>
  <tbody>
    <tr><td>D21, red</td><td>The protected 5 V supply is present.</td></tr>
    <tr><td>D22, blue</td><td>DOUT is low, which can occur when data is ready or during a read.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}


Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/).

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/hx711-load-cell-amplifier/schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram.</td></tr>
    <tr><td><a href="/images/extensions/hx711-load-cell-amplifier/bom.csv">Parts list (CSV)</a></td><td>Every component with its value and footprint</td></tr>
    <tr><td><a href="/images/extensions/hx711-load-cell-amplifier/hx711-load-cell-amplifier-assembly-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page, at full resolution</td></tr>
    <tr><td><a href="/images/extensions/hx711-load-cell-amplifier/populated-isometric.png">Populated board render (PNG)</a></td><td>Isometric view showing component placement.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-hx711-load-cell-amplifier-mount-t">
  <title id="xb-hx711-load-cell-amplifier-mount-t">Mounting drawing of the hx711_load_cell_amplifier, component side: outline 60 by 48 millimetres with 4 mounting holes and 2 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="267.5" y="78.0" width="425.0" height="340.0" rx="0.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M267.5 56H692.5"/><path d="M267.5 50V62"/><path d="M692.5 50V62"/><path d="M718.5 78.0V418.0"/><path d="M712.5 78.0h12"/><path d="M712.5 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">60</text>
  <text x="730.5" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">48</text>
  <circle cx="267.5" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="255.5" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M209.5 104.0h30" fill="none"/><path d="M243.5 104.0l-8 -4v8z"/><path d="M209.5 104.0v30" fill="none"/><path d="M209.5 138.0l-4 -8h8z"/></g>
  <text x="247.5" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="205.5" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="295.8" cy="106.3" r="11.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M280.5 106.3h30.7M295.8 91.0v30.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="284.5" y="137.7" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  4.00, 4.00</text>
  <circle cx="650.0" cy="106.3" r="11.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M634.7 106.3h30.7M650.0 91.0v30.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="661.3" y="137.7" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  54.00, 4.00</text>
  <circle cx="295.8" cy="389.7" r="11.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M280.5 389.7h30.7M295.8 374.3v30.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="284.5" y="368.3" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  4.00, 44.00</text>
  <circle cx="650.0" cy="389.7" r="11.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M634.7 389.7h30.7M650.0 374.3v30.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="661.3" y="368.3" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  54.00, 44.00</text>
  <circle cx="430.4" cy="396.8" r="8.9" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="465.8" cy="396.8" r="8.9" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="448.1" y="378.9" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 60 × 48&nbsp;mm, square corners, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>
{:/nomarkdown}

The board is 60 × 48 mm. With the component side up, measure hole centres from the top-left corner, X increasing to the right and Y increasing down.

| Hole | X (mm) | Y (mm) |
| --- | ---: | ---: |
| M3, upper left | 4 | 4 |
| M3, upper right | 54 | 4 |
| M3, lower left | 4 | 44 |
| M3, lower right | 54 | 44 |
| Cable tie | 23 | 45 |
| Cable tie | 28 | 45 |

## Appendix: electrical specifications {#electrical}

A dash means no value is given.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Conditions</th></tr></thead>
  <tbody>
    <tr><td>Logic supply</td><td>J1 contact 1</td><td>—</td><td>3.3 V</td><td>—</td><td>Budget 2 mA</td></tr>
    <tr><td>Analogue supply</td><td>J1 contact 2</td><td>—</td><td>5 V</td><td>—</td><td>Budget 25 mA</td></tr>
    <tr><td>Excitation</td><td>J3 contact 1</td><td>—</td><td>4.29878 V</td><td>—</td><td>Calculated from the 20&nbsp;k&Omega; and 8.2&nbsp;k&Omega; feedback network</td></tr>
    <tr><td>Bridge resistance</td><td>Load cell</td><td>350 &Omega;</td><td>—</td><td>—</td><td>Minimum for the combined bridge</td></tr>
    <tr><td>Differential input</td><td>A and B inputs</td><td>—</td><td>&plusmn;0.5 &times; AVDD / gain</td><td>—</td><td>Converter data sheet; inputs must stay between AGND + 1.2&nbsp;V and AVDD &minus; 1.3&nbsp;V</td></tr>
    <tr><td>Clock high time</td><td>PD_SCK</td><td>0.2 &micro;s</td><td>—</td><td>50 &micro;s</td><td>Converter data sheet; above 60&nbsp;&micro;s the converter powers down</td></tr>
    <tr><td>Clock low time</td><td>PD_SCK</td><td>0.2 &micro;s</td><td>—</td><td>—</td><td>Converter data sheet</td></tr>
    <tr><td>Sample rate</td><td>HX711</td><td>—</td><td>10 per second</td><td>—</td><td>Default with SJ11 closed; 80 per second by strap, which needs settling after a change</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Prime header G_F (J37)

On the Prime, header G_F (J37) has 3.3&nbsp;V on contact 1, 5&nbsp;V on contact 2, PB1 on 3, PJ4 on 4 and ground on 10. Check the rail positions on the Prime&rsquo;s physical connector, and verify numbered continuity with the power removed. The header is unshrouded.

## Appendix: simulation {#simulation}

The v17 ngspice model used an ideal 1.25 V regulator reference and the schematic's 20 kΩ and 8.2 kΩ feedback resistors. It gave 4.299 V excitation and 12.28 mA in a 350 Ω bridge. A separate 5.5 V calculation with shorted LED models and both 3.3 kΩ resistors at 1% low drew 3.37 mA through the two indicator branches. These figures cover the bridge and the indicator resistors. Regulator headroom, transient behavior, protection and noise still need verification.

See all boards on the [extension boards](/extension-boards) page.

## Appendix: datasheets {#datasheets}

{::nomarkdown}
<figure class="xb-fig"><a href="/images/extensions/hx711-load-cell-amplifier/hx711.pdf"><img src="/images/extensions/hx711-load-cell-amplifier/hx711-datasheet-cover.png" alt="First page of the HX711 datasheet" loading="lazy" width="340"></a><figcaption><a href="/images/extensions/hx711-load-cell-amplifier/hx711.pdf">HX711 datasheet</a> · Avia Semiconductor · 9 pages.</figcaption></figure>
{:/nomarkdown}
