---
layout: default
title: "Hall endstop breakout"
description: "A contactless magnetic endstop for Smoothieboard V2 and V1: wiring with real boards, magnet choice and placement, homing, limit, probe and lid examples, chaining, lights, pinout, limits and files."
permalink: /extensions/hall-endstop-breakout
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Inputs</p>
    <span id="hall-endstop-breakout"></span>
    <p class="xb-lead">A contactless endstop: a magnet on the moving part, this board on the frame. When the magnet comes close to the Hall switch, the board lets its signal go high and Smoothieware sees the endstop as triggered. Nothing touches, so nothing wears or bounces. It plugs into a Smoothieboard V2 with one ten-way ribbon cable and passes the unused header pins on to a second board; it also has a 5&nbsp;mm screw terminal for Smoothieboard V1 and other controllers, with a 2.54&nbsp;mm row and a JST&nbsp;PH footprint as alternatives.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/hall-endstop-breakout/v20/hall-endstop-breakout-diagram.png" alt="Top view of the Hall endstop breakout: the J1 Y IN and J2 CHAIN ribbon sockets along the top edge, a blue MAG light and a red 5V light under them, a HOST / FIELD slide switch in the middle, the Hall sensor in a ring marked MAGNET on the left edge, a 5V G S pin row above a green three-way screw terminal on the bottom edge, lands for a JST PH connector on the right edge, and a mounting hole near each corner.">
    <figcaption>Top view of revision v20, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>0</b><span>moving contacts: a magnet and a Hall switch</span></div>
  <div class="xb-stat"><b>High</b><span>with the magnet present: triggered, no <code>!</code> needed</span></div>
  <div class="xb-stat"><b>2</b><span>lights: blue MAG, red 5V</span></div>
  <div class="xb-stat"><b>HOST / FIELD</b><span>sensor supply from the ribbon or from the terminal</span></div>
  <div class="xb-stat"><b>2 + 1</b><span>ribbon sockets and a field connector</span></div>
  <div class="xb-stat"><b>38 × 34.7</b><span>millimetres, two layers</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Not built or tested yet.</b> Revision v20 exists as checked design files only: no board has been made or measured, and the figures on this page come from the design files, calculations and circuit simulation. Expect changes once the first boards are tested.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Headers G_D, G_E and G_F are not 5&nbsp;V tolerant on pin 3.</b> On those three Prime headers pin 3 (<code>PE7</code>, <code>PE8</code>, <code>PB1</code>) takes 3.3&nbsp;V at most. The board itself never drives its signal above the controller&rsquo;s pull-up, but if you also wire the field connector&rsquo;s S terminal to equipment that pulls it up to 5&nbsp;V, that 5&nbsp;V reaches pin 3. Use header G_I as on this page, or another 5&nbsp;V-tolerant header (G_A, G_B, G_C, G_G, G_H), or never pull S to 5&nbsp;V while J1 is plugged in.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>A fault reads as &ldquo;magnet present&rdquo;.</b> An unplugged ribbon cable, a sensor without supply or the slide switch caught between positions all let the signal go high, the same as a magnet. For homing and limits that is the safe side: the axis stops. For a lid or door watch it is not: a broken cable looks like a closed lid. Do not use this board as a safety interlock.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Sensor</td><td>DRV5033AJ Hall effect switch (Texas Instruments). Omnipolar: either pole of the magnet switches it. Switches on at 6.9&nbsp;mT and off at 3.5&nbsp;mT, typical (3 to 12&nbsp;mT on, 1 to 5&nbsp;mT off, data sheet)</td></tr>
    <tr><td>Output</td><td>One signal, S. <b>High while a magnet is present</b>, low without one. Open drain: a BSS138BK transistor pulls it low through 330&nbsp;&Omega;; the high level comes from the controller&rsquo;s pull-up. 10&nbsp;nF to ground and a static protection diode on the line</td></tr>
    <tr><td>Signal levels</td><td>0.023&nbsp;V without a magnet and 3.284&nbsp;V with one, with a 47&nbsp;k&Omega; pull-up to 3.3&nbsp;V; rise to half in 0.32&nbsp;ms (simulated)</td></tr>
    <tr><td>Sensor supply</td><td>Slide switch SW1: <b>HOST</b> takes 5&nbsp;V from the ribbon cable (J1 pin 2); <b>FIELD</b> takes 5&nbsp;V from the field connector through an eFuse that limits current to about 0.5&nbsp;A and switches off above 5.69&nbsp;V</td></tr>
    <tr><td>Lights</td><td>Blue MAG: lit while a magnet is present. Red 5V: lit while the sensor has its supply. Each has a cut link on the back</td></tr>
    <tr><td>Controller connectors</td><td>J1 Y IN and J2 Y CHAIN, side by side on the top edge, 2×5 at 1.27&nbsp;mm (Gadgeteer type Y). The signal is on pin 3 of J1; pins 4 to 9 move down one place to pins 3 to 8 of J2</td></tr>
    <tr><td>Field connector</td><td>Fit one of three: J3, a 5.00&nbsp;mm three-way screw terminal on the bottom edge (as delivered); J3H, a 2.54&nbsp;mm three-pin row behind it; or J4, a JST&nbsp;PH 2.0&nbsp;mm header on the right edge. All three carry 5V, G and S</td></tr>
    <tr><td>Controller pin voltage</td><td>The board pulls the signal only low; its high level is the controller&rsquo;s own pull-up voltage</td></tr>
    <tr><td>Solder links (back)</td><td>JP2 and JP3 light links; JP4 to JP9 chain links. All closed as delivered</td></tr>
    <tr><td>Test points</td><td>Five pads on the back: GND, 5V (sensor supply), HAL (Hall switch output), SIG (signal), FLD (field supply after the eFuse)</td></tr>
    <tr><td>Size</td><td>38 × 34.7&nbsp;mm, two copper layers, four M3 holes on a 30 × 20&nbsp;mm rectangle. No cable-tie holes</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> with Smoothieware V2 (ribbon cable, any header); Smoothieboard V1 (field connector to an endstop connector), through the <a href="/endstops">endstops</a>, <a href="/zprobe">probe</a> and kill button modules</td></tr>
    <tr><td>Status</td><td>Revision v20: design files checked (no design-rule or electrical-rule errors); not built or tested</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the ribbon sockets at the top. The solder links and test pads are on the back; they are shown under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/hall-endstop-breakout/v20/hall-endstop-breakout-diagram.png" alt="Top view of the Hall endstop breakout with eleven numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:31.5%;top:11.4%">1<span class="xb-pop"><b>Controller socket J1 Y IN</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. It brings 3.3 V and 5 V in and takes the signal to the controller on pin 3. <i>Printed J1 Y IN, sideways, to its left. Pin 1 is the inner left contact, under the small triangle.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:68.5%;top:11.4%">2<span class="xb-pop"><b>Chain socket J2 Y CHAIN</b> — for a second board. It passes power and the six controller pins this board does not use, each moved down one place. <i>Printed J2 CHAIN to its right.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:50.0%;top:25.6%">3<span class="xb-pop"><b>Lights</b> — blue MAG, lit while a magnet is present, and red 5V, lit while the sensor has its supply. <i>MAG and 5V are printed under them.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-4" style="left:10.0%;top:57.2%">4<span class="xb-pop"><b>Hall sensor</b> — the DRV5033 switch, inside the printed ring marked MAGNET. Bring the magnet to this spot, either pole first. The distances on this page are from the component side. <i>Its 10 kΩ pull-up and supply capacitor sit just to its right.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:35.0%;top:44.1%">5<span class="xb-pop"><b>Supply switch SW1</b> — a slide switch that chooses where the sensor takes its 5 V: HOST, from the ribbon cable, or FIELD, from the field connector. <i>HOST is printed at its left end and FIELD at its right end.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:61.3%;top:46.3%">6<span class="xb-pop"><b>Field supply eFuse</b> — a TPS25947 that protects the FIELD supply: it limits current to about 0.5 A, switches off above 5.69 V and blocks reverse voltage. The small parts around it set those limits.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:41.3%;top:85.7%">7<span class="xb-pop"><b>Field terminal J3</b> — a 5.00 mm three-way screw terminal, the wires entering from the bottom edge. Left to right: 5V, G, S. <i>A small triangle at the left end marks the 5V screw.</i></span></a>
      <a class="xb-mk" href="#tour-8" style="left:41.3%;top:60.6%">8<span class="xb-pop"><b>2.54 mm row J3H</b> — three holes for a pin header instead of the terminal, in the same order: 5V, G, S from the left. <i>5V G S is printed to its left. Fit J3 or J3H, not both.</i></span></a>
      <a class="xb-mk xb-pr" href="#tour-9" style="left:84.7%;top:57.2%">9<span class="xb-pop"><b>JST PH lands J4</b> — a third choice of field connector, for a JST PH 2.0 mm three-pin header with its opening towards the right edge. From the top: S, 5V, G. <i>No label is printed beside it; use this page.</i></span></a>
      <a class="xb-mk" href="#tour-10" style="left:69.2%;top:80.7%">10<span class="xb-pop"><b>Output stage</b> — the BSS138BK transistor that pulls the signal low when no magnet is present, its 330 Ω series resistor (below it), the 10 nF filter capacitor (right) and the static protection diode (above).</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-11" style="left:12.5%;top:30.0%">11<span class="xb-pop"><b>Mounting holes</b> — four 3.2 mm holes for M3 screws on a 30 × 20 mm rectangle, not connected to anything.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller socket J1 Y IN</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. It brings 3.3 V and 5 V in and takes the signal to the controller on pin 3. <small>Printed J1 Y IN, sideways, to its left. Pin 1 is the inner left contact, under the small triangle.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket J2 Y CHAIN</b> — for a second board. It passes power and the six controller pins this board does not use, each moved down one place. <small>Printed J2 CHAIN to its right.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Lights</b> — blue MAG, lit while a magnet is present, and red 5V, lit while the sensor has its supply. <small>MAG and 5V are printed under them.</small></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Hall sensor</b> — the DRV5033 switch, inside the printed ring marked MAGNET. Bring the magnet to this spot, either pole first. The distances on this page are from the component side. <small>Its 10 kΩ pull-up and supply capacitor sit just to its right.</small></div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Supply switch SW1</b> — a slide switch that chooses where the sensor takes its 5 V: HOST, from the ribbon cable, or FIELD, from the field connector. <small>HOST is printed at its left end and FIELD at its right end.</small></div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Field supply eFuse</b> — a TPS25947 that protects the FIELD supply: it limits current to about 0.5 A, switches off above 5.69 V and blocks reverse voltage. The small parts around it set those limits.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Field terminal J3</b> — a 5.00 mm three-way screw terminal, the wires entering from the bottom edge. Left to right: 5V, G, S. <small>A small triangle at the left end marks the 5V screw.</small></div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>2.54 mm row J3H</b> — three holes for a pin header instead of the terminal, in the same order: 5V, G, S from the left. <small>5V G S is printed to its left. Fit J3 or J3H, not both.</small></div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>JST PH lands J4</b> — a third choice of field connector, for a JST PH 2.0 mm three-pin header with its opening towards the right edge. From the top: S, 5V, G. <small>No label is printed beside it; use this page.</small></div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Output stage</b> — the BSS138BK transistor that pulls the signal low when no magnet is present, its 330 Ω series resistor (below it), the 10 nF filter capacitor (right) and the static protection diode (above).</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Mounting holes</b> — four 3.2 mm holes for M3 screws on a 30 × 20 mm rectangle, not connected to anything.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### J1 Y IN: controller socket

