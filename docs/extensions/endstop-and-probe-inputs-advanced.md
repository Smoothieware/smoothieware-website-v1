---
layout: default
title: "Endstop and probe inputs (advanced)"
description: "Connect six limit or homing switches and one 3 to 45 V probe to Smoothieboard V2 over one ribbon cable, on 5 mm screw terminals: wiring, configuration, pinout and limits."
permalink: /extensions/endstop-and-probe-inputs-advanced
redirect_from:
  - /extensions/additional-endstop-inputs-breakout
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Inputs</p>
    <span id="endstop-and-probe-inputs-advanced"></span>
    <p class="xb-lead">Connect six limit switches, homing switches, door contacts or 5&nbsp;V sensors, and one probe whose signal can be anything from 3 to 45&nbsp;V, to your controller through one ten-way cable. Every input has a 5&nbsp;mm screw terminal, a filter, a clean 3.3&nbsp;V buffer and a blue light. The board powers your sensors from a current-limited 5&nbsp;V supply with its own fault light.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/endstop-and-probe-inputs-advanced/v26/endstop-and-probe-inputs-advanced-diagram.png" alt="Top view of the Endstop and probe inputs (advanced) board: the Y IN and CHAIN ribbon sockets at the top left, a row of ten lights along the top edge, and seven green three-way screw terminals along the bottom edge, labelled IN1 to IN6 and PROBE, with a row of three header holes behind each.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>6 + 1</b><span>switch inputs and one probe input</span></div>
  <div class="xb-stat"><b>3 to 45 V</b><span>probe signal, switching at about 2.2&nbsp;V, simulated</span></div>
  <div class="xb-stat"><b>7 + 3</b><span>input lights and power and fault lights</span></div>
  <div class="xb-stat"><b>0.3 A</b><span>5&nbsp;V sensor supply, limited, calculated</span></div>
  <div class="xb-stat"><b>1 cable</b><span>ten ways to the controller</span></div>
  <div class="xb-stat"><b>130 × 35</b><span>millimetres, four M3 holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Never put more than 5&nbsp;V on the S screw of IN1 to IN6</b>, and never connect another supply to a <b>5V</b> screw. Only the <b>PROBE</b> terminal takes signals up to 45&nbsp;V. The inputs have no isolation, nothing here has been surge tested, and the board is not a safety device: wire an emergency stop so that it cuts power by itself.
</sl-alert>

{% include _includes/endstop-board-comparison.html %}

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Inputs</td><td>IN1 to IN6 for switches and 5&nbsp;V sensors, and PROBE for a signal from 3 to 45&nbsp;V. Each has a signal (S), ground (G) and 5&nbsp;V (5V) contact.</td></tr>
    <tr><td>Meant for</td><td>Mechanical switches, dry contacts to ground, 5&nbsp;V sensors on IN1 to IN6; inductive and other 6 to 36&nbsp;V probes on PROBE, powered from their own supply</td></tr>
    <tr><td>IN1 to IN6</td><td>10&nbsp;k&Omega; pull-up to the limited 5&nbsp;V supply, 100&nbsp;nF filter, then a Schmitt-trigger buffer at 3.3&nbsp;V (<a href="https://assets.nexperia.com/documents/data-sheet/74LVC3G17.pdf">74LVC3G17</a>). A closing switch is seen within about a microsecond, an opening one after about 0.5&nbsp;ms (simulated).</td></tr>
    <tr><td>PROBE</td><td>Divided by about 21 into a comparator (<a href="https://www.ti.com/lit/ds/symlink/tlv9021.pdf">TLV9021</a>): reads high above about 2.2&nbsp;V and low again below about 1.9&nbsp;V (simulated). 10&nbsp;k&Omega; pull-up to 5&nbsp;V through link JP21, closed as delivered.</td></tr>
    <tr><td>Signals to the controller</td><td>Seven 3.3&nbsp;V logic outputs, not inverted: an open switch reads high</td></tr>
    <tr><td>Sensor supply</td><td>5&nbsp;V from the controller on every 5V screw, through a current-limited switch (<a href="https://assets.smoothieware.org/datasheets/b6a2d18ce02fb21e/tps2553.pdf">TPS2553</a>): 0.28 to 0.37&nbsp;A for all seven together (calculated from the datasheet)</td></tr>
    <tr><td>Lights</td><td>Green 3V3 and red 5V supply lights, red FAULT light for the sensor supply, and one blue light per input, lit while the input reads low. Each light has a cut link on the back.</td></tr>
    <tr><td>Controller connectors</td><td>Y IN and CHAIN, side by side at the top left, 2×5 at 1.27&nbsp;mm (Gadgeteer type Y)</td></tr>
    <tr><td>Input connectors</td><td>Seven 3-way 5&nbsp;mm screw terminals on the bottom edge (Phoenix Contact MKDS&nbsp;1,5/3), wires entering from the edge. Behind each, three 2.54&nbsp;mm holes wired in parallel take a pin header for plug-in cables.</td></tr>
    <tr><td>Protection</td><td>A static-discharge diode on each of IN1 to IN6, a 48&nbsp;V clamp diode on PROBE. Fitted, not tested.</td></tr>
    <tr><td>Solder links (back)</td><td>JP3 to JP9 pass controller pins on to CHAIN (open); JP13 to JP19 join each input to its controller pin (closed); JP21 probe pull-up (closed); JP31 to JP40, one per light (closed)</td></tr>
    <tr><td>Test points</td><td>Pads on the back for 3.3&nbsp;V, 5&nbsp;V, the sensor supply and ground</td></tr>
    <tr><td>Isolation</td><td>None. Controller ground and sensor ground are the same.</td></tr>
    <tr><td>Size</td><td>130 × 35&nbsp;mm, two copper layers, four M3 holes on 120 × 20&nbsp;mm</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> and Smoothieware V2, through the <a href="/endstops">endstops</a>, <a href="/zprobe">probe</a>, <a href="/switch">switch</a> and <a href="/killbutton">kill button</a> modules</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the screw terminals at the bottom. The solder links and test pads are on the back; they are described under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/endstop-and-probe-inputs-advanced/v26/endstop-and-probe-inputs-advanced-diagram.png" alt="Top view of the Endstop and probe inputs (advanced) board with thirteen numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb xb-pl" href="#tour-1" style="left:13.6%;top:11.4%">1<span class="xb-pop"><b>Controller connector (Y IN)</b> — a 2×5, 1.27&nbsp;mm Gadgeteer Y socket for the ribbon cable from the controller. <i>Pin 1 is the bottom-left contact, in the row on the side of the key notch.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:25.8%;top:11.4%">2<span class="xb-pop"><b>Chain connector (CHAIN)</b> — a second socket that passes power and any controller pin you free up to another board. <i>Its signal pins are not connected as delivered.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:34.8%;top:11.4%">3<span class="xb-pop"><b>Sensor supply switch</b> — a TPS2553 that feeds the 5V screws from the controller&rsquo;s 5&nbsp;V and limits them to about 0.3&nbsp;A together.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:41.3%;top:7.8%">4<span class="xb-pop"><b>Supply lights 3V3 and 5V</b> — green for the 3.3&nbsp;V and red for the 5&nbsp;V from the controller.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:48.9%;top:7.8%">5<span class="xb-pop"><b>FAULT light</b> — red, lit while the sensor supply switch limits its current or has shut down, for example on a shorted sensor cable.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:64.0%;top:7.8%">6<span class="xb-pop"><b>Input lights IN1 to IN6 and PROBE</b> — blue, one per input, lit while that input reads low. <i>A limit switch on its normally closed contact keeps its light on and turns it off when pressed.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-7" style="left:12.7%;top:38.4%">7<span class="xb-pop"><b>Input channels</b> — one column above each terminal: a static-discharge diode, the 10&nbsp;k&Omega; pull-up and the 100&nbsp;nF filter of that input.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:25.6%;top:47.0%">8<span class="xb-pop"><b>Schmitt buffers</b> — two triple buffers, one for IN1 to IN3 and one for IN4 to IN6, that turn each filtered signal into one clean 3.3&nbsp;V edge.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-9" style="left:92.6%;top:32.4%">9<span class="xb-pop"><b>Probe comparator</b> — a TLV9021 that compares the divided probe signal with a fixed reference, with a little hysteresis.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-10" style="left:82.3%;top:32.4%">10<span class="xb-pop"><b>Probe clamp</b> — a 48&nbsp;V clamp diode on the PROBE signal, with the divider resistors beside it.</span></a>
      <a class="xb-mk xb-pl" href="#tour-11" style="left:11.5%;top:61.1%">11<span class="xb-pop"><b>2.54&nbsp;mm header holes</b> — three holes behind each terminal, wired in parallel with it in the same order S, G, 5V. Solder in a 3-pin header to use plug-in cables. <i>Use either the screw or the header for a contact, not both.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-12" style="left:9.6%;top:81.5%">12<span class="xb-pop"><b>Inputs IN1 to IN6</b> — six 3-way 5&nbsp;mm screw terminals, one per switch or sensor. <i>Printed order from left to right: S, G, 5V.</i></span></a>
      <a class="xb-mk xb-pr" href="#tour-13" style="left:82.8%;top:81.5%">13<span class="xb-pop"><b>Probe input (PROBE)</b> — the 3-way screw terminal at the right, same order S, G, 5V. <i>Only its S screw takes up to 45&nbsp;V, as printed: S: 3-45 V.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-14" style="left:4.5%;top:16.2%">14<span class="xb-pop"><b>Mounting holes</b> — four 3.2&nbsp;mm holes for M3 screws on a 120 × 20&nbsp;mm rectangle, not connected to anything.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller connector (Y IN)</b> — a 2×5, 1.27&nbsp;mm Gadgeteer Y socket for the ribbon cable from the controller. <small>Pin 1 is the bottom-left contact, in the row on the side of the key notch.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain connector (CHAIN)</b> — a second socket that passes power and any controller pin you free up to another board. <small>Its signal pins are not connected as delivered.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Sensor supply switch</b> — a <a href="https://assets.smoothieware.org/datasheets/b6a2d18ce02fb21e/tps2553.pdf">TPS2553</a> that feeds the 5V screws from the controller&rsquo;s 5&nbsp;V and limits them to about 0.3&nbsp;A together.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Supply lights 3V3 and 5V</b> — green for the 3.3&nbsp;V and red for the 5&nbsp;V from the controller.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>FAULT light</b> — red, lit while the sensor supply switch limits its current or has shut down, for example on a shorted sensor cable.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Input lights IN1 to IN6 and PROBE</b> — blue, one per input, lit while that input reads low. <small>A limit switch on its normally closed contact keeps its light on and turns it off when pressed.</small></div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Input channels</b> — one column above each terminal: a static-discharge diode, the 10&nbsp;k&Omega; pull-up and the 100&nbsp;nF filter of that input.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Schmitt buffers</b> — two triple buffers, one for IN1 to IN3 and one for IN4 to IN6, that turn each filtered signal into one clean 3.3&nbsp;V edge.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Probe comparator</b> — a <a href="https://www.ti.com/lit/ds/symlink/tlv9021.pdf">TLV9021</a> that compares the divided probe signal with a fixed reference, with a little hysteresis.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Probe clamp</b> — a 48&nbsp;V clamp diode on the PROBE signal, with the divider resistors beside it.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>2.54&nbsp;mm header holes</b> — three holes behind each terminal, wired in parallel with it in the same order S, G, 5V. Solder in a 3-pin header to use plug-in cables. <small>Use either the screw or the header for a contact, not both.</small></div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Inputs IN1 to IN6</b> — six 3-way 5&nbsp;mm screw terminals, one per switch or sensor. <small>Printed order from left to right: S, G, 5V.</small></div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Probe input (PROBE)</b> — the 3-way screw terminal at the right, same order S, G, 5V. <small>Only its S screw takes up to 45&nbsp;V, as printed: S: 3-45 V.</small></div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Mounting holes</b> — four 3.2&nbsp;mm holes for M3 screws on a 120 × 20&nbsp;mm rectangle, not connected to anything.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. Repeated channels have one marker. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### Y IN: controller connector

