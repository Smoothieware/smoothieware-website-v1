---
layout: default
title: "Position feedback board"
description: "A counter board that reads a 5 V differential ABZ quadrature encoder over SPI, with a switched encoder supply: pinout, links and wiring."
permalink: /extensions/position-feedback-board
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Sensors</p>
    <span id="position-feedback-board"></span>
    <p class="xb-lead">Counts the pulses of a 5&nbsp;V differential incremental encoder (A, B and Z pairs) with an LS7366R counter that the controller reads over SPI, and powers the encoder through a switch that reports faults. It is not an adapter for magnetic absolute encoders, and Smoothieware has no driver for it.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#how-it-works">How it works</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/position-feedback-board/position-feedback-board-diagram.webp" alt="Top view of the position feedback board: two sockets along the top, a counter and a receiver chip in the middle and a nine-contact encoder connector along the bottom.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>LS7366R</b><span>SPI quadrature counter, 16&nbsp;MHz oscillator</span></div>
  <div class="xb-stat"><b>ABZ, RS-422</b><span>three differential pairs with a 120&nbsp;&Omega; termination link each</span></div>
  <div class="xb-stat"><b>5 V encoder</b><span>switched by a TPS2553 with a fault output; current limit between about 130 and 176&nbsp;mA</span></div>
  <div class="xb-stat"><b>4 lights</b><span>3.3&nbsp;V, encoder 5&nbsp;V, counter flag and power fault</span></div>
  <div class="xb-stat"><b>No driver</b><span>Smoothieware has no counter driver; the counter needs firmware to set it up and read it</span></div>
  <div class="xb-stat"><b>48 × 30</b><span>millimetres, four M3 mounting holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  This design and its host connection are not physically qualified. The hardware only counts; it does not compare the measured position with commanded motion and it does not stop an axis. Smoothieware has no counter driver or following-error handling. Check count rate, cable length, encoder current, shielding and count direction for your installation.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Measure axis position from one 5&nbsp;V differential incremental encoder, for following-error detection with suitable firmware</td></tr>
    <tr><td>Counter</td><td>LS7366R-S SPI quadrature counter with a 16&nbsp;MHz oscillator; its flag line and index input are wired to the host</td></tr>
    <tr><td>Receiver</td><td>AM26LV32 differential line receiver for the A, B and Z pairs; the Z receiver&rsquo;s inputs are reversed so the index reaches the counter active low</td></tr>
    <tr><td>Encoder supply</td><td>TPS2553 switch from the controller 5&nbsp;V with an adjustable limit (R4, 178&nbsp;k&Omega;); about 130&nbsp;mA minimum and 176&nbsp;mA maximum from the TPS2553 datasheet equations</td></tr>
    <tr><td>Termination</td><td>120&nbsp;&Omega; across each pair, selected by a 3-pad link per channel</td></tr>
    <tr><td>Shield</td><td>Reaches ground through 1&nbsp;M&Omega; in parallel with 10&nbsp;nF; link JPSH, open as delivered, bridges it directly</td></tr>
    <tr><td>Sockets</td><td>Two 10-contact Gadgeteer S sockets (input and chain), 1.27&nbsp;mm. Not for hot-plugging.</td></tr>
    <tr><td>Encoder connector</td><td>Molex KK 254, nine-contact vertical header J3</td></tr>
    <tr><td>Test points</td><td>Ten: 3.3&nbsp;V, 5&nbsp;V, encoder 5&nbsp;V, two grounds, flag, power fault and the receiver outputs (not drawn in the top view)</td></tr>
    <tr><td>Size</td><td>48 &times; 30&nbsp;mm with four M3 mounting holes on a 40 &times; 20&nbsp;mm rectangle</td></tr>
    <tr><td>Lights</td><td>One column: 3.3&nbsp;V (green), encoder 5&nbsp;V (red, the family colour for 5&nbsp;V), counter flag (blue) and encoder-power fault (red); each has a rear cut link</td></tr>
    <tr><td>Intended host</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a>; host connection unqualified and no Smoothieware counter driver</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The electrical figures are in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

<span id="compact-placement-draft"></span>

Leave clearance along both edges for the two host sockets and the differential encoder plug. Keep the underside accessible if you need to disable an indicator.