Connect J1 to a free ten-way header of the Smoothieboard V2 Prime with a straight ten-way cable. This page uses header **G_I**. The board uses pins 1, 2, 3 and 10; the last column gives pin 3&rsquo;s name on every Prime header, checked against the V2 pin list.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>On this board</th><th>Prime G_I</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Not used here; passed to J2 pin 1</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Sensor supply when SW1 is on HOST; passed to J2 pin 2</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">SIGNAL</span></td><td>The output: high while a magnet is present. Needs the controller&rsquo;s pull-up</td><td><code>PF10</code></td></tr>
    <tr><td>4 to 9</td><td><span class="xb-pill xb-p-sig">P4 to P9</span></td><td>Not used here; passed to J2 pins 3 to 8</td><td><code>PF6</code>, <code>PF4</code>, <code>PI8</code>, <code>PE4</code>, <code>PI9</code>, <code>PC13</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td><td>GND</td></tr>
  </tbody>
</table></div>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Prime header</th><th>G_A</th><th>G_B</th><th>G_C</th><th>G_D</th><th>G_E</th><th>G_F</th><th>G_G</th><th>G_H</th><th>G_I</th></tr></thead>
  <tbody>
    <tr><td>Pin 3</td><td><code>PJ6</code></td><td><code>PD9</code></td><td><code>PD14</code></td><td><code>PE7</code></td><td><code>PE8</code></td><td><code>PB1</code></td><td><code>PH2</code></td><td><code>PC3</code></td><td><code>PF10</code></td></tr>
    <tr><td>5 V tolerant</td><td>Yes</td><td>Yes</td><td>Yes</td><td><b>No</b></td><td><b>No</b></td><td><b>No</b></td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Socket contact layout">
  <svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-hend-sock-t"><title id="xb-hend-sock-t">Socket J1 Y IN seen from above with the board edge at the top: even pins 2, 4, 6, 8 and 10 in the row along the edge from left to right, odd pins 1, 3, 5, 7 and 9 in the inner row; pin 1 at the inner left, under the small triangle. Pin 1 is 3.3 V, pin 2 is 5 V, pin 3 is the signal, pin 10 is ground.</title><path d="M240 40H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="28" text-anchor="middle" font-size="14" fill="#ffcc33">board edge (north)</text><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="14" fill="#ff5d5d">3.3 V</text><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><text x="340" y="82" text-anchor="middle" font-size="14" fill="#ff9f43">5 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">SIGNAL</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><text x="420" y="64" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="420" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 3</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="500" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 4</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><text x="500" y="64" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="500" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 5</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="580" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 6</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><text x="580" y="64" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="580" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 7</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">to J2</text><text x="660" y="276" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 8</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><text x="660" y="82" text-anchor="middle" font-size="14" fill="#939393">GND</text><path d="M330 222 l10 -14 l10 14z" fill="#e4e4e4"/><text x="500" y="310" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 1 under the small triangle; J2 Y CHAIN has the same layout, with pins 3 to 8 coming from J1 pins 4 to 9</text></svg>
  </div>
  <figcaption>J1 Y IN seen from the component side. J2 Y CHAIN beside it has the same layout.</figcaption>
</figure>
{:/nomarkdown}

Pin 3 is an ordinary input on every header, so the board works on any of them; the sample configuration uses `PJ6` on G_A for the kill button, so pick another header if you keep that.

### J3, J3H and J4: field connector

For Smoothieboard V1, another controller&rsquo;s endstop input, or a separate 5&nbsp;V supply. One of the three footprints is fitted: the screw terminal J3 as delivered, or the 2.54&nbsp;mm row J3H or the JST&nbsp;PH header J4 instead. All three are wired in parallel; never fit two.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Function</th><th>J3 terminal (bottom edge)</th><th>J3H row</th><th>J4 JST PH (right edge)</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><span class="xb-pill xb-p-5v">5V</span></td><td>Pin 1, left screw (triangle)</td><td>Pin 1, left</td><td>Pin 2, middle</td><td>Field supply in, 2.7 to 5.5&nbsp;V. Reaches the sensor only through the eFuse and only with SW1 on FIELD</td></tr>
    <tr><td><span class="xb-pill xb-p-gnd">G</span></td><td>Pin 2, middle screw</td><td>Pin 2, middle</td><td>Pin 1, bottom</td><td>Ground, shared with J1 pin 10</td></tr>
    <tr><td><span class="xb-pill xb-p-sig">S</span></td><td>Pin 3, right screw</td><td>Pin 3, right</td><td>Pin 3, top</td><td>The same signal as J1 pin 3: high while a magnet is present. Needs a pull-up at the controller</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Field connector pin order">
  <svg viewBox="0 0 784 548.8" role="img" aria-labelledby="xb-hend-field-t"><title id="xb-hend-field-t">The lower right part of the board seen from the component side. Along the bottom edge the 5 mm terminal J3 has three screws: 5V on the left, G in the middle and S on the right. Directly above it, the 2.54 mm row J3H has the same order, with 5V G S printed to its left. On the right edge, the JST PH lands J4 run S at the top, 5V in the middle and G at the bottom; they have no printed label.</title><path d="M40 475.4 H722 Q744 475.4 744 453.4 V20" fill="none" stroke="#e6ebf2" stroke-width="2"/><rect x="40" y="20" width="704" height="455.4" fill="#1f2226" opacity=".6"/><rect x="80.7" y="273.0" width="338.8" height="189.2" rx="4" fill="#4f8f45" stroke="#2e5a29" stroke-width="2"/><circle cx="140.1" cy="356.6" r="35.2" fill="#c7ccd2" stroke="#2e5a29" stroke-width="3"/><path d="M114.1 356.6h52" stroke="#15171a" stroke-width="6"/><text x="140.1" y="501.8" text-anchor="middle" font-size="22" font-weight="700" fill="#ff9f43">5V</text><circle cx="250.1" cy="356.6" r="35.2" fill="#c7ccd2" stroke="#2e5a29" stroke-width="3"/><path d="M224.1 356.6h52" stroke="#15171a" stroke-width="6"/><text x="250.1" y="501.8" text-anchor="middle" font-size="22" font-weight="700" fill="#939393">G</text><circle cx="360.1" cy="356.6" r="35.2" fill="#c7ccd2" stroke="#2e5a29" stroke-width="3"/><path d="M334.1 356.6h52" stroke="#15171a" stroke-width="6"/><text x="360.1" y="501.8" text-anchor="middle" font-size="22" font-weight="700" fill="#5fb3ff">S</text><path d="M75.2 429.2 l-14 7 v-14z" fill="#ffcc33"/><text x="250.1" y="534.8" text-anchor="middle" font-size="16" fill="#ffcc33">J3, 5 mm terminal: wires enter from the board edge</text><circle cx="194.2" cy="180.6" r="18.7" fill="#c9a14a"/><circle cx="194.2" cy="180.6" r="11.0" fill="#09090b"/><circle cx="250.1" cy="180.6" r="18.7" fill="#c9a14a"/><circle cx="250.1" cy="180.6" r="11.0" fill="#09090b"/><circle cx="306.0" cy="180.6" r="18.7" fill="#c9a14a"/><circle cx="306.0" cy="180.6" r="11.0" fill="#09090b"/><text x="109.1" y="188.6" text-anchor="middle" font-size="22" font-weight="700" fill="#ffffff">5V G S</text><text x="250.1" y="121.2" text-anchor="middle" font-size="16" fill="#ffcc33">J3H, 2.54 mm row, same order</text><rect x="529.7" y="97.0" width="77.0" height="22" rx="3" fill="#aaaaaa"/><text x="519.6" y="115" text-anchor="end" font-size="20" font-weight="700" fill="#5fb3ff">S</text><rect x="529.7" y="141.0" width="77.0" height="22" rx="3" fill="#aaaaaa"/><text x="519.6" y="159" text-anchor="end" font-size="20" font-weight="700" fill="#ff9f43">5V</text><rect x="529.7" y="185.0" width="77.0" height="22" rx="3" fill="#aaaaaa"/><text x="519.6" y="203" text-anchor="end" font-size="20" font-weight="700" fill="#939393">G</text><rect x="657.3" y="39.8" width="74.8" height="33.0" rx="3" fill="#8a8a8a"/><rect x="657.3" y="231.2" width="74.8" height="33.0" rx="3" fill="#8a8a8a"/><text x="601.0" y="297.2" text-anchor="middle" font-size="16" fill="#ffcc33">J4, JST PH lands</text><text x="601.0" y="319.2" text-anchor="middle" font-size="16" fill="#ffcc33">(no printed label)</text><text x="754" y="152" font-size="14" fill="#a9b4c2" transform="rotate(90 754 152)" text-anchor="middle">board edge (east)</text></svg>
  </div>
  <figcaption>The three field connector footprints, seen from the component side and enlarged. J3 is fitted as delivered; J3H and J4 are shown as bare pads.</figcaption>
