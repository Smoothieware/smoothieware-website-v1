---
layout: default
title: "Raw pins screw terminal breakout"
description: "Brings all ten contacts of one Gadgeteer header of a Smoothieboard V2 to a 5 mm screw terminal, with a light per pin, a Qwiic socket and a chain socket: wiring with real boards, button, pause, output, endstop and V1 examples, pinout, limits and files."
permalink: /extensions/raw-pins-screw-terminal-breakout
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Breakouts</p>
    <span id="raw-pins-screw-terminal-breakout"></span>
    <p class="xb-lead">Put all ten contacts of one controller header on screw terminals, then wire buttons, switches, a relay module&rsquo;s input or a 3.3&nbsp;V sensor with a screwdriver. One ten-way ribbon cable connects the board to a Gadgeteer header of a Smoothieboard V2 Prime. A blue light on each of the seven pins shows which ones are high, a Qwiic socket takes an I2C module, and a chain socket passes the header on to another board.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/raw-pins-screw-terminal-breakout/v25/raw-pins-screw-terminal-breakout-diagram.png" alt="Top view of the raw pins screw terminal breakout: two ten-pin ribbon sockets Y IN and CHAIN and a small four-pin Qwiic socket along the top edge, a line of nine lights with their names 3V3, 5V and P3 to P9 under them, three small buffer chips on the right, a row of ten holes for a 2.54 mm pin header in the middle and a green ten-way screw terminal along the bottom edge, with four mounting holes.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>10</b><span>screw terminals at 5.00&nbsp;mm, in header order</span></div>
  <div class="xb-stat"><b>7</b><span>controller pins, P3 to P9, straight through</span></div>
  <div class="xb-stat"><b>9</b><span>lights: 3V3, 5V and one per pin (lit = high)</span></div>
  <div class="xb-stat"><b>Qwiic</b><span>socket on P8 and P9 for an I2C module</span></div>
  <div class="xb-stat"><b>5&nbsp;&micro;A</b><span>most the lights draw from a pin (data sheet)</span></div>
  <div class="xb-stat"><b>58 × 30</b><span>millimetres, four M3 holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>3.3&nbsp;V signals only.</b> The terminals connect straight to the controller&rsquo;s pins: nothing on the board adds drive current, translates a voltage or isolates. Never connect a voltage above 3.3&nbsp;V to P3 to P9, never feed power into the 3V3 or 5V terminal, and switch the controller off before you connect or disconnect anything.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Screw-terminal access to every contact of one 7-pin (type Y) Gadgeteer header, for switches, buttons, logic inputs of other modules and 3.3&nbsp;V sensors</td></tr>
    <tr><td>Controller</td><td>Smoothieboard V2 Prime, any header with seven free pins (G_F in the examples); a ten-way ribbon cable to <b>Y IN</b></td></tr>
    <tr><td>Screw terminal</td><td>Ten ways at 5.00&nbsp;mm (Phoenix Contact MKDS 1,5/10, 1715093), wires entering from the bottom edge: 3V3, 5V, P3 to P9, GND</td></tr>
    <tr><td>2.54&nbsp;mm row</td><td>Ten holes behind the terminal with the same contacts in the same order, for a pin header instead of the terminal</td></tr>
    <tr><td>Lights</td><td>Green 3V3, red 5V and a blue light per pin, lit while that pin is high; each with a cut link on the back</td></tr>
    <tr><td>Pin load</td><td>One <a href="/images/extensions/raw-pins-screw-terminal-breakout/datasheets/sn74lvc3g14.pdf">SN74LVC3G14</a> Schmitt-trigger input (&plusmn;5&nbsp;&micro;A at most) and one <a href="/images/extensions/raw-pins-screw-terminal-breakout/datasheets/lesd8d3.3cat5g.pdf">LESD8D3.3CAT5G</a> clamp (0.1&nbsp;&micro;A at most) per pin (data sheets)</td></tr>
    <tr><td>Qwiic socket</td><td>3.3&nbsp;V, SDA on P8 and SCL on P9; an I2C bus only on headers G_B and G_G; no pull-ups on this board</td></tr>
    <tr><td>Chaining</td><td>CHAIN socket: all ten contacts pass straight on; P3 to P9 through links on the back, closed as delivered</td></tr>
    <tr><td>Firmware</td><td>None of its own: each pin is set up in the module that uses it (switch, button box, endstops)</td></tr>
    <tr><td>Size</td><td>58 &times; 30&nbsp;mm, four M3 holes on a 50 &times; 10&nbsp;mm pattern</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a>; <a href="/smoothieboard-v1">Smoothieboard V1</a> with hand-wired connections</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its conditions is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the ribbon sockets at the top and the screw terminal at the bottom. The solder links, pin clamps and test pads are on the back; they are shown under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/raw-pins-screw-terminal-breakout/v25/raw-pins-screw-terminal-breakout-diagram.png" alt="Top view of the raw pins screw terminal breakout with numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:25.6%;top:13.1%">1<span class="xb-pop"><b>Controller socket Y IN (J1)</b> &mdash; a 2&times;5, 1.27&nbsp;mm Gadgeteer socket for the ribbon cable from the controller. All ten contacts go to the screw terminal. <i>Printed Y IN under it. Pin 1 is the inner left contact, under the small triangle.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:48.4%;top:13.1%">2<span class="xb-pop"><b>Chain socket CHAIN (J2)</b> &mdash; the same ten contacts, for another board. Power and ground pass straight on; P3 to P9 pass through links on the back. <i>Printed CHAIN under it.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:66.7%;top:13.7%">3<span class="xb-pop"><b>Qwiic socket (J4)</b> &mdash; a four-pin JST SH socket for a 3.3&nbsp;V Qwiic or STEMMA QT module: ground, 3.3&nbsp;V, SDA on P8 and SCL on P9. <i>Printed QWIIC under it.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-4" style="left:19.9%;top:31.9%">4<span class="xb-pop"><b>Supply lights (D1, D2)</b> &mdash; green 3V3 and red 5V: the controller&rsquo;s two supplies reach the board. <i>Printed 3V3 and 5V under them.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:46.2%;top:31.9%">5<span class="xb-pop"><b>Pin lights (D3 to D9)</b> &mdash; one blue light per pin, in terminal order, lit while that pin is high, whether the controller drives it or a switch pulls it. Each light has its 1&nbsp;k&Omega; resistor beside it. <i>Printed P3 to P9 under them.</i></span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-6" style="left:76.4%;top:31.2%">6<span class="xb-pop"><b>Light buffers (U1 to U3)</b> &mdash; three SN74LVC3G14 Schmitt-trigger inverters on 3.3&nbsp;V. Each pin drives one input, which draws at most 5&nbsp;&micro;A, so the lights do not load the pins; the output sinks the blue light&rsquo;s current. C1 to C3 decouple them. <i>Printed BLUE LIT = PIN HIGH beside them.</i></span></a>
      <a class="xb-mk" href="#tour-7" style="left:49.9%;top:51.4%">7<span class="xb-pop"><b>2.54&nbsp;mm row (J3H)</b> &mdash; ten holes for a pin header instead of the screw terminal, in the same order. Empty as delivered. <i>Printed 3V3, 5V, P3 to P9 and GND above the holes.</i></span></a>
      <a class="xb-mk" href="#tour-8" style="left:49.9%;top:79.5%">8<span class="xb-pop"><b>Screw terminal (J3)</b> &mdash; ten ways at 5.00&nbsp;mm, wires entering from the bottom edge, in header order: 3V3, 5V, P3 to P9, GND. <i>Printed on the strip just above the terminal, one name per screw.</i></span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-9" style="left:91.7%;top:46.9%">9<span class="xb-pop"><b>Mounting holes</b> &mdash; four M3 holes on a 50&nbsp;&times;&nbsp;10&nbsp;mm pattern, not connected to anything. See mounting dimensions.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller socket Y IN (J1)</b> &mdash; a 2&times;5, 1.27&nbsp;mm Gadgeteer socket for the ribbon cable from the controller. All ten contacts go to the screw terminal. <small>Printed Y IN under it. Pin 1 is the inner left contact, under the small triangle.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket CHAIN (J2)</b> &mdash; the same ten contacts, for another board. Power and ground pass straight on; P3 to P9 pass through links on the back. <small>Printed CHAIN under it.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Qwiic socket (J4)</b> &mdash; a four-pin JST SH socket for a 3.3&nbsp;V Qwiic or STEMMA QT module: ground, 3.3&nbsp;V, SDA on P8 and SCL on P9. <small>Printed QWIIC under it.</small></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Supply lights (D1, D2)</b> &mdash; green 3V3 and red 5V: the controller&rsquo;s two supplies reach the board. <small>Printed 3V3 and 5V under them.</small></div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Pin lights (D3 to D9)</b> &mdash; one blue light per pin, in terminal order, lit while that pin is high, whether the controller drives it or a switch pulls it. Each light has its 1&nbsp;k&Omega; resistor beside it. <small>Printed P3 to P9 under them.</small></div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Light buffers (U1 to U3)</b> &mdash; three <a href="/images/extensions/raw-pins-screw-terminal-breakout/datasheets/sn74lvc3g14.pdf">SN74LVC3G14</a> Schmitt-trigger inverters on 3.3&nbsp;V. Each pin drives one input, which draws at most 5&nbsp;&micro;A, so the lights do not load the pins; the output sinks the blue light&rsquo;s current. C1 to C3 decouple them. <small>Printed BLUE LIT = PIN HIGH beside them.</small></div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>2.54&nbsp;mm row (J3H)</b> &mdash; ten holes for a pin header instead of the screw terminal, in the same order. Empty as delivered. <small>Printed 3V3, 5V, P3 to P9 and GND above the holes.</small></div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Screw terminal (J3)</b> &mdash; ten ways at 5.00&nbsp;mm, wires entering from the bottom edge, in header order: 3V3, 5V, P3 to P9, GND. <small>Printed on the strip just above the terminal, one name per screw.</small></div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Mounting holes</b> &mdash; four M3 holes on a 50&nbsp;&times;&nbsp;10&nbsp;mm pattern, not connected to anything. See <a href="#mounting">mounting dimensions</a>.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### Y IN: controller socket