The numbers on the drawing match the list below it. The board is shown from the component side. The mounting holes are not marked; the test points and solder links are on the rear.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/position-feedback-board/position-feedback-board-diagram.webp" alt="Top view of the position feedback board with eleven numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:35.8%;top:19.3%" aria-label="1: Input socket S IN (J1)">1<span class="xb-pop"><b>Input socket S IN (J1)</b> — the Gadgeteer S socket to the controller: counter flag, encoder-power fault, chip select and the SPI lines. <i>See the pinout.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:64.2%;top:19.3%" aria-label="2: Chain socket S CHAIN (J2)">2<span class="xb-pop"><b>Chain socket S CHAIN (J2)</b> — a second S socket that passes the lines on. The seven chain links JP3 to JP9 join it to J1 and are bridged as delivered.</span></a>
      <a class="xb-mk" href="#tour-3" style="left:50.0%;top:86.2%" aria-label="3: Encoder connector (J3)">3<span class="xb-pop"><b>Encoder connector (J3)</b> — 9 contacts: encoder 5&nbsp;V, ground, the A, B and Z differential pairs and the shield. Contact 1 is at the left. <i>See the pinout.</i></span></a>
      <a class="xb-mk" href="#tour-4" style="left:29.2%;top:55.9%" aria-label="4: Counter (U1)">4<span class="xb-pop"><b>Counter (U1)</b> — an LS7366R-S SPI quadrature counter. The controller must set it up and read it over SPI.</span></a>
      <a class="xb-mk" href="#tour-5" style="left:47.8%;top:62.4%" aria-label="5: Differential receiver (U2)">5<span class="xb-pop"><b>Differential receiver (U2)</b> — an AM26LV32 receiver that turns the three encoder pairs into logic levels for the counter.</span></a>
      <a class="xb-mk xb-pl" href="#tour-6" style="left:10.2%;top:63.0%" aria-label="6: Encoder supply switch (U3)">6<span class="xb-pop"><b>Encoder supply switch (U3)</b> — a TPS2553 power switch that supplies the encoder 5&nbsp;V and reports an over-current fault. Its current limit is set by R4 (178&nbsp;k&Omega;).</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-7" style="left:17.2%;top:46.8%" aria-label="7: Oscillator (Y1)">7<span class="xb-pop"><b>Oscillator (Y1)</b> — the 16&nbsp;MHz oscillator that clocks the counter.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-8" style="left:82.0%;top:38.7%" aria-label="8: 3V3 light (D3)">8<span class="xb-pop"><b>3V3 light (D3)</b> — green: the 3.3&nbsp;V logic supply is present. Cut rear link JP12 to turn it off.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-9" style="left:82.0%;top:46.8%" aria-label="9: 5V light (D4)">9<span class="xb-pop"><b>5V light (D4)</b> — red, the family colour for 5&nbsp;V: the encoder supply is present. It is not a fault light. Cut JP13 to turn it off.</span></a>
      <a class="xb-mk xb-pr" href="#tour-10" style="left:82.0%;top:54.9%" aria-label="10: FLAG light (D1)">10<span class="xb-pop"><b>FLAG light (D1)</b> — blue: the counter&rsquo;s active-low flag line is low. Cut JP10 to turn it off.</span></a>
      <a class="xb-mk xb-pr" href="#tour-11" style="left:82.0%;top:63.0%" aria-label="11: FAULT light (D2)">11<span class="xb-pop"><b>FAULT light (D2)</b> — red: the encoder-power fault line is low. Cut JP11 to turn it off.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Input socket S IN (J1)</b> — the Gadgeteer S socket to the controller: counter flag, encoder-power fault, chip select and the SPI lines. <i>See the pinout.</i></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket S CHAIN (J2)</b> — a second S socket that passes the lines on. The seven chain links JP3 to JP9 join it to J1 and are bridged as delivered.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Encoder connector (J3)</b> — 9 contacts: encoder 5&nbsp;V, ground, the A, B and Z differential pairs and the shield. Contact 1 is at the left. <i>See the pinout.</i></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Counter (U1)</b> — an LS7366R-S SPI quadrature counter. The controller must set it up and read it over SPI.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Differential receiver (U2)</b> — an AM26LV32 receiver that turns the three encoder pairs into logic levels for the counter.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Encoder supply switch (U3)</b> — a TPS2553 power switch that supplies the encoder 5&nbsp;V and reports an over-current fault. Its current limit is set by R4 (178&nbsp;k&Omega;).</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Oscillator (Y1)</b> — the 16&nbsp;MHz oscillator that clocks the counter.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>3V3 light (D3)</b> — green: the 3.3&nbsp;V logic supply is present. Cut rear link JP12 to turn it off.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>5V light (D4)</b> — red, the family colour for 5&nbsp;V: the encoder supply is present. It is not a fault light. Cut JP13 to turn it off.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>FLAG light (D1)</b> — blue: the counter&rsquo;s active-low flag line is low. Cut JP10 to turn it off.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>FAULT light (D2)</b> — red: the encoder-power fault line is low. Cut JP11 to turn it off.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### J1: input socket (S IN)

Contact 1 is at the lower left of the socket in the tour (the arrow marks the lower row), contact 2 directly above it, and odd contacts are in the lower row.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Function</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Logic supply</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Input to the encoder supply switch</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">FLAG</span></td><td>Counter flag, output to the host</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">PWR_FLT</span></td><td>Encoder-power fault, active low, output to the host</td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">CS_ALT</span></td><td>Alternate chip select, input, used only when JPCS is set to 2&ndash;3</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">CS</span></td><td>Chip select, input (JPCS 1&ndash;2)</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">MOSI</span></td><td>Host data to the counter</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">MISO</span></td><td>Counter data to the host</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">SCK</span></td><td>Clock</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### J3: encoder connector

Contact 1 is at the left of the connector in the tour, marked 5V on the rear.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Function</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-5v">ENC 5 V</span></td><td>Switched encoder supply output</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Circuit ground</td></tr>
    <tr><td>3, 4</td><td><span class="xb-pill xb-p-sig">A+</span> <span class="xb-pill xb-p-sig">A&minus;</span></td><td>A channel differential pair</td></tr>
    <tr><td>5, 6</td><td><span class="xb-pill xb-p-sig">B+</span> <span class="xb-pill xb-p-sig">B&minus;</span></td><td>B channel differential pair</td></tr>
    <tr><td>7, 8</td><td><span class="xb-pill xb-p-sig">Z+</span> <span class="xb-pill xb-p-sig">Z&minus;</span></td><td>Z (index) differential pair</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-gnd">SHLD</span></td><td>Cable shield node</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Keep each pair together. The minus contacts are not ground. Take the pinout and colour code from the encoder&rsquo;s own data sheet, not from wire colours.

