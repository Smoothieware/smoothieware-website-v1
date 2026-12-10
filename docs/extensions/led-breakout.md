---
layout: default
title: "LED Breakout"
description: "Nine lights on one Gadgeteer port of a Smoothieboard: 5 V, 3.3 V and one light per signal pin, lit while the pin is low. Wiring with real boards, switch-module examples for V2 and V1, watching an endstop board through the chain socket, pinout, limits and files."
permalink: /extensions/led-breakout
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Indicators</p>
    <span id="led-breakout"></span>
    <p class="xb-lead">See at a glance what the seven signal pins of a controller port are doing: each blue light is on while its pin is low. Two more lights show that 5&nbsp;V and 3.3&nbsp;V arrive. Use it as a row of indicator lights that Smoothieware switches with its <code>switch</code> module, or plug it between a port and another board to watch that board&rsquo;s signals: the chain socket passes all seven pins straight on. One ten-way ribbon cable, no chip, nothing to set up for watching.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/led-breakout/v19/led-breakout-diagram.png" alt="Top view of the LED breakout: two ten-pin ribbon sockets Y IN and CHAIN along the top edge, the title LED BREAKOUT and the note LOW = LIT under them, a line of nine lights across the middle labelled 5V, 3V3 and 3 to 9, two rows of small resistors below the lights, the version and licence along the bottom edge, and four mounting holes in the corners.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>7</b><span>blue lights, one per signal pin 3 to 9</span></div>
  <div class="xb-stat"><b>Low = lit</b><span>the light shows a low pin, the pin never sees more than 3.3&nbsp;V</span></div>
  <div class="xb-stat"><b>1.7&nbsp;mA</b><span>per lit light, from 3.3&nbsp;V into the pin (simulated)</span></div>
  <div class="xb-stat"><b>switch</b><span>module of Smoothieware V1 and V2, no new code</span></div>
  <div class="xb-stat"><b>Straight</b><span>chain: all seven pins pass on to the next board</span></div>
  <div class="xb-stat"><b>30 × 25</b><span>millimetres, four M3 holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Prototype design, not built or tested yet.</b> The numbers on this page come from the parts&rsquo; data sheets, calculations and circuit simulation, not from measurements on a real board.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Each light is a small load on its pin.</b> A lit light draws about 1.7&nbsp;mA from 3.3&nbsp;V into the pin. An input that relies on a pull-down, or a sensor output too weak to sink that current, reads wrong while its light is connected: cut that light&rsquo;s link on the back (see <a href="#options">options</a>). An unlit light means high, floating or unpowered.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Show the state of the seven signal pins of one controller port; indicator lights for Smoothieware&rsquo;s <code>switch</code> module</td></tr>
    <tr><td>Signal lights</td><td>Seven blue lights (Kingbright APT1608QBC/D, 0603), one per socket pin 3 to 9; each from 3.3&nbsp;V through 330&nbsp;&Omega; into the pin, lit while the pin is low</td></tr>
    <tr><td>Supply lights</td><td>Red 5V (APT1608SURCK, 3.3&nbsp;k&Omega;) and green 3V3 (APT1608CGCK, 1&nbsp;k&Omega;)</td></tr>
    <tr><td>Controller</td><td>Smoothieboard V2 Prime, any header with GPIO pins (header G_F in the examples) and a ten-way ribbon cable; Smoothieboard V1 with wires soldered to pads on the back</td></tr>
    <tr><td>Firmware</td><td>Nothing to watch pins. To drive lights: the <code>switch</code> module, output type <code>digital</code> or <code>sigmadeltapwm</code>, with <code>!</code> on the pin, in V2 and V1</td></tr>
    <tr><td>Supply</td><td>3.3&nbsp;V: 1.3&nbsp;mA with every signal light off, 13&nbsp;mA with all seven on; 5&nbsp;V: 1&nbsp;mA for the red light only</td></tr>
    <tr><td>Chaining</td><td>CHAIN socket: power, ground and all seven pins pass straight on, the pins through links on the back that are closed as delivered</td></tr>
    <tr><td>Options</td><td>Nine disable links on the back, one per light; seven chain links; three test pads (GND, 3V3, 5V)</td></tr>
    <tr><td>Size</td><td>30 &times; 25&nbsp;mm, four M3 holes on a 20 &times; 10&nbsp;mm pattern</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a>, <a href="/smoothieboard-v1">Smoothieboard V1</a></td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its conditions is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the ribbon sockets at the top. The solder links and test pads are on the back; they are shown under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/led-breakout/v19/led-breakout-diagram.png" alt="Top view of the LED breakout with 9 numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:26.6%;top:15.6%">1<span class="xb-pop"><b>Controller socket Y IN (J1)</b> — a 2&times;5, 1.27&nbsp;mm Gadgeteer socket for the ribbon cable from the controller (header G_F in the examples). It brings 3.3&nbsp;V, 5&nbsp;V, ground and the seven watched pins 3 to 9. <i>Printed Y IN under it. Pin 1 is the inner left contact, under the small triangle.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:73.4%;top:15.6%">2<span class="xb-pop"><b>Chain socket CHAIN (J2)</b> — for the next board. Power and ground pass directly, pins 3 to 9 through the links JP3 to JP9 on the back, each to the same pin number. <i>Printed CHAIN under it.</i></span></a>
      <a class="xb-mk" href="#tour-3" style="left:50.0%;top:77.5%">3<span class="xb-pop"><b>Resistors (R1 to R9)</b> — one per light, in two rows below the lights, between the bottom mounting holes: 3.3&nbsp;k&Omega; for the 5V light, 1&nbsp;k&Omega; for the 3V3 light and 330&nbsp;&Omega; for each signal light. They set each light to about 1 to 1.7&nbsp;mA.</span></a>
      <a class="xb-mk xb-pl" href="#tour-4" style="left:9.4%;top:56.9%">4<span class="xb-pop"><b>5V supply light (D1)</b> — red, at the left end of the line: on while the controller&rsquo;s 5&nbsp;V reaches the board. <i>Printed 5V under it.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-5" style="left:19.4%;top:56.9%">5<span class="xb-pop"><b>3V3 supply light (D2)</b> — green, next to it: on while the controller&rsquo;s 3.3&nbsp;V reaches the board. All the signal lights are fed from this rail, so if it is dark they stay dark too. <i>Printed 3V3 under it.</i></span></a>
      <a class="xb-mk" href="#tour-6" style="left:59.4%;top:56.9%">6<span class="xb-pop"><b>Signal lights 3 to 9 (D3 to D9)</b> — seven blue lights, one per socket pin, each on while its pin is low. <i>Printed 3 to 9 under them; LOW = LIT is printed under the board title.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:37.0%;top:42.8%">7<span class="xb-pop"><b>LOW = LIT</b> — printed under the board title as a reminder: a blue light is on while its pin is low, and off while the pin is high or not driven.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:24.8%;top:92.0%">8<span class="xb-pop"><b>Version and licence</b> — v19, the board revision this page documents, and the open hardware licence CERN-OHL-S-2.0. The back carries the address of this page.</span></a>
      <a class="xb-mk xb-pl" href="#tour-9" style="left:18.8%;top:77.8%">9<span class="xb-pop"><b>Mounting holes</b> — four M3 holes on a 20&nbsp;&times;&nbsp;10&nbsp;mm pattern, not connected to anything. See mounting dimensions.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller socket Y IN (J1)</b> — a 2&times;5, 1.27&nbsp;mm Gadgeteer socket for the ribbon cable from the controller (header G_F in the examples). It brings 3.3&nbsp;V, 5&nbsp;V, ground and the seven watched pins 3 to 9. <small>Printed Y IN under it. Pin 1 is the inner left contact, under the small triangle.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket CHAIN (J2)</b> — for the next board. Power and ground pass directly, pins 3 to 9 through the links JP3 to JP9 on the back, each to the same pin number. <small>Printed CHAIN under it.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Resistors (R1 to R9)</b> — one per light, in two rows below the lights, between the bottom mounting holes: 3.3&nbsp;k&Omega; for the 5V light, 1&nbsp;k&Omega; for the 3V3 light and 330&nbsp;&Omega; for each signal light. They set each light to about 1 to 1.7&nbsp;mA.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>5V supply light (D1)</b> — red, at the left end of the line: on while the controller&rsquo;s 5&nbsp;V reaches the board. <small>Printed 5V under it.</small></div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>3V3 supply light (D2)</b> — green, next to it: on while the controller&rsquo;s 3.3&nbsp;V reaches the board. All the signal lights are fed from this rail, so if it is dark they stay dark too. <small>Printed 3V3 under it.</small></div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Signal lights 3 to 9 (D3 to D9)</b> — seven blue lights, one per socket pin, each on while its pin is low. <small>Printed 3 to 9 under them; LOW = LIT is printed under the board title.</small></div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>LOW = LIT</b> — printed under the board title as a reminder: a blue light is on while its pin is low, and off while the pin is high or not driven.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Version and licence</b> — v19, the board revision this page documents, and the open hardware licence CERN-OHL-S-2.0. The back carries the address of this page.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Mounting holes</b> — four M3 holes on a 20&nbsp;&times;&nbsp;10&nbsp;mm pattern, not connected to anything. See <a href="#mounting">mounting dimensions</a>.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### Y IN: controller socket