Connect Y IN to a Gadgeteer header of the Smoothieboard V2 Prime with a straight ten-way ribbon cable. Contact n of the header arrives on screw n of the terminal. The examples on this page use header **G_F** (connector J37), whose seven pins have no other job on the Prime; the last two columns give the pins on G_F and on G_B, checked against the V2 pin list. On another header the contact numbers stay the same and only the pin names change.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin and screw</th><th>Signal</th><th>On this board</th><th>Prime G_F</th><th>Prime G_B</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3V3</span></td><td>The controller&rsquo;s 3.3&nbsp;V: green light, light buffers, Qwiic socket; passed to CHAIN pin 1</td><td>3.3&nbsp;V</td><td>3.3&nbsp;V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5V</span></td><td>The controller&rsquo;s 5&nbsp;V: red light and the seven blue lights; passed to CHAIN pin 2</td><td>5&nbsp;V</td><td>5&nbsp;V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">P3</span></td><td>Screw 3, light P3; CHAIN pin 3 through JP3</td><td><code>PB1</code></td><td><code>PD9</code></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">P4</span></td><td>Screw 4, light P4; CHAIN pin 4 through JP4</td><td><code>PJ4</code></td><td><code>PB9</code></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">P5</span></td><td>Screw 5, light P5; CHAIN pin 5 through JP5</td><td><code>PA4</code></td><td><code>PH14</code></td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">P6</span></td><td>Screw 6, light P6; CHAIN pin 6 through JP6</td><td><code>PG0</code></td><td><code>PK0</code></td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">P7</span></td><td>Screw 7, light P7; CHAIN pin 7 through JP7</td><td><code>PJ3</code></td><td><code>PK1</code></td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">P8</span></td><td>Screw 8, light P8, Qwiic SDA; CHAIN pin 8 through JP8</td><td><code>PG1</code></td><td><code>PH8</code> (I2C3 SDA)</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">P9</span></td><td>Screw 9, light P9, Qwiic SCL; CHAIN pin 9 through JP9</td><td><code>PJ2</code></td><td><code>PA8</code> (I2C3 SCL)</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground; passed to CHAIN pin 10</td><td>GND</td><td>GND</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Socket contact layout">
<svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-rp-sock-t"><title id="xb-rp-sock-t">Socket Y IN seen from above with the board edge at the top: even pins 2, 4, 6, 8 and 10 in the row along the edge from left to right, odd pins 1, 3, 5, 7 and 9 in the inner row; pin 1 at the inner left, under the small triangle. Pin 1 is 3.3 V, pin 2 is 5 V, pins 3 to 9 are P3 to P9, pin 10 is ground.</title><path d="M240 40H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="28" text-anchor="middle" font-size="14" fill="#ffcc33">board edge (north)</text><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="14" fill="#ff5d5d">3.3 V</text><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><text x="340" y="82" text-anchor="middle" font-size="14" fill="#ff9f43">5 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">P3</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><text x="420" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">P4</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">P5</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><text x="500" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">P6</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">P7</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><text x="580" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">P8</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">P9</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><text x="660" y="82" text-anchor="middle" font-size="14" fill="#939393">GND</text><path d="M330 222 l10 -14 l10 14z" fill="#e4e4e4"/><text x="500" y="300" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 1 under the small triangle; CHAIN beside it has the same layout</text></svg>
  </div>
  <figcaption>Y IN seen from the component side. CHAIN beside it has the same layout.</figcaption>
