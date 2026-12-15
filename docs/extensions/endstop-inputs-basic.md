---
layout: default
title: "Endstop inputs (basic)"
description: "Connect seven endstop switches and 3.3 or 5 V sensors to Smoothieboard V2 over one ribbon cable, each with its own light and filter: wiring, configuration, pinout and limits."
permalink: /extensions/endstop-inputs-basic
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Inputs</p>
    <span id="endstop-inputs-basic"></span>
    <p class="xb-lead">Connect seven limit switches, homing switches, probes or buttons to your controller through one ten-way cable. Each input has a three-pin connector, a blue light that comes on when the input closes, and a simple filter. Three more lights show the 3.3&nbsp;V, 5&nbsp;V and sensor supplies. The sensor supply is 3.3&nbsp;V as delivered and can be changed to 5&nbsp;V on the back; a resettable fuse and protection diodes guard the wires that leave the board.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-diagram.png" alt="Top view of the Endstop inputs (basic) board: seven three-pin sensor connectors along the top edge, a row of blue lights under them, the INPUT and CHAIN ribbon sockets side by side on the bottom edge, and a mounting hole in each corner.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>7</b><span>switch and sensor inputs</span></div>
  <div class="xb-stat"><b>7 + 3</b><span>input lights and power lights</span></div>
  <div class="xb-stat"><b>3.3 or 5 V</b><span>sensor supply, 3.3&nbsp;V as delivered</span></div>
  <div class="xb-stat"><b>0.8 ms</b><span>delay when a switch closes, simulated</span></div>
  <div class="xb-stat"><b>1 cable</b><span>ten ways to the controller</span></div>
  <div class="xb-stat"><b>77 × 37</b><span>millimetres, two layers</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  The <b>+</b> pins share one <b>resettable fuse</b>. It reacts slowly, so a short from + to − still loads the controller&rsquo;s supply until it trips: wire with all power off. The inputs have no isolation, nothing here has been surge tested, and the board is not a safety device: wire an emergency stop so that it cuts power by itself.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Never put more than 5&nbsp;V on any sensor pin</b>, whatever the supply setting. An electronic sensor must also pull S below about <b>0.5&nbsp;V</b> to read low: read <a href="#sensors">before connecting a sensor</a>.
</sl-alert>

{% include _includes/endstop-board-comparison.html %}

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Inputs</td><td>Seven, INP0 to INP6, each with signal (S), ground (−) and supply (+) pins</td></tr>
    <tr><td>Meant for</td><td>Mechanical switches, dry contacts to ground, and 3.3 or 5&nbsp;V sensors with an output that pulls low strongly enough</td></tr>
    <tr><td>Sensor supply</td><td>3.3&nbsp;V (as delivered) or 5&nbsp;V from the controller, chosen for all seven inputs by solder jumper JP1 on the back, through one resettable fuse (holds 0.2&nbsp;A at 23&nbsp;&deg;C)</td></tr>
    <tr><td>Pull-up</td><td>1&nbsp;k&Omega; to 3.3&nbsp;V in each channel, whatever the supply setting</td></tr>
    <tr><td>Filter</td><td>5.6&nbsp;k&Omega; and 100&nbsp;nF between each channel and its controller pin</td></tr>
    <tr><td>Delay</td><td>0.8&nbsp;ms to read closed and 0.7&nbsp;ms to read open (simulated)</td></tr>
    <tr><td>Signal levels at the controller</td><td>Open: 3.3&nbsp;V in both supply settings, even with 5&nbsp;V on S. Closed: about 0.28&nbsp;V. Not inverted. (Simulated.)</td></tr>
    <tr><td>Lights</td><td>One blue light per input, lit while the input is closed; green 3.3&nbsp;V, red 5&nbsp;V and yellow sensor-supply lights. Each light has a cut link on the back to turn it off.</td></tr>
    <tr><td>Controller connectors</td><td>INPUT and CHAIN, side by side on the bottom edge, 2×5 at 1.27&nbsp;mm (Gadgeteer type Y)</td></tr>
    <tr><td>Sensor connectors</td><td>Seven 3-pin 2.54&nbsp;mm keyed headers along the top edge (Molex KK&nbsp;254, 22-23-2031)</td></tr>
    <tr><td>Protection</td><td>A diode against static discharge on each S pin and on the + supply. Fitted, not tested.</td></tr>
    <tr><td>Solder links (back)</td><td>JP1 supply selector; JP2 to JP8, one per controller pin; JP9 to JP18, one per light</td></tr>
    <tr><td>Test points</td><td>Pads on the back for the seven signals, the supplies and ground</td></tr>
    <tr><td>Isolation</td><td>None. Controller ground and sensor ground are the same.</td></tr>
    <tr><td>Size</td><td>77 × 37&nbsp;mm, two copper layers, four M3 holes on 70 × 30&nbsp;mm</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> and Smoothieware V2, through the <a href="/endstops">endstops</a>, <a href="/zprobe">probe</a>, <a href="/switch">switch</a>, <a href="/killbutton">kill button</a> and <a href="/filament-detector">filament detector</a> modules</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN OHL v1.2</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the sensor connectors at the top. The solder links and test pads are on the back; they are described under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-diagram.png" alt="Top view of the Endstop inputs (basic) board with twelve numbered markers that are explained in the list below.">
      <a class="xb-mk" href="#tour-1" style="left:39.2%;top:85.6%">1<span class="xb-pop"><b>Controller connector (INPUT)</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. <i>Pin 1 is the bottom-left contact, at the board edge.</i></span></a>
      <a class="xb-mk" href="#tour-2" style="left:60.8%;top:85.6%">2<span class="xb-pop"><b>Chain connector (CHAIN)</b> — a second socket wired contact for contact to INPUT, for another board.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-3" style="left:15.8%;top:11.5%">3<span class="xb-pop"><b>Sensor connectors INP0 to INP6</b> — seven 3-pin 2.54 mm keyed headers, one per switch or sensor. <i>Printed pin order from left to right: + , − , S.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:27.2%;top:31.1%">4<span class="xb-pop"><b>Input lights</b> — one blue light per input, lit while that input is closed, for example while a switch to ground is closed. They run from the 5 V supply.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:35.4%;top:37.4%">5<span class="xb-pop"><b>Input diodes</b> — one low-drop (Schottky) diode per input between the S pin and the rest of the channel. It lets a sensor pull the input low but keeps up to 5 V on S away from the controller.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:42.7%;top:32.6%">6<span class="xb-pop"><b>Protection diodes</b> — one beside each channel from the S pin to ground, plus one on the sensor supply. They divert static discharge.</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:58.2%;top:43.7%">7<span class="xb-pop"><b>Filter resistors</b> — one 5.6 kΩ resistor per input, in series with the controller pin. Beside it are the channel&rsquo;s 1 kΩ pull-up and light resistors.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:74.1%;top:50.0%">8<span class="xb-pop"><b>Filter capacitors</b> — one 100 nF capacitor per input, which with the resistor smooths contact bounce and short noise pulses.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-9" style="left:5.0%;top:31.1%">9<span class="xb-pop"><b>Power lights 3V3 and 5V</b> — green for the 3.3 V supply and red for the 5 V supply, both from the controller.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-10" style="left:93.6%;top:31.1%">10<span class="xb-pop"><b>Sensor supply light VS</b> — yellow, lit while the + pins have power, after the supply selector and the fuse.</span></a>
      <a class="xb-mk xb-pl" href="#tour-11" style="left:17.6%;top:65.2%">11<span class="xb-pop"><b>Resettable fuse</b> — in the sensor supply, between the selector JP1 and the + pins. It goes high-resistance on a lasting overload and recovers after the fault is removed and it cools.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-12" style="left:5.7%;top:11.5%">12<span class="xb-pop"><b>Mounting holes</b> — four 3.2 mm holes for M3 screws on a 70 × 30 mm rectangle, not connected to anything.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller connector (INPUT)</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. <small>Pin 1 is the bottom-left contact, at the board edge.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain connector (CHAIN)</b> — a second socket wired contact for contact to INPUT, for another board.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Sensor connectors INP0 to INP6</b> — seven 3-pin 2.54 mm keyed headers, one per switch or sensor. <small>Printed pin order from left to right: + , − , S.</small></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Input lights</b> — one blue light per input, lit while that input is closed, for example while a switch to ground is closed. They run from the 5 V supply.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Input diodes</b> — one low-drop (Schottky) diode per input between the S pin and the rest of the channel. It lets a sensor pull the input low but keeps up to 5 V on S away from the controller.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Protection diodes</b> — one beside each channel from the S pin to ground, plus one on the sensor supply. They divert static discharge.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Filter resistors</b> — one 5.6 kΩ resistor per input, in series with the controller pin. Beside it are the channel&rsquo;s 1 kΩ pull-up and light resistors.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Filter capacitors</b> — one 100 nF capacitor per input, which with the resistor smooths contact bounce and short noise pulses.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Power lights 3V3 and 5V</b> — green for the 3.3 V supply and red for the 5 V supply, both from the controller.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Sensor supply light VS</b> — yellow, lit while the + pins have power, after the supply selector and the fuse.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Resettable fuse</b> — in the sensor supply, between the selector JP1 and the + pins. It goes high-resistance on a lasting overload and recovers after the fault is removed and it cools.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Mounting holes</b> — four 3.2 mm holes for M3 screws on a 70 × 30 mm rectangle, not connected to anything.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. Repeated channels have one marker. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### INPUT: controller connector