### Solder links

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Function</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>JPCS</td><td>1&ndash;2: chip select from J1 contact 6. 2&ndash;3: from contact 5.</td><td>1&ndash;2 bridged</td></tr>
    <tr><td>JPMA, JPMB, JPMZ</td><td>1&ndash;2: 120&nbsp;&Omega; termination across the pair. 2&ndash;3 (single-ended) connects the minus input to a reference node. That mode also needs R9, R10 and C8 fitted. Use differential encoders.</td><td>1&ndash;2 bridged</td></tr>
    <tr><td>JPSH</td><td>Bridges the shield node directly to ground</td><td>Open</td></tr>
    <tr><td>JP3 to JP9</td><td>Join the J1 contacts 3 to 9 to the chain socket J2</td><td>All bridged</td></tr>
    <tr><td>JP10, JP11</td><td>Cut to turn the FLAG and FAULT lights off</td><td>Bridged</td></tr>
    <tr><td>JP12, JP13</td><td>Cut to turn the 3V3 and 5V lights off</td><td>Bridged</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The delivered states are those of the design files; confirm them on the assembled board before changing a link. The links are on the rear.

To put two of these boards on one chain, give the second its own chip select: on it, cut JPCS 1&ndash;2 and bridge 2&ndash;3, so it answers to contact 5. The flag and fault lines stay shared. The fault line also drives each counter&rsquo;s count-enable input, so an encoder-supply fault on either board stops both counters until it clears, and counts are lost.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>A differential encoder</b><span>5&nbsp;V incremental ABZ with RS-422 style outputs; check its pinout, current and line drivers first.</span></div>
  <div class="xb-card"><b>A ten-way ribbon</b><span>To the controller: 3.3&nbsp;V, 5&nbsp;V, ground, chip select, MOSI, MISO and clock, plus flag and fault if wanted.</span></div>
  <div class="xb-card"><b>A driver</b><span>Firmware that sets up and reads the counter. None is supplied.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Wiring the board to the Prime and an encoder">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1320 1110" role="img" aria-labelledby="xb-pf-wire-t" style="min-width:56rem;max-height:none"><title id="xb-pf-wire-t">Wiring the position feedback board to a Smoothieboard V2 Prime and an encoder. A ten-way Gadgeteer ribbon joins Prime header G_E (J36) to the board input socket S IN (J1) contact for contact: 1 3.3 V, 2 5 V, 3 PE8 to the counter flag, 4 PJ7 to the encoder-power fault, 5 PJ8 to the alternate chip select (unused as delivered), 6 PD15 to chip select, 7 PB5 SPI1 MOSI, 8 PA6 SPI1 MISO, 9 PA5 SPI1 clock, 10 ground. The chain socket S CHAIN (J2) stays empty. A generic 5 V differential incremental encoder connects to ENCODER (J3): contact 1 encoder 5 V, 2 ground, 3 and 4 A+ and A−, 5 and 6 B+ and B−, 7 and 8 Z+ and Z−, each pair twisted together; contact 9, the shield, is left unconnected.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20" y="190" width="460" height="460"/><image href="{{ '/images/extensions/position-feedback-board/position-feedback-board-diagram.webp' | relative_url }}" x="600.0" y="190.0" width="600.0" height="379.6"/><text x="250.0" y="170.0" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Smoothieboard V2 Prime</text><text x="842.0" y="156.0" font-size="19" font-weight="600" text-anchor="start" fill="#eaeaea">Position feedback board</text><path class="rib" d="M239.8 406.8L540 406.8L540 120L814.8 120L814.8 264.1" fill="none" stroke="#807f8f" stroke-width="12" stroke-linejoin="round"/><path d="M239.8 406.8L540 406.8L540 120L814.8 120L814.8 264.1" fill="none" stroke="#e6e2ea" stroke-width="7" stroke-linejoin="round"/><path d="M239.8 406.8L540 406.8L540 120L814.8 120L814.8 264.1" fill="none" stroke="#b55c59" stroke-width="1.4" stroke-linejoin="round"/><circle cx="239.8" cy="406.8" r="3.5" fill="#bc5552" stroke="#fff" stroke-width="1.2"/><circle cx="814.8" cy="264.1" r="3.5" fill="#bc5552" stroke="#fff" stroke-width="1.2"/><circle cx="239.8" cy="406.8" r="18" fill="none" stroke="#ffcc33" stroke-width="2.5"/><rect x="734.3" y="225.7" width="161.5" height="78.0" rx="6" fill="none" stroke="#ffcc33" stroke-width="2.5"/><text x="560.0" y="70.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">Ten-way Gadgeteer ribbon, G_E to S IN (J1),</text><text x="560.0" y="92.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">contact 1 to 1 … 10 to 10</text><rect x="121.8" y="393.8" width="96.0" height="26" rx="2" fill="#16181b" fill-opacity=".85"/><text x="213.8" y="412.8" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">G_E (J36)</text><rect x="716.0" y="133.0" width="88.0" height="26" rx="2" fill="#16181b" fill-opacity=".85"/><text x="800.0" y="152.0" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">S IN (J1)</text><rect x="882.0" y="167.0" width="206.0" height="24" rx="2" fill="#16181b" fill-opacity=".85"/><text x="985.0" y="184.0" font-size="15" font-weight="700" text-anchor="middle" fill="#b3b3b3">S CHAIN (J2): leave empty</text><rect x="757.2" y="479.8" width="285.5" height="81.0" rx="6" fill="none" stroke="#ffcc33" stroke-width="2.5"/><rect x="626.0" y="567.8" width="126.0" height="26" rx="2" fill="#16181b" fill-opacity=".85"/><text x="748.0" y="586.8" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">ENCODER (J3)</text><path class="w" d="M778.1 520.3L778.1 600.0L700.0 650.0L700.0 706.0" fill="none" stroke="#e08a3c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M808.6 520.3L808.6 600.0L750.0 650.0L750.0 706.0" fill="none" stroke="#9aa1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M839.0 520.3L839.0 600.0L800.0 650.0L800.0 706.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M869.5 520.3L869.5 600.0L850.0 650.0L850.0 706.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M900.0 520.3L900.0 600.0L900.0 650.0L900.0 706.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M930.5 520.3L930.5 600.0L950.0 650.0L950.0 706.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M961.0 520.3L961.0 600.0L1000.0 650.0L1000.0 706.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M991.4 520.3L991.4 600.0L1050.0 650.0L1050.0 706.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M800.0 706.0C800.0 712.0 850.0 712.0 850.0 718.0C850.0 724.0 800.0 724.0 800.0 730.0C800.0 736.0 850.0 736.0 850.0 742.0C850.0 748.0 800.0 748.0 800.0 754.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M850.0 706.0C850.0 712.0 800.0 712.0 800.0 718.0C800.0 724.0 850.0 724.0 850.0 730.0C850.0 736.0 800.0 736.0 800.0 742.0C800.0 748.0 850.0 748.0 850.0 754.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M900.0 706.0C900.0 712.0 950.0 712.0 950.0 718.0C950.0 724.0 900.0 724.0 900.0 730.0C900.0 736.0 950.0 736.0 950.0 742.0C950.0 748.0 900.0 748.0 900.0 754.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M950.0 706.0C950.0 712.0 900.0 712.0 900.0 718.0C900.0 724.0 950.0 724.0 950.0 730.0C950.0 736.0 900.0 736.0 900.0 742.0C900.0 748.0 950.0 748.0 950.0 754.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M1000.0 706.0C1000.0 712.0 1050.0 712.0 1050.0 718.0C1050.0 724.0 1000.0 724.0 1000.0 730.0C1000.0 736.0 1050.0 736.0 1050.0 742.0C1050.0 748.0 1000.0 748.0 1000.0 754.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M1050.0 706.0C1050.0 712.0 1000.0 712.0 1000.0 718.0C1000.0 724.0 1050.0 724.0 1050.0 730.0C1050.0 736.0 1000.0 736.0 1000.0 742.0C1000.0 748.0 1050.0 748.0 1050.0 754.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M700.0 706.0L700.0 754.0" fill="none" stroke="#e08a3c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M750.0 706.0L750.0 754.0" fill="none" stroke="#9aa1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M700.0 754.0L700.0 762.0L882.0 812.0" fill="none" stroke="#e08a3c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M750.0 754.0L750.0 762.0L886.5 812.0" fill="none" stroke="#9aa1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M800.0 754.0L800.0 762.0L891.0 812.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M850.0 754.0L850.0 762.0L895.5 812.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M900.0 754.0L900.0 762.0L900.0 812.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M950.0 754.0L950.0 762.0L904.5 812.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M1000.0 754.0L1000.0 762.0L909.0 812.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M1050.0 754.0L1050.0 762.0L913.5 812.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M918.0 812.0L1100.0 762.0L1100.0 650.0L1021.9 600.0L1021.9 602.3" fill="none" stroke="#c9c9c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 6"/><circle cx="1021.9" cy="602.3" r="5" fill="#16181b" stroke="#c9c9c9" stroke-width="2"/><circle cx="778.1" cy="520.3" r="3.5" fill="#e08a3c" stroke="#fff" stroke-width="1.2"/><circle cx="808.6" cy="520.3" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><circle cx="839.0" cy="520.3" r="3.5" fill="#4c9be8" stroke="#fff" stroke-width="1.2"/><circle cx="869.5" cy="520.3" r="3.5" fill="#a9d2f5" stroke="#fff" stroke-width="1.2"/><circle cx="900.0" cy="520.3" r="3.5" fill="#4c9be8" stroke="#fff" stroke-width="1.2"/><circle cx="930.5" cy="520.3" r="3.5" fill="#a9d2f5" stroke="#fff" stroke-width="1.2"/><circle cx="961.0" cy="520.3" r="3.5" fill="#4c9be8" stroke="#fff" stroke-width="1.2"/><circle cx="991.4" cy="520.3" r="3.5" fill="#a9d2f5" stroke="#fff" stroke-width="1.2"/><rect x="769.1" y="569.0" width="18" height="20" rx="2" fill="#16181b" fill-opacity=".9"/><text x="778.1" y="584.0" font-size="14" font-weight="700" text-anchor="middle" fill="#ffcc33">1</text><rect x="799.6" y="569.0" width="18" height="20" rx="2" fill="#16181b" fill-opacity=".9"/><text x="808.6" y="584.0" font-size="14" font-weight="700" text-anchor="middle" fill="#ffcc33">2</text><rect x="830.0" y="569.0" width="18" height="20" rx="2" fill="#16181b" fill-opacity=".9"/><text x="839.0" y="584.0" font-size="14" font-weight="700" text-anchor="middle" fill="#ffcc33">3</text><rect x="860.5" y="569.0" width="18" height="20" rx="2" fill="#16181b" fill-opacity=".9"/><text x="869.5" y="584.0" font-size="14" font-weight="700" text-anchor="middle" fill="#ffcc33">4</text><rect x="891.0" y="569.0" width="18" height="20" rx="2" fill="#16181b" fill-opacity=".9"/><text x="900.0" y="584.0" font-size="14" font-weight="700" text-anchor="middle" fill="#ffcc33">5</text><rect x="921.5" y="569.0" width="18" height="20" rx="2" fill="#16181b" fill-opacity=".9"/><text x="930.5" y="584.0" font-size="14" font-weight="700" text-anchor="middle" fill="#ffcc33">6</text><rect x="952.0" y="569.0" width="18" height="20" rx="2" fill="#16181b" fill-opacity=".9"/><text x="961.0" y="584.0" font-size="14" font-weight="700" text-anchor="middle" fill="#ffcc33">7</text><rect x="982.4" y="569.0" width="18" height="20" rx="2" fill="#16181b" fill-opacity=".9"/><text x="991.4" y="584.0" font-size="14" font-weight="700" text-anchor="middle" fill="#ffcc33">8</text><rect x="1012.9" y="569.0" width="18" height="20" rx="2" fill="#16181b" fill-opacity=".9"/><text x="1021.9" y="584.0" font-size="14" font-weight="700" text-anchor="middle" fill="#ffcc33">9</text><rect x="681.6" y="666.0" width="36.8" height="22" rx="2" fill="#16181b" fill-opacity=".9"/><text x="700.0" y="682.0" font-size="15" font-weight="700" text-anchor="middle" fill="#eaeaea">5 V</text><rect x="731.6" y="666.0" width="36.8" height="22" rx="2" fill="#16181b" fill-opacity=".9"/><text x="750.0" y="682.0" font-size="15" font-weight="700" text-anchor="middle" fill="#eaeaea">GND</text><rect x="786.4" y="666.0" width="27.2" height="22" rx="2" fill="#16181b" fill-opacity=".9"/><text x="800.0" y="682.0" font-size="15" font-weight="700" text-anchor="middle" fill="#eaeaea">A+</text><rect x="836.4" y="666.0" width="27.2" height="22" rx="2" fill="#16181b" fill-opacity=".9"/><text x="850.0" y="682.0" font-size="15" font-weight="700" text-anchor="middle" fill="#eaeaea">A−</text><rect x="886.4" y="666.0" width="27.2" height="22" rx="2" fill="#16181b" fill-opacity=".9"/><text x="900.0" y="682.0" font-size="15" font-weight="700" text-anchor="middle" fill="#eaeaea">B+</text><rect x="936.4" y="666.0" width="27.2" height="22" rx="2" fill="#16181b" fill-opacity=".9"/><text x="950.0" y="682.0" font-size="15" font-weight="700" text-anchor="middle" fill="#eaeaea">B−</text><rect x="986.4" y="666.0" width="27.2" height="22" rx="2" fill="#16181b" fill-opacity=".9"/><text x="1000.0" y="682.0" font-size="15" font-weight="700" text-anchor="middle" fill="#eaeaea">Z+</text><rect x="1036.4" y="666.0" width="27.2" height="22" rx="2" fill="#16181b" fill-opacity=".9"/><text x="1050.0" y="682.0" font-size="15" font-weight="700" text-anchor="middle" fill="#eaeaea">Z−</text><rect x="1076.8" y="666.0" width="46.4" height="22" rx="2" fill="#16181b" fill-opacity=".9"/><text x="1100.0" y="682.0" font-size="15" font-weight="700" text-anchor="middle" fill="#eaeaea">SHLD</text><path d="M900.0 808.0L900.0 872.0" stroke="#2b2e32" stroke-width="44" stroke-linecap="round" fill="none"/><path d="M900.0 808.0L900.0 872.0" stroke="#5d636a" stroke-width="36" stroke-linecap="round" fill="none"/><g aria-label="Incremental encoder with differential outputs, a typical unit, not a specific model"><rect x="884.0" y="866.0" width="32" height="16" rx="3" fill="#2a2d31" stroke="#8c9196" stroke-width="2"/><rect x="810.0" y="880.0" width="180" height="104" rx="14" fill="#3b3f44" stroke="#8c9196" stroke-width="2"/><rect x="840.0" y="910.0" width="120" height="40" rx="3" fill="#2a2d31" stroke="#6f757b"/><path d="M850.0 924.0H950.0M850.0 936.0H920.0" stroke="#6f757b" stroke-width="3"/><rect x="790.0" y="984.0" width="220" height="16" rx="3" fill="#a8b0b8" stroke="#59616a" stroke-width="2"/><rect x="888.0" y="1000.0" width="24" height="40" rx="3" fill="#c9cfd5" stroke="#6b737b" stroke-width="2"/></g><text x="900.0" y="1070.0" font-size="18" font-weight="600" text-anchor="middle" fill="#eaeaea">Incremental encoder, 5 V, differential A, B, Z</text><text x="900.0" y="1092.0" font-size="16" font-weight="500" text-anchor="middle" fill="#b3b3b3">a typical unit, not a specific model</text><text x="1120.0" y="720.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">Twisted pairs:</text><text x="1120.0" y="742.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">A+ with A−, B+ with B−,</text><text x="1120.0" y="764.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">Z+ with Z−</text><text x="1120.0" y="604.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">SHLD (contact 9) stays</text><text x="1120.0" y="626.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">open until you have a</text><text x="1120.0" y="648.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">shield termination plan.</text><path class="w" d="M40.0 718.0L80.0 718.0" fill="none" stroke="#e08a3c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="94.0" y="724.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">ENC 5 V: switched encoder supply, contact 1</text><path class="w" d="M40.0 748.0L80.0 748.0" fill="none" stroke="#9aa1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="94.0" y="754.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">GND: circuit ground, contact 2</text><path class="w" d="M40.0 778.0L80.0 778.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="94.0" y="784.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">A+, B+, Z+: plus side of each pair</text><path class="w" d="M40.0 808.0L80.0 808.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="94.0" y="814.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">A−, B−, Z−: minus side of each pair (not ground)</text><path class="w" d="M40.0 838.0L80.0 838.0" fill="none" stroke="#c9c9c9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 6"/><text x="94.0" y="844.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">Cable shield: not connected in this drawing</text><text x="40.0" y="888.0" font-size="16" font-weight="500" text-anchor="start" fill="#b3b3b3">Leads are drawn by function. Take the pin order and</text><text x="40.0" y="910.0" font-size="16" font-weight="500" text-anchor="start" fill="#b3b3b3">colours from your encoder’s own datasheet.</text></svg>
  </div>
  <figcaption>All power off while wiring: the ribbon joins G_E (J36) on the Prime to S IN (J1) contact for contact, and the encoder&rsquo;s supply, ground and three twisted pairs go to ENCODER (J3); the shield stays unconnected. The Prime and the board are drawings; the encoder is a typical unit, not a specific model.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>G_E (J36) contact</th><th>Prime pin</th><th>S IN (J1) contact</th><th>Signal on this board</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>1</td><td>Logic supply</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>2</td><td>Input to the encoder supply switch; also passed to S CHAIN contact 2</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">PE8</span></td><td>3</td><td>FLAG: counter flag, output to the host</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">PJ7</span></td><td>4</td><td>PWR_FLT: encoder-power fault, active low, output to the host</td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">PJ8</span></td><td>5</td><td>CS_ALT: alternate chip select, not used with JPCS at 1&ndash;2 (as delivered)</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">PD15</span></td><td>6</td><td>CS: counter chip select</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">PB5</span></td><td>7</td><td>MOSI: SPI1 data to the counter</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">PA6</span></td><td>8</td><td>MISO: counter data to SPI1</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">PA5</span></td><td>9</td><td>SCK: SPI1 clock</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>10</td><td>Ground</td></tr>
  </tbody>