</figure>
{:/nomarkdown}

On G_B, pins 4 and 5 are also the Prime&rsquo;s UART1 and pins 8 and 9 its I2C3 bus; on G_F, <code>PB1</code>, <code>PA4</code> and <code>PG1</code> are the pins the V2 pin list marks as not 5&nbsp;V tolerant. Treat every pin as 3.3&nbsp;V only.

### Screw terminal and 2.54&nbsp;mm row

The terminal and the row behind it carry the same ten contacts in the same order, left to right as seen from the component side. The name of each contact is printed above its screw, and again above each hole of the row.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Screw (left to right)</th><th>Printed</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3V3</span></td><td>3.3&nbsp;V from the controller, to power a sensor or a pull-up; never an input</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5V</span></td><td>5&nbsp;V from the controller, to power a module; never an input</td></tr>
    <tr><td>3 to 9</td><td><span class="xb-pill xb-p-sig">P3</span> to <span class="xb-pill xb-p-sig">P9</span></td><td>The controller pins, 3.3&nbsp;V logic</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground, the return for every switch and module</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### QWIIC: four-pin socket

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Qwiic name</th><th>On this board</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-3v3">3V3</span></td><td>3.3&nbsp;V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">SDA</span></td><td>P8 (screw 8)</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">SCL</span></td><td>P9 (screw 9)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The socket follows the Qwiic order, the same as the type I Gadgeteer socket (SDA on 8, SCL on 9). It carries an I2C bus only when Y IN is on header G_B or G_G of the Prime, where pins 8 and 9 are I2C3 and I2C2. The board has no pull-up resistors on SDA and SCL; most Qwiic modules carry their own. Smoothieware V2 has no module that reads an I2C sensor, so the socket serves other firmware and your own tools; on G_F it is simply two more contacts for P8 and P9.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime with Smoothieware V2 and one Gadgeteer header free (G_F in the examples), or a Smoothieboard V1 with hand-wired connections (<a href="#config-v1">example 5</a>).</span></div>
  <div class="xb-card"><b>10-way ribbon cable</b><span>1.27&nbsp;mm pitch, 2&times;5 connectors at both ends, wired pin 1 to pin 1. A 2.54&nbsp;mm cable does not fit.</span></div>
  <div class="xb-card"><b>A push button</b><span>Normally open, with two wires, for the first test.</span></div>
  <div class="xb-card"><b>A small screwdriver</b><span>Flat, 2.5 to 3&nbsp;mm blade, for the 5&nbsp;mm terminal. Wires up to 1.5&nbsp;mm&sup2;; strip about 6&nbsp;mm.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

Start on the bench: plug the board in, wire one button between P3 and GND, and watch the light and the switch state change as you press it. Then build the board into the machine.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1400 930" role="img" aria-labelledby="xb-rp-start-t"><title id="xb-rp-start-t">Get started: a ribbon cable joins Prime header G_F to the board socket Y IN; a normally-open push button has one wire in screw P3 and the other in screw GND.</title><image href="/images/extensions/raw-pins-screw-terminal-breakout/v25/raw-pins-screw-terminal-breakout-diagram.png" x="450" y="70" width="840.0" height="448.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="60" width="400" height="400"/><image href="/images/extensions/raw-pins-screw-terminal-breakout/v25/equipment/panel-push-button-generic.png" x="800.0" y="560.0" width="180.0" height="264.0"/><path d="M201.1 278.4 L420.0 278.4 L420.0 45.0 L664.2 45.0 L664.2 91.7" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 278.4 L420.0 278.4 L420.0 45.0 L664.2 45.0 L664.2 91.7" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M694.3 494.9 L694.3 850.0 L854.0 850.0 L854.0 809.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M694.3 494.9 L694.3 850.0 L854.0 850.0 L854.0 809.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M1184.3 494.9 L1184.3 870.0 L926.0 870.0 L926.0 809.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1184.3 494.9 L1184.3 870.0 L926.0 870.0 L926.0 809.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><text x="210" y="500" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="220" y="40" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><circle cx="694.3" cy="494.9" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="854.0" cy="809.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1184.3" cy="494.9" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="926.0" cy="809.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="1010" y="700" font-size="21" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">push button</text><text x="1010" y="728" font-size="18" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">one wire to P3, one to GND</text></svg>
  </div>
  <figcaption>Minimal wiring: the ribbon cable from header G_F to Y IN, pin 1 to pin 1, and a normally-open push button between the P3 and GND screws.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Switch the controller off</h3>
    <p>Leave every solder link on the back as delivered. Check that nothing in your configuration uses <code>PB1</code>, the pin that P3 is on G_F.</p>
  </li>
  <li class="xb-step">
    <h3>Wire the button</h3>
    <p>Put one wire of the button in screw <b>P3</b> and the other in screw <b>GND</b>, then tighten both screws.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the controller</h3>
    <p>Plug the ribbon cable into header <b>G_F</b> of the Prime and into <b>Y IN</b>, the left socket, pin 1 to pin 1 (the triangle on each socket).</p>
  </li>
  <li class="xb-step">
    <h3>Configure and power up</h3>
    <p>Add the lines of <a href="#config-input">example 1</a> to the configuration file and restart.</p>
    <p class="xb-expect">Green 3V3 and red 5V are on. Blue P3 is on: the pin&rsquo;s pull-up holds it high. The other blue lights show whatever their unused pins do; that means nothing yet.</p>
  </li>
  <li class="xb-step">
    <h3>Press the button</h3>
    <p>Send <code>switch button1</code> with the button released, then again while you hold it.</p>
    <p class="xb-expect">Blue P3 goes dark while you hold the button. Smoothieware answers <code>switch button1 is 0</code> released and <code>switch button1 is 1</code> held.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

