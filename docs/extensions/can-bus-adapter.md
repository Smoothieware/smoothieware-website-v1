---
layout: default
title: "CAN bus adapter"
description: "An isolated CAN and CAN FD transceiver for Smoothieboard V2: the controller's CAN transmit and receive pins on one side, CANH, CANL and an isolated ground on a screw terminal on the other, with its own isolated supply, a listen-only input and a switchable 120 ohm terminator. Firmware status, wiring with real boards, pinout, lights, limits and files."
permalink: /extensions/can-bus-adapter
redirect_from:
  - /extensions/gadgeteer-to-can
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Isolated CAN bus</p>
    <span id="can-bus-adapter"></span>
    <p class="xb-lead">Connects a controller to a CAN bus without joining their grounds. The top half of the board, the controller side, takes the controller&rsquo;s CAN transmit and receive pins and its 5&nbsp;V; a TI ISOW1044 chip carries both the data and its own power across a copper-free band to the bottom half, the bus side, which has its own ground and drives CANH and CANL on a 5&nbsp;mm screw terminal. Classical CAN up to 1&nbsp;Mbit/s and CAN FD up to 5&nbsp;Mbit/s. A listen-only input keeps the board off the bus until the controller allows it to send, and a solder link adds the 120&nbsp;&Omega; terminator when the board sits at one end of the bus. It plugs into a Smoothieboard V2 with one ribbon cable and passes the unused header pins on to the next board.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/can-bus-adapter/v23/can-bus-adapter-diagram.png" alt="Top view of the CAN bus adapter: the C IN and CHAIN ribbon sockets side by side along the top edge; under them a small gate chip and the lights 5V, TX and RX at the top right; the printed words HOST and FIELD at the left of a band crossing the middle, with the large 20-pin ISOW1044 chip across it and CAN BUS ADAPTER ISOLATED printed in the band; capacitors and two ferrite beads below the chip, a yellow ISO 5V light lower down on the right edge; on the bottom edge a green three-way terminal GND L H with a 2.54 mm row behind it, and a pair of cable-tie holes to its left; a mounting hole in each corner.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>CAN · CAN FD</b><span>1&nbsp;Mbit/s classical, up to 5&nbsp;Mbit/s CAN FD</span></div>
  <div class="xb-stat"><b>Isolated</b><span>bus side with its own ground and supply, made on the board</span></div>
  <div class="xb-stat"><b>Listen-only</b><span>until the controller pulls SILENT low</span></div>
  <div class="xb-stat"><b>4</b><span>lights: 5V, TX, RX, ISO 5V</span></div>
  <div class="xb-stat"><b>120&nbsp;&Omega;</b><span>terminator on a solder link, open as delivered</span></div>
  <div class="xb-stat"><b>48 × 38</b><span>millimetres, four M3 holes</span></div>
