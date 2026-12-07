---
layout: default
title: "Leadshine-like external servo drivers"
description: "A three-phase servo drive on a TMC4671 and TMC6100 with current sensing, encoder and Hall inputs and a brake output: pinout, links and limits."
permalink: /extensions/leadshine-like-external-servo-drivers
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Motors</p>
    <span id="leadshine-like-external-servo-drivers"></span>
    <p class="xb-lead">A three-phase servo drive for a brushless motor. A Trinamic <a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc4671.pdf">TMC4671</a> performs the servo control and a <a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc6100.pdf">TMC6100</a> drives six power transistors, with current sensing, differential encoder and Hall inputs, a brake-resistor output and a 12 to 28&nbsp;V motor supply on a screw terminal or an XT30 plug. It is a complete drive architecture of its own, not an adapter for a commercial Leadshine drive, and Smoothieware has no setup support for it.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/leadshine-like-external-servo-drivers/servo-foc-diagram.png" alt="Top view of the servo driver board: a ten-contact socket at the top left, a yellow XT30 plug and a green two-way supply terminal on the left, the TMC4671 and TMC6100 chips and six transistors in the middle, a green four-way motor terminal on the right and a row of seven lights below it.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b><a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc4671.pdf">TMC4671</a> + <a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc6100.pdf">TMC6100</a></b><span>servo controller and gate driver</span></div>
  <div class="xb-stat"><b>12 to 28 V</b><span>XT30 or screw terminal, up to 9 A</span></div>
  <div class="xb-stat"><b>Encoder + Hall</b><span>differential ABZ and U, V, W</span></div>
  <div class="xb-stat"><b>Brake output</b><span>resistor at least 22 &Omega;, 47 W on the silk</span></div>
  <div class="xb-stat"><b>7 lights</b><span>in one labelled row</span></div>
  <div class="xb-stat"><b>102.5 × 77</b><span>millimetres, four M3 holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