The board has no firmware of its own: a pin on its terminal is set up in the module that uses it, exactly as if the wire went to the controller header. The settings below were checked against the Smoothieware V2 source code; the V1 example follows the V1 source. All V2 examples use header G_F, and each uses its own pin so that they can be combined.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Read a button or a switch</td><td><a href="/switch">Switch</a>, input</td><td><a href="#config-input">1. Button on P3</a></td></tr>
    <tr><td>Pause and resume a job with a button</td><td><a href="/button-box">Button box</a></td><td><a href="#config-pause">2. Pause button on P4</a></td></tr>
    <tr><td>Switch the logic input of a relay or SSR module from G-code</td><td><a href="/switch">Switch</a>, output</td><td><a href="#config-output">3. Output on P6</a></td></tr>
    <tr><td>Check an endstop switch before you use it</td><td><a href="/endstops">Endstops</a></td><td><a href="#config-endstop">4. Endstop on P7</a></td></tr>
    <tr><td>Use the board on a Smoothieboard V1</td><td><a href="/switch">Switch</a> (V1)</td><td><a href="#config-v1">5. Smoothieboard V1</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The pin settings that matter for this board:

- **`^`** after a pin name turns on the controller&rsquo;s pull-up, so an open switch reads high; **`!`** inverts the reading, so a closed switch to GND reads as pressed. A switch between a pin and GND needs both.
- **Each pin is used by one entry only.** Two entries on the same pin make Smoothieware refuse the second at start-up.
- **The blue light shows the voltage, not the setting.** It lights while the pin is high, inverted or not.

Merge the lines into your configuration file, adding to a section that already exists.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Examples 2 and 4 wired together">
  <svg viewBox="0 0 1400 900" role="img" aria-labelledby="xb-rp-ex-t"><title id="xb-rp-ex-t">Examples 2 and 4 on one board: a push button with one wire in screw P4 and the other in GND, and a lever microswitch with its NO tab on screw P7 and its C tab on GND. The NC tab is not used.</title><image href="/images/extensions/raw-pins-screw-terminal-breakout/v25/raw-pins-screw-terminal-breakout-diagram.png" x="300" y="30" width="840.0" height="448.0"/><image href="/images/extensions/raw-pins-screw-terminal-breakout/v25/equipment/panel-push-button-generic.png" x="330.0" y="520.0" width="150.0" height="220.0"/><image href="/images/extensions/raw-pins-screw-terminal-breakout/v25/equipment/lever-microswitch-generic.png" x="640.0" y="540.0" width="140.0" height="135.0"/><path d="M614.3 454.9 L614.3 770.0 L435.0 770.0 L435.0 727.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M614.3 454.9 L614.3 770.0 L435.0 770.0 L435.0 727.5" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M1038.3 454.9 L1038.3 800.0 L375.0 800.0 L375.0 727.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1038.3 454.9 L1038.3 800.0 L375.0 800.0 L375.0 727.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M824.3 454.9 L824.3 700.0 L710.0 700.0 L710.0 658.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M824.3 454.9 L824.3 700.0 L710.0 700.0 L710.0 658.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M1030.3 454.9 L1030.3 725.0 L670.0 725.0 L670.0 658.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1030.3 454.9 L1030.3 725.0 L670.0 725.0 L670.0 658.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="614.3" cy="454.9" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="435.0" cy="727.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1038.3" cy="454.9" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="375.0" cy="727.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="824.3" cy="454.9" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="710.0" cy="658.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1030.3" cy="454.9" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="670.0" cy="658.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="405" y="840" font-size="19" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">pause button on P4</text><text x="710" y="840" font-size="19" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">endstop switch on P7</text><text x="1060" y="610" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Each device returns to GND;</text><text x="1060" y="636" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">two wires share that screw</text><text x="1060" y="662" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">NC of the switch not used</text></svg>
  </div>
  <figcaption>Examples 2 and 4 on one board: the pause button between P4 and GND, and a lever microswitch endstop with its NO tab on P7 and its C tab on GND. Two wires share the GND screw; the GND hole of the 2.54&nbsp;mm row is another return. The button of example 1 is wired as in <a href="#get-started">Get started</a>; example 3 has no drawing because the module varies.</figcaption>
</figure>
{:/nomarkdown}

### 1. Button on P3 (Switch, input) {#config-input}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> A normally-open button between screws P3 and GND, as in <a href="#get-started">Get started</a>. Smoothieware reads it 50 times a second.</p>{:/nomarkdown}

```ini
[switch]
button1.enable = true                 # enable this switch
button1.input_pin = PB1!^             # G_F pin 3 (P3); ^ pull-up, ! pressed reads as on
button1.input_pin_behavior = momentary  # on while held (toggle: each press flips it)
```

`switch button1` in the console prints the state. To run a command on each press, add `button1.output_on_command` with that command; `output_off_command` runs on release.

### 2. Pause button on P4 (Button box) {#config-pause}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> A normally-open button between screws P4 and GND. The first press pauses the job that is playing, the next press resumes it.</p>{:/nomarkdown}

```ini
[button box]
pause.enable = true                   # enable this button
pause.pin = PJ4!^                     # G_F pin 4 (P4); ^ pull-up, ! pressed reads as on
pause.press = SUSPEND                 # sends M600 (pause), or M601 (resume) when paused
```

`press = KILL` instead halts the controller at once; `M999` clears the halt. Neither is an emergency stop: a stop that must cut power has to cut it in hardware.

### 3. Output on P6 (Switch, output) {#config-output}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> P6 drives the logic input of a relay or solid-state relay module that switches at 3.3&nbsp;V and draws at most a few milliamperes: the module&rsquo;s IN or + contact to screw P6, its &minus; or GND contact to screw GND. The pin cannot drive a relay coil, a motor or a lamp.</p>{:/nomarkdown}

```ini
[switch]
relay.enable = true                   # enable this switch
relay.output_pin = PG0                # G_F pin 6 (P6)
relay.output_type = digital           # on or off, no PWM
relay.input_on_command = M42          # M42.1 turns it on (with the subcode below)
relay.input_off_command = M43         # M43.1 turns it off
relay.subcode = 1
relay.startup_state = false           # off after start-up
relay.halt_set_to = false             # off when the controller halts
```

