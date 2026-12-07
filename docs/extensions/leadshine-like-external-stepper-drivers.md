---
layout: default
title: "Leadshine-like external stepper drivers"
description: "An isolated stepper power stage on a Trinamic TMC2590 with external transistors, a separate motor supply and SPI configuration: pinout, links, current setting and limits."
permalink: /extensions/leadshine-like-external-stepper-drivers
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Motors</p>
    <span id="leadshine-like-external-stepper-drivers"></span>
    <p class="xb-lead">An external stepper power stage built around a Trinamic <a href="/images/extensions/leadshine-like-external-stepper-drivers/datasheets/tmc2590.pdf">TMC2590</a> driving four <a href="/images/extensions/leadshine-like-external-stepper-drivers/datasheets/ao4611.pdf">AO4611</a> transistor packages, with the host signals separated from the motor side by digital isolators. It takes STEP, DIR, enable and SPI from the host and a separate 18 to 32&nbsp;V motor supply. It is a board of its own design, not a terminal adapter for any commercial drive with a similar name.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="{{ '/images/extensions/leadshine-like-external-stepper-drivers/leadshine-like-external-stepper-drivers-diagram.webp' | relative_url }}" alt="Top view of the Leadshine-like external stepper driver board: a ten-contact socket at the left, the driver chip and four transistor packages at the centre, a green four-way motor terminal at the right, a yellow XT30 plug and a green two-way supply terminal along the bottom edge, and five lights in a column at the lower right.">
    <figcaption>Top view, drawn from the board&rsquo;s design files; this is a drawing, not a photograph. It shows both supply connectors, J2 and the XT30 J20: only one is fitted, J2 by default.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>TMC2590</b><span>Trinamic driver with external transistors</span></div>
  <div class="xb-stat"><b>18 to 32 V</b><span>silk label, absolute maximum 36 V</span></div>
  <div class="xb-stat"><b>2.3 A RMS</b><span>silk maximum</span></div>
  <div class="xb-stat"><b>Isolated</b><span>functional isolation only</span></div>
  <div class="xb-stat"><b>5 lights</b><span>yellow, blue and three red</span></div>
  <div class="xb-stat"><b>72.4 × 68.5</b><span>millimetres, four M3 holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Do not energize this board. Its silk says the isolation is functional only. Do not join the host ground and the motor ground, switch the motor supply off before wiring the motor, and never hot-plug the supply or the motor. The supply must be able to absorb regenerated energy.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>An isolated, separately powered stepper channel driving one motor</td></tr>
    <tr><td>Driver</td><td>Trinamic <a href="/images/extensions/leadshine-like-external-stepper-drivers/datasheets/tmc2590.pdf">TMC2590</a>-TA (U1) with four <a href="/images/extensions/leadshine-like-external-stepper-drivers/datasheets/ao4611.pdf">AO4611</a> transistor packages (Q1 to Q4) and two 0.100&nbsp;&Omega; sense resistors (RS1, RS2)</td></tr>
    <tr><td>Isolation</td><td>An ISO7741 (U2) and an ISO7740 (U3) between the host and motor domains; functional isolation only. The host ground and motor ground are separate and must not be joined, for example by a USB lead or a shield.</td></tr>
    <tr><td>Motor supply</td><td>A 5&nbsp;mm screw terminal J2, or an XT30 plug J20 fitted in its place. The silk reads VM 18 to 32&nbsp;V DC, absolute maximum 36&nbsp;V, 2.3&nbsp;A RMS maximum motor current, no hot-plug. The board has no fuse: fit one in the supply lead.</td></tr>
    <tr><td>Input protection</td><td>A reverse-polarity transistor (Q5), a SMBJ36A surge diode and an LTC4368-type stage with fault, over-voltage and reverse lights</td></tr>
    <tr><td>Socket</td><td>One ten-contact socket, J1 (Gadgeteer S in). Contact 2 is not connected.</td></tr>
    <tr><td>Lights</td><td>Supply power (yellow), stall (blue); fault, over-voltage and reverse (red), in one column at the right edge, each with a cut link on the back</td></tr>
    <tr><td>Test points</td><td>Twelve, TP1 to TP12, for the supplies, the grounds and the control lines</td></tr>
    <tr><td>Size</td><td>72.4 &times; 68.5&nbsp;mm with four M3 mounting holes, three more holes for a 40&nbsp;mm fan and four cable-tie holes</td></tr>
    <tr><td>Motor connector</td><td>A 5&nbsp;mm screw terminal J3, with a row of four 2.54&nbsp;mm pins J4 wired in parallel behind it</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a></td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side. The holes and most small parts are not marked; the test points, solder links and input protection transistors are on the back.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="{{ '/images/extensions/leadshine-like-external-stepper-drivers/leadshine-like-external-stepper-drivers-diagram.webp' | relative_url }}" alt="Top view of the Leadshine-like external stepper driver board with sixteen numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb xb-pl" href="#tour-1" style="left:7.2%;top:30.5%" aria-label="1: input socket">1<span class="xb-pop"><b>Input socket (J1)</b> — a ten-contact socket (Gadgeteer S in) carrying enable, STEP, DIR and four SPI lines from the host. The host ground is separate from the motor ground. <i>See the pinout.</i></span></a>
      <a class="xb-mk" href="#tour-2" style="left:76.0%;top:90.3%" aria-label="2: motor supply screw terminal">2<span class="xb-pop"><b>Motor supply screw terminal (J2)</b> — a two-way 5&nbsp;mm screw terminal for the motor supply, 18 to 32&nbsp;V: positive on the left, negative on the right. No hot-plug.</span></a>
      <a class="xb-mk" href="#tour-3" style="left:58.0%;top:87.2%" aria-label="3: xt30 supply position">3<span class="xb-pop"><b>XT30 supply position (J20)</b> — an XT30 plug that can be fitted instead of J2, never both: negative on the left, positive on the right.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-4" style="left:93.4%;top:32.8%" aria-label="4: motor terminal">4<span class="xb-pop"><b>Motor terminal (J3)</b> — a four-way screw terminal whose wires enter from the board edge: coil A on the top two screws (A1, A2), coil B on the bottom two (B1, B2). Its contacts are numbered from the bottom: 1 B2, 2 B1, 3 A2, 4 A1.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-5" style="left:81.1%;top:30.7%" aria-label="5: parallel motor pins">5<span class="xb-pop"><b>Parallel motor pins (J4)</b> — four 2.54&nbsp;mm pins behind the terminal, wired to the same four coil contacts in the same order and numbered the same way; A1, A2, B1 and B2 are printed beside them.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:64.5%;top:30.5%" aria-label="6: driver chip">6<span class="xb-pop"><b>Driver chip (U1)</b> — a Trinamic TMC2590 stepper driver that controls the external transistor bridge, configured over SPI.</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:37.3%;top:22.0%" aria-label="7: digital isolator">7<span class="xb-pop"><b>Digital isolator (U2)</b> — an ISO7741 isolator carrying STEP, DIR, enable and the data output between the host and motor domains.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:37.3%;top:39.0%" aria-label="8: digital isolator">8<span class="xb-pop"><b>Digital isolator (U3)</b> — an ISO7740 isolator carrying the clock, data input and chip select. Functional isolation only.</span></a>
      <a class="xb-mk xb-pb" href="#tour-9" style="left:56.6%;top:12.8%" aria-label="9: bridge transistors">9<span class="xb-pop"><b>Bridge transistors (Q1 to Q4)</b> — four AO4611 complementary transistor packages around the chip that form the two H-bridges. The fan holes surround them.</span></a>
      <a class="xb-mk xb-pb" href="#tour-10" style="left:65.8%;top:48.2%" aria-label="10: sense resistors">10<span class="xb-pop"><b>Sense resistors (RS1, RS2)</b> — two 0.100&nbsp;&Omega; current-sense resistors, one for each coil.</span></a>
      <a class="xb-mk" href="#tour-11" style="left:31.0%;top:90.5%" aria-label="11: bulk capacitors">11<span class="xb-pop"><b>Bulk capacitors (C1, C2)</b> — two 220&nbsp;&micro;F, 63&nbsp;V electrolytic capacitors on the motor supply. The supply must be able to sink regenerated energy.</span></a>
      <a class="xb-mk xb-pr" href="#tour-12" style="left:94.7%;top:65.5%" aria-label="12: supply light">12<span class="xb-pop"><b>Supply light (D3)</b> — yellow, marked VM: the motor supply is present. Cut JP2 on the back to disable it.</span></a>
      <a class="xb-mk xb-pr" href="#tour-13" style="left:94.7%;top:70.5%" aria-label="13: stall light">13<span class="xb-pop"><b>Stall light (D4)</b> — blue, marked STALL: the driver stall output. Cut JP1 to disable it.</span></a>
      <a class="xb-mk xb-pr" href="#tour-14" style="left:94.7%;top:75.4%" aria-label="14: fault light">14<span class="xb-pop"><b>Fault light (DF102)</b> — red, marked FAULT: from the input protection stage. Cut JPF101 to disable it.</span></a>
      <a class="xb-mk xb-pr" href="#tour-15" style="left:94.7%;top:80.4%" aria-label="15: over-voltage light">15<span class="xb-pop"><b>Over-voltage light (DF103)</b> — red, marked OV: over-voltage at the input. Cut JPF102 to disable it.</span></a>
      <a class="xb-mk xb-pr" href="#tour-16" style="left:94.7%;top:85.4%" aria-label="16: reverse light">16<span class="xb-pop"><b>Reverse light (DF106)</b> — red, marked REV: the supply is connected the wrong way round. Cut JPF103 to disable it.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Input socket (J1)</b> — a ten-contact socket (Gadgeteer S in) carrying enable, STEP, DIR and four SPI lines from the host. The host ground is separate from the motor ground. <i>See the pinout.</i></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Motor supply screw terminal (J2)</b> — a two-way 5&nbsp;mm screw terminal for the motor supply, 18 to 32&nbsp;V: positive on the left, negative on the right. No hot-plug.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>XT30 supply position (J20)</b> — an XT30 plug that can be fitted instead of J2, never both: negative on the left, positive on the right.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Motor terminal (J3)</b> — a four-way screw terminal whose wires enter from the board edge: coil A on the top two screws (A1, A2), coil B on the bottom two (B1, B2). Its contacts are numbered from the bottom: 1 B2, 2 B1, 3 A2, 4 A1.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Parallel motor pins (J4)</b> — four 2.54&nbsp;mm pins behind the terminal, wired to the same four coil contacts in the same order and numbered the same way; A1, A2, B1 and B2 are printed beside them.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Driver chip (U1)</b> — a Trinamic <a href="/images/extensions/leadshine-like-external-stepper-drivers/datasheets/tmc2590.pdf">TMC2590</a> stepper driver that controls the external transistor bridge, configured over SPI.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Digital isolator (U2)</b> — an ISO7741 isolator carrying STEP, DIR, enable and the data output between the host and motor domains.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Digital isolator (U3)</b> — an ISO7740 isolator carrying the clock, data input and chip select. Functional isolation only.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Bridge transistors (Q1 to Q4)</b> — four <a href="/images/extensions/leadshine-like-external-stepper-drivers/datasheets/ao4611.pdf">AO4611</a> complementary transistor packages around the chip that form the two H-bridges. The fan holes surround them.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Sense resistors (RS1, RS2)</b> — two 0.100&nbsp;&Omega; current-sense resistors, one for each coil.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Bulk capacitors (C1, C2)</b> — two 220&nbsp;&micro;F, 63&nbsp;V electrolytic capacitors on the motor supply. The supply must be able to sink regenerated energy.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Supply light (D3)</b> — yellow, marked VM: the motor supply is present. Cut JP2 on the back to disable it.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Stall light (D4)</b> — blue, marked STALL: the driver stall output. Cut JP1 to disable it.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Fault light (DF102)</b> — red, marked FAULT: from the input protection stage. Cut JPF101 to disable it.</div></li>
    <li id="tour-15"><span class="xb-n">15</span><div><b>Over-voltage light (DF103)</b> — red, marked OV: over-voltage at the input. Cut JPF102 to disable it.</div></li>
    <li id="tour-16"><span class="xb-n">16</span><div><b>Reverse light (DF106)</b> — red, marked REV: the supply is connected the wrong way round. Cut JPF103 to disable it.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### J1: input socket