Do not energize this board until its power stage has been independently checked. The silk marks the power parts hot and says no hot-plug. The link labelled STO is not a certified STO function. Never connect a braking resistor, or close the STO link, merely to suppress an unknown fault.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>A three-phase brushless servo drive with its own control chip, current sensing and feedback inputs</td></tr>
    <tr><td>Controller</td><td>Trinamic <a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc4671.pdf">TMC4671-LA</a> (U11) performing the servo control, with a <a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc6100.pdf">TMC6100-LA</a> (U2) gate driver</td></tr>
    <tr><td>Power stage</td><td>Six CSD18540Q5B transistors (Q2 to Q7), a brake transistor (Q9), two INA240A1D current-sense amplifiers (U3, U4)</td></tr>
    <tr><td>Motor supply</td><td>5&nbsp;mm screw terminal J2 and a horizontal XT30 plug J20 side by side; fit and use either one. The board reads VM 12 to 28&nbsp;V DC and up to 9&nbsp;A, no hot-plug.</td></tr>
    <tr><td>Brake</td><td>Connector J4 for a braking resistor between the supply and the switched brake node. The silk asks for at least 22&nbsp;&Omega; and 47&nbsp;W.</td></tr>
    <tr><td>Feedback</td><td>J5 for 5&nbsp;V differential encoder A, B and Z through an RS-422 receiver (AM26LV32, U12); J6 for Hall U, V and W</td></tr>
    <tr><td>Logic supply</td><td>An on-board 5&nbsp;V converter (LM5164, U16) or the host 5&nbsp;V, chosen by link JP1; a 3.3&nbsp;V regulator (U17)</td></tr>
    <tr><td>Input protection</td><td>A reverse-polarity transistor (Q1) with an ideal-diode controller (LM74700-Q1, U1), a SMBJ33A surge diode and an LTC4368-type stage</td></tr>
    <tr><td>Sockets and headers</td><td>One ten-contact socket J1, the encoder and Hall headers J5 and J6, an STO link J7 and a UART header J8</td></tr>
    <tr><td>Lights</td><td>One row on the right edge: 3.3&nbsp;V power and drive enable (green), motor supply live (yellow), latched fault, supply fault, over-voltage and reverse (red). Each has its own solder link on the back.</td></tr>
    <tr><td>Size</td><td>102.5 &times; 77&nbsp;mm with four M3 mounting holes in an irregular pattern; no fan mounting holes</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> for step, direction and enable; the drive chip is set up by a separate tool</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side. The mounting holes and most small parts are not marked.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/leadshine-like-external-servo-drivers/servo-foc-diagram.png" alt="Top view of the Leadshine-like external servo driver board with fifteen numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb xb-pl" href="#tour-1" style="left:12.4%;top:7%" aria-label="1: input socket">1<span class="xb-pop"><b>Input socket (J1)</b> — a ten-contact socket (Gadgeteer S) carrying enable, step, direction and four SPI lines from the host. <i>See the pinout.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-2" style="left:8.3%;top:37.3%" aria-label="2: motor supply terminal">2<span class="xb-pop"><b>Motor supply terminal (J2)</b> — a two-way 5&nbsp;mm screw terminal for 12 to 28&nbsp;V DC: contact 1 positive, contact 2 power ground. Use it or the XT30 plug. No hot-plug.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-3" style="left:14.5%;top:16.9%" aria-label="3: xt30 supply plug">3<span class="xb-pop"><b>XT30 supply plug (J20)</b> — the same motor supply on a horizontal XT30 plug: contact 1 power ground, contact 2 positive. Check the moulded + and &minus; of your cable.</span></a>
      <a class="xb-mk xb-pr" href="#tour-4" style="left:84.8%;top:66.6%" aria-label="4: motor terminal">4<span class="xb-pop"><b>Motor terminal (J3)</b> — a four-way screw terminal: contacts 1, 2 and 3 are the motor phases U, V and W, and contact 4 is the cable shield.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:53.3%;top:29.1%" aria-label="5: motion controller">5<span class="xb-pop"><b>Motion controller (U11)</b> — a Trinamic TMC4671 that performs the servo control. It needs motor, current-loop and encoder setup before step and direction mean anything.</span></a>
      <a class="xb-mk" href="#tour-6" style="left:52.8%;top:59%" aria-label="6: gate driver">6<span class="xb-pop"><b>Gate driver (U2)</b> — a Trinamic TMC6100 that drives the power transistors.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:41.8%;top:66.8%" aria-label="7: power transistors">7<span class="xb-pop"><b>Power transistors (Q2 to Q7)</b> — six CSD18540Q5B transistors, a high-side and a low-side pair for each of the three motor phases.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:34.8%;top:7%" aria-label="8: encoder connector">8<span class="xb-pop"><b>Encoder connector (J5)</b> — an eight-pin 2.54&nbsp;mm header for 5&nbsp;V differential A, B and Z feedback.</span></a>
      <a class="xb-mk xb-pb" href="#tour-9" style="left:57%;top:7%" aria-label="9: hall connector">9<span class="xb-pop"><b>Hall connector (J6)</b> — a five-pin 2.54&nbsp;mm header: 5&nbsp;V, ground and Hall U, V and W.</span></a>
      <a class="xb-mk xb-pl" href="#tour-10" style="left:7.2%;top:76.3%" aria-label="10: brake resistor connector">10<span class="xb-pop"><b>Brake resistor connector (J4)</b> — a two-pin 2.54&nbsp;mm connector for a braking resistor between the motor supply and the switched brake node.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-11" style="left:84.1%;top:5.4%" aria-label="11: sto link">11<span class="xb-pop"><b>STO link (J7)</b> — a two-pin header marked STO LINK = RUN. The label does not establish a certified STO function.</span></a>
      <a class="xb-mk xb-pb" href="#tour-12" style="left:26.7%;top:5.4%" aria-label="12: uart header">12<span class="xb-pop"><b>UART header (J8)</b> — a three-pin 3.3&nbsp;V header: ground, transmit and receive.</span></a>
      <a class="xb-mk xb-pb" href="#tour-13" style="left:72.7%;top:43%" aria-label="13: logic supply selector">13<span class="xb-pop"><b>Logic supply selector (JP1)</b> — a three-way solder link that selects the 5&nbsp;V logic source: the on-board converter or the host 5&nbsp;V.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-14" style="left:77.8%;top:31.1%" aria-label="14: logic supply inductor">14<span class="xb-pop"><b>Logic supply inductor (L1)</b> — a 47&nbsp;&micro;H inductor of the on-board 5&nbsp;V converter.</span></a>
      <a class="xb-mk xb-pr" href="#tour-15" style="left:94.5%;top:85.4%" aria-label="15: light row">15<span class="xb-pop"><b>Light row (D3 to D6 and three more)</b> — seven labelled lights, from the top: 3.3&nbsp;V power, motor supply live, drive enable, latched fault, supply fault, over-voltage and reverse.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Input socket (J1)</b> — a ten-contact socket (Gadgeteer S) carrying enable, step, direction and four SPI lines from the host. <i>See the pinout.</i></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Motor supply terminal (J2)</b> — a two-way 5&nbsp;mm screw terminal for 12 to 28&nbsp;V DC: contact 1 positive, contact 2 power ground. Use it or the XT30 plug. No hot-plug.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>XT30 supply plug (J20)</b> — the same motor supply on a horizontal XT30 plug: contact 1 power ground, contact 2 positive. Check the moulded + and &minus; of your cable.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Motor terminal (J3)</b> — a four-way screw terminal: contacts 1, 2 and 3 are the motor phases U, V and W, and contact 4 is the cable shield.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Motion controller (U11)</b> — a Trinamic <a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc4671.pdf">TMC4671</a> that performs the servo control. It needs motor, current-loop and encoder setup before step and direction mean anything.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Gate driver (U2)</b> — a Trinamic <a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc6100.pdf">TMC6100</a> that drives the power transistors.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Power transistors (Q2 to Q7)</b> — six CSD18540Q5B transistors, a high-side and a low-side pair for each of the three motor phases.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Encoder connector (J5)</b> — an eight-pin 2.54&nbsp;mm header for 5&nbsp;V differential A, B and Z feedback.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Hall connector (J6)</b> — a five-pin 2.54&nbsp;mm header: 5&nbsp;V, ground and Hall U, V and W.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Brake resistor connector (J4)</b> — a two-pin 2.54&nbsp;mm connector for a braking resistor between the motor supply and the switched brake node.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>STO link (J7)</b> — a two-pin header marked STO LINK = RUN. The label does not establish a certified STO function.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>UART header (J8)</b> — a three-pin 3.3&nbsp;V header: ground, transmit and receive.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Logic supply selector (JP1)</b> — a three-way solder link that selects the 5&nbsp;V logic source: the on-board converter or the host 5&nbsp;V.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Logic supply inductor (L1)</b> — a 47&nbsp;&micro;H inductor of the on-board 5&nbsp;V converter.</div></li>
    <li id="tour-15"><span class="xb-n">15</span><div><b>Light row (D3 to D6 and three more)</b> — seven labelled lights, from the top: 3.3&nbsp;V power, motor supply live, drive enable, latched fault, supply fault, over-voltage and reverse.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### J1: input socket