</table></div>

<div class="xb-tablewrap"><table>
  <thead><tr><th>ENCODER (J3) contact</th><th>Function</th><th>Encoder lead</th><th>Note</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-5v">ENC 5 V</span></td><td>Encoder supply +5 V</td><td>Switched by the board; check the encoder current first</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Encoder 0 V (ground)</td><td></td></tr>
    <tr><td>3, 4</td><td><span class="xb-pill xb-p-sig">A+</span> <span class="xb-pill xb-p-sig">A&minus;</span></td><td>A and A&minus; (also written A and /A)</td><td>One twisted pair</td></tr>
    <tr><td>5, 6</td><td><span class="xb-pill xb-p-sig">B+</span> <span class="xb-pill xb-p-sig">B&minus;</span></td><td>B and B&minus;</td><td>One twisted pair</td></tr>
    <tr><td>7, 8</td><td><span class="xb-pill xb-p-sig">Z+</span> <span class="xb-pill xb-p-sig">Z&minus;</span></td><td>Z (index) and Z&minus;</td><td>One twisted pair</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-gnd">SHLD</span></td><td>Cable shield</td><td>Leave open until you have a shield termination plan; JPSH is open as delivered</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The drawing shows the encoder leads by function. Match the pin order in your encoder’s datasheet; for a US Digital E5 the connector pins are in the [bench harness table](#bench-harness-for-a-us-digital-e5). Leave the shield contact open until you have a shield termination plan.

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Check the encoder</h3>
    <p>Check the encoder datasheet for 5&nbsp;V supply and differential ABZ outputs. Check its pinout and current draw against the supply switch limit. Before fitting the 120&nbsp;&Omega; termination, verify that the differential outputs can drive it. Keep single-ended outputs out of terminated mode.</p>
  </li>
  <li class="xb-step">
    <h3>Wire the controller</h3>
    <p>With the power off, connect header G_E (J36) to J1 contact for contact. Contacts 1, 2 and 10 are 3.3&nbsp;V, 5&nbsp;V and ground; 3 (PE8) receives the flag, 4 (PJ7) the power fault, 6 (PD15) is chip select and 7, 8, 9 are the SPI1 data and clock. Contact 5 (PJ8) stays unused with JPCS at 1&ndash;2. Leave J2 unconnected. Check numbered continuity and the connector orientation first.</p>
    <p class="xb-expect">With the controller powered and no encoder connected, the 3V3 and 5V lights are on and FAULT is off.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the encoder</h3>
    <p>With the power off, match J3 contacts 1 to 8 to the encoder by function, as in the second table above, keeping each pair together. Leave JPSH open unless your shield grounding arrangement calls for that bond.</p>
  </li>
  <li class="xb-step">
    <h3>Provide a driver</h3>
    <p>The driver has to initialise the counter, set up the index and filter, and read the count over SPI. Check that you have a driver that can do all three before relying on position feedback.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  If your intended use for this board is not fully supported by Smoothieware, or the firmware support or instructions here are incomplete or unclear, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>. Include the board name, firmware version and what you want to do.