Contact 1 is at the bottom of the right-hand column of the socket, next to the small white dot; the odd contacts are in that column. The silk prints the contact list beside the socket.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Signal</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Host logic supply</td></tr>
    <tr><td>2</td><td>Not connected</td><td>Not a 5&nbsp;V supply input</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">ENABLE_N</span></td><td>Enable request, active low</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">STEP</span></td><td></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">DIR</span></td><td></td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">CS_N</span></td><td>SPI chip select, active low</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">MOSI</span></td><td>SPI data to the driver</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">MISO</span></td><td>SPI data from the driver; enabled only while chip select is low</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">SCK</span></td><td>SPI clock</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Host ground</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Power and motor connectors

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Signal</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>J2-1</td><td><span class="xb-pill xb-p-12v">VM</span></td><td>Motor supply positive, 18 to 32&nbsp;V; left screw of the supply terminal</td></tr>
    <tr><td>J2-2</td><td><span class="xb-pill xb-p-gnd">GND_M</span></td><td>Motor ground; right screw</td></tr>
    <tr><td>J20-1</td><td><span class="xb-pill xb-p-gnd">GND_M</span></td><td>XT30 alternative, not fitted by default: motor ground, left</td></tr>
    <tr><td>J20-2</td><td><span class="xb-pill xb-p-12v">VM</span></td><td>XT30 alternative: motor supply positive, right</td></tr>
    <tr><td>J3-4</td><td><span class="xb-pill xb-p-sig">A1</span></td><td>Coil A; top screw of the motor terminal</td></tr>
    <tr><td>J3-3</td><td><span class="xb-pill xb-p-sig">A2</span></td><td>Coil A</td></tr>
    <tr><td>J3-2</td><td><span class="xb-pill xb-p-sig">B1</span></td><td>Coil B</td></tr>
    <tr><td>J3-1</td><td><span class="xb-pill xb-p-sig">B2</span></td><td>Coil B; bottom screw</td></tr>
    <tr><td>J4-4 to J4-1</td><td>A1, A2, B1, B2</td><td>2.54&nbsp;mm pins wired in parallel with J3, same order and numbering, names printed beside them; not fitted by default</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Fit J2 or J20, never both.