Connect Y IN to the header labelled **G_F** on the Smoothieboard V2 Prime with a straight ten-way cable. All seven signal pins of that header are general-purpose pins, which is what this board needs. The last column is the name you use in the configuration file.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>What it does</th><th>Prime pin (header G_F)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Feeds the buffers, the comparator and the green light</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Feeds the sensor supply switch and the other lights</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-stat">IN1</span></td><td>State of IN1: high while its switch is open</td><td><code>PB1</code></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-stat">IN2</span></td><td>State of IN2</td><td><code>PJ4</code></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-stat">IN3</span></td><td>State of IN3</td><td><code>PA4</code></td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-stat">IN4</span></td><td>State of IN4</td><td><code>PG0</code></td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-stat">IN5</span></td><td>State of IN5</td><td><code>PJ3</code></td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-stat">IN6</span></td><td>State of IN6</td><td><code>PG1</code></td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-stat">PROBE</span></td><td>State of PROBE: high while its signal is above about 2.2&nbsp;V</td><td><code>PJ2</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground, shared with all sensors</td><td>GND</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Controller connector pin positions">
  <svg viewBox="0 0 1000 250" role="img" aria-labelledby="xb-ea-yin-t">
    <title id="xb-ea-yin-t">Y IN seen from above with the board's top edge at the top: even pins 2, 4, 6, 8 and 10 from left to right in the row towards the board edge; odd pins 1, 3, 5, 7 and 9 in the row towards the middle of the board; pin 1 at the bottom left.</title>
    <rect x="345" y="85" width="310" height="80" rx="6" fill="#0d0f12" stroke="#606060" stroke-width="2"/>
    <g fill="#e0b84a" stroke="#6b5310">
      <rect x="372" y="98" width="16" height="16"/><rect x="432" y="98" width="16" height="16"/><rect x="492" y="98" width="16" height="16"/><rect x="552" y="98" width="16" height="16"/><rect x="612" y="98" width="16" height="16"/>
      <rect x="372" y="136" width="16" height="16"/><rect x="432" y="136" width="16" height="16"/><rect x="492" y="136" width="16" height="16"/><rect x="552" y="136" width="16" height="16"/><rect x="612" y="136" width="16" height="16"/>
    </g>
    <text x="352" y="150" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">1</text>
    <g stroke-width="2" fill="none">
      <path d="M380 98V62" stroke="#ff9f43"/><path d="M440 98V62" stroke="#c9a6ff"/><path d="M500 98V62" stroke="#c9a6ff"/><path d="M560 98V62" stroke="#c9a6ff"/><path d="M620 98V62" stroke="#939393"/>
      <path d="M380 152V188" stroke="#ff5d5d"/><path d="M440 152V188" stroke="#c9a6ff"/><path d="M500 152V188" stroke="#c9a6ff"/><path d="M560 152V188" stroke="#c9a6ff"/><path d="M620 152V188" stroke="#c9a6ff"/>
    </g>
    <g font-size="12" font-weight="700" text-anchor="middle">
      <rect x="352" y="36" width="56" height="26" rx="13" fill="#ff9f43"/><text x="380" y="53" fill="#201004">5 V</text>
      <rect x="412" y="36" width="56" height="26" rx="13" fill="#c9a6ff"/><text x="440" y="53" fill="#151515">IN2</text>
      <rect x="472" y="36" width="56" height="26" rx="13" fill="#c9a6ff"/><text x="500" y="53" fill="#151515">IN4</text>
      <rect x="532" y="36" width="56" height="26" rx="13" fill="#c9a6ff"/><text x="560" y="53" fill="#151515">IN6</text>
      <rect x="592" y="36" width="56" height="26" rx="13" fill="#0d0f12" stroke="#939393"/><text x="620" y="53" fill="#fff">GND</text>
      <rect x="352" y="188" width="56" height="26" rx="13" fill="#ff5d5d"/><text x="380" y="205" fill="#1c0606">3.3 V</text>
      <rect x="412" y="188" width="56" height="26" rx="13" fill="#c9a6ff"/><text x="440" y="205" fill="#151515">IN1</text>
      <rect x="472" y="188" width="56" height="26" rx="13" fill="#c9a6ff"/><text x="500" y="205" fill="#151515">IN3</text>
      <rect x="532" y="188" width="56" height="26" rx="13" fill="#c9a6ff"/><text x="560" y="205" fill="#151515">IN5</text>
      <rect x="592" y="188" width="56" height="26" rx="13" fill="#c9a6ff"/><text x="620" y="205" fill="#151515">PROBE</text>
    </g>
    <g font-size="12" fill="#b3b3b3" text-anchor="middle">
      <text x="380" y="28">2</text><text x="440" y="28">4</text><text x="500" y="28">6</text><text x="560" y="28">8</text><text x="620" y="28">10</text>
      <text x="380" y="232">1</text><text x="440" y="232">3</text><text x="500" y="232">5</text><text x="560" y="232">7</text><text x="620" y="232">9</text>
    </g>
    <g font-size="14" fill="#b3b3b3">
      <text x="325" y="112" text-anchor="end">Row towards the board edge</text>
      <text x="325" y="150" text-anchor="end">Row towards the middle of the board</text>
      <text x="675" y="112">Y IN, seen from above</text>
      <text x="675" y="150">Pin 1, bottom left</text>
    </g>
  </svg>
  </div>
  <figcaption>Pin positions of Y IN with the board held as in the tour above. CHAIN uses the same positions. The drawing is enlarged; the real pins are 1.27&nbsp;mm apart.</figcaption>