Connect INPUT to the header labelled **G_F** on the Smoothieboard V2 Prime with a straight ten-way cable. The last column is the name you use in the configuration file.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>What it does</th><th>Prime pin (header G_F)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Feeds the input pull-ups, the green light, and the + pins in the 3.3&nbsp;V setting</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Feeds the blue and red lights, and the + pins in the 5&nbsp;V setting</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">INP0</span></td><td>State of input INP0: high when open, low when closed</td><td><code>PB1</code></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">INP1</span></td><td>State of input INP1</td><td><code>PJ4</code></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">INP2</span></td><td>State of input INP2</td><td><code>PA4</code></td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">INP3</span></td><td>State of input INP3</td><td><code>PG0</code></td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">INP4</span></td><td>State of input INP4</td><td><code>PJ3</code></td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">INP5</span></td><td>State of input INP5</td><td><code>PG1</code></td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">INP6</span></td><td>State of input INP6</td><td><code>PJ2</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td><td>GND</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Controller connector pin positions">
  <svg viewBox="0 0 1000 320" role="img" aria-labelledby="xb-eb-conn"><title id="xb-eb-conn">INPUT seen from above with the board edge at the bottom: odd pins 1, 3, 5, 7 and 9 in the bottom row from left to right, even pins 2 to 10 in the top row; pin 1 at the bottom left.</title><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><path d="M240 282H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="308" text-anchor="middle" font-size="14" fill="#ffcc33">board edge</text><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="16" fill="#ff5d5d">3.3 V</text><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><path d="M340 108V76" stroke="#606060" stroke-width="1.5"/><text x="340" y="70" text-anchor="middle" font-size="16" fill="#ff9f43">5 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">INP0</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><path d="M420 108V76" stroke="#606060" stroke-width="1.5"/><text x="420" y="70" text-anchor="middle" font-size="16" fill="#5fb3ff">INP1</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">INP2</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><path d="M500 108V76" stroke="#606060" stroke-width="1.5"/><text x="500" y="70" text-anchor="middle" font-size="16" fill="#5fb3ff">INP3</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">INP4</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><path d="M580 108V76" stroke="#606060" stroke-width="1.5"/><text x="580" y="70" text-anchor="middle" font-size="16" fill="#5fb3ff">INP5</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="16" fill="#5fb3ff">INP6</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><path d="M660 108V76" stroke="#606060" stroke-width="1.5"/><text x="660" y="70" text-anchor="middle" font-size="16" fill="#b3b3b3">GND</text></svg>
  </div>
  <figcaption>INPUT seen from above, in the same orientation as the board tour, with the board edge at the bottom. CHAIN has the same layout. The drawing is enlarged; the real pins are 1.27&nbsp;mm apart.</figcaption>
</figure>
{:/nomarkdown}

Three of these controller pins, `PA4`, `PB1` and `PG1`, do not accept 5&nbsp;V. This board never puts more than 3.3&nbsp;V on them, whatever the supply setting, but a board plugged into CHAIN must not either.

### Sensor connectors INP0 to INP6

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Printed</th><th>Function</th></tr></thead>
  <tbody>
    <tr><td>3 (left)</td><td>+</td><td><span class="xb-pill xb-p-3v3">3.3 V or 5 V, set by JP1, fused</span></td></tr>
    <tr><td>2 (middle)</td><td>−</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>1 (right)</td><td>S</td><td><span class="xb-pill xb-p-sig">Signal</span></td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Sensor connector pin positions">
  <svg viewBox="0 0 1000 200" role="img" aria-labelledby="xb-eb-sensor">
    <title id="xb-eb-sensor">A sensor connector seen from above, from left to right: pin 3 supply marked plus, pin 2 ground marked minus, pin 1 signal marked S.</title>
    <rect x="310" y="40" width="380" height="120" rx="10" fill="#e9e6dc" stroke="#8a8779" stroke-width="2"/><rect x="370" y="80" width="40" height="40" rx="5" fill="#c9a14a"/><text x="390" y="106" text-anchor="middle" font-size="18" font-weight="700" fill="#15171a">3</text><text x="390" y="28" text-anchor="middle" font-size="22" font-weight="700" fill="#ff8a65">+</text><text x="390" y="188" text-anchor="middle" font-size="16" fill="#ff8a65">sensor supply</text><rect x="480" y="80" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="106" text-anchor="middle" font-size="18" font-weight="700" fill="#15171a">2</text><text x="500" y="28" text-anchor="middle" font-size="22" font-weight="700" fill="#b3b3b3">−</text><text x="500" y="188" text-anchor="middle" font-size="16" fill="#b3b3b3">ground</text><rect x="590" y="80" width="40" height="40" rx="5" fill="#c9a14a"/><text x="610" y="106" text-anchor="middle" font-size="18" font-weight="700" fill="#15171a">1</text><text x="610" y="28" text-anchor="middle" font-size="22" font-weight="700" fill="#5fb3ff">S</text><text x="610" y="188" text-anchor="middle" font-size="16" fill="#5fb3ff">signal</text>
  </svg>
  </div>
  <figcaption>Every sensor connector, seen from above with the connectors at the top of the board. The large numbers are pin numbers.</figcaption>
</figure>
{:/nomarkdown}

Check the order of any ready-made switch or sensor cable against the printed **+ − S** before plugging it in: a different order can short the supply.

### CHAIN: chain connector

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>On CHAIN</th><th>Used by this board</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>3.3&nbsp;V from INPUT, not fused</td><td>Yes: pull-ups, green light, 3.3&nbsp;V supply setting</td><td>Passed through</td></tr>
    <tr><td>2</td><td>5&nbsp;V from INPUT, not fused</td><td>Yes: lights, 5&nbsp;V supply setting</td><td>Passed through</td></tr>
    <tr><td>3</td><td>Controller pin of INP0</td><td>Yes, through link JP2 (printed Y3)</td><td>Passed through; JP2 closed</td></tr>
    <tr><td>4</td><td>Controller pin of INP1</td><td>Yes, through link JP3 (Y4)</td><td>Passed through; JP3 closed</td></tr>
    <tr><td>5</td><td>Controller pin of INP2</td><td>Yes, through link JP4 (Y5)</td><td>Passed through; JP4 closed</td></tr>
    <tr><td>6</td><td>Controller pin of INP3</td><td>Yes, through link JP5 (Y6)</td><td>Passed through; JP5 closed</td></tr>
    <tr><td>7</td><td>Controller pin of INP4</td><td>Yes, through link JP6 (Y7)</td><td>Passed through; JP6 closed</td></tr>
    <tr><td>8</td><td>Controller pin of INP5</td><td>Yes, through link JP7 (Y8)</td><td>Passed through; JP7 closed</td></tr>
    <tr><td>9</td><td>Controller pin of INP6</td><td>Yes, through link JP8 (Y9)</td><td>Passed through; JP8 closed</td></tr>
    <tr><td>10</td><td>Ground</td><td>Yes</td><td>Passed through</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime running Smoothieware V2, with its G_F header free.</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>1.27&nbsp;mm pitch, 2×5 cable connectors at both ends, wired pin 1 to pin 1.</span></div><div class="xb-card"><b>Switches or sensors</b><span>Up to seven: lever microswitches (use the normally closed contact for limits), 3.3 or 5&nbsp;V sensors, a touch plate or buttons.</span></div><div class="xb-card"><b>Sensor cables</b><span>With a 3-way 2.54&nbsp;mm housing that mates with the Molex KK&nbsp;254 header and its crimp contacts.</span></div><div class="xb-card"><b>Soldering iron</b><span>Only to change the sensor supply to 5&nbsp;V or to cut and remake a link on the back.</span></div><div class="xb-card"><b>Mounting</b><span>Four M3 screws and spacers, so the underside touches no metal.</span></div></div>
{:/nomarkdown}

## Get started {#get-started}

Start with one lever microswitch on INP0, wired through its normally closed contact. Check that Smoothie sees it change before you try to home an axis.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1200 650" role="img" aria-labelledby="xb-eb-start-t"><title id="xb-eb-start-t">Get started: a ribbon cable joins Prime header G_F to the board socket INPUT; a lever microswitch on INP0 has its C tab wired to the minus pin and its NC tab to the S pin; NO and the plus pin stay unconnected.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="100" width="464" height="464"/><image href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-diagram.png" x="640" y="360" width="474" height="234"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/lever-microswitch-generic.png" x="640.0" y="110.0" width="168.0" height="162.0"/><path d="M231.7 353.3 H560 V616.0 H826.0 V565.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M231.7 353.3 H560 V616.0 H826.0 V565.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M676.0 251.6 L676.0 290.0 L715.0 290.0 L715.0 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M676.0 251.6 L676.0 290.0 L715.0 290.0 L715.0 387.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M772.0 251.6 L772.0 270.0 L730.2 270.0 L730.2 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M772.0 251.6 L772.0 270.0 L730.2 270.0 L730.2 387.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><text x="242" y="590" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="546" y="623" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to INPUT</text><circle cx="676.0" cy="251.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="715.0" cy="387.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="772.0" cy="251.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="730.2" cy="387.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="724" y="80" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">INP0: X minimum switch</text><text x="724" y="98" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">C to −, NC to S, NO not used</text></svg>
  </div>
  <figcaption>Minimal wiring: the ribbon cable from header G_F to INPUT, and one microswitch with its C tab on − and its NC tab on S of INP0. The NO tab and the + pin stay unconnected.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Keep the supply at 3.3&nbsp;V</h3>
    <p>A plain switch needs no supply. The board is delivered with JP1 set to 3.3&nbsp;V; leave it there.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the controller</h3>
    <p>With all power off, plug the ribbon cable into the header labelled <b>G_F</b> and into <b>INPUT</b>, pin 1 to pin 1.</p>
  </li>
  <li class="xb-step">
    <h3>Connect one switch</h3>
    <p>Wire the switch&rsquo;s common tab <b>C</b> to <b>−</b> and its normally closed tab <b>NC</b> to <b>S</b> of <b>INP0</b>.</p>
  </li>
  <li class="xb-step">
    <h3>Power the controller</h3>
    <p>No machine motion is needed for this test.</p>
    <p class="xb-expect">The green, red and yellow lights are on. The blue light under INP0 is lit, and goes out while you press the switch lever.</p>
  </li>
  <li class="xb-step">
    <h3>Configure and check</h3>
    <p>Add the X entry of <a href="#config-homing">example 1</a>, restart, and send <code>M119</code> with the switch released and then pressed.</p>
    <p class="xb-expect">The reply shows <code>X_min:0</code> when released and <code>X_min:1</code> when pressed.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Set each pin in the firmware module that should read it. For example, put the pins for your homing switches in the endstops section. The settings below were checked against the Smoothieware V2 source code.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Find the zero position of each axis with microswitches</td><td><a href="/endstops">Endstops</a>, homing</td><td><a href="#config-homing">1. Homing switches</a></td></tr>
    <tr><td>Stop the machine when an axis runs past its end</td><td><a href="/endstops">Endstops</a>, limit only</td><td><a href="#config-limit">2. Optical limit switch</a></td></tr>
    <tr><td>Measure the tool or bed height</td><td><a href="/zprobe">Probe</a></td><td><a href="#config-probe">3. Inductive sensor or touch plate</a></td></tr>
    <tr><td>Pause the job when a door opens</td><td><a href="/switch">Switch</a>, with an input pin</td><td><a href="#config-door">4. Door switch</a></td></tr>
    <tr><td>Halt with a button</td><td><a href="/killbutton">Kill button</a></td><td><a href="#config-kill">5. Kill button</a></td></tr>
    <tr><td>Pause when the filament runs out</td><td><a href="/filament-detector">Filament detector</a></td><td><a href="#config-filament">6. Filament-out switch</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