Pair the motor coils with the power removed and connect each pair to J3 (or J4), never across the two coils.

### Solder links and test points

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Effect</th><th>Default</th></tr></thead>
  <tbody>
    <tr><td>JP1</td><td>Cut to disable the stall light (D4)</td><td>Bridged</td></tr>
    <tr><td>JP2</td><td>Cut to disable the supply power light (D3)</td><td>Bridged</td></tr>
    <tr><td>JPF101</td><td>Cut to disable the fault light</td><td>Bridged</td></tr>
    <tr><td>JPF102</td><td>Cut to disable the over-voltage light</td><td>Bridged</td></tr>
    <tr><td>JPF103</td><td>Cut to disable the reverse light</td><td>Bridged</td></tr>
  </tbody>
</table></div>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Test point</th><th>Signal</th><th>Domain</th></tr></thead>
  <tbody>
    <tr><td>TP1</td><td>+VM, the motor supply</td><td>Motor</td></tr>
    <tr><td>TP2, TP4</td><td>Motor ground</td><td>Motor</td></tr>
    <tr><td>TP3</td><td>+5V_M, the motor-side 5&nbsp;V</td><td>Motor</td></tr>
    <tr><td>TP5</td><td>SG_TST, the stall test output</td><td>Motor</td></tr>
    <tr><td>TP6, TP7, TP8</td><td>ENN, STEP and DIR at the driver</td><td>Motor</td></tr>
    <tr><td>TP9</td><td>+3V3</td><td>Host</td></tr>
    <tr><td>TP10</td><td>Host ground</td><td>Host</td></tr>
    <tr><td>TP11, TP12</td><td>Enable request and chip select as received</td><td>Host</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Take host-side measurements against the host ground and motor-side measurements against the motor ground; do not mix the two references.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>This board</b><span>The TMC2590 stepper power stage.</span></div>
  <div class="xb-card"><b>A stepper motor</b><span>With its coil pairs identified.</span></div>
  <div class="xb-card"><b>A motor supply</b><span>Regulated, current-limited, able to sink regenerated energy, separate from the controller.</span></div>
  <div class="xb-card"><b>Firmware with TMC2590 support</b><span>A build that includes the driver, and a free chip-select pin.</span></div>
  <div class="xb-card"><b>A ten-way Gadgeteer ribbon</b><span>From Prime header G_E (J36) to J1, contact for contact.</span></div>
  <div class="xb-card"><b>An inline fuse</b><span>In the positive motor supply lead. The board has none, and its design does not choose a rating.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