`M42.1` and `M43.1`, or `switch relay on` and `switch relay off`, switch it; blue P6 lights while the output is on. The numbers are a choice: change them if another entry uses them. The pin floats while the controller starts, before this configuration is read; a module input that must stay off then needs its own pull-down resistor.

### 4. Endstop on P7 (Endstops) {#config-endstop}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> A lever microswitch with its C contact on screw GND and its NO contact on screw P7. The entry reports the switch in <code>M119</code> without homing or stopping a move, so that you can check it first. Add it to an existing <code>[endstops]</code> section of a machine that has an X axis.</p>{:/nomarkdown}

```ini
[endstops]
xcheck.enable = true                  # enable this endstop
xcheck.pin = PJ3!^                    # G_F pin 7 (P7); ^ pull-up, ! pressed reads as 1
xcheck.axis = X                       # the axis it belongs to
xcheck.homing_direction = none        # not used for homing yet
xcheck.limit_enable = false           # not used as a travel limit yet
```

With the NO contact, `M119` reports 0 while the lever is free and 1 while it is pressed; blue P7 is lit while the lever is free and dark while it is pressed. Set `homing_direction` and `limit_enable` only once the reading is right. Wired to C and NC instead, the switch also reports a broken wire as pressed; it then needs `PJ3^`, without the `!`.

### 5. Smoothieboard V1 {#config-v1}

The ribbon sockets do not fit a Smoothieboard V1. Wire the V1 pins to the terminal instead: its 3.3&nbsp;V to screw 3V3, a ground to screw GND, and each pin you use to a P screw. Wire its 5&nbsp;V to screw 5V as well if you want the blue lights: they run from the 5V contact. The example reads a pause button on P3, wired from V1 pin <code>1.30</code>, a spare pin unless a RepRapDiscount graphic LCD is fitted (see the [V1 pin list](/lpc1769-pin-usage)).

<span class="xb-pill xb-p-sig">Smoothieware V1</span>

```ini
switch.pause.enable                 true        # enable this switch
switch.pause.input_pin              1.30!^      # V1 pin 1.30, wired to screw P3
switch.pause.input_pin_behavior     momentary   # on while held
switch.pause.output_on_command      suspend     # pause the job when pressed; resume continues it
```

`suspend` is the V1 pause command (the same as `M600`); `resume` (or `M601`) continues the job.

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>switch</code></td><td>V2: lists every switch with its settings.</td></tr>
    <tr><td><code>switch button1</code></td><td>V2: prints the state of one switch, <code>is 1</code> or <code>is 0</code>.</td></tr>
    <tr><td><code>switch relay on</code>, <code>switch relay off</code></td><td>V2: switches an output.</td></tr>
    <tr><td><code>M42.1</code>, <code>M43.1</code></td><td>The commands chosen in example 3 for the output.</td></tr>
    <tr><td><code>M119</code></td><td>Reports every endstop, including the one of example 4.</td></tr>
    <tr><td><code>M600</code>, <code>M601</code></td><td>Pause and resume, what the button of example 2 sends.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know

- **The terminal is the controller pin.** There is no resistor, buffer or fuse between the screw and the processor. A wire that touches 5&nbsp;V, 12&nbsp;V or 24&nbsp;V can destroy the pin, or the controller.
- **Keep wires short.** A long wire to a switch picks up interference that a 50&nbsp;Hz polled input reads as a short press. Twist it with its ground wire, keep it away from motor and heater wires, and use the [input protector](/extensions/input-protector) or an [endstop board](/extensions/endstop-inputs-basic) for long runs and for sensors that run at 12 or 24&nbsp;V.
- **The 3V3 and 5V screws are outputs.** Use them to power a small sensor or module, a few tens of milliamperes; they come straight from the controller&rsquo;s supplies.

## How it works {#how-it-works}

The board is mostly copper: contact n of Y IN goes straight to screw n of the terminal, to hole n of the 2.54&nbsp;mm row and to pin n of CHAIN. P3 to P9 pass to CHAIN through seven solder links on the back, closed as delivered, so a link can be cut to keep a pin on this board. Ground and the two supplies pass without a link. P8 and P9 also go to the Qwiic socket.

Each of P3 to P9 also goes to one input of a light buffer, an SN74LVC3G14 Schmitt-trigger inverter running from the 3.3&nbsp;V contact. When the pin rises past the buffer&rsquo;s upper threshold (1.3 to 2.2&nbsp;V at a 3&nbsp;V supply, data sheet) the buffer&rsquo;s output goes low and pulls current through that pin&rsquo;s blue light, from the 5&nbsp;V contact through 1&nbsp;k&Omega;; once it falls below the lower threshold (0.6 to 1.3&nbsp;V) the output is at 3.3&nbsp;V, too little across the blue light to light it. The buffer input draws at most 5&nbsp;&micro;A (data sheet) and has no diode to its supply, so the light neither loads the pin nor feeds it when the board&rsquo;s 3.3&nbsp;V is missing. Between the two thresholds the light keeps its state, so a slow signal does not make it flicker.