Connect Y IN to a header of the Smoothieboard V2 Prime with a straight ten-way cable. The examples use header **G_F**, whose seven signal pins are plain GPIO pins that no default configuration uses. The last column gives each pin on G_F, checked against the V2 pin list; another header has other pins.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>On this board</th><th>Prime G_F</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Feeds the seven blue lights and the green 3V3 light; passed to CHAIN pin 1</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Only the red 5V light; passed to CHAIN pin 2</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">P3</span></td><td>Blue light 3; through link JP3 to CHAIN pin 3</td><td><code>PB1</code> (not 5&nbsp;V tolerant)</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">P4</span></td><td>Blue light 4; through JP4 to CHAIN pin 4</td><td><code>PJ4</code></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">P5</span></td><td>Blue light 5; through JP5 to CHAIN pin 5</td><td><code>PA4</code> (not 5&nbsp;V tolerant)</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">P6</span></td><td>Blue light 6; through JP6 to CHAIN pin 6</td><td><code>PG0</code></td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">P7</span></td><td>Blue light 7; through JP7 to CHAIN pin 7</td><td><code>PJ3</code></td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">P8</span></td><td>Blue light 8; through JP8 to CHAIN pin 8</td><td><code>PG1</code> (not 5&nbsp;V tolerant)</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">P9</span></td><td>Blue light 9; through JP9 to CHAIN pin 9</td><td><code>PJ2</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground of the 5V and 3V3 lights; passed to CHAIN pin 10</td><td>GND</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Socket contact layout">
  <svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-lb-sock-t"><title id="xb-lb-sock-t">Socket Y IN seen from above with the board edge at the top: even pins 2, 4, 6, 8 and 10 in the row along the edge from left to right, odd pins 1, 3, 5, 7 and 9 in the inner row; pin 1 at the inner left, under the small triangle. Pin 1 is 3.3 V, pin 2 is 5 V, pins 3 to 9 are the seven watched pins, pin 10 is ground.</title><path d="M240 40H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="28" text-anchor="middle" font-size="14" fill="#ffcc33">board edge (north)</text><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="14" fill="#ff5d5d">3.3 V</text><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><text x="340" y="82" text-anchor="middle" font-size="14" fill="#ff9f43">5 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">P3</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><text x="420" y="82" text-anchor="middle" font-size="14" fill="#5fb3ff">P4</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">P5</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><text x="500" y="82" text-anchor="middle" font-size="14" fill="#5fb3ff">P6</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">P7</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><text x="580" y="82" text-anchor="middle" font-size="14" fill="#5fb3ff">P8</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">P9</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><text x="660" y="82" text-anchor="middle" font-size="14" fill="#939393">GND</text><path d="M330 222 l10 -14 l10 14z" fill="#e4e4e4"/><text x="500" y="300" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 1 under the small triangle; CHAIN beside it has the same layout</text></svg>
  </div>
  <figcaption>Y IN seen from the component side. CHAIN beside it has the same layout.</figcaption>