This is a real installation on a Smoothieboard V2 Prime with TMC2660 drivers: one ten-way ribbon carries every host signal, a separate supply feeds the motor side through a fuse, and the motor goes to J3. None of it has been tested on hardware yet; the board is not built.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Wiring">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1320 1020" role="img" aria-labelledby="xb-stp-wire-t" style="min-width:56rem;max-height:none"><title id="xb-stp-wire-t">Wiring of the stepper driver board on a Smoothieboard V2 Prime. A ten-way Gadgeteer ribbon joins Prime header G_E (J36) to the board input socket J1 contact for contact: 1 3.3 V, 2 5 V (not connected on the board), 3 PE8 to ENABLE_N, 4 PJ7 to STEP, 5 PJ8 to DIR, 6 PD15 to CS_N, 7 PB5 SPI data out to MOSI, 8 PA6 SPI data in from MISO, 9 PA5 SPI clock to SCK, 10 host ground. A separate 18 to 32 V DC supply feeds screw terminal J2 through an inline fuse in the positive lead: supply +V to J2 contact 1, supply -V to J2 contact 2. An XT30 lead to J20 (contact 1 negative, contact 2 positive) is the alternative, fitted instead of J2. The stepper motor goes to J3: coil A on the top two screws (A1 contact 4, A2 contact 3), coil B on the bottom two (B1 contact 2, B2 contact 1). The Prime keeps its own supply.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20" y="150" width="460" height="460"/><image href="{{ '/images/extensions/leadshine-like-external-stepper-drivers/leadshine-like-external-stepper-drivers-diagram.webp' | relative_url }}" x="620" y="150" width="400" height="379.3"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="470" y="660" width="380" height="204.9"/><image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="1075" y="175" width="230" height="139.8"/><text x="250.0" y="136.0" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Smoothieboard V2 Prime</text><text x="820.0" y="136.0" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Stepper driver board</text><text x="1190.0" y="340.8" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Stepper motor</text><text x="1190.0" y="362.8" font-size="16" font-weight="500" text-anchor="middle" fill="#eaeaea">two coils, four wires</text><path class="rib" d="M239.8 366.8L259.1 366.8L560 366.8L560 265.7L631.7 265.7" fill="none" stroke="#807f8f" stroke-width="12" stroke-linejoin="round"/><path d="M239.8 366.8L259.1 366.8L560 366.8L560 265.7L631.7 265.7" fill="none" stroke="#e6e2ea" stroke-width="7" stroke-linejoin="round"/><path d="M239.8 366.8L259.1 366.8L560 366.8L560 265.7L631.7 265.7" fill="none" stroke="#b55c59" stroke-width="1.4" stroke-linejoin="round"/><circle cx="239.8" cy="366.8" r="3.5" fill="#bc5552" stroke="#fff" stroke-width="1.2"/><circle cx="631.7" cy="265.7" r="3.5" fill="#bc5552" stroke="#fff" stroke-width="1.2"/><text x="440.0" y="70.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">Ten-way Gadgeteer ribbon, G_E to J1,</text><text x="440.0" y="92.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">contact 1 to 1 … 10 to 10</text><path d="M548 100L560 250" stroke="#b3b3b3" stroke-width="1.2" fill="none"/><rect x="121.8" y="353.8" width="96" height="26" rx="2" fill="#16181b" fill-opacity=".85"/><text x="213.8" y="372.8" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">G_E (J36)</text><text x="627.7" y="251.7" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">J1</text><text x="20.0" y="650.0" font-size="17" font-weight="700" text-anchor="start" fill="#eaeaea">Contact by contact (host side, 3.3 V logic)</text><text x="20.0" y="680.0" font-size="16" font-weight="700" text-anchor="start" fill="#b3b3b3">G_E</text><text x="68.0" y="680.0" font-size="16" font-weight="700" text-anchor="start" fill="#b3b3b3">Prime pin</text><text x="160.0" y="680.0" font-size="16" font-weight="700" text-anchor="start" fill="#b3b3b3">J1 signal</text><text x="260.0" y="680.0" font-size="16" font-weight="700" text-anchor="start" fill="#b3b3b3">Note</text><text x="30.0" y="706.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">1</text><text x="68.0" y="706.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">3.3 V</text><text x="160.0" y="706.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">3V3</text><text x="280.0" y="706.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">isolator supply</text><text x="30.0" y="731.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">2</text><text x="68.0" y="731.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">5 V</text><text x="160.0" y="731.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">–</text><text x="280.0" y="731.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">not connected</text><text x="30.0" y="756.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">3</text><text x="68.0" y="756.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PE8</text><text x="160.0" y="756.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">ENABLE_N</text><text x="280.0" y="756.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">low enables</text><text x="30.0" y="781.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">4</text><text x="68.0" y="781.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PJ7</text><text x="160.0" y="781.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">STEP</text><text x="280.0" y="781.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8"></text><text x="30.0" y="806.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">5</text><text x="68.0" y="806.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PJ8</text><text x="160.0" y="806.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">DIR</text><text x="280.0" y="806.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8"></text><text x="30.0" y="831.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">6</text><text x="68.0" y="831.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PD15</text><text x="160.0" y="831.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">CS_N</text><text x="280.0" y="831.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">chip select</text><text x="30.0" y="856.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">7</text><text x="68.0" y="856.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PB5</text><text x="160.0" y="856.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">MOSI</text><text x="280.0" y="856.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">SPI 0 data out</text><text x="30.0" y="881.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">8</text><text x="68.0" y="881.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PA6</text><text x="160.0" y="881.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">MISO</text><text x="280.0" y="881.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">SPI 0 data in</text><text x="30.0" y="906.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">9</text><text x="68.0" y="906.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PA5</text><text x="160.0" y="906.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">SCK</text><text x="280.0" y="906.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">SPI 0 clock</text><text x="30.0" y="931.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">10</text><text x="68.0" y="931.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">GND</text><text x="160.0" y="931.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">GND</text><text x="280.0" y="931.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">host ground</text><path class="w" d="M1004.8 233.5L1035.0 233.5L1035.0 228.2L1092.1 228.2" fill="none" stroke="#4fa8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1004.8" cy="233.5" r="3.5" fill="#4fa8a0" stroke="#fff" stroke-width="1.2"/><path class="w" d="M1004.8 260.8L1043.0 260.8L1043.0 237.2L1092.1 237.2" fill="none" stroke="#8fdcd2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1004.8" cy="260.8" r="3.5" fill="#8fdcd2" stroke="#fff" stroke-width="1.2"/><path class="w" d="M1004.8 288.1L1051.0 288.1L1051.0 246.3L1092.1 246.3" fill="none" stroke="#c9952e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1004.8" cy="288.1" r="3.5" fill="#c9952e" stroke="#fff" stroke-width="1.2"/><path class="w" d="M1004.8 315.4L1059.0 315.4L1059.0 255.3L1092.1 255.3" fill="none" stroke="#ecc77a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1004.8" cy="315.4" r="3.5" fill="#ecc77a" stroke="#fff" stroke-width="1.2"/><text x="1030.0" y="112.0" font-size="17" font-weight="700" text-anchor="start" fill="#ffcc33">J3 motor</text><text x="1030.0" y="134.0" font-size="16" font-weight="600" text-anchor="start" fill="#4fa8a0">4 A1, 3 A2: coil A</text><text x="1030.0" y="156.0" font-size="16" font-weight="600" text-anchor="start" fill="#c9952e">2 B1, 1 B2: coil B</text><path class="w" d="M688.1 839.1L688.1 894.9L910.2 894.9L910.2 523.3" fill="none" stroke="#c4533c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="w" d="M593.9 839.1L593.9 920.9L937.5 920.9L937.5 523.3" fill="none" stroke="#9aa1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="688.1" cy="839.1" r="3.5" fill="#c4533c" stroke="#fff" stroke-width="1.2"/><circle cx="593.9" cy="839.1" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><circle cx="910.2" cy="523.3" r="3.5" fill="#c4533c" stroke="#fff" stroke-width="1.2"/><circle cx="937.5" cy="523.3" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><g aria-label="Inline blade-fuse holder, a typical unit"><rect x="899.2" y="670.0" width="22" height="60" rx="6" fill="#2b2e32" stroke="#8c9196" stroke-width="2"/><rect x="903.2" y="688.0" width="14" height="24" rx="2" fill="#d9a441" stroke="#7d6a45"/></g><text x="952.2" y="694.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">Inline fuse</text><text x="952.2" y="714.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">the board has none</text><text x="902.2" y="543.3" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">J2</text><text x="945.5" y="543.3" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">1 +  2 −</text><text x="952.2" y="790.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">Motor supply, 18 to 32 V DC,</text><text x="952.2" y="812.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">separate from the Prime supply.</text><text x="952.2" y="834.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">+V to J2 contact 1 through</text><text x="952.2" y="856.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">the fuse, −V to J2 contact 2.</text><path class="w" d="M838.7 523.3L838.7 580.0" fill="none" stroke="#9aa1a6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 5"/><path class="w" d="M865.6 523.3L865.6 580.0" fill="none" stroke="#c4533c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 5"/><g aria-label="XT30 female lead plug, a typical unit"><rect x="830.1" y="580.0" width="44" height="22" rx="3" fill="#e6c229" stroke="#8a7414" stroke-width="2"/><path d="M844.1 602.0v26M860.1 602.0v26" stroke="#5d636a" stroke-width="4" stroke-dasharray="7 5"/></g><text x="820.1" y="590.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">or: XT30 lead to J20</text><text x="820.1" y="610.0" font-size="16" font-weight="500" text-anchor="end" fill="#eaeaea">1 −, 2 +; fitted instead of J2</text><text x="20.0" y="980.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">The Prime keeps its own supply, motor input VMOT included (not drawn).</text><text x="20.0" y="1004.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">Do not feed J2 from the Prime supply: its −V would join the host and motor grounds.</text></svg>
  </div>
  <figcaption>All power off while wiring. The ribbon joins G_E (J36) on the Prime to J1 on this board, contact 1 to contact 1. The motor supply has its own fuse because the board has none; the XT30 lead to J20 is the alternative to J2. The Prime, the board and the supply are drawings; the fuse holder and XT30 plug are simple symbols, not specific models.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>G_E (J36) contact</th><th>Prime pin</th><th>J1 contact</th><th>Signal on this board</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>1</td><td>3.3&nbsp;V for the host side of the isolators</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>2</td><td>Not connected on this board</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">PE8</span></td><td>3</td><td>ENABLE_N, low enables; a pull-up holds it disabled while undriven</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">PJ7</span></td><td>4</td><td>STEP</td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">PJ8</span></td><td>5</td><td>DIR</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">PD15</span></td><td>6</td><td>CS_N, chip select</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">PB5</span></td><td>7</td><td>MOSI, SPI channel 0 data out</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">PA6</span></td><td>8</td><td>MISO, SPI channel 0 data in</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">PA5</span></td><td>9</td><td>SCK, SPI channel 0 clock</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>10</td><td>Host ground only</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Sources: Prime contacts from the Smoothieboard V2 Prime (P11, TMC2660) design files; pin names and SPI channel 0 (hardware SPI1: PA5, PA6, PB5) from the SmoothieV2 firmware; board contacts from this board&rsquo;s v23 netlist. Do not use PJ8 for DIR if your configuration enables the rotary encoder, which claims PJ8.

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Wire the motor</h3>
    <p>Turn off all power. Identify the two coil pairs, then connect one pair to the top two screws of J3, printed A1 and A2 (contacts 4 and 3), and the other to the bottom two, B1 and B2 (contacts 2 and 1).</p>
  </li>
  <li class="xb-step">
    <h3>Connect the ribbon</h3>
    <p>Plug a ten-way Gadgeteer ribbon into G_E (J36) on the Prime and J1 on this board, contact 1 to contact 1. Check the orientation with the power off.</p>
    <p class="xb-expect">The host ground reaches this board only through contact 10. Nothing else may join it to the motor ground.</p>
  </li>
  <li class="xb-step">
    <h3>Wire the motor supply through a fuse</h3>
    <p>Run the positive lead of a separate 18 to 32&nbsp;V supply through an inline fuse to J2 contact 1, and its negative lead to J2 contact 2 (or use an XT30 lead on J20 instead). The design does not choose a fuse rating; pick one for your motor and wiring. Do not use the Prime&rsquo;s supply, whose negative is the host ground.</p>
    <p class="xb-expect">The Prime keeps its own supply, including its motor input: firmware refuses to enable any TMC driver while the Prime&rsquo;s own motor-voltage monitor reads below 6&nbsp;V.</p>
  </li>
  <li class="xb-step">
    <h3>Configure, then enable</h3>
    <p>Add one of the configurations below. Keep the external enable off while the driver is configured over SPI, and leave the motor unloaded for the first test.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>This board instead of an on-board driver, on a Prime with TMC2660 drivers</td><td>Actuator (tmc2590 driver type) and the tmc2590 section</td><td><a href="#config-replace">Example 1</a></td></tr>
    <tr><td>A fifth axis, or a second extruder</td><td>Actuator, a five-axis firmware build, and Extruder</td><td><a href="#config-fifth">Example 2</a></td></tr>
    <tr><td>A second motor driven with an axis, such as two Y motors</td><td>Actuator, <code>slaved_to</code></td><td><a href="#config-slave">Example 3</a>, Prime with TMC2590 drivers only</td></tr>
    <tr><td>The external enable line</td><td><a href="/switch">Switch</a>, one digital output</td><td><a href="#config-enable">Example 4</a></td></tr>
    <tr><td>Use with a Smoothieboard V1</td><td>None</td><td>Not supported: V1 firmware has no TMC2590 driver</td></tr>
    <tr><td>Supply and fault supervision</td><td>None</td><td>Not provided: nothing here is a fault interlock</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  Every example below was checked against the SmoothieV2 firmware source, not on a machine: the board has not been built. If you run one, or need a case that is not covered here, write to <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>.