</div>
{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Smoothieware does not talk CAN.</b> Neither Smoothieware V1 nor V2 has CAN code: the V2 firmware does not even build the STM32 CAN driver (it is switched off in its <code>stm32h7xx_hal_conf.h</code>). With stock firmware the board stays listen-only and can only show bus traffic on its RX light. To send and receive frames you need your own firmware, or another controller with a CAN peripheral. <a href="#configuration">Configuration</a> lists what stock Smoothieware can do with the board and the pins a custom firmware uses. If you have a use for this board that the firmware does not support, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a> with what you want to connect: the maintainer will implement it, or help you implement it, when it could serve others too, and possibly even otherwise.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>The isolation keeps ground loops and bus faults away from the controller; it is not a safety barrier.</b> The two sides are at least 9.4&nbsp;mm apart on the board (measured in the design files; 8.1&nbsp;mm between the pin rows of the ISOW1044 itself) and the chip is rated 5000&nbsp;V&nbsp;rms, but the board has not been tested or certified for insulation. Never connect mains to it. If the bus ground (GND on the terminal) is also wired to the controller&rsquo;s ground, the two sides are joined there and the board no longer isolates anything.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Bus</td><td>CAN to ISO 11898-2:2016: classical CAN up to 1&nbsp;Mbit/s, CAN FD data phase up to 5&nbsp;Mbit/s (<a href="/images/extensions/can-bus-adapter/datasheets/isow1044.pdf">ISOW1044</a> data sheet). The lowest usable bit rate is about 10&nbsp;kbit/s: the chip releases the bus if the transmit line stays dominant longer than 1.2&nbsp;ms (at least)</td></tr>
    <tr><td>Bus connector</td><td><b>GND L H</b>: a 5.00&nbsp;mm three-way screw terminal on the bottom edge, wires entering from outside the board, with a 2.54&nbsp;mm row (J3H) behind it in the same order. GND is the isolated bus ground, not the controller&rsquo;s</td></tr>
    <tr><td>Bus protection</td><td>CANH and CANL survive &plusmn;58&nbsp;V DC against the bus ground; receiver common-mode range &plusmn;12&nbsp;V; &plusmn;8&nbsp;kV contact discharge (IEC 61000-4-2); driver current limited, thermal shutdown (data sheet)</td></tr>
    <tr><td>Terminator</td><td>120&nbsp;&Omega;, 1206 size, between CANH and CANL behind solder link JP10 on the back. Open as delivered; bridge it on the two boards at the ends of the bus only</td></tr>
    <tr><td>Controller signals</td><td>3.3&nbsp;V logic on the C IN socket: <b>TD</b> (pin 4, transmit data in), <b>RD</b> (pin 5, receive data out) and <b>SILENT</b> (pin 3). Low on TD sends a dominant bit. 10&nbsp;k&Omega; pull-ups to 3.3&nbsp;V hold TD and SILENT high while the controller does not drive them</td></tr>
    <tr><td>Listen-only</td><td>While SILENT is high or not driven, a 74LVC1G32 gate holds the transmitter recessive whatever TD does; the receiver keeps working. The controller pulls SILENT low to send</td></tr>
    <tr><td>Isolated supply</td><td>Made on the board by the ISOW1044&rsquo;s own converter from the controller&rsquo;s 5&nbsp;V. Nothing on the bus side needs, or may receive, an outside supply</td></tr>
    <tr><td>Isolation</td><td>Functional only. Copper-free band 8.1&nbsp;mm wide across the whole board; smallest distance between the two sides 8.1&nbsp;mm at the ISOW1044 pins and 9.4&nbsp;mm everywhere else (measured in the design files). ISOW1044 rated 5000&nbsp;V&nbsp;rms (data sheet); the board itself is not tested</td></tr>
    <tr><td>Lights</td><td>Controller side: red 5V, blue TX (the board sends a dominant bit), blue RX (the bus is dominant). Bus side: yellow ISO 5V. Each has a cut link on the back</td></tr>
    <tr><td>Controller connectors</td><td>C IN and CHAIN, side by side on the top edge, 2×5 at 1.27&nbsp;mm (Gadgeteer type C). Straight chain: pins 1, 2, 6 to 10 pass to the same CHAIN pin; pins 3 to 5 stop at this board</td></tr>
    <tr><td>Controller-side current</td><td>Up to 215&nbsp;mA from 5&nbsp;V with the bus dominant into 60&nbsp;&Omega; (calculated from the data sheet maximum, lights included); 26&nbsp;mA typical while the bus is idle (data sheet). TI asks for at least 300&nbsp;mA available on the 5&nbsp;V supply for start-up pulses. Under 10&nbsp;mA from 3.3&nbsp;V</td></tr>
    <tr><td>Solder links (back)</td><td>JP3 to JP5 chain links for pins 3 to 5 (open); JP6 to JP9 chain links for pins 6 to 9 (closed); JP10 terminator (open); JP11 to JP14 light links (closed)</td></tr>
    <tr><td>Size</td><td>48 × 38&nbsp;mm, two copper layers, four M3 holes on a 40 × 30&nbsp;mm rectangle, a pair of cable-tie holes beside the terminal</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> header G_B, the only Prime header whose pins 4 and 5 can be the STM32&rsquo;s CAN pins (<code>PB9</code> FDCAN1_TX, <code>PH14</code> FDCAN1_RX), with custom firmware; any CAN or CAN FD bus with its own nodes, or a USB-CAN interface on a computer. Smoothieware V2 can drive SILENT through the <a href="/switch">Switch</a> module</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the ribbon sockets at the top. The controller side (HOST) is the top part of the board, the bus side (FIELD) the bottom part; only the transceiver chip crosses the band between them. The solder links and test pads are on the back; they are shown under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/can-bus-adapter/v23/can-bus-adapter-diagram.png" alt="Top view of the CAN bus adapter with 15 numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:35.0%;top:10.5%">1<span class="xb-pop"><b>Controller socket C IN (J1)</b> — a 2×5, 1.27 mm Gadgeteer C socket for the ribbon cable from header G_B of the Prime. It brings 3.3 V and 5 V in, and uses pin 3 (SILENT), pin 4 (TX) and pin 5 (RX). <i>Printed C IN under it. Pin 1 is the inner left contact, by the small triangle.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:65.0%;top:10.5%">2<span class="xb-pop"><b>Chain socket CHAIN (J2)</b> — for the next board. Pins 6 to 9 pass straight through, in the same places; pins 3, 4 and 5 are kept by this board and stay unconnected there. <i>Printed CHAIN under it.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:67.6%;top:30.0%">3<span class="xb-pop"><b>Transmit gate (U2) and pull-ups (R1, R2)</b> — an SN74LVC1G32 OR gate. While SILENT is high, or the controller pins are not driven yet (the 10 kΩ pull-ups hold TX and SILENT high), the board cannot pull the bus. C2 is its supply capacitor.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-4" style="left:94.0%;top:30.5%">4<span class="xb-pop"><b>Controller-side lights</b> — red 5V, lit while the controller&rsquo;s 5 V is present; blue TX, lit while the board drives a dominant bit; blue RX, lit while a dominant bit is on the bus, also the board&rsquo;s own. <i>5V, TX and RX printed to their left.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:32.8%;top:28.0%">5<span class="xb-pop"><b>Controller-side supply and straps</b> — C5 and C3 on the 5 V input of the isolated converter, R5 holding the transceiver enabled, R3 tying its standby input low (normal mode), and C1 on its 3.3 V logic supply.</span></a>
      <a class="xb-mk xb-pl" href="#tour-6" style="left:8.0%;top:50.0%">6<span class="xb-pop"><b>Isolation band</b> — a strip with no copper on either side that crosses the whole board, 8.1 mm wide, the same as the gap between the chip&rsquo;s own pin rows; away from the chip the two sides&rsquo; copper is at least 9.4 mm apart. Above it the controller side, below it the bus side. <i>HOST printed above it, FIELD below.</i></span></a>
      <a class="xb-mk" href="#tour-7" style="left:43.0%;top:50.0%">7<span class="xb-pop"><b>Isolated CAN transceiver (U1)</b> — an ISOW1044: a CAN FD transceiver and an isolated 5 V power supply for its bus side in one 20-pin chip, rated 5000 V rms. It is the only part that crosses the band.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:33.0%;top:71.8%">8<span class="xb-pop"><b>Bus-side supply filter</b> — C6 and C8 on the converter output, then two ferrite beads, FB1 and FB2, that keep the converter&rsquo;s switching noise off the bus-side supply and ground.</span></a>
      <a class="xb-mk" href="#tour-9" style="left:48.2%;top:69.8%">9<span class="xb-pop"><b>Transceiver supply capacitors (C9, C10)</b> — on the filtered bus-side 5 V, right next to the transceiver&rsquo;s supply pins.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:61.9%;top:64.0%">10<span class="xb-pop"><b>2.54 mm row (J3H)</b> — holes behind the terminal for a pin header instead of it, in the same order: GND, L, H. <i>GND L H printed above it. Fit the terminal or the header, not both.</i></span></a>
      <a class="xb-mk xb-pr" href="#tour-11" style="left:80.6%;top:64.5%">11<span class="xb-pop"><b>Terminator (R4)</b> — a 120 Ω resistor between H and L, connected only when solder link JP10 on the back is bridged. Bridge it when the board is at one end of the bus.</span></a>
      <a class="xb-mk xb-pr" href="#tour-12" style="left:94.0%;top:73.5%">12<span class="xb-pop"><b>Bus-side light ISO 5V</b> — yellow, lit while the isolated 5 V supply is running. <i>ISO 5V printed above it.</i></span></a>
      <a class="xb-mk" href="#tour-13" style="left:57.0%;top:82.9%">13<span class="xb-pop"><b>Bus terminal GND L H (J3)</b> — a 5.00 mm three-way screw terminal, wires entering from the bottom edge: GND (bus-side ground, for the cable shield or the other nodes&rsquo; ground), L (CAN low), H (CAN high), left to right.</span></a>
      <a class="xb-mk" href="#tour-14" style="left:27.0%;top:87.5%">14<span class="xb-pop"><b>Cable-tie holes (CT1, CT2)</b> — two 3.2 mm holes left of the terminal for a cable tie around the bus cable, so that a pull on the cable does not reach the terminal.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-15" style="left:10.0%;top:12.5%">15<span class="xb-pop"><b>Mounting holes</b> — four 3.2 mm holes for M3 screws, 40 by 30 mm apart; see the mounting appendix.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller socket C IN (J1)</b> — a 2×5, 1.27 mm Gadgeteer C socket for the ribbon cable from header G_B of the Prime. It brings 3.3 V and 5 V in, and uses pin 3 (SILENT), pin 4 (TX) and pin 5 (RX). <small>Printed C IN under it. Pin 1 is the inner left contact, by the small triangle.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket CHAIN (J2)</b> — for the next board. Pins 6 to 9 pass straight through, in the same places; pins 3, 4 and 5 are kept by this board and stay unconnected there. <small>Printed CHAIN under it.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Transmit gate (U2) and pull-ups (R1, R2)</b> — an SN74LVC1G32 OR gate. While SILENT is high, or the controller pins are not driven yet (the 10 kΩ pull-ups hold TX and SILENT high), the board cannot pull the bus. C2 is its supply capacitor.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Controller-side lights</b> — red 5V, lit while the controller&rsquo;s 5 V is present; blue TX, lit while the board drives a dominant bit; blue RX, lit while a dominant bit is on the bus, also the board&rsquo;s own. <small>5V, TX and RX printed to their left.</small></div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Controller-side supply and straps</b> — C5 and C3 on the 5 V input of the isolated converter, R5 holding the transceiver enabled, R3 tying its standby input low (normal mode), and C1 on its 3.3 V logic supply.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Isolation band</b> — a strip with no copper on either side that crosses the whole board, 8.1 mm wide, the same as the gap between the chip&rsquo;s own pin rows; away from the chip the two sides&rsquo; copper is at least 9.4 mm apart. Above it the controller side, below it the bus side. <small>HOST printed above it, FIELD below.</small></div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Isolated CAN transceiver (U1)</b> — an ISOW1044: a CAN FD transceiver and an isolated 5 V power supply for its bus side in one 20-pin chip, rated 5000 V rms. It is the only part that crosses the band.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Bus-side supply filter</b> — C6 and C8 on the converter output, then two ferrite beads, FB1 and FB2, that keep the converter&rsquo;s switching noise off the bus-side supply and ground.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Transceiver supply capacitors (C9, C10)</b> — on the filtered bus-side 5 V, right next to the transceiver&rsquo;s supply pins.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>2.54 mm row (J3H)</b> — holes behind the terminal for a pin header instead of it, in the same order: GND, L, H. <small>GND L H printed above it. Fit the terminal or the header, not both.</small></div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Terminator (R4)</b> — a 120 Ω resistor between H and L, connected only when solder link JP10 on the back is bridged. Bridge it when the board is at one end of the bus.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Bus-side light ISO 5V</b> — yellow, lit while the isolated 5 V supply is running. <small>ISO 5V printed above it.</small></div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Bus terminal GND L H (J3)</b> — a 5.00 mm three-way screw terminal, wires entering from the bottom edge: GND (bus-side ground, for the cable shield or the other nodes&rsquo; ground), L (CAN low), H (CAN high), left to right.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Cable-tie holes (CT1, CT2)</b> — two 3.2 mm holes left of the terminal for a cable tie around the bus cable, so that a pull on the cable does not reach the terminal.</div></li>
    <li id="tour-15"><span class="xb-n">15</span><div><b>Mounting holes</b> — four 3.2 mm holes for M3 screws, 40 by 30 mm apart; see the mounting appendix.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### C IN: controller socket

Connect C IN to header **G_B** of the Smoothieboard V2 Prime with a straight ten-way cable. The board uses pins 1, 2, 3, 4, 5 and 10; the last column gives each pin on G_B, checked against the V2 pin list.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>On this board</th><th>Prime G_B</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Logic supply of the controller side (ISOW1044 VIO, gate, pull-ups); passed to CHAIN pin 1</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Supply of the isolated converter and the lights; passed to CHAIN pin 2</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">SILENT</span></td><td>Input. High or not driven: listen only. Low: the board may send. 10&nbsp;k&Omega; pull-up to 3.3&nbsp;V</td><td><code>PD9</code></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">TD</span></td><td>Input, transmit data: low sends a dominant bit. 10&nbsp;k&Omega; pull-up to 3.3&nbsp;V</td><td><code>PB9</code> (FDCAN1_TX)</td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">RD</span></td><td>Output, receive data: low while the bus is dominant. Driven at 3.3&nbsp;V</td><td><code>PH14</code> (FDCAN1_RX)</td></tr>
    <tr><td>6 to 9</td><td><span class="xb-pill xb-p-sig">P6 to P9</span></td><td>Not used here; passed to CHAIN pins 6 to 9</td><td><code>PK0</code>, <code>PK1</code>, <code>PH8</code>, <code>PA8</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Controller ground (not joined to the bus ground)</td><td>GND</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Socket contact layout">
  <svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-can-sock-t"><title id="xb-can-sock-t">Socket J1 C IN seen from above with the board edge at the top: even pins 2, 4, 6, 8 and 10 in the row along the edge from left to right, odd pins 1, 3, 5, 7 and 9 in the inner row; pin 1 at the inner left, under the small triangle. Pin 1 is 3.3 V, pin 2 is 5 V, pin 3 is SILENT, pin 4 is TD, pin 5 is RD, pin 10 is ground.</title><path d="M240 40H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="28" text-anchor="middle" font-size="14" fill="#ffcc33">board edge (north)</text><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="14" fill="#ff5d5d">3.3 V</text><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><text x="340" y="82" text-anchor="middle" font-size="14" fill="#ff9f43">5 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">SILENT</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><text x="420" y="82" text-anchor="middle" font-size="14" fill="#5fb3ff">TD</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">RD</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><text x="500" y="64" text-anchor="middle" font-size="14" fill="#b3b3b3">to CHAIN</text><text x="500" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 6</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to CHAIN</text><text x="580" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 7</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><text x="580" y="64" text-anchor="middle" font-size="14" fill="#b3b3b3">to CHAIN</text><text x="580" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 8</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to CHAIN</text><text x="660" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 9</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><text x="660" y="82" text-anchor="middle" font-size="14" fill="#939393">GND</text><path d="M330 222 l10 -14 l10 14z" fill="#e4e4e4"/><text x="500" y="310" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 1 under the small triangle; CHAIN beside it has the same layout</text></svg>
  </div>
  <figcaption>C IN seen from the component side. CHAIN beside it has the same layout.</figcaption>
</figure>
{:/nomarkdown}

TD and SILENT are inputs pulled up to 3.3&nbsp;V on the board, and RD is driven at 3.3&nbsp;V, so the board never puts more than 3.3&nbsp;V on a controller pin. Other Prime headers work electrically too, but only on G_B can the STM32 route its CAN peripheral to pins 4 and 5.

### GND L H: CAN bus

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Printed</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td>1 (left)</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Bus ground, isolated from the controller. Wire it to the ground or CAN_GND of the other nodes</td></tr>
    <tr><td>2 (middle)</td><td><span class="xb-pill xb-p-sig">L</span></td><td>CANL</td></tr>
    <tr><td>3 (right)</td><td><span class="xb-pill xb-p-sig">H</span></td><td>CANH</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The 2.54&nbsp;mm row J3H behind the terminal has the same three contacts in the same order, printed GND L H above it. Fit the terminal or a pin header, not both. Use a twisted pair for L and H and run GND beside them; the bus side has no supply output.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime with header G_B free. Stock Smoothieware V2 only reads the bus lights and can switch SILENT; sending and receiving frames needs your own firmware.</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>1.27&nbsp;mm pitch, 2×5 connectors at both ends, wired pin 1 to pin 1.</span></div><div class="xb-card"><b>A CAN bus</b><span>Other CAN nodes, or a USB-CAN interface on a computer for the bench check, all at the same bit rate. A terminator at each end of the bus.</span></div><div class="xb-card"><b>Wire and a screwdriver</b><span>A twisted pair for L and H plus a ground wire, 0.25 to 1.5&nbsp;mm&sup2;; strip about 6&nbsp;mm. A small screwdriver for the terminal.</span></div><div class="xb-card"><b>Mounting</b><span>Four M3 screws and spacers, so the underside touches no metal; a cable tie for the bus cable.</span></div><div class="xb-card"><b>Multimeter</b><span>For the voltage and resistance checks in Get started.</span></div></div>
{:/nomarkdown}

## Get started {#get-started}

Start on the bench with a USB-CAN interface on a computer as the only other node. Stock Smoothieware cannot send frames, so this check proves the wiring, the supply and the receiver: the computer sends, and the board&rsquo;s RX light shows the traffic.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Bench test wiring">
  <svg viewBox="0 0 1200 930" role="img" aria-labelledby="xb-can-start-t"><title id="xb-can-start-t">Get started: a ribbon cable joins header G_B of a Smoothieboard V2 Prime to the C IN socket of the CAN bus adapter. Three wires leave the screw terminal at the bottom edge of the board: H to the CANH terminal, L to the CANL terminal and GND to the GND terminal of a USB-CAN interface plugged into a computer.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="110.0" width="400.0" height="400.0"/><image href="/images/extensions/can-bus-adapter/v23/can-bus-adapter-diagram.png" x="600.0" y="110.0" width="560.0" height="448.0"/><image href="/images/extensions/can-bus-adapter/v23/equipment/usb-can-adapter-generic.png" x="640.0" y="640.0" width="420.0" height="216.0"/><path d="M201.2 208.8 L560.0 208.8 L560.0 70.0 L796.0 70.0 L796.0 149.0" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.2 208.8 L560.0 208.8 L560.0 70.0 L796.0 70.0 L796.0 149.0" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><circle cx="201.2" cy="208.8" r="5" fill="#a3a3a3" stroke="#0d0f12" stroke-width="1.5"/><circle cx="796.0" cy="149.0" r="5" fill="#a3a3a3" stroke="#0d0f12" stroke-width="1.5"/><path d="M919.2 535.6 L919.2 566.0 L596.0 566.0 L596.0 790.0 L652.0 790.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M919.2 535.6 L919.2 566.0 L596.0 566.0 L596.0 790.0 L652.0 790.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="919.2" cy="535.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="652.0" cy="790.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M975.2 535.6 L975.2 586.0 L612.0 586.0 L612.0 748.0 L652.0 748.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M975.2 535.6 L975.2 586.0 L612.0 586.0 L612.0 748.0 L652.0 748.0" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><circle cx="975.2" cy="535.6" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="652.0" cy="748.0" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><path d="M1031.2 535.6 L1031.2 606.0 L628.0 606.0 L628.0 706.0 L652.0 706.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1031.2 535.6 L1031.2 606.0 L628.0 606.0 L628.0 706.0 L652.0 706.0" fill="none" stroke="#e8c23a" stroke-width="4" stroke-linejoin="round"/><circle cx="1031.2" cy="535.6" r="5" fill="#e8c23a" stroke="#0d0f12" stroke-width="1.5"/><circle cx="652.0" cy="706.0" r="5" fill="#e8c23a" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="538" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="552" y="56" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_B to C IN</text><text x="850" y="890" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">USB-CAN interface to the computer</text><text x="850" y="914" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">its CANH to H, CANL to L, GND to GND; terminator on</text><text x="750" y="601" font-size="16" text-anchor="middle" fill="#e8c23a" stroke="#0d0f12" stroke-width="4" paint-order="stroke">H</text><text x="720" y="581" font-size="16" text-anchor="middle" fill="#3a6fd8" stroke="#0d0f12" stroke-width="4" paint-order="stroke">L</text><text x="690" y="561" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">GND</text></svg>
  </div>
  <figcaption>The bench test: the board on header <b>G_B</b> of the Prime, and a USB-CAN interface on the terminal, <b>H</b> to CANH, <b>L</b> to CANL and <b>GND</b> to GND. The interface drawing is a typical unit, not a specific model: the order of its terminals differs between units, so follow the printing on yours.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Switch everything off</h3>
    <p>Unplug the controller and the USB-CAN interface. Bridge solder link <b>JP10</b> on the back with a blob of solder (the terminator), and set the interface&rsquo;s own terminator on, so that the short bus has one at each end.</p>
  </li>
  <li class="xb-step">
    <h3>Check the terminators</h3>
    <p>Wire the interface&rsquo;s CANH to <b>H</b>, CANL to <b>L</b> and its GND to <b>GND</b> on the terminal. Measure between H and L with nothing powered.</p>
    <p class="xb-expect">About 60&nbsp;&Omega;: two 120&nbsp;&Omega; terminators in parallel. 120&nbsp;&Omega; means only one is on; very high means none.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the controller</h3>
    <p>Plug the ribbon cable into header <b>G_B</b> of the Prime and into <b>C IN</b>, the left socket, pin 1 to pin 1 (the triangle on each socket).</p>
  </li>
  <li class="xb-step">
    <h3>Power up</h3>
    <p class="xb-expect">Red 5V and yellow ISO 5V are on. TX and RX are dark.</p>
    <p>Measured against GND on the terminal, H and L each sit between 2.0 and 3.0&nbsp;V (the recessive level). If 5V stays dark, the ribbon cable is not pin 1 to pin 1 or the controller is off.</p>
  </li>
  <li class="xb-step">
    <h3>Send from the computer</h3>
    <p>Open the interface at 500&nbsp;kbit/s and send frames in a loop.</p>
    <p class="xb-expect">RX glows while frames pass; TX stays dark. The computer reports acknowledge errors, because no node on this bus answers yet: that is expected with stock firmware.</p>
  </li>
  <li class="xb-step">
    <h3>Your firmware</h3>
    <p>With your own firmware on FDCAN1 (<a href="#config-firmware">example 3</a>), the acknowledge errors stop, and TX flickers each time the board answers or sends.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  Smoothieware V1 and V2 have no CAN code, so the board cannot yet carry G-code, sensors or tools over CAN with stock firmware. If you need that, or the instructions here are unclear, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>. Include the board name, firmware version and what you want to connect.
</sl-alert>
{:/nomarkdown}

The settings below were checked against the Smoothieware V2 source code and its sample configuration.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Connector</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Watch bus traffic with stock firmware</td><td>GND L H</td><td>None</td><td><a href="#config-monitor">1. Bus monitor</a></td></tr>
    <tr><td>Allow or forbid sending from G-code</td><td>C IN pin 3</td><td><a href="/switch">Switch</a></td><td><a href="#config-silent">2. SILENT switch</a></td></tr>
    <tr><td>Send and receive CAN frames</td><td>C IN pins 4 and 5</td><td>Custom firmware</td><td><a href="#config-firmware">3. FDCAN1 pins</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Each controller pin can be claimed by one entry only. Merge the lines into your configuration file, adding to a section that already exists.

### 1. Bus monitor (no module) {#config-monitor}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> One board on G_B, no CAN firmware. SILENT is left to its pull-up, so the board never sends; RX shows traffic on the bus.</p>{:/nomarkdown}

```ini
[uart console]
enable = false     # the default: keeps PB9 and PH14 (UART4) free for the board
```

The second serial console of Smoothieware V2 uses the same two pins as TD and RD (channel 1 is UART4 on `PB9` and `PH14`). It is off unless `[uart console] enable = true`; leave it off with this board on G_B. Nothing else in a stock configuration claims G_B pins 3 to 5.

### 2. SILENT switch (Switch module) {#config-silent}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> SILENT on <code>PD9</code> (G_B pin 3) under G-code control, for a firmware that sends but should only do so when you allow it. <code>M1110</code> allows sending, <code>M1111</code> returns to listen-only; neither code is used by Smoothieware V2.</p>{:/nomarkdown}

```ini
[switch]
can_send.enable = true
can_send.input_on_command = M1110   # allow the board to send
can_send.input_off_command = M1111  # listen only
can_send.output_pin = PD9!          # G_B pin 3; ! so that "on" drives SILENT low
can_send.output_type = digital
can_send.startup_state = false      # listen only at power-up
can_send.halt_set_to = false        # back to listen only on a halt (the default)
```

Between reset and the end of start-up the pin is not driven, and the board&rsquo;s pull-up keeps it listen-only. With your own firmware you can drive `PD9` directly instead.

### 3. FDCAN1 pins for your own firmware {#config-firmware}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Custom firmware</span> The facts a CAN driver for the Prime needs. None of this is in Smoothieware.</p>{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Board pin</th><th>Prime G_B</th><th>STM32H745 function</th><th>Setting</th></tr></thead>
  <tbody>
    <tr><td>4 TD</td><td><code>PB9</code></td><td>FDCAN1_TX</td><td>Alternate function 9, push-pull</td></tr>
    <tr><td>5 RD</td><td><code>PH14</code></td><td>FDCAN1_RX</td><td>Alternate function 9, input</td></tr>
    <tr><td>3 SILENT</td><td><code>PD9</code></td><td>GPIO</td><td>Output; drive low to send, high or input for listen-only</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The pin functions are from the STM32H745 data sheet (DS12923); the STM32 HAL calls the setting `GPIO_AF9_FDCAN1`. In the SmoothieV2 source the FDCAN driver is disabled (`HAL_FDCAN_MODULE_ENABLED` is commented out in `stm32h7xx_hal_conf.h`), so a custom build has to enable it, give FDCAN1 a kernel clock and set the bit timing. Do not enable `[uart console]` at the same time.

### Good to know

- **Ground:** wire GND of the terminal to the bus ground of the other nodes. Without it the bus side floats and the receiver can see a common-mode voltage beyond its &plusmn;12&nbsp;V range.
- **Terminators:** one 120&nbsp;&Omega; at each end of the bus, none in the middle. Between H and L, with everything off, a correct bus measures about 60&nbsp;&Omega;.
- **Bit rate:** every node on the bus must use the same one. Up to 1&nbsp;Mbit/s for classical CAN; CAN FD data phases up to 5&nbsp;Mbit/s on short buses.
- **Stubs:** keep the wires from the bus to each node short. On this board the terminal is the bus connection; wire the next node from the same contacts (two wires in one terminal contact, or a T at the cable).

## How it works {#how-it-works}

The board has two sides, each with its own ground, joined only through the ISOW1044 in the copper-free band across the middle.

On the **controller side**, TD and SILENT come in from the controller with 10&nbsp;k&Omega; pull-ups to 3.3&nbsp;V. A 74LVC1G32 OR gate combines them: its output is low only when TD is low and SILENT is low, so a dominant bit reaches the transmitter only when sending is allowed. The ISOW1044 runs its logic from the controller&rsquo;s 3.3&nbsp;V and its isolated converter from the 5&nbsp;V; a 0&nbsp;&Omega; link holds its standby input low (normal mode), and its converter-enable pin is pulled up so the converter always runs. RD comes straight from the chip.

On the **bus side**, the converter makes an isolated 5&nbsp;V. Two ferrite beads and the capacitors around them filter it, as TI&rsquo;s layout guidance shows, before it feeds the transceiver and the yellow ISO 5V light. The transceiver drives CANH and CANL on the terminal; the 120&nbsp;&Omega; terminator joins them when JP10 is bridged.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal and power path">
  <svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-can-path-t"><title id="xb-can-path-t">Signal and power path: on the controller side, TD and SILENT with their pull-ups go into an OR gate whose output is the transmit input of the ISOW1044; RD comes out of the ISOW1044 back to the controller; 5 V feeds the ISOW1044's converter. A dashed band marks the isolation. On the bus side the ISOW1044 drives CANH and CANL to the terminal, with the 120 ohm terminator behind link JP10, and its isolated 5 V passes two ferrite beads to the transceiver supply and the ISO 5V light.</title>
  <rect x="455" y="20" width="90" height="290" fill="#2a2f36"/><text x="500" y="40" text-anchor="middle" font-size="12" fill="#ffcc33">isolation</text><text x="500" y="56" text-anchor="middle" font-size="12" fill="#ffcc33">band</text>
  <text x="200" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#a9b4c2">CONTROLLER SIDE</text><text x="800" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#a9b4c2">BUS SIDE</text>
  <rect x="20" y="70" width="120" height="190" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="80" y="96" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">C IN</text>
  <text x="130" y="128" text-anchor="end" font-size="13" fill="#5fb3ff">3 SILENT</text><text x="130" y="158" text-anchor="end" font-size="13" fill="#5fb3ff">4 TD</text><text x="130" y="208" text-anchor="end" font-size="13" fill="#5fb3ff">5 RD</text><text x="130" y="246" text-anchor="end" font-size="13" fill="#ff9f43">2 5 V</text>
  <rect x="200" y="110" width="120" height="66" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="260" y="138" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">OR gate</text><text x="260" y="158" text-anchor="middle" font-size="12" fill="#b3b3b3">low only if both low</text>
  <path d="M140 124H200M140 154H200" stroke="#5fb3ff" stroke-width="3"/><text x="146" y="100" text-anchor="start" font-size="11" fill="#b3b3b3">10k pull-ups</text>
  <rect x="380" y="90" width="240" height="190" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="500" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">ISOW1044</text>
  <path d="M320 143H380" stroke="#5fb3ff" stroke-width="3"/><text x="392" y="148" font-size="12" fill="#b3b3b3">TXD</text>
  <path d="M140 204H380" stroke="#5fb3ff" stroke-width="3"/><text x="392" y="209" font-size="12" fill="#b3b3b3">RXD</text>
  <path d="M140 242H380" stroke="#ff9f43" stroke-width="3"/><text x="392" y="247" font-size="12" fill="#b3b3b3">VDD</text>
  <text x="500" y="178" text-anchor="middle" font-size="12" fill="#b3b3b3">data and power</text><text x="500" y="194" text-anchor="middle" font-size="12" fill="#b3b3b3">cross here</text>
  <text x="608" y="148" text-anchor="end" font-size="12" fill="#b3b3b3">CANH, CANL</text><text x="608" y="247" text-anchor="end" font-size="12" fill="#b3b3b3">isolated 5 V</text>
  <path d="M620 143H860" stroke="#5fb3ff" stroke-width="3"/><path d="M620 155H860" stroke="#5fb3ff" stroke-width="3"/>
  <rect x="690" y="170" width="70" height="40" rx="5" fill="#1f2226" stroke="#e4e4e4"/><text x="725" y="195" text-anchor="middle" font-size="12" fill="#eaeaea">120 &#937;</text><text x="725" y="226" text-anchor="middle" font-size="11" fill="#b3b3b3">behind JP10</text><path d="M710 155V170M740 155V170" stroke="#e4e4e4"/>
  <rect x="860" y="110" width="120" height="80" rx="8" fill="#2f8f4e" stroke="#174a28" stroke-width="1.5"/><text x="920" y="140" text-anchor="middle" font-size="14" font-weight="700" fill="#f2f2f2">GND L H</text><text x="920" y="160" text-anchor="middle" font-size="12" fill="#f2f2f2">terminal</text>
  <path d="M620 242H700" stroke="#4be07f" stroke-width="3"/><rect x="700" y="230" width="90" height="26" rx="4" fill="#1f2226" stroke="#e4e4e4"/><text x="745" y="248" text-anchor="middle" font-size="12" fill="#eaeaea">2 ferrites</text><path d="M790 242H860" stroke="#4be07f" stroke-width="3"/><text x="866" y="238" font-size="12" fill="#b3b3b3">transceiver</text><text x="866" y="254" font-size="12" fill="#b3b3b3">supply, ISO 5V</text>
  </svg>
  </div>
  <figcaption>How the signals and the supply pass through the board. Only the ISOW1044 crosses the band.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>SILENT</th><th>TD</th><th>Bus</th><th>TX light</th><th>RD and RX light</th></tr></thead>
  <tbody>
    <tr><td>High or not driven</td><td>Anything</td><td>The board stays recessive (listen-only)</td><td>Dark</td><td>Follow the bus</td></tr>
    <tr><td>Low</td><td>High or not driven</td><td>Recessive</td><td>Dark</td><td>Follow the bus</td></tr>
    <tr><td>Low</td><td>Low</td><td>Dominant</td><td>Lit</td><td>Low and lit (the board hears itself)</td></tr>
    <tr><td>Low</td><td>Low for more than 1.2&nbsp;ms</td><td>Released to recessive by the chip&rsquo;s time-out</td><td>Lit</td><td>Follow the bus</td></tr>
    <tr><td colspan="2">No 5&nbsp;V on the controller side</td><td>Not driven; the converter is off</td><td>Dark</td><td>Not valid</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-red"></span>5V</th><th><span class="xb-led xb-led-blue"></span>TX</th><th><span class="xb-led xb-led-blue"></span>RX</th><th><span class="xb-led xb-led-yellow"></span>ISO 5V</th></tr></thead><tbody><tr><th>Where</th><td>Right edge, top</td><td>Right edge, second</td><td>Right edge, third</td><td>Right edge, lower, below the band</td></tr><tr><th>Lit means</th><td>The controller side has its 5&nbsp;V supply</td><td>The board is sending a dominant bit</td><td>The bus is dominant: someone is sending</td><td>The isolated 5&nbsp;V supply is running</td></tr><tr><th>Normal</th><td>On</td><td>Flickers while the board sends; dark in listen-only</td><td>Flickers or glows with bus traffic</td><td>On</td></tr><tr><th>Turn off by cutting</th><td>JP11</td><td>JP12</td><td>JP13</td><td>JP14</td></tr></tbody></table></div>
{:/nomarkdown}

TX and RX are lit only during dominant bits, so at high bit rates and light traffic they look dim. Cutting a light link turns that light off only; the board works the same. There is no fault light: the ISOW1044&rsquo;s fault output can only take a weak pull-up, too weak for a light. It is on test pad FLT on the back instead (low means the converter has stopped).

## Options {#options}

### Terminator: solder link JP10 {#jp10}

Open as delivered. Bridge it with solder on the two boards or devices at the two ends of the bus, and on no other. The back reads JP10 BRIDGE = 120R TERMINATOR.

### Light links JP11 to JP14

One link per light, closed as delivered; the back reads LED OFF: CUT JP11-JP14. Cut one with a sharp knife to turn that light off.

### Chain links JP3 to JP9

JP3 to JP5 join C IN pins 3 to 5 (SILENT, TD, RD) to the same CHAIN pins and are **open** as delivered: these lines belong to this board. JP6 to JP9 join pins 6 to 9 and are closed; cut one to keep that controller pin away from the chained boards. The back reads CHAIN 3-5 OPEN, 6-9 BRIDGED.

### Test pads

Ten round pads on the back, each named beside it. Controller side: **GND**, **3V3**, **5V**, **TX** (TD from the controller), **RX** (RD), **SIL** (SILENT) and **FLT** (the converter fault output, high while it runs). Bus side: **FGND** (bus ground), **H** and **L**. Measure the bus side against FGND, never against GND.

{::nomarkdown}
<figure class="xb-fig">
  <img src="/images/extensions/can-bus-adapter/v23/can-bus-adapter-back.png" alt="Back of the board, seen from behind so that left and right are swapped: at the top the socket pins and the seven chain links JP3 to JP9; under them the light links JP11 to JP13 and a row of controller-side test pads GND, 3V3, FLT, 5V, TX, RX and SIL; a copper-free band across the middle carrying the printed web address, revision, chain, terminator and light-link notes; below it the field-ground test pad FGND, the H and L test pads, the terminator link JP10 and the light link JP14; the terminal pins and the 2.54 mm row along the bottom edge." loading="lazy">
  <figcaption>The back of the board, seen from behind (left and right swapped), with the links and test pads. A render of the design files.</figcaption>
</figure>
{:/nomarkdown}

### Pin row instead of the terminal

As delivered the board carries the screw terminal. Instead, a 2.54&nbsp;mm three-pin header can go in the row behind it (J3H), in the same order GND L H, for a plug-in cable. The parts list for that build is in [downloads](#downloads). Fit one or the other, not both.

## Chaining {#chaining}

CHAIN passes power and the four controller pins this board does not use to the next board on the **same pin numbers**: the controller&rsquo;s pin 6 is on CHAIN pin 6, and so on. Pins 3 to 5 carry this board&rsquo;s CAN lines and do not reach CHAIN, so a board on CHAIN finds nothing on its own pins 3 to 5. Two rules: two boards never drive the same pin, and a pin used by one board is not free for the next.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-can" board="CAN bus adapter" in_label="C IN" chain_label="CHAIN" lane1="Pins 1, 2, 10: power and ground" lane2="Pins 3 to 5: SILENT, TD, RD" lane3="Pins 6 to 9: free controller pins" s1="direct" s2="open" s3="closed" caption="Pins 3 to 5 stop at this board (JP3 to JP5 open); pins 6 to 9 pass through JP6 to JP9 on the same numbers." %}
<div class="xb-tablewrap"><table>
  <thead><tr><th>What</th><th>Arrives on C IN</th><th>Leaves on CHAIN</th><th>Prime pin with header G_B</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V, 5&nbsp;V</td><td>Pins 1, 2</td><td>Pins 1, 2</td><td>3.3 V, 5 V</td></tr>
    <tr><td>SILENT, TD, RD</td><td>Pins 3, 4, 5</td><td>Not passed on (JP3 to JP5 open)</td><td><code>PD9</code>, <code>PB9</code>, <code>PH14</code></td></tr>
    <tr><td>Free controller pins</td><td>Pins 6, 7, 8, 9</td><td>Pins 6, 7, 8, 9 (JP6 to JP9)</td><td><code>PK0</code>, <code>PK1</code>, <code>PH8</code> (I2C3_SDA), <code>PA8</code> (I2C3_SCL)</td></tr>
    <tr><td>Ground</td><td>Pin 10</td><td>Pin 10</td><td>GND</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

A board on CHAIN that needs its pin 3, 4 or 5 does not work there. An I2C board does: the Prime&rsquo;s I2C3 lines arrive on pins 8 and 9. For example the [VL53L1X distance sensor](/extensions/vl53l1x-distance-sensor) on CHAIN gets SDA on `PH8`, SCL on `PA8` and its XSHUT input on pin 6 (`PK0`); its interrupt on pin 3 is not connected, so read it by polling. The 5&nbsp;V on pin 2 feeds every board in the chain: this board alone may take up to 215&nbsp;mA of it (calculated), so check that the controller header can supply the sum.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>5V dark</td><td>No controller-side supply: the ribbon cable is unplugged, on the wrong header or the wrong way round, or JP11 is cut.</td><td>Check the cable is pin 1 to pin 1; measure 5V against GND on the back.</td></tr>
    <tr><td>5V on, ISO 5V dark</td><td>The isolated converter is not running: the 5&nbsp;V is too low or cannot deliver the start-up current, the converter has stopped on a fault (FLT low) or overheated, or JP14 is cut.</td><td>Measure 5V under load (4.5&nbsp;V at least); measure FLT against GND; feel whether the ISOW1044 is hot.</td></tr>
    <tr><td>H or L not between 2 and 3&nbsp;V with the bus idle</td><td>GND is not wired to the bus ground, another node holds the bus dominant, or a wire is shorted.</td><td>Wire GND; unplug the other nodes one by one.</td></tr>
    <tr><td>RX never lights while another node sends</td><td>H and L swapped, a broken wire, or the other node is not sending.</td><td>Check the wiring; measure between H and L while the other node sends (it changes from 0 to about 2&nbsp;V).</td></tr>
    <tr><td>RX lit all the time</td><td>The bus is held dominant: a node is stuck sending or retrying, or H and L are shorted.</td><td>Unplug nodes one by one; measure H to L with power off.</td></tr>
    <tr><td>Other nodes report acknowledge errors</td><td>No node on the bus is allowed to answer: with stock firmware this board is listen-only.</td><td>Expected with stock Smoothieware; with your own firmware, drive SILENT low.</td></tr>
    <tr><td>Your firmware sends but TX stays dark</td><td>SILENT is high, or TD is not on FDCAN1 (<code>PB9</code>, alternate function 9), or the ribbon is on another header.</td><td>Drive <code>PD9</code> low; check the pin set-up and the header.</td></tr>
    <tr><td>Errors at a high bit rate, fine at a low one</td><td>Wrong or missing terminators, long stubs, or an untwisted pair.</td><td>Measure 60&nbsp;&Omega; between H and L with everything off; shorten the stubs.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include which lights are on, the bit rate, how many nodes and terminators the bus has, and the voltages of H and L against GND with the bus idle.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/can-bus-adapter/v23/can-bus-adapter-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/can-bus-adapter/v23/can-bus-adapter-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and manufacturer part number, with the screw terminal</td></tr>
    <tr><td><a href="/images/extensions/can-bus-adapter/v23/can-bus-adapter-bom-header-2.54mm.csv">Parts list, 2.54&nbsp;mm row (CSV)</a></td><td>The same, with a pin header in J3H instead of the terminal</td></tr>
    <tr><td><a href="/images/extensions/can-bus-adapter/v23/can-bus-adapter-gerbers.zip">Manufacturing files (ZIP)</a></td><td>Gerber and drill files</td></tr>
    <tr><td><a href="/images/extensions/can-bus-adapter/v23/can-bus-adapter-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/can-bus-adapter/v23/can-bus-adapter-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
    <tr><td><a href="/images/extensions/can-bus-adapter/v23/can-bus-adapter-isometric.png">Perspective view (PNG)</a></td><td>A render of the assembled board</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Positions are hole centres in millimetres from the corner marked 0, 0, seen from the component side. The four corner holes take M3 screws; the two cable-tie holes beside the terminal take a tie up to about 3&nbsp;mm wide; the small locating holes of the two ten-pin sockets are not shown. The bus wires leave past the bottom edge: leave about 15&nbsp;mm of room there for the wires and a screwdriver.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-can-mount-t">
  <title id="xb-can-mount-t">Mounting drawing of the CAN bus adapter, component side: outline 48 by 38 millimetres with 4 mounting holes and 2 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="265.3" y="78.0" width="429.5" height="340.0" rx="8.9" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M265.3 56H694.7"/><path d="M265.3 50V62"/><path d="M694.7 50V62"/><path d="M720.7 78.0V418.0"/><path d="M714.7 78.0h12"/><path d="M714.7 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">48</text>
  <text x="732.7" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">38</text>
  <circle cx="265.3" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="253.3" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M207.3 104.0h30" fill="none"/><path d="M241.3 104.0l-8 -4v8z"/><path d="M207.3 104.0v30" fill="none"/><path d="M207.3 138.0l-4 -8h8z"/></g>
  <text x="245.3" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="203.3" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="301.1" cy="113.8" r="14.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M282.7 113.8h36.6M301.1 95.5v36.6" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="286.7" y="148.1" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  4.00, 4.00</text>
  <circle cx="658.9" cy="113.8" r="14.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M640.6 113.8h36.6M658.9 95.5v36.6" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="673.3" y="148.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  44.00, 4.00</text>
  <circle cx="301.1" cy="382.2" r="14.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M282.7 382.2h36.6M301.1 363.9v36.6" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="286.7" y="357.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  4.00, 34.00</text>
  <circle cx="658.9" cy="382.2" r="14.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M640.6 382.2h36.6M658.9 363.9v36.6" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="673.3" y="357.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  44.00, 34.00</text>
  <circle cx="377.1" cy="382.2" r="14.3" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="439.7" cy="382.2" r="14.3" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="408.4" y="414.5" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 48 × 38&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>4.00</td><td>4.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>44.00</td><td>4.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>4.00</td><td>34.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>44.00</td><td>34.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>12.50</td><td>34.00</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>19.50</td><td>34.00</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Values at a 5&nbsp;V and 3.3&nbsp;V controller side unless stated. The last column says where each value comes from: a data sheet, a calculation, the design files or the simulation below. Nothing on this page was measured on a built board.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Controller-side supply</td><td>C IN pin 2</td><td>4.5&nbsp;V</td><td>5&nbsp;V</td><td>5.5&nbsp;V</td><td>ISOW1044 data sheet, converter supply VDD</td></tr>
    <tr><td>Logic supply</td><td>C IN pin 1</td><td>3.0&nbsp;V</td><td>3.3&nbsp;V</td><td>3.6&nbsp;V</td><td>Range used for the ISOW1044 logic figures (data sheet); the chip itself accepts 1.71 to 5.5&nbsp;V</td></tr>
    <tr><td>Controller-side current, bus idle</td><td>5&nbsp;V</td><td>—</td><td>26&nbsp;mA</td><td>46&nbsp;mA</td><td>ISOW1044 data sheet, recessive, plus about 2&nbsp;mA for the 5V light (calculated)</td></tr>
    <tr><td>Controller-side current, worst case</td><td>5&nbsp;V</td><td>—</td><td>—</td><td>215&nbsp;mA</td><td>Calculated: ISOW1044 211&nbsp;mA maximum with the bus dominant into 60&nbsp;&Omega; (data sheet), plus the lights. TI asks for at least 300&nbsp;mA available for start-up pulses of 250&nbsp;mA</td></tr>
    <tr><td>Logic current</td><td>3.3&nbsp;V</td><td>—</td><td>—</td><td>7&nbsp;mA</td><td>Calculated: ISOW1044 logic supply (data sheet maximum), gate and the three 10&nbsp;k&Omega; pull-ups held low</td></tr>
    <tr><td>Input low / high</td><td>TD, SILENT</td><td>—</td><td>—</td><td>0.8 / 2.0&nbsp;V</td><td>74LVC1G32 data sheet at 3.3&nbsp;V: below 0.8&nbsp;V reads low, above 2.0&nbsp;V high</td></tr>
    <tr><td>Output low / high</td><td>RD</td><td>VIO&nbsp;&minus;&nbsp;0.2&nbsp;V high</td><td>—</td><td>0.2&nbsp;V low</td><td>ISOW1044 data sheet at 2&nbsp;mA</td></tr>
    <tr><td>Bus recessive level</td><td>H, L against GND</td><td>2.0&nbsp;V</td><td>2.5&nbsp;V</td><td>3.0&nbsp;V</td><td>ISOW1044 data sheet, no load</td></tr>
    <tr><td>Bus dominant, differential</td><td>H to L, 60&nbsp;&Omega;</td><td>1.5&nbsp;V</td><td>—</td><td>3.0&nbsp;V</td><td>ISOW1044 data sheet</td></tr>
    <tr><td>Bus fault voltage</td><td>H, L against GND</td><td>&minus;58&nbsp;V</td><td>—</td><td>58&nbsp;V</td><td>ISOW1044 data sheet, DC</td></tr>
    <tr><td>Receiver common-mode range</td><td>H, L against GND</td><td>&minus;12&nbsp;V</td><td>—</td><td>12&nbsp;V</td><td>ISOW1044 data sheet</td></tr>
    <tr><td>Bit rate</td><td>Bus</td><td>about 10&nbsp;kbit/s</td><td>—</td><td>1 / 5&nbsp;Mbit/s</td><td>Data sheet: classical CAN / CAN FD data phase. Lower limit calculated from the 1.2&nbsp;ms minimum dominant time-out and the longest run of equal bits</td></tr>
    <tr><td>Loop delay</td><td>TD to RD</td><td>—</td><td>167&nbsp;ns</td><td>—</td><td>ISOW1044 data sheet, typical; the OR gate adds a few nanoseconds</td></tr>
    <tr><td>Terminator</td><td>H to L, JP10 bridged</td><td>118.8&nbsp;&Omega;</td><td>120&nbsp;&Omega;</td><td>121.2&nbsp;&Omega;</td><td>Design files: 1%, 1206 size, 0.25&nbsp;W</td></tr>
    <tr><td>Isolation distance</td><td>Bus side to controller side</td><td>8.1&nbsp;mm</td><td>—</td><td>—</td><td>Measured in the design files: 8.1&nbsp;mm between the ISOW1044 pin rows, 9.4&nbsp;mm everywhere else</td></tr>
    <tr><td>Isolation rating</td><td>ISOW1044</td><td>—</td><td>5000&nbsp;V&nbsp;rms</td><td>—</td><td>ISOW1044 data sheet, 60&nbsp;s withstand. Functional isolation only: the board is not tested or certified</td></tr>
    <tr><td>Operating temperature</td><td>Board</td><td><b>Open</b></td><td>—</td><td><b>Open</b></td><td>Not established; the ISOW1044 is rated &minus;40 to 125&nbsp;&deg;C (data sheet) and dissipates most when the bus is held dominant</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These limits apply to the individual parts. Use the operating values in the table above when wiring the board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Part</th><th>Stress</th><th>Limit</th><th>Basis</th></tr></thead>
  <tbody>
    <tr><td>R4 terminator</td><td>75&nbsp;mW with the bus dominant all the time at 3.0&nbsp;V</td><td>250&nbsp;mW (1206)</td><td>Calculated</td></tr>
    <tr><td>Bus side extra load</td><td>0.9&nbsp;mA for the ISO 5V light</td><td>20&nbsp;mA extra from the converter</td><td>Simulated; ISOW1044 data sheet</td></tr>
    <tr><td>RD output</td><td>0.9&nbsp;mA into RD for the RX light while low</td><td>2&nbsp;mA for the 0.2&nbsp;V figure</td><td>Simulated; ISOW1044 data sheet</td></tr>
    <tr><td>Lights</td><td>2.2&nbsp;mA red, 0.9&nbsp;mA blue, 1.0&nbsp;mA yellow</td><td>20&nbsp;mA each</td><td>Simulated, generic LED models; W&uuml;rth data sheets</td></tr>
    <tr><td>CANH, CANL</td><td>&plusmn;58&nbsp;V DC against the bus ground</td><td>Absolute maximum</td><td>ISOW1044 data sheet</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

Three circuits were simulated in ngspice: the transmit gate with every state of the TX and SILENT pins, the four light currents, and the supply budget with the terminator power. The ISOW1044 is taken from its data sheet, not simulated. These are not measurements.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Check</th><th>Result</th><th>Accepted range</th></tr></thead>
  <tbody>
    <tr><td>Controller pins not driven: transceiver TXD (pull-ups)</td><td>3.30&nbsp;V, recessive</td><td>at least 3.2&nbsp;V</td></tr>
    <tr><td>SILENT low, TX low: transceiver TXD</td><td>0.00&nbsp;V, dominant</td><td>up to 0.1&nbsp;V</td></tr>
    <tr><td>SILENT low, TX high: transceiver TXD</td><td>3.30&nbsp;V, recessive</td><td>at least 3.2&nbsp;V</td></tr>
    <tr><td>SILENT high, TX low: transceiver TXD (listen only)</td><td>3.30&nbsp;V, recessive</td><td>at least 3.2&nbsp;V</td></tr>
    <tr><td>Red 5V light current</td><td>2.16&nbsp;mA</td><td>1.0 to 3.0&nbsp;mA</td></tr>
    <tr><td>Blue TX light current, dominant / recessive</td><td>0.88&nbsp;mA / 0.0&nbsp;&micro;A</td><td>0.5 to 2.0&nbsp;mA / up to 10&nbsp;&micro;A</td></tr>
    <tr><td>Blue RX light current into the transceiver&rsquo;s RXD while low</td><td>0.88&nbsp;mA</td><td>0.5 to 2.0&nbsp;mA (RXD is rated 2&nbsp;mA)</td></tr>
    <tr><td>Yellow ISO 5V light current</td><td>0.96&nbsp;mA</td><td>0.5 to 1.5&nbsp;mA</td></tr>
    <tr><td>Controller 5&nbsp;V draw, worst case (bus dominant into 60&nbsp;&Omega;, lights on)</td><td>215&nbsp;mA</td><td>up to 220&nbsp;mA</td></tr>
    <tr><td>Controller 3.3&nbsp;V draw (pull-ups, gate, transceiver logic side)</td><td>7.0&nbsp;mA</td><td>up to 10&nbsp;mA</td></tr>
    <tr><td>Extra load on the isolated 5&nbsp;V (yellow light)</td><td>0.91&nbsp;mA</td><td>up to 20&nbsp;mA</td></tr>
    <tr><td>Terminator R4 power, bus dominant all the time</td><td>75&nbsp;mW</td><td>up to 125&nbsp;mW (rated 250&nbsp;mW)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated or measured: the ISOW1044 inside (driver, receiver, converter and their timing come from the data sheet), bus timing over a real cable, the converter&rsquo;s radiated noise, insulation strength (rated by the chip and by the spacing measured in the design files), and a wiring fault: up to 58&nbsp;V on H or L with JP10 bridged would put far more than its rating into the terminator. The transceiver is rated for it; the terminator is not.

## Appendix: datasheets {#datasheets}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Part</th><th>Data sheet</th><th>Used for</th></tr></thead>
  <tbody>
    <tr><td>U1</td><td><a href="/images/extensions/can-bus-adapter/datasheets/isow1044.pdf">TI ISOW1044, SLLSFF7B (PDF, local copy)</a></td><td>Isolated CAN FD transceiver with its own isolated converter</td></tr>
    <tr><td>U2</td><td><a href="https://www.ti.com/lit/ds/symlink/sn74lvc1g32.pdf">TI SN74LVC1G32</a></td><td>OR gate that holds the bus recessive while SILENT is high</td></tr>
    <tr><td>FB1, FB2</td><td><a href="https://www.murata.com/en-us/products/productdetail?partno=BLM15EX331SN1%23">Murata BLM15EX331SN1</a></td><td>Ferrite beads on the isolated supply</td></tr>
    <tr><td>J3</td><td><a href="https://www.phoenixcontact.com/en-pc/products/pcb-terminal-block-mkds-15-3-1935174">Phoenix Contact MKDS 1,5/ 3, 5.0 mm (1935174)</a></td><td>5&nbsp;mm bus terminal</td></tr>
    <tr><td>J3H</td><td><a href="https://www.samtec.com/products/tsw">Samtec TSW</a></td><td>2.54&nbsp;mm pin header alternative</td></tr>
    <tr><td>D1 to D4</td><td><a href="https://www.we-online.com/components/products/datasheet/150060RS75000.pdf">W&uuml;rth WL-SMCW 0603</a></td><td>Status lights</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <a href="/images/extensions/can-bus-adapter/datasheets/isow1044.pdf"><img src="/images/extensions/can-bus-adapter/datasheets/isow1044-page1.png" alt="First page of the TI ISOW1044 data sheet: isolated CAN FD transceiver with integrated low-emissions DC-DC converter, features, applications and a simplified diagram." loading="lazy"></a>
  <figcaption>First page of the ISOW1044 data sheet. Select it to open the full PDF.</figcaption>
</figure>
{:/nomarkdown}
