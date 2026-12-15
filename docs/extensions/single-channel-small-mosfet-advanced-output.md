---
layout: default
title: "Single-Channel Small MOSFET Advanced Output"
description: "Switch one DC load of up to 3.5 A, such as a fan, a solenoid valve, a light or an air-assist pump, from a controller's logic signal, with an electronic fuse and protection against a reversed or too high supply: pinout, wiring, configuration and troubleshooting."
permalink: /extensions/single-channel-small-mosfet-advanced-output
redirect_from:
  - /extensions/single-channel-small-mosfet-output
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Power output</p>
    <span id="single-channel-small-mosfet-advanced-output"></span>
    <p class="xb-lead">Switch a fan, solenoid valve, light, air-assist pump or small heater from a 3.3&nbsp;V controller output. Use a Gadgeteer type-Y socket or a three-pin header. An optocoupler separates the command from the load circuit, and an electronic fuse in the supply wire limits the current and switches off an overload, a short circuit, a reversed supply or too high a voltage.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-diagram.png" alt="Top view of the small MOSFET advanced output board: three control connectors along the top edge (a white three-pin header on the left, then the two black Gadgeteer sockets Y IN and Y CHAIN), a line of six lamps below them, the supply connectors on the left edge and the load connectors on the right edge, each a yellow XT30 socket with the empty pads of a 5 mm screw terminal and a 2.54 mm pin row above it.">
    <figcaption>Top view, drawn from the board's design files, as delivered: XT30s fitted, screw-terminal and pin-row pads empty.</figcaption>
  </figure>
</div>
<div class="xb-stats">
  <div class="xb-stat"><b>1</b><span>low-side DC output</span></div>
  <div class="xb-stat"><b>5–24 V</b><span>external DC supply</span></div>
  <div class="xb-stat"><b>3.5 A</b><span>continuous load current</span></div>
  <div class="xb-stat"><b>3.75–4.4 A</b><span>electronic fuse current limit</span></div>
  <div class="xb-stat"><b>6</b><span>lamps, and 6 commands passed on to the next board</span></div>
  <div class="xb-stat"><b>60 × 60</b><span>millimetres, four M3 holes</span></div>
</div>
{:/nomarkdown}

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Fuse the supply.</strong> Put a 5&nbsp;A fuse in the supply's positive wire, use wire sized for the current and tighten every screw. The board's electronic fuse limits the load current, but it is not a fuse: it cannot protect the wiring if it fails, and it does nothing about a heater that is stuck on. Read <a href="#wiring">Wiring the supply and the load</a> before you connect anything.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Design not yet built or tested. Every current, temperature and threshold on this page is calculated or simulated, not measured. Test it with a current-limited supply and a small load first.
</sl-alert>

{% include _includes/mosfet-board-comparison.html %}

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Output</td><td>One low-side switch: the board connects the load's negative wire to ground. One <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/csd18531q5a.pdf">CSD18531Q5A</a> 60&nbsp;V MOSFET, driven by a <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/ucc27517a.pdf">UCC27517A</a> gate driver, with a <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/b560c.pdf">B560C</a> flyback diode across the load.</td></tr>
    <tr><td>Supply</td><td>5 to 24&nbsp;V DC from your own supply. The controller's power is never used for the load.</td></tr>
    <tr><td>Load current</td><td>3.5&nbsp;A continuous with the XT30s or the 5&nbsp;mm screw terminals. With the 2.54&nbsp;mm pin rows instead: 2.2&nbsp;A, and the current-limit resistor R8 changed (see <a href="#connectors">the connectors</a>).</td></tr>
    <tr><td>Electronic fuse</td><td><a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/tps2663.pdf">TPS26630</a> in the supply's positive wire. Limits the current to 4.07&nbsp;A (3.75 to 4.4&nbsp;A with the part's tolerance), turns off after about 162&nbsp;ms at the limit and tries again about 0.65&nbsp;s later. Turns off below 4.49&nbsp;V and above 28.2&nbsp;V. Calculated from the datasheet and simulated.</td></tr>
    <tr><td>Reverse supply</td><td>An <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/lm74700-q1.pdf">LM74700-Q1</a> ideal-diode controller with a <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/csd19531q5a.pdf">CSD19531Q5A</a> transistor blocks a supply connected backwards; a red lamp blinks.</td></tr>
    <tr><td>Command</td><td>Active high, 3.3&nbsp;V logic, about 3.5&nbsp;mA, from Y IN pin 3 or from CTRL IN pin 3, chosen by a solder link. Crosses to the load side through an <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/acpl-m61l.pdf">ACPL-M61L</a> optocoupler.</td></tr>
    <tr><td>Load-side bias</td><td>An <a href="https://www.analog.com/media/en/technical-documentation/data-sheets/8330fb.pdf">LT8330</a> converter makes 5.13&nbsp;V from the supply; a <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/tps3808.pdf">TPS3808</a> holds the transistor off until that rail is above 4.755&nbsp;V.</td></tr>
    <tr><td>Surge protection</td><td>Two <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/smbj.pdf">SMBJ26CA</a> clamps, one across the supply input and one across the load output.</td></tr>
    <tr><td>Isolation</td><td>Functional only: the controller's ground and the supply's ground are separate, with a 3.45&nbsp;mm copper-free band between them on every layer (3.95&nbsp;mm smallest copper distance). No isolation voltage is claimed.</td></tr>
    <tr><td>Connectors</td><td>Supply: <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/xt30pw-m.pdf">XT30PW-M</a> fitted, or a 5&nbsp;mm two-way screw terminal, or a 2.54&nbsp;mm two-pin row. Load: XT30PW-F fitted, or the same two alternatives. Control: Gadgeteer type-Y sockets Y IN and Y CHAIN, and a three-pin Molex KK header CTRL IN.</td></tr>
    <tr><td>Indicators</td><td>6 lamps on the component side: yellow PWR, green BIAS, blue CMD, and red TRIP, OV and REV. Each can be switched off with a solder link.</td></tr>
    <tr><td>Losses at 3.5&nbsp;A</td><td>About 0.5&nbsp;W in the whole board, most of it in the electronic fuse (calculated). No heatsink and no fan needed.</td></tr>
    <tr><td>Board</td><td>60 × 60&nbsp;mm, four layers, four M3 holes on a 50 × 50&nbsp;mm grid, four cable-tie holes</td></tr>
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
      <img src="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-diagram.png" alt="Top view of the small MOSFET advanced output board with 16 numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb xb-pl" href="#tour-1" style="left:19.7%;top:7.4%">1<span class="xb-pop"><b>CTRL IN header</b> — the white three-pin header for a single command wire pair: pin 1 controller ground, pin 3 command. <i>Used only after JP1 on the back is moved.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:43.5%;top:6.8%">2<span class="xb-pop"><b>Y IN socket</b> — the ribbon-cable socket to your Smoothieboard. The command arrives on pin 3. <i>See the pinout.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:67.7%;top:6.8%">3<span class="xb-pop"><b>Y CHAIN socket</b> — passes the controller&rsquo;s 3.3&nbsp;V, 5&nbsp;V, ground and the unused commands, one pin lower, on to the next board.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:35.5%;top:21.9%">4<span class="xb-pop"><b>Optocoupler</b> — the ACPL-M61L, the only part that crosses the copper-free band between the controller side above it and the load side below it.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:54.8%;top:33.0%">5<span class="xb-pop"><b>Lamps</b> — six lamps printed <b>PWR BIAS CMD TRIP OV REV</b>, with FAULT under the three red ones. <i>See the lamps.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-6" style="left:11.5%;top:33.9%">6<span class="xb-pop"><b>Supply screw terminal (alternative)</b> — the pads for a 5&nbsp;mm two-way screw terminal, <b>+</b> upper, <b>-</b> lower, wire openings facing out of the left edge. Fit it instead of the XT30, never both.</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:24.0%;top:33.9%">7<span class="xb-pop"><b>Supply pin row (alternative)</b> — two 2.54&nbsp;mm pins, <b>+</b> upper, printed ROW 2.2A MAX beside it. <i>Needs R8 changed; see the connectors.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-8" style="left:14.4%;top:55.6%">8<span class="xb-pop"><b>Supply XT30</b> — the fitted XT30PW-M (male) for the supply, <b>-</b> upper, <b>+</b> lower. Put your fuse in the supply&rsquo;s positive wire.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-9" style="left:88.5%;top:33.9%">9<span class="xb-pop"><b>Load screw terminal (alternative)</b> — the pads for a 5&nbsp;mm two-way screw terminal for the load, <b>+</b> upper, <b>-</b> lower, wire openings facing out of the right edge.</span></a>
      <a class="xb-mk xb-pb" href="#tour-10" style="left:76.0%;top:33.9%">10<span class="xb-pop"><b>Load pin row (alternative)</b> — two 2.54&nbsp;mm pins, <b>+</b> upper, printed ROW 2.2A MAX beside it. <i>Needs R8 changed; see the connectors.</i></span></a>
      <a class="xb-mk xb-pr" href="#tour-11" style="left:85.4%;top:55.6%">11<span class="xb-pop"><b>Load XT30</b> — the fitted XT30PW-F (female) for the load, <b>-</b> upper, <b>+</b> lower. <b>+</b> is live whenever the supply is on.</span></a>
      <a class="xb-mk xb-pb" href="#tour-12" style="left:36.7%;top:47.8%">12<span class="xb-pop"><b>Reverse-supply blocker</b> — the LM74700-Q1 and the CSD19531Q5A transistor Q1, an &ldquo;ideal diode&rdquo; that passes the supply with almost no loss and blocks it if it is connected backwards.</span></a>
      <a class="xb-mk xb-pb" href="#tour-13" style="left:49.2%;top:43.5%">13<span class="xb-pop"><b>Electronic fuse</b> — the TPS26630 that limits the current to about 4&nbsp;A and turns off on overload, short circuit, too low or too high a supply.</span></a>
      <a class="xb-mk" href="#tour-14" style="left:61.3%;top:58.9%">14<span class="xb-pop"><b>Power transistor Q3</b> — the CSD18531Q5A that connects the load&rsquo;s negative wire to the supply&rsquo;s negative. The UCC27517A gate driver is just left of it.</span></a>
      <a class="xb-mk xb-pb" href="#tour-15" style="left:65.5%;top:46.0%">15<span class="xb-pop"><b>Flyback diode D3</b> — carries the current of a fan, pump or solenoid when the output turns off.</span></a>
      <a class="xb-mk" href="#tour-16" style="left:44.4%;top:77.4%">16<span class="xb-pop"><b>Bias converter</b> — the LT8330 and its two coils, making the 5.13&nbsp;V rail for the load side from the supply.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>CTRL IN header</b> — the white three-pin header for a single command wire pair: pin 1 controller ground, pin 3 command. <small>Used only after JP1 on the back is moved.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Y IN socket</b> — the ribbon-cable socket to your Smoothieboard. The command arrives on pin 3. <small>See the <a href="#pinout">pinout</a>.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Y CHAIN socket</b> — passes the controller&rsquo;s 3.3&nbsp;V, 5&nbsp;V, ground and the unused commands, one pin lower, on to the next board.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Optocoupler</b> — the ACPL-M61L, the only part that crosses the copper-free band between the controller side above it and the load side below it.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Lamps</b> — six lamps printed <b>PWR BIAS CMD TRIP OV REV</b>, with FAULT under the three red ones. <small>See <a href="#lights">the lamps</a>.</small></div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Supply screw terminal (alternative)</b> — the pads for a 5&nbsp;mm two-way screw terminal, <b>+</b> upper, <b>-</b> lower, wire openings facing out of the left edge. Fit it instead of the XT30, never both.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Supply pin row (alternative)</b> — two 2.54&nbsp;mm pins, <b>+</b> upper, printed ROW 2.2A MAX beside it. <small>Needs R8 changed; see <a href="#connectors">the connectors</a>.</small></div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Supply XT30</b> — the fitted XT30PW-M (male) for the supply, <b>-</b> upper, <b>+</b> lower. Put your fuse in the supply&rsquo;s positive wire.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Load screw terminal (alternative)</b> — the pads for a 5&nbsp;mm two-way screw terminal for the load, <b>+</b> upper, <b>-</b> lower, wire openings facing out of the right edge.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Load pin row (alternative)</b> — two 2.54&nbsp;mm pins, <b>+</b> upper, printed ROW 2.2A MAX beside it. <small>Needs R8 changed; see <a href="#connectors">the connectors</a>.</small></div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Load XT30</b> — the fitted XT30PW-F (female) for the load, <b>-</b> upper, <b>+</b> lower. <b>+</b> is live whenever the supply is on.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Reverse-supply blocker</b> — the LM74700-Q1 and the CSD19531Q5A transistor Q1, an &ldquo;ideal diode&rdquo; that passes the supply with almost no loss and blocks it if it is connected backwards.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Electronic fuse</b> — the TPS26630 that limits the current to about 4&nbsp;A and turns off on overload, short circuit, too low or too high a supply.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Power transistor Q3</b> — the CSD18531Q5A that connects the load&rsquo;s negative wire to the supply&rsquo;s negative. The UCC27517A gate driver is just left of it.</div></li>
    <li id="tour-15"><span class="xb-n">15</span><div><b>Flyback diode D3</b> — carries the current of a fan, pump or solenoid when the output turns off.</div></li>
    <li id="tour-16"><span class="xb-n">16</span><div><b>Bias converter</b> — the LT8330 and its two coils, making the 5.13&nbsp;V rail for the load side from the supply.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways. The XT30s are fitted as delivered; the gold pads above each are for the screw terminal or pin row you can fit instead. All solder links, the overvoltage lamp's TL431, the reverse lamp's blinker and the load clamp are on the underside. The two pairs of holes below SUPPLY and LOAD take cable ties.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### CTRL IN: three-pin command header