</sl-alert>

This board needs the real TMC2590 driver, not the external driver type. The Prime firmware build includes it. All TMC2590 drivers share one SPI channel, set by `common.spi_channel`; it runs in mode 3 at 500&nbsp;kHz. The TMC2660 driver has its own channel setting, so on a Prime with TMC2660 drivers this board can use channel 0 on G_E while the on-board drivers keep channel 1.

The motor current entry is the sine peak in amps. With the 0.100&nbsp;&Omega; sense resistors, a 1.0&nbsp;A request gives a calculated peak of 0.973&nbsp;A (0.688&nbsp;A RMS), because the driver rounds to 32 current steps. The silk maximum of 2.3&nbsp;A RMS is a 3.25&nbsp;A peak, so the examples set `max_current = 3250` (milliamps), which clips higher requests. Merge each block into a working configuration and check that no other module uses the same pins. Examples 1 to 3 each also need the Switch of Example 4: without it the board’s pull-up keeps the power stage disabled.

### 1. Replace an on-board axis {#config-replace}

On a Prime with TMC2660 drivers, wired as in [Get started](#get-started). The X motor moves from the on-board driver to this board; the on-board X driver is no longer set up and its chip select stays high through its pull-up. Leave its motor output empty.

```ini
[actuator]
alpha.driver = tmc2590
alpha.step_pin = PJ7
alpha.dir_pin = PJ8
alpha.en_pin = nc
alpha.microsteps = 32
alpha.steps_per_mm = 80

[tmc2590]
common.spi_channel = 0
alpha.spi_cs_pin = PD15
alpha.sense_resistor = 100
alpha.max_current = 3250

[current control]
alpha.current = 1.0
```

### 2. A fifth axis or a second extruder {#config-fifth}

The default firmware has four motors. Build it with five, as described on the [six-axis page](/6axis): `rake axis=5 paxis=4` for a fifth axis, or `rake axis=5` for a second extruder. The fifth motor is `epsilon`; for it the firmware defaults to the external driver type and has no default pins, so every entry below is needed. Same wiring as Example 1, on a Prime with TMC2660 drivers.

```ini
[actuator]
epsilon.driver = tmc2590
epsilon.step_pin = PJ7
epsilon.dir_pin = PJ8
epsilon.en_pin = nc
epsilon.microsteps = 32
epsilon.steps_per_mm = 140

[tmc2590]
common.spi_channel = 0
epsilon.spi_cs_pin = PD15
epsilon.sense_resistor = 100
epsilon.max_current = 3250

[current control]
epsilon.current = 1.0
```

For a second extruder, add an extruder with tool number 1: the firmware gives the extruder with tool number N the motor after the first three plus N, which is `epsilon` here.

```ini
[extruder]
hotend2.enable = true
hotend2.tool_id = 1
hotend2.filament_diameter = 1.75
```

A sixth motor on a second board of this kind is not covered here; write if you need it.

### 3. A second motor for one axis {#config-slave}

Only on a Prime with TMC2590 drivers. A slaved motor must use the same driver type as its master, so it does not work on a Prime with TMC2660 drivers. It must also use the same microsteps, follow X, Y or Z, and be the last motor configured. Its current follows the master&rsquo;s current setting.

On that Prime, every TMC2590 shares SPI channel 1, the motor bus. Wire J1 to header G_A (J32) contact for contact: 1 3.3&nbsp;V, 3 PJ6 (enable), 4 PJ9 (STEP), 5 PJ10 (DIR), 6 PJ11 (chip select), 7 to 9 the motor bus, 10 ground. This allocation comes from the TMC2660 Prime design files; no TMC2590 Prime design files were available, and the published pin list swaps contacts 7 and 8 (data out, data in) compared with those files. Check each contact by continuity before connecting. PJ10 is also claimed by the rotary encoder.

```ini
[actuator]
delta.driver = tmc2590
delta.step_pin = PJ9
delta.dir_pin = PJ10
delta.en_pin = nc
delta.microsteps = 32
delta.slaved_to = beta

[tmc2590]
delta.spi_cs_pin = PJ11
delta.sense_resistor = 100
delta.max_current = 3250
```

`beta.microsteps` must also be 32. The on-board delta driver is then unused.

### 4. The external enable line {#config-enable}

The firmware enables a TMC driver over SPI and ignores the actuator enable pin. The board&rsquo;s ENABLE_N input is a second, hardware enable: a pull-up holds it disabled until the host drives it low. A Switch drives it from PE8 on G_E (use PJ6 on G_A for Example 3); the `!` inverts the pin so that &ldquo;on&rdquo; means low, enabled.

```ini
[switch]
external_enn.enable = true
external_enn.output_pin = PE8!
external_enn.output_type = digital
external_enn.input_on_command = M42
external_enn.input_off_command = M43
external_enn.subcode = 21
external_enn.startup_state = false
external_enn.halt_set_to = false
external_enn.ignore_on_halt = false
```

`M42.21` enables the board and `M43.21` disables it. Subcode 21 keeps these commands apart from any other switch that uses M42 or M43.

A slow bench check, after verifying the electrical side and the driver readback: send `M43.21` and `M18`, then `M17`, wait five seconds, send `M42.21`, wait five seconds, then `test pulse x 2` (about 20 seconds), and end with `M43.21` before `M18`. The pulses are five seconds high and five seconds low with the direction unchanged. With `microsteps = 32` that is two microsteps, a small fraction of a degree; check movement and direction on your machine.

### Not supported

- **Smoothieboard V1.** Its firmware has drivers for the TMC26X and DRV8711 only.
- **Parallel STEP and DIR from an on-board axis.** No Prime header carries the step signals of the on-board drivers, so this board cannot be driven in parallel with one; use `slaved_to` (Example 3) instead.
- **Supply supervision.** A handled halt turns the enable switch off, but boot, brownout, loss of the motor supply and stalled communication are not covered. Machine-level supervision has to be added and checked.

The firmware sets no SPI timing margin for the isolators and no explicit chip-select setup delay. Neither has been checked for this board; verify both on your hardware.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 170" role="img" aria-labelledby="xb-how-t">
    <title id="xb-how-t">Host signals on J1 cross two isolators to the TMC2590 driver, which switches four transistor packages that drive the two coils on J3; motor power enters at J2 through the input protection.</title>
    <g font-size="13" font-weight="700" text-anchor="middle" fill="#eaeaea">
      <rect x="10" y="55" width="130" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="75" y="80">J1 input</text><text x="75" y="100" font-weight="400" fill="#b3b3b3">host domain</text>
      <rect x="190" y="55" width="140" height="60" rx="8" fill="#292929" stroke="#5fb3ff"/><text x="260" y="80">Isolators</text><text x="260" y="100" font-weight="400" fill="#b3b3b3">U2 and U3</text>
      <rect x="380" y="55" width="140" height="60" rx="8" fill="#292929" stroke="#6fe08a"/><text x="450" y="80">TMC2590</text><text x="450" y="100" font-weight="400" fill="#b3b3b3">SPI configured</text>
      <rect x="570" y="55" width="140" height="60" rx="8" fill="#292929" stroke="#6fe08a"/><text x="640" y="80">Q1 to Q4</text><text x="640" y="100" font-weight="400" fill="#b3b3b3">to J3 coils</text>
      <rect x="760" y="55" width="130" height="60" rx="8" fill="#292929" stroke="#5fb3ff"/><text x="825" y="80">Protection</text><text x="825" y="100" font-weight="400" fill="#b3b3b3">Q5, D1, LTC4368</text>
      <rect x="930" y="55" width="60" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="960" y="90">J2</text>
    </g>
    <g stroke-width="3" fill="none" stroke="#b3b3b3"><path d="M140 85H190"/><path d="M330 85H380"/><path d="M520 85H570"/><path d="M760 85H710"/><path d="M930 85H890"/></g>
  </svg>
  </div>
  <figcaption>Host signals cross the isolators; the motor supply enters separately on J2 and reaches the bridge after the protection stage.</figcaption>
</figure>
{:/nomarkdown}

A small inverter turns chip select into the output enable of the data-return isolator, so the data return is driven only while chip select is low. Software enabling of the chopper and the separate external enable line are different things; neither replaces the other.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-yellow"></span>VM power (D3)</th><th><span class="xb-led xb-led-blue"></span>Stall (D4)</th><th><span class="xb-led xb-led-red"></span>Fault</th><th><span class="xb-led xb-led-red"></span>Over-voltage</th><th><span class="xb-led xb-led-red"></span>Reverse</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Right edge, top of the column</td><td>Right edge, second</td><td>Right edge, third (FAULT)</td><td>Right edge, fourth (OV)</td><td>Right edge, bottom (REV)</td></tr>
    <tr><td>Lit means</td><td>The motor supply is present</td><td>The driver reports a stall (SG)</td><td>The protection stage reports a fault</td><td>The protection stage reports over-voltage</td><td>The supply is connected the wrong way round (it blinks)</td></tr>
    <tr><td>Disable it</td><td>Cut JP2</td><td>Cut JP1</td><td>Cut JPF101</td><td>Cut JPF102</td><td>Cut JPF103</td></tr>
  </tbody>
</table></div>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Check</th></tr></thead>
  <tbody>
    <tr><td>Firmware reports the motor supply absent</td><td>The Prime&rsquo;s own motor-voltage monitor must be finite and at least 6&nbsp;V; stop rather than toggling the external enable.</td></tr>
    <tr><td>Driver does not respond to SPI</td><td>The firmware build includes the TMC driver, the SPI channel and chip-select pin are right, 3.3&nbsp;V is present on TP9, and the data return reaches J1 contact 8.</td></tr>
    <tr><td>Motor does not turn</td><td>The external enable level at TP6, STEP at TP7, the supply at TP1 and the coil wiring.</td></tr>
    <tr><td>Current differs from the request</td><td>The firmware rounds the current scale; see Configuration.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/).