Contact 1 is at the lower left of the socket, next to the small arrow below it; the odd contacts are in the lower row.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Signal</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Host 3.3&nbsp;V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Host 5&nbsp;V; usable as the logic supply through JP1</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">ENABLE</span></td><td></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">STEP</span></td><td></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">DIR</span></td><td></td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">CS</span></td><td>SPI chip select</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">MOSI</span></td><td>SPI data to the controller</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">MISO</span></td><td>SPI data from the controller</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">SCK</span></td><td>SPI clock</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Power, motor and feedback connectors

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Connector</th><th>Contact</th><th>Function</th></tr></thead>
  <tbody>
    <tr><td rowspan="2">J2 motor supply (screw terminal)</td><td>1</td><td><span class="xb-pill xb-p-sig">VM</span> positive</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-gnd">PGND</span> power ground</td></tr>
    <tr><td rowspan="2">J20 motor supply (XT30)</td><td>1</td><td><span class="xb-pill xb-p-gnd">PGND</span> power ground</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-sig">VM</span> positive</td></tr>
    <tr><td rowspan="4">J3 motor</td><td>1</td><td><span class="xb-pill xb-p-sig">U</span> motor phase</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-sig">V</span> motor phase</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">W</span> motor phase</td></tr>
    <tr><td>4</td><td>Cable shield and protective earth</td></tr>
    <tr><td rowspan="2">J4 brake</td><td>1</td><td><span class="xb-pill xb-p-sig">VM</span> the motor supply</td></tr>
    <tr><td>2</td><td>The switched brake node</td></tr>
    <tr><td rowspan="5">J5 encoder</td><td>1</td><td><span class="xb-pill xb-p-5v">ENC 5 V</span></td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>3, 4</td><td>A positive, A negative</td></tr>
    <tr><td>5, 6</td><td>B positive, B negative</td></tr>
    <tr><td>7, 8</td><td>Z positive, Z negative</td></tr>
    <tr><td colspan="2">J6 Hall</td><td>1 encoder 5&nbsp;V, 2 ground, 3 Hall U, 4 Hall V, 5 Hall W</td></tr>
    <tr><td colspan="2">J7 STO link</td><td>1 the source, 2 the STO input; the silk marks the link RUN</td></tr>
    <tr><td colspan="2">J8 UART</td><td>1 ground, 2 transmit, 3 receive, at 3.3&nbsp;V</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

J2 and J20 are wired in parallel: connect only one supply. Check the supply polarity, phase order and feedback polarity before energizing anything.