</figure>
{:/nomarkdown}

Three of these controller pins, `PA4`, `PB1` and `PG1`, do not accept 5&nbsp;V. This board drives all seven at 3.3&nbsp;V, whatever is on the screws; a board plugged into CHAIN must not put 5&nbsp;V on them either.

### Inputs IN1 to IN6 and PROBE

All seven terminals, and the 2.54&nbsp;mm holes behind them, have the same contact order.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Screw, left to right</th><th>Printed</th><th>IN1 to IN6</th><th>PROBE</th></tr></thead>
  <tbody>
    <tr><td>1st</td><td><span class="xb-pill xb-p-sig">S</span></td><td>Signal, 0 to 5&nbsp;V. Pulled up to 5&nbsp;V by the board; connect it to G to make the input read low.</td><td>Signal, 0 to 45&nbsp;V, positive only. Pulled up to 5&nbsp;V through 10&nbsp;k&Omega; while link JP21 is closed.</td></tr>
    <tr><td>2nd</td><td><span class="xb-pill xb-p-gnd">G</span></td><td>Ground</td><td>Ground; also the negative of a separate probe supply</td></tr>
    <tr><td>3rd</td><td><span class="xb-pill xb-p-5v">5V</span></td><td colspan="2">Sensor supply output, 5&nbsp;V, shared by all seven 5V screws and limited to 0.28 to 0.37&nbsp;A in total (calculated). Leave it unconnected for a plain switch. Never connect another supply to it.</td></tr>
  </tbody>
</table></div>
<div class="xb-tablewrap"><table>
  <thead><tr><th>On IN1 to IN6, between S and G</th><th>Blue light</th><th>Signal to the controller</th><th>In the firmware, pin not inverted</th></tr></thead>
  <tbody>
    <tr><td>Switch closed</td><td>Lit</td><td>Low</td><td>0, not triggered</td></tr>
    <tr><td>Switch open, wire broken, or nothing connected</td><td>Dark</td><td>High</td><td>1, triggered</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The 5V screws are supply outputs: the S screws of IN1 to IN6 beside them accept no more than 5&nbsp;V, and only the S screw of PROBE accepts more.

### CHAIN: chain connector

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>On CHAIN</th><th>Used by this board</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span> from Y IN pin 1</td><td>Yes</td><td>Passed through, no link</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span> from Y IN pin 2, before the sensor supply limit</td><td>Yes</td><td>Passed through, no link</td></tr>
    <tr><td>3 to 9</td><td>The Y IN pin with the same number</td><td>Yes, through JP13 to JP19, in order</td><td>Not connected: chain links JP3 to JP9 open</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Yes</td><td>Passed through, no link</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime running Smoothieware V2, with its G_F header free.</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>1.27&nbsp;mm pitch, 2×5 cable connectors at both ends, wired pin 1 to pin 1: the standard Gadgeteer cable.</span></div><div class="xb-card"><b>Switches or sensors</b><span>Lever microswitches (use the normally closed contact for limits), 5&nbsp;V sensor modules, a door contact, a halt button, a 6 to 36&nbsp;V inductive probe.</span></div><div class="xb-card"><b>Wire</b><span>Stranded wire up to 1.5&nbsp;mm&sup2; for the screw terminals; strip about 6&nbsp;mm. Or a 3-pin 2.54&nbsp;mm header soldered into the holes behind a terminal, for plug-in cables.</span></div><div class="xb-card"><b>A small flat screwdriver</b><span>For the terminal screws. A soldering iron only to change a link on the back.</span></div><div class="xb-card"><b>Mounting</b><span>Four M3 screws and spacers, so the underside touches no metal.</span></div></div>
{:/nomarkdown}

## Get started {#get-started}

Start with one lever microswitch on IN1, wired through its normally closed contact. Check that Smoothie sees it change before you wire anything else.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1400 700" role="img" aria-labelledby="xb-ea-start-t"><title id="xb-ea-start-t">Get started: a ribbon cable joins Prime header G_F to the board socket Y IN; a lever microswitch has its NC tab wired to S and its C tab to G of the IN1 terminal. NO and 5V stay unconnected.</title><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/endstop-and-probe-inputs-advanced-diagram.png" x="450" y="70" width="924.0" height="259.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="60" width="400" height="400"/><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/equipment/lever-microswitch-generic.png" x="564.5" y="420.0" width="168.0" height="162.0"/><path d="M209.7 364.5 L420.0 364.5 L420.0 45.0 L575.6 45.0 L575.6 85.0" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M209.7 364.5 L420.0 364.5 L420.0 45.0 L575.6 45.0 L575.6 85.0" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M538.5 324.5 L538.5 612.0 L696.5 612.0 L696.5 561.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M538.5 324.5 L538.5 612.0 L696.5 612.0 L696.5 561.6" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M573.5 324.5 L573.5 402.0 L550.5 402.0 L550.5 598.0 L600.5 598.0 L600.5 561.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M573.5 324.5 L573.5 402.0 L550.5 402.0 L550.5 598.0 L600.5 598.0 L600.5 561.6" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><text x="210" y="500" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="220" y="40" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><circle cx="538.5" cy="324.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="696.5" cy="561.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="573.5" cy="324.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="600.5" cy="561.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="779" y="470" font-size="21" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">IN1: X limit switch</text><text x="779" y="498" font-size="18" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">NC to S, C to G</text><text x="779" y="522" font-size="18" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">NO and 5V not used</text></svg>
  </div>
  <figcaption>Minimal wiring: the ribbon cable from header G_F to Y IN, and one microswitch with its NC tab on S and its C tab on G of IN1. The NO tab and the 5V screw stay unconnected.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Switch the controller off</h3>
    <p>Disconnect its power before plugging anything in.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the controller</h3>
    <p>Plug the ribbon cable into the header labelled <b>G_F</b> and into <b>Y IN</b>, the left of the two ribbon sockets, pin 1 to pin 1.</p>
  </li>
  <li class="xb-step">
    <h3>Connect one switch</h3>
    <p>Wire the switch&rsquo;s normally closed tab <b>NC</b> to <b>S</b> and its common tab <b>C</b> to <b>G</b> of <b>IN1</b>. Leave <b>NO</b> and the <b>5V</b> screw unconnected.</p>
  </li>
  <li class="xb-step">
    <h3>Power the controller</h3>
    <p>No machine motion is needed for this test.</p>
    <p class="xb-expect">The green 3V3 and red 5V lights are on and FAULT is dark. The blue IN1 light is lit, and goes out while you press the switch lever.</p>
  </li>
  <li class="xb-step">
    <h3>Configure and check</h3>
    <p>Add the <code>maxx</code> entry of <a href="#config-limits">example 1</a> to the configuration file on the SD card, restart, and send <code>M119</code> with the switch released and then pressed.</p>
    <p class="xb-expect">The reply contains <code>(X:L)PB1^:0</code> when released and <code>(X:L)PB1^:1</code> when pressed.</p>
  </li>
