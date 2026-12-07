---
layout: default
title: "Pololu driver breakout board"
description: "A carrier for three Pololu 2128 A4988 stepper driver modules with separate motor power, three motor terminals and a chain socket: pinout, links and limits."
permalink: /extensions/pololu-driver-breakout-board
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Motors</p>
    <span id="pololu-driver-breakout-board"></span>
    <p class="xb-lead">A carrier for up to three genuine Pololu 2128 A4988 Black Edition stepper modules. Each module takes STEP and DIR from the host, with one enable shared by all three. Motor power comes from its own XT30 connector and goes to three screw terminals, so motor current does not flow through the controller.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#how-it-works">How it works</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/pololu-driver-breakout-board/pololu-driver-breakout-board-diagram.webp" alt="Top view of the Pololu driver breakout board: a row of status lights along the top edge, two ten-contact sockets at the left, three stepper modules, an XT30 plug and a two-way screw terminal at the right and three motor terminals with pin rows along the bottom.">
    <figcaption>Component-side drawing with the XT30 input and screw-terminal motor outputs fitted.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>3 &times; A4988</b><span>Pololu 2128 Black Edition carriers</span></div>
  <div class="xb-stat"><b>8 to 16 V</b><span>motor supply</span></div>
  <div class="xb-stat"><b>1/16 step</b><span>as drawn; cut solder links for coarser steps</span></div>
  <div class="xb-stat"><b>Shared enable</b><span>one active-low line for all three</span></div>
  <div class="xb-stat"><b>Front indicators</b><span>logic, motor supply, commands and protection</span></div>
  <div class="xb-stat"><b>110 × 50</b><span>millimetres, four M3 holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  This board design has not been physically qualified. Verify the controller connection, carrier orientation, power protection, motor current and cooling before using it with motors.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Carry up to three Pololu stepper driver modules and bring out their motor connections</td></tr>
    <tr><td>Driver modules</td><td>Pololu 2128 A4988 Black Edition, in sockets A1, A2 and A3. Generic clones and other driver chips are not automatically substitutes.</td></tr>
    <tr><td>Host signals</td><td>J1 contacts 3 to 8: STEP and DIR for each of the three drivers; contact 9: one shared active-low enable</td></tr>
    <tr><td>Logic level</td><td>3.3&nbsp;V logic. The 5&nbsp;V contact is forwarded to the chain socket.</td></tr>
    <tr><td>Motor power</td><td>XT30 connector J3, or the 5.08&nbsp;mm screw terminal J10 fitted in its place. The supply range is 8 to 16&nbsp;V DC; the 35&nbsp;V figure of the carrier module is not permission to run a 24&nbsp;V system on this board.</td></tr>
    <tr><td>Stepping mode</td><td>The three mode inputs of each module are joined to 3.3&nbsp;V by rear solder links that are drawn closed, which gives 1/16 step. Cutting all three links of a driver lets the module&rsquo;s pull-down resistors select full steps. Reset and sleep are pulled up, and the enable defaults to disabled.</td></tr>
    <tr><td>Motor current</td><td>Set on each module&rsquo;s own trimmer; the board does not program it</td></tr>
    <tr><td>Input protection</td><td>An LTC4368-type stage with fault, over-voltage and reverse lights, plus an SMBJ18A surge diode</td></tr>
    <tr><td>Sockets</td><td>Two ten-contact sockets: J1 in, J2 chain out through ten solder links</td></tr>
    <tr><td>Size</td><td>110 &times; 50&nbsp;mm with four M3 mounting holes, three 10&nbsp;mm airflow openings, four holes for a 40&nbsp;mm fan and two cable-tie holes beside the power input</td></tr>
    <tr><td>Intended host</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a>; verify the header, cable orientation and signal assignments before connecting.</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side. The mounting holes, cable-tie holes and most small parts are not marked.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/pololu-driver-breakout-board/pololu-driver-breakout-board-diagram.webp" alt="Top view of the Pololu driver breakout board with fourteen numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb xb-pl" href="#tour-1" style="left:4.6%;top:31.7%" aria-label="Input socket (J1)">1<span class="xb-pop"><b>Input socket (J1)</b> — Host logic supplies, three STEP and DIR pairs, shared enable and ground.</span></a>
      <a class="xb-mk xb-pl" href="#tour-2" style="left:4.6%;top:58.4%" aria-label="Chain socket (J2)">2<span class="xb-pop"><b>Chain socket (J2)</b> — Passes the same host contacts through rear links SJ1 through SJ10.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-3" style="left:87.0%;top:37.1%" aria-label="Motor power (J3 or J10)">3<span class="xb-pop"><b>Motor power (J3 or J10)</b> — The XT30 input J3, positive at the top as the board prints it. The 5.08 mm screw terminal J10 below it is the alternative; its wires enter from the board edge, positive on the upper screw. Fit one. The 2.54 mm two-pin row J12 behind J10 takes the same supply in the same order.</span></a>
      <a class="xb-mk xb-pl" href="#tour-4" style="left:13.6%;top:87.0%" aria-label="Motor 1 terminal (J4)">4<span class="xb-pop"><b>Motor 1 terminal (J4)</b> — 5.08 mm screw terminal: contacts 1A, 1B, 2A, 2B from the left.</span></a>
      <a class="xb-mk" href="#tour-5" style="left:35.5%;top:87.0%" aria-label="Motor 2 terminal (J5)">5<span class="xb-pop"><b>Motor 2 terminal (J5)</b> — The same contact order for the second driver.</span></a>
      <a class="xb-mk" href="#tour-6" style="left:57.4%;top:87.0%" aria-label="Motor 3 terminal (J6)">6<span class="xb-pop"><b>Motor 3 terminal (J6)</b> — The same contact order for the third driver.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-7" style="left:12.5%;top:41.8%" aria-label="Driver module A1">7<span class="xb-pop"><b>Driver module A1</b> — First Pololu 2128 A4988 Black Edition carrier, over its own airflow opening.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:34.4%;top:41.8%" aria-label="Driver module A2">8<span class="xb-pop"><b>Driver module A2</b> — Second carrier, over the middle airflow opening.</span></a>
      <a class="xb-mk xb-pb" href="#tour-9" style="left:56.2%;top:41.8%" aria-label="Driver module A3">9<span class="xb-pop"><b>Driver module A3</b> — Third carrier, over the right airflow opening.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:38.9%;top:72.2%" aria-label="Motor pin rows (J7 to J9)">10<span class="xb-pop"><b>Motor pin rows (J7 to J9)</b> — A row of four 2.54 mm pins behind each motor terminal, in the same order. Not fitted by default; use the terminal or the pins.</span></a>
      <a class="xb-mk xb-pb" href="#tour-11" style="left:37.5%;top:6.3%" aria-label="Supply and command lights">11<span class="xb-pop"><b>Supply and command lights</b> — Green 3V3, yellow motor supply, then blue enable, direction and step lights for each driver.</span></a>
      <a class="xb-mk xb-pr" href="#tour-12" style="left:79.7%;top:84.5%" aria-label="Input protection controller (UF101)">12<span class="xb-pop"><b>Input protection controller (UF101)</b> — The LTC4368 circuit that watches the motor supply and the current through the shunt.</span></a>
      <a class="xb-mk xb-pb" href="#tour-13" style="left:75.5%;top:6.3%" aria-label="Protection lights">13<span class="xb-pop"><b>Protection lights</b> — Red FLT, OV and REV lights at the right end of the top row.</span></a>
      <a class="xb-mk xb-pr" href="#tour-14" style="left:87.9%;top:90.0%" aria-label="Fan connection (J11)">14<span class="xb-pop"><b>Fan connection (J11)</b> — Pin header for a fan; choose its supply with rear link SJ103, which ships open.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Input socket (J1)</b> — Host logic supplies, three STEP and DIR pairs, shared enable and ground.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket (J2)</b> — Passes the same host contacts through rear links SJ1 through SJ10.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Motor power (J3 or J10)</b> — The XT30 input J3, positive at the top as the board prints it. The 5.08 mm screw terminal J10 below it is the alternative; its wires enter from the board edge, positive on the upper screw. Fit one. The 2.54 mm two-pin row J12 behind J10 takes the same supply in the same order.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Motor 1 terminal (J4)</b> — 5.08 mm screw terminal: contacts 1A, 1B, 2A, 2B from the left.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Motor 2 terminal (J5)</b> — The same contact order for the second driver.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Motor 3 terminal (J6)</b> — The same contact order for the third driver.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Driver module A1</b> — First Pololu 2128 A4988 Black Edition carrier, over its own airflow opening.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Driver module A2</b> — Second carrier, over the middle airflow opening.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Driver module A3</b> — Third carrier, over the right airflow opening.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Motor pin rows (J7 to J9)</b> — A row of four 2.54 mm pins behind each motor terminal, in the same order. Not fitted by default; use the terminal or the pins.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Supply and command lights</b> — Green 3V3, yellow motor supply, then blue enable, direction and step lights for each driver.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Input protection controller (UF101)</b> — The LTC4368 circuit that watches the motor supply and the current through the shunt.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Protection lights</b> — Red FLT, OV and REV lights at the right end of the top row.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Fan connection (J11)</b> — Pin header for a fan; choose its supply with rear link SJ103, which ships open.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### J1: input socket and J2: chain socket