### Solder links

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Effect</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>JP1</td><td>Logic 5&nbsp;V source: pad 1 the on-board converter, pad 3 the host 5&nbsp;V, to the common pad 2</td><td>Pads 1 and 2 bridged (on-board converter)</td></tr>
    <tr><td>JP2</td><td>Encoder supply enable (ENC_ON)</td><td>Bridged</td></tr>
    <tr><td>JP3</td><td>Bonds the cable shield to power ground (SHLD_BOND)</td><td>Open</td></tr>
    <tr><td>JP4</td><td>Cut to disable the motor supply light (D4)</td><td>Bridged</td></tr>
    <tr><td>JP5</td><td>Cut to disable the latched fault light (D6)</td><td>Bridged</td></tr>
    <tr><td>JP6</td><td>Cut to disable the drive enable light (D5)</td><td>Bridged</td></tr>
    <tr><td>JP7</td><td>Cut to disable the 3.3&nbsp;V light (D3)</td><td>Bridged</td></tr>
    <tr><td>JPF101, JPF102, JPF103</td><td>Cut to disable the supply fault, over-voltage and reverse lights</td><td>Bridged</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The light links (JP4 to JP7 and JPF101 to JPF103) are on the back of the board; the others are on the front. Motor bus, logic ground, shield and braking energy need a complete grounding plan before any bonding link is changed.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>A brushless motor</b><span>With known phase order, and an encoder, Hall sensors or both.</span></div>
  <div class="xb-card"><b>A motor supply</b><span>Current-limited, separate from the controller.</span></div>
  <div class="xb-card"><b>A braking resistor</b><span>At least 22&nbsp;&Omega; and 47&nbsp;W on the silk, if regeneration is expected.</span></div>
  <div class="xb-card"><b>A drive setup tool</b><span>Something that writes the <a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc4671.pdf">TMC4671</a> registers over the UART or SPI at every power-up; see Configuration.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Wiring">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 30 1300 1010" role="img" aria-labelledby="xb-servo-wire-t" style="min-width:56rem;max-height:none"><title id="xb-servo-wire-t">Wiring of the servo driver board on a Smoothieboard V2 Prime. Prime header G_E (J36) to the board input socket J1 by a ten-way ribbon, contact for contact: 1 3.3 V, 2 5 V, 3 enable (PE8), 4 step (PJ7), 5 direction (PJ8), 6 to 9 SPI chip select, data to the board, data from the board and clock, 10 ground. A current-limited 12 to 28 V DC motor supply to screw terminal J2: contact 1 positive, contact 2 power ground; the XT30 plug J20 (contact 1 power ground, contact 2 positive) can be used instead, never both. Motor terminal J3 to the brushless motor: contact 1 phase U, 2 phase V, 3 phase W, 4 cable shield. Brake connector J4 to a braking resistor of at least 22 ohm and 47 W: contact 1 VM, contact 2 the switched brake node. Encoder header J5 to the motor encoder: 1 5 V supply output, 2 ground, 3 A+, 4 A-, 5 B+, 6 B-, 7 Z+, 8 Z-. Hall header J6 to the motor Hall sensors: 1 5 V supply output, 2 ground, 3 Hall U, 4 Hall V, 5 Hall W. UART header J8 at 3.3 V to a drive setup tool on a 3.3 V serial adapter: contact 1 GND to the adapter ground, contact 2 UART_TXD_J (the board transmits) to the adapter RX, contact 3 UART_RXD_RAW (the board receives) to the adapter TX; the adapter supply pin stays unconnected. The STO link J7 is not wired in this figure.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="440" width="417.6" height="417.6"/><image href="/images/extensions/leadshine-like-external-servo-drivers/servo-foc-diagram.png" x="520" y="420" width="426.8" height="284.4"/><text x="218.8" y="428.0" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Smoothieboard V2 Prime</text><text x="739.6" y="732.4" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Servo driver board</text><path class="rib" d="M209.5 636.8L232.4 636.8L232.4 607.7L445.0 607.7L445.0 439.8L572.9 439.8" fill="none" stroke="#807f8f" stroke-width="12" stroke-linejoin="round"/><path d="M209.5 636.8L232.4 636.8L232.4 607.7L445.0 607.7L445.0 439.8L572.9 439.8" fill="none" stroke="#e6e2ea" stroke-width="7" stroke-linejoin="round"/><path d="M209.5 636.8L232.4 636.8L232.4 607.7L445.0 607.7L445.0 439.8L572.9 439.8" fill="none" stroke="#b55c59" stroke-width="1.4" stroke-linejoin="round"/><circle cx="209.5" cy="636.8" r="5" fill="#bc5552" stroke="#fff" stroke-width="2"/><circle cx="572.9" cy="439.8" r="5" fill="#bc5552" stroke="#fff" stroke-width="2"/><text x="20.0" y="382.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">Ten-way ribbon: Prime J36 (G_E) to J1,</text><text x="20.0" y="402.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">contact for contact, 1 to 1 … 10 to 10</text><g aria-label="Generic USB to 3.3 V serial adapter"><rect x="104" y="246" width="50" height="32" rx="3" fill="#b9bec3" stroke="#6b7177" stroke-width="2"/><rect x="112" y="254" width="34" height="16" rx="1" fill="#3a3f44"/><rect x="150" y="222" width="210" height="80" rx="4" fill="#24496b" stroke="#a9b4be" stroke-width="2"/><rect x="210" y="246" width="44" height="32" rx="2" fill="#1b1d20" stroke="#55595e"/><rect x="346" y="238.0" width="12" height="39.4" rx="1" fill="#1b1d20" stroke="#55595e"/><rect x="349.5" y="241.5" width="5" height="5" fill="#d9b25a"/><rect x="349.5" y="250.6" width="5" height="5" fill="#d9b25a"/><rect x="349.5" y="259.8" width="5" height="5" fill="#d9b25a"/><rect x="349.5" y="268.9" width="5" height="5" fill="#d9b25a"/></g><text x="235.0" y="188.0" font-size="18" font-weight="600" text-anchor="middle" fill="#eaeaea">Drive setup tool</text><text x="235.0" y="209.0" font-size="16" font-weight="500" text-anchor="middle" fill="#eaeaea">(3.3 V serial adapter)</text><text x="104.0" y="328.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">Adapter RX to board TXD, TX to RXD;</text><text x="104.0" y="348.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">leave its supply pin free</text><path class="w" d="M652.3 435.5L652.3 236.0L425.0 236.0L405.0 244.0L352.0 244.0" fill="none" stroke="#4fa8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="652.3" cy="435.5" r="3.5" fill="#4fa8a0" stroke="#fff" stroke-width="1.2"/><circle cx="352.0" cy="244.0" r="3.5" fill="#4fa8a0" stroke="#fff" stroke-width="1.2"/><text x="433.0" y="229.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">J8-3 UART_RXD_RAW (in)</text><path class="w" d="M643.1 435.5L643.1 268.0L425.0 268.0L405.0 253.1L352.0 253.1" fill="none" stroke="#d08a3a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="643.1" cy="435.5" r="3.5" fill="#d08a3a" stroke="#fff" stroke-width="1.2"/><circle cx="352.0" cy="253.1" r="3.5" fill="#d08a3a" stroke="#fff" stroke-width="1.2"/><text x="433.0" y="261.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">J8-2 UART_TXD_J (out)</text><path class="w" d="M634.0 435.5L634.0 300.0L425.0 300.0L405.0 262.3L352.0 262.3" fill="none" stroke="#9aa1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="634.0" cy="435.5" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><circle cx="352.0" cy="262.3" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><text x="433.0" y="293.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">J8-1 GND</text><path class="w" d="M668.7 439.9L668.7 80.0L992.0 80.0" fill="none" stroke="#c4533c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="668.7" cy="439.9" r="3.5" fill="#c4533c" stroke="#fff" stroke-width="1.2"/><text x="982.0" y="73.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">J5-1 5 V out</text><path class="w" d="M677.9 439.9L677.9 106.0L992.0 106.0" fill="none" stroke="#9aa1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="677.9" cy="439.9" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><text x="982.0" y="99.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">J5-2 GND</text><path class="w" d="M687.0 439.9L687.0 132.0L992.0 132.0" fill="none" stroke="#5f9a6b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="687.0" cy="439.9" r="3.5" fill="#5f9a6b" stroke="#fff" stroke-width="1.2"/><text x="982.0" y="125.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">J5-3 A+</text><path class="w" d="M696.1 439.9L696.1 158.0L992.0 158.0" fill="none" stroke="#5f9a6b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 5"/><circle cx="696.1" cy="439.9" r="3.5" fill="#5f9a6b" stroke="#fff" stroke-width="1.2"/><text x="982.0" y="151.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">J5-4 A−</text><path class="w" d="M705.3 439.9L705.3 184.0L992.0 184.0" fill="none" stroke="#4f7fc4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="705.3" cy="439.9" r="3.5" fill="#4f7fc4" stroke="#fff" stroke-width="1.2"/><text x="982.0" y="177.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">J5-5 B+</text><path class="w" d="M714.4 439.9L714.4 210.0L992.0 210.0" fill="none" stroke="#4f7fc4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 5"/><circle cx="714.4" cy="439.9" r="3.5" fill="#4f7fc4" stroke="#fff" stroke-width="1.2"/><text x="982.0" y="203.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">J5-6 B−</text><path class="w" d="M723.6 439.9L723.6 236.0L992.0 236.0" fill="none" stroke="#c9952e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="723.6" cy="439.9" r="3.5" fill="#c9952e" stroke="#fff" stroke-width="1.2"/><text x="982.0" y="229.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">J5-7 Z+</text><path class="w" d="M732.7 439.9L732.7 262.0L992.0 262.0" fill="none" stroke="#c9952e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 5"/><circle cx="732.7" cy="439.9" r="3.5" fill="#c9952e" stroke="#fff" stroke-width="1.2"/><text x="982.0" y="255.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">J5-8 Z−</text><path class="w" d="M763.4 439.9L763.4 302.0L992.0 302.0" fill="none" stroke="#c4533c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="763.4" cy="439.9" r="3.5" fill="#c4533c" stroke="#fff" stroke-width="1.2"/><text x="982.0" y="295.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">J6-1 5 V out</text><path class="w" d="M772.6 439.9L772.6 328.0L992.0 328.0" fill="none" stroke="#9aa1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="772.6" cy="439.9" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><text x="982.0" y="321.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">J6-2 GND</text><path class="w" d="M781.7 439.9L781.7 354.0L992.0 354.0" fill="none" stroke="#a7743f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="781.7" cy="439.9" r="3.5" fill="#a7743f" stroke="#fff" stroke-width="1.2"/><text x="982.0" y="347.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">J6-3 Hall U</text><path class="w" d="M790.9 439.9L790.9 380.0L992.0 380.0" fill="none" stroke="#8a6cc0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="790.9" cy="439.9" r="3.5" fill="#8a6cc0" stroke="#fff" stroke-width="1.2"/><text x="982.0" y="373.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">J6-4 Hall V</text><path class="w" d="M800.0 439.9L800.0 406.0L992.0 406.0" fill="none" stroke="#c9c9c9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="800.0" cy="439.9" r="3.5" fill="#c9c9c9" stroke="#fff" stroke-width="1.2"/><text x="982.0" y="399.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">J6-5 Hall W</text><text x="664.7" y="58.0" font-size="17" font-weight="700" text-anchor="start" fill="#eaeaea">J5 encoder</text><text x="759.4" y="284.0" font-size="17" font-weight="700" text-anchor="start" fill="#eaeaea">J6 Hall</text><rect x="992" y="70.0" width="20" height="202.0" rx="3" fill="#ede4cd" stroke="#7d756b" stroke-width="2"/><rect x="992" y="292.0" width="20" height="124.0" rx="3" fill="#ede4cd" stroke="#7d756b" stroke-width="2"/><path class="w" d="M881.8 609.4L912.0 609.4L924.0 621.0L1000.0 621.0" fill="none" stroke="#a7743f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="881.8" cy="609.4" r="3.5" fill="#a7743f" stroke="#fff" stroke-width="1.2"/><text x="990.0" y="614.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">1 U</text><path class="w" d="M881.8 591.1L912.0 591.1L924.0 595.0L1000.0 595.0" fill="none" stroke="#4f7fc4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="881.8" cy="591.1" r="3.5" fill="#4f7fc4" stroke="#fff" stroke-width="1.2"/><text x="990.0" y="588.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">2 V</text><path class="w" d="M881.8 572.9L912.0 572.9L924.0 569.0L1000.0 569.0" fill="none" stroke="#c9c9c9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="881.8" cy="572.9" r="3.5" fill="#c9c9c9" stroke="#fff" stroke-width="1.2"/><text x="990.0" y="562.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">3 W</text><path class="w" d="M881.8 554.6L912.0 554.6L924.0 543.0L1000.0 543.0" fill="none" stroke="#7aa33f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="881.8" cy="554.6" r="3.5" fill="#7aa33f" stroke="#fff" stroke-width="1.2"/><text x="990.0" y="536.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">4 shield</text><text x="990.0" y="509.0" font-size="17" font-weight="700" text-anchor="end" fill="#eaeaea">J3 motor</text><rect x="1000" y="534.0" width="16" height="96.0" rx="5" fill="#3a3d41" stroke="#8c9196" stroke-width="2"/><g aria-label="Brushless servo motor with rear encoder, a typical unit"><rect x="1094" y="330" width="162" height="90" rx="12" fill="#3b3f44" stroke="#8c9196" stroke-width="2"/><rect x="1120" y="352" width="110" height="30" rx="3" fill="#2a2d31" stroke="#6f757b"/><rect x="1080" y="420" width="190" height="240" rx="6" fill="#7f878f" stroke="#4d555c" stroke-width="2"/><path d="M1086 450.0H1264" stroke="#6a7279" stroke-width="3"/><path d="M1086 480.0H1264" stroke="#6a7279" stroke-width="3"/><path d="M1086 510.0H1264" stroke="#6a7279" stroke-width="3"/><path d="M1086 540.0H1264" stroke="#6a7279" stroke-width="3"/><path d="M1086 570.0H1264" stroke="#6a7279" stroke-width="3"/><path d="M1086 600.0H1264" stroke="#6a7279" stroke-width="3"/><path d="M1086 630.0H1264" stroke="#6a7279" stroke-width="3"/><rect x="1068" y="660" width="214" height="24" rx="3" fill="#a8b0b8" stroke="#59616a" stroke-width="2"/><rect x="1161.0" y="684" width="28" height="46" rx="3" fill="#c9cfd5" stroke="#6b737b" stroke-width="2"/></g><text x="1175.0" y="760.0" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Brushless servo motor</text><text x="1175.0" y="782.0" font-size="16" font-weight="500" text-anchor="middle" fill="#eaeaea">with encoder and Hall sensors</text><path class="cab" d="M1012.0 171.0L1205.0 171.0L1205.0 330.0" fill="none" stroke="#2b2e32" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M1012.0 171.0L1205.0 171.0L1205.0 330.0" fill="none" stroke="#5d636a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path class="cab" d="M1012.0 354.0L1145.0 354.0L1145.0 330.0" fill="none" stroke="#2b2e32" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M1012.0 354.0L1145.0 354.0L1145.0 330.0" fill="none" stroke="#5d636a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path class="cab" d="M1016.0 582.0L1080.0 582.0" fill="none" stroke="#2b2e32" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M1016.0 582.0L1080.0 582.0" fill="none" stroke="#5d636a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M555.6 526.0L478.0 526.0L478.0 905.0" fill="none" stroke="#c4533c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="555.6" cy="526.0" r="3.5" fill="#c4533c" stroke="#fff" stroke-width="1.2"/><path class="w" d="M555.6 544.3L498.0 544.3L498.0 905.0" fill="none" stroke="#9aa1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="555.6" cy="544.3" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><g aria-label="Generic DC power brick with a two-terminal output adapter, a typical unit"><rect x="460" y="893" width="58" height="26" rx="3" fill="#33443a" stroke="#99a49b"/><circle cx="478" cy="906" r="6" fill="#c46b55" stroke="#161616"/><circle cx="500" cy="906" r="6" fill="#b7bec4" stroke="#161616"/><rect x="150" y="877" width="230" height="60" rx="9" fill="#262626" stroke="#a2a2a2" stroke-width="2"/><path d="M160 887v40" stroke="#555" stroke-width="2"/><path d="M165 887v40" stroke="#555" stroke-width="2"/><path d="M170 887v40" stroke="#555" stroke-width="2"/><path d="M380 906H460" stroke="#a4a4a4" stroke-width="4"/><path d="M150 917H120q-8 0 -8 8v14" fill="none" stroke="#9a9a9a" stroke-width="4"/></g><text x="272.0" y="912.0" font-size="18" font-weight="500" text-anchor="middle" fill="#eaeaea">12–28 V DC</text><text x="478.0" y="941.0" font-size="18" font-weight="600" text-anchor="middle" fill="#eaeaea">+</text><text x="500.0" y="941.0" font-size="18" font-weight="600" text-anchor="middle" fill="#eaeaea">−</text><text x="20.0" y="975.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">Motor supply 12 to 28 V DC, current-limited, to J2: 1 +, 2 PGND.</text><text x="20.0" y="997.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">The XT30 plug J20 (1 PGND, 2 +) can be used instead; never both.</text><path class="w" d="M550.7 627.8L514.0 627.8L514.0 820.0L590.0 820.0" fill="none" stroke="#c9952e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="550.7" cy="627.8" r="3.5" fill="#c9952e" stroke="#fff" stroke-width="1.2"/><path class="w" d="M550.7 637.0L526.0 637.0L526.0 802.0L590.0 802.0" fill="none" stroke="#c4533c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="550.7" cy="637.0" r="3.5" fill="#c4533c" stroke="#fff" stroke-width="1.2"/><g aria-label="Aluminium-housed braking resistor, a typical unit"><rect x="590" y="786" width="16" height="50" rx="3" fill="#7a7f84" stroke="#4d5257"/><rect x="606" y="776" width="170" height="70" rx="5" fill="#c9a86a" stroke="#7d6a45" stroke-width="2"/><path d="M616 780v62" stroke="#a88b54" stroke-width="3"/><path d="M649 780v62" stroke="#a88b54" stroke-width="3"/><path d="M682 780v62" stroke="#a88b54" stroke-width="3"/><path d="M715 780v62" stroke="#a88b54" stroke-width="3"/><path d="M748 780v62" stroke="#a88b54" stroke-width="3"/><rect x="618" y="846" width="146" height="8" rx="2" fill="#b49660"/></g><text x="790.0" y="800.0" font-size="18" font-weight="600" text-anchor="start" fill="#eaeaea">Braking resistor</text><text x="790.0" y="822.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">at least 22 Ω, 47 W</text><text x="790.0" y="844.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">J4: 1 VM, 2 brake node</text></svg>
  </div>
  <figcaption>Switch the motor supply off while wiring. Prime header G_E (J36) drives J1 through a ten-way ribbon, contact for contact. The motor supply goes to J2, or to the XT30 plug J20 instead, never both; the motor phases and cable shield go to J3, the braking resistor to J4, the encoder to J5, the Hall sensors to J6, and a 3.3&nbsp;V serial adapter for the drive setup tool to J8. J5 contact 1 and J6 contact 1 are 5&nbsp;V supply outputs for the encoder and Hall sensors. J8 contacts are named from the board side: its TXD goes to the adapter RX and its RXD to the adapter TX. The STO link J7 is not wired here; see the pinout. Wire colours are for clarity only. The supply, motor, resistor and adapter are typical units, not specific models: follow the printing on your own parts.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Close the STO link</h3>
    <p>With all power off, fit a jumper on J7, or wire a normally closed contact between its two pins. The drive stays disabled while J7 is open. J7 is not a certified safe-torque-off function. Leave JP1 as delivered to make the 5&nbsp;V logic supply from the motor supply.</p>
  </li>
  <li class="xb-step">
    <h3>Wire the motor, sensors and brake resistor</h3>
    <p>Motor phases U, V and W to J3 contacts 1 to 3 and the cable shield to contact 4. Encoder to J5 and Hall sensors to J6; contact 1 of each is a 5&nbsp;V supply output for the sensor. Fit the braking resistor to J4. Secure the motor and leave its load disconnected.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the Prime and the setup adapter</h3>
    <p>Run a ten-way ribbon from header GE (J36) of the Prime to J1, contact for contact. Contact 2 is a 5&nbsp;V supply; the signals are 3.3&nbsp;V logic. Connect a 3.3&nbsp;V serial adapter to J8: ground to contact 1, adapter receive to contact 2, adapter transmit to contact 3.</p>
  </li>
  <li class="xb-step">
    <h3>Add the actuator to the configuration</h3>
    <p>Paste one of the blocks under <a href="#configuration">Configuration</a> into the Prime&rsquo;s configuration file and restart it.</p>
  </li>
  <li class="xb-step">
    <h3>Power the drive</h3>
    <p>Connect a current-limited 12 to 28&nbsp;V supply to J2 or J20, never both, and switch it on.</p>
    <p class="xb-expect">POWER 3V3 (green) and VM LIVE (yellow) light. The red fault lights stay off. If one lights, switch off and see Troubleshooting.</p>
  </li>
  <li class="xb-step">
    <h3>Set up the <a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc4671.pdf">TMC4671</a></h3>
    <p>Use your setup tool over J8 to enter the motor type, encoder, current limits and loops, set step and direction as the target position and write a non-zero STEP_WIDTH. Repeat this after every power-up.</p>
  </li>
  <li class="xb-step">
    <h3>Make a small move</h3>
    <p>Command a short, slow move of the configured axis.</p>
    <p class="xb-expect">DRV_EN (green) lights, and the motor turns by the amount given by your STEP_WIDTH and steps per millimetre.</p>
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