</sl-alert>
{:/nomarkdown}

### Bench harness for a US Digital E5

Use an E5 with the **D differential output option**, an index channel and a resolution below 500 cycles per revolution. Check the order code and connector orientation before you make a cable for the bench test. [US Digital E5 pinout and electrical specifications](https://www.usdigital.com/products/e5/)

| Position-feedback J3 | E5 differential D connector |
| --- | --- |
| 1 · Encoder 5 V | 7 and 8 |
| 2 · Ground | 1 and 2 |
| 3 and 4 · A+ and A− | 6 and 5 |
| 5 and 6 · B+ and B− | 10 and 9 |
| 7 and 8 · Index+ and Index− | 4 and 3 |
| 9 · Cable shield | Bond the cable shield only where the installation calls for it |

The E5 specification gives 36 mA maximum unloaded current at this resolution. US Digital estimates about 60 mA more for three continuously terminated pairs. Treat the resulting 96 mA as an estimate. With the short bench cable and the board's existing 120 Ω terminations, measure startup and running current, confirm 4.5–5.5 V at the encoder, and verify clean A, B and index waveforms before attaching the motor. [US Digital E5 termination note](https://cdn.usdigital.com/assets/general/87_e5_datasheet_0.pdf)

Choose the encoder by both running current and startup current. For example, the Omron E6B2-CWZ1X datasheet specifies up to 160 mA in operation and lists a startup surge. The position-feedback board's switched output has no verified margin for that load. [Omron E6B2-C specifications](https://www.ia.omron.com/products/family/487/specification.html)

### Firmware support

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Read the axis position</td><td>None</td><td>No driver in Smoothieware</td></tr>
    <tr><td>Detect following error</td><td>None</td><td>Not in Smoothieware</td></tr>
    <tr><td>Use the encoder as a handwheel</td><td>Rotary encoder (V2)</td><td>Does not apply: that module reads direct A and B pins, not this counter</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Smoothieware does not have a driver for the LS7366R counter, so there is no configuration example to copy: no setting in the V2 configuration file reads this board. For firmware support, contact [wolf.arthur@gmail.com](mailto:wolf.arthur@gmail.com). A separate SPI host with an LS7366R driver can read the count for a bench check. Start with the motor supply disconnected. Turn the encoder by hand, confirm that the count changes in opposite directions, and check that the index produces one event per revolution. Following-error detection requires firmware that compares the count with commanded motion.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 170" role="img" aria-labelledby="xb-how-t">
    <title id="xb-how-t">The encoder A, B and Z pairs enter a differential receiver, whose outputs feed an SPI counter read by the host; a power switch supplies the encoder.</title>
    <g font-size="13" font-weight="700" text-anchor="middle" fill="#eaeaea">
      <rect x="20" y="55" width="150" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="95" y="80">Encoder</text><text x="95" y="100" font-weight="400" fill="#b3b3b3">A, B, Z pairs</text>
      <rect x="230" y="55" width="150" height="60" rx="8" fill="#292929" stroke="#e0a877"/><text x="305" y="80">120 &#937; links</text><text x="305" y="100" font-weight="400" fill="#b3b3b3">termination</text>
      <rect x="440" y="55" width="170" height="60" rx="8" fill="#292929" stroke="#6fe08a"/><text x="525" y="80">AM26LV32</text><text x="525" y="100" font-weight="400" fill="#b3b3b3">differential receiver</text>
      <rect x="670" y="55" width="150" height="60" rx="8" fill="#292929" stroke="#5fb3ff"/><text x="745" y="80">LS7366R</text><text x="745" y="100" font-weight="400" fill="#b3b3b3">counter, SPI</text>
      <rect x="870" y="55" width="110" height="60" rx="8" fill="#1f2226" stroke="#e4e4e4"/><text x="925" y="90">J1</text>
    </g>
    <g stroke-width="3" fill="none" stroke="#b3b3b3"><path d="M170 85H230"/><path d="M380 85H440"/><path d="M610 85H670"/><path d="M820 85H870"/></g>
  </svg>
  </div>
  <figcaption>The path from the encoder to the host socket. The encoder supply switch is a separate branch.</figcaption>
</figure>
{:/nomarkdown}

The receiver converts the three pairs to logic levels. Its A and B outputs go to the counter; the Z output goes to the counter&rsquo;s active-low index input. The 16&nbsp;MHz oscillator clocks the counter, and the controller sets it up and reads it over SPI. The TPS2553 switches the controller&rsquo;s 5&nbsp;V to the encoder. Its active-low fault line also reaches the counter&rsquo;s enable pin and J1 contact 4, and the counter&rsquo;s own flag reaches contact 3. These are status signals, not a motion shutdown.

The oscillator sets the counter timing; it does not by itself set a maximum count rate or cable length. The firmware must define index polarity, count direction, filtering and rollover. Check the count direction on your machine.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Check</th></tr></thead>
  <tbody>
    <tr><td>FAULT light on</td><td>The encoder is drawing more than the switch limit, or its supply is shorted.</td></tr>
    <tr><td>Encoder has no power</td><td>Measure the encoder 5&nbsp;V test point; check J1 contact 2 and the fault light.</td></tr>
    <tr><td>No counts</td><td>The counter needs a driver; check pair polarity, termination and that the encoder drives differentially.</td></tr>
    <tr><td>Counts in the wrong direction</td><td>Swap the pair polarity at the encoder or handle it in the driver.</td></tr>
    <tr><td>Chain board does not respond</td><td>Check that JP3 to JP9 are bridged.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-green"></span>3V3 (D3)</th><th><span class="xb-led xb-led-red"></span>5V (D4)</th><th><span class="xb-led xb-led-blue"></span>FLAG (D1)</th><th><span class="xb-led xb-led-red"></span>FAULT (D2)</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Right column, top</td><td>Right column, second</td><td>Right column, third</td><td>Right column, bottom</td></tr>
    <tr><td>Lit means</td><td>3.3&nbsp;V present</td><td>Encoder 5&nbsp;V present</td><td>The counter flag line is low</td><td>The encoder-power fault line is low</td></tr>
    <tr><td>Disable it</td><td>Cut JP12</td><td>Cut JP13</td><td>Cut JP10</td><td>Cut JP11</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/).

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/position-feedback-board/schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram.</td></tr>
    <tr><td><a href="/images/extensions/position-feedback-board/bom.csv">Parts list (CSV)</a></td><td>Every component with its value and footprint</td></tr>
    <tr><td><a href="/images/extensions/position-feedback-board/position-feedback-board-diagram.webp">Board drawing (WebP)</a></td><td>The top view used on this page, at full resolution</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-pf-mount-t">
  <title id="xb-pf-mount-t">Mounting drawing of the position feedback board, component side: outline 48 by 30 millimetres with 4 mounting holes and 2 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="208.0" y="78.0" width="544.0" height="340.0" rx="11.3" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M208.0 56H752.0"/><path d="M208.0 50V62"/><path d="M752.0 50V62"/><path d="M778.0 78.0V418.0"/><path d="M772.0 78.0h12"/><path d="M772.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">48</text>
  <text x="790.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">30</text>
  <circle cx="208.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="196.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M150.0 104.0h30" fill="none"/><path d="M184.0 104.0l-8 -4v8z"/><path d="M150.0 104.0v30" fill="none"/><path d="M150.0 138.0l-4 -8h8z"/></g>
  <text x="188.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="146.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="253.3" cy="134.7" r="18.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M231.2 134.7h44.3M253.3 112.5v44.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="235.2" y="172.8" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  4.00, 5.00</text>
  <circle cx="706.7" cy="134.7" r="18.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M684.5 134.7h44.3M706.7 112.5v44.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="724.8" y="172.8" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  44.00, 5.00</text>
  <circle cx="253.3" cy="361.3" r="18.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M231.2 361.3h44.3M253.3 339.2v44.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="235.2" y="333.2" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  4.00, 25.00</text>
  <circle cx="706.7" cy="361.3" r="18.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M684.5 361.3h44.3M706.7 339.2v44.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="724.8" y="333.2" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  44.00, 25.00</text>
  <circle cx="316.8" cy="372.7" r="14.2" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="643.2" cy="372.7" r="14.2" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="480.0" y="349.5" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 48 × 30&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>4.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>44.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>4.00</td><td>25.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>44.00</td><td>25.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>9.60</td><td>26.00</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>38.40</td><td>26.00</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Use a nylon washer under the screw head at the lower left hole (H3): a covered 3.3&nbsp;V track runs about 0.2&nbsp;mm inside the area of a metal M3 head.

