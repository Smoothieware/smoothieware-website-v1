---
layout: default
title: "Single-Channel Large Mosfet output"
description: "Switch one high-current DC load such as a heated bed from Smoothieboard V2, with a built-in electronic breaker: pinout, wiring, configuration and troubleshooting."
permalink: /extensions/single-channel-large-mosfet-output
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Power output</p>
    <span id="single-channel-large-mosfet-output"></span>
    <p class="xb-lead">Switch a heated bed, heater or bank of fans from a 3.3 V controller output. Use a three-pin header or a Gadgeteer type-Y socket. An optocoupler separates the selected command from the load circuit, and an electronic breaker in the supply wire switches off a short circuit, an overload, a reversed supply or too high a voltage.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/single-channel-large-mosfet-output/v19/single-channel-large-mosfet-output-assembly-diagram.png" alt="Top view of the large MOSFET output board: three control connectors along the top edge (a white three-pin header on the left, then the two black Gadgeteer sockets Y IN and Y CHAIN), a line of six lamps below them, the supply connectors on the left edge and the load connectors on the right edge, each a yellow XT30 socket with the two pads of an unfitted 5 mm screw terminal above it, and the power transistor in the middle.">
    <figcaption>Top view, drawn from the board's design files, as delivered: XT30s fitted, the screw-terminal pads above them empty.</figcaption>
  </figure>
</div>
<div class="xb-stats">
  <div class="xb-stat"><b>1</b><span>low-side DC output</span></div>
  <div class="xb-stat"><b>5–24 V</b><span>external DC supply</span></div>
  <div class="xb-stat"><b>12.5 A</b><span>continuous load current</span></div>
  <div class="xb-stat"><b>13–20 A</b><span>electronic breaker trip</span></div>
  <div class="xb-stat"><b>6</b><span>lamps, and 6 commands passed on to the next board</span></div>
  <div class="xb-stat"><b>70 × 60</b><span>millimetres, four M3 holes</span></div>
</div>
{:/nomarkdown}

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Twelve amps can start a fire.</strong> Fuse the supply's positive wire, use wire sized for the current, tighten every screw, and give a heated bed its own thermal cut-out. The board's breaker is not a fuse and does nothing about a heater that is stuck on. Read <a href="#loads">Wiring the supply and the load</a> before you connect anything.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Prototype design, not built or tested. Every current, temperature and threshold on this page is calculated or simulated, not measured. Test it with a current-limited supply and a small load before you trust it with a heated bed.
</sl-alert>

{% include _includes/mosfet-board-comparison.html %}

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Output</td><td>One low-side switch: the board connects the load's negative wire to ground. One <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/csd18536ktt.pdf">CSD18536KTT</a> 60&nbsp;V MOSFET, driven by a <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/ucc27517a.pdf">UCC27517A</a> gate driver, with an <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/mbrb20h60ct.pdf">MBRB20H60CT</a> flyback diode across the load.</td></tr>
    <tr><td>Supply</td><td>5 to 24&nbsp;V DC from your own supply. The controller's power is never used for the load.</td></tr>
    <tr><td>Load current</td><td>12.5&nbsp;A continuous (calculated: copper, transistor and connector ratings, below)</td></tr>
    <tr><td>Electronic breaker</td><td><a href="/images/extensions/single-channel-large-mosfet-output/datasheets/ltc4368.pdf">LTC4368-2</a> with two back-to-back CSD18536KTT and a 3&nbsp;m&Omega; <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/wsl2512.pdf">WSL2512</a> sense resistor in the supply's positive wire. Opens above 13.3&nbsp;A (16.7&nbsp;A typical, 20&nbsp;A at most), above 27.95&nbsp;V, below 3.9&nbsp;V and when the supply is connected backwards; retries about every 1.2&nbsp;s. Calculated from the datasheet and simulated.</td></tr>
    <tr><td>Command</td><td>Active high, 3.3&nbsp;V logic, about 3.5&nbsp;mA, from Y IN pin 3 or from CTRL IN pin 3, chosen by a solder link. Crosses to the load side through an <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/acpl-m61l.pdf">ACPL-M61L</a> optocoupler.</td></tr>
    <tr><td>Load-side bias</td><td>An <a href="https://www.analog.com/media/en/technical-documentation/data-sheets/8330fb.pdf">LT8330</a> converter makes 5.13&nbsp;V from the supply; a <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/tps3808.pdf">TPS3808</a> holds the transistor off until that rail is above 4.755&nbsp;V.</td></tr>
    <tr><td>Isolation</td><td>Functional only: the controller's ground and the supply's ground are separate, with a 3.45&nbsp;mm copper-free band between them on every layer. No isolation voltage is claimed.</td></tr>
    <tr><td>Connectors</td><td>Supply: <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/xt30pw-m.pdf">XT30PW-M</a> fitted, or a 5&nbsp;mm two-way screw terminal. Load: XT30PW-F fitted, or a 5&nbsp;mm screw terminal. Control: Gadgeteer type-Y sockets Y IN and Y CHAIN, and a three-pin Molex KK header CTRL IN. No 2.54&nbsp;mm pin rows for power (see <a href="#loads">why</a>).</td></tr>
    <tr><td>Indicators</td><td>6 lamps on the component side: yellow POWER, green BIAS, blue COMMAND, and red TRIP, OVERVOLTAGE and REVERSE. Each can be switched off with a solder link.</td></tr>
    <tr><td>Losses at 12.5&nbsp;A</td><td>About 1.3 to 1.5&nbsp;W in the whole board (calculated). No heatsink and no fan needed.</td></tr>
    <tr><td>Board</td><td>70 × 60&nbsp;mm, four layers, 70&nbsp;&micro;m (2&nbsp;oz) outer copper, four M3 holes on a 60 × 50&nbsp;mm grid, four cable-tie holes</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