With the board oriented as shown, contact 1 is the bottom-right contact in each of the two vertical sockets. Odd contacts sit on the right and even contacts on the left. J2 repeats the J1 signals through solder links.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>J1 (input)</th><th>J2 (chain)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td><span class="xb-pill xb-p-3v3">3.3 V</span> via SJ1</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span> forwarded to the chain</td><td><span class="xb-pill xb-p-5v">5 V</span> via SJ2</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">STEP1</span></td><td>STEP1 via SJ3</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">DIR1</span></td><td>DIR1 via SJ4</td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">STEP2</span></td><td>STEP2 via SJ5</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">DIR2</span></td><td>DIR2 via SJ6</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">STEP3</span></td><td>STEP3 via SJ7</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">DIR3</span></td><td>DIR3 via SJ8</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">ENABLE_N</span> shared, active low</td><td>ENABLE_N via SJ9</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td><span class="xb-pill xb-p-gnd">GND</span> via SJ10</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### What the chain socket can do

The first carrier takes STEP and DIR from contacts 3 and 4. The second takes contacts 5 and 6, and the third takes contacts 7 and 8. Contact 9 enables all three. With the chain links intact, J2 forwards every contact at its original position, so a cable from J2 to another board's J1 carries the same commands.

For example, two Pololu breakout boards populated only at A1 would both receive the first axis's STEP, DIR and enable commands. Each board takes motor power through its own power input. Check host signal loading, shared logic-rail current and ground connections before using this arrangement. For an independently controlled extra axis, use a separate controller output with its own STEP and DIR signals.

### Power and motor connectors

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Connector</th><th>Contact</th><th>Function</th></tr></thead>
  <tbody>
    <tr><td rowspan="2">J3 power (XT30)</td><td>1</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-sig">VIN</span> motor supply positive</td></tr>
    <tr><td rowspan="2">J10 power (screw) or its 2.54&nbsp;mm row J12, fitted instead of J3</td><td>1</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-sig">VIN</span> motor supply positive</td></tr>
    <tr><td rowspan="4">J4 motor 1</td><td>1, 2</td><td>Winding 1: 1A and 1B</td></tr>
    <tr><td>3, 4</td><td>Winding 2: 2A and 2B</td></tr>
    <tr><td colspan="2">J5 motor 2</td><td>The same order, for the second driver</td></tr>
    <tr><td colspan="2">J6 motor 3</td><td>The same order, for the third driver</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Identify the two winding pairs with the power removed. For power, fit J3 (XT30PW-M) or J10 (5.08 mm screw terminal). On J3, contact 1 is ground and contact 2 is supply positive; J10 and its 2.54&nbsp;mm row J12 are numbered the same way: contact 1 is ground and contact 2 is supply positive. Follow the + and − printed beside each. Up to revision 39, J10 was numbered the other way round; the screw positions of + and − did not change. The current rating of a 2.54&nbsp;mm header and plug is lower than that of the screw terminal: check it against the motor supply current before using J12. Revision 38 of these files had J3 reversed: do not use it. Verify the mating plug before connecting power.

For each motor, use J4, J5 or J6, or fit its corresponding 2.54 mm alternative J7, J8 or J9. Each alternative keeps the same 1A, 1B, 2A, 2B order. Verify the current rating of the actual header, plug and wire. The default assembly leaves J7–J10 unfitted.

The optional fan connects to J11. Pin 1 is ground, pin 2 is the selected fan supply, and pin 3 is unused. SJ103 starts open. Bridge pads 1–2 for host 5 V or 2–3 for the protected motor rail. Choose the pair matching the fan voltage and available rail current.