## Appendix: electrical specifications {#electrical}

A dash means no value is given.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Conditions</th></tr></thead>
  <tbody>
    <tr><td>Logic supply</td><td>J1 contact 1</td><td>—</td><td>3.3 V</td><td>—</td><td>From the controller</td></tr>
    <tr><td>Encoder supply</td><td>J3 contact 1</td><td>—</td><td>5 V switched</td><td>176 mA</td><td>Datasheet equations with the 178&nbsp;k&Omega; R4; allow no more than 130&nbsp;mA for the encoder</td></tr>
    <tr><td>Termination</td><td>Per pair</td><td>—</td><td>120 &Omega;</td><td>—</td><td>R5 to R7, selected by JPMA, JPMB, JPMZ</td></tr>
    <tr><td>Shield</td><td>J3 contact 9</td><td>—</td><td>1 M&Omega; and 10 nF to ground</td><td>—</td><td>R8 and C7; JPSH open as delivered</td></tr>
    <tr><td>Oscillator</td><td>Y1</td><td>—</td><td>16 MHz</td><td>—</td><td>From the parts list</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Prime header G_E (J36)

Header G_E carries SPI1 where this board expects it: PB5 (MOSI) on contact 7, PA6 (MISO) on contact 8 and PA5 (clock) on contact 9. Header G_A has MOSI and MISO the other way round, so this board does not work there. Contact 5 of G_E (PJ8) is also the second input of the firmware&rsquo;s quadrature encoder module: do not use the alternate chip select if that input is in use. Check the rail positions on the Prime&rsquo;s physical connector and verify numbered continuity with the power removed; the header is unshrouded.