</figure>
{:/nomarkdown}

The lights connect to 3.3&nbsp;V, not 5&nbsp;V, so the board never lifts a pin above 3.3&nbsp;V; three pins of G_F would not survive more.

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-red"></span>5V</th><th><span class="xb-led xb-led-green"></span>3V3</th><th><span class="xb-led xb-led-blue"></span>3 to 9</th></tr></thead><tbody>
<tr><th>Where</th><td>Left end of the line</td><td>Second from the left</td><td>The seven lights to the right, each above its pin number</td></tr>
<tr><th>Lit means</th><td>The 5&nbsp;V of the controller reaches the board</td><td>The 3.3&nbsp;V of the controller reaches the board; the blue lights can work</td><td>That pin is low (below about 1&nbsp;V)</td></tr>
<tr><th>Dark means</th><td>No 5&nbsp;V, or link JP11 cut</td><td>No 3.3&nbsp;V, or link JP12 cut</td><td>The pin is high, floating or not driven, or its link is cut</td></tr>
<tr><th>Turn off by cutting</th><td>JP11</td><td>JP12</td><td>JP13 to JP19 (light 3 to light 9)</td></tr></tbody></table></div>
{:/nomarkdown}

A pin that switches faster than the eye can follow shows as a dimmed light: brightness follows the share of time the pin is low.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime with Smoothieware V2 and a free header (G_F in the examples), or a Smoothieboard V1 (wires soldered to the back, see <a href="#config-v1">example 5</a>).</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>1.27&nbsp;mm pitch, 2×5 connectors at both ends, wired pin 1 to pin 1. A 2.54&nbsp;mm jumper cable does not fit. A second cable to chain another board.</span></div><div class="xb-card"><b>Mounting</b><span>Four M3 screws and spacers, so the back touches no metal. Or leave the board hanging on its cable for a quick check.</span></div><div class="xb-card"><b>A sharp knife</b><span>Only to cut a link on the back; a solder blob closes it again.</span></div></div>
{:/nomarkdown}

## Get started {#get-started}

This test turns light 3 on and off from the console. It takes two minutes and needs nothing but the cable.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1200 640" role="img" aria-labelledby="xb-lb-start-t"><title id="xb-lb-start-t">Get started: a ten-way ribbon cable joins header G_F of a Smoothieboard V2 Prime to the Y IN socket, the left of the two sockets along the top edge of the LED breakout. Nothing else is connected.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="120.0" width="400.0" height="400.0"/><image href="/images/extensions/led-breakout/v19/led-breakout-diagram.png" x="660.0" y="170.0" width="480.0" height="404.8"/><path d="M201.1 338.4 L560.0 338.4 L560.0 90.0 L787.1 90.0 L787.1 232.4" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 338.4 L560.0 338.4 L560.0 90.0 L787.1 90.0 L787.1 232.4" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><text x="210" y="548" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="600" y="70" font-size="19" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN, pin 1 to pin 1</text><text x="900" y="600" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">LED breakout</text></svg>
  </div>
  <figcaption>Minimal wiring: one ribbon cable from header G_F of the Prime to Y IN. The CHAIN socket stays empty for this test.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Switch the controller off</h3>
    <p>Leave every solder link as delivered.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the cable</h3>
    <p>Plug the ribbon cable into header <b>G_F</b> of the Prime and into <b>Y IN</b>, the left socket, pin 1 to pin 1 (the triangle on each socket). Leave CHAIN empty.</p>
  </li>
  <li class="xb-step">
    <h3>Configure and power up</h3>
    <p>Add the lines of <a href="#config-light">example 1</a> to the configuration file and restart.</p>
    <p class="xb-expect">Red 5V and green 3V3 are on. Light 3 is off. Some of lights 4 to 9 may glow faintly or be on: those pins are not configured, so nothing holds them high.</p>
  </li>
  <li class="xb-step">
    <h3>Switch it</h3>
    <p>Send <code>M42</code>, then <code>M43</code>. Or type <code>switch led3 on</code> and <code>switch led3 off</code> in the console.</p>
    <p class="xb-expect">Light 3 turns on, then off.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Watching pins needs no setting: the lights show the pins whatever drives them. To drive a light from G-code, give its pin to Smoothieware&rsquo;s `switch` module as an output. The settings below were checked against the Smoothieware V2 source code and its sample configuration; the V1 example follows the V1 source and sample configuration.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Turn a light on and off from G-code or the console</td><td><a href="/switch">Switch</a>, digital output</td><td><a href="#config-light">1. Light on M42, off M43</a></td></tr>
    <tr><td>A dimmable light, for example to show a fan speed</td><td><a href="/switch">Switch</a>, <code>sigmadeltapwm</code> output</td><td><a href="#config-dim">2. Dimmable light</a></td></tr>
    <tr><td>A light that comes on when the machine halts</td><td><a href="/switch">Switch</a>, <code>halt_set_to</code></td><td><a href="#config-halt">3. Halt light</a></td></tr>
    <tr><td>See what the switches on an endstop board do</td><td><a href="/endstops">Endstops</a>, nothing for the lights</td><td><a href="#config-watch">4. Watch an endstop board</a></td></tr>
    <tr><td>Use the board on a Smoothieboard V1</td><td><a href="/switch">Switch</a> (V1)</td><td><a href="#config-v1">5. Smoothieboard V1</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The settings that matter for this board:

- **`output_pin`** is the pin of the light, with **`!`** after it: the light is on while the pin is low, and `!` makes `on` drive it low. Pins of G_F: see the [pinout](#pinout).
- **`output_type`** must be given in V2: `digital` for on and off, `sigmadeltapwm` for a light whose brightness follows the `S` value. V2 refuses a switch without it.
- **`input_on_command`** and **`input_off_command`** name the G-code that switches the light. Each light needs its own pair, or the same M-code with its own **`subcode`** (`M106.3` for subcode 3).
- **`startup_state`** sets the light at power-up, **`halt_set_to`** what it does when the machine halts.

Merge the lines into your configuration file, adding to a section that already exists. Each controller pin can be used by one entry only.

### 1. Light on M42, off M43 (Switch) {#config-light}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> Light 3 on G_F pin 3 (<code>PB1</code>), wired as in <a href="#get-started">Get started</a>.</p>{:/nomarkdown}

```ini
[switch]
led3.enable = true                # enable this switch
led3.input_on_command = M42       # G-code that turns light 3 on
led3.input_off_command = M43      # and off
led3.output_pin = PB1!            # G_F pin 3; ! because the light is on while the pin is low
led3.output_type = digital        # on or off
led3.startup_state = false        # off at power-up
```

`switch led3 on`, `switch led3 off` and `switch` alone (a list of every switch with its state) work from the console as well. The other six lights work the same way with their own name, pin and commands, for example `M44`/`M45` for `PJ4!`; check that the codes you pick are not used by another module.

### 2. Dimmable light (Switch) {#config-dim}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> Light 4 on G_F pin 4 (<code>PJ4</code>) follows an <code>S</code> value from 0 to 255, here on <code>M106.4</code>, so it can show the speed you give a part-cooling fan with the same number.</p>{:/nomarkdown}

```ini
[switch]
led4.enable = true                # enable this switch
led4.input_on_command = M106.4    # M106.4 S128 sets half brightness
led4.input_off_command = M107.4   # off
led4.output_pin = PJ4!            # G_F pin 4, inverted: on drives the pin low
led4.output_type = sigmadeltapwm  # software PWM on any pin, value from the S parameter
led4.max_pwm = 255                # full scale
```

The subcode `.4` keeps it apart from the fan itself on `M106`. Sigma-delta PWM switches far faster than the eye sees, so the light dims smoothly; with `!` an `S` of 255 is fully on.

### 3. Halt light (Switch) {#config-halt}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> Light 5 on G_F pin 5 (<code>PA4</code>) comes on when Smoothieware halts (an alarm, a kill button, a limit switch).</p>{:/nomarkdown}

```ini
[switch]
alarm.enable = true               # enable this switch
alarm.input_on_command = M46      # turn on by hand (test)
alarm.input_off_command = M47     # turn off again after M999
alarm.output_pin = PA4!           # G_F pin 5, inverted
alarm.output_type = digital
alarm.startup_state = false       # off at power-up
alarm.halt_set_to = true          # on when the machine halts
```

The light stays on after `M999` clears the halt, until `M47` turns it off; put `M47` after `M999` in your habit or your host&rsquo;s reset macro.

### 4. Watch an endstop board (Endstops) {#config-watch}

{::nomarkdown}
<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> The LED breakout sits between header G_F and a <a href="/extensions/endstop-inputs-basic">basic endstop board</a>: a ribbon from G_F to Y IN, a second one from CHAIN to the endstop board&rsquo;s INPUT. Light 3 then shows input INP0, light 4 INP1, and so on. The lights need no configuration; the endstops are set up as on the endstop board&rsquo;s own page.</p>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Watching an endstop board">
  <svg viewBox="0 0 1200 900" role="img" aria-labelledby="xb-lb-watch-t"><title id="xb-lb-watch-t">Watching an endstop board: a ribbon cable joins header G_F of the Prime to Y IN of the LED breakout; a second ribbon joins the CHAIN socket of the LED breakout to the INPUT socket of the basic endstop board. A lever microswitch on input INP0 of the endstop board has its C tab wired to the minus pin and its NC tab to the S pin.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="160.0" width="400.0" height="400.0"/><image href="/images/extensions/led-breakout/v19/led-breakout-diagram.png" x="560.0" y="60.0" width="330.0" height="278.3"/><image href="/images/extensions/led-breakout/v19/equipment/endstop-inputs-basic-diagram.png" x="560.0" y="560.0" width="474.0" height="234.0"/><image href="/images/extensions/led-breakout/v19/equipment/lever-microswitch-generic.png" x="1010.0" y="330.0" width="168.0" height="162.0"/><path d="M802.6 102.9 L802.6 36.0 L930.0 36.0 L930.0 860.0 L746.0 860.0 L746.0 765.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M802.6 102.9 L802.6 36.0 L930.0 36.0 L930.0 860.0 L746.0 860.0 L746.0 765.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M201.1 378.4 L520.0 378.4 L520.0 40.0 L647.4 40.0 L647.4 102.9" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 378.4 L520.0 378.4 L520.0 40.0 L647.4 40.0 L647.4 102.9" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M1046.0 471.6 L1046.0 520.0 L635.0 520.0 L635.0 587.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1046.0 471.6 L1046.0 520.0 L635.0 520.0 L635.0 587.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M1142.0 471.6 L1142.0 540.0 L650.2 540.0 L650.2 587.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1142.0 471.6 L1142.0 540.0 L650.2 540.0 L650.2 587.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="1046.0" cy="471.6" r="4.5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="635.0" cy="587.0" r="4.5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1142.0" cy="471.6" r="4.5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="650.2" cy="587.0" r="4.5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="588" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="500" y="22" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="960" y="885" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: CHAIN to INPUT</text><text x="1094" y="312" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">X min switch</text><text x="1094" y="520" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">C to &#8722;, NC to S</text><text x="725" y="330" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">LED breakout</text><text x="797" y="815" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">basic endstop board</text></svg>
  </div>
  <figcaption>The LED breakout between header G_F and the basic endstop board. The light of pin 3 shows input INP0: on while the normally closed switch rests closed, off when it is pressed or its wire breaks.</figcaption>
</figure>
{:/nomarkdown}

```ini
[endstops]
minx.enable           = true
minx.pin              = PB1^         # INP0 of the endstop board, G_F pin 3, light 3
minx.axis             = X
minx.homing_direction = home_to_min
minx.homing_position  = 0
minx.max_travel       = 300          # a little more than the axis length, mm
minx.fast_rate        = 30           # mm/s for the first approach
minx.slow_rate        = 5            # mm/s for the accurate approach
minx.retract          = 5            # mm to back off between the two
minx.limit_enable     = false
```

With a normally closed switch from INP0 to ground, light 3 is on while the switch rests and goes dark when the switch is pressed, or when its wire breaks: a broken wire shows at a glance. Compare with `M119`, which reports the same input. The internal pull-up (`^`) holds the pin high when the switch opens; the light does not change that, since it draws no current while the pin is high.

### 5. Smoothieboard V1 {#config-v1}

The ribbon sockets do not fit a Smoothieboard V1. Solder wires to the back of the board (see [test pads](#test-pads)): pad **3V3** to a 3.3&nbsp;V pin of the V1, **GND** to ground, and for each light you need, the pad of its chain link (numbered 3 to 9) nearer the middle of the board (the lower pad with the sockets at the top) to a free V1 pin. Wire pad **5V** to a 5&nbsp;V pin as well if you want the red 5V light.

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V1</span> Light 3 on V1 pin <code>2.4</code>, the free pin of the V1 sample configuration&rsquo;s <code>misc</code> switch.</p>{:/nomarkdown}

```ini
switch.led3.enable              true      # enable this switch
switch.led3.input_on_command    M42       # turn light 3 on
switch.led3.input_off_command   M43       # and off
switch.led3.output_pin          2.4!      # wired to chain link 3; ! because low lights it
switch.led3.output_type         digital   # on or off
```

V1 pins are 5&nbsp;V tolerant, but the light still pulls its pin only towards 3.3&nbsp;V. Do not wire a pad to a V1 output that drives a MOSFET or another load.

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M42</code>, <code>M43</code> (as configured)</td><td>Turn the light of example 1 on and off.</td></tr>
    <tr><td><code>M106.4 S128</code>, <code>M107.4</code></td><td>Half brightness, then off, for the light of example 2.</td></tr>
    <tr><td><code>switch led3 on</code>, <code>switch led3 off</code></td><td>V2 console: the same by name. A number instead of on or off sets the value of a <code>sigmadeltapwm</code> light.</td></tr>
    <tr><td><code>switch</code></td><td>V2 console: lists every switch with its state.</td></tr>
    <tr><td><code>M119</code></td><td>Reports the endstop inputs; compare with the lights in example 4.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know

- **An unconfigured pin floats.** Its light may be off, glow faintly or flicker; that tells you nothing. Watch only pins that something drives or pulls up.
- **A pin with a pull-down reads wrong.** The light and its resistor pull the pin up to around 1&nbsp;V through the light, close to the limit where the controller stops reading low. Cut that light&rsquo;s link (JP13 to JP19) for an input configured with `v`.
- **Open-drain and weak outputs.** A sensor output that can sink only a fraction of a milliamp, or one behind a high series resistor, may not pull the pin low enough with the light connected. Cut the link if the reading changes when the board is plugged in.
- **One pin, one module.** A pin given to a switch here cannot also be an endstop or a fan in the same configuration.

## How it works {#how-it-works}

Each signal light sits between 3.3&nbsp;V and its pin: 3.3&nbsp;V, a 330&nbsp;&Omega; resistor, the blue light, its disable link on the back, then the pin. While the pin is low, about 1.7&nbsp;mA flows from 3.3&nbsp;V through the light into the pin and the light is on. While the pin is high, both ends of the light sit at 3.3&nbsp;V and no current flows. The board has no chip, no buffer and no capacitor: the pins reach the CHAIN socket unchanged.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal light circuit">
  <svg viewBox="0 0 1000 200" role="img" aria-labelledby="xb-lb-path-t"><title id="xb-lb-path-t">One signal light: 3.3 V, then a 330 ohm resistor, then the blue light from anode to cathode, then its disable link on the back, then the socket pin. While the pin is low, current flows and the light is on; while it is high or the link is cut, no current flows.</title><rect x="20" y="50" width="170" height="90" rx="8" fill="#1f2226" stroke="#ff5d5d" stroke-width="2"/><text x="105" y="92" text-anchor="middle" font-size="19" font-weight="700" fill="#ff5d5d">3.3 V</text><text x="105" y="118" text-anchor="middle" font-size="14" fill="#b3b3b3">socket pin 1</text><rect x="216" y="50" width="170" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="2"/><text x="301" y="92" text-anchor="middle" font-size="19" font-weight="700" fill="#e4e4e4">330 &#937;</text><text x="301" y="118" text-anchor="middle" font-size="14" fill="#b3b3b3">R3 to R9</text><path d="M190 95 H212" stroke="#e4e4e4" stroke-width="3"/><path d="M212 95 l-9 -6 v12z" fill="#e4e4e4"/><rect x="412" y="50" width="170" height="90" rx="8" fill="#1f2226" stroke="#5fb3ff" stroke-width="2"/><text x="497" y="92" text-anchor="middle" font-size="19" font-weight="700" fill="#5fb3ff">blue light</text><text x="497" y="118" text-anchor="middle" font-size="14" fill="#b3b3b3">D3 to D9</text><path d="M386 95 H408" stroke="#e4e4e4" stroke-width="3"/><path d="M408 95 l-9 -6 v12z" fill="#e4e4e4"/><rect x="608" y="50" width="170" height="90" rx="8" fill="#1f2226" stroke="#e0b84a" stroke-width="2"/><text x="693" y="92" text-anchor="middle" font-size="19" font-weight="700" fill="#e0b84a">disable link</text><text x="693" y="118" text-anchor="middle" font-size="14" fill="#b3b3b3">JP13 to JP19, back</text><path d="M582 95 H604" stroke="#e4e4e4" stroke-width="3"/><path d="M604 95 l-9 -6 v12z" fill="#e4e4e4"/><rect x="804" y="50" width="170" height="90" rx="8" fill="#1f2226" stroke="#5fb3ff" stroke-width="2"/><text x="889" y="92" text-anchor="middle" font-size="19" font-weight="700" fill="#5fb3ff">pin 3 to 9</text><text x="889" y="118" text-anchor="middle" font-size="14" fill="#b3b3b3">to the controller</text><path d="M778 95 H800" stroke="#e4e4e4" stroke-width="3"/><path d="M800 95 l-9 -6 v12z" fill="#e4e4e4"/><text x="500" y="180" text-anchor="middle" font-size="15" fill="#d0d0d0">current flows, and the light is on, only while the pin is low</text></svg>
  </div>
  <figcaption>The path of one signal light. The 3V3 and 5V lights are the same, from their rail to ground, with 1&nbsp;k&Omega; and 3.3&nbsp;k&Omega;.</figcaption>
</figure>
{:/nomarkdown}

The 5V and 3V3 lights are the same circuit from their rail to ground: red with 3.3&nbsp;k&Omega; on 5&nbsp;V, green with 1&nbsp;k&Omega; on 3.3&nbsp;V, about 1&nbsp;mA each. Blue lights need about 2.7&nbsp;V at these small currents, close to the 3.3&nbsp;V they get: a part at the high end of the data sheet&rsquo;s forward-voltage spread, or a controller rail at 3.0&nbsp;V, gives a dimmer light (about 1.1&nbsp;mA at 3.0&nbsp;V in the simulation).

## Options {#options}

### Light links JP11 to JP19

One link per light on the back, closed as delivered, each right behind its light, with the light&rsquo;s label printed just below it: JP11 for 5V, JP12 for 3V3, JP13 to JP19 for lights 3 to 9. A signal light&rsquo;s link sits between the light and its pin, so cutting it leaves the pin with no load at all. Cut it with a sharp knife; a solder blob across the two pads closes it again.

### Chain links JP3 to JP9

Seven links on the back, closed as delivered, in two staggered rows under the sockets, each with its pin number (3 to 9) printed just below it. Each joins Y IN pin 3 to 9 to the same CHAIN pin. Cut one to keep that pin away from the chained board; the light still shows the pin.

### Test pads {#test-pads}

Three round pads on the back between the two bottom holes, named below them: **GND**, **3V3** and **5V**. For a pin, use the pad of its chain link nearer the middle of the board (the lower pad with the sockets at the top), which is joined to Y IN: clip a meter or logic analyser on it, or solder a wire to it to drive the light from a Smoothieboard V1 ([example 5](#config-v1)). A wire soldered there leaves the link closed.

{::nomarkdown}
<figure class="xb-fig">
  <img src="/images/extensions/led-breakout/v19/led-breakout-back.png" alt="The back of the LED breakout: seven chain links in two staggered rows under the sockets, each with its number 3 to 9 just below it; nine light links in a line across the middle, one right behind each light and named below it (5V, 3V3, 3 to 9); three round test pads between the bottom holes named GND, 3V3 and 5V; and the web address along the bottom edge.">
  <figcaption>The back of the board, seen from behind (left and right swapped), with the links and test pads. A render of the design files.</figcaption>
</figure>
{:/nomarkdown}

## Chaining {#chaining}

CHAIN passes everything on: power and ground directly, pins 3 to 9 through the closed links JP3 to JP9, each to the same pin number. The LED breakout takes no pin for itself, so a board on CHAIN works as if it were on the header, and the lights show what it does with the pins.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-lb" board="LED breakout" in_label="Y IN" chain_label="CHAIN" lane1="pin 3" lane2="pin 4" lane3="pin 9" s1="closed" s2="closed" s3="closed" caption="As delivered every link is closed: the next board gets all seven pins, and every light shows its pin." %}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Y IN pin</th><th>Goes to CHAIN pin</th><th>Through</th><th>Light</th></tr></thead>
  <tbody>
    <tr><td>1 (3.3 V), 2 (5 V), 10 (GND)</td><td>1, 2, 10</td><td>Direct</td><td>3V3, 5V</td></tr>
    <tr><td>3</td><td>3</td><td>JP3, closed</td><td>3</td></tr>
    <tr><td>4</td><td>4</td><td>JP4, closed</td><td>4</td></tr>
    <tr><td>5</td><td>5</td><td>JP5, closed</td><td>5</td></tr>
    <tr><td>6</td><td>6</td><td>JP6, closed</td><td>6</td></tr>
    <tr><td>7</td><td>7</td><td>JP7, closed</td><td>7</td></tr>
    <tr><td>8</td><td>8</td><td>JP8, closed</td><td>8</td></tr>
    <tr><td>9</td><td>9</td><td>JP9, closed</td><td>9</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Two LED breakouts in a row show the same pins twice; there is no reason to chain them. The board takes about 1.3&nbsp;mA of 3.3&nbsp;V, plus 1.7&nbsp;mA for each lit light, and 1&nbsp;mA of 5&nbsp;V from pins 1 and 2: count that with the next board&rsquo;s needs.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>5V and 3V3 dark</td><td>No supply: the cable is unplugged, on the wrong header or the wrong way round.</td><td>Check the cable is pin 1 to pin 1 at both ends; measure 3V3 against GND on the test pads.</td></tr>
    <tr><td>3V3 on, a configured light never lights</td><td>The switch is not loaded (a typo, no <code>output_type</code> in V2), the pin name is wrong, or its link is cut.</td><td>Type <code>switch</code> in the console and check the light is listed; check the pin against the <a href="#pinout">pinout</a>.</td></tr>
    <tr><td>The light is on when it should be off</td><td>The <code>!</code> after the pin name is missing.</td><td>Add <code>!</code> to <code>output_pin</code>.</td></tr>
    <tr><td>Lights glow or flicker with nothing configured</td><td>Those pins float: nothing drives them.</td><td>Normal. Configure the pin, or ignore that light.</td></tr>
    <tr><td>An input reads differently with the board plugged in</td><td>The pin uses a pull-down, or its sensor cannot sink the light&rsquo;s current.</td><td>Cut that light&rsquo;s link (JP13 to JP19).</td></tr>
    <tr><td>The chained board does not see a pin</td><td>Its chain link is cut.</td><td>Close that link (JP3 to JP9) with a solder blob.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include your switch lines and what `switch` prints in the console.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/led-breakout/v19/led-breakout-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/led-breakout/v19/led-breakout-bom.csv">Parts list (CSV)</a></td><td>Every component with its value, part number and footprint</td></tr>
    <tr><td><a href="/images/extensions/led-breakout/v19/led-breakout-gerbers.zip">Manufacturing files (ZIP)</a></td><td>Gerber and drill files for a board maker</td></tr>
    <tr><td><a href="/images/extensions/led-breakout/v19/led-breakout-diagram.png">Top view (PNG)</a></td><td>The drawing at the top of this page</td></tr>
    <tr><td><a href="/images/extensions/led-breakout/v19/led-breakout-back.png">Back view (PNG)</a></td><td>Render of the back with the links and test pads</td></tr>
    <tr><td><a href="/images/extensions/led-breakout/v19/led-breakout-isometric.png">Perspective view (PNG)</a></td><td>Render of the assembled board</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Positions are hole centres in millimetres from the corner marked 0, 0, seen from the component side. The four holes take M3 screws; the small locating holes of the two ten-pin sockets are not shown. The board has no cable-tie holes: it carries no wires of its own, only the ribbon cables, which plug in from the top edge.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-lb-mount-t">
  <title id="xb-lb-mount-t">Mounting drawing of the LED breakout, component side: outline 30 by 25 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="276.0" y="78.0" width="408.0" height="340.0" rx="13.6" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M276.0 56H684.0"/><path d="M276.0 50V62"/><path d="M684.0 50V62"/><path d="M710.0 78.0V418.0"/><path d="M704.0 78.0h12"/><path d="M704.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">30</text>
  <text x="722.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">25</text>
  <circle cx="276.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="264.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M218.0 104.0h30" fill="none"/><path d="M252.0 104.0l-8 -4v8z"/><path d="M218.0 104.0v30" fill="none"/><path d="M218.0 138.0l-4 -8h8z"/></g>
  <text x="256.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="214.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="344.0" cy="214.0" r="21.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M318.2 214.0h51.5M344.0 188.2v51.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="322.2" y="255.8" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 10.00</text>
  <circle cx="616.0" cy="214.0" r="21.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M590.2 214.0h51.5M616.0 188.2v51.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="637.8" y="255.8" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  25.00, 10.00</text>
  <circle cx="344.0" cy="350.0" r="21.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M318.2 350.0h51.5M344.0 324.2v51.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="322.2" y="318.2" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 20.00</text>
  <circle cx="616.0" cy="350.0" r="21.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M590.2 350.0h51.5M616.0 324.2v51.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="637.8" y="318.2" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  25.00, 20.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 30 × 25&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>25.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>20.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>25.00</td><td>20.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Values at 3.3&nbsp;V and 5&nbsp;V from the controller unless stated. The last column says where each value comes from: a data sheet, a calculation or the simulation below.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage</td><td>Y IN pin 1 (3.3&nbsp;V)</td><td>3.0&nbsp;V</td><td>3.3&nbsp;V</td><td>3.6&nbsp;V</td><td>Controller rail; the blue lights dim towards 3.0&nbsp;V (simulated)</td></tr>
    <tr><td>Supply current</td><td>Y IN pin 1 (3.3&nbsp;V)</td><td>1.3&nbsp;mA</td><td>—</td><td>13.1&nbsp;mA</td><td>3V3 light only, up to all seven signal lights on (simulated)</td></tr>
    <tr><td>Supply current</td><td>Y IN pin 2 (5&nbsp;V)</td><td>—</td><td>1.03&nbsp;mA</td><td>—</td><td>5V light only (simulated); the board works without 5&nbsp;V</td></tr>
    <tr><td>Current into a low pin</td><td>Pins 3 to 9, light lit</td><td>—</td><td>1.69&nbsp;mA</td><td>about 2.5&nbsp;mA</td><td>Simulated with a fitted model of the blue light; the upper value assumes a light at the low end of the forward-voltage spread (calculated). STM32H7 pins sink far more</td></tr>
    <tr><td>Current into a low pin, 3.0&nbsp;V rail</td><td>Pins 3 to 9</td><td>—</td><td>1.08&nbsp;mA</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Current into a high pin</td><td>Pins 3 to 9, pin at 3.3&nbsp;V</td><td>—</td><td>0</td><td>—</td><td>No voltage across the light (calculated)</td></tr>
    <tr><td>Pin voltage, input with 40&nbsp;k&Omega; pull-up</td><td>Pins 3 to 9</td><td>—</td><td>3.30&nbsp;V</td><td>—</td><td>Simulated: reads high, the light does not disturb it</td></tr>
    <tr><td>Pin voltage, input with 40&nbsp;k&Omega; pull-down</td><td>Pins 3 to 9</td><td>—</td><td>about 1&nbsp;V</td><td>1.31&nbsp;V</td><td>Simulated 1.31&nbsp;V with a model that overstates the light&rsquo;s current below 2.5&nbsp;V; the real value is lower but near the 0.99&nbsp;V input-low limit, so cut the link</td></tr>
    <tr><td>Highest voltage on a pin from this board</td><td>Pins 3 to 9</td><td>—</td><td>—</td><td>3.3&nbsp;V</td><td>The lights connect to 3.3&nbsp;V only (design)</td></tr>
    <tr><td>Light reverse voltage</td><td>Blue lights, pin driven above 3.3&nbsp;V</td><td>—</td><td>—</td><td>5&nbsp;V</td><td>Data sheet; a 5&nbsp;V signal on a pin puts 1.7&nbsp;V in reverse across its light</td></tr>
    <tr><td>Operating temperature</td><td>Board</td><td>&minus;40&nbsp;&deg;C</td><td>—</td><td>+85&nbsp;&deg;C</td><td>Light rating (data sheet); the board has no other active part</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Part</th><th>Stress</th><th>Rating</th><th>Basis</th></tr></thead>
  <tbody>
    <tr><td>Blue lights D3 to D9</td><td>1.7&nbsp;mA, about 4.6&nbsp;mW</td><td>30&nbsp;mA, 120&nbsp;mW</td><td>Simulated current; APT1608QBC/D data sheet</td></tr>
    <tr><td>Green light D2</td><td>1.26&nbsp;mA</td><td>30&nbsp;mA, 75&nbsp;mW</td><td>Simulated; APT1608CGCK data sheet</td></tr>
    <tr><td>Red light D1</td><td>1.03&nbsp;mA</td><td>30&nbsp;mA, 75&nbsp;mW</td><td>Simulated; APT1608SURCK data sheet</td></tr>
    <tr><td>Resistors R3 to R9, 330&nbsp;&Omega; 0603</td><td>about 1&nbsp;mW</td><td>100&nbsp;mW</td><td>Calculated from the simulated current</td></tr>
    <tr><td>Resistor R1, 3.3&nbsp;k&Omega;</td><td>about 3.5&nbsp;mW</td><td>100&nbsp;mW</td><td>Calculated</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

Three circuits were simulated in ngspice: the light currents, a blue light on a 3.0&nbsp;V rail, and a pin used as an input with a pull-up and a pull-down. The blue light&rsquo;s model is fitted to its data-sheet curve; the red and green ones are generic. These are not measurements.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Check</th><th>Result</th><th>Accepted range</th></tr></thead>
  <tbody>
    <tr><td>Blue light current, pin low (330&nbsp;&Omega; from 3.3&nbsp;V)</td><td>1.69&nbsp;mA</td><td>0.8 to 4.0&nbsp;mA</td></tr>
    <tr><td>3V3 light current (green, 1&nbsp;k&Omega;)</td><td>1.26&nbsp;mA</td><td>0.5 to 2.0&nbsp;mA</td></tr>
    <tr><td>5V light current (red, 3.3&nbsp;k&Omega;)</td><td>1.03&nbsp;mA</td><td>0.4 to 1.5&nbsp;mA</td></tr>
    <tr><td>3.3&nbsp;V current, all seven pins low</td><td>13.1&nbsp;mA</td><td>up to 30&nbsp;mA</td></tr>
    <tr><td>Blue light current at 3.0&nbsp;V</td><td>1.08&nbsp;mA</td><td>0.3 to 4.0&nbsp;mA</td></tr>
    <tr><td>Pin voltage, input with pull-up</td><td>3.30&nbsp;V</td><td>at least 2.31&nbsp;V (reads high)</td></tr>
    <tr><td>Pin voltage, input with pull-down</td><td>1.31&nbsp;V</td><td>Reported only: in the undefined band, see above</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: datasheets {#datasheets}

The first page of each light&rsquo;s datasheet. Click a page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/led-breakout/datasheets/apt1608qbc-d.pdf"><img src="/images/extensions/led-breakout/datasheets/apt1608qbc-d-page1.png" alt="First page of the APT1608QBC/D datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/led-breakout/datasheets/apt1608qbc-d.pdf">APT1608QBC/D 1.6 &times; 0.8&nbsp;mm SMD chip LED lamp</a> — Kingbright, 4 pages. Blue. The seven signal lights D3 to D9.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/led-breakout/datasheets/apt1608cgck.pdf"><img src="/images/extensions/led-breakout/datasheets/apt1608cgck-page1.png" alt="First page of the APT1608CGCK datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/led-breakout/datasheets/apt1608cgck.pdf">APT1608CGCK 1.6 &times; 0.8&nbsp;mm SMD chip LED lamp</a> — Kingbright, 4 pages. Green. The 3V3 light D2.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/led-breakout/datasheets/apt1608surck.pdf"><img src="/images/extensions/led-breakout/datasheets/apt1608surck-page1.png" alt="First page of the APT1608SURCK datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/led-breakout/datasheets/apt1608surck.pdf">APT1608SURCK 1.6 &times; 0.8&nbsp;mm SMD chip LED lamp</a> — Kingbright, 4 pages. Hyper red. The 5V light D1.</figcaption>
</figure>
{:/nomarkdown}

Other parts: the resistors are ordinary 0603 thick-film parts, the sockets Samtec [SHF-105-01-L-D-TH-LC](https://suddendocs.samtec.com/catalog_english/shf.pdf).

Originally designed by Bob Cousins as <a href="/extensions/historical-ledsimple">LedSimple</a>; this version puts the pins on the low side of the lights, as the original review asked.

See all boards on the [extension boards](/extension-boards) page.