The white three-pin Molex KK header printed **CTRL IN**, at the top left. Use it when the command comes from a single wire pair rather than a ribbon cable, for example from a hardware-PWM pin ([example 7](#config-pwm)) or from a [screw-terminal breakout](#fan-out); move [JP1](#options) first.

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
{% include _includes/extension-chain-figure.html id="xb-ssm-chain" board="small MOSFET advanced output" in_label="Y IN" chain_label="Y CHAIN" lane1="3.3 V, 5 V and ground (pins 1, 2, 10)" s1="direct" lane2="Y IN 4 to 9, through JP4 to JP9" s2="closed" lane3="Y IN 3: this board's command, used here" s3="open" caption="Pin 3 stops on this board. Pins 4 to 9 continue through their closed links and leave one pin lower, on Y CHAIN pins 3 to 8, so the next board's command is again on pin 3." %}
{:/nomarkdown}

| Board in the chain | Its command comes from controller socket pin | GF socket on Prime: pin name |
| --- | --- | --- |
| First (plugged into the controller) | 3 | `PB1` |
| Second | 4 | `PJ4` |
| Third | 5 | `PA4` |
| Fourth | 6 | `PG0` |
| Fifth | 7 | `PJ3` |
| Sixth | 8 | `PG1` |
| Seventh | 9 | `PJ2` |

On socket GF all seven are ordinary outputs, so every board in the chain uses `sigmadeltapwm` or `digital`. On sockets GC and GD, pins 6 to 9 are hardware-PWM pins (`PWM2_1` to `PWM2_4` on GC, `PWM1_1` to `PWM1_4` on GD), so the fourth to seventh board of a chain on those sockets can use `hwpwm`. Pin names are from the [V2 pin list](https://github.com/Smoothieware/SmoothieV2/blob/master/pins.md).

### Supply and load connectors {#connectors}

Each side has three connectors for the same two contacts: an XT30 socket (fitted), and above it the pads of a 5&nbsp;mm two-way screw terminal and, behind that, a two-pin 2.54&nbsp;mm row in the same order. Use one connector per side. The printed **-** and **+** marks are next to each contact. **Mind the order:** on the XT30s **-** is the upper contact; on the screw terminals and the pin rows **+** is the upper contact.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Connector</th><th>Where</th><th>Upper contact</th><th>Lower contact</th><th>Rated</th></tr></thead>
  <tbody>
    <tr><td>J4, XT30PW-M (male), fitted</td><td>Left edge, printed SUPPLY 5-24V</td><td><span class="xb-pill xb-p-gnd">-</span> supply negative</td><td><span class="xb-pill xb-p-12v">+</span> supply positive</td><td>15&nbsp;A connector</td></tr>
    <tr><td>J6, 5&nbsp;mm screw terminal</td><td>Left edge, above J4</td><td><span class="xb-pill xb-p-12v">+</span> supply positive</td><td><span class="xb-pill xb-p-gnd">-</span> supply negative</td><td>17.5&nbsp;A connector</td></tr>
    <tr><td>J6H, 2.54&nbsp;mm two-pin row</td><td>Behind J6, printed ROW 2.2A MAX</td><td><span class="xb-pill xb-p-12v">+</span> supply positive</td><td><span class="xb-pill xb-p-gnd">-</span> supply negative</td><td>2.2&nbsp;A with R8 = 7.15&nbsp;k&Omega; (pin about 3&nbsp;A)</td></tr>
    <tr><td>J5, XT30PW-F (female), fitted</td><td>Right edge, printed LOAD 3.5A</td><td><span class="xb-pill xb-p-sig">-</span> load negative, switched</td><td><span class="xb-pill xb-p-12v">+</span> load positive, always live</td><td>15&nbsp;A connector</td></tr>
    <tr><td>J7, 5&nbsp;mm screw terminal</td><td>Right edge, above J5</td><td><span class="xb-pill xb-p-12v">+</span> load positive, always live</td><td><span class="xb-pill xb-p-sig">-</span> load negative, switched</td><td>17.5&nbsp;A connector</td></tr>
    <tr><td>J7H, 2.54&nbsp;mm two-pin row</td><td>Behind J7, printed ROW 2.2A MAX</td><td><span class="xb-pill xb-p-12v">+</span> load positive, always live</td><td><span class="xb-pill xb-p-sig">-</span> load negative, switched</td><td>2.2&nbsp;A with R8 = 7.15&nbsp;k&Omega; (pin about 3&nbsp;A)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The board itself is good for 3.5&nbsp;A on any of these. **The 2.54&nbsp;mm rows are not**: a 2.54&nbsp;mm header pin carries about 3&nbsp;A, and many crimp housings that plug onto it are rated lower. A board built with the rows instead of the XT30s or screw terminals has its current-limit resistor **R8 changed from 4.42&nbsp;k&Omega; to 7.15&nbsp;k&Omega;** (1&nbsp;%), which lowers the electronic fuse's limit to 2.52&nbsp;A (simulated), so the fuse, not the pin, limits the current. Run at most 2.2&nbsp;A through a row, less if your housing is rated lower.

The XT30 genders follow the usual rule that the side delivering power has the female contact: the supply cable carries a female XT30 plug, the load cable a male one. The screw terminals' wire openings and the XT30 openings face out of the side edges.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>Smoothieboard V2</b><span>Running Smoothieware V2, with a free Gadgeteer type-Y socket (GF on Prime in the examples) or any free GPIO pin for the three-pin header.</span></div>
  <div class="xb-card"><b>A cable for the command</b><span>A 10-way Gadgeteer ribbon cable, or a Molex KK 254 three-way housing with two wires.</span></div>
  <div class="xb-card"><b>A 5 to 24 V DC supply</b><span>Matching your load's voltage and able to deliver its current. A 5&nbsp;A fuse in its positive wire.</span></div>
  <div class="xb-card"><b>Wire and plugs</b><span>0.75 to 1.5&nbsp;mm² (18 to 16&nbsp;AWG) wire; XT30 plugs (female for the supply, male for the load), or ferrules for the screw terminals.</span></div>
  <div class="xb-card"><b>Your load</b><span>A fan, solenoid valve, LED strip, air pump or heater cartridge of up to 3.5&nbsp;A at the supply voltage.</span></div>
  <div class="xb-card"><b>A multimeter</b><span>To check polarity and the output before the real load is connected.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

These steps take you from an unconnected board to a fan switching from G-code. The figure shows the finished wiring.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Fan wiring">
  <svg viewBox="0 0 1200 800" role="img" aria-labelledby="xb-ssm-fan-t"><title id="xb-ssm-fan-t">Fan wiring: a ribbon cable joins header G_F of a Smoothieboard V2 Prime to the Y IN socket. A 24 volt supply feeds the board through an XT30 plug on the left edge: minus V to the upper contact, plus V through a fuse to the lower contact. A 24 volt fan is plugged into the right edge through an XT30 plug: black wire to the upper, minus contact, red wire to the lower, plus contact.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="60.0" width="340.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-diagram.png" x="420.0" y="40.0" width="440.0" height="440.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="10.0" y="590.0" width="330.0" height="177.9"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/equipment/dc-axial-fan-generic.png" x="945.0" y="300.0" width="240.0" height="210.0"/><path d="M172.5 245.6 L340.0 245.6 L340.0 20.0 L611.6 20.0 L611.6 53.8" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M172.5 245.6 L340.0 245.6 L340.0 20.0 L611.6 20.0 L611.6 53.8" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><rect x="397.1" y="258.5" width="30" height="53.5" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M401.1 285.2H423.1" stroke="#b8961a" stroke-width="1.5"/><path d="M397.1 267.5 L370.0 267.5 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M397.1 267.5 L370.0 267.5 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="397.1" cy="267.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="117.6" cy="745.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M397.1 302.9 L385.0 302.9 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M397.1 302.9 L385.0 302.9 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="397.1" cy="302.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="199.4" cy="745.5" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><rect x="376" y="455" width="18" height="40" rx="4" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><path d="M385 463V487" stroke="#8a6d1e" stroke-width="2"/><rect x="852.9" y="258.5" width="30" height="53.5" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M856.9 285.2H878.9" stroke="#b8961a" stroke-width="1.5"/><path d="M882.9 267.5 L925.0 267.5 L925.0 465.0 L950.0 465.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M882.9 267.5 L925.0 267.5 L925.0 465.0 L950.0 465.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="882.9" cy="267.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="950.0" cy="465.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M882.9 302.9 L905.0 302.9 L905.0 480.0 L950.0 480.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M882.9 302.9 L905.0 302.9 L905.0 480.0 L950.0 480.0" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="882.9" cy="302.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="950.0" cy="480.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><text x="330" y="14" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="368" y="481" font-size="17" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5 A fuse</text><text x="352" y="700" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="1065" y="538" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V fan</text><text x="1065" y="562" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">black -, red +</text><text x="175" y="440" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="640" y="506" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">XT30 plugs on the supply and the load</text></svg>
  </div>
  <figcaption>A 24&nbsp;V fan: ribbon from header G_F to Y IN, the supply into the left XT30 (fuse in the positive wire), the fan into the right XT30. On both XT30s the negative contact is the upper one; the fan&rsquo;s two wires end in one plug.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Turn the power off and choose the command input</h3>
    <p>Turn the power off. As delivered, the board takes its command from <b>Y IN</b>. To use the three-pin <b>CTRL IN</b> header instead, set <a href="#options">JP1</a> on the back for it first.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the command</h3>
    <p>Plug a type-Y ribbon from the Prime's <b>GF</b> socket into <b>Y IN</b>. For the three-pin harness instead, wire controller ground to pin 1 and the command to pin 3, and leave pin 2 empty.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the supply and a test load</h3>
    <p>Put a 5&nbsp;A fuse in the supply's positive wire, then plug the supply into <b>J4</b> (left edge) and the fan into <b>J5</b> (right edge). On both XT30s the negative contact is the upper one. Keep the controller ground separate from the supply's negative so the isolation stays in place. For the first test, a current-limited bench supply is safest.</p>
  </li>
  <li class="xb-step">
    <h3>Configure the output</h3>
    <p>Add the <a href="#config-fan">fan example</a> to the configuration on the SD card, then restart.</p>
  </li>
  <li class="xb-step">
    <h3>Turn the supply on and watch the lamps</h3>
    <p class="xb-expect"><b>You should see:</b> yellow <b>PWR</b> and green <b>BIAS</b> lit, blue <b>CMD</b> dark, the three red lamps under <b>FAULT</b> dark.</p>
    <p>A red lamp means the board found a problem: see <a href="#lights">the lamps</a>.</p>
  </li>
  <li class="xb-step">
    <h3>Switch the fan</h3>
    <p>From the console send:</p>
    <pre><code>M106 S128</code></pre>
    <p class="xb-expect"><b>You should see:</b> blue CMD lit (it flickers with the PWM) and the fan running at about half speed.</p>
    <p>Send <code>M107</code>: CMD goes dark and the fan stops.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the real load</h3>
    <p>Turn the supply off, then follow <a href="#wiring">Wiring the supply and the load</a> and pick your <a href="#configuration">configuration example</a>.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Every example below was checked against the Smoothieware V2 source (`Switch.cpp`, `TemperatureSwitch.cpp`, `TemperatureControl.cpp`, `Thermistor.cpp`, `SigmaDeltaPwm.cpp`, `Pwm.cpp`, `main.cpp`) and the V2 [pin list](https://github.com/Smoothieware/SmoothieV2/blob/master/pins.md). Through **Y IN** the board takes its command from **pin 3** of the Gadgeteer socket it is plugged into. On Smoothieboard V2 Prime, pin 3 of socket **GF** is `PB1`, which the examples use; pin 3 of the other sockets is `PJ6` (GA), `PD9` (GB), `PD14` (GC), `PE7` (GD), `PE8` (GE), `PH2` (GG), `PC3` (GH) and `PF10` (GI). A second board in a [chain](#chaining) is driven by pin 4 of the same socket, the third by pin 5, and so on. Pin 3 is an ordinary output on every socket, not a hardware-PWM pin, so use `sigmadeltapwm` (software PWM, works on any pin) or `digital` there.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>A fan at a speed set from G-code</td><td><a href="/switch">Switch</a>, software PWM</td><td><a href="#config-fan">1</a></td></tr>
    <tr><td>A fan that starts by itself when the hot end gets hot</td><td><a href="/temperatureswitch">Temperature switch</a> and Switch</td><td><a href="#config-autofan">2</a></td></tr>
    <tr><td>A solenoid or valve on or off</td><td><a href="/switch">Switch</a>, on/off</td><td><a href="#config-solenoid">3</a></td></tr>
    <tr><td>Machine or enclosure lights that stay on through a halt</td><td><a href="/switch">Switch</a>, on/off</td><td><a href="#config-light">4</a></td></tr>
    <tr><td>Laser air assist on M8 and M9</td><td><a href="/switch">Switch</a>, on/off</td><td><a href="#config-air">5</a></td></tr>
    <tr><td>A small heater held at a temperature</td><td><a href="/temperaturecontrol">Temperature control</a></td><td><a href="#config-heater">6</a></td></tr>
    <tr><td>A different PWM frequency</td><td>Hardware PWM through CTRL IN</td><td><a href="#config-pwm">7</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### 1. A fan at a set speed (switch module) {#config-fan}

```ini
[switch]
fan.enable            = true
fan.input_on_command  = M106
fan.input_off_command = M107
fan.output_pin        = PB1            # GF pin 3: this board's command
fan.output_type       = sigmadeltapwm  # software PWM, any pin
fan.max_pwm           = 255
```

`M106 S128` runs the fan at about half speed, `M107` stops it, `M106` with no `S` runs it at full speed. A brushless fan with its own controller and a tachometer wire may not like a pulsed supply: use `digital` for those and run them on or off.

The wiring for this example is the figure in [Get started](#get-started).

### 2. A fan that starts by itself (temperature switch module) {#config-autofan}

Uses the switch named `fan` from example 1 and turns it on while the hot end (designator `T`) is above 50 °C.

```ini
[temperature switch]
hotendfan.enable         = true
hotendfan.designator     = T     # the temperature controller to watch
hotendfan.switch         = fan   # the switch entry to turn on
hotendfan.threshold_temp = 50
hotendfan.heatup_poll    = 15    # seconds between checks while heating
hotendfan.cooldown_poll  = 60    # seconds between checks while cooling
```

### 3. A solenoid or valve (switch module) {#config-solenoid}

```ini
[switch]
valve.enable            = true
valve.input_on_command  = M64
valve.input_off_command = M65
valve.subcode           = 1        # M64.1 / M65.1, so several switches can share M64
valve.output_pin        = PB1      # GF pin 3: this board's command
valve.output_type       = digital
valve.startup_state     = false
valve.halt_set_to       = false    # closed when the machine halts
```

`M64.1` opens it and `M65.1` closes it. The board's flyback diode takes the coil current at turn-off, so the coil needs no diode of its own; a 24&nbsp;V coil of 1&nbsp;A or so is well inside the rating.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Solenoid valve wiring">
  <svg viewBox="0 0 1200 800" role="img" aria-labelledby="xb-ssm-valve-t"><title id="xb-ssm-valve-t">Solenoid valve wiring: ribbon from G_F to Y IN, A 24 volt supply feeds the board through an XT30 plug on the left edge: minus V to the upper contact, plus V through a fuse to the lower contact. A 24 volt solenoid valve coil is plugged into the right edge through an XT30 plug; the coil has no polarity.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="60.0" width="340.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-diagram.png" x="420.0" y="40.0" width="440.0" height="440.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="10.0" y="590.0" width="330.0" height="177.9"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/equipment/dc-solenoid-valve-generic.png" x="945.0" y="330.0" width="240.0" height="144.0"/><path d="M172.5 245.6 L340.0 245.6 L340.0 20.0 L611.6 20.0 L611.6 53.8" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M172.5 245.6 L340.0 245.6 L340.0 20.0 L611.6 20.0 L611.6 53.8" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><rect x="397.1" y="258.5" width="30" height="53.5" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M401.1 285.2H423.1" stroke="#b8961a" stroke-width="1.5"/><path d="M397.1 267.5 L370.0 267.5 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M397.1 267.5 L370.0 267.5 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="397.1" cy="267.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="117.6" cy="745.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M397.1 302.9 L385.0 302.9 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M397.1 302.9 L385.0 302.9 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="397.1" cy="302.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="199.4" cy="745.5" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><rect x="376" y="455" width="18" height="40" rx="4" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><path d="M385 463V487" stroke="#8a6d1e" stroke-width="2"/><rect x="852.9" y="258.5" width="30" height="53.5" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M856.9 285.2H878.9" stroke="#b8961a" stroke-width="1.5"/><path d="M882.9 267.5 L925.0 267.5 L925.0 363.6 L952.2 363.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M882.9 267.5 L925.0 267.5 L925.0 363.6 L952.2 363.6" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="882.9" cy="267.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="952.2" cy="363.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M882.9 302.9 L905.0 302.9 L905.0 378.0 L952.2 378.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M882.9 302.9 L905.0 302.9 L905.0 378.0 L952.2 378.0" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="882.9" cy="302.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="952.2" cy="378.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><text x="330" y="14" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="368" y="481" font-size="17" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5 A fuse</text><text x="352" y="700" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="1065" y="502" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V solenoid valve</text><text x="1065" y="526" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">coil: no polarity</text><text x="175" y="440" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="640" y="506" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">XT30 plugs on the supply and the load</text></svg>
  </div>
  <figcaption>A 24&nbsp;V solenoid valve. The coil has no polarity: either wire on either contact. The board&rsquo;s flyback diode takes the coil current at switch-off.</figcaption>
</figure>
{:/nomarkdown}

### 4. Lights that stay on through a halt (switch module) {#config-light}

```ini
[switch]
light.enable            = true
light.input_on_command  = M64
light.input_off_command = M65
light.subcode           = 2        # M64.2 / M65.2
light.output_pin        = PB1      # GF pin 3: this board's command
light.output_type       = digital
light.startup_state     = true     # on at power-up
light.ignore_on_halt    = true     # a halt leaves the light as it is
```

`ignore_on_halt` keeps the work light on when the machine halts, so you can see what happened. For a dimmable strip use `sigmadeltapwm` as in example 1; with `digital` the light is only on or off.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Light wiring">
  <svg viewBox="0 0 1200 800" role="img" aria-labelledby="xb-ssm-light-t"><title id="xb-ssm-light-t">Light wiring: ribbon from G_F to Y IN, A 24 volt supply feeds the board through an XT30 plug on the left edge: minus V to the upper contact, plus V through a fuse to the lower contact. A 24 volt LED strip is plugged into the right edge through an XT30 plug: black to the upper, minus contact, red to the lower, plus contact.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="60.0" width="340.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-diagram.png" x="420.0" y="40.0" width="440.0" height="440.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="10.0" y="590.0" width="330.0" height="177.9"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/equipment/dc-led-strip-generic.png" x="945.0" y="380.0" width="240.0" height="60.0"/><path d="M172.5 245.6 L340.0 245.6 L340.0 20.0 L611.6 20.0 L611.6 53.8" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M172.5 245.6 L340.0 245.6 L340.0 20.0 L611.6 20.0 L611.6 53.8" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><rect x="397.1" y="258.5" width="30" height="53.5" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M401.1 285.2H423.1" stroke="#b8961a" stroke-width="1.5"/><path d="M397.1 267.5 L370.0 267.5 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M397.1 267.5 L370.0 267.5 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="397.1" cy="267.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="117.6" cy="745.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M397.1 302.9 L385.0 302.9 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M397.1 302.9 L385.0 302.9 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="397.1" cy="302.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="199.4" cy="745.5" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><rect x="376" y="455" width="18" height="40" rx="4" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><path d="M385 463V487" stroke="#8a6d1e" stroke-width="2"/><rect x="852.9" y="258.5" width="30" height="53.5" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M856.9 285.2H878.9" stroke="#b8961a" stroke-width="1.5"/><path d="M882.9 267.5 L925.0 267.5 L925.0 404.0 L949.0 404.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M882.9 267.5 L925.0 267.5 L925.0 404.0 L949.0 404.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="882.9" cy="267.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="949.0" cy="404.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M882.9 302.9 L905.0 302.9 L905.0 416.0 L949.0 416.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M882.9 302.9 L905.0 302.9 L905.0 416.0 L949.0 416.0" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="882.9" cy="302.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="949.0" cy="416.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><text x="330" y="14" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="368" y="481" font-size="17" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5 A fuse</text><text x="352" y="700" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="1065" y="468" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V LED strip</text><text x="1065" y="492" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">black -, red +</text><text x="175" y="440" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="640" y="506" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">XT30 plugs on the supply and the load</text></svg>
  </div>
  <figcaption>A 24&nbsp;V LED strip as a machine or enclosure light. Use a strip made for 24&nbsp;V (or a 12&nbsp;V strip with a 12&nbsp;V supply); the board switches the supply voltage, it does not regulate it.</figcaption>
</figure>
{:/nomarkdown}

### 5. Laser air assist (switch module) {#config-air}

Smoothieware V2 has no air-assist setting in its laser module, and no other module answers `M7`, `M8` or `M9`, so a switch on `M8` / `M9` (the usual coolant codes that most laser software emits for air) does the job.

```ini
[switch]
air.enable            = true
air.input_on_command  = M8
air.input_off_command = M9
air.output_pin        = PB1      # GF pin 3: this board's command
air.output_type       = digital
air.startup_state     = false
air.halt_set_to       = false    # air stops when the machine halts
```

A 12&nbsp;V or 24&nbsp;V diaphragm air pump of up to about 80&nbsp;W at 24&nbsp;V (40&nbsp;W at 12&nbsp;V), or a solenoid valve on a compressed-air line, fits within the board's 3.5&nbsp;A. A pump motor draws two to three times its running current for a moment at start. The electronic fuse holds the current at its limit (3.75 to 4.4&nbsp;A) for up to about 162&nbsp;ms, which covers a normal start; a stalled pump keeps it at the limit, so the fuse turns the output off and tries again about 0.65&nbsp;s later, over and over, with the red TRIP lamp lit.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Air assist wiring">
  <svg viewBox="0 0 1200 800" role="img" aria-labelledby="xb-ssm-air-t"><title id="xb-ssm-air-t">Air assist wiring: ribbon from G_F to Y IN, A 24 volt supply feeds the board through an XT30 plug on the left edge: minus V to the upper contact, plus V through a fuse to the lower contact. A 24 volt diaphragm air pump is plugged into the right edge through an XT30 plug: black to the upper, minus contact, red to the lower, plus contact.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="60.0" width="340.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-diagram.png" x="420.0" y="40.0" width="440.0" height="440.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="10.0" y="590.0" width="330.0" height="177.9"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/equipment/dc-air-pump-generic.png" x="945.0" y="330.0" width="240.0" height="130.4"/><path d="M172.5 245.6 L340.0 245.6 L340.0 20.0 L611.6 20.0 L611.6 53.8" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M172.5 245.6 L340.0 245.6 L340.0 20.0 L611.6 20.0 L611.6 53.8" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><rect x="397.1" y="258.5" width="30" height="53.5" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M401.1 285.2H423.1" stroke="#b8961a" stroke-width="1.5"/><path d="M397.1 267.5 L370.0 267.5 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M397.1 267.5 L370.0 267.5 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="397.1" cy="267.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="117.6" cy="745.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M397.1 302.9 L385.0 302.9 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M397.1 302.9 L385.0 302.9 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="397.1" cy="302.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="199.4" cy="745.5" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><rect x="376" y="455" width="18" height="40" rx="4" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><path d="M385 463V487" stroke="#8a6d1e" stroke-width="2"/><rect x="852.9" y="258.5" width="30" height="53.5" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M856.9 285.2H878.9" stroke="#b8961a" stroke-width="1.5"/><path d="M882.9 267.5 L925.0 267.5 L925.0 397.8 L952.8 397.8" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M882.9 267.5 L925.0 267.5 L925.0 397.8 L952.8 397.8" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="882.9" cy="267.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="952.8" cy="397.8" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M882.9 302.9 L905.0 302.9 L905.0 413.5 L952.8 413.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M882.9 302.9 L905.0 302.9 L905.0 413.5 L952.8 413.5" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="882.9" cy="302.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="952.8" cy="413.5" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><text x="330" y="14" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="368" y="481" font-size="17" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5 A fuse</text><text x="352" y="700" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="1065" y="488" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V air pump</text><text x="1065" y="512" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">black -, red +</text><text x="175" y="440" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="640" y="506" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">XT30 plugs on the supply and the load</text></svg>
  </div>
  <figcaption>Laser air assist with a 24&nbsp;V diaphragm pump. For compressed air, wire a 24&nbsp;V solenoid valve the same way instead.</figcaption>
</figure>
{:/nomarkdown}

### 6. A small heater (temperature control module) {#config-heater}

A second, hot-end-style heater controller. Tool id 0 makes it answer `M104` and `M109` like a hot end; give a chamber or glue-pot heater a free tool id and its own designator instead.

```ini
[temperature control]
hotend.enable         = true
hotend.heater_pin     = PB1        # GF pin 3: this board's command
hotend.thermistor_pin = ADC1_1
hotend.thermistor     = Semitec    # 104GT-2, common in cartridge hot ends
hotend.designator     = T
hotend.tool_id        = 0
hotend.max_temp       = 280        # the firmware halts above this
```

A 24 V 40 W cartridge draws 1.7 A; a 24 V 60 W cartridge 2.5 A. Heated beds draw more than this board's 3.5&nbsp;A: use the [large MOSFET board](/extensions/single-channel-large-mosfet-output) for those.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Heater wiring">
  <svg viewBox="0 0 1200 800" role="img" aria-labelledby="xb-ssm-heater-t"><title id="xb-ssm-heater-t">Heater wiring: ribbon from G_F to Y IN, A 24 volt supply feeds the board through an XT30 plug on the left edge: minus V to the upper contact, plus V through a fuse to the lower contact. A 24 volt 40 watt heater cartridge is plugged into the right edge through an XT30 plug; a heater has no polarity. Its thermistor goes to a thermistor input of the Prime, not drawn.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="60.0" width="340.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-diagram.png" x="420.0" y="40.0" width="440.0" height="440.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="10.0" y="590.0" width="330.0" height="177.9"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/equipment/heater-cartridge-generic.png" x="945.0" y="380.0" width="240.0" height="64.0"/><path d="M172.5 245.6 L340.0 245.6 L340.0 20.0 L611.6 20.0 L611.6 53.8" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M172.5 245.6 L340.0 245.6 L340.0 20.0 L611.6 20.0 L611.6 53.8" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><rect x="397.1" y="258.5" width="30" height="53.5" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M401.1 285.2H423.1" stroke="#b8961a" stroke-width="1.5"/><path d="M397.1 267.5 L370.0 267.5 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M397.1 267.5 L370.0 267.5 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="397.1" cy="267.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="117.6" cy="745.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M397.1 302.9 L385.0 302.9 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M397.1 302.9 L385.0 302.9 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="397.1" cy="302.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="199.4" cy="745.5" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><rect x="376" y="455" width="18" height="40" rx="4" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><path d="M385 463V487" stroke="#8a6d1e" stroke-width="2"/><rect x="852.9" y="258.5" width="30" height="53.5" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M856.9 285.2H878.9" stroke="#b8961a" stroke-width="1.5"/><path d="M882.9 267.5 L925.0 267.5 L925.0 401.3 L953.0 401.3" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M882.9 267.5 L925.0 267.5 L925.0 401.3 L953.0 401.3" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="882.9" cy="267.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="953.0" cy="401.3" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M882.9 302.9 L905.0 302.9 L905.0 417.3 L953.0 417.3" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M882.9 302.9 L905.0 302.9 L905.0 417.3 L953.0 417.3" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="882.9" cy="302.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="953.0" cy="417.3" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><text x="330" y="14" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="368" y="481" font-size="17" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5 A fuse</text><text x="352" y="700" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="1065" y="472" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V 40 W heater cartridge</text><text x="1065" y="496" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">no polarity</text><text x="175" y="440" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="640" y="506" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">XT30 plugs on the supply and the load</text></svg>
  </div>
  <figcaption>A 24&nbsp;V 40&nbsp;W heater cartridge (1.7&nbsp;A). A heater has no polarity. Its thermistor goes to the Prime&rsquo;s thermistor input T1 (<code>ADC1_1</code>), not to this board.</figcaption>
</figure>
{:/nomarkdown}

### 7. PWM frequency {#config-pwm}

`sigmadeltapwm` has no frequency setting. The firmware updates every software-PWM output 2000 times a second, and the sigma-delta pattern switches the output at most once per update, so the output switches at up to 1 kHz (at half power) and less often near 0 % and 100 %. That suits fans, heaters and lights.

For a fixed, higher frequency, wire the three-pin **CTRL IN** header (selected with JP1) to a hardware-PWM pin instead of using the Gadgeteer socket's pin 3. On Prime those are pins 6 to 9 of sockets **GC** (`PWM2_1` to `PWM2_4`) and **GD** (`PWM1_1` to `PWM1_4`). The frequency is set per timer, shared by its four channels, with a default of 10 kHz:

```ini
[pwm1]
frequency = 25000        # Hz, shared by PWM1_1 to PWM1_4 (default 10000)

[switch]
fan.enable            = true
fan.input_on_command  = M106
fan.input_off_command = M107
fan.output_pin        = PWM1_1     # GD pin 6
fan.output_type       = hwpwm
fan.default_on_value  = 100        # percent for M106 with no S
```

With `hwpwm`, `S` is a duty cycle in percent (0 to 100), not 0 to 255. The optocoupler and gate driver switch in well under a microsecond, so they do not limit the frequency; switching losses in the transistor and the flyback diode rise with frequency, so keep a full-current load at 10&nbsp;kHz or below. Higher frequencies are not checked or measured.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Hardware PWM wiring">
  <svg viewBox="0 0 1200 800" role="img" aria-labelledby="xb-ssm-pwm-t"><title id="xb-ssm-pwm-t">Hardware PWM wiring: two wires join header G_D of a Smoothieboard V2 Prime to the three-pin CTRL IN header: G_D pin 6 to CTRL IN pin 3, G_D pin 10 (ground) to CTRL IN pin 1. A 24 volt supply feeds the board through an XT30 plug on the left edge: minus V to the upper contact, plus V through a fuse to the lower contact. A 24 volt fan is plugged into the right edge through an XT30 plug.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="60.0" width="340.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-diagram.png" x="420.0" y="40.0" width="440.0" height="440.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="10.0" y="590.0" width="330.0" height="177.9"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/equipment/dc-axial-fan-generic.png" x="945.0" y="300.0" width="240.0" height="210.0"/><path d="M178.5 195.0 L178.5 30.0 L506.9 30.0 L506.9 73.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M178.5 195.0 L178.5 30.0 L506.9 30.0 L506.9 73.0" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><circle cx="178.5" cy="195.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="506.9" cy="73.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><path d="M172.5 195.0 L172.5 14.0 L543.0 14.0 L543.0 73.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M172.5 195.0 L172.5 14.0 L543.0 14.0 L543.0 73.0" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><circle cx="172.5" cy="195.0" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="543.0" cy="73.0" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><rect x="397.1" y="258.5" width="30" height="53.5" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M401.1 285.2H423.1" stroke="#b8961a" stroke-width="1.5"/><path d="M397.1 267.5 L370.0 267.5 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M397.1 267.5 L370.0 267.5 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="397.1" cy="267.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="117.6" cy="745.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M397.1 302.9 L385.0 302.9 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M397.1 302.9 L385.0 302.9 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="397.1" cy="302.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="199.4" cy="745.5" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><rect x="376" y="455" width="18" height="40" rx="4" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><path d="M385 463V487" stroke="#8a6d1e" stroke-width="2"/><rect x="852.9" y="258.5" width="30" height="53.5" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M856.9 285.2H878.9" stroke="#b8961a" stroke-width="1.5"/><path d="M882.9 267.5 L925.0 267.5 L925.0 465.0 L950.0 465.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M882.9 267.5 L925.0 267.5 L925.0 465.0 L950.0 465.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="882.9" cy="267.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="950.0" cy="465.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M882.9 302.9 L905.0 302.9 L905.0 480.0 L950.0 480.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M882.9 302.9 L905.0 302.9 L905.0 480.0 L950.0 480.0" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="882.9" cy="302.9" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="950.0" cy="480.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><text x="175" y="470" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_D pin 6 to CTRL IN 3</text><text x="175" y="492" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_D pin 10 (GND) to CTRL IN 1</text><text x="368" y="481" font-size="17" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5 A fuse</text><text x="352" y="700" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="1065" y="538" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V fan</text><text x="1065" y="562" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">black -, red +</text><text x="175" y="440" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="640" y="506" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">XT30 plugs on the supply and the load</text></svg>
  </div>
  <figcaption>Hardware PWM through CTRL IN: G_D pin 6 (<code>PWM1_1</code>) to CTRL IN pin 3, G_D pin 10 (ground) to CTRL IN pin 1, with JP1 set to CTRL IN. Supply and fan as in the fan example.</figcaption>
</figure>
{:/nomarkdown}

## Several boards on one port {#fan-out}

A Gadgeteer socket has seven command pins (3 to 9). Two ways to drive several of these boards from one socket:

- **Ribbon chain.** Plug the next board's Y IN into this board's Y CHAIN. Each board takes pin 3 of its Y IN and passes the rest on, one pin lower; see [Y IN and Y CHAIN](#chaining) for the pin each board ends up on.
- **Breakout.** Plug the socket into a [raw-pins screw-terminal breakout](/extensions/raw-pins-screw-terminal-breakout) and run a two-wire cable from each terminal to one board's CTRL IN. The boards can then sit wherever their loads are, and the order does not matter.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="One port, three boards">
  <svg viewBox="0 0 1200 850" role="img" aria-labelledby="xb-ssm-fan-out-t"><title id="xb-ssm-fan-out-t">One ten-pin port G_F of a Smoothieboard V2 Prime goes by ribbon cable to the Y IN socket of a screw-terminal breakout. Terminals P3, P4 and P5 each carry the command wire of one small MOSFET output board, to pin 3 of its CTRL IN header. The ground wires of the three boards are joined in a splice connector and go to the GND terminal; each goes to pin 1 of a CTRL IN header.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="30.0" width="300.0" height="300.0"/><image href="https://assets.smoothieware.org/images/extensions/raw-pins-screw-terminal-breakout/v24/raw-pins-screw-terminal-breakout-diagram.webp" x="340.0" y="40.0" width="420.0" height="297.6"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-diagram.png" x="20.0" y="470.0" width="340.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-diagram.png" x="430.0" y="470.0" width="340.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-diagram.png" x="840.0" y="470.0" width="340.0" height="340.0"/><path d="M153.4 193.8 L322.0 193.8 L322.0 16.0 L437.0 16.0 L437.0 76.3" fill="none" stroke="#0d0f12" stroke-width="14" stroke-linejoin="round"/><path d="M153.4 193.8 L322.0 193.8 L322.0 16.0 L437.0 16.0 L437.0 76.3" fill="none" stroke="#a3a3a3" stroke-width="10" stroke-linejoin="round"/><path d="M687.8 279.4 L687.8 452.0 L907.2 452.0 L907.2 495.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M687.8 279.4 L687.8 452.0 L907.2 452.0 L907.2 495.5" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><circle cx="687.8" cy="279.4" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="907.2" cy="495.5" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><path d="M87.2 452.0 L87.2 495.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M87.2 452.0 L87.2 495.5" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><circle cx="87.2" cy="452.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="87.2" cy="495.5" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><path d="M497.2 452.0 L497.2 495.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M497.2 452.0 L497.2 495.5" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><circle cx="497.2" cy="452.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="497.2" cy="495.5" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><path d="M87.2 452.0 L907.2 452.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M87.2 452.0 L907.2 452.0" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><circle cx="87.2" cy="452.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="907.2" cy="452.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><rect x="675.8" y="440" width="24" height="24" rx="4" fill="#ff9f43" stroke="#7a4a12"/><path d="M473.4 279.4 L473.4 372.0 L115.0 372.0 L115.0 495.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M473.4 279.4 L473.4 372.0 L115.0 372.0 L115.0 495.5" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><circle cx="473.4" cy="279.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="115.0" cy="495.5" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><path d="M504.0 279.4 L504.0 394.0 L525.0 394.0 L525.0 495.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M504.0 279.4 L504.0 394.0 L525.0 394.0 L525.0 495.5" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><circle cx="504.0" cy="279.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="525.0" cy="495.5" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><path d="M534.7 279.4 L534.7 416.0 L935.0 416.0 L935.0 495.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M534.7 279.4 L534.7 416.0 L935.0 416.0 L935.0 495.5" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><circle cx="534.7" cy="279.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="935.0" cy="495.5" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><text x="160" y="352" font-size="18" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="314" y="12" font-size="16" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="708" y="436" font-size="15" text-anchor="start" fill="#ff9f43" stroke="#0d0f12" stroke-width="4" paint-order="stroke">splice: one wire in, three out</text><text x="190" y="836" font-size="16" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">board 1: P3 to CTRL IN 3, GND to CTRL IN 1</text><text x="600" y="836" font-size="16" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">board 2: P4 to CTRL IN 3, GND to CTRL IN 1</text><text x="1010" y="836" font-size="16" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">board 3: P5 to CTRL IN 3, GND to CTRL IN 1</text></svg>
  </div>
  <figcaption>Three boards from one port through a <a href="/extensions/raw-pins-screw-terminal-breakout">screw-terminal breakout</a>. Blue: one command wire per board, from terminals P3, P4 and P5 to CTRL IN pin 3; P6 to P9 are free for four more. Grey: the three CTRL IN pin 1 wires, joined in a splice connector and taken to the GND screw. Set <a href="#options">JP1</a> on every board to CTRL IN. Each board still needs its supply and load on its XT30s, as in the <a href="#wiring">wiring examples</a>; the boards may share one supply.</figcaption>
</figure>
{:/nomarkdown}

With the breakout, the three boards in the figure are driven by `PB1`, `PJ4` and `PA4` (GF pins 3, 4 and 5). Give each its own switch entry, for example:

```ini
[switch]
fan.enable            = true
fan.input_on_command  = M106
fan.input_off_command = M107
fan.output_pin        = PB1            # GF pin 3, breakout P3: first board
fan.output_type       = sigmadeltapwm
valve.enable            = true
valve.input_on_command  = M64
valve.input_off_command = M65
valve.subcode           = 1
valve.output_pin        = PJ4          # GF pin 4, breakout P4: second board
valve.output_type       = digital
air.enable            = true
air.input_on_command  = M8
air.input_off_command = M9
air.output_pin        = PA4            # GF pin 5, breakout P5: third board
air.output_type       = digital
```

## Wiring the supply and the load {#wiring}

The [configuration examples](#configuration) each show the whole wiring for one kind of load: [fan](#get-started), [solenoid valve](#config-solenoid), [light](#config-light), [air assist](#config-air), [heater](#config-heater) and [hardware PWM](#config-pwm). The same rules apply to all of them.

- **Fuse.** One 5&nbsp;A fuse in the supply positive, close to the supply. 5&nbsp;A is above the board's current limit, so a working board never blows it; it is there for a wiring fault or a failed board. Slow-blow is fine.
- **Wire size.** 0.75&nbsp;mm² (18&nbsp;AWG) copper is enough for 3.5&nbsp;A; 1.5&nbsp;mm² (16&nbsp;AWG) is the largest the XT30 solder cups and the 5&nbsp;mm terminal are made for. These are common-practice figures for chassis wiring, not a rating of this board.
- **One connector per side.** Use the XT30, the screw terminal or the pin row, never two on the same side. With the 2.54&nbsp;mm rows keep to 2.2&nbsp;A and have R8 changed ([why](#connectors)).
- **The positive stays live.** The board switches the load's negative wire. The load's positive contact carries supply voltage whenever the supply is on, even while the load is off. Turn the supply off before touching the load wiring.
- **Inductive loads.** Fans, pumps, solenoids and small motors are fine: the flyback diode D3 takes their current when the switch opens, and a clamp across the load output catches the rest. The coil needs no diode of its own.
- **Polarity of the load.** Fans, pumps and LED strips have a black (negative) and a red (positive) wire: black to **-**, red to **+**. Solenoid coils and heaters have no polarity.
- **Strain relief.** Tie the wires down through the cable-tie holes below each connector, so a pulled cable does not lever the connector off the board.

## The lamps {#lights}

Six lamps in one line under the control connectors, all on the component side. Each has a solder link on the back, behind the lamp; cut it to keep that lamp dark, for example in a dark enclosure.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-yellow"></span>PWR</th><th><span class="xb-led xb-led-green"></span>BIAS</th><th><span class="xb-led xb-led-blue"></span>CMD</th><th><span class="xb-led xb-led-red"></span>TRIP</th><th><span class="xb-led xb-led-red"></span>OV</th><th><span class="xb-led xb-led-red"></span>REV</th></tr></thead><tbody><tr><th>Where</th><td>Lamp line, first (D8)</td><td>Second (D9)</td><td>Third (D6)</td><td>Fourth, under FAULT (D7)</td><td>Fifth, under FAULT (D13)</td><td>Sixth, under FAULT (D12)</td></tr><tr><th>Lit means</th><td>The protected supply is present: the electronic fuse is on and the load's <b>+</b> is live</td><td>The load-side 5.13&nbsp;V bias rail is up; the gate driver can work</td><td>The transistor is being driven on: the load is switched on</td><td>The electronic fuse reports a fault: overload, short circuit, too low or too high a supply, or overheating</td><td>The supply is above about 26.3&nbsp;V, too high for this board; the fuse turns off at 28.2&nbsp;V</td><td>Blinking: the supply is connected backwards. It is blocked; nothing is damaged</td></tr><tr><th>Dark means</th><td>No supply, or the fuse is off</td><td>The bias converter is not running: the output stays off</td><td>The load is off</td><td>No fault</td><td>Supply not too high</td><td>Supply the right way round</td></tr><tr><th>Normal</th><td>On</td><td>On</td><td>Follows the command</td><td>Off</td><td>Off</td><td>Off</td></tr><tr><th>Turn off by cutting</th><td>JP10</td><td>JP11</td><td>JP12</td><td>JP13</td><td>JP14</td><td>JP15</td></tr></tbody></table></div>
{:/nomarkdown}

A dark lamp can also mean its link is cut or the lamp has failed. TRIP, OV and REV are powered from before the electronic fuse, so they work even when the fuse is off.

## How it works {#how-it-works}

The command (Y IN pin 3, or CTRL IN pin 3 when JP1 is moved) lights the LED inside the ACPL-M61L optocoupler through a 499&nbsp;&Omega; resistor. The optocoupler's output is on the load side, which has its own ground and its own 5.13&nbsp;V bias rail made from the protected supply by an LT8330 converter. That output drives a UCC27517A gate driver, which turns the CSD18531Q5A power transistor Q3 on in under a microsecond (simulated). A TPS3808 supervisor keeps the driver off until the bias rail is above 4.755&nbsp;V, so a weak or starting supply can never half-drive the transistor and overheat it.

The supply's positive wire passes first through an ideal diode (the LM74700-Q1 controlling transistor Q1), which blocks a reversed supply with far less loss than a real diode, then through the TPS26630 electronic fuse. The fuse limits the current to about 4&nbsp;A, set by resistor R8; if the load keeps it at the limit for about 162&nbsp;ms it turns off and tries again after about 0.65&nbsp;s. It also turns off below 4.49&nbsp;V and above 28.2&nbsp;V. The flyback diode D3 carries the current of an inductive load (fan, pump, solenoid) when Q3 turns off, and two SMBJ26CA clamps catch voltage spikes on the supply and on the load.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 250" role="img" aria-labelledby="xb-ssm-path-t"><title id="xb-ssm-path-t">Top row: the command from Y IN pin 3 or CTRL IN pin 3, through JP1, to the optocoupler, across the isolation barrier, to the gate driver and the power transistor Q3 on the load's negative wire. Bottom row: the supply's positive wire through the ideal diode (LM74700-Q1 and Q1) and the electronic fuse (TPS26630) to the load's positive contact; the bias converter, fed from the protected supply, powers the gate driver.</title>
  <g font-size="14" font-weight="700" fill="#eaeaea" text-anchor="middle">
    <rect x="20" y="20" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="100" y="55">Command</text><text x="100" y="76" font-size="12" font-weight="400" fill="#b3b3b3">Y IN 3 or CTRL IN 3</text>
    <rect x="215" y="20" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="295" y="55">Optocoupler</text><text x="295" y="76" font-size="12" font-weight="400" fill="#b3b3b3">ACPL-M61L</text>
    <rect x="430" y="20" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="510" y="55">Gate driver</text><text x="510" y="76" font-size="12" font-weight="400" fill="#b3b3b3">UCC27517A</text>
    <rect x="625" y="20" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="705" y="55">Transistor Q3</text><text x="705" y="76" font-size="12" font-weight="400" fill="#b3b3b3">load negative to ground</text>
    <rect x="820" y="20" width="160" height="210" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="900" y="120">Load</text><text x="900" y="141" font-size="12" font-weight="400" fill="#b3b3b3">J5, J7 or J7H</text>
    <rect x="20" y="150" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="100" y="185">Supply +</text><text x="100" y="206" font-size="12" font-weight="400" fill="#b3b3b3">J4, J6 or J6H, fused</text>
    <rect x="215" y="150" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="295" y="185">Ideal diode</text><text x="295" y="206" font-size="12" font-weight="400" fill="#b3b3b3">LM74700-Q1, Q1</text>
    <rect x="430" y="150" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="510" y="185">Electronic fuse</text><text x="510" y="206" font-size="12" font-weight="400" fill="#b3b3b3">TPS26630, limit R8</text>
    <rect x="625" y="150" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="705" y="185">Bias 5.13 V</text><text x="705" y="206" font-size="12" font-weight="400" fill="#b3b3b3">LT8330, TPS3808</text>
  </g>
  <path d="M398 10V112" stroke="#ffcc33" stroke-width="2" stroke-dasharray="6 5"/><text x="404" y="124" font-size="11" fill="#ffcc33">isolation</text>
  <g stroke="#5fb3ff" stroke-width="3" fill="none"><path d="M180 60H212"/><path d="M375 60H427"/><path d="M590 60H622"/><path d="M785 60H817"/><path d="M180 190H212"/><path d="M375 190H427"/><path d="M590 190H622"/><path d="M785 190H817"/><path d="M705 150V103"/></g>
  <g fill="#5fb3ff"><path d="M206 54L215 60L206 66Z"/><path d="M421 54L430 60L421 66Z"/><path d="M616 54L625 60L616 66Z"/><path d="M811 54L820 60L811 66Z"/><path d="M206 184L215 190L206 196Z"/><path d="M421 184L430 190L421 196Z"/><path d="M616 184L625 190L616 196Z"/><path d="M811 184L820 190L811 196Z"/><path d="M699 109L705 100L711 109Z"/></g>
  </svg>
  </div>
  <figcaption>Command path along the top, power path along the bottom. Only the optocoupler crosses the dashed isolation line; everything below and to its right is on the load side. The protected supply feeds both the load's positive contact and the bias converter.</figcaption>
</figure>
{:/nomarkdown}

## Options {#options}

All solder links are on the back.

| Link or part | As delivered | Change it to |
| --- | --- | --- |
| JP1, command source | Pads 1 and 2 bridged: command from **Y IN** pin 3 | Cut the 1–2 bridge, check it is open, then bridge pads 2 and 3: command from **CTRL IN** pin 3 |
| JP4 to JP9, chain links | Closed: Y IN pins 4–9 pass on to Y CHAIN pins 3–8 | Cut one to stop that command from reaching the boards further along |
| JP10 to JP15, lamp links | Closed: lamp works | Cut to keep that lamp dark (PWR, BIAS, CMD, TRIP, OV, REV in order) |
| R8, current limit | 4.42&nbsp;k&Omega; 1&nbsp;%: limit 4.07&nbsp;A, for the XT30s or screw terminals | 7.15&nbsp;k&Omega; 1&nbsp;%: limit 2.52&nbsp;A, when the 2.54&nbsp;mm rows are used. The limit is 18&nbsp;/&nbsp;R8 in k&Omega; (TPS2663 datasheet); never go below 4.42&nbsp;k&Omega; |

Power down both sides before changing a link. Bridge only one pair of JP1. With JP1 set for CTRL IN, Y IN pin 3 is unused on this board and does not continue to Y CHAIN.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>No lamp lit</td><td>No supply, or a supply too low to run even the electronic fuse.</td><td>Measure the supply at the connector. A logic command alone gives no power to the load side.</td></tr>
    <tr><td>TRIP lit steadily, PWR dark</td><td>The supply is below about 4.5&nbsp;V: the electronic fuse reports undervoltage and stays off (datasheet behaviour; the lowest supply at which TRIP still lights is not checked).</td><td>Measure the supply at the connector under load; use a 5 to 24&nbsp;V supply that holds its voltage.</td></tr>
    <tr><td>REV blinking</td><td>The supply is connected backwards.</td><td>Turn it off and swap the two supply wires. Remember: on the XT30 <b>-</b> is upper, on the screw terminal and pin row <b>+</b> is upper.</td></tr>
    <tr><td>OV lit</td><td>The supply is above about 26.3&nbsp;V.</td><td>Use a 24&nbsp;V or lower supply. Above 28.2&nbsp;V the fuse turns off.</td></tr>
    <tr><td>TRIP lit, the load starting and stopping about once a second</td><td>The electronic fuse is at its current limit: short circuit, stalled motor, or a load above about 3.75&nbsp;A.</td><td>Turn the supply off. Check the load wiring for a short and the load's current: at 24&nbsp;V its resistance must be at least about 7&nbsp;&Omega; (3.5&nbsp;A).</td></tr>
    <tr><td>PWR lit, BIAS dark</td><td>The load-side bias converter is not running, so the output stays off.</td><td>Check the supply is at least 5&nbsp;V at the board. If it is, the board needs repair.</td></tr>
    <tr><td>CMD never lights</td><td>The command does not reach the optocoupler.</td><td>Check the configured pin is the one that reaches the selected input (pin 3 of the socket the ribbon comes from), the ribbon direction, and JP1.</td></tr>
    <tr><td>CMD lit, load off</td><td>The load wiring is open.</td><td>Measure load <b>+</b> to load <b>-</b>: it should read the supply voltage. Check the plug or screws.</td></tr>
    <tr><td>A fan hums or does not change speed</td><td>Its own electronics do not like a pulsed supply.</td><td>Use <code>output_type = digital</code> for that fan, or a fan with a separate PWM wire.</td></tr>
    <tr><td>Wrong board switches in a chain</td><td>A board was added or removed, or a chain link is cut.</td><td>Count the boards from the controller: the first uses pin 3, the second pin 4, and so on. Check JP4 to JP9.</td></tr>
    <tr><td>Pin-row connector gets warm</td><td>The current is too high for 2.54&nbsp;mm pins.</td><td>Turn off. Keep a pin-row board at 2.2&nbsp;A or less with R8 = 7.15&nbsp;k&Omega;, or use the XT30 or screw terminal.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/). Say your supply voltage, your load, how JP1 is set and which lamps are lit.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram, version 31.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-bom.csv">Parts list, as delivered (CSV)</a></td><td>Every component with its value, footprint and manufacturer part number: XT30s fitted.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-bom-terminal-5mm.csv">Parts list, screw terminals (CSV)</a></td><td>The same board built with the 5&nbsp;mm screw terminals instead of the XT30s.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-bom-header-2.54mm.csv">Parts list, pin rows (CSV)</a></td><td>The same board built with the 2.54&nbsp;mm rows, with R8 = 7.15&nbsp;k&Omega;.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-gerbers.zip">Gerber and drill files (ZIP)</a></td><td>Four-layer fabrication files, as checked by the design-rule check.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-kicad.zip">KiCad project (ZIP)</a></td><td>Schematic, board and rules, for KiCad 9.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page, at full resolution.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-isometric.png">Populated board render (PNG)</a></td><td>Component-side isometric view.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-back.png">Underside render (PNG)</a></td><td>The solder links, lamp blinker, overvoltage comparator and load clamp on the underside.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-ssm-mount-t">
  <title id="xb-ssm-mount-t">Mounting drawing of the small MOSFET advanced output board, component side: outline 60 by 60 millimetres with 4 mounting holes and 4 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="310.0" y="78.0" width="340.0" height="340.0" rx="5.7" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M310.0 56H650.0"/><path d="M310.0 50V62"/><path d="M650.0 50V62"/><path d="M676.0 78.0V418.0"/><path d="M670.0 78.0h12"/><path d="M670.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">60</text>
  <text x="688.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">60</text>
  <circle cx="310.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="298.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M252.0 104.0h30" fill="none"/><path d="M286.0 104.0l-8 -4v8z"/><path d="M252.0 104.0v30" fill="none"/><path d="M252.0 138.0l-4 -8h8z"/></g>
  <text x="290.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="248.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="338.3" cy="106.3" r="9.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M325.3 106.3h26.1M338.3 93.3v26.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="329.3" y="135.4" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="621.7" cy="106.3" r="9.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M608.6 106.3h26.1M621.7 93.3v26.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="630.7" y="135.4" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  55.00, 5.00</text>
  <circle cx="338.3" cy="389.7" r="9.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M325.3 389.7h26.1M338.3 376.6v26.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="329.3" y="370.6" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 55.00</text>
  <circle cx="621.7" cy="389.7" r="9.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M608.6 389.7h26.1M621.7 376.6v26.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="630.7" y="370.6" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  55.00, 55.00</text>
  <circle cx="338.3" cy="344.3" r="9.1" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="378.0" cy="344.3" r="9.1" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="582.0" cy="344.3" r="9.1" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="621.7" cy="344.3" r="9.1" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="480.0" y="326.3" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 60 × 60&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>55.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>55.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>55.00</td><td>55.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>5.00</td><td>47.00</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>12.00</td><td>47.00</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>48.00</td><td>47.00</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>55.00</td><td>47.00</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Measure hole centres from the top-left corner with the component side up, X increasing to the right and Y increasing down. The four M3 holes form a 50 × 50&nbsp;mm square. Keep at least 5&nbsp;mm of air beside the side edges for the XT30 plugs and the screw-terminal wires.

## Appendix: electrical specifications {#electrical}

The last column gives the source of each figure. A dash means the figure does not apply. **Open** means not specified.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage</td><td>J4, J6 or J6H</td><td>5 V</td><td>12 or 24 V</td><td>24 V</td><td>Operating range. The fuse turns off below 4.49&nbsp;V and above 28.2&nbsp;V (calculated from the dividers and the TPS2663 datasheet; simulated)</td></tr>
    <tr><td>Load current, continuous</td><td>J5 or J7</td><td>—</td><td>—</td><td>3.5 A</td><td>Below the fuse's lowest current limit (3.75&nbsp;A) with margin. Connectors: XT30PW 15&nbsp;A, 5&nbsp;mm terminal 17.5&nbsp;A. Not measured</td></tr>
    <tr><td>Load current, continuous</td><td>J7H (2.54 mm row)</td><td>—</td><td>—</td><td>2.2 A</td><td>Only with R8 = 7.15&nbsp;k&Omega;: below that limit's lowest value (2.32&nbsp;A); pin rating about 3&nbsp;A. Not measured</td></tr>
    <tr><td>Fuse current limit, R8 = 4.42 kΩ</td><td>Supply positive</td><td>3.75 A</td><td>4.07 A</td><td>4.4 A</td><td>18&nbsp;/&nbsp;R8 (kΩ) from the TPS2663 datasheet, its ±8&nbsp;% tolerance (the wider of the two the datasheet lists); nominal also simulated</td></tr>
    <tr><td>Fuse current limit, R8 = 7.15 kΩ</td><td>Supply positive</td><td>2.32 A</td><td>2.52 A</td><td>2.72 A</td><td>As above</td></tr>
    <tr><td>Time at the limit before turning off</td><td>Electronic fuse</td><td>—</td><td>162 ms</td><td>—</td><td>TPS2663 datasheet, typical</td></tr>
    <tr><td>Retry delay after a fault</td><td>Electronic fuse</td><td>500 ms</td><td>648 ms</td><td>800 ms</td><td>TPS2663 datasheet (automatic retry)</td></tr>
    <tr><td>Reverse supply</td><td>J4, J6 or J6H</td><td>−24 V</td><td>—</td><td>—</td><td>Blocked by the ideal diode; the REV lamp blinks (LM74700-Q1 datasheet; not simulated)</td></tr>
    <tr><td>Overvoltage lamp on</td><td>Supply</td><td>—</td><td>26.3 V</td><td>—</td><td>Simulated (TL431 divider)</td></tr>
    <tr><td>Command, logic high</td><td>Y IN 3 or CTRL IN 3</td><td>2.72 V</td><td>3.3 V</td><td>3.6 V</td><td>Calculated: optocoupler LED forward voltage and the 499&nbsp;&Omega; resistor</td></tr>
    <tr><td>Command, logic low</td><td>Y IN 3 or CTRL IN 3</td><td>—</td><td>—</td><td>0.4 V</td><td>Calculated</td></tr>
    <tr><td>Command current</td><td>Y IN 3 or CTRL IN 3</td><td>—</td><td>≈ 3.5 mA</td><td>—</td><td>Calculated at 3.3&nbsp;V</td></tr>
    <tr><td>Bias rail</td><td>Load side</td><td>4.755 V</td><td>5.13 V</td><td>—</td><td>Lower figure: the supervisor's release threshold. Simulated</td></tr>
    <tr><td>Turn-on time</td><td>Q3 gate</td><td>—</td><td>0.76 µs</td><td>—</td><td>Simulated, gate rise to 90&nbsp;% after the optocoupler switches (linear model)</td></tr>
    <tr><td>Losses at 3.5 A</td><td>Whole board</td><td>—</td><td>0.5 W</td><td>—</td><td>Calculated: fuse 31&nbsp;m&Omega; (0.38&nbsp;W), ideal-diode and switch transistors about 6&nbsp;m&Omega; each, copper</td></tr>
    <tr><td>Software PWM frequency</td><td>Command</td><td>—</td><td>—</td><td>1 kHz</td><td>The firmware's sigma-delta PWM (2000 updates a second) switches at most once per update. Not measured</td></tr>
    <tr><td>Hardware PWM frequency</td><td>CTRL IN 3</td><td>—</td><td>10 kHz</td><td>—</td><td>Firmware default and the setting of example 7. Higher frequencies: switching losses rise; not checked. Open</td></tr>
    <tr><td>Isolation</td><td>Controller to load side</td><td>—</td><td>Functional</td><td>—</td><td>3.45&nbsp;mm copper-free band on every layer, 3.95&nbsp;mm smallest copper gap; no isolation voltage claimed</td></tr>
    <tr><td>Ambient temperature</td><td>Board</td><td>Open</td><td>Open</td><td>Open</td><td>Not specified</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Current rating against copper

The power paths are filled copper areas, not tracks: supply positive 164&nbsp;mm² and load negative 260&nbsp;mm² on the top layer, load positive 117&nbsp;mm² on the top and 205&nbsp;mm² on the bottom layer, and ground planes on the top, bottom and first inner layer. The copper weight is not yet chosen, so the copper's current capacity is **Open**: it has not been calculated. At 3.5&nbsp;A these areas are large compared with the current, but that is a judgement, not a calculation or a measurement.

### Simulation results

Circuit simulations in ngspice of the fuse thresholds and current limit, the bias supply and the gate drive, using the values on the board. They check the design calculations; they are not measurements of a built board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Quantity</th><th>Simulated</th><th>Accepted range</th><th>Result</th></tr></thead>
  <tbody>
    <tr><td>Fuse undervoltage release</td><td>4.49&nbsp;V</td><td>4.30&nbsp;V to 4.70&nbsp;V</td><td>pass</td></tr>
    <tr><td>Fuse overvoltage cut-off</td><td>28.20&nbsp;V</td><td>27.50&nbsp;V to 29.00&nbsp;V</td><td>pass</td></tr>
    <tr><td>Overvoltage lamp turns on</td><td>26.27&nbsp;V</td><td>25.50&nbsp;V to 27.00&nbsp;V</td><td>pass</td></tr>
    <tr><td>Bias converter starts</td><td>3.59&nbsp;V</td><td>3.30&nbsp;V to 3.90&nbsp;V</td><td>pass</td></tr>
    <tr><td>Gate-driver bias voltage</td><td>5.13&nbsp;V</td><td>5.00&nbsp;V to 5.30&nbsp;V</td><td>pass</td></tr>
    <tr><td>Rail-good release threshold</td><td>4.76&nbsp;V</td><td>4.60&nbsp;V to 4.90&nbsp;V</td><td>pass</td></tr>
    <tr><td>Fuse current limit, R8 4.42&nbsp;k&Omega;</td><td>4.07&nbsp;A</td><td>3.90&nbsp;A to 4.20&nbsp;A</td><td>pass</td></tr>
    <tr><td>Fuse current limit, R8 7.15&nbsp;k&Omega; (pin rows)</td><td>2.52&nbsp;A</td><td>2.40&nbsp;A to 2.60&nbsp;A</td><td>pass</td></tr>
    <tr><td>Switch conduction loss at 4&nbsp;A</td><td>0.093&nbsp;W</td><td>at most 0.15&nbsp;W</td><td>pass</td></tr>
    <tr><td>Gate rise to 90&nbsp;% (linear model)</td><td>0.76&nbsp;&micro;s</td><td>at most 1.00&nbsp;&micro;s</td><td>pass</td></tr>
    <tr><td>Settled gate voltage</td><td>5.08&nbsp;V</td><td>5.00&nbsp;V to 5.20&nbsp;V</td><td>pass</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The simulated limits use the datasheet's nominal formula; the part's own tolerance (±8&nbsp;%) is in the electrical table above. Not simulated: the fuse's fault response and retry timing (datasheet values only), the LT8330's switching ripple and load steps, the reverse-lamp blinker, the energy an inductive load puts into D3 and the clamps, the optocoupler's timing, and copper temperature rise.

## Appendix: datasheets {#datasheets}

The first page of the datasheet of each power part, chip and connector. Click a page to open the PDF. The LT8330 datasheet is on its maker's site: [LT8330](https://www.analog.com/media/en/technical-documentation/data-sheets/8330fb.pdf).

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/tps2663.pdf"><img src="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/tps2663-page1.png" alt="First page of the TPS2663 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/tps2663.pdf">TPS2663 60 V, 6 A Power Limiting, Surge Protection Industrial eFuse</a> — Texas Instruments, 59 pages. The electronic fuse U3 (TPS26630).</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/lm74700-q1.pdf"><img src="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/lm74700-q1-page1.png" alt="First page of the LM74700-Q1 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/lm74700-q1.pdf">LM74700-Q1 Low IQ Reverse Battery Protection Ideal Diode Controller</a> — Texas Instruments, 36 pages. The ideal-diode controller U1.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/csd19531q5a.pdf"><img src="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/csd19531q5a-page1.png" alt="First page of the CSD19531Q5A datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/csd19531q5a.pdf">CSD19531Q5A 100 V N-Channel NexFET Power MOSFET</a> — Texas Instruments, 13 pages. The ideal-diode transistor Q1.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/csd18531q5a.pdf"><img src="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/csd18531q5a-page1.png" alt="First page of the CSD18531Q5A datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/csd18531q5a.pdf">CSD18531Q5A 60 V N-Channel NexFET Power MOSFET</a> — Texas Instruments, 13 pages. The load switch Q3.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/ucc27517a.pdf"><img src="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/ucc27517a-page1.png" alt="First page of the UCC27517A datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/ucc27517a.pdf">UCC27517A Single-Channel High-Speed Low-Side Gate Driver</a> — Texas Instruments, 32 pages. The gate driver U10.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/acpl-m61l.pdf"><img src="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/acpl-m61l-page1.png" alt="First page of the ACPL-M61L datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/acpl-m61l.pdf">ACPL-M61L Low-Power 10 MBd Digital CMOS Optocoupler</a> — Broadcom, 21 pages. The optocoupler U101 that carries the command across the isolation.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/tps3808.pdf"><img src="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/tps3808-page1.png" alt="First page of the TPS3808 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/tps3808.pdf">TPS3808 Low-Quiescent-Current, Programmable-Delay Supervisory Circuit</a> — Texas Instruments, 39 pages. The bias supervisor U102 that keeps the gate driver off until the bias rail is good.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/b560c.pdf"><img src="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/b560c-page1.png" alt="First page of the B520C datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/b560c.pdf">B520C - B560C 5.0 A Surface-Mount Schottky Barrier Rectifier</a> — Diodes Incorporated, 5 pages. The flyback diode D3.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/smbj.pdf"><img src="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/smbj-page1.png" alt="First page of the SMBJ5.0(C)A datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/smbj.pdf">SMBJ5.0(C)A - SMBJ200A 600 W Surface-Mount Transient Voltage Suppressor</a> — Diodes Incorporated, 6 pages. The supply and load clamps D1 and D2 (SMBJ26CA).</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/tl431.pdf"><img src="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/tl431-page1.png" alt="First page of the TL431, datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/tl431.pdf">TL431, TL432 Precision Programmable Reference</a> — Texas Instruments, 85 pages. The overvoltage lamp comparator U5.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/xt30pw-m.pdf"><img src="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/xt30pw-m-page1.png" alt="First page of the XT30PW datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-advanced-output/datasheets/xt30pw-m.pdf">XT30PW right-angle PCB connector</a> — Amass, 1 page. The supply and load sockets J4 and J5: 15&nbsp;A continuous, 30&nbsp;A peak.</figcaption>
</figure>
{:/nomarkdown}