## Appendix: simulation {#simulation}

A differential-input model of the same input circuit (made on revision 34) applied an ideal 2 V signal across one enabled 120 Ω termination. It drew 16.7 mA and dissipated 33.3 mW in the resistor. The encoder must be able to drive the actual termination. This model leaves receiver common-mode limits, cable reflections, pair skew and maximum reliable count rate unverified.

See all boards on the [extension boards](/extension-boards) page.

## Appendix: datasheets {#datasheets}

{::nomarkdown}
<figure class="xb-fig"><a href="/images/extensions/position-feedback-board/ls7366r.pdf"><img src="/images/extensions/position-feedback-board/ls7366r-datasheet-cover.png" alt="First page of the LS7366R datasheet" loading="lazy" width="340"></a><figcaption><a href="/images/extensions/position-feedback-board/ls7366r.pdf">LS7366R datasheet</a> · LSI Computer Systems · 17 pages.</figcaption></figure>
<figure class="xb-fig"><a href="/images/extensions/position-feedback-board/am26lv32.pdf"><img src="/images/extensions/position-feedback-board/am26lv32-datasheet-cover.png" alt="First page of the AM26LV32 datasheet" loading="lazy" width="340"></a><figcaption><a href="/images/extensions/position-feedback-board/am26lv32.pdf">AM26LV32 datasheet</a> · Texas Instruments · 30 pages.</figcaption></figure>
{:/nomarkdown}