{% include _includes/stepper-driver-board-comparison.html %}

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="{{ '/images/extensions/leadshine-like-external-stepper-drivers/leadshine-like-external-stepper-drivers-schematic.pdf' | relative_url }}">Schematic (PDF)</a></td><td>The complete circuit diagram.</td></tr>
    <tr><td><a href="{{ '/images/extensions/leadshine-like-external-stepper-drivers/leadshine-like-external-stepper-drivers-bom.csv' | relative_url }}">Parts list (CSV)</a></td><td>Every component with its value and footprint</td></tr>
    <tr><td><a href="{{ '/images/extensions/leadshine-like-external-stepper-drivers/leadshine-like-external-stepper-drivers-diagram.webp' | relative_url }}">Board drawing (WebP)</a></td><td>The top view used on this page, at full resolution</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

For drilling a mounting plate or designing an enclosure. Positions are hole centres, in millimetres, measured from the top-left corner with the board seen from the component side.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-ls-mount-mount-t">
  <title id="xb-ls-mount-mount-t">Mounting drawing of the Leadshine-like external stepper driver board, component side: outline 72.4 by 68.5 millimetres with four mounting holes, three fan holes and 4 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="300.3" y="78.0" width="359.4" height="340.0" rx="0.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M300.3 56H659.7"/><path d="M300.3 50V62"/><path d="M659.7 50V62"/><path d="M685.7 78.0V418.0"/><path d="M679.7 78.0h12"/><path d="M679.7 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">72.4</text>
  <text x="697.7" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">68.5</text>
  <circle cx="300.3" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="288.3" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M242.3 104.0h30" fill="none"/><path d="M276.3 104.0l-8 -4v8z"/><path d="M242.3 104.0v30" fill="none"/><path d="M242.3 138.0l-4 -8h8z"/></g>
  <text x="280.3" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="238.3" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="330.1" cy="100.3" r="7.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M318.2 100.3h23.9M330.1 88.4v23.9" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="322.2" y="128.3" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  6.00, 4.50</text>
  <circle cx="469.1" cy="100.3" r="7.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M457.1 100.3h23.9M469.1 88.4v23.9" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="461.1" y="128.3" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  34.00, 4.50</text>
  <circle cx="627.9" cy="100.3" r="7.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M616.0 100.3h23.9M627.9 88.4v23.9" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="635.9" y="153.4" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  66.00, 4.50</text>
  <circle cx="469.1" cy="259.2" r="7.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M457.1 259.2h23.9M469.1 247.2v23.9" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="455.1" y="241.2" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  34.00, 36.50</text>
  <circle cx="627.9" cy="259.2" r="7.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M616.0 259.2h23.9M627.9 247.2v23.9" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="635.9" y="241.2" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">5</tspan>  66.00, 36.50</text>
  <circle cx="330.1" cy="398.1" r="7.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M318.2 398.1h23.9M330.1 386.2v23.9" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="322.2" y="380.2" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">6</tspan>  6.00, 64.50</text>
  <circle cx="627.9" cy="398.1" r="7.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M616.0 398.1h23.9M627.9 386.2v23.9" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="635.9" y="380.2" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">7</tspan>  66.00, 64.50</text>
  <circle cx="621.5" cy="126.1" r="6.2" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="651.2" cy="126.1" r="6.2" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="558.4" cy="348.0" r="6.2" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="590.7" cy="348.0" r="6.2" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="546.2" y="352.3" text-anchor="end" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="464.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are M3 holes; the table gives each use. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 72.4 × 68.5&nbsp;mm, square corners, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>6.00</td><td>4.50</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>34.00</td><td>4.50</td><td>3.2&nbsp;mm, not plated</td><td>40&nbsp;mm fan, M3</td></tr>
    <tr><td>3</td><td>66.00</td><td>4.50</td><td>3.2&nbsp;mm, not plated</td><td>Mounting and fan, M3</td></tr>
    <tr><td>4</td><td>34.00</td><td>36.50</td><td>3.2&nbsp;mm, not plated</td><td>40&nbsp;mm fan, M3</td></tr>
    <tr><td>5</td><td>66.00</td><td>36.50</td><td>3.2&nbsp;mm, not plated</td><td>40&nbsp;mm fan, M3</td></tr>
    <tr><td>6</td><td>6.00</td><td>64.50</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>7</td><td>66.00</td><td>64.50</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>64.70</td><td>9.70</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>70.70</td><td>9.70</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>52.00</td><td>54.40</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>58.50</td><td>54.40</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Cooling fan