How the pin name ends decides how Smoothie reads it:

- **`^`** turns the controller&rsquo;s pull-up on. Use it for plain switches: a closed switch still reads low (at most 0.94&nbsp;V simulated, below the 0.99&nbsp;V limit), and an unplugged cable reads high. Inputs get the pull-up even without `^`, unless the name ends in `v` or `-`.
- **`-`** turns the controller&rsquo;s pull resistors off. Use it for electronic sensors: it leaves them the most margin (see [sensors](#sensors)). The board&rsquo;s own 1&nbsp;k&Omega; pull-up still makes an open input read high.
- **`!`** inverts the reading. Without it, an open input reads 1 and a closed one reads 0.

Each controller pin can be claimed by one entry only. Merge the lines into your configuration file, adding to a section that already exists.

### 1. Homing switches (Endstops module) {#config-homing}

Three lever microswitches, wired C to − and NC to S: X and Y at the low end of their travel on INP0 and INP1, Z at the top on INP2. `G28` homes them.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Homing switch wiring">
  <svg viewBox="0 0 1200 650" role="img" aria-labelledby="xb-eb-home-t"><title id="xb-eb-home-t">Homing switches: three lever microswitches on INP0, INP1 and INP2, each with C to minus and NC to S; the ribbon joins G_F to INPUT.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="100" width="464" height="464"/><image href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-diagram.png" x="640" y="360" width="474" height="234"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/lever-microswitch-generic.png" x="520.0" y="110.0" width="168.0" height="162.0"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/lever-microswitch-generic.png" x="760.0" y="110.0" width="168.0" height="162.0"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/lever-microswitch-generic.png" x="1000.0" y="110.0" width="168.0" height="162.0"/><path d="M231.7 353.3 H560 V616.0 H826.0 V565.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M231.7 353.3 H560 V616.0 H826.0 V565.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M556.0 251.6 L556.0 300.0 L715.0 300.0 L715.0 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M556.0 251.6 L556.0 300.0 L715.0 300.0 L715.0 387.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M652.0 251.6 L652.0 280.0 L730.2 280.0 L730.2 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M652.0 251.6 L652.0 280.0 L730.2 280.0 L730.2 387.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M796.0 251.6 L796.0 285.0 L769.0 285.0 L769.0 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M796.0 251.6 L796.0 285.0 L769.0 285.0 L769.0 387.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M892.0 251.6 L892.0 305.0 L784.2 305.0 L784.2 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M892.0 251.6 L892.0 305.0 L784.2 305.0 L784.2 387.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M1036.0 251.6 L1036.0 320.0 L823.0 320.0 L823.0 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1036.0 251.6 L1036.0 320.0 L823.0 320.0 L823.0 387.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M1132.0 251.6 L1132.0 340.0 L838.2 340.0 L838.2 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1132.0 251.6 L1132.0 340.0 L838.2 340.0 L838.2 387.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><text x="242" y="590" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="546" y="623" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to INPUT</text><circle cx="556.0" cy="251.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="715.0" cy="387.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="652.0" cy="251.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="730.2" cy="387.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="604" y="80" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">INP0: X min</text><text x="604" y="98" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">C to −, NC to S</text><circle cx="796.0" cy="251.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="769.0" cy="387.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="892.0" cy="251.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="784.2" cy="387.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="844" y="80" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">INP1: Y min</text><text x="844" y="98" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">C to −, NC to S</text><circle cx="1036.0" cy="251.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="823.0" cy="387.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1132.0" cy="251.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="838.2" cy="387.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="1084" y="80" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">INP2: Z max</text><text x="1084" y="98" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">C to −, NC to S</text></svg>
  </div>
  <figcaption>Three microswitches on INP0 to INP2, each through its normally closed contact. A broken switch wire then reads as a pressed switch, which stops homing instead of driving the axis into its end.</figcaption>
</figure>
{:/nomarkdown}

```ini
[endstops]
minx.enable           = true
minx.pin              = PB1^         # INP0  (G_F pin 3)
minx.axis             = X
minx.homing_direction = home_to_min
minx.homing_position  = 0
minx.max_travel       = 300          # a little more than the axis length, mm
minx.fast_rate        = 30           # mm/s for the first approach
minx.slow_rate        = 5            # mm/s for the accurate approach
minx.retract          = 5            # mm to back off between the two
minx.limit_enable     = false

miny.enable           = true
miny.pin              = PJ4^         # INP1  (G_F pin 4)
miny.axis             = Y
miny.homing_direction = home_to_min
miny.homing_position  = 0
miny.max_travel       = 300
miny.fast_rate        = 30
miny.slow_rate        = 5
miny.retract          = 5
miny.limit_enable     = false

maxz.enable           = true
maxz.pin              = PA4^         # INP2  (G_F pin 5)
maxz.axis             = Z
maxz.homing_direction = home_to_max
maxz.homing_position  = 120          # Z position at the switch, mm
maxz.max_travel       = 150
maxz.fast_rate        = 10
maxz.slow_rate        = 2
maxz.retract          = 3
maxz.limit_enable     = false
```

With normally closed switches there is no `!`: the closed switch reads 0, and an open switch reads 1, which the module treats as triggered. Choose rates at which your axis can stop within the switch&rsquo;s spare travel; the input takes about 1&nbsp;ms to respond. Set `limit_enable = true` on an entry to also halt the machine when the switch is hit outside homing.

### 2. Optical limit switch (Endstops module) {#config-limit}

An optical endstop module (a slotted light barrier with its own small circuit) on INP4, as a limit at the far end of X. A flag on the carriage enters the slot. The module needs power, so the sensor supply is set to 5&nbsp;V here; most such modules also work at 3.3&nbsp;V. The same figure shows the inductive sensor of example 3.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Sensor wiring">
  <svg viewBox="0 0 1200 850" role="img" aria-labelledby="xb-eb-sens-t"><title id="xb-eb-sens-t">Electronic sensors, with the sensor supply set to 5 V: an NPN inductive sensor on INP3, brown lead to plus, blue to minus, black to S; an optical endstop module on INP4, V to plus, G to minus, S to S.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="270" width="464" height="464"/><image href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-diagram.png" x="640" y="540" width="474" height="234"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/inductive-proximity-sensor-generic.png" x="660.0" y="40.0" width="156.0" height="480.0"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/optical-endstop-module-generic.png" x="980.0" y="430.0" width="210.0" height="78.0"/><path d="M231.7 523.3 H560 V796.0 H826.0 V745.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M231.7 523.3 H560 V796.0 H826.0 V745.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M696.0 52.0 L696.0 14.0 L892.2 14.0 L892.2 567.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M696.0 52.0 L696.0 14.0 L892.2 14.0 L892.2 567.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M738.0 52.0 L738.0 28.0 L877.0 28.0 L877.0 567.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M738.0 52.0 L738.0 28.0 L877.0 28.0 L877.0 567.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M780.0 52.0 L780.0 42.0 L861.8 42.0 L861.8 567.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M780.0 52.0 L780.0 42.0 L861.8 42.0 L861.8 567.0" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><path d="M988.4 454.0 L915.8 454.0 L915.8 567.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M988.4 454.0 L915.8 454.0 L915.8 567.0" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><path d="M988.4 472.0 L931.0 472.0 L931.0 567.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M988.4 472.0 L931.0 472.0 L931.0 567.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M988.4 490.0 L946.2 490.0 L946.2 567.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M988.4 490.0 L946.2 490.0 L946.2 567.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><text x="242" y="760" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="546" y="803" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to INPUT</text><circle cx="696.0" cy="52.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="892.2" cy="567.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="738.0" cy="52.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="877.0" cy="567.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="780.0" cy="52.0" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="861.8" cy="567.0" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><text x="644" y="150" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">INP3: inductive sensor</text><text x="644" y="170" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">NPN output, 5 V supply</text><text x="644" y="190" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">black to S, blue to −, brown to +</text><circle cx="988.4" cy="454.0" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="915.8" cy="567.0" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="988.4" cy="472.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="931.0" cy="567.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="988.4" cy="490.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="946.2" cy="567.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="1085" y="392" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">INP4: optical endstop</text><text x="1085" y="412" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">V to +, G to −, S to S</text><text x="877" y="830" font-size="20" text-anchor="middle" fill="#ff9f43" stroke="#0d0f12" stroke-width="4" paint-order="stroke">sensor supply set to 5 V with JP1 on the back</text></svg>
  </div>
  <figcaption>Two electronic sensors with the sensor supply set to 5&nbsp;V on the back. The inductive sensor on INP3: brown lead to +, blue to −, black to S. The optical endstop on INP4: V to +, G to −, S to S. Lead colours and pin names vary between makers: follow the sensor&rsquo;s own label.</figcaption>
</figure>
{:/nomarkdown}

```ini
[endstops]
limx.enable       = true
limx.pin          = PJ3-          # INP4  (G_F pin 7), no pull: electronic sensor
limx.axis         = X
limx.limit_enable = true          # halt with "ALARM: Hard limit" when the flag enters the slot
```

An entry with no `homing_direction` is a limit only. Most modules drive their output high when the slot is blocked, which reads as triggered. If `M119` shows the pin as 1 with the slot clear, your module works the other way round: add `!` (`PJ3-!`). Check the module against the [sensor limits](#sensors): its output must pull S below about 0.5&nbsp;V while it sinks 5&nbsp;mA.

### 3. Probe: inductive sensor or touch plate (Probe module) {#config-probe}

**Inductive sensor.** Use one rated to run from 5&nbsp;V, with an NPN normally open output, on INP3, and set the sensor supply to 5&nbsp;V. It is wired as in the figure of [example 2](#config-limit). Its output goes low when metal is near, so the pin is inverted:

```ini
[zprobe]
enable        = true
probe_pin     = PG0-!         # INP3  (G_F pin 6), NPN output, low when it detects
slow_feedrate = 2             # mm/s while probing
fast_feedrate = 20            # mm/s between probe points
probe_height  = 5             # mm above the surface to start from
```

Most inductive sensors are made for 6 to 36&nbsp;V and do not run from 5&nbsp;V; for those, use the [Endstop and probe inputs (advanced)](/extensions/endstop-and-probe-inputs-advanced) board. Never connect a sensor&rsquo;s 12 or 24&nbsp;V supply to this board.

**Touch plate.** A metal plate on the work, with a clip on the tool. The plate lead goes to S of INP3 and the clip lead to −.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Touch plate wiring">
  <svg viewBox="0 0 1200 750" role="img" aria-labelledby="xb-eb-plate-t"><title id="xb-eb-plate-t">Touch plate: the plate lead goes to S of INP3 and the tool clip lead to the minus pin; the plus pin stays unconnected.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="200" width="464" height="464"/><image href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-diagram.png" x="640" y="460" width="474" height="234"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/passive-touch-plate.png" x="-890.0" y="60.0" width="270.0" height="352.0" transform="scale(-1 1)"/><path d="M231.7 453.3 H560 V716.0 H826.0 V665.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M231.7 453.3 H560 V716.0 H826.0 V665.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M700.0 412.0 L700.0 445.0 L877.0 445.0 L877.0 487.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M700.0 412.0 L700.0 445.0 L877.0 445.0 L877.0 487.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M812.0 412.0 L812.0 430.0 L892.2 430.0 L892.2 487.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M812.0 412.0 L812.0 430.0 L892.2 430.0 L892.2 487.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><text x="242" y="690" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="546" y="723" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to INPUT</text><circle cx="700.0" cy="412.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="877.0" cy="487.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="812.0" cy="412.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="892.2" cy="487.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="640" y="300" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">INP3: touch plate</text><text x="640" y="320" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">plate to S, tool clip to −</text></svg>
  </div>
  <figcaption>Touch plate on INP3: plate to S, tool clip to −. The + pin stays unconnected. When the tool touches the plate, S is pulled to ground and the blue light under INP3 comes on.</figcaption>
</figure>
{:/nomarkdown}

The plate closes to ground when touched, so the configuration is the same as for the inductive sensor: `probe_pin = PG0-!`. Before any probing move, check with `M119` that the probe reads 0 at rest and 1 when you touch the plate with the tool or a wire from −.

### 4. Door switch (Switch module with an input pin) {#config-door}

A door switch on INP5 that is closed while the door is shut. When the door opens, the job pauses.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Door switch and kill button wiring">
  <svg viewBox="0 0 1200 650" role="img" aria-labelledby="xb-eb-door-t"><title id="xb-eb-door-t">Door switch and kill button: the door switch on INP5, terminal 1 to minus and terminal 2 to S; a normally closed mushroom push-button on INP6, terminal 1 to minus and terminal 2 to S.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="100" width="464" height="464"/><image href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-diagram.png" x="640" y="360" width="474" height="234"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/door-switch-generic.png" x="660.0" y="120.0" width="264.0" height="156.0"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/kill-button-generic.png" x="926.0" y="30.0" width="264.0" height="300.0"/><path d="M231.7 353.3 H560 V616.0 H826.0 V565.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M231.7 353.3 H560 V616.0 H826.0 V565.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M678.0 180.0 L630.0 180.0 L630.0 330.0 L985.0 330.0 L985.0 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M678.0 180.0 L630.0 180.0 L630.0 330.0 L985.0 330.0 L985.0 387.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M678.0 240.0 L648.0 240.0 L648.0 312.0 L1000.2 312.0 L1000.2 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M678.0 240.0 L648.0 240.0 L648.0 312.0 L1000.2 312.0 L1000.2 387.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M1016.0 315.0 L1016.0 340.0 L1039.0 340.0 L1039.0 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1016.0 315.0 L1016.0 340.0 L1039.0 340.0 L1039.0 387.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M1100.0 315.0 L1100.0 340.0 L1054.2 340.0 L1054.2 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1100.0 315.0 L1100.0 340.0 L1054.2 340.0 L1054.2 387.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><text x="242" y="590" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="546" y="623" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to INPUT</text><circle cx="678.0" cy="180.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="985.0" cy="387.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="678.0" cy="240.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1000.2" cy="387.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="792" y="96" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">INP5: door switch</text><text x="792" y="114" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">closed while the door is shut</text><circle cx="1016.0" cy="315.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1039.0" cy="387.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1100.0" cy="315.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1054.2" cy="387.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="1192" y="22" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">INP6: kill button, normally closed</text></svg>
  </div>
  <figcaption>The door switch on INP5 (example 4) and a normally closed mushroom button on INP6 (example 5). Each has one contact on − and the other on S.</figcaption>
</figure>
{:/nomarkdown}

```ini
[switch]
door.enable             = true
door.input_pin          = PG1^        # INP5  (G_F pin 8), closed while the door is shut
door.input_pin_behavior = momentary
door.output_on_command  = M600        # door opened: pause the job
```

Smoothie checks the pin 50 times a second. Opening the door sends `M600`, which pauses a job played from the SD card. The job does not continue by itself when the door closes: send `M601` when you are ready.

### 5. Kill button (Kill button module) {#config-kill}

A mushroom push-button with a **normally closed** contact on INP6 (see the figure of example 4). Pressing it opens the contact, and so does a broken wire: either one halts Smoothie.

```ini
[kill button]
enable        = true
pin           = PJ2^!         # INP6  (G_F pin 9), normally closed button
toggle_enable = false         # true for a button that latches down
unkill_enable = true          # holding the button 2 s clears the halt
```

The `!` is needed because the module halts when its pin reads 0: the closed contact reads 0, the inverted reading 1. This button halts Smoothie in firmware only. To cut machine power, use an independent [emergency stop circuit](/emergencystop).

### 6. Filament-out switch (Filament detector module) {#config-filament}

A lever microswitch beside the filament path on INP5, wired C to − and **NO** to S. The filament holds the lever down, so the contact is closed while filament is present and opens when it runs out.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Filament switch wiring">
  <svg viewBox="0 0 1200 650" role="img" aria-labelledby="xb-eb-fil-t"><title id="xb-eb-fil-t">Filament-out switch: a lever microswitch held closed by the filament, on INP5, C to minus and NO to S.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="100" width="464" height="464"/><image href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-diagram.png" x="640" y="360" width="474" height="234"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/lever-microswitch-generic.png" x="924.0" y="120.0" width="168.0" height="162.0"/><path d="M870 119 H1190" stroke="#0d0f12" stroke-width="13"/><path d="M870 119 H1190" stroke="#e8e8e8" stroke-width="10.5"/><path d="M231.7 353.3 H560 V616.0 H826.0 V565.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M231.7 353.3 H560 V616.0 H826.0 V565.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M960.0 261.6 L960.0 330.0 L985.0 330.0 L985.0 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M960.0 261.6 L960.0 330.0 L985.0 330.0 L985.0 387.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M1008.0 261.6 L1008.0 315.0 L1000.2 315.0 L1000.2 387.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1008.0 261.6 L1008.0 315.0 L1000.2 315.0 L1000.2 387.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><text x="242" y="590" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="546" y="623" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to INPUT</text><circle cx="960.0" cy="261.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="985.0" cy="387.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1008.0" cy="261.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1000.2" cy="387.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="1008" y="90" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">INP5: filament switch</text><text x="1008" y="108" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">held closed by the filament</text><text x="864" y="124" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">filament</text></svg>
  </div>
  <figcaption>Filament-out switch on INP5: C to −, NO to S. The filament presses the lever, which closes the contact and lights the blue light.</figcaption>
</figure>
{:/nomarkdown}

```ini
[filament detector]
enable           = true
detector_pin     = PG1^       # INP5  (G_F pin 8), high when the filament runs out
leave_heaters_on = false      # true to keep the heaters on while paused
```

When the pin reads high, the module sends `M600` and the job pauses. Load new filament, then send `M601`. `M405` turns the detector off and `M406` back on. This example uses the same pin as the door switch of example 4: choose one of the two, or move one to another input.

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M119</code></td><td>Shows each homing switch as 1 (triggered) or 0, then every endstop pin and the probe pin with its level, for example <code>(X:L)PJ3:0</code>.</td></tr>
    <tr><td><code>$X</code> or <code>M999</code></td><td>Leaves the halted state after a limit switch or the kill button.</td></tr>
    <tr><td><code>M600</code> / <code>M601</code></td><td>Pause and continue a job played from the SD card.</td></tr>
    <tr><td><code>G28</code></td><td>Homes the axes that have a homing switch.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know

- **An input with nothing connected reads 1** (open). Enable only the inputs that have a switch or sensor.
- **An unplugged ribbon cable also reads 1**, so normally closed switches then show as triggered. Still run `M119` and press each switch after any rewiring.
- **Extra filtering.** `common.debounce_ms` under `[endstops]` adds a debounce time in the firmware.
- **The blue lights help wiring.** A light that follows the switch shows the board side is right; if `M119` does not follow, look at the cable and the configuration.

## Wiring switches and sensors {#sensors}

**Switches and contacts** go between S and −. A normally closed contact reads 0 at rest and 1 when pressed or when a wire breaks: use it for limits and homing. A normally open contact reads 1 at rest and 0 when closed: probes, plates and buttons that close.

**Electronic sensors** need care, because this board&rsquo;s inputs are made for contacts:

- The sensor&rsquo;s output must **pull to ground** (NPN, open-collector or push-pull). A PNP output, which switches to the supply, does not work here.
- Its supply must be **3.3 or 5&nbsp;V**, set with JP1 for all seven + pins. Never connect a higher supply to + or S.
- Its output must pull S below about **0.5&nbsp;V** while sinking about **5&nbsp;mA**, down to &minus;10&nbsp;&deg;C. The signal passes a diode before it reaches the controller, so the sensor&rsquo;s own low voltage adds to it. With a typical diode the limit is 0.61&nbsp;V at &minus;10&nbsp;&deg;C. Look for the output low (residual) voltage at 5&nbsp;mA in the sensor&rsquo;s datasheet.
- Use **`-`** in the pin name. With the controller&rsquo;s pull-up on, the limit drops to about 0.06&nbsp;V worst case, or 0.17&nbsp;V typical, which most sensors cannot guarantee (all simulated).
- The + pins together can supply about 0.2&nbsp;A at room temperature, and about 0.14&nbsp;A at 60&nbsp;&deg;C, through the fuse.

For 12 or 24&nbsp;V sensors, PNP outputs or a probe that drives its signal high, use the [Endstop and probe inputs (advanced)](/extensions/endstop-and-probe-inputs-advanced) board within its stated range.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="One input channel">
  <svg viewBox="0 0 1000 320" role="img" aria-labelledby="xb-eb-how">
    <title id="xb-eb-how">Each channel: the switch pulls a node low through a diode, a blue light fed from 5 volts shows it, and a resistor and capacitor filter the signal on its way to the controller through a link.</title>
    <rect x="20" y="60" width="160" height="100" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="100.0" y="86" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Switch</text><text x="100.0" y="108" text-anchor="middle" font-size="14" fill="#b3b3b3">S to ground</text><rect x="270" y="60" width="160" height="100" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="350.0" y="86" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Diode</text><text x="350.0" y="108" text-anchor="middle" font-size="14" fill="#b3b3b3">blocks higher</text><text x="350.0" y="128" text-anchor="middle" font-size="14" fill="#b3b3b3">outside voltage</text><rect x="520" y="60" width="180" height="100" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="610.0" y="86" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Channel node</text><text x="610.0" y="108" text-anchor="middle" font-size="14" fill="#b3b3b3">1 kΩ pull-up to</text><text x="610.0" y="128" text-anchor="middle" font-size="14" fill="#b3b3b3">3.3 V</text><rect x="800" y="60" width="180" height="100" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="890.0" y="86" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Filter</text><text x="890.0" y="108" text-anchor="middle" font-size="14" fill="#b3b3b3">5.6 kΩ and</text><text x="890.0" y="128" text-anchor="middle" font-size="14" fill="#b3b3b3">100 nF</text><rect x="520" y="220" width="180" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="610.0" y="246" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Blue light</text><text x="610.0" y="268" text-anchor="middle" font-size="14" fill="#b3b3b3">from 5 V, 1 kΩ, link</text><rect x="800" y="220" width="180" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="890.0" y="246" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Controller pin</text><text x="890.0" y="268" text-anchor="middle" font-size="14" fill="#b3b3b3">through a link</text><path d="M180 110H270" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M430 110H520" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M700 110H800" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M610 220V160" fill="none" stroke="#ff9f43" stroke-width="3"/><path d="M890 160V220" fill="none" stroke="#5fb3ff" stroke-width="3"/>
  </svg>
  </div>
  <figcaption>One of the seven identical channels.</figcaption>
</figure>
{:/nomarkdown}

Each channel has a node pulled up by 1&nbsp;kΩ to 3.3&nbsp;V. A switch to ground pulls that node low through a diode.

The blue light runs from 5&nbsp;V through its own 1&nbsp;kΩ resistor into the same node. While the node is at 3.3&nbsp;V, the 1.7&nbsp;V left across the light is too little to light it; when the node is pulled low, about 1.9&nbsp;mA flows and it lights. The light never pushes the node above 3.3&nbsp;V.

The diode lets the sensor pull the node down but stops a higher voltage on S, up to 5&nbsp;V, from reaching the node. A second diode from S to ground diverts static discharge before it reaches the channel.

A 5.6&nbsp;kΩ resistor and a 100&nbsp;nF capacitor then smooth the signal before it goes, through a solder link, to the controller pin.

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-blue"></span>INP0 to INP6</th><th><span class="xb-led xb-led-green"></span>3V3</th><th><span class="xb-led xb-led-red"></span>5V</th><th><span class="xb-led xb-led-yellow"></span>VS</th></tr></thead><tbody><tr><th>Where</th><td>One below each sensor connector</td><td>Left end, printed POWER 3V3</td><td>Left end, beside 3V3</td><td>Right end, printed POWER VS</td></tr><tr><th>Lit means</th><td>The input is closed: its switch to ground is closed, or its sensor pulls low</td><td>3.3&nbsp;V arrives from the controller</td><td>5&nbsp;V arrives from the controller</td><td>The + pins have power</td></tr><tr><th>Dark means</th><td>The input is open, there is no 5&nbsp;V, or its link is cut</td><td>No 3.3&nbsp;V: the inputs do not work. Check the cable</td><td>No 5&nbsp;V: the blue lights stay dark, but the inputs still work</td><td>The fuse has tripped, JP1 is open, or its link is cut</td></tr><tr><th>Turn off by cutting</th><td>JP12 to JP18</td><td>JP9</td><td>JP10</td><td>JP11</td></tr></tbody></table></div>
{:/nomarkdown}

## Options {#options}

All solder links are on the back of the board, printed beside their pads. A [render of the back](/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-back.png) shows where they are.

### Supply selector JP1 {#jp1}

JP1 picks only the voltage on the **+** pins. The signals to the controller are 3.3&nbsp;V in both settings. Seen from the back, its three pads read **5V**, middle, **3V3**; it is delivered with the middle pad joined to **3V3** by a thin copper bridge.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Supply selector JP1">
  <svg viewBox="0 0 1000 220" role="img" aria-labelledby="xb-eb-jp1">
    <title id="xb-eb-jp1">Supply selector JP1 seen from the back: three pads, 5V on the left, the middle pad, and 3V3 on the right. As delivered, a copper bridge joins the middle pad to 3V3. To change to 5 volts, cut that bridge and join the middle pad to 5V with solder.</title>
    <text x="250" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">As delivered: 3.3 V</text>
    <rect x="130" y="70" width="60" height="80" rx="6" fill="#c9a14a"/><rect x="220" y="70" width="60" height="80" rx="6" fill="#c9a14a"/><rect x="310" y="70" width="60" height="80" rx="6" fill="#c9a14a"/><rect x="280" y="102" width="30" height="16" fill="#c9a14a"/>
    <text x="160" y="180" text-anchor="middle" font-size="16" fill="#ff9f43">5V</text><text x="340" y="180" text-anchor="middle" font-size="16" fill="#ff5d5d">3V3</text><text x="250" y="180" text-anchor="middle" font-size="14" fill="#b3b3b3">to + pins</text>
    <text x="750" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Changed: 5 V</text>
    <rect x="630" y="70" width="60" height="80" rx="6" fill="#c9a14a"/><rect x="720" y="70" width="60" height="80" rx="6" fill="#c9a14a"/><rect x="810" y="70" width="60" height="80" rx="6" fill="#c9a14a"/><path d="M795 96V124" stroke="#ff5d5d" stroke-width="3"/><ellipse cx="705" cy="110" rx="26" ry="22" fill="#d9d9d9"/>
    <text x="660" y="180" text-anchor="middle" font-size="16" fill="#ff9f43">5V</text><text x="840" y="180" text-anchor="middle" font-size="16" fill="#ff5d5d">3V3</text><text x="750" y="180" text-anchor="middle" font-size="14" fill="#b3b3b3">to + pins</text>
    <text x="795" y="210" text-anchor="middle" font-size="13" fill="#ff5d5d">bridge cut</text><text x="705" y="210" text-anchor="middle" font-size="13" fill="#d9d9d9">solder blob</text>
  </svg>
  </div>
  <figcaption>JP1 seen from the back of the board, enlarged. Change it only with all power off.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>JP1</th><th>+ pins</th><th>Yellow light</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>Middle joined to <b>3V3</b> (as delivered)</td><td>3.3&nbsp;V</td><td>On</td><td>Switches and 3.3&nbsp;V sensors</td></tr>
    <tr><td>Bridge to 3V3 cut, middle soldered to <b>5V</b></td><td>5&nbsp;V</td><td>On</td><td>5&nbsp;V sensors</td></tr>
    <tr><td>Bridge cut, nothing soldered</td><td>Not powered</td><td>Off</td><td>Switches still work; sensors get no power</td></tr>
    <tr><td>All three joined</td><td>Never: this joins the controller&rsquo;s 3.3&nbsp;V and 5&nbsp;V supplies</td><td>—</td><td>Never</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Cut the bridge with a sharp knife, then check with a meter that the middle pad no longer connects to 3V3 before you add solder to the 5V side. To go back, remove that solder and join the middle pad to 3V3 again.

### Signal links JP2 to JP8

Each link joins one channel to its controller pin and is printed with that pin&rsquo;s INPUT number: JP2 (**Y3**) for INP0 up to JP8 (**Y9**) for INP6. All are closed as delivered. Cutting a link frees that controller pin for a board plugged into CHAIN. The input then no longer reaches the controller; its blue light still works. Solder the pads together to restore it.

### Light links JP9 to JP18

Each light has a link, printed **LED** on the back and closed as delivered; the back also reads LED CUT = OFF. Cut one to turn its light off for good, for example to save current or in a dark enclosure. JP9 is the green 3V3 light, JP10 the red 5V light, JP11 the yellow VS light, and JP12 to JP18 the blue lights of INP0 to INP6. The inputs work the same with their lights off.

### Test pads

The back has labelled round pads: **Y3** to **Y9** (the seven controller signals), **3V3**, **5V**, **V+** (after JP1), **VS** (after the fuse, on the + pins) and two **GND** pads. There is also a box for writing a serial number.

## Chaining a second board {#chaining}

CHAIN is wired contact for contact to INPUT: power, ground and all seven signal pins pass through, whatever the links are set to. To give a second board a pin, first cut that pin&rsquo;s link here, so that only one board drives it. A pin used by an input on this board is not free for the next one.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-eb" board="Endstop inputs board" in_label="INPUT" chain_label="CHAIN" lane1="pins 1, 2 and 10: power and ground" lane2="a pin with an input on this board" lane3="a pin whose link you cut" s1="closed" s2="closed" s3="closed" links="none" caption="All contacts pass straight through to CHAIN. The links JP2 to JP8, on the back and not drawn here, disconnect this board&rsquo;s own channel from a pin." %}
<div class="xb-tablewrap"><table>
  <thead><tr><th>What</th><th>Arrives on INPUT</th><th>Leaves on CHAIN</th><th>How</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V</td><td>Pin 1</td><td>Pin 1</td><td>Straight through, not fused</td></tr>
    <tr><td>5&nbsp;V</td><td>Pin 2</td><td>Pin 2</td><td>Straight through, not fused</td></tr>
    <tr><td>Controller pins <code>PB1</code>, <code>PJ4</code>, <code>PA4</code>, <code>PG0</code>, <code>PJ3</code>, <code>PG1</code>, <code>PJ2</code></td><td>Pins 3 to 9</td><td>Pins 3 to 9</td><td>Straight through; this board joins each through its link JP2 to JP8</td></tr>
    <tr><td>Ground</td><td>Pin 10</td><td>Pin 10</td><td>Straight through</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

**Example.** You use INP0 to INP4 for switches and want to give `PG1` and `PJ2` to another board on CHAIN. Cut JP7 (**Y8**) and JP8 (**Y9**) on the back of this board. INP5 and INP6 then no longer reach the controller, and the other board has those two pins to itself. The power for the other board comes straight from the controller, without this board&rsquo;s fuse.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>No light at all</td><td>No power from the controller, or the cable is the wrong way round or on the wrong header.</td><td>Check the cable is on G_F and INPUT, pin 1 to pin 1.</td></tr>
    <tr><td>The yellow VS light is dark, green and red are on</td><td>The fuse has tripped, or JP1 is open.</td><td>Turn power off, unplug the sensors, check each cable against + − S, wait for the fuse to cool, then plug them back one at a time.</td></tr>
    <tr><td>A blue light stays dark when its switch is closed, but <code>M119</code> follows the switch</td><td>Its link JP12 to JP18 is cut, or there is no 5&nbsp;V.</td><td>Check the red 5V light; check the light&rsquo;s link on the back.</td></tr>
    <tr><td>A blue light stays dark and <code>M119</code> never changes</td><td>The switch is not between S and −, or a wire is broken.</td><td>Join S and − of that input with a wire: the light must come on.</td></tr>
    <tr><td>The blue light is on but <code>M119</code> shows 1</td><td>The link JP2 to JP8 is cut, another pin is configured, the sensor&rsquo;s low level is too high, or <code>!</code> is set.</td><td>Check the link, the pin name and the <a href="#sensors">sensor limits</a>; try <code>-</code> instead of <code>^</code>.</td></tr>
    <tr><td><code>M119</code> does not list the pin</td><td>The input is not configured.</td><td>Check <code>enable = true</code> and the pin name, then restart.</td></tr>
    <tr><td>The machine halts with <code>ALARM: Hard limit</code> as soon as an axis moves</td><td>An enabled limit input reads triggered.</td><td>Send <code>M119</code>; disable unused entries and check the switch wiring.</td></tr>
    <tr><td>Smoothie halts as soon as it starts, with a kill button configured</td><td>The kill button input reads open.</td><td>Check the button is wired through its normally closed contact and the pin ends in <code>^!</code>.</td></tr>
    <tr><td>An input triggers by itself during motion</td><td>Electrical noise on the switch cable.</td><td>Route it away from motor cables and set <code>common.debounce_ms</code>.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include the text printed on your board, the JP1 setting, what is connected to each input, which lights are on, and what `M119` replies.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and manufacturer part number</td></tr>
    <tr><td><a href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
    <tr><td><a href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-isometric.png">Perspective view (PNG)</a></td><td>A render of the assembled board</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Positions are hole centres in millimetres from the corner marked 0, 0, seen from the component side. The four holes take M3 screws; the small locating holes of the two ten-pin connectors are not shown.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 428" role="img" aria-labelledby="xb-eb-mount-t">
  <title id="xb-eb-mount-t">Mounting drawing of the Endstop inputs (basic) board, component side: outline 77 by 37 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="180.0" y="78.0" width="600.0" height="288.3" rx="27.3" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M180.0 56H780.0"/><path d="M180.0 50V62"/><path d="M780.0 50V62"/><path d="M806.0 78.0V366.3"/><path d="M800.0 78.0h12"/><path d="M800.0 366.3h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">77</text>
  <text x="818.0" y="227.2" font-size="15" font-weight="700" fill="#e6ebf2">37</text>
  <circle cx="180.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="168.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M122.0 104.0h30" fill="none"/><path d="M156.0 104.0l-8 -4v8z"/><path d="M122.0 104.0v30" fill="none"/><path d="M122.0 138.0l-4 -8h8z"/></g>
  <text x="160.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="118.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="207.3" cy="105.3" r="12.5" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M190.8 105.3h32.9M207.3 88.8v32.9" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="194.8" y="137.7" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  3.50, 3.50</text>
  <circle cx="752.7" cy="105.3" r="12.5" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M736.3 105.3h32.9M752.7 88.8v32.9" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="765.2" y="137.7" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  73.50, 3.50</text>
  <circle cx="207.3" cy="339.0" r="12.5" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M190.8 339.0h32.9M207.3 322.6v32.9" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="194.8" y="316.6" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  3.50, 33.50</text>
  <circle cx="752.7" cy="339.0" r="12.5" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M736.3 339.0h32.9M752.7 322.6v32.9" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="765.2" y="316.6" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  73.50, 33.50</text>
  <text x="480.0" y="396.3" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 77 × 37&nbsp;mm, corners rounded to a 3.5&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>3.50</td><td>3.50</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>73.50</td><td>3.50</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>3.50</td><td>33.50</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>73.50</td><td>33.50</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

One channel; the seven channels are identical.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Sensor supply</td><td>+ pins, JP1 at 3.3&nbsp;V</td><td>—</td><td>3.3&nbsp;V</td><td>—</td><td>From the controller, less the fuse drop</td></tr>
    <tr><td>Sensor supply</td><td>+ pins, JP1 at 5&nbsp;V</td><td>—</td><td>5&nbsp;V</td><td>—</td><td>From the controller, less the fuse drop</td></tr>
    <tr><td>Sensor supply current, all + pins together</td><td>Fuse</td><td>—</td><td>0.2&nbsp;A hold</td><td>0.42&nbsp;A trip</td><td>Fuse datasheet at 23&nbsp;&deg;C; holds about 0.14&nbsp;A at 60&nbsp;&deg;C</td></tr>
    <tr><td>Fuse resistance</td><td>+ supply</td><td>0.65&nbsp;&Omega;</td><td>—</td><td>2.6&nbsp;&Omega;</td><td>Fuse datasheet, the upper value after a trip or reflow</td></tr>
    <tr><td>Closed input voltage</td><td>Controller pin, no pull</td><td>0.18&nbsp;V</td><td>0.28&nbsp;V</td><td>0.50&nbsp;V</td><td>Simulated: typical diode at 60 and 25&nbsp;&deg;C; worst-case diode at &minus;10&nbsp;&deg;C</td></tr>
    <tr><td>Closed input voltage</td><td>Controller pin, 30&nbsp;k&Omega; pull-up</td><td>0.67&nbsp;V</td><td>0.76&nbsp;V</td><td>0.94&nbsp;V</td><td>Simulated, same cases</td></tr>
    <tr><td>Open input voltage</td><td>Controller pin</td><td>—</td><td>3.3&nbsp;V</td><td>—</td><td>Simulated, both supply settings, also with S driven to 5&nbsp;V</td></tr>
    <tr><td>Contact current</td><td>S pin, closed</td><td>4.89&nbsp;mA</td><td>4.91&nbsp;mA</td><td>4.94&nbsp;mA</td><td>Simulated, &minus;10 to 60&nbsp;&deg;C: about 3.0&nbsp;mA from the 3.3&nbsp;V pull-up and 1.9&nbsp;mA through the blue light</td></tr>
    <tr><td>Blue light current</td><td>Closed input, from 5&nbsp;V</td><td>1.82&nbsp;mA</td><td>1.90&nbsp;mA</td><td>1.98&nbsp;mA</td><td>Simulated, 60 to &minus;10&nbsp;&deg;C, generic blue light model</td></tr>
    <tr><td>Blue light current</td><td>Open input</td><td>—</td><td>0</td><td>—</td><td>Simulated: about 1&nbsp;nA</td></tr>
    <tr><td>Total input current, all seven closed</td><td>Controller 3.3&nbsp;V and 5&nbsp;V</td><td>—</td><td>34&nbsp;mA</td><td>—</td><td>Calculated from the simulated channel: about 21&nbsp;mA from 3.3&nbsp;V and 13&nbsp;mA from 5&nbsp;V; no sensor power</td></tr>
    <tr><td>Power light current</td><td>Each of 3V3, 5V, VS</td><td>1&nbsp;mA</td><td>—</td><td>3&nbsp;mA</td><td>Calculated, 1&nbsp;k&Omega; each; the VS light comes out of the 0.2&nbsp;A sensor supply</td></tr>
    <tr><td>Sensor low voltage still read low</td><td>S pin, no pull</td><td>—</td><td>0.72&nbsp;V</td><td>0.50&nbsp;V</td><td>Simulated: typical diode at 25&nbsp;&deg;C (0.61&nbsp;V at &minus;10&nbsp;&deg;C); limit with worst-case diode at &minus;10&nbsp;&deg;C; 0.99&nbsp;V controller threshold</td></tr>
    <tr><td>Sensor low voltage still read low</td><td>S pin, 30&nbsp;k&Omega; pull-up</td><td>—</td><td>0.28&nbsp;V</td><td>0.06&nbsp;V</td><td>Simulated: typical diode at 25&nbsp;&deg;C; limit with worst-case diode at &minus;10&nbsp;&deg;C</td></tr>
    <tr><td>Switch and cable resistance</td><td>S to − loop, no pull</td><td>—</td><td>—</td><td>203&nbsp;&Omega;</td><td>Simulated, 25&nbsp;&deg;C, typical diode; keep well below</td></tr>
    <tr><td>Switch and cable resistance</td><td>S to − loop, 30&nbsp;k&Omega; pull-up</td><td>—</td><td>63&nbsp;&Omega;</td><td>13&nbsp;&Omega;</td><td>Simulated: typical diode at 25&nbsp;&deg;C; limit with worst-case diode at &minus;10&nbsp;&deg;C</td></tr>
    <tr><td>Delay, closing</td><td>To 0.99&nbsp;V</td><td>—</td><td>0.8&nbsp;ms</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Delay, opening</td><td>To 2.31&nbsp;V</td><td>—</td><td>0.7&nbsp;ms</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Operating temperature</td><td>Board</td><td><b>Open</b></td><td>—</td><td><b>Open</b></td><td>Not established</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These limits apply to the individual parts. Use the operating values in the table above when wiring the board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>Filter capacitors</td><td>Voltage</td><td>50&nbsp;V (part value)</td></tr>
    <tr><td>S pins</td><td>Voltage to ground</td><td>5&nbsp;V (stand-off rating of the protection diode)</td></tr>
    <tr><td>Input diodes</td><td>Reverse voltage</td><td>30&nbsp;V (part rating)</td></tr>
    <tr><td>Resettable fuse</td><td>Voltage across it, fault current</td><td>24&nbsp;V, 100&nbsp;A (part rating)</td></tr>
    <tr><td>3.3&nbsp;V and 5&nbsp;V to CHAIN</td><td>Current</td><td><b>Open</b>: not fused, 0.4&nbsp;mm tracks</td></tr>
    <tr><td>Sensor pins</td><td>Electrostatic discharge and surge</td><td><b>Open</b>: protection diodes fitted, board not tested</td></tr>
    <tr><td>Resistors and lights</td><td>Power and current</td><td><b>Open</b></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

One input channel was simulated in ngspice with diode models matched to the datasheet limits (typical and worst-case), a generic blue light model fed from 5&nbsp;V, the protection diode as 45&nbsp;pF, a 100&nbsp;MΩ controller input unless stated, and low and high thresholds of 0.99&nbsp;V and 2.31&nbsp;V. These are not measurements.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Controller pin voltage over time">
  <svg viewBox="0 0 1000 360" role="img" aria-labelledby="xb-eb-plot">
    <title id="xb-eb-plot">Simulated controller pin voltage: it falls below the low threshold 0.8 milliseconds after the switch closes and rises above the high threshold 0.7 milliseconds after it opens.</title>
    <path d="M100 300H900" fill="none" stroke="#404040" stroke-width="1.5"/><text x="88" y="305" text-anchor="end" font-size="14" fill="#b3b3b3">0 V</text><path d="M100 225H900" fill="none" stroke="#404040" stroke-width="1.5"/><text x="88" y="230" text-anchor="end" font-size="14" fill="#b3b3b3">1 V</text><path d="M100 150H900" fill="none" stroke="#404040" stroke-width="1.5"/><text x="88" y="155" text-anchor="end" font-size="14" fill="#b3b3b3">2 V</text><path d="M100 75H900" fill="none" stroke="#404040" stroke-width="1.5"/><text x="88" y="80" text-anchor="end" font-size="14" fill="#b3b3b3">3 V</text><path d="M100 225.75H900" fill="none" stroke="#ffcc33" stroke-width="1.5" stroke-dasharray="6 5"/><text x="896" y="219.75" text-anchor="end" font-size="14" fill="#ffcc33">reads low below 0.99 V</text><path d="M100 126.75H900" fill="none" stroke="#ffcc33" stroke-width="1.5" stroke-dasharray="6 5"/><text x="896" y="120.75" text-anchor="end" font-size="14" fill="#ffcc33">reads high above 2.31 V</text><text x="100" y="322" text-anchor="middle" font-size="14" fill="#b3b3b3">0</text><text x="200" y="322" text-anchor="middle" font-size="14" fill="#b3b3b3">2</text><text x="300" y="322" text-anchor="middle" font-size="14" fill="#b3b3b3">4</text><text x="400" y="322" text-anchor="middle" font-size="14" fill="#b3b3b3">6</text><text x="500" y="322" text-anchor="middle" font-size="14" fill="#b3b3b3">8</text><text x="600" y="322" text-anchor="middle" font-size="14" fill="#b3b3b3">10</text><text x="700" y="322" text-anchor="middle" font-size="14" fill="#b3b3b3">12</text><text x="800" y="322" text-anchor="middle" font-size="14" fill="#b3b3b3">14</text><text x="900" y="322" text-anchor="middle" font-size="14" fill="#b3b3b3">16</text><text x="500" y="345" text-anchor="middle" font-size="14" fill="#b3b3b3">time in milliseconds</text><path d="M100.0 52.5 L102.0 52.5 L104.0 52.5 L106.0 52.5 L108.0 52.5 L110.1 52.5 L112.1 52.5 L114.1 52.5 L116.1 52.5 L118.1 52.5 L120.1 52.5 L122.1 52.5 L124.1 52.5 L126.1 52.5 L128.2 52.5 L130.2 52.5 L132.2 52.5 L134.2 52.5 L136.2 52.5 L138.2 52.5 L140.2 52.5 L142.2 52.5 L144.2 52.5 L146.2 52.5 L148.2 52.5 L150.3 54.8 L150.6 57.1 L150.9 59.5 L151.2 61.8 L151.5 64.1 L151.8 66.4 L152.1 68.7 L152.4 70.9 L152.7 73.1 L153.0 75.3 L153.3 77.5 L153.6 79.6 L153.9 81.7 L154.2 83.8 L154.5 85.9 L154.8 88.0 L155.1 90.0 L155.4 92.0 L155.8 94.6 L156.2 97.3 L156.6 99.8 L157.0 102.4 L157.4 104.9 L157.8 107.3 L158.2 109.7 L158.6 112.1 L159.0 114.5 L159.4 116.8 L159.8 119.1 L160.2 121.4 L160.6 123.6 L161.0 125.8 L161.4 128.0 L161.8 130.1 L162.2 132.2 L162.6 134.3 L163.0 136.3 L163.4 138.4 L163.9 140.8 L164.4 143.3 L164.9 145.7 L165.4 148.0 L165.9 150.3 L166.4 152.6 L166.9 154.8 L167.4 157.0 L167.9 159.2 L168.4 161.3 L168.9 163.4 L169.4 165.4 L169.9 167.4 L170.5 169.8 L171.1 172.1 L171.7 174.3 L172.3 176.5 L172.9 178.7 L173.5 180.8 L174.1 182.9 L174.7 184.9 L175.4 187.2 L176.1 189.5 L176.8 191.7 L177.5 193.8 L178.2 195.9 L178.9 198.0 L179.7 200.2 L180.5 202.4 L181.3 204.6 L182.1 206.7 L182.9 208.7 L183.8 210.9 L184.7 213.1 L185.6 215.1 L186.5 217.1 L187.5 219.3 L188.5 221.4 L189.5 223.4 L190.6 225.5 L191.7 227.6 L192.9 229.7 L194.1 231.8 L195.4 233.9 L196.7 235.9 L198.1 238.0 L199.6 240.1 L201.1 242.1 L202.7 244.2 L204.4 246.2 L206.2 248.2 L208.2 250.3 L210.2 252.3 L212.2 254.1 L214.2 255.8 L216.2 257.4 L218.2 258.8 L220.3 260.3 L222.3 261.5 L224.4 262.8 L226.4 263.9 L228.4 264.9 L230.4 265.9 L232.4 266.7 L234.5 267.6 L236.5 268.4 L238.5 269.1 L240.5 269.7 L242.5 270.4 L244.5 270.9 L246.6 271.5 L248.6 272.0 L250.6 272.5 L252.6 272.9 L254.6 273.3 L256.6 273.7 L258.6 274.0 L260.6 274.3 L262.6 274.6 L264.6 274.9 L266.6 275.2 L268.6 275.4 L270.6 275.7 L272.6 275.9 L274.6 276.1 L276.6 276.2 L278.6 276.4 L280.6 276.6 L282.6 276.7 L284.6 276.9 L286.6 277.0 L288.6 277.1 L290.6 277.2 L292.6 277.3 L294.6 277.4 L296.6 277.5 L298.6 277.6 L300.6 277.7 L302.6 277.7 L304.6 277.8 L306.6 277.9 L308.6 277.9 L310.6 278.0 L312.6 278.0 L314.6 278.1 L316.6 278.1 L318.6 278.2 L320.6 278.2 L322.6 278.2 L324.6 278.3 L326.6 278.3 L328.6 278.3 L330.6 278.4 L332.6 278.4 L334.6 278.4 L336.6 278.4 L338.6 278.4 L340.6 278.5 L342.6 278.5 L344.6 278.5 L346.6 278.5 L348.6 278.5 L350.6 278.5 L352.6 278.6 L354.6 278.6 L356.6 278.6 L358.6 278.6 L360.6 278.6 L362.6 278.6 L364.6 278.6 L366.6 278.6 L368.6 278.6 L370.6 278.6 L372.6 278.6 L374.6 278.6 L376.6 278.6 L378.6 278.7 L380.6 278.7 L382.6 278.7 L384.6 278.7 L386.6 278.7 L388.6 278.7 L390.6 278.7 L392.6 278.7 L394.6 278.7 L396.6 278.7 L398.6 278.7 L400.6 278.7 L402.7 278.7 L404.7 278.7 L406.7 278.7 L408.7 278.7 L410.7 278.7 L412.7 278.7 L414.8 278.7 L416.8 278.7 L418.8 278.7 L420.8 278.7 L422.8 278.7 L424.8 278.7 L426.9 278.7 L428.9 278.7 L430.9 278.7 L432.9 278.7 L434.9 278.7 L437.0 278.7 L439.0 278.7 L441.0 278.7 L443.0 278.7 L445.0 278.7 L447.0 278.7 L449.1 278.7 L451.1 278.7 L453.1 278.7 L455.1 278.7 L457.1 278.7 L459.1 278.7 L461.1 278.7 L463.1 278.7 L465.1 278.7 L467.1 278.7 L469.1 278.7 L471.1 278.7 L473.1 278.7 L475.1 278.7 L477.2 278.7 L479.2 278.7 L481.2 278.7 L483.2 278.7 L485.2 278.7 L487.2 278.7 L489.3 278.7 L491.3 278.7 L493.3 278.7 L495.3 278.7 L497.3 278.7 L499.3 278.7 L500.4 276.1 L500.7 274.0 L501.0 272.0 L501.4 269.4 L501.8 266.8 L502.2 264.2 L502.6 261.6 L503.0 259.1 L503.4 256.6 L503.8 254.2 L504.2 251.7 L504.6 249.3 L505.0 247.0 L505.4 244.6 L505.8 242.3 L506.2 240.0 L506.6 237.8 L507.0 235.5 L507.4 233.3 L507.8 231.2 L508.2 229.0 L508.6 226.9 L509.0 224.8 L509.4 222.7 L509.8 220.6 L510.2 218.6 L510.6 216.6 L511.1 214.2 L511.6 211.7 L512.1 209.3 L512.6 207.0 L513.1 204.6 L513.6 202.4 L514.1 200.1 L514.6 197.9 L515.1 195.7 L515.6 193.5 L516.1 191.4 L516.6 189.3 L517.1 187.3 L517.6 185.3 L518.2 182.9 L518.8 180.5 L519.4 178.2 L520.0 175.9 L520.6 173.7 L521.2 171.5 L521.8 169.4 L522.4 167.3 L523.0 165.2 L523.6 163.2 L524.3 160.9 L525.0 158.6 L525.7 156.4 L526.4 154.2 L527.1 152.0 L527.8 150.0 L528.5 147.9 L529.2 145.9 L530.0 143.7 L530.8 141.5 L531.6 139.4 L532.4 137.3 L533.2 135.3 L534.1 133.0 L535.0 130.9 L535.9 128.8 L536.8 126.7 L537.8 124.5 L538.8 122.3 L539.8 120.3 L540.8 118.2 L541.9 116.1 L543.0 114.0 L544.1 112.0 L545.3 109.9 L546.5 107.8 L547.8 105.7 L549.1 103.6 L550.5 101.5 L551.9 99.5 L553.4 97.4 L555.0 95.3 L556.6 93.2 L558.3 91.2 L560.1 89.1 L562.0 87.1 L564.0 85.1 L566.0 83.1 L568.0 81.3 L570.0 79.6 L572.0 78.0 L574.0 76.5 L576.0 75.1 L578.0 73.8 L580.0 72.6 L582.0 71.4 L584.0 70.3 L586.0 69.2 L588.0 68.2 L590.0 67.3 L592.0 66.4 L594.0 65.6 L596.0 64.9 L598.0 64.1 L600.0 63.4 L602.0 62.8 L604.0 62.2 L606.0 61.6 L608.0 61.1 L610.0 60.6 L612.0 60.1 L614.0 59.7 L616.0 59.2 L618.0 58.9 L620.0 58.5 L622.0 58.1 L624.0 57.8 L626.0 57.5 L628.1 57.2 L630.1 56.9 L632.1 56.6 L634.1 56.4 L636.1 56.2 L638.1 56.0 L640.1 55.8 L642.1 55.6 L644.1 55.4 L646.1 55.2 L648.1 55.1 L650.1 54.9 L652.1 54.8 L654.1 54.6 L656.1 54.5 L658.1 54.4 L660.1 54.3 L662.1 54.2 L664.1 54.1 L666.1 54.0 L668.1 53.9 L670.1 53.8 L672.1 53.7 L674.1 53.7 L676.1 53.6 L678.1 53.5 L680.1 53.5 L682.1 53.4 L684.1 53.4 L686.1 53.3 L688.2 53.3 L690.2 53.2 L692.2 53.2 L694.2 53.1 L696.2 53.1 L698.2 53.1 L700.2 53.0 L702.2 53.0 L704.2 53.0 L706.2 53.0 L708.2 52.9 L710.2 52.9 L712.2 52.9 L714.2 52.9 L716.3 52.8 L718.3 52.8 L720.3 52.8 L722.3 52.8 L724.3 52.8 L726.3 52.8 L728.3 52.7 L730.3 52.7 L732.3 52.7 L734.3 52.7 L736.3 52.7 L738.3 52.7 L740.3 52.7 L742.3 52.7 L744.4 52.7 L746.4 52.6 L748.4 52.6 L750.4 52.6 L752.4 52.6 L754.4 52.6 L756.4 52.6 L758.4 52.6 L760.4 52.6 L762.4 52.6 L764.4 52.6 L766.4 52.6 L768.4 52.6 L770.4 52.6 L772.5 52.6 L774.5 52.6 L776.5 52.6 L778.5 52.6 L780.5 52.6 L782.5 52.6 L784.5 52.6 L786.5 52.6 L788.5 52.6 L790.5 52.6 L792.5 52.6 L794.5 52.5 L796.5 52.5 L798.5 52.5 L800.6 52.5 L802.6 52.5 L804.6 52.5 L806.6 52.5 L808.6 52.5 L810.6 52.5 L812.6 52.5 L814.6 52.5 L816.6 52.5 L818.6 52.5 L820.6 52.5 L822.6 52.5 L824.6 52.5 L826.6 52.5 L828.7 52.5 L830.7 52.5 L832.7 52.5 L834.7 52.5 L836.7 52.5 L838.7 52.5 L840.7 52.5 L842.7 52.5 L844.7 52.5 L846.7 52.5 L848.7 52.5 L850.7 52.5 L852.7 52.5 L854.7 52.5 L856.7 52.5 L858.7 52.5 L860.7 52.5 L862.7 52.5 L864.7 52.5 L866.7 52.5 L868.7 52.5 L870.7 52.5 L872.7 52.5 L874.7 52.5 L876.7 52.5 L878.7 52.5 L880.7 52.5 L882.8 52.5 L884.8 52.5 L886.8 52.5 L888.8 52.5 L890.8 52.5 L892.8 52.5 L894.8 52.5 L896.9 52.5 L898.9 52.5 L900.0 52.5" fill="none" stroke="#5fb3ff" stroke-width="3.5"/><text x="150" y="30" text-anchor="start" font-size="14" fill="#b3b3b3">switch closes</text><path d="M150 40V300" fill="none" stroke="#b3b3b3" stroke-width="1"/><text x="500" y="30" text-anchor="start" font-size="14" fill="#b3b3b3">switch opens</text><path d="M500 40V300" fill="none" stroke="#b3b3b3" stroke-width="1"/>
  </svg>
  </div>
  <figcaption>Simulated voltage at the controller pin (blue), 3.3&nbsp;V supply setting, no controller pull resistor, 25&nbsp;&deg;C.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Controller pin setting</th><th>Closed level, typical diode, &minus;10 to 60&nbsp;&deg;C</th><th>Open level</th><th>Reads correctly</th></tr></thead>
  <tbody>
    <tr><td>No pull resistor (<code>-</code>)</td><td>0.18 to 0.39&nbsp;V</td><td>3.3&nbsp;V</td><td>Yes</td></tr>
    <tr><td>Pull-up (default or <code>^</code>), 50&nbsp;k&Omega;</td><td>0.49 to 0.68&nbsp;V</td><td>3.3&nbsp;V</td><td>Yes</td></tr>
    <tr><td>Pull-up (default or <code>^</code>), 40&nbsp;k&Omega;</td><td>0.56 to 0.75&nbsp;V</td><td>3.3&nbsp;V</td><td>Yes</td></tr>
    <tr><td>Pull-up (default or <code>^</code>), 30&nbsp;k&Omega;</td><td>0.67 to 0.85&nbsp;V (worst-case diode: up to 0.94)</td><td>3.3&nbsp;V</td><td>Yes, small margin when closed</td></tr>
    <tr><td>Pull-down (<code>v</code>), 30 to 50&nbsp;k&Omega;</td><td>0.15 to 0.35&nbsp;V</td><td>2.70 to 2.91&nbsp;V</td><td>Yes, small margin when open</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The controller&rsquo;s internal pull resistors are 30 to 50&nbsp;k&Omega;; the table covers that range. Not simulated: noise and surge on long cables, electrostatic discharge, the fuse, the behaviour of particular sensors, and heating.

## Appendix: historical page {#historical}

The [historical page for ExtraEndstops](/extensions/historical-extraendstops) describes the original design files.

See all boards on the [extension boards](/extension-boards) page.