Smoothieware V2 can drive this board as an external step and direction axis. It cannot set up the <a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc4671.pdf">TMC4671</a> itself: a separate tool must configure the motor type, encoder, current loop and position loop over the UART header J8 or the SPI contacts of J1, again after every power-up. The step input moves nothing until that tool writes a non-zero STEP_WIDTH register, because its power-on value is 0. STEP_WIDTH also fixes how far one step moves the motor, so work out steps per millimetre from the value you write.

Connect header GE (J36) of the Prime to J1 contact for contact: enable is contact 3 (PE8), step is contact 4 (PJ7) and direction is contact 5 (PJ8). The enable input is active high and held off by a resistor until the controller drives it.

| You want | Module | Example |
| --- | --- | --- |
| Drive the Z axis | V2 external actuator | [1](#config-z) |
| Drive the fourth (A) axis or an extruder motor | V2 external actuator | [2](#config-a) |
| Add a fifth axis and keep the four on-board drivers | V2 external actuator | [3](#config-b) |

Use one block only: the three share the same pins. The <code>steps_per_mm</code> values are examples; use your own.

### 1. Z axis (actuator) {#config-z}

```ini
[actuator]
gamma.driver = external
gamma.step_pin = PJ7
gamma.dir_pin = PJ8
gamma.en_pin = PE8
gamma.steps_per_mm = 800
```

### 2. Fourth axis or extruder motor (actuator) {#config-a}

Keep your existing extruder or A axis settings and replace its actuator entries with these.

```ini
[actuator]
delta.driver = external
delta.step_pin = PJ7
delta.dir_pin = PJ8
delta.en_pin = PE8
delta.steps_per_mm = 400
```

### 3. Fifth axis (actuator) {#config-b}

Actuators are numbered in order, so the fourth one (<code>delta</code>) must also be configured.

```ini
[actuator]
epsilon.driver = external
epsilon.step_pin = PJ7
epsilon.dir_pin = PJ8
epsilon.en_pin = PE8
epsilon.steps_per_mm = 100
```

PE8, PJ7 and PJ8 must not be assigned to anything else; PJ8 is also a quadrature encoder input on the Prime. If the motor turns the wrong way, add <code>!</code> after the direction pin.

Smoothieware V2 cannot slave an external-driver axis to another axis, cannot set up the <a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc4671.pdf">TMC4671</a> and has no module for it. The Prime also has no header that copies the step signals of its on-board drivers, so this board cannot run in parallel with one of them. If you need any of this, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>. With six actuators in use, see <a href="/6axis">six axis machines</a>. These settings are for Smoothieware V2.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 170" role="img" aria-labelledby="xb-how-t">
    <title id="xb-how-t">The host signals on J1 reach the TMC4671, which drives the TMC6100 and six transistors to the motor on J3; the encoder, Hall sensors and current sensing feed back to the TMC4671; motor power enters at J2.</title>
    <g font-size="13" font-weight="700" text-anchor="middle" fill="#eaeaea">
      <rect x="10" y="55" width="130" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="75" y="80">J1 input</text><text x="75" y="100" font-weight="400" fill="#b3b3b3">step, dir, SPI</text>
      <rect x="190" y="55" width="150" height="60" rx="8" fill="#292929" stroke="#6fe08a"/><text x="265" y="80">TMC4671</text><text x="265" y="100" font-weight="400" fill="#b3b3b3">servo control</text>
      <rect x="390" y="55" width="140" height="60" rx="8" fill="#292929" stroke="#6fe08a"/><text x="460" y="80">TMC6100</text><text x="460" y="100" font-weight="400" fill="#b3b3b3">gate driver</text>
      <rect x="580" y="55" width="140" height="60" rx="8" fill="#292929" stroke="#6fe08a"/><text x="650" y="80">Q2 to Q7</text><text x="650" y="100" font-weight="400" fill="#b3b3b3">three phases</text>
      <rect x="770" y="55" width="100" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="820" y="80">J3</text><text x="820" y="100" font-weight="400" fill="#b3b3b3">motor</text>
      <rect x="900" y="55" width="90" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="945" y="80">J2</text><text x="945" y="100" font-weight="400" fill="#b3b3b3">supply</text>
    </g>
    <g stroke-width="3" fill="none" stroke="#b3b3b3"><path d="M140 85H190"/><path d="M340 85H390"/><path d="M530 85H580"/><path d="M720 85H770"/></g>
    <text x="500" y="150" font-size="12" text-anchor="middle" fill="#b3b3b3">Feedback from J5 (encoder), J6 (Hall) and the current-sense amplifiers returns to the TMC4671.</text>
  </svg>
  </div>
  <figcaption>The controller closes the servo loop on the board; the host only supplies the interface signals.</figcaption>
</figure>
{:/nomarkdown}

Differential encoder signals reach the controller through an RS-422 receiver, and two amplifiers sense the phase currents. A brake transistor (Q9) switches an external resistor across the supply so that regenerated energy has somewhere to go, and the silk adds that the supply must be able to sink what is left. The STO link is a local jumper only.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-green"></span>power 3V3 (D3)</th><th><span class="xb-led xb-led-amber"></span>VM live (D4)</th><th><span class="xb-led xb-led-green"></span>drive enable (D5)</th><th><span class="xb-led xb-led-red"></span>fault latched (D6)</th><th><span class="xb-led xb-led-red"></span>EF fault</th><th><span class="xb-led xb-led-red"></span>overvoltage</th><th><span class="xb-led xb-led-red"></span>reverse</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td colspan="7">One row down the right edge below the motor terminal, in this order from the top, each with its name printed beside it</td></tr>
    <tr><td>Lit means</td><td>The 3.3&nbsp;V supply is present</td><td>The motor supply is live</td><td>The drive is enabled</td><td>A fault is latched</td><td>The input protection reports a fault</td><td>The motor supply is too high</td><td>The supply is connected backwards (blinks)</td></tr>
    <tr><td>Disable it (back of board)</td><td>Cut JP7</td><td>Cut JP4</td><td>Cut JP6</td><td>Cut JP5</td><td>Cut JPF101</td><td>Cut JPF102</td><td>Cut JPF103</td></tr>
  </tbody>
</table></div>

<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>Nothing happens on step and direction</td><td>The <a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc4671.pdf">TMC4671</a> has not been set up since power-up, or STEP_WIDTH is still 0</td><td>Set its registers after every power-up, including a non-zero STEP_WIDTH; see Configuration.</td></tr>
    <tr><td>Latched fault light on</td><td>The drive has stopped on a fault</td><td>Check the motor wiring and phase order, the supply and the braking circuit. Do not close the STO link or connect a resistor merely to clear it.</td></tr>
    <tr><td>No encoder reading</td><td>The encoder is not powered or its signals do not arrive</td><td>Check the 5&nbsp;V on J5, JP2 (encoder enable) and the polarity of each differential pair.</td></tr>
    <tr><td>Everything dark with supply connected</td><td>No supply reaches the board logic</td><td>Check the polarity of J2 or J20, the logic 5&nbsp;V source link JP1 and the supply fault lights.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/).

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/leadshine-like-external-servo-drivers/servo-foc-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/leadshine-like-external-servo-drivers/servo-foc-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and footprint</td></tr>
    <tr><td><a href="/images/extensions/leadshine-like-external-servo-drivers/servo-foc-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page</td></tr>
    <tr><td><a href="/images/extensions/leadshine-like-external-servo-drivers/populated-top.png">3D view, top</a>, <a href="/images/extensions/leadshine-like-external-servo-drivers/populated-bottom.png">bottom</a></td><td>With the screw terminal fitted</td></tr>
    <tr><td><a href="/images/extensions/leadshine-like-external-servo-drivers/alternate-connector-top.png">3D view with the XT30 plug</a></td><td>The other supply connector fitted</td></tr>
    <tr><td><a href="/images/extensions/leadshine-like-external-servo-drivers/bare-top.png">Bare board</a></td><td>Without components</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

For drilling a mounting plate or designing an enclosure. Positions are hole centres, in millimetres, measured from the top-left corner with the board seen from the component side. The four holes do not form a rectangle, and the board has no holes for a fan.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-sv-mount-t">
  <title id="xb-sv-mount-t">Mounting drawing of the Leadshine-like external servo driver, component side: outline 102.5 by 77 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#b3b3b3">COMPONENT SIDE · millimetres</text>
  <rect x="253.7" y="78.0" width="452.6" height="340.0" rx="0.0" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/>
  <g stroke="#b3b3b3" stroke-width="1.2" fill="none"><path d="M253.7 56H706.3"/><path d="M253.7 50V62"/><path d="M706.3 50V62"/><path d="M732.3 78.0V418.0"/><path d="M726.3 78.0h12"/><path d="M726.3 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">102.5</text>
  <text x="744.3" y="253.0" font-size="15" font-weight="700" fill="#eaeaea">77</text>
  <circle cx="253.7" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="241.7" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M195.7 104.0h30" fill="none"/><path d="M229.7 104.0l-8 -4v8z"/><path d="M195.7 104.0v30" fill="none"/><path d="M195.7 138.0l-4 -8h8z"/></g>
  <text x="233.7" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="191.7" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="653.3" cy="91.2" r="7.1" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M642.2 91.2h22.1M653.3 80.2v22.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="660.4" y="118.3" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">1</tspan>  90.50, 3.00</text>
  <circle cx="344.2" cy="135.4" r="7.1" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M333.2 135.4h22.1M344.2 124.3v22.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="337.2" y="162.5" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">2</tspan>  20.50, 13.00</text>
  <circle cx="344.2" cy="312.0" r="7.1" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M333.2 312.0h22.1M344.2 301.0v22.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="337.2" y="295.0" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">3</tspan>  20.50, 53.00</text>
  <circle cx="653.3" cy="356.2" r="7.1" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M642.2 356.2h22.1M653.3 345.1v22.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="660.4" y="339.1" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">4</tspan>  90.50, 63.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#b3b3b3">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 102.5 × 77&nbsp;mm, square corners, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>90.50</td><td>3.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>20.50</td><td>13.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>20.50</td><td>53.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>90.50</td><td>63.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Every figure is a board silk value or a value from the parts list, as the last column says.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Motor supply</td><td>J2 or J20</td><td>12 V</td><td>—</td><td>28 V</td><td>Silk label</td></tr>
    <tr><td>Motor current</td><td>J3</td><td>—</td><td>—</td><td>9 A</td><td>Silk value (UP TO 28V DC 9A)</td></tr>
    <tr><td>Braking resistor</td><td>J4</td><td>22 &Omega;</td><td>—</td><td>—</td><td>Silk: at least 22&nbsp;&Omega; and at least 47&nbsp;W</td></tr>
    <tr><td>Surge diode</td><td>D1</td><td>—</td><td>SMBJ33A</td><td>—</td><td>Parts list</td></tr>
    <tr><td>Logic inductor</td><td>L1</td><td>—</td><td>47 &micro;H, 2.5 A</td><td>—</td><td>Parts list</td></tr>
    <tr><td>Logic supply from host</td><td>J1 contacts 1, 2</td><td>—</td><td>3.3 V, 5 V</td><td>—</td><td>Host supplies</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.

## Appendix: datasheets {#datasheets}

The first page of each Trinamic chip datasheet, with the full file one click away.

{::nomarkdown}
<div class="xb-cards">
<figure class="xb-card"><a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc4671.pdf"><img width="145" loading="lazy" src="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc4671-first-page.png" alt="First page of the TMC4671 datasheet"><b>TMC4671 datasheet</b></a><figcaption>Hardware field-oriented servo controller for BLDC and PMSM motors (U11). Trinamic, revision 2.00, 142 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc6100.pdf"><img width="145" loading="lazy" src="/images/extensions/leadshine-like-external-servo-drivers/datasheets/tmc6100-first-page.png" alt="First page of the TMC6100 datasheet"><b>TMC6100 datasheet</b></a><figcaption>Three-phase gate driver for six external MOSFETs (U2). Trinamic, revision 1.01, 41 pages.</figcaption></figure>
</div>
{:/nomarkdown}