See [mounting dimensions](#mounting) and [electrical specifications](#electrical).

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the control connectors along the top edge, the supply on the left and the load on the right.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/single-channel-large-mosfet-output/v19/single-channel-large-mosfet-output-assembly-diagram.png" alt="Top view of the large MOSFET output board with 14 numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb xb-pl" href="#tour-1" style="left:20.83%;top:8.87%" aria-label="1: cTRL IN header">1<span class="xb-pop"><b>CTRL IN header</b> — the white three-pin header for a single command wire pair: pin 1 controller ground, pin 3 command. <i>Used only after JP1 on the back is moved.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:42.36%;top:8.87%" aria-label="2: y IN socket">2<span class="xb-pop"><b>Y IN socket</b> — the ribbon-cable socket to your Smoothieboard. The command arrives on pin 3. <i>See the pinout.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:65.97%;top:8.87%" aria-label="3: y CHAIN socket">3<span class="xb-pop"><b>Y CHAIN socket</b> — passes the controller&rsquo;s 3.3&nbsp;V, 5&nbsp;V, ground and the unused commands, one pin lower, on to the next board.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:29.17%;top:22.58%" aria-label="4: optocoupler">4<span class="xb-pop"><b>Optocoupler</b> — the ACPL-M61L, the only part that crosses the copper-free band between the controller side above it and the load side below it.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:50.00%;top:31.61%" aria-label="5: lamps">5<span class="xb-pop"><b>Lamps</b> — six lamps printed <b>PWR BIAS CMD TRIP OV REV</b>, with FAULT under the three red ones. <i>See the lamps.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-6" style="left:9.72%;top:33.87%" aria-label="6: supply screw terminal (alternative)">6<span class="xb-pop"><b>Supply screw terminal (alternative)</b> — the pads for a 5&nbsp;mm two-way screw terminal, <b>-</b> upper, <b>+</b> lower. Fit it instead of the XT30 below, never both.</span></a>
      <a class="xb-mk xb-pl" href="#tour-7" style="left:11.11%;top:57.26%" aria-label="7: supply XT30">7<span class="xb-pop"><b>Supply XT30</b> — the fitted XT30PW-M (male) for the supply, <b>-</b> upper, <b>+</b> lower. Put your fuse in the supply&rsquo;s positive wire.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-8" style="left:90.28%;top:33.87%" aria-label="8: load screw terminal (alternative)">8<span class="xb-pop"><b>Load screw terminal (alternative)</b> — the pads for a 5&nbsp;mm two-way screw terminal for the load, <b>-</b> upper, <b>+</b> lower. Fit it instead of the XT30 below, never both.</span></a>
      <a class="xb-mk xb-pr" href="#tour-9" style="left:88.89%;top:57.26%" aria-label="9: load XT30">9<span class="xb-pop"><b>Load XT30</b> — the fitted XT30PW-F (female) for the load, <b>-</b> upper, <b>+</b> lower. <b>+</b> is live whenever the supply is on.</span></a>
      <a class="xb-mk xb-pb" href="#tour-10" style="left:31.94%;top:43.55%" aria-label="10: gate driver">10<span class="xb-pop"><b>Gate driver</b> — the UCC27517A that switches the power transistor in about 0.2&nbsp;&micro;s, held off by the supervisor until the bias rail is good.</span></a>
      <a class="xb-mk xb-pb" href="#tour-11" style="left:54.17%;top:48.39%" aria-label="11: power transistor Q1">11<span class="xb-pop"><b>Power transistor Q1</b> — the CSD18536KTT that connects the load&rsquo;s negative wire to the supply&rsquo;s negative.</span></a>
      <a class="xb-mk" href="#tour-12" style="left:31.94%;top:77.42%" aria-label="12: bias converter">12<span class="xb-pop"><b>Bias converter</b> — the LT8330 and its two coils, making the 5.13&nbsp;V rail for the load side from the supply.</span></a>
      <a class="xb-mk" href="#tour-13" style="left:65.28%;top:78.23%" aria-label="13: flyback diode D2">13<span class="xb-pop"><b>Flyback diode D2</b> — carries the current of a fan, pump or solenoid when the output turns off.</span></a>
      <a class="xb-mk" href="#tour-14" style="left:43.06%;top:91.13%" aria-label="14: bulk capacitor">14<span class="xb-pop"><b>Bulk capacitor</b> — 220&nbsp;&micro;F on the protected supply.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>CTRL IN header</b> — the white three-pin header for a single command wire pair: pin 1 controller ground, pin 3 command. <small>Used only after JP1 on the back is moved.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Y IN socket</b> — the ribbon-cable socket to your Smoothieboard. The command arrives on pin 3. <small>See the <a href="#pinout">pinout</a>.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Y CHAIN socket</b> — passes the controller&rsquo;s 3.3&nbsp;V, 5&nbsp;V, ground and the unused commands, one pin lower, on to the next board.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Optocoupler</b> — the ACPL-M61L, the only part that crosses the copper-free band between the controller side above it and the load side below it.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Lamps</b> — six lamps printed <b>PWR BIAS CMD TRIP OV REV</b>, with FAULT under the three red ones. <small>See <a href="#lights">the lamps</a>.</small></div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Supply screw terminal (alternative)</b> — the pads for a 5&nbsp;mm two-way screw terminal, <b>-</b> upper, <b>+</b> lower. Fit it instead of the XT30 below, never both.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Supply XT30</b> — the fitted XT30PW-M (male) for the supply, <b>-</b> upper, <b>+</b> lower. Put your fuse in the supply&rsquo;s positive wire.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Load screw terminal (alternative)</b> — the pads for a 5&nbsp;mm two-way screw terminal for the load, <b>-</b> upper, <b>+</b> lower. Fit it instead of the XT30 below, never both.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Load XT30</b> — the fitted XT30PW-F (female) for the load, <b>-</b> upper, <b>+</b> lower. <b>+</b> is live whenever the supply is on.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Gate driver</b> — the UCC27517A that switches the power transistor in about 0.2&nbsp;&micro;s, held off by the supervisor until the bias rail is good.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Power transistor Q1</b> — the CSD18536KTT that connects the load&rsquo;s negative wire to the supply&rsquo;s negative.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Bias converter</b> — the LT8330 and its two coils, making the 5.13&nbsp;V rail for the load side from the supply.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Flyback diode D2</b> — carries the current of a fan, pump or solenoid when the output turns off.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Bulk capacitor</b> — 220&nbsp;&micro;F on the protected supply.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways. The XT30s are fitted as delivered; the two gold pads above each are for the screw terminal you can fit instead. The breaker (LTC4368-2, transistors Q2 and Q3, the 3&nbsp;m&Omega; sense resistor) and all solder links are on the underside. The two pairs of holes above SUPPLY and LOAD take cable ties.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### CTRL IN: three-pin command header

The white three-pin Molex KK header printed **CTRL IN**, at the top left. Use it when the command comes from a single wire pair rather than a ribbon cable; move [JP1](#options) first.

| CTRL IN pin | Function |
| --- | --- |
| 1 | Controller ground |
| 2 | Not connected |
| 3 | Command, active high, 3.3&nbsp;V |

### Y IN and Y CHAIN: Gadgeteer sockets {#chaining}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Y IN pin</th><th>Function</th><th>On this board</th><th>Leaves on Y CHAIN pin</th><th>Through link</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Not used; passed on</td><td>1</td><td>direct</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Not used; passed on</td><td>2</td><td>direct</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">COMMAND</span></td><td>This board's command (with JP1 as delivered)</td><td>—</td><td>stops here</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">GPIO</span></td><td>Not used</td><td>3</td><td>JP4</td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">GPIO</span></td><td>Not used</td><td>4</td><td>JP5</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">GPIO</span></td><td>Not used</td><td>5</td><td>JP6</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">GPIO</span></td><td>Not used</td><td>6</td><td>JP7</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">GPIO</span></td><td>Not used</td><td>7</td><td>JP8</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">GPIO</span></td><td>Not used</td><td>8</td><td>JP9</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Controller ground (also CTRL IN pin 1)</td><td>10</td><td>direct</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Y CHAIN pin 9 is not connected. The 3.3&nbsp;V, 5&nbsp;V and ground passed on belong to the controller; the load supply never reaches either socket.

The socket printed **Y CHAIN**, right of Y IN on the top edge, passes the controller's port on to a second board. This board takes the command on pin 3 and moves every remaining command one pin down, so the next board finds its own command on pin 3 again: a chain of up to seven of these boards (or other type-Y boards that use pin 3) runs from one controller socket, each switching the next pin of the controller's port. The six links JP4 to JP9 on the back are closed as delivered. Cut one, with the power off, to stop that command from reaching the boards further along. Adding or removing a board in the middle of a chain moves every board after it to another controller pin: change the configuration to match.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-large-chain" board="large MOSFET output" in_label="Y IN" chain_label="Y CHAIN" lane1="3.3 V, 5 V and ground (pins 1, 2, 10)" s1="direct" lane2="Y IN 4 to 9, through JP4 to JP9" s2="closed" lane3="Y IN 3: this board's command, used here" s3="open" caption="Pin 3 stops on this board. Pins 4 to 9 continue through their closed links and leave one pin lower, on Y CHAIN pins 3 to 8, so the next board's command is again on pin 3." %}
{:/nomarkdown}

| Board in the chain | Its command comes from controller socket pin | GF socket on Prime: pin name |
| --- | --- | --- |
| First (plugged into the controller) | 3 | `PB1` |
| Second | 4 | `PJ4` |
| Third and later | 5, 6, 7, 8, 9 | see the [V2 pin list](https://github.com/Smoothieware/SmoothieV2/blob/master/pins.md) |

### Supply and load connectors

Each side has an XT30 socket (fitted) and, above it, the pads of a 5&nbsp;mm two-way screw terminal. Use one connector per side, never both. The printed **-** and **+** marks are next to each contact; on all four connectors **-** is the upper contact.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Connector</th><th>Where</th><th>Contact</th><th>Function</th></tr></thead>
  <tbody>
    <tr><td rowspan="2">J4 (XT30PW-M, male) or J6 (5&nbsp;mm terminal)</td><td rowspan="2">Left edge, printed SUPPLY 5-24V</td><td><span class="xb-pill xb-p-gnd">-</span></td><td>Supply negative (load-side ground)</td></tr>
    <tr><td><span class="xb-pill xb-p-12v">+</span></td><td>Supply positive, 5 to 24&nbsp;V, through your fuse</td></tr>
    <tr><td rowspan="2">J5 (XT30PW-F, female) or J7 (5&nbsp;mm terminal)</td><td rowspan="2">Right edge, printed LOAD 12.5A</td><td><span class="xb-pill xb-p-sig">-</span></td><td>Load negative: switched to ground while the output is on</td></tr>
    <tr><td><span class="xb-pill xb-p-12v">+</span></td><td>Load positive: the supply voltage after the breaker, live whenever the supply is on</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The XT30 genders follow the usual rule that the side delivering power has the female contact: the supply cable carries a female XT30 plug, the load cable a male one. Wire entry on the screw terminals and the XT30 openings both face out of the side edges.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>Smoothieboard V2</b><span>Running Smoothieware V2, with a free Gadgeteer type-Y socket (GF on Prime in the examples) or any free GPIO pin for the three-pin header.</span></div>
  <div class="xb-card"><b>A cable for the command</b><span>A 10-way Gadgeteer ribbon cable, or a Molex KK 254 three-way housing with two wires.</span></div>
  <div class="xb-card"><b>A 5 to 24 V DC supply</b><span>Able to deliver the load current. A 15&nbsp;A fuse in its positive wire.</span></div>
  <div class="xb-card"><b>Wire and plugs</b><span>1.5&nbsp;mm² (16&nbsp;AWG) at the board, the largest both connectors are made for; a 15&nbsp;A fuse; XT30 plugs (female for the supply, male for the load) or ferrules for the screw terminals.</span></div>
  <div class="xb-card"><b>A thermal cut-out</b><span>For a heated bed or any heater: a thermal fuse or bimetal switch in the heater's wiring that opens if it overheats.</span></div>
  <div class="xb-card"><b>A multimeter</b><span>To check polarity and the output before the real load is connected.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

These steps take you from an unconnected board to a small test load switching from G-code. Connect the real load only after step 6 works.

{::nomarkdown}
<p>The control connectors run along the top edge, the supply connectors along the left edge and the load connectors along the right edge.</p>

<ol class="xb-steps">
  <li class="xb-step">
    <h3>Turn the power off and choose the command input</h3>
    <p>Turn the power off. As delivered, the board takes its command from <b>Y IN</b>. To use the three-pin <b>CTRL IN</b> header instead, set <a href="#options">JP1</a> on the back for it first.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the command</h3>
    <p>For Gadgeteer, plug the controller's type-Y ribbon into <b>Y IN</b>. For the three-pin harness, wire controller ground to pin 1 and the command to pin 3. Leave pin 2 empty.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the supply and a test load</h3>
    <p>Check polarity against the <a href="#pinout">pinout</a> before connecting the supply to <b>J4</b> (or <b>J6</b>) and the load to <b>J5</b> (or <b>J7</b>). Keep the controller ground separate from the supply's negative so the isolation stays in place. For this test, use a current-limited bench supply and a small load such as a 12&nbsp;V or 24&nbsp;V lamp or fan.</p>
  </li>
  <li class="xb-step">
    <h3>Configure the output</h3>
    <p>Add the <a href="#config-load">on/off example</a> to the configuration on the SD card, with the pin that reaches the selected input, then restart. Set the controller output to go low at startup and on halt.</p>
  </li>
  <li class="xb-step">
    <h3>Turn the supply on and watch the lamps</h3>
    <p class="xb-expect"><b>You should see:</b> yellow <b>PWR</b> and green <b>BIAS</b> lit, blue <b>CMD</b> dark, the three red lamps under <b>FAULT</b> dark.</p>
    <p>A red lamp means the board found a problem: see <a href="#lights">the lamps</a>.</p>
  </li>
  <li class="xb-step">
    <h3>Switch the test load</h3>
    <p>From the console send:</p>
    <pre><code>M64.1</code></pre>
    <p class="xb-expect"><b>You should see:</b> blue CMD lit and the test load on. A multimeter between load <b>+</b> and load <b>-</b> reads the supply voltage.</p>
    <p>Send <code>M65.1</code>: CMD goes dark, the load stops and the meter reads about 0&nbsp;V.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the real load</h3>
    <p>Turn the supply off, then follow <a href="#loads">Wiring the supply and the load</a> and pick your <a href="#configuration">configuration example</a>.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Every example below was checked against the Smoothieware V2 source (`TemperatureControl.cpp`, `Thermistor.cpp`, `Switch.cpp`, `TemperatureSwitch.cpp`) and the V2 [pin list](https://github.com/Smoothieware/SmoothieV2/blob/master/pins.md). The board takes its command from **pin 3** of the Gadgeteer socket it is plugged into. On Smoothieboard V2 Prime, pin 3 of socket **GF** is `PB1`, which the examples use; pin 3 of the other sockets is `PJ6` (GA), `PD9` (GB), `PD14` (GC), `PE7` (GD), `PE8` (GE), `PH2` (GG), `PC3` (GH) and `PF10` (GI). Pin 3 is an ordinary output on every socket, not a hardware-PWM pin, so use `sigmadeltapwm` (software PWM, works on any pin) or `digital`, never `hwpwm`.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>A heated bed held at a set temperature</td><td><a href="/temperaturecontrol">Temperature control</a></td><td><a href="#config-bed">1</a></td></tr>
    <tr><td>A heater cartridge (hot end, heated chamber, glue pot)</td><td><a href="/temperaturecontrol">Temperature control</a></td><td><a href="#config-cartridge">2</a></td></tr>
    <tr><td>Fans at a speed set from G-code</td><td><a href="/switch">Switch</a>, software PWM</td><td><a href="#config-fan">3</a></td></tr>
    <tr><td>A fan that starts by itself when something gets hot</td><td><a href="/temperatureswitch">Temperature switch</a> and Switch</td><td><a href="#config-autofan">4</a></td></tr>
    <tr><td>Any load on or off (pump, lamp, solenoid valve)</td><td><a href="/switch">Switch</a>, on/off</td><td><a href="#config-load">5</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### 1. Heated bed (temperature control module) {#config-bed}

The firmware already defines a bed controller named `bed`: tool id 254, designator `B`, M140 to set and M190 to set and wait, thermistor on `ADC1_3` (the bed thermistor input on Prime). Only the heater pin needs to change, from the on-board bed output to this board's command pin. The heater is always driven by the firmware's software PWM, so any pin works.

```ini
[temperature control]
bed.enable                  = true
bed.heater_pin              = PB1         # GF pin 3: this board's command
bed.thermistor_pin          = ADC1_3      # bed thermistor input on Prime
bed.thermistor              = EPCOS100K   # set to your bed's thermistor
bed.designator              = B
bed.max_temp                = 120         # the firmware halts above this
bed.runaway_heating_timeout = 900         # seconds; a large bed heats slowly
bed.runaway_range           = 20
```

Send `M140 S60` to heat to 60 °C, `M190 S60` to heat and wait, `M105` to read it. Tune it with `M303 P254 S60` (P selects the tool id, 254 is the bed) and save the result with `M500`. A 24 V 300 × 300 mm bed of about 2.4 Ω draws 10 A, inside the board's 12.5 A.

### 2. Heater cartridge (temperature control module) {#config-cartridge}

A second, hot-end-style controller. Tool id 0 makes it answer M104 and M109 like a hot end; use a free id (and its own designator) for a chamber or other heater.

```ini
[temperature control]
hotend.enable          = true
hotend.heater_pin      = PB1         # GF pin 3: this board's command
hotend.thermistor_pin  = ADC1_1
hotend.thermistor      = Semitec     # 104GT-2, common in cartridge hot ends
hotend.designator      = T
hotend.tool_id         = 0
hotend.max_temp        = 280
```

A 24 V 40 W cartridge draws 1.7 A: far below this board's rating. The [small MOSFET board](/extensions/single-channel-small-mosfet-advanced-output) is enough for one cartridge; use this board for several cartridges in parallel, or a chamber heater.

### 3. Fans at a set speed (switch module) {#config-fan}

```ini
[switch]
fan.enable            = true
fan.input_on_command  = M106
fan.input_off_command = M107
fan.output_pin        = PB1          # GF pin 3: this board's command
fan.output_type       = sigmadeltapwm
fan.max_pwm           = 255
```

`M106 S128` runs the fans at about half speed, `M107` stops them. A bank of 24 V fans is fine; a brushless fan with its own controller may not like being pulsed: use `digital` for those.

### 4. A fan that starts by itself (temperature switch module) {#config-autofan}

Uses the switch named `fan` from example 3, and turns it on while the hot end (designator `T`) is above 50 °C.

```ini
[temperature switch]
hotendfan.enable         = true
hotendfan.designator     = T          # the temperature controller to watch
hotendfan.switch         = fan        # the switch module entry to turn on
hotendfan.threshold_temp = 50
hotendfan.heatup_poll    = 15
hotendfan.cooldown_poll  = 60
```

### 5. Any load on or off (switch module) {#config-load}

```ini
[switch]
pump.enable            = true
pump.input_on_command  = M64
pump.input_off_command = M65
pump.subcode           = 1            # M64.1 / M65.1, so several switches share M64
pump.output_pin        = PB1          # GF pin 3: this board's command
pump.output_type       = digital
pump.startup_state     = false
pump.halt_set_to       = false        # off when the machine halts
```

Send `M64.1` to turn it on and `M65.1` to turn it off.

## Wiring the supply and the load {#loads}

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Twelve amps can start a fire.</strong> A loose screw, a crimp on the wrong wire size or a wire too thin for the current heats up with no visible sign until the insulation melts. Put a fuse in the supply's positive wire, rated at or below what your wires can carry, use the wire sizes below, and give a heated bed its own thermal cut-out. The board's electronic breaker reacts to short circuits and overload, but it is not a fuse: it cannot protect the wiring if it fails, and it does nothing about a heater that is stuck on.
</sl-alert>

- **Wire size.** Use 1.5&nbsp;mm² (16&nbsp;AWG) copper at the board: it is the largest wire the XT30 solder cups and the MKDS&nbsp;1,5 terminal are made for. For runs over about a metre, or to a moving bed, run 2.5&nbsp;mm² (14&nbsp;AWG) and join it to a short 1.5&nbsp;mm² tail with a rated splice connector near the board. These are common-practice figures for chassis wiring, not a rating of this board.
- **Fuse.** One 15&nbsp;A fuse in the supply positive, close to the supply. 15&nbsp;A is the continuous rating of the XT30 connectors and suits 1.5&nbsp;mm² wire. Use 15&nbsp;A with the screw terminals too: never a larger fuse. Slow-blow is fine; the board's breaker handles fast faults.
- **XT30 or screws.** Each side has an XT30 socket (fitted) and the footprint of a 5&nbsp;mm screw terminal beside it. Use one or the other, never both on the same side. The XT30PW is rated 15&nbsp;A continuous by its maker (<a href="/images/extensions/single-channel-large-mosfet-output/datasheets/xt30pw-m.pdf">datasheet</a>); the Phoenix MKDS&nbsp;1,5 screw terminal is listed at 17.5&nbsp;A by distributors. Both are above the board's 12.5&nbsp;A.
- **No 2.54&nbsp;mm pins for power.** Most boards in this family have a 2.54&nbsp;mm pin row behind each screw terminal. This one deliberately does not: a 2.54&nbsp;mm pin is good for about 3&nbsp;A, far below the current this board switches.
- **The positive stays live.** The board switches the load's negative wire. The load's positive (J5 or J7, contact <b>+</b>) carries supply voltage whenever the supply is on, even while the load is off. Turn the supply off before touching the load wiring.
- **Strain relief.** Tie the wires down through the cable-tie holes beside each connector, so a pulled cable does not lever the connector off the board.
- **Inductive loads.** Fans, pumps, solenoids and motors are fine: the flyback diode D2 takes their current when the switch opens. A brushed motor that is stopped or reversed suddenly can feed current back; keep to the 24&nbsp;V supply limit.

## The lamps {#lights}

Six lamps in one line under the control connectors, all on the component side. Each has a solder link on the back (JP10 to JP15, behind the lamp); cut it to keep that lamp dark, for example in a dark enclosure.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Lamp</th><th>Printed</th><th>Lit means</th><th>Link</th></tr></thead>
  <tbody>
    <tr><td><span class="xb-led xb-led-yellow"></span>D4, yellow</td><td>PWR</td><td>The protected supply is present: the breaker is closed and the load's <b>+</b> is live.</td><td>JP10</td></tr>
    <tr><td><span class="xb-led xb-led-green"></span>D14, green</td><td>BIAS</td><td>The load-side 5.13&nbsp;V bias rail is up; the gate driver can work.</td><td>JP11</td></tr>
    <tr><td><span class="xb-led xb-led-blue"></span>D3, blue</td><td>CMD</td><td>The transistor is being driven on: the load is switched on.</td><td>JP12</td></tr>
    <tr><td><span class="xb-led xb-led-red"></span>D8, red</td><td>TRIP</td><td>The breaker has opened on overcurrent, overvoltage or undervoltage. It retries about every 1.2&nbsp;s.</td><td>JP13</td></tr>
    <tr><td><span class="xb-led xb-led-red"></span>D9, red</td><td>OV</td><td>The supply is above about 25&nbsp;V: too high for this board's 24&nbsp;V rating. The breaker opens at 27.95&nbsp;V.</td><td>JP14</td></tr>
    <tr><td><span class="xb-led xb-led-red"></span>D12, red, blinking</td><td>REV</td><td>The supply is connected backwards. The breaker blocks it; nothing is damaged.</td><td>JP15</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

A dark lamp can also mean its link is cut or the lamp has failed. The red lamps are powered from the supply itself, so they work even when the breaker is open.

## How it works {#how-it-works}

The command (Y IN pin 3, or CTRL IN pin 3 when JP1 is moved) lights the LED inside the ACPL-M61L optocoupler through a 499&nbsp;&Omega; resistor. The optocoupler's output is on the load side, which has its own ground and its own 5.13&nbsp;V bias rail made from the load supply by an LT8330 converter. That output drives a UCC27517A gate driver, which turns the CSD18536KTT power transistor Q1 on in about 0.2&nbsp;&micro;s (simulated). A TPS3808 supervisor keeps the driver off until the bias rail is above 4.755&nbsp;V, so a weak or starting supply can never half-drive the transistor and overheat it.

The supply's positive wire passes through the breaker: two CSD18536KTT transistors back to back (Q2, Q3) controlled by an LTC4368-2 that measures the current in a 3&nbsp;m&Omega; resistor. It opens on overcurrent, over- and undervoltage and reversed polarity, then retries about every 1.2&nbsp;s. The flyback diode D2 carries the current of an inductive load (fan, pump, solenoid) when Q1 turns off, and an SMDJ28A clamps voltage spikes on the protected supply.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 250" role="img" aria-labelledby="xb-lmo-path-t"><title id="xb-lmo-path-t">Top row: the command from Y IN pin 3 or CTRL IN pin 3, through JP1, to the optocoupler, across the isolation barrier, to the gate driver and the power transistor Q1 on the load's negative wire. Bottom row: the supply's positive wire through the breaker (Q2 and Q3 with the LTC4368-2) to the load's positive contact; the bias converter, fed from the protected supply, powers the gate driver.</title>
  <g font-size="14" font-weight="700" fill="#eaeaea" text-anchor="middle">
    <rect x="20" y="20" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="100" y="55">Command</text><text x="100" y="76" font-size="12" font-weight="400" fill="#b3b3b3">Y IN 3 or CTRL IN 3</text>
    <rect x="215" y="20" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="295" y="55">Optocoupler</text><text x="295" y="76" font-size="12" font-weight="400" fill="#b3b3b3">ACPL-M61L</text>
    <rect x="430" y="20" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="510" y="55">Gate driver</text><text x="510" y="76" font-size="12" font-weight="400" fill="#b3b3b3">UCC27517A</text>
    <rect x="625" y="20" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="705" y="55">Transistor Q1</text><text x="705" y="76" font-size="12" font-weight="400" fill="#b3b3b3">load negative to ground</text>
    <rect x="820" y="20" width="160" height="210" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="900" y="120">Load</text><text x="900" y="141" font-size="12" font-weight="400" fill="#b3b3b3">J5 or J7</text>
    <rect x="20" y="150" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="100" y="185">Supply +</text><text x="100" y="206" font-size="12" font-weight="400" fill="#b3b3b3">J4 or J6, fused</text>
    <rect x="215" y="150" width="375" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="402" y="185">Breaker: Q2, Q3, LTC4368-2</text><text x="402" y="206" font-size="12" font-weight="400" fill="#b3b3b3">overcurrent, over/undervoltage, reverse</text>
    <rect x="625" y="150" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="705" y="185">Bias 5.13 V</text><text x="705" y="206" font-size="12" font-weight="400" fill="#b3b3b3">LT8330, TPS3808</text>
  </g>
  <path d="M398 10V112" stroke="#ffcc33" stroke-width="2" stroke-dasharray="6 5"/><text x="404" y="124" font-size="11" fill="#ffcc33">isolation</text>
  <g stroke="#5fb3ff" stroke-width="3" fill="none"><path d="M180 60H212"/><path d="M375 60H427"/><path d="M590 60H622"/><path d="M785 60H817"/><path d="M180 190H212"/><path d="M590 190H817"/><path d="M705 150V103"/></g>
  <g fill="#5fb3ff"><path d="M206 54L215 60L206 66Z"/><path d="M421 54L430 60L421 66Z"/><path d="M616 54L625 60L616 66Z"/><path d="M811 54L820 60L811 66Z"/><path d="M206 184L215 190L206 196Z"/><path d="M811 184L820 190L811 196Z"/><path d="M699 109L705 100L711 109Z"/></g>
  </svg>
  </div>
  <figcaption>Command path along the top, power path along the bottom. Only the optocoupler crosses the dashed isolation line; everything below and to its right is on the load side.</figcaption>
</figure>
{:/nomarkdown}

## Options {#options}

All solder links are on the back.

| Link | As delivered | Change it to |
| --- | --- | --- |
| JP1, command source | Pads 1 and 2 bridged: command from **Y IN** pin 3 | Cut the 1–2 bridge, check it is open, then bridge pads 2 and 3: command from **CTRL IN** pin 3 |
| JP4 to JP9, chain links | Closed: Y IN pins 4–9 pass on to Y CHAIN pins 3–8 | Cut one to stop that command from reaching the boards further along |
| JP10 to JP15, lamp links | Closed: lamp works | Cut to keep that lamp dark |

Power down both sides before changing a link. Bridge only one pair of JP1. With JP1 set for CTRL IN, Y IN pin 3 is unused on this board and does not continue to Y CHAIN.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>No lamp lit</td><td>No supply, or it is below about 4&nbsp;V.</td><td>Measure the supply at J4 or J6. A logic command alone gives no power to the load side.</td></tr>
    <tr><td>REV blinking</td><td>The supply is connected backwards.</td><td>Turn it off and swap the two supply wires.</td></tr>
    <tr><td>OV lit</td><td>The supply is above about 25&nbsp;V.</td><td>Use a 24&nbsp;V or lower supply. Above 27.95&nbsp;V the breaker opens.</td></tr>
    <tr><td>TRIP lit, PWR off or flickering about once a second</td><td>The breaker opened: short circuit, overload above about 13&nbsp;A, or the supply is outside 3.9 to 27.95&nbsp;V.</td><td>Turn the supply off. Check the load wiring for a short and measure the load's resistance: at 24&nbsp;V it must be at least about 2&nbsp;&Omega; (12&nbsp;A).</td></tr>
    <tr><td>PWR lit, BIAS dark</td><td>The load-side bias converter is not running, so the output stays off.</td><td>Check the supply is at least 5&nbsp;V at the board. If it is, the board needs repair.</td></tr>
    <tr><td>CMD never lights</td><td>The command does not reach the optocoupler.</td><td>Check the configured pin is the one that reaches the selected input (pin 3 of the socket the ribbon comes from), the ribbon direction, and JP1.</td></tr>
    <tr><td>CMD lit, load off</td><td>The load wiring is open.</td><td>Measure load <b>+</b> to load <b>-</b>: it should read the supply voltage. Check the plug or screws.</td></tr>
    <tr><td>Wrong board switches in a chain</td><td>A board was added or removed, or a chain link is cut.</td><td>Count the boards from the controller: the first uses pin 3, the second pin 4, and so on. Check JP4 to JP9.</td></tr>
    <tr><td>Connector or wire gets hot</td><td>A loose screw, a poor crimp or a wire too thin.</td><td>Turn off at once. Replace the damaged plug or wire and use the <a href="#loads">wire sizes</a> above.</td></tr>
    <tr><td>Bed heats slowly, firmware stops with a runaway error</td><td>The firmware expected the bed to warm faster.</td><td>Raise <code>bed.runaway_heating_timeout</code>, and check the supply holds its voltage under load.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/). Say your supply voltage, your load, how JP1 is set and which lamps are lit.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/single-channel-large-mosfet-output/v19/schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram, version 19.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-large-mosfet-output/v19/bom.csv">Parts list (CSV)</a></td><td>Every component with its value, footprint and manufacturer part number, fitted or not.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-large-mosfet-output/v19/single-channel-large-mosfet-output-v19-gerbers.zip">Gerber and drill files (ZIP)</a></td><td>Four-layer fabrication files, 2&nbsp;oz outer copper, as checked by the design-rule check.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-large-mosfet-output/v19/single-channel-large-mosfet-output-v19-kicad.zip">KiCad project (ZIP)</a></td><td>Schematic, board, rules and the board's own libraries, for KiCad 9.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-large-mosfet-output/v19/single-channel-large-mosfet-output-assembly-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page, at full resolution.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-large-mosfet-output/v19/populated-isometric.png">Populated board render (PNG)</a></td><td>Component-side isometric view.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-large-mosfet-output/v19/populated-bottom.png">Underside render (PNG)</a></td><td>The solder links, the breaker transistors and the legends on the underside.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 556" role="img" aria-labelledby="xb-single-channel-large-mosfet-output-mount-t">
  <title id="xb-single-channel-large-mosfet-output-mount-t">Mounting drawing of the large MOSFET output board, component side: outline 70 by 60 millimetres with 4 mounting holes and 4 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="242.0" y="78.0" width="476.0" height="408.0" rx="6.8" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M242.0 56H718.0"/><path d="M242.0 50V62"/><path d="M718.0 50V62"/><path d="M744.0 78.0V486.0"/><path d="M738.0 78.0h12"/><path d="M738.0 486.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">70</text>
  <text x="756.0" y="287.0" font-size="15" font-weight="700" fill="#e6ebf2">60</text>
  <circle cx="242.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="230.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M184.0 104.0h30" fill="none"/><path d="M218.0 104.0l-8 -4v8z"/><path d="M184.0 104.0v30" fill="none"/><path d="M184.0 138.0l-4 -8h8z"/></g>
  <text x="222.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="180.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="276.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M261.1 112.0h29.8M276.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="265.1" y="143.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="684.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M669.1 112.0h29.8M684.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="694.9" y="143.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  65.00, 5.00</text>
  <circle cx="276.0" cy="452.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M261.1 452.0h29.8M276.0 437.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="265.1" y="431.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 55.00</text>
  <circle cx="684.0" cy="452.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M669.1 452.0h29.8M684.0 437.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="694.9" y="431.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  65.00, 55.00</text>
  <circle cx="276.0" cy="390.8" r="8.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="323.6" cy="390.8" r="8.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="636.4" cy="390.8" r="8.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="684.0" cy="390.8" r="8.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="299.8" y="376.8" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="660.2" y="376.8" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="516.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 70 × 60&nbsp;mm, corners rounded to 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>
{:/nomarkdown}

The board outline is 70 × 60 mm. Measure hole centres from the top-left corner with the component side up, X increasing to the right and Y increasing down. The four M3 holes form a 60 × 50 mm rectangle. Keep at least 5&nbsp;mm of air beside the XT30 openings on the side edges for the plugs.

| Hole | X (mm) | Y (mm) |
| --- | ---: | ---: |
| M3, upper left | 5 | 5 |
| M3, upper right | 65 | 5 |
| M3, lower left | 5 | 55 |
| M3, lower right | 65 | 55 |
| Supply cable tie | 5 | 46 |
| Supply cable tie | 12 | 46 |
| Load cable tie | 58 | 46 |
| Load cable tie | 65 | 46 |

## Appendix: electrical specifications {#electrical}

The last column gives the source of each figure. A dash means the figure does not apply. **Open** means not specified.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage</td><td>J4 or J6</td><td>5 V</td><td>12 or 24 V</td><td>24 V</td><td>Operating range. The breaker opens below 3.9&nbsp;V and above 27.95&nbsp;V (calculated from the divider and the LTC4368-2 datasheet; simulated)</td></tr>
    <tr><td>Load current, continuous</td><td>J5 or J7</td><td>—</td><td>—</td><td>12.5 A</td><td>Calculated: IPC-2221 copper capacity at a 20&nbsp;°C rise, transistor losses and connector ratings (XT30PW 15&nbsp;A, 5&nbsp;mm terminal 17.5&nbsp;A). Not measured</td></tr>
    <tr><td>Breaker trip current</td><td>Supply positive</td><td>13.3 A</td><td>16.7 A</td><td>20 A</td><td>Calculated from the LTC4368-2 sense threshold (40, 50, 60&nbsp;mV) and the 3&nbsp;m&Omega; resistor</td></tr>
    <tr><td>Breaker retry period</td><td>—</td><td>—</td><td>≈ 1.2 s</td><td>—</td><td>LTC4368-2 datasheet</td></tr>
    <tr><td>Reverse supply</td><td>J4 or J6</td><td>−24 V</td><td>—</td><td>—</td><td>Blocked by the breaker; the REV lamp blinks (LTC4368-2 datasheet; not simulated)</td></tr>
    <tr><td>Command, logic high</td><td>Y IN 3 or CTRL IN 3</td><td>2.72 V</td><td>3.3 V</td><td>3.6 V</td><td>Calculated: optocoupler LED forward voltage and the 499&nbsp;&Omega; resistor</td></tr>
    <tr><td>Command, logic low</td><td>Y IN 3 or CTRL IN 3</td><td>—</td><td>—</td><td>0.4 V</td><td>Calculated</td></tr>
    <tr><td>Command current</td><td>Y IN 3 or CTRL IN 3</td><td>—</td><td>≈ 3.5 mA</td><td>—</td><td>Calculated at 3.3&nbsp;V</td></tr>
    <tr><td>Bias rail</td><td>Load side</td><td>4.755 V</td><td>5.13 V</td><td>—</td><td>Lower figure: the supervisor's release threshold. Simulated</td></tr>
    <tr><td>Turn-on time</td><td>Q1 gate</td><td>—</td><td>≈ 0.2 µs</td><td>—</td><td>Simulated, 10 to 90&nbsp;% of the gate voltage after the optocoupler switches</td></tr>
    <tr><td>Losses at 12.5 A</td><td>Whole board</td><td>—</td><td>1.3 W</td><td>1.5 W</td><td>Calculated from the transistors' on-resistance at 5.1&nbsp;V gate drive and a warm die, the sense resistor and the copper</td></tr>
    <tr><td>Software PWM frequency</td><td>Command</td><td>—</td><td>—</td><td>Open</td><td>The output stage switches in well under a microsecond; the firmware's sigma-delta PWM is far slower. Not measured</td></tr>
    <tr><td>Isolation</td><td>Controller to load side</td><td>—</td><td>Functional</td><td>—</td><td>3.45&nbsp;mm copper-free band on every layer; no isolation voltage claimed</td></tr>
    <tr><td>Ambient temperature</td><td>Board</td><td>Open</td><td>Open</td><td>Open</td><td>Not specified</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Current rating against copper

Calculated with IPC-2221 for a 20&nbsp;°C rise at the narrowest point of each power path. Not measured.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Power path</th><th>Copper at the narrowest point</th><th>Capacity, 20&nbsp;°C rise</th><th>At 12.5&nbsp;A</th></tr></thead>
  <tbody>
    <tr><td>Load negative to Q1</td><td>11.8&nbsp;mm on the top layer, plus a block on the bottom joined by 15 vias</td><td>32&nbsp;A on the top layer alone</td><td>Ample</td></tr>
    <tr><td>Protected supply to load positive</td><td>6.4&nbsp;mm top, 2.8&nbsp;mm bottom and a 17&nbsp;mm inner plane, joined by 18 vias</td><td>20.6 + 11.3 + 12.7&nbsp;A</td><td>Ample</td></tr>
    <tr><td>Supply positive to the breaker</td><td>5.9&nbsp;mm on the bottom layer</td><td>19.4&nbsp;A</td><td>Ample</td></tr>
    <tr><td>Between the two breaker transistors</td><td>3.4&nbsp;mm on the bottom and on an inner layer, joined by 6 vias</td><td>13.0 + 3.9&nbsp;A</td><td>Adequate: the tightest point on the board</td></tr>
    <tr><td>Breaker to the sense resistor</td><td>5.1&nbsp;mm on the bottom layer</td><td>17.5&nbsp;A</td><td>Ample</td></tr>
    <tr><td>Supply negative to Q1</td><td>3.0&nbsp;mm top and 2.5&nbsp;mm bottom tracks, plus ground pours on three layers</td><td>11.9 + 10.4&nbsp;A from the tracks alone</td><td>Ample</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Outer layers are 70&nbsp;&micro;m (2&nbsp;oz) copper, inner layers 35&nbsp;&micro;m. Vias have a 0.4&nbsp;mm hole; every change of layer in a power path has at least six in parallel, and each group sits beside copper on the same layer, so no via group carries the whole current alone. IPC-2221 is conservative for short necks inside large copper areas, but it is still a calculation, not a measurement.

### Simulation results

Circuit simulations in ngspice of the breaker thresholds, the bias supply and the gate drive, using the values on the board. They check the design calculations; they are not measurements of a built board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Quantity</th><th>Simulated</th><th>Accepted range</th><th>Result</th></tr></thead>
  <tbody>
    <tr><td>Breaker overvoltage cut-off</td><td>27.95&nbsp;V</td><td>27.50&nbsp;V to 29.00&nbsp;V</td><td>pass</td></tr>
    <tr><td>Breaker undervoltage cut-off</td><td>3.90&nbsp;V</td><td>3.70&nbsp;V to 4.10&nbsp;V</td><td>pass</td></tr>
    <tr><td>Overvoltage lamp turns on</td><td>25.23&nbsp;V</td><td>24.00&nbsp;V to 25.50&nbsp;V</td><td>pass</td></tr>
    <tr><td>Bias converter starts</td><td>3.59&nbsp;V</td><td>3.30&nbsp;V to 3.90&nbsp;V</td><td>pass</td></tr>
    <tr><td>Gate-driver bias voltage</td><td>5.13&nbsp;V</td><td>5.00&nbsp;V to 5.30&nbsp;V</td><td>pass</td></tr>
    <tr><td>Rail-good release threshold</td><td>4.76&nbsp;V</td><td>4.60&nbsp;V to 4.90&nbsp;V</td><td>pass</td></tr>
    <tr><td>Breaker trip current, minimum sense threshold</td><td>13.3&nbsp;A</td><td>at least 13.0&nbsp;A</td><td>pass</td></tr>
    <tr><td>Breaker trip current, typical</td><td>16.7&nbsp;A</td><td>16.0&nbsp;A to 17.5&nbsp;A</td><td>pass</td></tr>
    <tr><td>Breaker trip current, maximum</td><td>20.0&nbsp;A</td><td>at most 20.5&nbsp;A</td><td>pass</td></tr>
    <tr><td>Sense resistor dissipation at 12.5 A</td><td>0.47&nbsp;W</td><td>at most 1.00&nbsp;W</td><td>pass</td></tr>
    <tr><td>Gate rise to 90 % (linear model)</td><td>0.20&nbsp;&micro;s</td><td>at most 1.00&nbsp;&micro;s</td><td>pass</td></tr>
    <tr><td>Settled gate voltage</td><td>5.12&nbsp;V</td><td>5.00&nbsp;V to 5.20&nbsp;V</td><td>pass</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated: the breaker's retry period, fault response time and reverse-supply blocking (no maker's model; the figures come from the LTC4368 datasheet), the LT8330's switching ripple and load steps, and copper temperature rise (no thermal solver; the copper table above uses the IPC-2221 formula).

## Appendix: datasheets {#datasheets}

The first page of the datasheet of each power part, chip and connector. Click a page to open the PDF. The LT8330 and SMDJ28A datasheets are on their makers' sites: [LT8330](https://www.analog.com/media/en/technical-documentation/data-sheets/8330fb.pdf), [SMDJ series](https://www.littelfuse.com/assetdocs/littelfuse-tvs-diode-smdj-datasheet).

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/csd18536ktt.pdf"><img src="/images/extensions/single-channel-large-mosfet-output/datasheets/csd18536ktt-page1.png" alt="First page of the CSD18536KTT datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-large-mosfet-output/datasheets/csd18536ktt.pdf">CSD18536KTT 60 V N-Channel NexFET Power MOSFET</a> — Texas Instruments, 16 pages. The load switch Q1 and the breaker transistors Q2 and Q3.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/ltc4368.pdf"><img src="/images/extensions/single-channel-large-mosfet-output/datasheets/ltc4368-page1.png" alt="First page of the LTC4368 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-large-mosfet-output/datasheets/ltc4368.pdf">LTC4368 100 V Bidirectional Circuit Breaker with Overvoltage, Undervoltage and Reverse Protection</a> — Analog Devices, 22 pages. The breaker controller U2 (LTC4368-2, automatic retry).</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/wsl2512.pdf"><img src="/images/extensions/single-channel-large-mosfet-output/datasheets/wsl2512-page1.png" alt="First page of the WSL datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-large-mosfet-output/datasheets/wsl2512.pdf">WSL Power Metal Strip resistors</a> — Vishay, 5 pages. The 3&nbsp;m&Omega; current-sense resistor R7.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/ucc27517a.pdf"><img src="/images/extensions/single-channel-large-mosfet-output/datasheets/ucc27517a-page1.png" alt="First page of the UCC27517A datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-large-mosfet-output/datasheets/ucc27517a.pdf">UCC27517A Single-Channel High-Speed Low-Side Gate Driver</a> — Texas Instruments, 32 pages. The gate driver U1.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/acpl-m61l.pdf"><img src="/images/extensions/single-channel-large-mosfet-output/datasheets/acpl-m61l-page1.png" alt="First page of the ACPL-M61L datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-large-mosfet-output/datasheets/acpl-m61l.pdf">ACPL-M61L Low-Power 10 MBd Digital CMOS Optocoupler</a> — Broadcom, 21 pages. The optocoupler U101 that carries the command across the isolation.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/tps3808.pdf"><img src="/images/extensions/single-channel-large-mosfet-output/datasheets/tps3808-page1.png" alt="First page of the TPS3808 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-large-mosfet-output/datasheets/tps3808.pdf">TPS3808 Low-Quiescent-Current, Programmable-Delay Supervisory Circuit</a> — Texas Instruments, 39 pages. The bias supervisor U102 that keeps the gate driver off until the bias rail is good.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/mbrb20h60ct.pdf"><img src="/images/extensions/single-channel-large-mosfet-output/datasheets/mbrb20h60ct-page1.png" alt="First page of the MBR(F,B)20H35CT datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-large-mosfet-output/datasheets/mbrb20h60ct.pdf">MBR(F,B)20H35CT thru MBR(F,B)20H60CT High-Voltage Schottky Rectifier</a> — Vishay, 5 pages. The flyback diode D2.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/tl431.pdf"><img src="/images/extensions/single-channel-large-mosfet-output/datasheets/tl431-page1.png" alt="First page of the TL431, datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-large-mosfet-output/datasheets/tl431.pdf">TL431, TL432 Precision Programmable Reference</a> — Texas Instruments, 85 pages. The overvoltage lamp comparator U3.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-large-mosfet-output/datasheets/xt30pw-m.pdf"><img src="/images/extensions/single-channel-large-mosfet-output/datasheets/xt30pw-m-page1.png" alt="First page of the XT30PW datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-large-mosfet-output/datasheets/xt30pw-m.pdf">XT30PW right-angle PCB connector</a> — Amass, 1 page. The supply and load sockets J4 and J5: 15&nbsp;A continuous, 30&nbsp;A peak.</figcaption>
</figure>
{:/nomarkdown}