### Solder links

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Effect</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>SJ1 to SJ10</td><td>Join each J1 signal to the same contact of J2. Cut to isolate the chain socket.</td><td>Bridged; confirm on the board</td></tr>
    <tr><td>SJ101, SJ102</td><td>Cut to disable the 3V3 or motor-supply light</td><td>Bridged</td></tr>
    <tr><td>SJ121–SJ123, SJ131–SJ133, SJ141–SJ143</td><td>Cut to disable the enable, direction or step light of driver A1, A2 or A3</td><td>Bridged</td></tr>
    <tr><td>SJ11–SJ13, SJ14–SJ16, SJ17–SJ19</td><td>MS1, MS2 and MS3 of driver A1, A2, A3. All closed: 1/16 step. All open: full step. Only MS1 closed: half step. MS1 open and MS2 closed with MS3 open: 1/4 step. MS1 and MS2 closed, MS3 open: 1/8 step</td><td>Bridged (1/16 step)</td></tr>
    <tr><td>SJ103</td><td>Fan supply: pads 1–2 for host 5 V, pads 2–3 for the protected motor rail</td><td>Open</td></tr>
    <tr><td>JPF101</td><td>Cut to disable the fault light</td><td>Bridged</td></tr>
    <tr><td>JPF102</td><td>Cut to disable the over-voltage light</td><td>Bridged</td></tr>
    <tr><td>JPF103</td><td>Cut to disable the reverse-connection light</td><td>Bridged</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>Pololu 2128 modules</b><span>One to three genuine A4988 Black Edition carriers.</span></div>
  <div class="xb-card"><b>A motor supply</b><span>Separate from the controller, on the XT30 connector.</span></div>
  <div class="xb-card"><b>Stepper motors</b><span>With their winding pairs identified.</span></div>
  <div class="xb-card"><b>A host cable</b><span>From a Prime header to J1. </span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Wiring one motor">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1320 1020" role="img" aria-labelledby="xb-pb-wire1-t" style="min-width:56rem;max-height:none"><title id="xb-pb-wire1-t">Wiring one stepper motor to the Pololu driver breakout board on a Smoothieboard V2 Prime. A ten-way Gadgeteer ribbon joins Prime header G_F (J37) to the board input socket J1 contact for contact: 1 3.3 V, 2 5 V (forwarded to the chain socket J2 and the fan link only), 3 PB1 to STEP1, 4 PJ4 to DIR1, 5 PA4 to STEP2, 6 PG0 to DIR2, 7 PJ3 to STEP3, 8 PG1 to DIR3, 9 PJ2 to the shared active-low ENABLE_N, 10 ground. A separate 12 V DC supply feeds XT30 input J3 through an inline fuse in the positive lead: supply +V to J3 contact 2, supply -V to J3 contact 1. Screw terminal J10 (contact 1 +V, contact 2 -V) is the alternative, fitted instead of J3. The stepper motor goes to J4: winding 1 on contacts 1 and 2 (1A, 1B), winding 2 on contacts 3 and 4 (2A, 2B).</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20" y="150" width="460" height="460"/><image href="{{ '/images/extensions/pololu-driver-breakout-board/pololu-driver-breakout-board-diagram.webp' | relative_url }}" x="560.0" y="170.0" width="560.0" height="260.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="900.0" y="690.0" width="380.0" height="205.0"/><text x="250.0" y="136.0" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Smoothieboard V2 Prime</text><text x="840.0" y="156.0" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Pololu driver breakout board</text><path class="rib" d="M239.2 402.2L530.0 402.2L530.0 252.3L585.9 252.3" fill="none" stroke="#807f8f" stroke-width="12" stroke-linejoin="round"/><path d="M239.2 402.2L530.0 402.2L530.0 252.3L585.9 252.3" fill="none" stroke="#e6e2ea" stroke-width="7" stroke-linejoin="round"/><path d="M239.2 402.2L530.0 402.2L530.0 252.3L585.9 252.3" fill="none" stroke="#b55c59" stroke-width="1.4" stroke-linejoin="round"/><circle cx="239.2" cy="402.2" r="3.5" fill="#bc5552" stroke="#fff" stroke-width="1.2"/><circle cx="585.9" cy="252.3" r="3.5" fill="#bc5552" stroke="#fff" stroke-width="1.2"/><circle cx="239.2" cy="402.2" r="18" fill="none" stroke="#ffcc33" stroke-width="2.5"/><rect x="567.4" y="215.1" width="37.0" height="74.5" rx="6" fill="none" stroke="#ffcc33" stroke-width="2.5"/><text x="300.0" y="66.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">Ten-way Gadgeteer ribbon, G_F to J1,</text><text x="300.0" y="88.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">contact 1 to 1 … 10 to 10</text><path d="M505 96L529 320" stroke="#b3b3b3" stroke-width="1.2" fill="none"/><rect x="117.2" y="389.2" width="96" height="26" rx="2" fill="#16181b" fill-opacity=".85"/><text x="209.2" y="408.2" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">G_F (J37)</text><text x="555.9" y="208.3" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">J1</text><rect x="1032.6" y="215.1" width="85.2" height="77.5" rx="6" fill="none" stroke="#ffcc33" stroke-width="2.5"/><rect x="1057.8" y="304.6" width="60.0" height="61.9" rx="6" fill="none" stroke="#ffcc33" stroke-width="2.5"/><g aria-label="XT30 lead plug, a simple symbol"><rect x="1116.9" y="228.4" width="30" height="51.0" rx="3" fill="#e6c229" stroke="#8a7414" stroke-width="2"/></g><path class="w" d="M1146.9 241.4L1308.0 241.4L1308.0 931.0L1118.1 931.0L1118.1 869.2" fill="none" stroke="#c4533c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M1130.1 911.0A12 12 0 0 0 1106.1 911.0" fill="none" stroke="#171717" stroke-width="10"/><path class="w" d="M1146.9 266.4L1292 266.4L1292 911.0L1127.1 911.0A9 9 0 0 0 1109.1 911.0L1086.7 911.0L1086.7 869.2" fill="none" stroke="#9aa1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1146.9" cy="241.4" r="3.5" fill="#c4533c" stroke="#fff" stroke-width="1.2"/><circle cx="1146.9" cy="266.4" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><circle cx="1118.1" cy="869.2" r="3.5" fill="#c4533c" stroke="#fff" stroke-width="1.2"/><circle cx="1086.7" cy="869.2" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><g aria-label="Inline fuse holder, a simple symbol"><rect x="1175" y="230.4" width="60" height="22" rx="6" fill="#2b2e32" stroke="#8c9196" stroke-width="2"/><rect x="1193" y="234.4" width="24" height="14" rx="2" fill="#d9a441" stroke="#7d6a45"/></g><text x="1205.0" y="203.4" font-size="16" font-weight="700" text-anchor="middle" fill="#eaeaea">Inline fuse</text><text x="1205.0" y="222.4" font-size="16" font-weight="500" text-anchor="middle" fill="#eaeaea">(no fuse on the board)</text><text x="1122.9" y="304.4" font-size="17" font-weight="700" text-anchor="start" fill="#ffcc33">J3</text><text x="1122.9" y="350.2" font-size="17" font-weight="700" text-anchor="start" fill="#ffcc33">J10</text><text x="1030.0" y="678.0" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Motor supply, 12 V DC</text><g transform="translate(744.1 470.0) rotate(90)"><image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="0" y="0" width="229.5" height="139.5"/></g><path class="w" d="M636.2 422.9L636.2 454.9L663.9 454.9L663.9 487.1" fill="none" stroke="#4fa8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="636.2" cy="422.9" r="3.5" fill="#4fa8a0" stroke="#fff" stroke-width="1.2"/><circle cx="663.9" cy="487.1" r="3.5" fill="#4fa8a0" stroke="#fff" stroke-width="1.2"/><path class="w" d="M661.6 422.9L661.6 442.9L672.9 442.9L672.9 487.1" fill="none" stroke="#8fdcd2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="661.6" cy="422.9" r="3.5" fill="#8fdcd2" stroke="#fff" stroke-width="1.2"/><circle cx="672.9" cy="487.1" r="3.5" fill="#8fdcd2" stroke="#fff" stroke-width="1.2"/><path class="w" d="M687.0 422.9L687.0 442.9L682.0 442.9L682.0 487.1" fill="none" stroke="#c9952e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="687.0" cy="422.9" r="3.5" fill="#c9952e" stroke="#fff" stroke-width="1.2"/><circle cx="682.0" cy="487.1" r="3.5" fill="#c9952e" stroke="#fff" stroke-width="1.2"/><path class="w" d="M712.4 422.9L712.4 454.9L691.0 454.9L691.0 487.1" fill="none" stroke="#ecc77a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="712.4" cy="422.9" r="3.5" fill="#ecc77a" stroke="#fff" stroke-width="1.2"/><circle cx="691.0" cy="487.1" r="3.5" fill="#ecc77a" stroke="#fff" stroke-width="1.2"/><rect x="619.0" y="365.3" width="110.6" height="58.0" rx="6" fill="none" stroke="#ffcc33" stroke-width="2.5"/><text x="626.2" y="452.0" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">J4</text><text x="766.1" y="500.0" font-size="19" font-weight="600" text-anchor="start" fill="#eaeaea">Stepper motor</text><text x="766.1" y="522.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">two windings, four wires</text><text x="766.1" y="552.0" font-size="16" font-weight="600" text-anchor="start" fill="#4fa8a0">J4 1 (1A), 2 (1B): winding 1</text><text x="766.1" y="574.0" font-size="16" font-weight="600" text-anchor="start" fill="#c9952e">J4 3 (2A), 4 (2B): winding 2</text><text x="880.0" y="770.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">Separate supply, 8 to 16 V DC on this board;</text><text x="880.0" y="792.0" font-size="16" font-weight="500" text-anchor="end" fill="#eaeaea">the Prime keeps its own supply (not drawn).</text><text x="880.0" y="814.0" font-size="16" font-weight="500" text-anchor="end" fill="#eaeaea">+V through the fuse to J3 contact 2,</text><text x="880.0" y="836.0" font-size="16" font-weight="500" text-anchor="end" fill="#eaeaea">−V to J3 contact 1 (XT30 lead).</text><text x="880.0" y="858.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">Or fit screw terminal J10 instead of J3:</text><text x="880.0" y="880.0" font-size="16" font-weight="500" text-anchor="end" fill="#eaeaea">contact 1 +V, contact 2 −V.</text><text x="20.0" y="650.0" font-size="17" font-weight="700" text-anchor="start" fill="#eaeaea">Contact by contact (host side, 3.3 V logic)</text><text x="20.0" y="680.0" font-size="16" font-weight="700" text-anchor="start" fill="#b3b3b3">G_F</text><text x="68.0" y="680.0" font-size="16" font-weight="700" text-anchor="start" fill="#b3b3b3">Prime pin</text><text x="160.0" y="680.0" font-size="16" font-weight="700" text-anchor="start" fill="#b3b3b3">J1 signal</text><text x="270.0" y="680.0" font-size="16" font-weight="700" text-anchor="start" fill="#b3b3b3">On this board</text><text x="30.0" y="706.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">1</text><text x="68.0" y="706.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">3.3 V</text><text x="160.0" y="706.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">3V3</text><text x="270.0" y="706.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">module logic, lights</text><text x="30.0" y="731.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">2</text><text x="68.0" y="731.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">5 V</text><text x="160.0" y="731.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">5V</text><text x="270.0" y="731.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">to J2 and fan link only</text><text x="30.0" y="756.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">3</text><text x="68.0" y="756.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PB1</text><text x="160.0" y="756.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">STEP1</text><text x="270.0" y="756.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">driver A1</text><text x="30.0" y="781.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">4</text><text x="68.0" y="781.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PJ4</text><text x="160.0" y="781.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">DIR1</text><text x="270.0" y="781.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">driver A1</text><text x="30.0" y="806.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">5</text><text x="68.0" y="806.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PA4</text><text x="160.0" y="806.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">STEP2</text><text x="270.0" y="806.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">driver A2</text><text x="30.0" y="831.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">6</text><text x="68.0" y="831.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PG0</text><text x="160.0" y="831.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">DIR2</text><text x="270.0" y="831.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">driver A2</text><text x="30.0" y="856.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">7</text><text x="68.0" y="856.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PJ3</text><text x="160.0" y="856.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">STEP3</text><text x="270.0" y="856.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">driver A3</text><text x="30.0" y="881.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">8</text><text x="68.0" y="881.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PG1</text><text x="160.0" y="881.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">DIR3</text><text x="270.0" y="881.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">driver A3</text><text x="30.0" y="906.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">9</text><text x="68.0" y="906.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">PJ2</text><text x="160.0" y="906.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">ENABLE_N</text><text x="270.0" y="906.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">low enables all three</text><text x="30.0" y="931.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">10</text><text x="68.0" y="931.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">GND</text><text x="160.0" y="931.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">GND</text><text x="270.0" y="931.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">host ground</text><text x="20.0" y="980.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">Never feed the motors from the Gadgeteer 3.3 V or 5 V contacts.</text><text x="20.0" y="1004.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">Fit only the driver module in socket A1 for this test.</text></svg>
  </div>
  <figcaption>All power off while wiring: the ribbon joins G_F (J37) on the Prime to J1 contact for contact, a separate fused 12&nbsp;V supply feeds J3 and the motor goes to J4; the Prime, board, motor and supply are drawings (the supply is a typical unit, not a specific model) and the fuse holder and XT30 plug are simple symbols.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>G_F (J37) contact</th><th>Prime pin</th><th>J1 contact</th><th>Signal on this board</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>1</td><td>3.3&nbsp;V logic supply for the driver modules and the lights</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>2</td><td>Forwarded to chain socket J2, and to the fan link SJ103 (ships open); nothing else</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">PB1</span></td><td>3</td><td>STEP1, driver A1</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">PJ4</span></td><td>4</td><td>DIR1, driver A1</td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">PA4</span></td><td>5</td><td>STEP2, driver A2</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">PG0</span></td><td>6</td><td>DIR2, driver A2</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">PJ3</span></td><td>7</td><td>STEP3, driver A3</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">PG1</span></td><td>8</td><td>DIR3, driver A3</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">PJ2</span></td><td>9</td><td>ENABLE_N, shared by the three drivers; low enables</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>10</td><td>Host ground</td></tr>
  </tbody>