</ol>
{:/nomarkdown}

If it reads 1 all the time, go to [troubleshooting](#troubleshooting). Then wire the other switches and sensors one at a time, as in the examples below, and check each with `M119` before you rely on it.

## Configuration {#configuration}

Set each pin in the firmware module that should read it. The settings below were checked against the Smoothieware V2 source code.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Stop the machine when an axis runs into its end</td><td><a href="/endstops">Endstops</a>, as limit switches</td><td><a href="#config-limits">1. Limit switches</a></td></tr>
    <tr><td>Find the zero position of an axis</td><td><a href="/endstops">Endstops</a>, homing</td><td><a href="#config-homing">2. Optical homing sensor</a></td></tr>
    <tr><td>Measure the bed or work height with a probe</td><td><a href="/zprobe">Probe</a></td><td><a href="#config-probe">3. Inductive probe</a></td></tr>
    <tr><td>Pause the job while a door is open</td><td><a href="/switch">Switch</a>, with an input pin</td><td><a href="#config-door">4. Door switch</a></td></tr>
    <tr><td>Halt the firmware with a button</td><td><a href="/killbutton">Kill button</a></td><td><a href="#config-kill">5. Kill button</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

How the pin name ends decides how Smoothie reads it:

- **`^`** turns the controller&rsquo;s pull-up on. Keep it on every pin of this board: an unplugged ribbon cable then reads 1 (triggered) instead of a random value.
- **`!`** inverts the reading. Without it, an open input reads 1 and a closed one reads 0.

Each controller pin can be claimed by one entry only. The five examples below use different pins and can all be used together. Merge the lines into your configuration file, adding to a section that already exists.

### 1. Limit switches (Endstops module) {#config-limits}

Three lever microswitches at the far end of X, Y and Z, on IN1 to IN3, each wired NC to S and C to G.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Three limit switches">
  <svg viewBox="0 0 1400 660" role="img" aria-labelledby="xb-ea-limits-t"><title id="xb-ea-limits-t">Three lever microswitches, one under each of IN1, IN2 and IN3: the NC tab of each goes to S and the C tab to G of its terminal.</title><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/endstop-and-probe-inputs-advanced-diagram.png" x="60" y="30" width="1254.0" height="351.5"/><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/equipment/lever-microswitch-generic.png" x="206.2" y="430.0" width="140.0" height="135.0"/><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/equipment/lever-microswitch-generic.png" x="359.1" y="430.0" width="140.0" height="135.0"/><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/equipment/lever-microswitch-generic.png" x="512.1" y="430.0" width="140.0" height="135.0"/><path d="M180.2 375.3 L180.2 595.0 L316.2 595.0 L316.2 548.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M180.2 375.3 L180.2 595.0 L316.2 595.0 L316.2 548.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M227.7 375.3 L227.7 412.0 L192.2 412.0 L192.2 581.0 L236.2 581.0 L236.2 548.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M227.7 375.3 L227.7 412.0 L192.2 412.0 L192.2 581.0 L236.2 581.0 L236.2 548.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M333.1 375.3 L333.1 595.0 L469.1 595.0 L469.1 548.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M333.1 375.3 L333.1 595.0 L469.1 595.0 L469.1 548.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M380.6 375.3 L380.6 412.0 L345.1 412.0 L345.1 581.0 L389.1 581.0 L389.1 548.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M380.6 375.3 L380.6 412.0 L345.1 412.0 L345.1 581.0 L389.1 581.0 L389.1 548.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M486.1 375.3 L486.1 595.0 L622.1 595.0 L622.1 548.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M486.1 375.3 L486.1 595.0 L622.1 595.0 L622.1 548.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M533.6 375.3 L533.6 412.0 L498.1 412.0 L498.1 581.0 L542.1 581.0 L542.1 548.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M533.6 375.3 L533.6 412.0 L498.1 412.0 L498.1 581.0 L542.1 581.0 L542.1 548.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="180.2" cy="375.3" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="316.2" cy="548.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="227.7" cy="375.3" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="236.2" cy="548.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="276" y="627" font-size="19" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">IN1: X limit</text><circle cx="333.1" cy="375.3" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="469.1" cy="548.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="380.6" cy="375.3" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="389.1" cy="548.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="429" y="627" font-size="19" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">IN2: Y limit</text><circle cx="486.1" cy="375.3" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="622.1" cy="548.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="533.6" cy="375.3" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="542.1" cy="548.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="582" y="627" font-size="19" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">IN3: Z limit</text><text x="1000" y="470" font-size="19" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Each switch: NC to S, C to G</text><text x="1000" y="498" font-size="19" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">NO and 5V not used</text></svg>
  </div>
  <figcaption>Example 1: three limit switches on IN1 to IN3, each wired through its normally closed contact (NC to S, C to G). The ribbon cable to the controller is not drawn.</figcaption>
</figure>
{:/nomarkdown}

```ini
[endstops]
maxx.enable       = true
maxx.pin          = PB1^      # IN1  (G_F pin 3)
maxx.axis         = X
maxx.limit_enable = true      # halt when hit during a move

maxy.enable       = true
maxy.pin          = PJ4^      # IN2  (G_F pin 4)
maxy.axis         = Y
maxy.limit_enable = true

maxz.enable       = true
maxz.pin          = PA4^      # IN3  (G_F pin 5)
maxz.axis         = Z
maxz.limit_enable = true
```

With normally closed switches there is no `!`: the closed switch reads 0, and a pressed switch or a broken wire reads 1, which the module treats as triggered. An entry with no `homing_direction` is a limit only. When one is hit during a move, the firmware halts and prints `ALARM: Hard limit` with the axis concerned; send `$X` or `M999` to continue.

### 2. Optical homing sensor (Endstops module) {#config-homing}

An optical endstop module (a slotted light barrier with its own small circuit) on IN4, at the low end of X. A flag on the carriage enters the slot. The module takes its power from the 5V screw.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Optical homing sensor">
  <svg viewBox="0 0 1400 600" role="img" aria-labelledby="xb-ea-home-t"><title id="xb-ea-home-t">An optical endstop module on IN4: its S pin goes to the S screw, its G pin to G and its V pin to the 5V screw.</title><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/endstop-and-probe-inputs-advanced-diagram.png" x="60" y="30" width="1254.0" height="351.5"/><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/equipment/optical-endstop-module-generic.png" x="794.0" y="430.0" width="350.0" height="130.0"/><path d="M639.0 375.3 L639.0 530.0 L808.0 530.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M639.0 375.3 L639.0 530.0 L808.0 530.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M686.5 375.3 L686.5 500.0 L808.0 500.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M686.5 375.3 L686.5 500.0 L808.0 500.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M734.0 375.3 L734.0 470.0 L808.0 470.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M734.0 375.3 L734.0 470.0 L808.0 470.0" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><circle cx="639.0" cy="375.3" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="808.0" cy="530.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="686.5" cy="375.3" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="808.0" cy="500.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="734.0" cy="375.3" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="808.0" cy="470.0" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><text x="969" y="590" font-size="19" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">optical endstop module on IN4</text><text x="969" y="415" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">V to 5V, G to G, S to S</text></svg>
  </div>
  <figcaption>Example 2: a 5&nbsp;V optical endstop module on IN4, powered from the board&rsquo;s 5V screw. A microswitch wired as in example 1 works the same way.</figcaption>
</figure>
{:/nomarkdown}

```ini
[endstops]
minx.enable           = true
minx.pin              = PG0^         # IN4  (G_F pin 6)
minx.axis             = X
minx.homing_direction = home_to_min  # the sensor is at the low end of the axis
minx.homing_position  = 0            # the X position at the sensor, mm
minx.max_travel       = 500          # a little more than the axis length, mm
minx.fast_rate        = 50           # mm/s for the first approach
minx.slow_rate        = 5            # mm/s for the accurate approach
minx.retract          = 5            # mm to back off between the two
minx.limit_enable     = false        # true makes it a limit as well
```

`G28` homes it. Most modules drive their output high when the slot is blocked, which reads as triggered. If `M119` shows `X_min:1` with the slot clear, your module works the other way round: add `!` (`PG0!^`). The module must drive S below about 0.8&nbsp;V and above about 2.0&nbsp;V; a 5&nbsp;V module does. A microswitch wired as in example 1 works on IN4 with the same settings.

### 3. Inductive probe (Probe module) {#config-probe}

An inductive proximity sensor used as a bed probe, on the PROBE terminal. Most of these sensors need 6 to 36&nbsp;V, so it runs from its own 12&nbsp;V supply, here a small DIN-rail converter fed from the machine&rsquo;s 24&nbsp;V supply. Join the supply&rsquo;s negative to **G**. Never connect the sensor&rsquo;s supply to a 5V screw.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Inductive probe on the probe input">
  <svg viewBox="0 0 1400 920" role="img" aria-labelledby="xb-ea-probe-t"><title id="xb-ea-probe-t">An NPN inductive probe under the PROBE terminal: its black output wire goes to S, its blue wire to G and to the negative output of a 12 volt DIN-rail converter, and its brown wire to the positive output of that converter.</title><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/endstop-and-probe-inputs-advanced-diagram.png" x="60" y="30" width="1254.0" height="351.5"/><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/equipment/inductive-proximity-sensor-generic.png" x="1073.9" y="560.0" width="104.0" height="320.0"/><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/equipment/mean-well-ddr-15g-12.png" x="1300.0" y="520.0" width="70.0" height="360.0"/><path d="M1097.9 375.3 L1097.9 568.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1097.9 375.3 L1097.9 568.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M1145.4 375.3 L1145.4 430.0 L1125.9 430.0 L1125.9 568.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1145.4 375.3 L1145.4 430.0 L1125.9 430.0 L1125.9 568.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M1125.9 470.0 L1348.8 470.0 L1348.8 556.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1125.9 470.0 L1348.8 470.0 L1348.8 556.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M1153.9 568.0 L1153.9 510.0 L1332.0 510.0 L1332.0 556.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1153.9 568.0 L1153.9 510.0 L1332.0 510.0 L1332.0 556.0" fill="none" stroke="#ffcc33" stroke-width="4" stroke-linejoin="round"/><circle cx="1097.9" cy="375.3" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1097.9" cy="568.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1145.4" cy="375.3" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1125.9" cy="568.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1125.9" cy="470.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1348.8" cy="556.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1153.9" cy="568.0" r="5" fill="#ffcc33" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1332.0" cy="556.0" r="5" fill="#ffcc33" stroke="#0d0f12" stroke-width="1.5"/><text x="1058" y="880" font-size="19" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">inductive probe, NPN, 12 V</text><text x="1290" y="740" font-size="19" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">12 V</text><text x="1290" y="764" font-size="19" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">converter</text><text x="1050" y="640" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">black to S</text><text x="1050" y="666" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">blue to G and supply −</text><text x="1050" y="692" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">brown to supply +</text><text x="1050" y="730" font-size="16" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">converter input from the machine 24 V supply, not drawn</text></svg>
  </div>
  <figcaption>Example 3: a 12&nbsp;V NPN inductive probe on the PROBE terminal, powered by a 12&nbsp;V DIN-rail converter (a typical unit, not a specific recommendation) whose negative output is joined to G. The converter&rsquo;s input, from the machine&rsquo;s 24&nbsp;V supply, is not drawn. Link JP21 stays closed.</figcaption>
</figure>
{:/nomarkdown}

```ini
[zprobe]
enable        = true
probe_pin     = PJ2!^         # PROBE  (G_F pin 9), NPN output, low when it detects metal
slow_feedrate = 5             # mm/s while probing
fast_feedrate = 100           # mm/s between probe points
probe_height  = 5             # mm above the surface to start from
```

- An **NPN** sensor pulls its black wire to ground when it detects metal. Leave link JP21 closed: the board pulls S up to 5&nbsp;V while the sensor is idle. The input reads low when triggered, so the pin carries `!`.
- A **PNP** sensor drives its black wire up to its supply voltage when it detects metal. Cut link JP21. The input then reads low when idle and high when triggered: remove the `!` (`PJ2^`).

`M119` lists the probe as `(Probe)PJ2!^:0`, and `:1` while it detects metal. The signal on PROBE must never be negative or above 45&nbsp;V.

### 4. Door switch (Switch module with an input pin) {#config-door}

The Switch module can watch a pin and send a command when it changes. Here a door contact on IN5 pauses the job while the door is open. The same figure shows the kill button of example 5.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Door switch and kill button">
  <svg viewBox="0 0 1400 700" role="img" aria-labelledby="xb-ea-door-t"><title id="xb-ea-door-t">A door switch on IN5 with its two terminals on S and G, and a kill button with a normally closed contact under IN6, its two terminals on S and G.</title><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/endstop-and-probe-inputs-advanced-diagram.png" x="60" y="30" width="1254.0" height="351.5"/><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/equipment/door-switch-generic.png" x="539.5" y="470.0" width="220.0" height="130.0"/><image href="/images/extensions/endstop-and-probe-inputs-advanced/v26/equipment/kill-button-generic.png" x="970.9" y="430.0" width="176.0" height="200.0"/><path d="M792.0 375.3 L792.0 438.0 L501.5 438.0 L501.5 570.0 L554.5 570.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M792.0 375.3 L792.0 438.0 L501.5 438.0 L501.5 570.0 L554.5 570.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M839.5 375.3 L839.5 452.0 L515.5 452.0 L515.5 520.0 L554.5 520.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M839.5 375.3 L839.5 452.0 L515.5 452.0 L515.5 520.0 L554.5 520.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M944.9 375.3 L944.9 660.0 L1086.9 660.0 L1086.9 620.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M944.9 375.3 L944.9 660.0 L1086.9 660.0 L1086.9 620.0" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M992.4 375.3 L992.4 412.0 L956.9 412.0 L956.9 646.0 L1030.9 646.0 L1030.9 620.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M992.4 375.3 L992.4 412.0 L956.9 412.0 L956.9 646.0 L1030.9 646.0 L1030.9 620.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="792.0" cy="375.3" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="554.5" cy="570.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="839.5" cy="375.3" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="554.5" cy="520.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="944.9" cy="375.3" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1086.9" cy="620.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="992.4" cy="375.3" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1030.9" cy="620.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="649" y="630" font-size="19" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">door switch on IN5</text><text x="1045" y="690" font-size="19" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">kill button on IN6</text></svg>
  </div>
  <figcaption>Examples 4 and 5: a door contact on IN5 that is closed while the door is shut, and a kill button with a normally closed contact on IN6. Each uses S and G only. </figcaption>
</figure>
{:/nomarkdown}

```ini
[switch]
door.enable             = true
door.input_pin          = PJ3^       # IN5  (G_F pin 7)
door.input_pin_behavior = momentary  # follow the contact
door.output_on_command  = M600       # contact open: suspend the job
door.output_off_command = M601       # contact closed again: resume
```

The contact is closed while the door is shut. When it opens, the input reads 1 and the firmware runs `M600`; an unplugged cable also reads 1, so a missing switch pauses the job too. The pin is checked fifty times a second, so a very short press of a push-button can be missed. Any command can stand in place of `M600` and `M601`; write `_` where the command has a space.

### 5. Kill button (Kill button module) {#config-kill}

A halt button with a normally closed contact on IN6, wired across S and G. The Kill button module halts Smoothie when the pin reads 0, so the pin is inverted: the closed contact reads 1 (run), and pressing the button, a broken wire or an unplugged cable reads 0 and halts.

```ini
[kill button]
enable        = true
pin           = PG1!^         # IN6  (G_F pin 8), normally closed button
toggle_enable = false         # true for a latching button that stays pressed
unkill_enable = true          # holding the button about 2 s clears the halt
```

The firmware checks the button five times a second. This halts the firmware only; to cut machine power, use an independent [emergency stop circuit](/emergencystop).

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M119</code></td><td>Lists every configured endstop pin and the probe with its state: 1 is triggered, 0 is not.</td></tr>
    <tr><td><code>G28</code></td><td>Homes the axes that have a homing entry.</td></tr>
    <tr><td><code>G30</code></td><td>Probes straight down and reports the distance travelled.</td></tr>
    <tr><td><code>$X</code> or <code>M999</code></td><td>Leaves the halted state after a limit switch or the kill button.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know

- **An input with nothing connected reads triggered.** Enable in the configuration only the inputs that have a switch or sensor.
- **The blue lights follow the signal, not the firmware.** A light is lit while its input reads low, whatever the configuration says; use them to check wiring before you configure.
- **Filtering in the firmware.** `common.debounce_ms` under `[endstops]` adds a debounce time on top of the board&rsquo;s own filter.
- **Other uses.** An input can go to anything in the firmware that reads a pin, for example a [filament detector](/filament-detector) on any free input.

## Wiring switches and sensors {#sensors}

**Limit and homing switches.** Use the normally closed contact, between S and G. A broken wire or a loose screw then reads the same as a pressed switch, and the machine stops instead of running past the switch.

**5&nbsp;V sensors on IN1 to IN6.** Power the sensor from the 5V screw and connect its output to S. Sensors that pull their output to ground (NPN or open-collector) and sensors that drive it between 0 and 5&nbsp;V both work. All seven 5V screws together are limited to 0.28 to 0.37&nbsp;A, so add up the supply currents of your sensors first. Never put more than 5&nbsp;V on these S screws: a sensor powered from 12 or 24&nbsp;V belongs on PROBE.

**A probe on PROBE.** The input accepts a signal from 0 to 45&nbsp;V and reads high above about 2.2&nbsp;V. Power a 12 or 24&nbsp;V sensor from its own supply, connect that supply&rsquo;s negative to G and the sensor&rsquo;s output to S, as in [example 3](#config-probe). A touch plate or any contact to ground also works on PROBE with JP21 closed.

**Cables.** Use the screw terminals with wire of up to 1.5&nbsp;mm&sup2;, or solder a 3-pin 2.54&nbsp;mm header into the holes behind a terminal for plug-in cables, in the same order S, G, 5V. Keep sensor cables away from motor and spindle cables, and tie them down near the board so that the screws carry no strain.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 300" role="img" aria-labelledby="xb-ea-how-t">
    <title id="xb-ea-how-t">Each of IN1 to IN6 passes through a pull-up and filter, a Schmitt buffer and a link to the controller connector. PROBE passes through a divider and a comparator. The controller's 5 volts passes through a current-limited switch to the 5V screw of every input.</title>
    <g fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5">
      <rect x="20" y="24" width="150" height="70" rx="2"/><rect x="230" y="24" width="150" height="70" rx="2"/><rect x="440" y="24" width="150" height="70" rx="2"/><rect x="650" y="24" width="120" height="70" rx="2"/>
      <rect x="20" y="118" width="150" height="70" rx="2"/><rect x="230" y="118" width="150" height="70" rx="2"/><rect x="440" y="118" width="150" height="70" rx="2"/><rect x="650" y="118" width="120" height="70" rx="2"/>
      <rect x="840" y="24" width="140" height="164" rx="2"/>
      <rect x="440" y="214" width="150" height="66" rx="2" stroke="#ff9f43"/>
    </g>
    <g font-size="15" font-weight="700" fill="#eaeaea" text-anchor="middle">
      <text x="95" y="54">IN1 to IN6</text><text x="305" y="54">Pull-up and filter</text><text x="515" y="54">Schmitt buffer</text><text x="710" y="54">Link</text>
      <text x="95" y="148">PROBE</text><text x="305" y="148">Divider</text><text x="515" y="148">Comparator</text><text x="710" y="148">Link</text>
      <text x="910" y="100">Controller</text>
      <text x="515" y="242">Limited switch</text>
    </g>
    <g font-size="12" fill="#b3b3b3" text-anchor="middle">
      <text x="95" y="76">switch or 5 V sensor</text><text x="305" y="76">10 kΩ, 100 nF</text><text x="515" y="76">clean 3.3 V edge</text><text x="710" y="76">JP13 to JP18</text>
      <text x="95" y="170">probe, up to 45 V</text><text x="305" y="170">about 1/21</text><text x="515" y="170">high above ≈ 2.2 V</text><text x="710" y="170">JP19</text>
      <text x="910" y="120">header G_F</text>
      <text x="515" y="262">0.28 to 0.37 A, FAULT light</text>
    </g>
    <g stroke="#eaeaea" stroke-width="2" fill="none">
      <path d="M170 59H222"/><path d="M380 59H432"/><path d="M590 59H642"/><path d="M770 59H832"/>
      <path d="M170 153H222"/><path d="M380 153H432"/><path d="M590 153H642"/><path d="M770 153H832"/>
    </g>
    <g stroke="#ff9f43" stroke-width="2" fill="none">
      <path d="M910 188V247H598"/><path d="M440 247H95V194"/>
    </g>
  </svg>
  </div>
  <figcaption>White: the signal paths. Orange: sensor power, from the controller&rsquo;s 5&nbsp;V to the 5V screws.</figcaption>
</figure>
{:/nomarkdown}

**IN1 to IN6.** A 10&nbsp;k&Omega; resistor and a small diode pull each S screw up to the limited 5&nbsp;V supply, and a 100&nbsp;nF capacitor filters it. A closing switch discharges the capacitor at once; an opening switch lets it charge in about half a millisecond, so contact bounce and short spikes do not reach the controller. A Schmitt-trigger buffer then decides high or low with a margin between its two thresholds and drives the controller pin at 3.3&nbsp;V through 330&nbsp;&Omega; and the input&rsquo;s link. The blue light hangs on the buffer output and lights while it is low.

**PROBE.** A resistor divider scales the signal down by about 21, so 45&nbsp;V at the screw becomes about 2.1&nbsp;V at the [TLV9021](https://www.ti.com/lit/ds/symlink/tlv9021.pdf) comparator. The comparator compares it with a fixed 0.1&nbsp;V reference and lets its output go high when the screw is above about 2.2&nbsp;V; a feedback resistor holds it there until the signal falls below about 1.9&nbsp;V, so a slow or noisy probe edge gives one clean change. A 48&nbsp;V clamp diode takes surges above the rated range and any negative voltage.

**Sensor supply.** The controller&rsquo;s 5&nbsp;V passes through a [TPS2553](https://assets.smoothieware.org/datasheets/b6a2d18ce02fb21e/tps2553.pdf) current-limited switch before reaching the 5V screws. If the sensors draw more than its limit together, or a cable is shorted, it limits the current, lights FAULT, and shuts down if it overheats, starting again when it cools. The pull-ups of IN1 to IN6 use the same supply, so a short there can make those inputs read triggered until it is removed, which stops the machine rather than hiding a fault.

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-green"></span>3V3</th><th><span class="xb-led xb-led-red"></span>5V</th><th><span class="xb-led xb-led-red"></span>FAULT</th><th><span class="xb-led xb-led-blue"></span>IN1 to IN6</th><th><span class="xb-led xb-led-blue"></span>PROBE</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td colspan="5">In one row along the top edge, right of the ribbon sockets, in this order from left to right</td></tr>
    <tr><td>Lit means</td><td>3.3&nbsp;V arrives from the controller. Lit in normal use.</td><td>5&nbsp;V arrives from the controller. Lit in normal use.</td><td>The sensor supply is overloaded or shorted, or its switch has shut down to cool.</td><td>That input reads low: its switch is closed or its sensor pulls S to ground.</td><td>The probe signal is below about 1.9&nbsp;V: an NPN sensor is triggered or a contact to ground is closed. With JP21 cut for a PNP sensor, lit while the sensor is idle.</td></tr>
    <tr><td>Dark means</td><td>No 3.3&nbsp;V: check the ribbon cable.</td><td>No 5&nbsp;V: check the ribbon cable.</td><td>The sensor supply is normal.</td><td>That input reads high: switch open, wire broken or nothing connected.</td><td>The probe signal is above about 2.2&nbsp;V: an NPN sensor is idle, or a PNP sensor is triggered.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

A light that never comes on can also have its link cut on the back (JP31 to JP40, see [options](#options)).

## Options {#options}

All options are solder links on the back, with their names printed beside them. A closed link has a thin copper bridge between its two pads: cut it with a sharp knife to open it. An open link is closed with a drop of solder. Change links with the board unpowered.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>As delivered</th><th>What it does</th><th>Change it when</th></tr></thead>
  <tbody>
    <tr><td>JP13 to JP18</td><td>Closed</td><td>Joins IN1 to IN6, in order, to Y IN pins 3 to 8</td><td>You want that controller pin for <a href="#chaining">another board</a>: cut it</td></tr>
    <tr><td>JP19</td><td>Closed</td><td>Joins PROBE to Y IN pin 9</td><td>You want <code>PJ2</code> for another board: cut it</td></tr>
    <tr><td>JP3 to JP9</td><td>Open</td><td>Pass Y IN pins 3 to 9, in order, to CHAIN</td><td>A board on CHAIN needs that pin: close it, after cutting the input&rsquo;s own link</td></tr>
    <tr><td>JP21</td><td>Closed</td><td>Pulls PROBE up to 5&nbsp;V through 10&nbsp;k&Omega;</td><td>Your probe drives its own signal voltage (PNP): cut it</td></tr>
    <tr><td>JP31 to JP40</td><td>Closed</td><td>One per light, in the order 3V3, 5V, FAULT, IN1 to IN6, PROBE</td><td>You want that light dark: cut it</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The test pads on the back, labelled **+3V3**, **+5V**, **+5V_FIELD** (the sensor supply after the limit) and **GND**, take a multimeter probe.

## Chaining a second board {#chaining}

If you use fewer than seven inputs, the controller pins of the unused ones can go on to a second board plugged into CHAIN. Each pin passes straight through, Y IN pin 3 to CHAIN pin 3 and so on; nothing is shifted. For each pin you want to pass on:

1. **Cut the input&rsquo;s own link**: JP13 for IN1 (pin 3), up to JP19 for PROBE (pin 9). Do this first, so that this board&rsquo;s buffer and the second board never drive the same pin.
2. **Close the chain link of the same pin**: JP3 for pin 3, up to JP9 for pin 9.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-ea" board="Endstop and probe inputs board" in_label="Y IN" chain_label="CHAIN" lane1="pins 1, 2 and 10: power and ground" s1="direct" lane2="a pin with an input on this board" s2="open" lane3="a pin you freed: input link cut, chain link closed" s3="closed" caption="Power and ground pass on without links; the signal pins stop here as delivered." %}
<div class="xb-tablewrap"><table>
  <thead><tr><th>What</th><th>Arrives on Y IN</th><th>Leaves on CHAIN</th><th>How</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V</td><td>Pin 1</td><td>Pin 1</td><td>Straight through</td></tr>
    <tr><td>5&nbsp;V</td><td>Pin 2</td><td>Pin 2</td><td>Straight through, without this board&rsquo;s current limit</td></tr>
    <tr><td>Controller pins <code>PB1</code>, <code>PJ4</code>, <code>PA4</code>, <code>PG0</code>, <code>PJ3</code>, <code>PG1</code>, <code>PJ2</code></td><td>Pins 3 to 9</td><td>Pins 3 to 9</td><td>Only through a closed chain link JP3 to JP9; open as delivered</td></tr>
    <tr><td>Ground</td><td>Pin 10</td><td>Pin 10</td><td>Straight through</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

**Example.** You use IN1 to IN5 and want to give `PG1` and `PJ2` to an [Endstop inputs (basic)](/extensions/endstop-inputs-basic) board on CHAIN. Cut JP18 and JP19, then close JP8 and JP9. IN6 and PROBE no longer reach the controller, and the second board reads those two pins on its own inputs that use pins 8 and 9. The pins keep their abilities: they are plain digital inputs, so give them to a board that needs nothing more.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>The 3V3 and 5V lights are dark</td><td>The board gets no power from the controller.</td><td>Check the ribbon cable at both ends, that it is in Y IN and not CHAIN, that it is on header G_F, and that pin 1 goes to pin 1.</td></tr>
    <tr><td>An input always reads 1 and its blue light is dark</td><td>The board sees an open circuit.</td><td>Check the switch is on its normally closed contact, the wires are on S and G and the screws are tight. Join S and G with a piece of wire: if the light comes on and the input reads 0, the fault is in the switch or cable.</td></tr>
    <tr><td>The blue light follows the switch but <code>M119</code> does not</td><td>The input&rsquo;s link is cut, or the pin name is wrong.</td><td>Check the pin name against the <a href="#pinout">pinout</a>, and that JP13 to JP19 are closed for the inputs you use.</td></tr>
    <tr><td>An input always reads 0 and its blue light is lit</td><td>S is held at ground.</td><td>Take the wires off S. If the input now reads 1, the sensor or cable holds it low. Check whether the sensor needs the 5V screw.</td></tr>
    <tr><td><code>M119</code> does not list the pin</td><td>The input is not configured.</td><td>Check <code>enable = true</code> and the pin name, then restart the board.</td></tr>
    <tr><td>The machine halts with <code>ALARM: Hard limit</code> as soon as an axis moves</td><td>A limit input reads triggered.</td><td>Send <code>M119</code>. An enabled input with nothing connected reads 1: disable it or connect its switch.</td></tr>
    <tr><td>FAULT is lit and several inputs read 1</td><td>The sensors draw too much current, or a 5V screw is shorted to G.</td><td>Unplug the sensors one by one until FAULT goes out. Add up their supply currents: the total is limited to about 0.3&nbsp;A.</td></tr>
    <tr><td>The probe reads the wrong way round</td><td>The polarity does not match the probe type.</td><td>Add or remove <code>!</code> on <code>probe_pin</code>.</td></tr>
    <tr><td>The probe input never changes</td><td>The pull-up setting does not suit the probe, or the grounds are not joined.</td><td>For a probe that drives its own voltage, cut JP21. Check that the probe supply&rsquo;s negative is on G.</td></tr>
    <tr><td>An input triggers by itself during motion</td><td>Electrical noise on the sensor cable.</td><td>Route the cable away from motor cables, and set <code>common.debounce_ms</code> under <code>[endstops]</code>.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include what is connected to each input, the configuration lines you use, which lights are on and what `M119` replies.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/endstop-and-probe-inputs-advanced/v26/endstop-and-probe-inputs-advanced-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/endstop-and-probe-inputs-advanced/v26/endstop-and-probe-inputs-advanced-bom.csv">Parts list (CSV)</a></td><td>Every component with its value, footprint, maker and part number, with screw terminals fitted</td></tr>
    <tr><td><a href="/images/extensions/endstop-and-probe-inputs-advanced/v26/endstop-and-probe-inputs-advanced-bom-header-2.54mm.csv">Parts list, header version (CSV)</a></td><td>The same with 3-pin 2.54&nbsp;mm headers fitted instead of the screw terminals</td></tr>
    <tr><td><a href="/images/extensions/endstop-and-probe-inputs-advanced/v26/endstop-and-probe-inputs-advanced-diagram.png">Board drawing (PNG)</a></td><td>The drawing used on this page, transparent background</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

For drilling a mounting plate or designing an enclosure. Positions are hole centres, in millimetres, measured from the corner marked 0, 0 with the board seen from the component side. The wires leave the screw terminals across the bottom edge: leave room there for the cables.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 302" role="img" aria-labelledby="xb-ea-mount-t">
  <title id="xb-ea-mount-t">Mounting drawing of the endstop and probe inputs (advanced) board, component side: outline 130 by 35 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="180.0" y="78.0" width="600.0" height="161.5" rx="4.6" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M180.0 56H780.0"/><path d="M180.0 50V62"/><path d="M780.0 50V62"/><path d="M806.0 78.0V239.5"/><path d="M800.0 78.0h12"/><path d="M800.0 239.5h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">130</text>
  <text x="818.0" y="163.8" font-size="15" font-weight="700" fill="#e6ebf2">35</text>
  <circle cx="180.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="168.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M122.0 104.0h30" fill="none"/><path d="M156.0 104.0l-8 -4v8z"/><path d="M122.0 104.0v30" fill="none"/><path d="M122.0 138.0l-4 -8h8z"/></g>
  <text x="160.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="118.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="203.1" cy="101.1" r="7.4" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M191.7 101.1h22.8M203.1 89.7v22.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="195.7" y="128.5" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="756.9" cy="101.1" r="7.4" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M745.5 101.1h22.8M756.9 89.7v22.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="764.3" y="128.5" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  125.00, 5.00</text>
  <circle cx="203.1" cy="193.4" r="7.4" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M191.7 193.4h22.8M203.1 182.0v22.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="195.7" y="176.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 25.00</text>
  <circle cx="756.9" cy="193.4" r="7.4" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M745.5 193.4h22.8M756.9 182.0v22.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="764.3" y="176.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  125.00, 25.00</text>
  <text x="480.0" y="269.5" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 130 × 35&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>125.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>25.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>125.00</td><td>25.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Each figure is a design value, calculated, simulated or from the manufacturer&rsquo;s datasheet, as the last column says. A dash means no figure is given.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Logic supply</td><td>Y IN pin 1</td><td>—</td><td>3.3 V</td><td>—</td><td>From the controller</td></tr>
    <tr><td>5 V supply</td><td>Y IN pin 2</td><td>—</td><td>5 V</td><td>—</td><td>From the controller</td></tr>
    <tr><td>Sensor supply current limit, all seven 5V screws together</td><td>5V screws</td><td>0.28 A</td><td>—</td><td>0.37 A</td><td>Calculated from the <a href="https://assets.smoothieware.org/datasheets/b6a2d18ce02fb21e/tps2553.pdf">TPS2553</a> datasheet with the fitted 82.5&nbsp;k&Omega;</td></tr>
    <tr><td>Signal voltage</td><td>S of IN1 to IN6</td><td>0 V</td><td>—</td><td>5 V</td><td>Design limit</td></tr>
    <tr><td>Pull-up</td><td>S of IN1 to IN6</td><td>—</td><td>10 kΩ</td><td>—</td><td>Fitted part, to the sensor supply through a diode</td></tr>
    <tr><td>Current through a closed switch</td><td>IN1 to IN6</td><td>—</td><td>≈ 0.5 mA</td><td>—</td><td>Calculated</td></tr>
    <tr><td>Delay, switch closing</td><td>IN1 to IN6</td><td>—</td><td>≈ 1 µs</td><td>—</td><td>Simulated, to the buffer&rsquo;s low threshold</td></tr>
    <tr><td>Delay, switch opening</td><td>IN1 to IN6</td><td>—</td><td>≈ 0.5 ms</td><td>—</td><td>Simulated, to the buffer&rsquo;s high threshold</td></tr>
    <tr><td>Signal voltage</td><td>S of PROBE</td><td>0 V</td><td>—</td><td>45 V</td><td>Printed on the board as 3-45 V. Positive only.</td></tr>
    <tr><td>Switching level, rising</td><td>PROBE</td><td>—</td><td>≈ 2.2 V</td><td>—</td><td>Simulated, nominal parts</td></tr>
    <tr><td>Switching level, falling</td><td>PROBE</td><td>—</td><td>≈ 1.9 V</td><td>—</td><td>Simulated, nominal parts</td></tr>
    <tr><td>Pull-up</td><td>S of PROBE</td><td>—</td><td>10 kΩ</td><td>—</td><td>Fitted part, to the sensor supply through a diode and JP21</td></tr>
    <tr><td>Output level to the controller</td><td>Y IN pins 3 to 9</td><td>0 V</td><td>—</td><td>3.3 V</td><td>Buffer outputs through 330&nbsp;&Omega; (IN1 to IN6); comparator with a 10&nbsp;k&Omega; pull-up (PROBE)</td></tr>
    <tr><td>Blue light current</td><td>Each input light</td><td>—</td><td>≈ 2.4 mA</td><td>—</td><td>Simulated, from the 5&nbsp;V supply</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These are limits of individual parts, beyond which the part can be damaged. They are not operating conditions; stay inside the table above.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>Sensor supply switch, <a href="https://assets.smoothieware.org/datasheets/b6a2d18ce02fb21e/tps2553.pdf">TPS2553</a></td><td>Voltage on a 5V screw</td><td>7&nbsp;V; never connect another supply</td></tr>
    <tr><td>Probe comparator, <a href="https://www.ti.com/lit/ds/symlink/tlv9021.pdf">TLV9021</a></td><td>Comparator input, after the divider</td><td>5.7&nbsp;V; 45&nbsp;V on the S screw gives about 2.1&nbsp;V there</td></tr>
    <tr><td>Probe input</td><td>Voltage on the S screw of PROBE</td><td>45&nbsp;V, positive only; the clamp diode conducts above about 53&nbsp;V</td></tr>
    <tr><td>Inputs IN1 to IN6</td><td>Voltage on an S screw</td><td>Stay within 0 to 5&nbsp;V</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: datasheets {#datasheets}

{::nomarkdown}
<figure>
  <a href="https://assets.smoothieware.org/datasheets/b6a2d18ce02fb21e/tps2553.pdf"><img src="https://assets.smoothieware.org/images/extensions/differential-i2c-signal-extender/datasheets/tps2553-page1.png" alt="First page of the datasheet: TPS255x precision adjustable current-limited power switches" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/b6a2d18ce02fb21e/tps2553.pdf">TPS255x precision adjustable current-limited power switches</a> — Texas Instruments, 46 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="https://www.ti.com/lit/ds/symlink/tlv9021.pdf"><img src="/images/extensions/endstop-and-probe-inputs-advanced/datasheets/tlv9021-page1.png" alt="First page of the datasheet: TLV902x and TLV903x precision comparator family" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="https://www.ti.com/lit/ds/symlink/tlv9021.pdf">TLV902x and TLV903x precision comparator family</a> — Texas Instruments, 85 pages.</figcaption>
</figure>
{:/nomarkdown}

## Appendix: simulation {#simulation}

One switch channel, the probe input and one input light were simulated in ngspice with simple models: the switch as a 0.1&nbsp;&Omega; contact, the buffer input as 5&nbsp;pF, the comparator as an ideal switch, nominal resistor values. These are not measurements.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Quantity</th><th>Simulated</th><th>Limit</th><th>Verdict</th></tr></thead>
  <tbody>
    <tr><td>Buffer input, switch open</td><td>5.0&nbsp;V</td><td>2.4 to 5.0&nbsp;V (buffer high threshold at most 2.0&nbsp;V)</td><td>Within</td></tr>
    <tr><td>Buffer input, switch closed</td><td>0.0001&nbsp;V</td><td>at most 0.1&nbsp;V (low threshold at least 0.8&nbsp;V)</td><td>Within</td></tr>
    <tr><td>Delay from the switch closing to 0.8&nbsp;V</td><td>0.64&nbsp;&micro;s</td><td>at most 50&nbsp;&micro;s</td><td>Within</td></tr>
    <tr><td>Delay from the switch opening to 2.0&nbsp;V</td><td>0.54&nbsp;ms</td><td>0.2 to 2&nbsp;ms</td><td>Within</td></tr>
    <tr><td>PROBE level at which the output goes high</td><td>2.25&nbsp;V</td><td>1.8 to 2.8&nbsp;V</td><td>Within</td></tr>
    <tr><td>PROBE level at which the output goes low</td><td>1.89&nbsp;V</td><td>1.6 to 2.6&nbsp;V</td><td>Within</td></tr>
    <tr><td>Hysteresis</td><td>0.36&nbsp;V</td><td>0.05 to 0.5&nbsp;V</td><td>Within</td></tr>
    <tr><td>Comparator input with 45&nbsp;V on PROBE</td><td>2.15&nbsp;V</td><td>at most 3.3&nbsp;V (input range up to 5.7&nbsp;V)</td><td>Within</td></tr>
    <tr><td>Blue light current, input low</td><td>2.38&nbsp;mA</td><td>1 to 3&nbsp;mA</td><td>Within</td></tr>
    <tr><td>Blue light current, input high</td><td>0.001&nbsp;&micro;A</td><td>at most 1&nbsp;&micro;A</td><td>Within</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated: the current limit and fault timing of the sensor supply switch (datasheet values), the buffer thresholds (datasheet values, checked against), static discharge and surges on the clamp diodes, real light brightness, noise on long cables, and heating.

See all boards on the [extension boards](/extension-boards) page.