The four holes of a 40&nbsp;mm fan (32&nbsp;mm square) surround the bridge transistors: the north-east mounting hole and three further holes. The fan body reaches over the motor terminal, so stand it off on M3 spacers at least 15&nbsp;mm tall. The board has no fan power connector. The copper under the transistors has not been tested for temperature.

## Appendix: electrical specifications {#electrical}

Every figure is a design value, a board silk value or a value from the parts list, as the last column says.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Motor supply</td><td>J2</td><td>18 V</td><td>—</td><td>32 V</td><td>Silk label, regulated; absolute maximum 36&nbsp;V on the silk</td></tr>
    <tr><td>Motor current</td><td>J3</td><td>—</td><td>—</td><td>2.3 A RMS</td><td>Silk maximum</td></tr>
    <tr><td>Input protection trip current</td><td>UF101, RF101</td><td>—</td><td>6.67 A</td><td>—</td><td>Calculated: 50&nbsp;mV over 7.5&nbsp;m&Omega;; not measured. The shunt&rsquo;s part number is not chosen.</td></tr>
    <tr><td>Sense resistors</td><td>RS1, RS2</td><td>—</td><td>0.100 &Omega; each</td><td>—</td><td>Parts list</td></tr>
    <tr><td>Small current request</td><td>Firmware</td><td>—</td><td>0.5 A request</td><td>—</td><td>Calculated, not measured: sine peak 0.487&nbsp;A, RMS 0.344&nbsp;A</td></tr>
    <tr><td>Example current request</td><td>Firmware</td><td>—</td><td>1.0 A request</td><td>—</td><td>Calculated, not measured: sine peak 0.973&nbsp;A, RMS 0.688&nbsp;A</td></tr>
    <tr><td>Maximum current setting</td><td>Firmware</td><td>—</td><td>3.25 A peak</td><td>—</td><td>Calculated: 2.3&nbsp;A RMS silk maximum; highest current step with 0.100&nbsp;&Omega;</td></tr>
    <tr><td>Surge diode, bulk capacitors</td><td>D1, C1, C2</td><td>—</td><td>SMBJ36A, 220 &micro;F 63 V</td><td>—</td><td>Parts list</td></tr>
    <tr><td>Logic supply from host</td><td>J1 contact 1</td><td>—</td><td>3.3 V</td><td>—</td><td>Supplied by the host</td></tr>
    <tr><td>Isolation</td><td>U2, U3</td><td>—</td><td>—</td><td>—</td><td>The silk says functional isolation only</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Prime headers