</figure>
{:/nomarkdown}

S on the field connector and pin 3 of J1 are the same wire. If you use both, the controller on J1 and the equipment on S see the same signal, and their pull-ups are joined: keep both at 3.3&nbsp;V.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime with Smoothieware V2 and a free ten-way header (this page uses G_I), or a Smoothieboard V1 with a free endstop connector.</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>For V2: 1.27&nbsp;mm pitch, 2×5 connectors at both ends, wired pin 1 to pin 1.</span></div><div class="xb-card"><b>A small magnet</b><span>A neodymium disc magnetised through its thickness, 2 × 1&nbsp;mm to 6 × 3&nbsp;mm. Smaller magnets switch closer and more sharply: see <a href="#magnet">choosing the magnet</a>.</span></div><div class="xb-card"><b>A way to hold the magnet</b><span>A pocket or a drop of glue on the carriage, centred on the sensor when the axis is at its end.</span></div><div class="xb-card"><b>Four M3 screws and spacers</b><span>Brass or nylon near the sensor: a steel screw 10&nbsp;mm away bends the field.</span></div><div class="xb-card"><b>For V1</b><span>Three wires and a three-way 2.54&nbsp;mm housing for the endstop connector, and a small screwdriver for the terminal.</span></div></div>
{:/nomarkdown}

## Get started {#get-started}

Start on the bench, with the magnet in your hand. Check that the light and `M119` follow it before you build the board into the machine.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1200 600" role="img" aria-labelledby="xb-hend-start-t"><title id="xb-hend-start-t">Get started: a ten-way ribbon cable joins header G_I of the Smoothieboard V2 Prime to J1 Y IN, the left socket at the top of the Hall endstop breakout. The slide switch is set to HOST. A small magnet approaches the MAGNET ring on the left edge of the board.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="100" width="440" height="440"/><image href="/images/extensions/hall-endstop-breakout/v20/hall-endstop-breakout-diagram.png" x="690" y="150" width="400" height="367.0"/><path d="M220.1 438.1 H600 V100 H815.5 V191.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M220.1 438.1 H600 V100 H815.5 V191.5" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="220.1" cy="438.1" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="815.5" cy="191.5" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><rect x="637.5" y="344.5" width="44" height="15.0" rx="3" fill="#c0392b" stroke="#0d0f12" stroke-width="2"/><rect x="637.5" y="359.5" width="44" height="15.0" rx="3" fill="#3d7ccc" stroke="#0d0f12" stroke-width="2"/><text x="659.5" y="356.5" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">N</text><text x="659.5" y="371.5" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">S</text><path d="M685.5 359.5H707.5M697.5 352.5L709.5 359.5L697.5 366.5" fill="none" stroke="#ffcc33" stroke-width="3"/><text x="659.5" y="403.5" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">magnet,</text><text x="659.5" y="423.5" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">either face</text><path d="M804.5 289.5 L764.5 144" stroke="#ffcc33" stroke-width="2"/><text x="760.5" y="138" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">SW1 to HOST</text><text x="230" y="572" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="588" y="84" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_I to J1 Y IN</text><text x="890.0" y="553.0" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Hall endstop breakout</text></svg>
  </div>
  <figcaption>Minimal wiring for a Smoothieboard V2 Prime: one ribbon cable from header G_I to J1 Y IN, the left socket. Nothing goes into J2 CHAIN or the terminal. SW1 is on HOST.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Set the switch to HOST</h3>
    <p>Slide SW1 towards the printed word <b>HOST</b>, so the sensor runs from the controller&rsquo;s 5&nbsp;V. Leave every solder link as delivered.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the controller</h3>
    <p>With the controller off, plug the ribbon cable into header <b>G_I</b> of the Prime and into <b>J1 Y IN</b>, pin 1 to pin 1 (the triangle on each socket).</p>
  </li>
  <li class="xb-step">
    <h3>Power the controller</h3>
    <p class="xb-expect">The red 5V light is on. The blue MAG light is dark.</p>
    <p>If 5V stays dark, the switch is probably on FIELD: slide it to the other end. With only the ribbon cable plugged in, the 5V test pad on the back reads 5&nbsp;V on HOST.</p>
  </li>
  <li class="xb-step">
    <h3>Bring the magnet close</h3>
    <p>Hold the magnet flat over the ring marked MAGNET, a few millimetres away, either face down.</p>
    <p class="xb-expect">The blue MAG light comes on, and goes out again when you pull the magnet away by a few more millimetres.</p>
  </li>
  <li class="xb-step">
    <h3>Configure and check</h3>
    <p>Add the <code>[endstops]</code> lines of <a href="#config-home">example 1</a>, restart, and send <code>M119</code> with and without the magnet.</p>
    <p class="xb-expect"><code>M119</code> shows the endstop at 0 without the magnet and 1 with it.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

The signal is high while the magnet is present, which is what Smoothieware calls triggered: use the pin without `!`, and always with `^` to turn the controller&rsquo;s pull-up on, because the board only pulls the line low. The settings below were checked against the Smoothieware V2 source code and its sample configurations; the V1 example follows the V1 source and sample configuration.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Home an axis against the magnet</td><td><a href="/endstops">Endstops</a></td><td><a href="#config-home">1. Homing X</a></td></tr>
    <tr><td>Stop the machine if an axis runs past its end</td><td><a href="/endstops">Endstops</a>, limit only</td><td><a href="#config-limit">2. Limit at the far end</a></td></tr>
    <tr><td>Find the height of a part or a tool with a magnet</td><td><a href="/zprobe">Probe</a></td><td><a href="#config-probe">3. Magnetic tool-height probe</a></td></tr>
    <tr><td>Halt when a lid opens</td><td>Kill button</td><td><a href="#config-lid">4. Lid watch</a></td></tr>
    <tr><td>Home two axes with two boards on one header</td><td><a href="/endstops">Endstops</a></td><td><a href="#config-chain">5. Two boards in a chain</a></td></tr>
    <tr><td>Use the board on a Smoothieboard V1</td><td><a href="/endstops">Endstops</a> (V1)</td><td><a href="#config-v1">6. Smoothieboard V1</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

How the pin name ends decides how Smoothie reads it:

- **`^`** turns the controller&rsquo;s pull-up on. Always use it: without a pull-up the signal can never go high.
- **`!`** would invert the reading. Do not use it with this board.

Each controller pin can be claimed by one entry only. Merge the lines into your configuration file, adding to a section that already exists.

### Choosing and placing the magnet {#magnet}