</table></div>

<div class="xb-tablewrap"><table>
  <thead><tr><th>From</th><th>To</th><th>Note</th></tr></thead>
  <tbody>
    <tr><td>Supply +V</td><td>Inline fuse, then J3 contact 2</td><td>XT30 lead; the board has no fuse of its own</td></tr>
    <tr><td>Supply −V</td><td>J3 contact 1</td><td>XT30 lead</td></tr>
    <tr><td>Supply +V (through the fuse), −V</td><td>J10 contact 2, J10 contact 1</td><td>Only on a board with screw terminal J10 fitted instead of J3</td></tr>
    <tr><td>Motor winding 1</td><td>J4 contacts 1 (1A) and 2 (1B)</td><td>Find the pairs with the power off</td></tr>
    <tr><td>Motor winding 2</td><td>J4 contacts 3 (2A) and 4 (2B)</td><td></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

This example uses one module in socket A1. The four motor lead colors distinguish the conductors in the drawing. Identify your own motor’s winding pairs before wiring.

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Identify the motor windings</h3>
    <p>Turn all power off and identify the two winding pairs. Connect one pair to J4 contacts 1 and 2, and the other to contacts 3 and 4.</p>
  </li>
  <li class="xb-step">
    <h3>Fit one module and set its current</h3>
    <p>Match the motor-supply and logic pin markings before seating the module. Follow the module&rsquo;s instructions to set its current limit before testing the motor. The breakout leaves that setting to the module.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the host</h3>
    <p>Run a cable from the Prime header to J1. Verify the header, the rail positions and the cable orientation with the power removed. Never power the motors from the host rails.</p>
    <p class="xb-expect">With only the host powered, the green 3V3 light is on and the motor supply light is off.</p>
  </li>
  <li class="xb-step">
    <h3>Leave the other sockets empty</h3>
    <p>The three sockets share one enable line. To test one motor, fit only its driver and leave the other two sets of motor terminals empty.</p>
  </li>
  <li class="xb-step">
    <h3>Power the motors last</h3>
    <p>Apply the motor supply only after the logic is verified, and never unplug a motor while the supply is energized.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