On a Prime with TMC2660 drivers, header G_E (J36) carries SPI channel 0 and four free pins, so the board connects with one ribbon and needs no other changes. On a Prime with TMC2590 drivers, every TMC2590 must share SPI channel 1, which is on header G_A (J32); that allocation is taken from the TMC2660 Prime design files and has not been checked on a TMC2590 Prime. Check each contact by continuity with the power removed.

## Appendix: datasheets {#datasheets}

The first page of each chip datasheet that sets this board&rsquo;s limits, with the full file one click away.

{::nomarkdown}
<div class="xb-cards">
<figure class="xb-card"><a href="/images/extensions/leadshine-like-external-stepper-drivers/datasheets/tmc2590.pdf"><img width="145" loading="lazy" src="/images/extensions/leadshine-like-external-stepper-drivers/datasheets/tmc2590-first-page.png" alt="First page of the TMC2590 datasheet"><b>TMC2590 datasheet</b></a><figcaption>The stepper driver with external transistors (U1). Trinamic, version 1.04, 2022-02-15, 65 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/leadshine-like-external-stepper-drivers/datasheets/ao4611.pdf"><img width="145" loading="lazy" src="/images/extensions/leadshine-like-external-stepper-drivers/datasheets/ao4611-first-page.png" alt="First page of the AO4611 datasheet"><b>AO4611 datasheet</b></a><figcaption>The dual P- and N-channel transistor packages of the bridges (Q1 to Q4). Alpha &amp; Omega Semiconductor, revision 5.1, March 2024, 7 pages.</figcaption></figure>
</div>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