The magnet sits on the part that moves, with a flat face towards the board, centred on the ring marked MAGNET. The table gives, for common N42-grade disc magnets (diameter × thickness), the gap between the magnet face and the board surface at which the board switches on. Smaller magnets switch at a smaller gap but over a narrower range of positions, so they repeat better.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Magnet placement">
  <svg viewBox="0 0 1060 420" role="img" aria-labelledby="xb-hend-mag-t"><title id="xb-hend-mag-t">Left: side view of the board with a small disc magnet held above the sensor, flat face towards the board; the gap between magnet and board sets where it switches. Right: the board mounted on spacers on the end plate of an axis, sensor side towards the carriage; a magnet sits in a pocket of the carriage, centred on the sensor, and the carriage moves towards the board when homing.</title><rect x="60" y="300" width="420" height="16" rx="2" fill="#2d6b3a" stroke="#0d0f12" stroke-width="2"/><rect x="110" y="288" width="40" height="12" rx="2" fill="#2b2f35" stroke="#a9b4c2"/><text x="270" y="342" text-anchor="middle" font-size="16" fill="#d0d0d0">board, edge-on (component side up)</text><text x="130" y="278" text-anchor="middle" font-size="14" fill="#ffcc33">sensor U1</text><rect x="100.0" y="132.0" width="60" height="18.0" rx="3" fill="#c0392b" stroke="#0d0f12" stroke-width="2"/><rect x="100.0" y="150" width="60" height="18.0" rx="3" fill="#3d7ccc" stroke="#0d0f12" stroke-width="2"/><text x="130" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">N</text><text x="130" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">S</text><path d="M200 168 V288" stroke="#ffcc33" stroke-width="2"/><path d="M192 168h16M192 288h16" stroke="#ffcc33" stroke-width="2"/><text x="212" y="234" font-size="16" fill="#ffcc33">gap: see the table</text><path d="M70 130 V250" stroke="#5fb3ff" stroke-width="3"/><path d="M62 240 l8 14 l8 -14" fill="#5fb3ff"/><text x="40" y="70" font-size="15" fill="#5fb3ff">the magnet moves</text><text x="40" y="88" font-size="15" fill="#5fb3ff">towards the board</text><text x="270" y="400" text-anchor="middle" font-size="15" fill="#b3b3b3">Head-on: a flat face over the MAGNET ring, either pole</text><rect x="600" y="80" width="26" height="260" fill="#59616e" stroke="#0d0f12" stroke-width="2"/><text x="613" y="362" text-anchor="middle" font-size="15" fill="#d0d0d0">end plate</text><rect x="626" y="150" width="10" height="120" fill="#2d6b3a" stroke="#0d0f12" stroke-width="1.5"/><text x="650" y="110" font-size="15" fill="#d0d0d0">board on spacers,</text><text x="650" y="128" font-size="15" fill="#d0d0d0">sensor facing the carriage</text><rect x="640" y="285" width="360" height="12" fill="#8a929c"/><text x="900" y="320" text-anchor="middle" font-size="15" fill="#d0d0d0">rail</text><rect x="760" y="180" width="140" height="100" rx="6" fill="#3a4049" stroke="#a9b4c2" stroke-width="1.5"/><text x="830" y="236" text-anchor="middle" font-size="16" fill="#ffffff">carriage</text><g transform="rotate(-90 744 205)"><rect x="726.0" y="193.0" width="36" height="12.0" rx="3" fill="#c0392b" stroke="#0d0f12" stroke-width="2"/><rect x="726.0" y="205" width="36" height="12.0" rx="3" fill="#3d7ccc" stroke="#0d0f12" stroke-width="2"/></g><path d="M740 170 H660" stroke="#5fb3ff" stroke-width="3"/><path d="M668 162 l-14 8 l14 8" fill="#5fb3ff"/><text x="800" y="400" text-anchor="middle" font-size="15" fill="#b3b3b3">Homing: the magnet in the carriage, centred on the sensor</text></svg>
  </div>
  <figcaption>Left: the magnet approaches the sensor face-first. Right: a typical endstop: the board on spacers on the end plate, the magnet in a pocket of the carriage.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Disc magnet</th><th>Switches on at a gap of</th><th>Off again beyond</th><th>Smallest homing retract</th></tr></thead>
  <tbody>
    <tr><td>2 × 1&nbsp;mm</td><td>2.5 to 4.8&nbsp;mm</td><td>7.5&nbsp;mm</td><td>5&nbsp;mm (the default)</td></tr>
    <tr><td>3 × 1.5&nbsp;mm</td><td>4.1 to 7.5&nbsp;mm</td><td>11.6&nbsp;mm</td><td>7.5&nbsp;mm</td></tr>
    <tr><td>3 × 2&nbsp;mm</td><td>4.4 to 8.2&nbsp;mm</td><td>12.6&nbsp;mm</td><td>8.2&nbsp;mm</td></tr>
    <tr><td>4 × 2&nbsp;mm</td><td>5.6 to 10.3&nbsp;mm</td><td>15.6&nbsp;mm</td><td>10&nbsp;mm</td></tr>
    <tr><td>5 × 2&nbsp;mm</td><td>6.7 to 12.1&nbsp;mm</td><td>18.4&nbsp;mm</td><td>11.6&nbsp;mm</td></tr>
    <tr><td>6 × 3&nbsp;mm</td><td>8.8 to 15.7&nbsp;mm</td><td>23.8&nbsp;mm</td><td>15&nbsp;mm</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

These gaps are calculated from the magnet&rsquo;s field on its axis and the sensor&rsquo;s switching limits; the range covers every sensor within its data sheet, at room temperature. One given board repeats much more closely than that range. Measure where your board switches, and leave the carriage room to stop: set the axis travel so the magnet never touches the board.

**The homing retract must take the magnet out of range.** After the first touch, Smoothieware backs off by `retract` and approaches again slowly. If the board is still on after the retract, the slow approach ends at once and homing is wrong by the retract distance. Use the smallest homing retract in the table, or more.

### 1. Homing X (Endstops module) {#config-home}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> One board on G_I, wired as in <a href="#get-started">Get started</a>; a 2 × 1&nbsp;mm magnet on the X carriage, facing the board on the end plate at X&nbsp;=&nbsp;0.</p>{:/nomarkdown}

```ini
[endstops]
minx.enable = true                  # enable this endstop
minx.pin = PF10^                    # G_I pin 3; ^ = controller pull-up, no ! (high = magnet)
minx.axis = X                       # the axis this endstop belongs to
minx.homing_direction = home_to_min # move towards the board to home
minx.homing_position = 0            # X is set to this when homed
minx.max_travel = 500               # give up after this many mm
minx.fast_rate = 30                 # first approach, mm/s
minx.slow_rate = 5                  # second approach, mm/s
minx.retract = 5                    # back-off, mm: at least the value in the magnet table
minx.limit_enable = false           # true also stops any move that reaches the magnet
```