| You want | Module | Example |
| --- | --- | --- |
| Drive X, Y and Z | Actuator | [Three axes](#config-xyz) |
| Drive one motor | Actuator | [A1 only](#config-one) |
| Keep the controller axes and add A, B and C | Actuator | [Six axes](#config-six-axis) |
| Keep the controller axes and add extruders | Extruder and actuator | [Independent extruders](#config-extruders) |
| Move two motors together | Actuator and a shared harness | [Parallel signals](#config-parallel) |

Use one example at a time. Reserve the seven G_F control signals for this board. All populated channels share one active-low enable. See [stepper motors](/stepper-motors) for driver and motor wiring.

### 1. X, Y and Z on this board {#config-xyz}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Wiring three motors">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1320 1020" role="img" aria-labelledby="xb-pb-wire3-t" style="min-width:56rem;max-height:none"><title id="xb-pb-wire3-t">Wiring three stepper motors for X, Y and Z to the Pololu driver breakout board on a Smoothieboard V2 Prime. The same ten-way ribbon joins Prime header G_F (J37) to J1. The X motor goes to J4 (driver A1, STEP PB1 on contact 3, DIR PJ4 on contact 4), the Y motor to J5 (driver A2, STEP PA4 on contact 5, DIR PG0 on contact 6), the Z motor to J6 (driver A3, STEP PJ3 on contact 7, DIR PG1 on contact 8). Contact 9, PJ2, is the shared active-low enable. Each terminal carries winding 1 on contacts 1 and 2 and winding 2 on contacts 3 and 4. The separate 12 V DC supply feeds J3 through an inline fuse in the positive lead (+V to contact 2, -V to contact 1); J10 is the screw-terminal alternative.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20" y="150" width="460" height="460"/><image href="{{ '/images/extensions/pololu-driver-breakout-board/pololu-driver-breakout-board-diagram.webp' | relative_url }}" x="560.0" y="170.0" width="560.0" height="260.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="900.0" y="735.0" width="380.0" height="205.0"/><text x="250.0" y="136.0" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Smoothieboard V2 Prime</text><text x="840.0" y="156.0" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Pololu driver breakout board</text><path class="rib" d="M239.2 402.2L530.0 402.2L530.0 252.3L585.9 252.3" fill="none" stroke="#807f8f" stroke-width="12" stroke-linejoin="round"/><path d="M239.2 402.2L530.0 402.2L530.0 252.3L585.9 252.3" fill="none" stroke="#e6e2ea" stroke-width="7" stroke-linejoin="round"/><path d="M239.2 402.2L530.0 402.2L530.0 252.3L585.9 252.3" fill="none" stroke="#b55c59" stroke-width="1.4" stroke-linejoin="round"/><circle cx="239.2" cy="402.2" r="3.5" fill="#bc5552" stroke="#fff" stroke-width="1.2"/><circle cx="585.9" cy="252.3" r="3.5" fill="#bc5552" stroke="#fff" stroke-width="1.2"/><circle cx="239.2" cy="402.2" r="18" fill="none" stroke="#ffcc33" stroke-width="2.5"/><rect x="567.4" y="215.1" width="37.0" height="74.5" rx="6" fill="none" stroke="#ffcc33" stroke-width="2.5"/><text x="300.0" y="66.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">Ten-way Gadgeteer ribbon, G_F to J1,</text><text x="300.0" y="88.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">contact 1 to 1 … 10 to 10</text><path d="M505 96L529 320" stroke="#b3b3b3" stroke-width="1.2" fill="none"/><rect x="117.2" y="389.2" width="96" height="26" rx="2" fill="#16181b" fill-opacity=".85"/><text x="209.2" y="408.2" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">G_F (J37)</text><text x="555.9" y="208.3" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">J1</text><rect x="1032.6" y="215.1" width="85.2" height="77.5" rx="6" fill="none" stroke="#ffcc33" stroke-width="2.5"/><rect x="1057.8" y="304.6" width="60.0" height="61.9" rx="6" fill="none" stroke="#ffcc33" stroke-width="2.5"/><g aria-label="XT30 lead plug, a simple symbol"><rect x="1116.9" y="228.4" width="30" height="51.0" rx="3" fill="#e6c229" stroke="#8a7414" stroke-width="2"/></g><path class="w" d="M1146.9 241.4L1308.0 241.4L1308.0 976.0L1118.1 976.0L1118.1 914.2" fill="none" stroke="#c4533c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M1130.1 956.0A12 12 0 0 0 1106.1 956.0" fill="none" stroke="#171717" stroke-width="10"/><path class="w" d="M1146.9 266.4L1292 266.4L1292 956.0L1127.1 956.0A9 9 0 0 0 1109.1 956.0L1086.7 956.0L1086.7 914.2" fill="none" stroke="#9aa1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1146.9" cy="241.4" r="3.5" fill="#c4533c" stroke="#fff" stroke-width="1.2"/><circle cx="1146.9" cy="266.4" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><circle cx="1118.1" cy="914.2" r="3.5" fill="#c4533c" stroke="#fff" stroke-width="1.2"/><circle cx="1086.7" cy="914.2" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><g aria-label="Inline fuse holder, a simple symbol"><rect x="1175" y="230.4" width="60" height="22" rx="6" fill="#2b2e32" stroke="#8c9196" stroke-width="2"/><rect x="1193" y="234.4" width="24" height="14" rx="2" fill="#d9a441" stroke="#7d6a45"/></g><text x="1205.0" y="203.4" font-size="16" font-weight="700" text-anchor="middle" fill="#eaeaea">Inline fuse</text><text x="1205.0" y="222.4" font-size="16" font-weight="500" text-anchor="middle" fill="#eaeaea">(no fuse on the board)</text><text x="1122.9" y="304.4" font-size="17" font-weight="700" text-anchor="start" fill="#ffcc33">J3</text><text x="1122.9" y="350.2" font-size="17" font-weight="700" text-anchor="start" fill="#ffcc33">J10</text><text x="1030.0" y="723.0" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Motor supply, 12 V DC</text><g transform="translate(728.6 470.0) rotate(90)"><image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="0" y="0" width="178.5" height="108.5"/></g><path class="w" d="M636.2 422.9L636.2 454.9L666.2 454.9L666.2 483.3" fill="none" stroke="#4fa8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="636.2" cy="422.9" r="3.5" fill="#4fa8a0" stroke="#fff" stroke-width="1.2"/><circle cx="666.2" cy="483.3" r="3.5" fill="#4fa8a0" stroke="#fff" stroke-width="1.2"/><path class="w" d="M661.6 422.9L661.6 442.9L673.2 442.9L673.2 483.3" fill="none" stroke="#8fdcd2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="661.6" cy="422.9" r="3.5" fill="#8fdcd2" stroke="#fff" stroke-width="1.2"/><circle cx="673.2" cy="483.3" r="3.5" fill="#8fdcd2" stroke="#fff" stroke-width="1.2"/><path class="w" d="M687.0 422.9L687.0 442.9L680.3 442.9L680.3 483.3" fill="none" stroke="#c9952e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="687.0" cy="422.9" r="3.5" fill="#c9952e" stroke="#fff" stroke-width="1.2"/><circle cx="680.3" cy="483.3" r="3.5" fill="#c9952e" stroke="#fff" stroke-width="1.2"/><path class="w" d="M712.4 422.9L712.4 454.9L687.3 454.9L687.3 483.3" fill="none" stroke="#ecc77a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="712.4" cy="422.9" r="3.5" fill="#ecc77a" stroke="#fff" stroke-width="1.2"/><circle cx="687.3" cy="483.3" r="3.5" fill="#ecc77a" stroke="#fff" stroke-width="1.2"/><rect x="619.0" y="365.3" width="110.6" height="58.0" rx="6" fill="none" stroke="#ffcc33" stroke-width="2.5"/><text x="628.2" y="452.0" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">J4</text><text x="674.3" y="672.5" font-size="17" font-weight="700" text-anchor="middle" fill="#eaeaea">X motor</text><text x="674.3" y="692.5" font-size="16" font-weight="500" text-anchor="middle" fill="#c8c8c8">alpha</text><g transform="translate(851.1 470.0) rotate(90)"><image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="0" y="0" width="178.5" height="108.5"/></g><path class="w" d="M758.7 422.9L758.7 454.9L788.7 454.9L788.7 483.3" fill="none" stroke="#4fa8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="758.7" cy="422.9" r="3.5" fill="#4fa8a0" stroke="#fff" stroke-width="1.2"/><circle cx="788.7" cy="483.3" r="3.5" fill="#4fa8a0" stroke="#fff" stroke-width="1.2"/><path class="w" d="M784.1 422.9L784.1 442.9L795.7 442.9L795.7 483.3" fill="none" stroke="#8fdcd2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="784.1" cy="422.9" r="3.5" fill="#8fdcd2" stroke="#fff" stroke-width="1.2"/><circle cx="795.7" cy="483.3" r="3.5" fill="#8fdcd2" stroke="#fff" stroke-width="1.2"/><path class="w" d="M809.5 422.9L809.5 442.9L802.8 442.9L802.8 483.3" fill="none" stroke="#c9952e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="809.5" cy="422.9" r="3.5" fill="#c9952e" stroke="#fff" stroke-width="1.2"/><circle cx="802.8" cy="483.3" r="3.5" fill="#c9952e" stroke="#fff" stroke-width="1.2"/><path class="w" d="M834.9 422.9L834.9 454.9L809.8 454.9L809.8 483.3" fill="none" stroke="#ecc77a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="834.9" cy="422.9" r="3.5" fill="#ecc77a" stroke="#fff" stroke-width="1.2"/><circle cx="809.8" cy="483.3" r="3.5" fill="#ecc77a" stroke="#fff" stroke-width="1.2"/><rect x="741.5" y="365.3" width="110.6" height="58.0" rx="6" fill="none" stroke="#ffcc33" stroke-width="2.5"/><text x="750.7" y="452.0" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">J5</text><text x="796.8" y="672.5" font-size="17" font-weight="700" text-anchor="middle" fill="#eaeaea">Y motor</text><text x="796.8" y="692.5" font-size="16" font-weight="500" text-anchor="middle" fill="#c8c8c8">beta</text><g transform="translate(973.6 470.0) rotate(90)"><image href="/images/extensions/three-channel-a5984-stepper-driver/bipolar-stepper-motor.png" x="0" y="0" width="178.5" height="108.5"/></g><path class="w" d="M881.2 422.9L881.2 454.9L911.2 454.9L911.2 483.3" fill="none" stroke="#4fa8a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="881.2" cy="422.9" r="3.5" fill="#4fa8a0" stroke="#fff" stroke-width="1.2"/><circle cx="911.2" cy="483.3" r="3.5" fill="#4fa8a0" stroke="#fff" stroke-width="1.2"/><path class="w" d="M906.6 422.9L906.6 442.9L918.2 442.9L918.2 483.3" fill="none" stroke="#8fdcd2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="906.6" cy="422.9" r="3.5" fill="#8fdcd2" stroke="#fff" stroke-width="1.2"/><circle cx="918.2" cy="483.3" r="3.5" fill="#8fdcd2" stroke="#fff" stroke-width="1.2"/><path class="w" d="M932.0 422.9L932.0 442.9L925.3 442.9L925.3 483.3" fill="none" stroke="#c9952e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="932.0" cy="422.9" r="3.5" fill="#c9952e" stroke="#fff" stroke-width="1.2"/><circle cx="925.3" cy="483.3" r="3.5" fill="#c9952e" stroke="#fff" stroke-width="1.2"/><path class="w" d="M957.4 422.9L957.4 454.9L932.3 454.9L932.3 483.3" fill="none" stroke="#ecc77a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="957.4" cy="422.9" r="3.5" fill="#ecc77a" stroke="#fff" stroke-width="1.2"/><circle cx="932.3" cy="483.3" r="3.5" fill="#ecc77a" stroke="#fff" stroke-width="1.2"/><rect x="864.0" y="365.3" width="110.6" height="58.0" rx="6" fill="none" stroke="#ffcc33" stroke-width="2.5"/><text x="873.2" y="452.0" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">J6</text><text x="919.3" y="672.5" font-size="17" font-weight="700" text-anchor="middle" fill="#eaeaea">Z motor</text><text x="919.3" y="692.5" font-size="16" font-weight="500" text-anchor="middle" fill="#c8c8c8">gamma</text><text x="20.0" y="660.0" font-size="17" font-weight="700" text-anchor="start" fill="#eaeaea">Axis by axis</text><text x="20.0" y="690.0" font-size="16" font-weight="700" text-anchor="start" fill="#b3b3b3">Axis</text><text x="70.0" y="690.0" font-size="16" font-weight="700" text-anchor="start" fill="#b3b3b3">Motor</text><text x="140.0" y="690.0" font-size="16" font-weight="700" text-anchor="start" fill="#b3b3b3">Driver</text><text x="210.0" y="690.0" font-size="16" font-weight="700" text-anchor="start" fill="#b3b3b3">STEP</text><text x="330.0" y="690.0" font-size="16" font-weight="700" text-anchor="start" fill="#b3b3b3">DIR</text><text x="20.0" y="716.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">X</text><text x="70.0" y="716.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">J4</text><text x="140.0" y="716.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">A1</text><text x="210.0" y="716.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">3 · PB1</text><text x="330.0" y="716.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">4 · PJ4</text><text x="20.0" y="741.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">Y</text><text x="70.0" y="741.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">J5</text><text x="140.0" y="741.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">A2</text><text x="210.0" y="741.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">5 · PA4</text><text x="330.0" y="741.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">6 · PG0</text><text x="20.0" y="766.0" font-size="16" font-weight="700" text-anchor="start" fill="#eaeaea">Z</text><text x="70.0" y="766.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">J6</text><text x="140.0" y="766.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">A3</text><text x="210.0" y="766.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">7 · PJ3</text><text x="330.0" y="766.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">8 · PG1</text><text x="20.0" y="806.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">STEP and DIR: J1 contact · Prime pin on G_F.</text><text x="20.0" y="828.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">Contact 9 (PJ2, active low) enables all three.</text><text x="20.0" y="850.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">Winding 1 on contacts 1 and 2 of each terminal,</text><text x="20.0" y="872.0" font-size="16" font-weight="500" text-anchor="start" fill="#c8c8c8">winding 2 on contacts 3 and 4.</text><text x="880.0" y="770.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">Separate supply, 8 to 16 V DC on this board;</text><text x="880.0" y="792.0" font-size="16" font-weight="500" text-anchor="end" fill="#eaeaea">the Prime keeps its own supply (not drawn).</text><text x="880.0" y="814.0" font-size="16" font-weight="500" text-anchor="end" fill="#eaeaea">+V through the fuse to J3 contact 2,</text><text x="880.0" y="836.0" font-size="16" font-weight="500" text-anchor="end" fill="#eaeaea">−V to J3 contact 1 (XT30 lead).</text><text x="880.0" y="858.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">Or fit screw terminal J10 instead of J3:</text><text x="880.0" y="880.0" font-size="16" font-weight="500" text-anchor="end" fill="#eaeaea">contact 1 +V, contact 2 −V.</text></svg>
  </div>
  <figcaption>The same ribbon and fused supply as in Get started, with the X, Y and Z motors on J4, J5 and J6 (winding 1 on contacts 1 and 2, winding 2 on contacts 3 and 4 of each) and the shared enable on contact 9 (PJ2); drawings as in Get started.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Axis</th><th>Motor terminal</th><th>Driver socket</th><th>Actuator</th><th>STEP: J1 contact · Prime pin</th><th>DIR: J1 contact · Prime pin</th></tr></thead>
  <tbody>
    <tr><td>X</td><td>J4</td><td>A1</td><td><code>alpha</code></td><td>3 · PB1</td><td>4 · PJ4</td></tr>
    <tr><td>Y</td><td>J5</td><td>A2</td><td><code>beta</code></td><td>5 · PA4</td><td>6 · PG0</td></tr>
    <tr><td>Z</td><td>J6</td><td>A3</td><td><code>gamma</code></td><td>7 · PJ3</td><td>8 · PG1</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The step values assume the mode links as shipped in the design (all closed, 1/16 step; see [solder links](#pinout)), 200-step motors, a 20-tooth, 2 mm pitch belt on X and Y, and an 8 mm lead screw on Z. Connect X, Y and Z to A1, A2 and A3 respectively. The `!` on the enable pin matches the active-low input. The enable pin belongs to the first actuator, and it switches all three drivers. The longer step pulse gives margin over the driver&rsquo;s 1&nbsp;µs minimum.

```ini
[actuator]
alpha.driver = external
alpha.step_pin = PB1
alpha.dir_pin = PJ4
alpha.en_pin = PJ2!
alpha.steps_per_mm = 80

beta.driver = external
beta.step_pin = PA4
beta.dir_pin = PG0
beta.en_pin = nc
beta.steps_per_mm = 80

gamma.driver = external
gamma.step_pin = PJ3
gamma.dir_pin = PG1
gamma.en_pin = nc
gamma.steps_per_mm = 400

[system]
step_pulse_us = 2
```

After a restart, `M17` enables the motors and `M84` disables them. `M18 X` disables all three here, because they share the enable line.

### 2. Reverse an axis {#config-direction}

```ini
[actuator]
beta.reversed = true
```

### 3. Calibrate steps per millimetre {#config-steps}

Divide motor microsteps per turn (200 full steps × 16 = 3200 with the links as drawn) by the distance the mechanism moves in one turn. A 200-step motor on a 2 mm pitch belt with a 16-tooth pulley moves 32 mm per turn, so set `alpha.steps_per_mm = 100`. If you cut mode links, divide by the smaller microstep factor accordingly.

### 4. Limit speed and acceleration {#config-limits}

`max_rate` is in millimetres per minute and `acceleration` in millimetres per second squared. Start low and raise the values once the axis moves reliably.

```ini
[actuator]
alpha.max_rate = 6000
alpha.acceleration = 500
gamma.max_rate = 600
gamma.acceleration = 100
```

### 5. Use only the A1 socket {#config-one}

Y and Z keep their existing driver wiring and settings. Leave carrier sockets A2 and A3 empty.

```ini
[actuator]
alpha.driver = external
alpha.step_pin = PB1
alpha.dir_pin = PJ4
alpha.en_pin = PJ2!

[system]
step_pulse_us = 2
```

### 6. Keep X, Y and Z on the controller and add A, B and C {#config-six-axis}

Use a [six-axis firmware build](/6axis) and keep the existing X, Y and Z wiring and settings. Connect the three additional motors to the carrier's A1, A2 and A3 outputs in A, B and C order. Feed the extension board from its own motor power input. All three channels share the active-low enable, assigned to A in these examples. Use the controller's global motor enable or disable when operating the three channels together.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Smoothieboard V1 requires a breakout harness. Use the HOST pinout above to connect regulated 3.3 V to pin 1, the six STEP and DIR signals to pins 3–8, the common active-low enable to pin 9, and ground to pin 10. Leave pin 2 open for this installation. Check that your V1 revision exposes seven free outputs with compatible 3.3 V logic levels. Replace each angle-bracketed name with the corresponding verified V1 pin. Set the step pulse to at least 2 µs.

```text
delta_step_pin       <A_STEP>
delta_dir_pin        <A_DIR>
delta_en_pin         <COMMON_ENABLE>!
delta_steps_per_mm   100
epsilon_step_pin     <B_STEP>
epsilon_dir_pin      <B_DIR>
epsilon_en_pin       nc
epsilon_steps_per_mm 100
zeta_step_pin        <C_STEP>
zeta_dir_pin         <C_DIR>
zeta_en_pin          nc
zeta_steps_per_mm    100
microseconds_per_step_pulse 2
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

On Smoothieboard V2 Prime, connect the extension board to G_F. Use a build with six actuator slots and six primary axes. Merge these lines into the existing sections in `config.ini` and reserve the G_F signals for this board.

```ini
[actuator]
delta.driver = external
delta.step_pin = PB1
delta.dir_pin = PJ4
delta.en_pin = PJ2!
delta.steps_per_mm = 100
epsilon.driver = external
epsilon.step_pin = PA4
epsilon.dir_pin = PG0
epsilon.en_pin = nc
epsilon.steps_per_mm = 100
zeta.driver = external
zeta.step_pin = PJ3
zeta.dir_pin = PG1
zeta.en_pin = nc
zeta.steps_per_mm = 100

[system]
step_pulse_us = 2
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Calculate the steps per millimetre or degree for each mechanism and set its speed and acceleration before running motion. The sample value of 100 is a starting point for the configuration, with calibration required for each axis.

### 7. Keep X, Y and Z and add two or three extruder motors {#config-extruders}

On Smoothieboard V2 Prime, leave X, Y and Z on their existing drivers. Connect G_F to the board input and wire the first two extruder motors to the first two driver outputs. Use the third output for a third extruder on a build with six actuator slots. Use the `delta`, `epsilon`, and optional `zeta` pin assignments from the six-axis example. Configure X, Y and Z as the three primary motion axes. Set each extruder actuator's steps per millimetre from its drive gearing and calibrate it before printing.

Merge these lines into the `[extruder]` section. Add the third pair only if you connected a third motor and configured `zeta`.

```ini
[extruder]
e0.enable = true
e0.tool_id = 0
e1.enable = true
e1.tool_id = 1
e2.enable = true
e2.tool_id = 2
```

Tool IDs 0, 1, and 2 select the fourth, fifth, and sixth actuators. These are motor assignments. Set up each heater and temperature sensor separately using the [multiple extruders guide](/multiple-extruders). Four independent extruders plus X, Y and Z require seven actuator slots. The documented V1 and V2 builds provide at most six.

### 8. Move two motors together {#config-parallel}

A hardware split can send the same STEP and DIR signals to two driver inputs. Use one controller output for STEP and one for DIR, tie the logic grounds together, and check the controller's drive capability for both inputs before connecting. The drivers must use compatible step settings. Both motors then receive the same motion commands and share the carrier's enable. This wiring cannot home the two motors independently. Keep power off while changing the harness.

The V2 `slaved_to` path in the reviewed firmware configures on-board TMC drivers. For an external driver it does not configure this wiring. For independent homing or a different arrangement, contact the firmware maintainer at [wolf.arthur@gmail.com](mailto:wolf.arthur@gmail.com).

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 170" role="img" aria-labelledby="xb-how-t">
    <title id="xb-how-t">The host sends STEP, DIR and a shared enable to three driver modules; the motor supply enters at the XT30 connector, passes the input protection and feeds the modules, which drive the three motor terminals.</title>
    <g font-size="13" font-weight="700" text-anchor="middle" fill="#eaeaea">
      <rect x="20" y="55" width="150" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="95" y="80">J1 input</text><text x="95" y="100" font-weight="400" fill="#b3b3b3">STEP, DIR, enable</text>
      <rect x="230" y="55" width="180" height="60" rx="8" fill="#292929" stroke="#6fe08a"/><text x="320" y="80">Three A4988 modules</text><text x="320" y="100" font-weight="400" fill="#b3b3b3">Pololu 2128 carriers</text>
      <rect x="470" y="55" width="150" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="545" y="80">J4, J5, J6</text><text x="545" y="100" font-weight="400" fill="#b3b3b3">motor terminals</text>
      <rect x="680" y="55" width="150" height="60" rx="8" fill="#292929" stroke="#5fb3ff"/><text x="755" y="80">Input protection</text><text x="755" y="100" font-weight="400" fill="#b3b3b3">LTC4368, D1</text>
      <rect x="880" y="55" width="100" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="930" y="80">J3</text><text x="930" y="100" font-weight="400" fill="#b3b3b3">XT30</text>
    </g>
    <g stroke-width="3" fill="none" stroke="#b3b3b3"><path d="M170 85H230"/><path d="M410 85H470"/><path d="M680 85H620"/><path d="M880 85H830"/></g>
  </svg>
  </div>
  <figcaption>Logic comes in on J1; motor power comes in separately on J3 and reaches the modules after the protection stage.</figcaption>
</figure>
{:/nomarkdown}

Each module receives its STEP and DIR from J1. The three modules share the enable, which defaults to disabled. J2 passes the same signals on to another board through ten solder links.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-red"></span>Fault</th><th><span class="xb-led xb-led-red"></span>Over-voltage</th><th><span class="xb-led xb-led-red"></span>Reverse</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Top row, marked FLT</td><td>Top row, marked OV</td><td>Top row, marked REV</td></tr>
    <tr><td>Lit means</td><td>The protection stage reports a fault</td><td>The protection stage reports over-voltage</td><td>The supply is connected the wrong way round</td></tr>
    <tr><td>Disable it</td><td>Cut JPF101</td><td>Cut JPF102</td><td>Cut JPF103</td></tr>
  </tbody>
</table></div>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Check</th></tr></thead>
  <tbody>
    <tr><td>Motor does not turn</td><td>The enable level (active low, default disabled), the motor supply on J3, the module current setting, the winding wiring.</td></tr>
    <tr><td>Motor turns the wrong way</td><td>Swap the wires of one winding with the power removed, or invert the direction pin in the configuration.</td></tr>
    <tr><td>More than one motor moves on one command</td><td>Check which STEP and DIR pair reaches each driver and whether a second board is repeating the same signals through J2. The shared enable turns on all populated drivers together.</td></tr>
    <tr><td>Distances are wrong by a factor of 2, 4, 8 or 16</td><td>Match steps per millimetre to the mode links SJ11 to SJ19 that are actually closed.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/).

{% include _includes/stepper-driver-board-comparison.html %}

## Cooling and enclosure {#compact-carrier-draft}

There is a 10 × 10&nbsp;mm opening in the board under each driver. Four further M3 holes on a 32&nbsp;mm square take one 40&nbsp;mm fan under the board, on spacers. That fan faces the whole opening of the middle driver but overlaps the outer two openings by less than 1&nbsp;mm, so cooling of drivers A1 and A3 relies on air spreading under the board and has not been tested. An enclosure fan or duct that reaches all three is the safer choice. Check module temperatures at your motor current, voltage and duty cycle.

Motor tracks are 0.8&nbsp;mm wide. The supply path is 2.0&nbsp;mm from the input connectors, 1.6&nbsp;mm after the shunt and 1.2&nbsp;mm between the protection transistors, with some 0.8&nbsp;mm sections. This copper has not been qualified for the combined current of three motors.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/bom.csv">Parts list (CSV)</a></td><td>Every component with its value and footprint</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/pololu-driver-breakout-board-diagram.webp">Board drawing (WebP)</a></td><td>The top view used on this page, at full resolution</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/populated-isometric.png">Assembled view (PNG)</a></td><td>Default connector population and three carrier modules</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/alternate-connector-isometric.png">Alternate connectors (PNG)</a> · <a href="/images/extensions/pololu-driver-breakout-board/alternate-connector-top.png">Top view</a></td><td>Board with the alternate connector positions populated</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/alternate-connector-population.csv">Alternate connector list (CSV)</a></td><td>Connector positions to fit or leave empty</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/bare-top.png">Bare component side (PNG)</a></td><td>Airflow openings, pads and terminal markings</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/bare-bottom.png">Bare underside (PNG)</a></td><td>Rear solder links and connector pads</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 413" role="img" aria-labelledby="xb-pb-mount-t">
  <title id="xb-pb-mount-t">Mounting drawing of the Pololu driver breakout, component side: outline 110 by 50 millimetres with 4 mounting holes and 2 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="180.0" y="78.0" width="600.0" height="272.7" rx="0.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M180.0 56H780.0"/><path d="M180.0 50V62"/><path d="M780.0 50V62"/><path d="M806.0 78.0V350.7"/><path d="M800.0 78.0h12"/><path d="M800.0 350.7h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">110</text>
  <text x="818.0" y="219.4" font-size="15" font-weight="700" fill="#e6ebf2">50</text>
  <circle cx="180.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="168.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M122.0 104.0h30" fill="none"/><path d="M156.0 104.0l-8 -4v8z"/><path d="M122.0 104.0v30" fill="none"/><path d="M122.0 138.0l-4 -8h8z"/></g>
  <text x="160.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="118.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="207.3" cy="105.3" r="8.7" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M194.5 105.3h25.5M207.3 92.5v25.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="198.5" y="134.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="752.7" cy="105.3" r="8.7" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M740.0 105.3h25.5M752.7 92.5v25.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="761.5" y="134.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  105.00, 5.00</text>
  <circle cx="207.3" cy="323.5" r="8.7" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M194.5 323.5h25.5M207.3 310.7v25.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="198.5" y="304.7" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 45.00</text>
  <circle cx="752.7" cy="323.5" r="8.7" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M740.0 323.5h25.5M752.7 310.7v25.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="761.5" y="304.7" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  105.00, 45.00</text>
  <circle cx="728.2" cy="213.3" r="6.8" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="750.0" cy="213.3" r="6.8" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="739.1" y="197.5" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <rect x="272.2" y="129.3" width="54.5" height="54.5" fill="#141920" stroke="#a9b4c2" stroke-dasharray="4 3"><title>A1 airflow opening, 10 × 10 mm</title></rect>
  <text x="299.4" y="161.3" text-anchor="middle" font-size="13" fill="#e6ebf2">A1</text>
  <rect x="405.8" y="129.3" width="54.5" height="54.5" fill="#141920" stroke="#a9b4c2" stroke-dasharray="4 3"><title>A2 airflow opening, 10 × 10 mm</title></rect>
  <text x="433.1" y="161.3" text-anchor="middle" font-size="13" fill="#e6ebf2">A2</text>
  <rect x="539.5" y="129.3" width="54.5" height="54.5" fill="#141920" stroke="#a9b4c2" stroke-dasharray="4 3"><title>A3 airflow opening, 10 × 10 mm</title></rect>
  <text x="566.7" y="161.3" text-anchor="middle" font-size="13" fill="#e6ebf2">A3</text>
  <circle cx="343.6" cy="96.5" r="9" fill="#141920" stroke="#5fb3ff" stroke-width="2"><title>Fan hole at 30, 3.4</title></circle>
  <circle cx="518.2" cy="96.5" r="9" fill="#141920" stroke="#5fb3ff" stroke-width="2"><title>Fan hole at 62, 3.4</title></circle>
  <circle cx="343.6" cy="271.1" r="9" fill="#141920" stroke="#5fb3ff" stroke-width="2"><title>Fan hole at 30, 35.4</title></circle>
  <circle cx="518.2" cy="271.1" r="9" fill="#141920" stroke="#5fb3ff" stroke-width="2"><title>Fan hole at 62, 35.4</title></circle>
  <text x="430.9" y="252.5" text-anchor="middle" font-size="12" fill="#5fb3ff">blue rings: 40 mm fan holes</text>
  <text x="480.0" y="380.7" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 110 × 50&nbsp;mm, square corners, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>105.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>45.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>105.00</td><td>45.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>100.50</td><td>24.80</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>104.50</td><td>24.80</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>30.00</td><td>3.40</td><td>3.2&nbsp;mm, not plated</td><td>40&nbsp;mm fan</td></tr>
    <tr><td>–</td><td>62.00</td><td>3.40</td><td>3.2&nbsp;mm, not plated</td><td>40&nbsp;mm fan</td></tr>
    <tr><td>–</td><td>30.00</td><td>35.40</td><td>3.2&nbsp;mm, not plated</td><td>40&nbsp;mm fan</td></tr>
    <tr><td>–</td><td>62.00</td><td>35.40</td><td>3.2&nbsp;mm, not plated</td><td>40&nbsp;mm fan</td></tr>
    <tr><td>–</td><td>16.90</td><td>9.40</td><td>10 × 10&nbsp;mm square</td><td>Airflow opening under A1, upper-left corner</td></tr>
    <tr><td>–</td><td>41.40</td><td>9.40</td><td>10 × 10&nbsp;mm square</td><td>Airflow opening under A2, upper-left corner</td></tr>
    <tr><td>–</td><td>65.90</td><td>9.40</td><td>10 × 10&nbsp;mm square</td><td>Airflow opening under A3, upper-left corner</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Every figure is a design value or a value from the parts list, as the last column says. A dash means no figure is given.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Motor supply</td><td>J3</td><td>8 V</td><td>12 V (example)</td><td>16 V</td><td>Board supply range</td></tr>
    <tr><td>Module logic supply</td><td>Modules</td><td>3 V</td><td>3.3 V</td><td>5.5 V</td><td>Pololu product page for the 2128 module</td></tr>
    <tr><td>Module motor supply</td><td>Modules</td><td>8 V</td><td>—</td><td>35 V</td><td>Pololu product page; the board range is narrower</td></tr>
    <tr><td>Surge diode</td><td>D1</td><td>—</td><td>SMBJ18A</td><td>—</td><td>Parts list</td></tr>
    <tr><td>Logic supply from host</td><td>J1 contact 1</td><td>—</td><td>3.3 V</td><td>—</td><td>Check the host current allowance</td></tr>
    <tr><td>Motor current per module</td><td>A1 to A3</td><td>—</td><td>Set on the module</td><td>—</td><td>See the carrier’s current and thermal limits</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Prime headers

The [wiring tables](#get-started) list header G_F contact by contact. Verify numbered continuity on the Prime connector with the power removed.

See all boards on the [extension boards](/extension-boards) page.

## Appendix: datasheets {#datasheets}

{::nomarkdown}
<figure class="xb-fig"><a href="/images/extensions/pololu-driver-breakout-board/a4988.pdf"><img src="/images/extensions/pololu-driver-breakout-board/a4988-datasheet-cover.png" alt="First page of the A4988 datasheet" loading="lazy" width="340"></a><figcaption><a href="/images/extensions/pololu-driver-breakout-board/a4988.pdf">A4988 datasheet</a> · Allegro MicroSystems · 20 pages.</figcaption></figure>
{:/nomarkdown}