Seven LESD8D3.3CAT5G clamps on the back, one from each of P3 to P9 to ground, take short static discharges from a touched wire to ground. They are not overvoltage protection: they start conducting at 5.0 to 6.5&nbsp;V (data sheet), above what the processor pins accept.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 380" role="img" aria-labelledby="xb-rp-path-t"><title id="xb-rp-path-t">Signal path of one pin, Pn: from Y IN pin n the line goes straight to screw n of the terminal and hole n of the 2.54 mm row; through link JPn on the back to CHAIN pin n; to the input of a Schmitt-trigger inverter whose output sinks the blue light, fed from 5 V through 1 kilohm; and through a clamp diode to ground. P8 and P9 also reach the Qwiic socket.</title>
  <g font-size="15" fill="#eaeaea" text-anchor="middle">
  <rect x="30" y="150" width="170" height="70" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="115" y="182" font-weight="700">Y IN pin n</text><text x="115" y="204" font-size="13" fill="#b3b3b3">from the controller</text>
  <path d="M200 185H300" stroke="#5fb3ff" stroke-width="3"/><circle cx="300" cy="185" r="5" fill="#5fb3ff"/>
  <path d="M300 185V55H420M300 185V140H420M300 185V230H420M300 185V320H420" fill="none" stroke="#5fb3ff" stroke-width="3"/>
  <rect x="420" y="25" width="250" height="60" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="545" y="52" font-weight="700">Screw n and row hole n</text><text x="545" y="73" font-size="13" fill="#b3b3b3">direct copper, no part in between</text>
  <rect x="420" y="110" width="120" height="60" rx="8" fill="#1f2226" stroke="#ffcc33" stroke-width="1.5"/><text x="480" y="137" font-weight="700">Link JPn</text><text x="480" y="158" font-size="13" fill="#b3b3b3">back, closed</text>
  <path d="M540 140H600" stroke="#5fb3ff" stroke-width="3"/>
  <rect x="600" y="110" width="140" height="60" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="670" y="137" font-weight="700">CHAIN pin n</text><text x="670" y="158" font-size="13" fill="#b3b3b3">next board</text>
  <rect x="420" y="200" width="200" height="60" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="520" y="227" font-weight="700">Schmitt inverter</text><text x="520" y="248" font-size="13" fill="#b3b3b3">SN74LVC3G14, 3.3 V, at most 5 &#181;A</text>
  <path d="M620 230H700" stroke="#e4e4e4" stroke-width="2"/>
  <rect x="700" y="200" width="270" height="60" rx="8" fill="#1f2226" stroke="#5fb3ff" stroke-width="1.5"/><text x="835" y="227" font-weight="700">Blue light Pn</text><text x="835" y="248" font-size="13" fill="#b3b3b3">from 5 V through 1 k&#937;; lit while Pn is high</text>
  <rect x="420" y="290" width="250" height="60" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="545" y="317" font-weight="700">Clamp to GND</text><text x="545" y="338" font-size="13" fill="#b3b3b3">LESD8D3.3CAT5G, back, static only</text>
  <text x="115" y="250" font-size="13" fill="#b3b3b3">P8 and P9 also go</text><text x="115" y="268" font-size="13" fill="#b3b3b3">to the Qwiic socket</text>
  </g></svg>
  </div>
  <figcaption>One pin, Pn, through the board. The other six pins are the same; the 3V3, 5V and GND contacts pass straight from Y IN to the terminal and to CHAIN.</figcaption>
</figure>
{:/nomarkdown}

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-green"></span>3V3</th><th><span class="xb-led xb-led-red"></span>5V</th><th><span class="xb-led xb-led-blue"></span>P3 to P9</th></tr></thead><tbody>
<tr><th>Where</th><td>Left end of the line under the sockets</td><td>Second in the line</td><td>The next seven, in terminal order</td></tr>
<tr><th>Lit means</th><td>The controller&rsquo;s 3.3&nbsp;V reaches the board</td><td>The controller&rsquo;s 5&nbsp;V reaches the board</td><td>That pin is high (above the buffer threshold, at most 2.2&nbsp;V), whether the controller drives it or a pull-up or a switch holds it there</td></tr>
<tr><th>Normal</th><td>On</td><td>On with a V2; off on a V1 unless 5&nbsp;V is wired</td><td>Follows the pin. An input with a pull-up is lit while its switch is open and dark while it is closed to GND. A pin that nothing uses floats: its light may be on, off or flicker, and that means nothing</td></tr>
<tr><th>Turn off by cutting</th><td>JP11</td><td>JP12</td><td>JP13 to JP19, for P3 to P9</td></tr></tbody></table></div>
{:/nomarkdown}

Cutting a light link turns that light off only; the pin works the same. The blue lights need both supplies: 3.3&nbsp;V for the buffers and 5&nbsp;V for the lights themselves.

## Options {#options}

### Chain links JP3 to JP9 {#chain-links}

Seven links on the back, closed as delivered, join P3 to P9 of Y IN to the same pins of CHAIN; they are the upper row of seven, under the words CHAIN P3-P9: CUT TO ISOLATE. Seen from the back, P3&rsquo;s link is at the right end of the row and P9&rsquo;s at the left. Cut one with a sharp knife to keep that controller pin away from the chained boards. Its screw, light and Qwiic contact stay connected. A drop of solder across the two halves closes it again.

### Light links JP11 to JP19

One link per light, closed as delivered: JP11 for 3V3, JP12 for 5V, JP13 to JP19 for P3 to P9. They are the lower row of nine; seen from the back, 3V3&rsquo;s link is at the right end, then 5V and P3 to P9 towards the left, each straight behind its light. The back reads LED OFF: CUT LINK beside them. Cut one to turn that light off for good, for example in a dark machine enclosure.

### Test pads {#test-pads}

Three round pads on the back, each named beside it: **GND**, **+3V3** and **+5V**. Use them to measure the supplies, or to clip a meter or a logic analyser&rsquo;s ground.

{::nomarkdown}
<figure class="xb-fig">
  <img src="/images/extensions/raw-pins-screw-terminal-breakout/v25/raw-pins-screw-terminal-breakout-back.png" alt="The back of the board seen from behind: the upper row of seven chain links, the lower row of nine light links, the three test pads marked +5V, +3V3 and GND at the left, the seven small clamps above the row of terminal holes along the bottom edge, and the printed web address and licence.">
  <figcaption>The back of the board, seen from behind (left and right swapped), with the links, the pin clamps and the test pads. A render of the design files.</figcaption>
</figure>
{:/nomarkdown}

### Pin row instead of the terminal