`G28 X` homes X. With a larger magnet, raise `retract` to the value in the [magnet table](#magnet).

### 2. Limit at the far end (Endstops module) {#config-limit}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> A second board at the X maximum end, on header G_A, its own ribbon cable; a magnet on the other side of the carriage.</p>{:/nomarkdown}

```ini
[endstops]
maxx.enable = true                  # enable this endstop
maxx.pin = PJ6^                     # G_A pin 3: high = magnet = at the end
maxx.axis = X                       # the axis this endstop belongs to
maxx.homing_direction = none        # not used for homing, limit only
maxx.limit_enable = true            # halt any move that reaches the magnet
```

When the magnet reaches the board during a move, Smoothieware halts and reports the limit. Move away from the end, then send `M999` to clear the halt. On G_A, remove or move the sample `[kill button]` entry that also uses `PJ6`.

### 3. Magnetic tool-height probe (Probe module) {#config-probe}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> A tool setter: the board under a spring-loaded touch plate, sensor facing down, and a magnet fixed on the bed below it. When the tool presses the plate down by a few millimetres, the sensor comes into the magnet&rsquo;s range. Board on G_I.</p>{:/nomarkdown}

```ini
[zprobe]
enable = true                       # enable the probe module
probe_pin = PF10^                   # G_I pin 3: high = plate pressed = triggered
slow_feedrate = 2                   # probing speed, mm/s: slow, the plate must travel
fast_feedrate = 50                  # moves between probes, mm/s
probe_height = 5                    # start this far above the trigger point, mm
max_travel = 100                    # give up after this many mm
```

`G30` probes once and reports the height. Give the plate more free travel than the switch-on range of your magnet in the table, so the tool never bottoms out, and try it slowly the first time, ready to stop the machine. Do not use this pin in `[endstops]` as well.

### 4. Lid watch (Kill button module) {#config-lid}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> The board on the frame, the magnet on the lid, facing the sensor when the lid is closed. Board on G_I.</p>{:/nomarkdown}

The kill button module halts the machine when its pin reads low. With this board, low means &ldquo;no magnet&rdquo;: the lid is open.

```ini
[kill button]
enable = true                       # enable the kill button module
pin = PF10^                         # G_I pin 3: low = no magnet = lid open = halt
toggle_enable = true                # stays halted while the lid is open
unkill_enable = false               # closing the lid does not resume on its own
```

Opening the lid halts the machine. Close it and send `M999` to clear the halt. **This is a convenience, not a safety interlock:** an unplugged cable or a board without supply reads as a closed lid (see the warning at the top).

### 5. Two boards in a chain (Endstops module) {#config-chain}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> Two boards on header G_I: the first on G_I, the second on the first board&rsquo;s J2 CHAIN socket, as in <a href="#chaining">chaining</a>.</p>{:/nomarkdown}

```ini
[endstops]
minx.enable = true                  # first board: X min
minx.pin = PF10^                    # G_I pin 3
minx.axis = X
minx.homing_direction = home_to_min
minx.homing_position = 0
minx.retract = 5

miny.enable = true                  # second board: Y min, behind the first
miny.pin = PF6^                     # G_I pin 4, reaches the second board's pin 3 through the chain
miny.axis = Y
miny.homing_direction = home_to_min
miny.homing_position = 0
miny.retract = 5
```

`G28` homes both axes. A third board behind the second would find G_I pin 5, `PF4`.

### 6. Smoothieboard V1 {#config-v1}

The ribbon sockets do not fit a Smoothieboard V1, so the board is wired to the **Z min** endstop connector through the screw terminal J3 and takes its supply from there.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Smoothieboard V1 wiring">
  <svg viewBox="0 0 1200 820" role="img" aria-labelledby="xb-hend-v1-t"><title id="xb-hend-v1-t">Smoothieboard V1: three wires leave the 5 mm terminal J3 of the Hall endstop breakout, 5V in orange, G in grey and S in blue, and end in a three-way housing plugged into the Z min endstop connector of the Smoothieboard. The slide switch is set to FIELD. The ribbon sockets stay empty.</title><image href="/images/extensions/filament-encoder-board/v16/equipment/smoothieboard-v1.png" x="10" y="150" width="560" height="458.64"/><image href="/images/extensions/hall-endstop-breakout/v20/hall-endstop-breakout-diagram.png" x="640" y="170" width="480" height="440.4"/><rect x="116.9" y="595.6" width="44.7" height="28" rx="3" fill="#efe7cf" stroke="#0d0f12" stroke-width="2"/><path d="M139.2 595.6 V585.6" stroke="#0d0f12" stroke-width="3"/><path d="M778.0 571.4 V712 H149.6 V623.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M778.0 571.4 V712 H149.6 V623.6" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><circle cx="778.0" cy="571.4" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="149.6" cy="623.6" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><path d="M838.0 571.4 V736 H139.2 V623.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M838.0 571.4 V736 H139.2 V623.6" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="838.0" cy="571.4" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="139.2" cy="623.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M898.0 571.4 V760 H128.9 V623.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M898.0 571.4 V760 H128.9 V623.6" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="898.0" cy="571.4" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="128.9" cy="623.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M837.4 343.8 L770 150" stroke="#ffcc33" stroke-width="2"/><text x="766" y="144" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">SW1 to FIELD</text><text x="171.6" y="617.6" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">to Z MIN</text><text x="220" y="80" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V1</text><text x="220" y="108" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Z min endstop connector</text><text x="600" y="795" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">J3 5V, G, S to the +, ground and signal pins of Z MIN</text><text x="1000" y="150" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">J1 and J2 stay empty</text></svg>
  </div>
  <figcaption>Smoothieboard V1: J3 to the Z min endstop connector, with SW1 on FIELD. 5V goes to the connector&rsquo;s + pin, G to its ground pin and S to its signal pin, whichever order your board prints them in.</figcaption>
</figure>
{:/nomarkdown}

1. **Set the V1 endstop supply to 3.3&nbsp;V** with its solder jumper SJ2. The V1 endstop inputs have 1&nbsp;k&Omega; pull-ups to that supply. At 3.3&nbsp;V this board pulls the input down to about 0.82&nbsp;V, under the 0.99&nbsp;V the processor reads as low. At 5&nbsp;V it reaches only about 1.24&nbsp;V, which may read as high: the endstop would look triggered all the time (calculated from the 330&nbsp;&Omega; series resistor, not measured).
2. Slide SW1 to **FIELD**.
3. Wire J3 to the Z min connector: 5V to the + pin, G to ground, S to the signal pin.

```ini
endstops_enable                true          # the endstops module, on by default
gamma_min_endstop              1.28^         # Z min connector; no ! because high = magnet
gamma_homing_direction         home_to_min   # move towards the board to home
gamma_min                      0             # Z is set to this when homed
gamma_max_travel               500           # give up after this many mm
gamma_fast_homing_rate_mm_s    4             # first approach, mm/s
gamma_slow_homing_rate_mm_s    2             # second approach, mm/s
gamma_homing_retract_mm        5             # back-off, mm: at least the value in the magnet table
```

At 3.3&nbsp;V the lights are dimmer than on the ribbon supply (about 0.25&nbsp;mA blue and 0.5&nbsp;mA red, calculated). The Hall switch works from 2.5&nbsp;V.

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M119</code></td><td>Shows each endstop and the probe pin with its level: 0 without the magnet, 1 with it.</td></tr>
    <tr><td><code>G28</code></td><td>Homes the configured axes; <code>G28 X</code> homes X only.</td></tr>
    <tr><td><code>G30</code></td><td>Probes once and reports the height.</td></tr>
    <tr><td><code>M999</code></td><td>Clears a halt after a limit, a kill or an opened lid.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know

- **Homing refuses to start, or ends at once:** the endstop already reads 1. The magnet is too close at the start, the retract is too short for the magnet, or the cable is unplugged.
- **Steel near the sensor** bends the field: steel screws, a steel end plate or a steel carriage move the switching point. Use brass or nylon screws, and test in place.
- **Temperature** shifts the switching point a little; keep the board away from a heated bed or a motor.
- **The magnet&rsquo;s pole does not matter.** The sensor switches on either pole.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal and power path">
  <svg viewBox="0 0 1010 420" role="img" aria-labelledby="xb-hend-how-t"><title id="xb-hend-how-t">Signal path, top row: magnet, Hall switch DRV5033 (low with a magnet), inverter transistor BSS138BK, output S with a 330 ohm series resistor, 10 nF and a static protection diode, then the controller pin with its pull-up. Power path, lower rows: controller 5 V from J1 pin 2, or field 5 V from the field connectors through the TPS25947 eFuse, chosen by slide switch SW1, supplies the Hall switch and the two lights.</title><rect x="20" y="40" width="150" height="100" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="95.0" y="68" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Magnet</text><text x="95.0" y="92" text-anchor="middle" font-size="13" fill="#b3b3b3">either pole</text><text x="95.0" y="112" text-anchor="middle" font-size="13" fill="#b3b3b3">near the sensor</text><rect x="220" y="40" width="180" height="100" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="310.0" y="68" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Hall switch</text><text x="310.0" y="92" text-anchor="middle" font-size="13" fill="#b3b3b3">DRV5033, low with</text><text x="310.0" y="112" text-anchor="middle" font-size="13" fill="#b3b3b3">a magnet; 10 k&#937; pull-up</text><rect x="450" y="40" width="180" height="100" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="540.0" y="68" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Inverter</text><text x="540.0" y="92" text-anchor="middle" font-size="13" fill="#b3b3b3">BSS138BK transistor</text><text x="540.0" y="112" text-anchor="middle" font-size="13" fill="#b3b3b3">on without a magnet</text><rect x="680" y="40" width="150" height="100" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="755.0" y="68" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Output S</text><text x="755.0" y="92" text-anchor="middle" font-size="13" fill="#b3b3b3">330 &#937; in series,</text><text x="755.0" y="112" text-anchor="middle" font-size="13" fill="#b3b3b3">10 nF, static diode</text><rect x="880" y="40" width="110" height="100" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="935.0" y="68" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Controller</text><text x="935.0" y="92" text-anchor="middle" font-size="13" fill="#b3b3b3">pin with</text><text x="935.0" y="112" text-anchor="middle" font-size="13" fill="#b3b3b3">pull-up (^)</text><path d="M170 90L220 90" stroke="#5fb3ff" stroke-width="3"/><circle cx="220" cy="90" r="4" fill="#5fb3ff"/><path d="M400 90L450 90" stroke="#5fb3ff" stroke-width="3"/><circle cx="450" cy="90" r="4" fill="#5fb3ff"/><path d="M630 90L680 90" stroke="#5fb3ff" stroke-width="3"/><circle cx="680" cy="90" r="4" fill="#5fb3ff"/><path d="M830 90L880 90" stroke="#5fb3ff" stroke-width="3"/><circle cx="880" cy="90" r="4" fill="#5fb3ff"/><rect x="20" y="200" width="150" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="95.0" y="228" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">J1 pin 2</text><text x="95.0" y="252" text-anchor="middle" font-size="13" fill="#b3b3b3">controller 5 V</text><rect x="20" y="310" width="150" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="95.0" y="338" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">J3 / J3H / J4</text><text x="95.0" y="362" text-anchor="middle" font-size="13" fill="#b3b3b3">field 5 V</text><rect x="220" y="310" width="180" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="310.0" y="338" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">eFuse</text><text x="310.0" y="362" text-anchor="middle" font-size="13" fill="#b3b3b3">TPS25947: 0.5 A,</text><text x="310.0" y="382" text-anchor="middle" font-size="13" fill="#b3b3b3">off above 5.7 V</text><rect x="450" y="240" width="180" height="100" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="540.0" y="268" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Switch SW1</text><text x="540.0" y="292" text-anchor="middle" font-size="13" fill="#b3b3b3">HOST or FIELD</text><rect x="680" y="240" width="150" height="100" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="755.0" y="268" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Sensor supply</text><text x="755.0" y="292" text-anchor="middle" font-size="13" fill="#b3b3b3">Hall switch,</text><text x="755.0" y="312" text-anchor="middle" font-size="13" fill="#b3b3b3">MAG and 5V lights</text><path d="M170 245L450 280" stroke="#ff9f43" stroke-width="3"/><circle cx="450" cy="280" r="4" fill="#ff9f43"/><path d="M170 355L220 355" stroke="#ff9f43" stroke-width="3"/><circle cx="220" cy="355" r="4" fill="#ff9f43"/><path d="M400 355L450 310" stroke="#ff9f43" stroke-width="3"/><circle cx="450" cy="310" r="4" fill="#ff9f43"/><path d="M630 290L680 290" stroke="#ff9f43" stroke-width="3"/><circle cx="680" cy="290" r="4" fill="#ff9f43"/><path d="M755 240 V160 H310 V140" fill="none" stroke="#ff9f43" stroke-width="2" stroke-dasharray="6 5"/></svg>
  </div>
  <figcaption>Top: the signal path from the magnet to the controller. Bottom: where the sensor&rsquo;s 5&nbsp;V comes from.</figcaption>
</figure>
{:/nomarkdown}

The DRV5033 Hall switch pulls its output low while the field at the sensor is stronger than about 6.9&nbsp;mT (either pole), and lets it go when the field falls below about 3.5&nbsp;mT. The gap between the two keeps it from chattering. A 10&nbsp;k&Omega; resistor pulls its output up to the sensor supply.

That output drives the gate of a BSS138BK transistor, which turns the signal around: without a magnet the Hall output is high, the transistor conducts and pulls S low through 330&nbsp;&Omega;. With a magnet the transistor turns off and the controller&rsquo;s pull-up takes S high. The board never drives S high itself, so S never rises above the controller&rsquo;s own pull-up voltage. The 330&nbsp;&Omega; resistor limits the current if S is shorted to a supply, the 10&nbsp;nF capacitor filters noise picked up by a long cable, and a protection diode takes static discharge.

The blue MAG light hangs on the Hall output, so it shows what the sensor sees. The red 5V light sits after the switch, on the sensor supply.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Situation</th><th>Hall output (HAL pad)</th><th>Signal S</th><th>Controller reads</th></tr></thead>
  <tbody>
    <tr><td>No magnet</td><td>High</td><td>Low, about 0.02&nbsp;V</td><td>0: not triggered</td></tr>
    <tr><td>Magnet in range</td><td>Low</td><td>High, from the controller&rsquo;s pull-up</td><td>1: triggered</td></tr>
    <tr><td>Sensor without supply (wrong switch position, no field 5&nbsp;V)</td><td>Off</td><td>High</td><td>1: triggered</td></tr>
    <tr><td>Cable unplugged</td><td>—</td><td>—</td><td>1 with <code>^</code>: triggered</td></tr>
    <tr><td>S shorted to ground</td><td>—</td><td>Low</td><td>0: never triggers</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-blue"></span>MAG</th><th><span class="xb-led xb-led-red"></span>5V</th></tr></thead><tbody><tr><th>Where</th><td>In the row under the sockets, left of centre, MAG printed below</td><td>In the same row, right of centre, 5V printed below</td></tr><tr><th>Lit means</th><td>The sensor sees a magnet: the signal is high</td><td>The sensor has its supply, from HOST or FIELD</td></tr><tr><th>Dark means</th><td>No magnet in range, no supply, or JP2 is cut</td><td>No supply: check SW1 and the cable or field 5&nbsp;V; or JP3 is cut</td></tr><tr><th>Turn off by cutting</th><td>JP2</td><td>JP3</td></tr></tbody></table></div>
{:/nomarkdown}

## Options {#options}

### Supply switch SW1 {#sw1}

SW1 decides where the sensor and the lights take their 5&nbsp;V. Change it only with the power off: sliding it interrupts the supply for a moment, and the signal reads as triggered meanwhile.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>SW1</th><th>Sensor supply</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td><b>HOST</b></td><td>5&nbsp;V from J1 pin 2, the ribbon cable</td><td>Smoothieboard V2 with the ribbon cable</td></tr>
    <tr><td><b>FIELD</b></td><td>5&nbsp;V from the field connector (5V and G), through the eFuse</td><td>Smoothieboard V1 or another controller&rsquo;s endstop connector, or a separate supply</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The words HOST and FIELD are printed at the two ends of the switch. To check which end is which on your switch, plug in only the supply you want and measure the **5V** test pad on the back: it reads 5&nbsp;V only in the matching position, and the red 5V light is on.

### Light links JP2 and JP3

JP2 feeds the blue MAG light, JP3 the red 5V light. Both are closed as delivered; the back reads LED OFF: CUT JP2 JP3. Cut one with a sharp knife to turn that light off; the board works the same.

### Chain links JP4 to JP9

Each link joins J1 pin 4 to 9 to J2 pin 3 to 8. All are closed as delivered. Cut one to keep that controller pin away from the chained board. The back reads LINKS JP9 8 7 6 5 4 above the six links and CHAIN 3-8=IN4-9 9=NC beside them.

### Test pads

Five round pads on the back, each named beside it: **GND**; **5V**, the sensor supply after SW1; **HAL**, the Hall switch output (low with a magnet); **SIG**, the signal S; **FLD**, the field supply after the eFuse.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Back of the board">
  <svg viewBox="0 0 804 708.6" role="img" aria-labelledby="xb-hend-back-t"><title id="xb-hend-back-t">Back of the board seen from behind, so left and right are swapped: the socket pins at the top with J2 CHAIN on the left and J1 Y IN on the right; under them a row of six solder links printed LINKS JP9 8 7 6 5 4, read left to right; below those the links JP3 (5V light) and JP2 (MAG light); and lower down a row of five round test pads, FLD, SIG, HAL, 5V and GND from left to right.</title><rect x="60" y="40" width="684" height="624.6" rx="18" fill="#1f2226" stroke="#e6ebf2" stroke-width="2"/><circle cx="672" cy="220" r="28.8" fill="#09090b" stroke="#a9b4c2" stroke-width="2"/><circle cx="132" cy="220" r="28.8" fill="#09090b" stroke="#a9b4c2" stroke-width="2"/><circle cx="672" cy="580" r="28.8" fill="#09090b" stroke="#a9b4c2" stroke-width="2"/><circle cx="132" cy="580" r="28.8" fill="#09090b" stroke="#a9b4c2" stroke-width="2"/><circle cx="580.9" cy="86.3" r="7.6" fill="#c9a14a"/><circle cx="580.9" cy="108.9" r="7.6" fill="#c9a14a"/><circle cx="558.1" cy="86.3" r="7.6" fill="#c9a14a"/><circle cx="558.1" cy="108.9" r="7.6" fill="#c9a14a"/><circle cx="535.2" cy="86.3" r="7.6" fill="#c9a14a"/><circle cx="535.2" cy="108.9" r="7.6" fill="#c9a14a"/><circle cx="512.3" cy="86.3" r="7.6" fill="#c9a14a"/><circle cx="512.3" cy="108.9" r="7.6" fill="#c9a14a"/><circle cx="489.5" cy="86.3" r="7.6" fill="#c9a14a"/><circle cx="489.5" cy="108.9" r="7.6" fill="#c9a14a"/><circle cx="314.5" cy="86.3" r="7.6" fill="#c9a14a"/><circle cx="314.5" cy="108.9" r="7.6" fill="#c9a14a"/><circle cx="291.7" cy="86.3" r="7.6" fill="#c9a14a"/><circle cx="291.7" cy="108.9" r="7.6" fill="#c9a14a"/><circle cx="268.8" cy="86.3" r="7.6" fill="#c9a14a"/><circle cx="268.8" cy="108.9" r="7.6" fill="#c9a14a"/><circle cx="245.9" cy="86.3" r="7.6" fill="#c9a14a"/><circle cx="245.9" cy="108.9" r="7.6" fill="#c9a14a"/><circle cx="223.1" cy="86.3" r="7.6" fill="#c9a14a"/><circle cx="223.1" cy="108.9" r="7.6" fill="#c9a14a"/><text x="535.2" y="148.0" text-anchor="middle" font-size="15" fill="#d0d0d0">J1 Y IN pins</text><text x="268.8" y="148.0" text-anchor="middle" font-size="15" fill="#d0d0d0">J2 CHAIN pins</text><rect x="541.0" y="171.4" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="557.0" y="171.4" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="553.0" y="177.4" width="4" height="6" fill="#c9a14a"/><text x="555.0" y="210.4" text-anchor="middle" font-size="15" font-weight="700" fill="#ffcc33">JP4</text><rect x="479.8" y="171.4" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="495.8" y="171.4" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="491.8" y="177.4" width="4" height="6" fill="#c9a14a"/><text x="493.8" y="210.4" text-anchor="middle" font-size="15" font-weight="700" fill="#ffcc33">JP5</text><rect x="418.6" y="171.4" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="434.6" y="171.4" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="430.6" y="177.4" width="4" height="6" fill="#c9a14a"/><text x="432.6" y="210.4" text-anchor="middle" font-size="15" font-weight="700" fill="#ffcc33">JP6</text><rect x="357.4" y="171.4" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="373.4" y="171.4" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="369.4" y="177.4" width="4" height="6" fill="#c9a14a"/><text x="371.4" y="210.4" text-anchor="middle" font-size="15" font-weight="700" fill="#ffcc33">JP7</text><rect x="296.2" y="171.4" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="312.2" y="171.4" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="308.2" y="177.4" width="4" height="6" fill="#c9a14a"/><text x="310.2" y="210.4" text-anchor="middle" font-size="15" font-weight="700" fill="#ffcc33">JP8</text><rect x="235.0" y="171.4" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="251.0" y="171.4" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="247.0" y="177.4" width="4" height="6" fill="#c9a14a"/><text x="249.0" y="210.4" text-anchor="middle" font-size="15" font-weight="700" fill="#ffcc33">JP9</text><text x="402" y="162.4" text-anchor="middle" font-size="15" fill="#ffffff">LINKS JP9 8 7 6 5 4</text><rect x="427.6" y="236.2" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="443.6" y="236.2" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="439.6" y="242.2" width="4" height="6" fill="#c9a14a"/><text x="441.6" y="275.2" text-anchor="middle" font-size="15" font-weight="700" fill="#5fb3ff">JP2</text><text x="441.6" y="293.2" text-anchor="middle" font-size="13" fill="#d0d0d0">MAG light</text><rect x="348.4" y="236.2" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="364.4" y="236.2" width="12" height="18" rx="2" fill="#c9a14a"/><rect x="360.4" y="242.2" width="4" height="6" fill="#c9a14a"/><text x="362.4" y="275.2" text-anchor="middle" font-size="15" font-weight="700" fill="#5fb3ff">JP3</text><text x="362.4" y="293.2" text-anchor="middle" font-size="13" fill="#d0d0d0">5V light</text><circle cx="582" cy="346" r="13.5" fill="#c9a14a"/><text x="582" y="380" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">GND</text><circle cx="528" cy="346" r="13.5" fill="#c9a14a"/><text x="528" y="380" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">5V</text><circle cx="474" cy="346" r="13.5" fill="#c9a14a"/><text x="474" y="380" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">HAL</text><circle cx="420" cy="346" r="13.5" fill="#c9a14a"/><text x="420" y="380" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">SIG</text><circle cx="366" cy="346" r="13.5" fill="#c9a14a"/><text x="366" y="380" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">FLD</text><text x="474" y="402" text-anchor="middle" font-size="14" fill="#d0d0d0">test pads</text><text x="402" y="692.6" text-anchor="middle" font-size="15" fill="#ffcc33">Back of the board, seen from behind: J1 now appears on the right</text></svg>
  </div>
  <figcaption>The back of the board, seen from behind, with the links and test pads. Drawn from the design files.</figcaption>
</figure>
{:/nomarkdown}

### Field connector choice

As delivered the board carries the screw terminal J3. Instead, a 2.54&nbsp;mm three-pin header can go in J3H, for a Dupont-style or KK-style housing, or a JST&nbsp;PH 2.0&nbsp;mm side-entry header in J4, for a smaller plug. The parts lists for the J3H build are in [downloads](#downloads). Fit only one.

## Chaining a second board {#chaining}

J2 Y CHAIN passes power and the six controller pins this board does not use to a second board, **each moved down one place**: the next board finds the controller&rsquo;s pin 4 on its own pin 3, and so on. Its pin 9 has nothing. This way the next board&rsquo;s most important pin, pin 3, gets a controller pin of its own.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chain contact map">
  <svg viewBox="0 0 1000 390" role="img" aria-labelledby="xb-hend-map-t"><title id="xb-hend-map-t">Contact map from J1 Y IN to J2 Y CHAIN: pins 1, 2 and 10 pass straight across; pin 3 stops at this board; pins 4 to 9 move up one place to chain pins 3 to 8 through links JP4 to JP9; chain pin 9 has nothing.</title><rect x="120" y="40" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="59" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><rect x="724" y="40" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="59" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><path d="M176 53H724" stroke="#ff5d5d" stroke-width="3"/><rect x="120" y="74" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><rect x="724" y="74" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><path d="M176 87H724" stroke="#ff9f43" stroke-width="3"/><rect x="120" y="108" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="127" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><rect x="724" y="108" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="127" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><path d="M176 121H300" stroke="#5fb3ff" stroke-width="3"/><text x="310" y="126" font-size="14" fill="#5fb3ff">signal stops here</text><rect x="120" y="142" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="161" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><rect x="724" y="142" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="161" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><path d="M176 155H420 L520 121H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="113" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP4</text><rect x="120" y="176" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="195" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><rect x="724" y="176" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="195" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><path d="M176 189H420 L520 155H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="147" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="159" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP5</text><rect x="120" y="210" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="229" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><rect x="724" y="210" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="229" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><path d="M176 223H420 L520 189H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="181" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP6</text><rect x="120" y="244" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="263" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><rect x="724" y="244" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="263" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><path d="M176 257H420 L520 223H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="215" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP7</text><rect x="120" y="278" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="297" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><rect x="724" y="278" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="297" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><path d="M176 291H420 L520 257H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="249" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="261" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP8</text><rect x="120" y="312" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="331" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><rect x="724" y="312" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="331" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><path d="M176 325H420 L520 291H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="581" y="283" width="38" height="16" rx="3" fill="#ffcc33"/><text x="600" y="295" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP9</text><rect x="120" y="346" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="365" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><rect x="724" y="346" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="365" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><path d="M176 359H724" stroke="#939393" stroke-width="3"/><text x="810" y="330" font-size="14" fill="#b3b3b3">pin 9: nothing</text><text x="148" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">J1 Y IN</text><text x="752" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">J2 Y CHAIN</text></svg>
  </div>
  <figcaption>Contact map from J1 Y IN to J2 Y CHAIN. Pins 1, 2 and 10 pass straight through; pin 3 stops at this board.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>What</th><th>Arrives on J1</th><th>Leaves on J2</th><th>Prime pin with header G_I</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V</td><td>Pin 1</td><td>Pin 1</td><td>3.3 V</td></tr>
    <tr><td>5&nbsp;V</td><td>Pin 2</td><td>Pin 2</td><td>5 V</td></tr>
    <tr><td>This board&rsquo;s signal</td><td>Pin 3</td><td>Not passed on</td><td><code>PF10</code></td></tr>
    <tr><td>Controller pins</td><td>Pins 4, 5, 6, 7, 8, 9</td><td>Pins 3, 4, 5, 6, 7, 8 (through JP4 to JP9)</td><td><code>PF6</code>, <code>PF4</code>, <code>PI8</code>, <code>PE4</code>, <code>PI9</code>, <code>PC13</code></td></tr>
    <tr><td>Nothing</td><td>—</td><td>Pin 9</td><td>—</td></tr>
    <tr><td>Ground</td><td>Pin 10</td><td>Pin 10</td><td>GND</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

**Example: X and Y endstops on one header.** Two Hall endstop boards, the second on the first one&rsquo;s J2 CHAIN socket, home X and Y; the configuration is [example 5](#config-chain).

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Two chained boards">
  <svg viewBox="0 0 1200 640" role="img" aria-labelledby="xb-hend-chain-t"><title id="xb-hend-chain-t">Two boards in a chain: a ribbon cable joins header G_I of the Prime to J1 Y IN of the first Hall endstop board, used as the X min endstop; a second ribbon cable joins its J2 CHAIN socket to J1 Y IN of the second board, used as the Y min endstop.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="140" width="420" height="420"/><image href="/images/extensions/hall-endstop-breakout/v20/hall-endstop-breakout-diagram.png" x="470" y="300" width="300" height="275.2"/><image href="/images/extensions/hall-endstop-breakout/v20/hall-endstop-breakout-diagram.png" x="850" y="300" width="300" height="275.2"/><path d="M210.5 462.7 H450 V250 H564.1 V331.1" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M210.5 462.7 H450 V250 H564.1 V331.1" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="210.5" cy="462.7" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="564.1" cy="331.1" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><path d="M675.1 331.1 V225 H944.1 V331.1" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M675.1 331.1 V225 H944.1 V331.1" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="675.1" cy="331.1" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><circle cx="944.1" cy="331.1" r="5" fill="#9aa4b2" stroke="#0d0f12" stroke-width="1.5"/><text x="220" y="590" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="507" y="236" font-size="18" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_I to J1</text><text x="760" y="211" font-size="18" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">J2 CHAIN to J1</text><text x="620.0" y="607.25" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Board 1: X min</text><text x="620.0" y="631.25" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_I pin 3, PF10</text><text x="1000.0" y="607.25" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Board 2: Y min</text><text x="1000.0" y="631.25" font-size="16" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">arrives on G_I pin 4, PF6</text></svg>
  </div>
  <figcaption>Two boards from header G_I: the first, on J1, is X min on <code>PF10</code>; the second, on the first board&rsquo;s J2 CHAIN, is Y min on <code>PF6</code>.</figcaption>
</figure>
{:/nomarkdown}

Both boards take their 5&nbsp;V from the ribbon, with SW1 on HOST, about 5&nbsp;mA each. On other headers the chained pins land on other controller pins. Some of them are not 5&nbsp;V tolerant: <code>PE9</code> (G_D pin 6), <code>PA5</code> (G_E pin 9), <code>PA4</code> and <code>PG1</code> (G_F pins 5 and 8). A Hall endstop board behind this one on G_F would have its signal on <code>PJ4</code>, which is tolerant. Pins 7 to 9 of G_A carry the motor driver SPI bus; leave G_A pins 4 and up to boards that do not drive them.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>No light at all</td><td>The sensor has no supply: SW1 points to the side that is not wired, the cable is on the wrong header or the wrong way round, or the field 5&nbsp;V is missing.</td><td>Slide SW1 to the other end with the power off; check the ribbon is pin 1 to pin 1; measure the 5V test pad.</td></tr>
    <tr><td><code>M119</code> reads 1 all the time</td><td>No supply (see above), the cable is unplugged, <code>!</code> is set, or the magnet is still in range.</td><td>Check the red 5V light; remove <code>!</code>; move the magnet away.</td></tr>
    <tr><td><code>M119</code> reads 0 all the time, the MAG light follows the magnet</td><td>The signal does not reach the configured pin: wrong pin name, no <code>^</code>, the cable is on another header, or S is shorted to ground.</td><td>Check the header, the pin name and <code>^</code>; measure the SIG test pad with and without the magnet.</td></tr>
    <tr><td>MAG never lights</td><td>The magnet is too far away or too weak, or JP2 is cut. The HAL pad shows what the sensor sees.</td><td>Try the magnet flat on the ring; use a bigger magnet or a smaller gap.</td></tr>
    <tr><td>On V1, the endstop reads triggered with no magnet</td><td>SJ2 sets the endstop supply to 5&nbsp;V; the low level is then too high.</td><td>Set SJ2 to 3.3&nbsp;V, as in <a href="#config-v1">example 6</a>.</td></tr>
    <tr><td>Homing stops at the wrong place, by about the retract distance</td><td>The retract does not take the magnet out of range, so the slow approach ends at once.</td><td>Raise <code>retract</code> to the value in the <a href="#magnet">magnet table</a>, or use a smaller magnet.</td></tr>
    <tr><td>Homing position varies</td><td>A steel part near the sensor, a loose magnet, or a fast slow-rate.</td><td>Fix the magnet firmly, use brass or nylon screws, lower <code>slow_rate</code>.</td></tr>
    <tr><td>Red 5V light flickers or goes out on FIELD</td><td>The eFuse switched off: the field supply is above 5.7&nbsp;V, below about 2.5&nbsp;V, or overloaded.</td><td>Measure the FLD test pad and the supply on the 5V terminal.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include the text printed on your board, the SW1 position, which lights are on with and without the magnet, and what `M119` replies.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/hall-endstop-breakout/v20/hall-endstop-breakout-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram of revision v20</td></tr>
    <tr><td><a href="/images/extensions/hall-endstop-breakout/v20/hall-endstop-breakout-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and, where chosen, the manufacturer part number, with the screw terminal J3</td></tr>
    <tr><td><a href="/images/extensions/hall-endstop-breakout/v20/hall-endstop-breakout-bom-header-2.54mm.csv">Parts list, 2.54&nbsp;mm row (CSV)</a></td><td>The same, with the J3H pin row instead of the terminal</td></tr>
    <tr><td><a href="/images/extensions/hall-endstop-breakout/v20/hall-endstop-breakout-gerbers.zip">Manufacturing files (ZIP)</a></td><td>Gerber and drill files of revision v20</td></tr>
    <tr><td><a href="/images/extensions/hall-endstop-breakout/v20/hall-endstop-breakout-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/hall-endstop-breakout/v20/hall-endstop-breakout-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
    <tr><td><a href="/images/extensions/hall-endstop-breakout/v20/hall-endstop-breakout-isometric.png">Perspective view (PNG)</a></td><td>A render of the assembled board. The slide switch SW1 is missing from it: no 3D model of that part exists yet. The top view above shows it</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Positions are hole centres in millimetres from the corner marked 0, 0, seen from the component side. The four holes take M3 screws; the small locating holes of the two ten-pin sockets are not shown. The board has no cable-tie holes. The sensor sits at 3, 20&nbsp;mm, on the left edge, between holes 1 and 3.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-hend-mount-t">
  <title id="xb-hend-mount-t">Mounting drawing of the Hall endstop breakout, component side: outline 38 by 34.7 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="293.8" y="78.0" width="372.3" height="340.0" rx="9.8" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M293.8 56H666.2"/><path d="M293.8 50V62"/><path d="M666.2 50V62"/><path d="M692.2 78.0V418.0"/><path d="M686.2 78.0h12"/><path d="M686.2 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">38</text>
  <text x="704.2" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">34.7</text>
  <circle cx="293.8" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="281.8" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M235.8 104.0h30" fill="none"/><path d="M269.8 104.0l-8 -4v8z"/><path d="M235.8 104.0v30" fill="none"/><path d="M235.8 138.0l-4 -8h8z"/></g>
  <text x="273.8" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="231.8" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="333.0" cy="176.0" r="15.7" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M313.3 176.0h39.4M333.0 156.3v39.4" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="317.3" y="211.7" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  4.00, 10.00</text>
  <circle cx="627.0" cy="176.0" r="15.7" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M607.3 176.0h39.4M627.0 156.3v39.4" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="642.7" y="211.7" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  34.00, 10.00</text>
  <circle cx="333.0" cy="371.9" r="15.7" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M313.3 371.9h39.4M333.0 352.3v39.4" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="317.3" y="346.3" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  4.00, 30.00</text>
  <circle cx="627.0" cy="371.9" r="15.7" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M607.3 371.9h39.4M627.0 352.3v39.4" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="642.7" y="346.3" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  34.00, 30.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 38 × 34.7&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>4.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>34.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>4.00</td><td>30.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>34.00</td><td>30.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Values at a 5&nbsp;V sensor supply and a 3.3&nbsp;V controller pull-up unless stated. Nothing here has been measured on a real board.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Sensor supply, HOST</td><td>J1 pin 2</td><td>—</td><td>5&nbsp;V</td><td>—</td><td>The controller&rsquo;s 5&nbsp;V</td></tr>
    <tr><td>Field supply</td><td>5V on J3, J3H, J4</td><td>2.7&nbsp;V</td><td>5&nbsp;V</td><td>5.5&nbsp;V</td><td>eFuse operating range (data sheet); it switches off at 5.69&nbsp;V rising and back on at 5.50&nbsp;V falling (simulated)</td></tr>
    <tr><td>Field current limit</td><td>eFuse</td><td>0.425&nbsp;A</td><td>0.5&nbsp;A</td><td>0.575&nbsp;A</td><td>Set by a 6.65&nbsp;k&Omega; resistor (data sheet); not simulated</td></tr>
    <tr><td>Supply current</td><td>Board, magnet present</td><td>—</td><td>about 5&nbsp;mA</td><td>6&nbsp;mA</td><td>Hall switch 2.7&nbsp;mA typical, 3.6&nbsp;mA maximum (data sheet), two lights 1&nbsp;mA each (simulated), pull-up 0.5&nbsp;mA</td></tr>
    <tr><td>Signal low</td><td>S, 47&nbsp;k&Omega; pull-up to 3.3&nbsp;V</td><td>—</td><td>0.023&nbsp;V</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Signal low</td><td>S, 1&nbsp;k&Omega; pull-up to 3.3&nbsp;V (V1)</td><td>—</td><td>0.82&nbsp;V</td><td>—</td><td>Calculated: 330&nbsp;&Omega; series resistor</td></tr>
    <tr><td>Strongest pull-up</td><td>S, to 3.3&nbsp;V / to 5&nbsp;V</td><td>0.77 / 1.34&nbsp;k&Omega;</td><td>—</td><td>—</td><td>Calculated for a low level under 0.99&nbsp;V through the 330&nbsp;&Omega; series resistor</td></tr>
    <tr><td>Signal high</td><td>S, magnet present or no supply</td><td>—</td><td>3.284&nbsp;V</td><td>3.299&nbsp;V</td><td>Simulated, 47&nbsp;k&Omega; to 3.3&nbsp;V</td></tr>
    <tr><td>Rise time to half</td><td>S, 47&nbsp;k&Omega;, 10&nbsp;nF</td><td>—</td><td>0.32&nbsp;ms</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Switching field</td><td>Hall switch, on / off</td><td>3 / 1&nbsp;mT</td><td>6.9 / 3.5&nbsp;mT</td><td>12 / 5&nbsp;mT</td><td>DRV5033AJ data sheet, either pole</td></tr>
    <tr><td>Response time</td><td>Hall switch</td><td>—</td><td>13&nbsp;&micro;s</td><td>25&nbsp;&micro;s</td><td>Data sheet; plus the signal rise time above</td></tr>
    <tr><td>Start-up time</td><td>Hall switch after power</td><td>—</td><td>35&nbsp;&micro;s</td><td>50&nbsp;&micro;s</td><td>Data sheet; the signal reads high until then</td></tr>
    <tr><td>Light current</td><td>Blue MAG, red 5V</td><td>—</td><td>1.02&nbsp;mA, 1.00&nbsp;mA</td><td>—</td><td>Simulated at 5&nbsp;V</td></tr>
    <tr><td>Operating temperature</td><td>Board</td><td><b>Open</b></td><td>—</td><td><b>Open</b></td><td>Not established; the Hall switch is rated &minus;40 to +125&nbsp;&deg;C (data sheet)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These limits apply to the individual parts. Use the operating values in the table above when wiring the board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>S (J1 pin 3, field S)</td><td>Voltage to ground</td><td>5&nbsp;V working voltage of the protection diode (data sheet); keep it at the controller&rsquo;s 3.3&nbsp;V</td></tr>
    <tr><td>S</td><td>Current into the transistor</td><td>About 15&nbsp;mA if S is shorted to 5&nbsp;V (calculated, 330&nbsp;&Omega;); the transistor is rated 360&nbsp;mA</td></tr>
    <tr><td>Field 5V</td><td>Voltage</td><td>The eFuse input is rated &minus;15 to 28&nbsp;V (data sheet); the board above 6&nbsp;V and below 0&nbsp;V is not checked: <b>Open</b></td></tr>
    <tr><td>3.3&nbsp;V and 5&nbsp;V to J2 CHAIN</td><td>Current</td><td><b>Open</b>: not fused on this board</td></tr>
    <tr><td>All connectors</td><td>Static discharge and surge</td><td><b>Open</b>: protection fitted on S, board not tested</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

Two circuits were simulated in ngspice: the signal with the controller&rsquo;s pull-up, and the thresholds and light currents of the supply. These are not measurements.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Check</th><th>Result</th><th>Accepted range</th></tr></thead>
  <tbody>
    <tr><td>Signal low, no magnet, 47&nbsp;k&Omega; to 3.3&nbsp;V</td><td>0.023&nbsp;V</td><td>up to 0.2&nbsp;V</td></tr>
    <tr><td>Signal high, magnet present</td><td>3.284&nbsp;V</td><td>3.0 to 3.35&nbsp;V</td></tr>
    <tr><td>Signal high, sensor without supply</td><td>3.299&nbsp;V</td><td>3.0 to 3.35&nbsp;V</td></tr>
    <tr><td>Signal rise to half</td><td>0.32&nbsp;ms</td><td>up to 1&nbsp;ms</td></tr>
    <tr><td>Field overvoltage cut-off, falling / rising</td><td>5.50 / 5.69&nbsp;V</td><td>5.25 to 6.0&nbsp;V</td></tr>
    <tr><td>Field power-good threshold, rising</td><td>4.42&nbsp;V</td><td>4.0 to 4.75&nbsp;V</td></tr>
    <tr><td>Blue MAG light current</td><td>1.02&nbsp;mA</td><td>0.4 to 2.0&nbsp;mA</td></tr>
    <tr><td>Red 5V light current</td><td>1.00&nbsp;mA</td><td>0.4 to 2.0&nbsp;mA</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated or measured: the eFuse current limit, start-up and fault timing, the real magnet distances, static discharge, the fit to real controllers and the brightness of the lights. The magnet table comes from a field calculation, not from this simulation.

## Appendix: datasheets {#datasheets}

The first page of each important part&rsquo;s datasheet. Click a page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/hall-endstop-breakout/datasheets/drv5033.pdf"><img src="/images/extensions/hall-endstop-breakout/datasheets/drv5033-page1.png" alt="First page of the DRV5033 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/hall-endstop-breakout/datasheets/drv5033.pdf">DRV5033 Digital-Omnipolar-Switch Hall Effect Sensor</a> — Texas Instruments, 32 pages. The Hall switch U1.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/hall-endstop-breakout/datasheets/tps25947.pdf"><img src="/images/extensions/hall-endstop-breakout/datasheets/tps25947-page1.png" alt="First page of the TPS25947 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/hall-endstop-breakout/datasheets/tps25947.pdf">TPS25947xx, 2.7 V to 23 V, 5.5 A, 28 m&Omega; True Reverse Current Blocking eFuse</a> — Texas Instruments, 75 pages. The field supply eFuse.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/hall-endstop-breakout/datasheets/bss138bk.pdf"><img src="/images/extensions/hall-endstop-breakout/datasheets/bss138bk-page1.png" alt="First page of the BSS138BK datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/hall-endstop-breakout/datasheets/bss138bk.pdf">BSS138BK 60 V, 360 mA N-channel Trench MOSFET</a> — Nexperia, 16 pages. The output transistor.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/hall-endstop-breakout/datasheets/pesd5v0s1ba.pdf"><img src="/images/extensions/hall-endstop-breakout/datasheets/pesd5v0s1ba-page1.png" alt="First page of the PESD5V0S1BA datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/hall-endstop-breakout/datasheets/pesd5v0s1ba.pdf">PESD5V0S1BA Bidirectional ESD protection diode</a> — Nexperia, 11 pages. The static protection diode on S.</figcaption>
</figure>
{:/nomarkdown}

The slide switch SW1 is a C&amp;K JS102011SAQN; its datasheet is on the [maker&rsquo;s site](https://www.ckswitches.com/media/1422/js.pdf). The ribbon sockets are Samtec SHF-105-01-L-D-TH-LC ([datasheet](https://suddendocs.samtec.com/catalog_english/shf.pdf)).