As delivered the board carries the screw terminal. Instead, a ten-pin 2.54&nbsp;mm header can go in the row behind it (J3H), in the same order, for jumper wires or a ribbon with a 2.54&nbsp;mm plug. The parts list for that build is in [downloads](#downloads). Fit one or the other, not both.

## Chaining {#chaining}

CHAIN carries all ten contacts on to a second board: the two supplies and ground directly, P3 to P9 through the links JP3 to JP9. Nothing moves: pin n of CHAIN is pin n of Y IN. A chained board sees the same controller pins as this one.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-rs" board="screw-terminal breakout" in_label="Y IN" chain_label="CHAIN" lane1="pin 3" lane2="pin 4" lane3="pin 5" s1="closed" s2="closed" s3="closed" caption="Pins 3 to 5 shown; pins 6 to 9 pass the same way, each through its own link. As delivered every link is closed, so each pin continues to the chain socket." %}
{:/nomarkdown}

Typical uses: a second breakout on CHAIN splits one header between two places in the machine, or another board with a Y socket on CHAIN gets its pins shown on the blue lights and reachable on the screws. A pin used by both boards is the same pin: wire each pin on one board only, never let two outputs drive one pin, and cut the link of a pin that the chained board must not see. Each board takes about 1.3&nbsp;mA of the 3.3&nbsp;V and up to 16&nbsp;mA of the 5&nbsp;V with every light on (simulated).

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>3V3 and 5V dark</td><td>No supply: the ribbon cable is unplugged, on the wrong header or the wrong way round.</td><td>Check the cable is pin 1 to pin 1; measure +3V3 and +5V against GND on the test pads.</td></tr>
    <tr><td>Blue light of a button input never goes dark</td><td>The button does not close to GND: wrong screw, loose wire, or a normally-closed contact.</td><td>Check the two wires are in P3 (or your pin) and GND; measure the button with a meter.</td></tr>
    <tr><td>Blue light changes, but the switch state does not</td><td>The configuration names another pin or header, or is not loaded.</td><td>Check the pin name against the <a href="#pinout">pinout</a> for your header; look for <code>switch-config</code> errors at start-up.</td></tr>
    <tr><td>Switch state is inverted</td><td>The <code>!</code> is missing or extra.</td><td>A switch to GND with a pull-up needs <code>!^</code> to read 1 when pressed.</td></tr>
    <tr><td>Start-up reports an illegal or used pin</td><td>Another entry already uses the pin, or the name is mistyped.</td><td>Give each pin one entry; copy the name from the <a href="#pinout">pinout</a>.</td></tr>
    <tr><td>A blue light flickers with nothing connected</td><td>The pin is unused and floats.</td><td>Nothing to fix. Configure the pin with a pull-up (<code>^</code>) to hold it high, or cut its light link.</td></tr>
    <tr><td>Button presses are seen twice or at random</td><td>Contact bounce or interference on a long wire.</td><td>Shorten or twist the wire with its ground; for long runs use an <a href="/extensions/endstop-inputs-basic">endstop board</a>.</td></tr>
    <tr><td>The board on CHAIN does not see a pin</td><td>The link of that pin on the back is cut.</td><td>Close it with a drop of solder.</td></tr>
    <tr><td>A Qwiic module does not answer</td><td>Y IN is not on G_B or G_G, or the bus has no pull-ups.</td><td>Use G_B or G_G; fit a module that carries pull-ups.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include the header you use, your configuration lines and what the lights show.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/raw-pins-screw-terminal-breakout/v25/raw-pins-screw-terminal-breakout-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/raw-pins-screw-terminal-breakout/v25/raw-pins-screw-terminal-breakout-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and manufacturer part number, with the screw terminal</td></tr>
    <tr><td><a href="/images/extensions/raw-pins-screw-terminal-breakout/v25/raw-pins-screw-terminal-breakout-bom-header-2.54mm.csv">Parts list, 2.54&nbsp;mm row (CSV)</a></td><td>The same, with a pin header in J3H instead of the terminal</td></tr>
    <tr><td><a href="/images/extensions/raw-pins-screw-terminal-breakout/v25/raw-pins-screw-terminal-breakout-gerbers.zip">Manufacturing files (ZIP)</a></td><td>Gerber and drill files</td></tr>
    <tr><td><a href="/images/extensions/raw-pins-screw-terminal-breakout/v25/raw-pins-screw-terminal-breakout-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/raw-pins-screw-terminal-breakout/v25/raw-pins-screw-terminal-breakout-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links, clamps and test pads</td></tr>
    <tr><td><a href="/images/extensions/raw-pins-screw-terminal-breakout/v25/raw-pins-screw-terminal-breakout-isometric.png">Perspective view (PNG)</a></td><td>A render of the assembled board</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Positions are hole centres in millimetres from the corner marked 0, 0, seen from the component side. The four holes take M3 screws; the small locating holes of the ribbon sockets are not shown. The two lower holes sit 10&nbsp;mm below the upper ones, just above the terminal, because the ten-way terminal fills the bottom edge. The board has no cable-tie holes: the terminal and the four holes leave no room for them, so tie the wires to the machine frame near the board. The wires leave past the bottom edge: leave about 15&nbsp;mm of room there for the wires and a screwdriver.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 450" role="img" aria-labelledby="xb-rp-mount-t">
  <title id="xb-rp-mount-t">Mounting drawing of the raw pins screw terminal breakout, component side: outline 58 by 30 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="180.0" y="78.0" width="600.0" height="310.3" rx="10.3" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M180.0 56H780.0"/><path d="M180.0 50V62"/><path d="M780.0 50V62"/><path d="M806.0 78.0V388.3"/><path d="M800.0 78.0h12"/><path d="M800.0 388.3h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">58</text>
  <text x="818.0" y="238.2" font-size="15" font-weight="700" fill="#e6ebf2">30</text>
  <circle cx="180.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="168.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M122.0 104.0h30" fill="none"/><path d="M156.0 104.0l-8 -4v8z"/><path d="M122.0 104.0v30" fill="none"/><path d="M122.0 138.0l-4 -8h8z"/></g>
  <text x="160.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="118.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="221.4" cy="119.4" r="16.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M200.8 119.4h41.1M221.4 98.8v41.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="204.8" y="155.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  4.00, 4.00</text>
  <circle cx="738.6" cy="119.4" r="16.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M718.1 119.4h41.1M738.6 98.8v41.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="755.2" y="155.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  54.00, 4.00</text>
  <circle cx="221.4" cy="222.8" r="16.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M200.8 222.8h41.1M221.4 202.3v41.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="204.8" y="259.4" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  4.00, 14.00</text>
  <circle cx="738.6" cy="222.8" r="16.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M718.1 222.8h41.1M738.6 202.3v41.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="755.2" y="259.4" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  54.00, 14.00</text>
  <text x="480.0" y="418.3" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 58 × 30&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>4.00</td><td>4.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>54.00</td><td>4.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>4.00</td><td>14.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>54.00</td><td>14.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Values at 3.3&nbsp;V and 5&nbsp;V from the controller unless stated. The last column says where each value comes from: a data sheet, a calculation or the simulation below. None of them is a measurement on a built board.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Signal voltage</td><td>Screws P3 to P9</td><td>0&nbsp;V</td><td>—</td><td>3.3&nbsp;V</td><td>The controller pins work at 3.3&nbsp;V and several on G_F (<code>PB1</code>, <code>PA4</code>, <code>PG1</code>) do not accept 5&nbsp;V; the board itself would take 5.5&nbsp;V on the buffer inputs (data sheet)</td></tr>
    <tr><td>Extra load per pin</td><td>P3 to P9</td><td>—</td><td>—</td><td>5.1&nbsp;&micro;A</td><td>Buffer input leakage 5&nbsp;&micro;A at &minus;40 to 125&nbsp;&deg;C plus clamp leakage 0.1&nbsp;&micro;A at 3.3&nbsp;V (data sheets); typically far less</td></tr>
    <tr><td>Extra capacitance per pin</td><td>P3 to P9</td><td>—</td><td>about 21&nbsp;pF</td><td>—</td><td>Clamp 16&nbsp;pF plus buffer input 4.5&nbsp;pF typical (data sheets); harmless for switches, relays and I2C at 100&nbsp;kHz</td></tr>
    <tr><td>Light switch-on level</td><td>P3 to P9, rising</td><td>1.3&nbsp;V</td><td>—</td><td>2.2&nbsp;V</td><td>SN74LVC3G14 positive-going threshold at a 3&nbsp;V supply (data sheet)</td></tr>
    <tr><td>Light switch-off level</td><td>P3 to P9, falling</td><td>0.6&nbsp;V</td><td>—</td><td>1.3&nbsp;V</td><td>Negative-going threshold at a 3&nbsp;V supply (data sheet)</td></tr>
    <tr><td>Supply current</td><td>Y IN pin 1 (3.3&nbsp;V)</td><td>—</td><td>1.3&nbsp;mA</td><td>1.3&nbsp;mA</td><td>Green light 1.26&nbsp;mA (simulated) plus three buffers, 10&nbsp;&micro;A each at most (data sheet); a Qwiic module and anything on the 3V3 screw add their own</td></tr>
    <tr><td>Supply current</td><td>Y IN pin 2 (5&nbsp;V)</td><td>3.3&nbsp;mA</td><td>—</td><td>15.8&nbsp;mA</td><td>Red light 3.34&nbsp;mA plus 1.78&nbsp;mA for each blue light that is on (simulated); anything on the 5V screw adds its own</td></tr>
    <tr><td>Light current</td><td>Each blue light</td><td>—</td><td>1.78&nbsp;mA</td><td>—</td><td>From 5&nbsp;V through 1&nbsp;k&Omega;, drawn from the 5&nbsp;V supply, never from the pin (simulated)</td></tr>
    <tr><td>Clamp conduction</td><td>P3 to P9 to GND</td><td>5.0&nbsp;V</td><td>—</td><td>6.5&nbsp;V</td><td>LESD8D3.3CAT5G breakdown (data sheet): static protection only, not overvoltage protection</td></tr>
    <tr><td>Screw terminal</td><td>J3</td><td colspan="3">10 ways, 5.00&nbsp;mm pitch</td><td>Phoenix Contact MKDS 1,5/10 (1715093)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

Two circuits were simulated in ngspice: the lights, and a controller pin with its pull-up on and this board fitted. The buffer is modelled as its output stage only, and the light diodes with generic models, so the currents are illustrative. These are not measurements.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Check</th><th>Result</th><th>Accepted range</th></tr></thead>
  <tbody>
    <tr><td>3V3 light current (green, 1&nbsp;k&Omega; from 3.3&nbsp;V)</td><td>1.26&nbsp;mA</td><td>0.5 to 3.0&nbsp;mA</td></tr>
    <tr><td>5V light current (red, 1&nbsp;k&Omega; from 5&nbsp;V)</td><td>3.34&nbsp;mA</td><td>0.5 to 4.0&nbsp;mA</td></tr>
    <tr><td>Blue light current, pin high (buffer output low)</td><td>1.78&nbsp;mA</td><td>1.0 to 4.0&nbsp;mA</td></tr>
    <tr><td>Blue light current, pin low (buffer output at 3.3&nbsp;V)</td><td>below 0.001&nbsp;&micro;A</td><td>up to 20&nbsp;&micro;A</td></tr>
    <tr><td>Pin level with a 40&nbsp;k&Omega; controller pull-up against the board&rsquo;s worst-case leakage (5.1&nbsp;&micro;A)</td><td>3.10&nbsp;V</td><td>2.9 to 3.3&nbsp;V</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated: the buffer thresholds and hysteresis (taken from the data sheet, see the [electrical specifications](#electrical)), the clamps during a static discharge (no maker&rsquo;s model), and the capacitive loading of fast signals.

## Appendix: datasheets {#datasheets}

The first page of each important part&rsquo;s datasheet. Click a page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/raw-pins-screw-terminal-breakout/datasheets/sn74lvc3g14.pdf"><img src="/images/extensions/raw-pins-screw-terminal-breakout/datasheets/sn74lvc3g14-page1.png" alt="First page of the SN74LVC3G14 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/raw-pins-screw-terminal-breakout/datasheets/sn74lvc3g14.pdf">SN74LVC3G14 Triple Schmitt-Trigger Inverter</a> &mdash; Texas Instruments, revision J, 21 pages. The light buffers U1 to U3 (SN74LVC3G14DCUR).</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/raw-pins-screw-terminal-breakout/datasheets/lesd8d3.3cat5g.pdf"><img src="/images/extensions/raw-pins-screw-terminal-breakout/datasheets/lesd8d3.3cat5g-page1.png" alt="First page of the LESD8D3.3CAT5G datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/raw-pins-screw-terminal-breakout/datasheets/lesd8d3.3cat5g.pdf">LESD8D3.3CAT5G ESD Protection Diode</a> &mdash; Leshan Radio Company, 5 pages. The pin clamps D11 to D17.</figcaption>
</figure>
{:/nomarkdown}

Other parts: the terminal is a Phoenix Contact MKDS 1,5/10 at 5.0&nbsp;mm ([1715093](https://www.phoenixcontact.com/en-pc/products/pcb-terminal-block-mkds-15-10-1715093)), the sockets Samtec SHF-105-01-L-D-TH-LC, the Qwiic socket a JST SM04B-SRSS-TB, the optional pin header a Samtec TSW-110-07-G-S.

Originally designed by Bob Cousins as [BreakoutTerm](/extensions/historical-breakoutterm).

See all boards on the [extension boards](/extension-boards) page.
