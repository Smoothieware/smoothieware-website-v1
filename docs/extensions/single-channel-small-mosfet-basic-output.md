---
layout: default
title: "Single-Channel Small MOSFET Basic Output"
description: "Switch one DC load of up to 2 A, such as a fan, a solenoid valve, a light or an air-assist pump, from a controller's 3.3 V logic signal with one small MOSFET: pinout, wiring, configuration and troubleshooting."
permalink: /extensions/single-channel-small-mosfet-basic-output
redirect_from:
  - /extensions/single-channel-budget-mosfet-output
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Power output</p>
    <span id="single-channel-small-mosfet-basic-output"></span>
    <p class="xb-lead">Switch a fan, solenoid valve, light or air-assist pump of up to 2&nbsp;A from a 3.3&nbsp;V controller output, with one small MOSFET and nothing else in the way. The command comes from a Gadgeteer type-Y socket or a three-pin header; the load runs from your own 5 to 24&nbsp;V supply. The simplest and cheapest of the three MOSFET boards.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-diagram.png" alt="Top view of the small MOSFET basic output board: the two black Gadgeteer sockets Y IN and Y CHAIN along the top edge with two small lamps below them, the supply connectors on the left edge and the load connectors on the right edge, each a yellow XT30 socket with the empty pads of a 5 mm screw terminal and a 2.54 mm pin row above it, the flyback diode in the middle of the lower half and the white three-pin header CTRL IN on the bottom edge.">
    <figcaption>Top view, drawn from the board's design files, as delivered: XT30s fitted, screw-terminal and pin-row pads empty.</figcaption>
  </figure>
</div>
<div class="xb-stats">
  <div class="xb-stat"><b>1</b><span>low-side DC output</span></div>
  <div class="xb-stat"><b>5–24 V</b><span>external DC supply</span></div>
  <div class="xb-stat"><b>2 A</b><span>continuous load current</span></div>
  <div class="xb-stat"><b>2</b><span>lamps: supply present and output on</span></div>
  <div class="xb-stat"><b>6</b><span>commands passed on to the next board</span></div>
  <div class="xb-stat"><b>40 × 54</b><span>millimetres, four M3 holes</span></div>
</div>
{:/nomarkdown}

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Fuse the supply.</strong> This board has no fuse, no current limit and no protection against a reversed or too high supply. Put a 3&nbsp;A fuse in the supply's positive wire, check the polarity before you plug in, and never connect more than 24&nbsp;V. A reversed supply drives current through the flyback diode and the transistor's body diode: the fuse is what stops it, and the diode or the transistor may still be destroyed before it blows. Read <a href="#wiring">Wiring the supply and the load</a> before you connect anything.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Design not yet built or tested. Every current, temperature and threshold on this page is calculated or simulated, not measured. Test it with a current-limited supply and a small load first.
</sl-alert>

{% include _includes/mosfet-board-comparison.html %}

Need more current, protection against wiring mistakes or a supply kept apart from the controller? The [advanced small MOSFET board](/extensions/single-channel-small-mosfet-advanced-output) adds an electronic fuse, reverse and overvoltage protection and an optocoupler, for 3.5&nbsp;A. The [large MOSFET board](/extensions/single-channel-large-mosfet-output) switches heated beds and other loads up to 12.5&nbsp;A.

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Output</td><td>One low-side switch: the board connects the load's negative wire to ground. One <a href="/images/extensions/single-channel-small-mosfet-basic-output/datasheets/ao3400a.pdf">AO3400A</a> 30&nbsp;V logic-level MOSFET, driven straight from the command through 100&nbsp;&Omega;, with a <a href="/images/extensions/single-channel-small-mosfet-basic-output/datasheets/b560c.pdf">B560C</a> 5&nbsp;A flyback diode across the load.</td></tr>
    <tr><td>Supply</td><td>5 to 24&nbsp;V DC from your own supply, through a 3&nbsp;A fuse. The controller's power is never used for the load.</td></tr>
    <tr><td>Load current</td><td>2&nbsp;A continuous, on any of the three connector options (calculated, not measured).</td></tr>
    <tr><td>Command</td><td>Active high, 3.3&nbsp;V logic, about 70&nbsp;&micro;A, from Y IN pin 3 or from CTRL IN pin 3, chosen by a solder link. A 47&nbsp;k&Omega; resistor holds the output off when nothing drives the command.</td></tr>
    <tr><td>Protection</td><td>None besides the flyback diode: no fuse, no current limit, no reverse-supply or overvoltage protection, no isolation. The controller's ground and the supply's negative are joined on the board.</td></tr>
    <tr><td>Connectors</td><td>Supply: <a href="/images/extensions/single-channel-small-mosfet-basic-output/datasheets/xt30pw-m.pdf">XT30PW-M</a> fitted, or a 5&nbsp;mm two-way screw terminal, or a 2.54&nbsp;mm two-pin row. Load: XT30PW-F fitted, or the same two alternatives. Control: Gadgeteer type-Y sockets Y IN and Y CHAIN, and a three-pin Molex KK header CTRL IN.</td></tr>
    <tr><td>Indicators</td><td>2 lamps on the component side: yellow PWR (supply present) and blue ON (output switched on). Each can be switched off with a solder link.</td></tr>
    <tr><td>Losses at 2&nbsp;A</td><td>About 0.27&nbsp;W in the transistor at its hottest, worst-case resistance (calculated), plus switching losses with PWM (see <a href="#config-pwm">PWM frequency</a>). No heatsink needed.</td></tr>
    <tr><td>Board</td><td>40 × 54&nbsp;mm, two layers, four M3 holes on a 30 × 40&nbsp;mm grid, four cable-tie holes</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

See [mounting dimensions](#mounting) and [electrical specifications](#electrical).

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the Gadgeteer sockets along the top edge, the supply on the left, the load on the right and the three-pin header at the bottom.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-diagram.png" alt="Top view of the small MOSFET basic output board with 12 numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:32.9%;top:7.5%">1<span class="xb-pop"><b>Y IN socket</b> — the ribbon-cable socket to your Smoothieboard. The command arrives on pin 3. <i>See the pinout.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:67.1%;top:7.5%">2<span class="xb-pop"><b>Y CHAIN socket</b> — passes the controller&rsquo;s 3.3&nbsp;V, 5&nbsp;V, ground and the unused commands, one pin lower, on to the next board.</span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:50.0%;top:19.6%">3<span class="xb-pop"><b>Lamps</b> — yellow <b>PWR</b> (supply present) and blue <b>ON</b> (output on), in one line under the sockets. <i>See the lamps.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-4" style="left:17.1%;top:36.0%">4<span class="xb-pop"><b>Supply screw terminal (alternative)</b> — the pads for a 5&nbsp;mm two-way screw terminal, <b>+</b> upper, <b>-</b> lower, wire openings facing out of the left edge. Fit it instead of the XT30, never both.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:35.6%;top:36.0%">5<span class="xb-pop"><b>Supply pin row (alternative)</b> — two 2.54&nbsp;mm pins behind the screw terminal, <b>+</b> upper.</span></a>
      <a class="xb-mk xb-pl" href="#tour-6" style="left:13.1%;top:58.9%">6<span class="xb-pop"><b>Supply XT30</b> — the fitted XT30PW-M (male) for the supply, <b>-</b> upper, <b>+</b> lower. Put your fuse in the supply&rsquo;s positive wire.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-7" style="left:83.1%;top:36.0%">7<span class="xb-pop"><b>Load screw terminal (alternative)</b> — the pads for a 5&nbsp;mm two-way screw terminal for the load, <b>+</b> upper, <b>-</b> lower, wire openings facing out of the right edge.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:64.6%;top:36.0%">8<span class="xb-pop"><b>Load pin row (alternative)</b> — two 2.54&nbsp;mm pins behind the screw terminal, <b>+</b> upper.</span></a>
      <a class="xb-mk xb-pr" href="#tour-9" style="left:86.9%;top:58.9%">9<span class="xb-pop"><b>Load XT30</b> — the fitted XT30PW-F (female) for the load, <b>-</b> upper, <b>+</b> lower. <b>+</b> is live whenever the supply is on.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:48.8%;top:51.8%">10<span class="xb-pop"><b>Transistor Q1</b> — the AO3400A that connects the load&rsquo;s negative wire to ground. R1 (gate resistor) and R2 (pull-down) are just above it.</span></a>
      <a class="xb-mk" href="#tour-11" style="left:50.0%;top:77.9%">11<span class="xb-pop"><b>Flyback diode D1</b> — the B560C that carries the current of a fan, pump or solenoid when the output turns off.</span></a>
      <a class="xb-mk" href="#tour-12" style="left:50.0%;top:92.9%">12<span class="xb-pop"><b>CTRL IN header</b> — the white three-pin header for a single command wire pair: pin 1 (left) ground, pin 3 command. <i>Used only after JP1 on the back is moved.</i></span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Y IN socket</b> — the ribbon-cable socket to your Smoothieboard. The command arrives on pin 3. <small>See the <a href="#pinout">pinout</a>.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Y CHAIN socket</b> — passes the controller&rsquo;s 3.3&nbsp;V, 5&nbsp;V, ground and the unused commands, one pin lower, on to the next board.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Lamps</b> — yellow <b>PWR</b> (supply present) and blue <b>ON</b> (output on), in one line under the sockets. <small>See <a href="#lights">the lamps</a>.</small></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Supply screw terminal (alternative)</b> — the pads for a 5&nbsp;mm two-way screw terminal, <b>+</b> upper, <b>-</b> lower, wire openings facing out of the left edge. Fit it instead of the XT30, never both.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Supply pin row (alternative)</b> — two 2.54&nbsp;mm pins behind the screw terminal, <b>+</b> upper.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Supply XT30</b> — the fitted XT30PW-M (male) for the supply, <b>-</b> upper, <b>+</b> lower. Put your fuse in the supply&rsquo;s positive wire.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Load screw terminal (alternative)</b> — the pads for a 5&nbsp;mm two-way screw terminal for the load, <b>+</b> upper, <b>-</b> lower, wire openings facing out of the right edge.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Load pin row (alternative)</b> — two 2.54&nbsp;mm pins behind the screw terminal, <b>+</b> upper.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Load XT30</b> — the fitted XT30PW-F (female) for the load, <b>-</b> upper, <b>+</b> lower. <b>+</b> is live whenever the supply is on.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Transistor Q1</b> — the AO3400A that connects the load&rsquo;s negative wire to ground. R1 (gate resistor) and R2 (pull-down) are just above it.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Flyback diode D1</b> — the B560C that carries the current of a fan, pump or solenoid when the output turns off.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>CTRL IN header</b> — the white three-pin header for a single command wire pair: pin 1 (left) ground, pin 3 command. <small>Used only after JP1 on the back is moved.</small></div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways. The XT30s are fitted as delivered; the gold pads above each are for the screw terminal or pin row you can fit instead. All solder links and the four test pads are on the underside. The two pairs of holes above SUPPLY and LOAD take cable ties.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### CTRL IN: three-pin command header

The white three-pin Molex KK header printed **CTRL IN**, on the bottom edge. Use it when the command comes from a single wire pair rather than a ribbon cable, for example from a hardware-PWM pin ([example 6](#config-pwm)) or from a [screw-terminal breakout](#fan-out); move [JP1](#options) first.

| CTRL IN pin | Function |
| --- | --- |
| 1 | Controller ground (also the supply's negative on this board) |
| 2 | Not connected |
| 3 | Command, active high, 3.3&nbsp;V |

Pin 1 is the leftmost pin, next to the small triangle on the header's outline. The board prints the three functions beside the header, left to right: GND NC SIG.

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
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground (also CTRL IN pin 1 and the supply's negative)</td><td>10</td><td>direct</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Y CHAIN pin 9 is not connected. The 3.3&nbsp;V and 5&nbsp;V passed on belong to the controller; the load supply never reaches either socket. Ground is shared: the supply's negative, the load return and the controller's ground are the same copper on this board.

The socket printed **Y CHAIN**, right of Y IN on the top edge, passes the controller's port on to a second board. This board takes the command on pin 3 and moves every remaining command one pin down, so the next board finds its own command on pin 3 again: a chain of up to seven of these boards (or other type-Y boards that use pin 3) runs from one controller socket, each switching the next pin of the controller's port. The six links JP4 to JP9 on the back are closed as delivered. Cut one, with the power off, to stop that command from reaching the boards further along. Adding or removing a board in the middle of a chain moves every board after it to another controller pin: change the configuration to match.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-ssb-chain" board="small MOSFET basic output" in_label="Y IN" chain_label="Y CHAIN" lane1="3.3 V, 5 V and ground (pins 1, 2, 10)" s1="direct" lane2="Y IN 4 to 9, through JP4 to JP9" s2="closed" lane3="Y IN 3: this board's command, used here" s3="open" caption="Pin 3 stops on this board. Pins 4 to 9 continue through their closed links and leave one pin lower, on Y CHAIN pins 3 to 8, so the next board's command is again on pin 3." %}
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
    <tr><td>J6H, 2.54&nbsp;mm two-pin row</td><td>Behind J6</td><td><span class="xb-pill xb-p-12v">+</span> supply positive</td><td><span class="xb-pill xb-p-gnd">-</span> supply negative</td><td>About 3&nbsp;A per pin</td></tr>
    <tr><td>J5, XT30PW-F (female), fitted</td><td>Right edge, printed LOAD 2A</td><td><span class="xb-pill xb-p-sig">-</span> load negative, switched</td><td><span class="xb-pill xb-p-12v">+</span> load positive, always live</td><td>15&nbsp;A connector</td></tr>
    <tr><td>J7, 5&nbsp;mm screw terminal</td><td>Right edge, above J5</td><td><span class="xb-pill xb-p-12v">+</span> load positive, always live</td><td><span class="xb-pill xb-p-sig">-</span> load negative, switched</td><td>17.5&nbsp;A connector</td></tr>
    <tr><td>J7H, 2.54&nbsp;mm two-pin row</td><td>Behind J7</td><td><span class="xb-pill xb-p-12v">+</span> load positive, always live</td><td><span class="xb-pill xb-p-sig">-</span> load negative, switched</td><td>About 3&nbsp;A per pin</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The board's 2&nbsp;A limit comes from the transistor's heating, not from the connectors, so it is the same for all three options. With a pin row, check that the crimp housing you plug onto it is rated for your current too; some are rated at 1 to 2&nbsp;A.

The XT30 genders follow the usual rule that the side delivering power has the female contact: the supply cable carries a female XT30 plug, the load cable a male one. The screw terminals' wire openings and the XT30 openings face out of the side edges.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>Smoothieboard V2</b><span>Running Smoothieware V2, with a free Gadgeteer type-Y socket (GF on Prime in the examples) or any free GPIO pin for the three-pin header.</span></div>
  <div class="xb-card"><b>A cable for the command</b><span>A 10-way Gadgeteer ribbon cable, or a Molex KK 254 three-way housing with two wires.</span></div>
  <div class="xb-card"><b>A 5 to 24 V DC supply</b><span>Matching your load's voltage and able to deliver its current. A 3&nbsp;A fuse in its positive wire.</span></div>
  <div class="xb-card"><b>Wire and plugs</b><span>0.5 to 1.5&nbsp;mm² (20 to 16&nbsp;AWG) wire; XT30 plugs (female for the supply, male for the load), or ferrules for the screw terminals.</span></div>
  <div class="xb-card"><b>Your load</b><span>A fan, solenoid valve, LED strip or air pump of up to 2&nbsp;A at the supply voltage.</span></div>
  <div class="xb-card"><b>A multimeter</b><span>To check the supply's polarity before you plug it in, and the output before the real load is connected.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

These steps take you from an unconnected board to a fan switching from G-code. The figure shows the finished wiring.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Fan wiring">
  <svg viewBox="0 0 1200 800" role="img" aria-labelledby="xb-ssb-fan-t"><title id="xb-ssb-fan-t">Fan wiring: a ribbon cable joins header G_F of a Smoothieboard V2 Prime to the Y IN socket. A 24 volt supply feeds the board through an XT30 plug on the left edge: minus V to the upper contact, plus V through a fuse to the lower contact. A 24 volt fan is plugged into the right edge through an XT30 plug: black wire to the upper, minus contact, red wire to the lower, plus contact.</title><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="60.0" width="340.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-diagram.png" x="440.0" y="40.0" width="420.0" height="560.0"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/bar-power-supply-9-terminal.webp" x="10.0" y="590.0" width="330.0" height="177.9"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/dc-axial-fan-generic.png" x="945.0" y="300.0" width="240.0" height="210.0"/><path d="M172.5 245.6 L360.0 245.6 L360.0 20.0 L578.0 20.0 L578.0 66.0" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M172.5 245.6 L360.0 245.6 L360.0 20.0 L578.0 20.0 L578.0 66.0" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><rect x="420.0" y="335.0" width="30" height="68.0" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M424.0 369.0H446.0" stroke="#b8961a" stroke-width="1.5"/><path d="M420.0 344.0 L370.0 344.0 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M420.0 344.0 L370.0 344.0 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="420.0" cy="344.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="117.6" cy="745.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M420.0 394.0 L385.0 394.0 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M420.0 394.0 L385.0 394.0 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="420.0" cy="394.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="199.4" cy="745.5" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><rect x="376" y="455" width="18" height="40" rx="4" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><path d="M385 463V487" stroke="#8a6d1e" stroke-width="2"/><rect x="850.0" y="335.0" width="30" height="68.0" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M854.0 369.0H876.0" stroke="#b8961a" stroke-width="1.5"/><path d="M880.0 344.0 L925.0 344.0 L925.0 465.0 L950.0 465.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M880.0 344.0 L925.0 344.0 L925.0 465.0 L950.0 465.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="880.0" cy="344.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="950.0" cy="465.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M880.0 394.0 L905.0 394.0 L905.0 480.0 L950.0 480.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M880.0 394.0 L905.0 394.0 L905.0 480.0 L950.0 480.0" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="880.0" cy="394.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="950.0" cy="480.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><text x="350" y="14" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="352" y="700" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="175" y="450" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="368" y="481" font-size="17" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">3 A fuse</text><text x="1065" y="538" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V fan</text><text x="1065" y="562" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">black -, red +</text><text x="650" y="622" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">XT30 plugs on the supply and the load</text></svg>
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
    <h3>Check the supply's polarity, then connect it and a test load</h3>
    <p>Put a 3&nbsp;A fuse in the supply's positive wire. Measure the supply plug with a multimeter: on the XT30, the negative contact is the upper one when it is plugged into <b>J4</b> (left edge). This board has no reverse-supply protection. Then plug the supply into J4 and the fan into <b>J5</b> (right edge). For the first test, a current-limited bench supply is safest.</p>
  </li>
  <li class="xb-step">
    <h3>Configure the output</h3>
    <p>Add the <a href="#config-fan">fan example</a> to the configuration on the SD card, then restart.</p>
  </li>
  <li class="xb-step">
    <h3>Turn the supply on and watch the lamps</h3>
    <p class="xb-expect"><b>You should see:</b> yellow <b>PWR</b> lit, blue <b>ON</b> dark, the fan still.</p>
    <p>PWR dark means no supply at the board: see <a href="#troubleshooting">troubleshooting</a>.</p>
  </li>
  <li class="xb-step">
    <h3>Switch the fan</h3>
    <p>From the console send:</p>
    <pre><code>M106 S128</code></pre>
    <p class="xb-expect"><b>You should see:</b> blue ON lit (it flickers with the PWM) and the fan running at about half speed.</p>
    <p>Send <code>M107</code>: ON goes dark and the fan stops.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the real load</h3>
    <p>Turn the supply off, then follow <a href="#wiring">Wiring the supply and the load</a> and pick your <a href="#configuration">configuration example</a>.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Every example below was checked against the Smoothieware V2 source (`Switch.cpp`, `TemperatureSwitch.cpp`, `SigmaDeltaPwm.cpp`, `Pwm.cpp`, `main.cpp`) and the V2 [pin list](https://github.com/Smoothieware/SmoothieV2/blob/master/pins.md). Through **Y IN** the board takes its command from **pin 3** of the Gadgeteer socket it is plugged into. On Smoothieboard V2 Prime, pin 3 of socket **GF** is `PB1`, which the examples use; pin 3 of the other sockets is `PJ6` (GA), `PD9` (GB), `PD14` (GC), `PE7` (GD), `PE8` (GE), `PH2` (GG), `PC3` (GH) and `PF10` (GI). A second board in a [chain](#chaining) is driven by pin 4 of the same socket, the third by pin 5, and so on. Pin 3 is an ordinary output on every socket, not a hardware-PWM pin, so use `sigmadeltapwm` (software PWM, works on any pin) or `digital` there.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>A fan at a speed set from G-code</td><td><a href="/switch">Switch</a>, software PWM</td><td><a href="#config-fan">1</a></td></tr>
    <tr><td>A fan that starts by itself when the hot end gets hot</td><td><a href="/temperatureswitch">Temperature switch</a> and Switch</td><td><a href="#config-autofan">2</a></td></tr>
    <tr><td>A solenoid or valve on or off</td><td><a href="/switch">Switch</a>, on/off</td><td><a href="#config-solenoid">3</a></td></tr>
    <tr><td>Machine or enclosure lights that stay on through a halt</td><td><a href="/switch">Switch</a>, on/off</td><td><a href="#config-light">4</a></td></tr>
    <tr><td>Laser air assist on M8 and M9</td><td><a href="/switch">Switch</a>, on/off</td><td><a href="#config-air">5</a></td></tr>
    <tr><td>A fixed PWM frequency</td><td>Hardware PWM through CTRL IN</td><td><a href="#config-pwm">6</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

This board is not meant for heaters: it has no fuse or current limit, and a heater that is stuck on is a fire risk. Use the [advanced small MOSFET board](/extensions/single-channel-small-mosfet-advanced-output) for a small heater cartridge and the [large MOSFET board](/extensions/single-channel-large-mosfet-output) for a heated bed.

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

`M64.1` opens it and `M65.1` closes it. The board's flyback diode takes the coil current at turn-off, so the coil needs no diode of its own; a 24&nbsp;V coil of up to 2&nbsp;A is within the rating.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Solenoid valve wiring">
  <svg viewBox="0 0 1200 800" role="img" aria-labelledby="xb-ssb-valve-t"><title id="xb-ssb-valve-t">Solenoid valve wiring: ribbon from G_F to Y IN, A 24 volt supply feeds the board through an XT30 plug on the left edge: minus V to the upper contact, plus V through a fuse to the lower contact. A 24 volt solenoid valve coil is plugged into the right edge through an XT30 plug; the coil has no polarity.</title><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="60.0" width="340.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-diagram.png" x="440.0" y="40.0" width="420.0" height="560.0"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/bar-power-supply-9-terminal.webp" x="10.0" y="590.0" width="330.0" height="177.9"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/dc-solenoid-valve-generic.png" x="945.0" y="330.0" width="240.0" height="144.0"/><path d="M172.5 245.6 L360.0 245.6 L360.0 20.0 L578.0 20.0 L578.0 66.0" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M172.5 245.6 L360.0 245.6 L360.0 20.0 L578.0 20.0 L578.0 66.0" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><rect x="420.0" y="335.0" width="30" height="68.0" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M424.0 369.0H446.0" stroke="#b8961a" stroke-width="1.5"/><path d="M420.0 344.0 L370.0 344.0 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M420.0 344.0 L370.0 344.0 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="420.0" cy="344.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="117.6" cy="745.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M420.0 394.0 L385.0 394.0 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M420.0 394.0 L385.0 394.0 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="420.0" cy="394.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="199.4" cy="745.5" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><rect x="376" y="455" width="18" height="40" rx="4" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><path d="M385 463V487" stroke="#8a6d1e" stroke-width="2"/><rect x="850.0" y="335.0" width="30" height="68.0" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M854.0 369.0H876.0" stroke="#b8961a" stroke-width="1.5"/><path d="M880.0 344.0 L925.0 344.0 L925.0 363.6 L952.2 363.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M880.0 344.0 L925.0 344.0 L925.0 363.6 L952.2 363.6" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="880.0" cy="344.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="952.2" cy="363.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M880.0 394.0 L905.0 394.0 L905.0 378.0 L952.2 378.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M880.0 394.0 L905.0 394.0 L905.0 378.0 L952.2 378.0" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="880.0" cy="394.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="952.2" cy="378.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><text x="350" y="14" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="352" y="700" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="175" y="450" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="368" y="481" font-size="17" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">3 A fuse</text><text x="1065" y="502" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V solenoid valve</text><text x="1065" y="526" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">coil: no polarity</text><text x="650" y="622" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">XT30 plugs on the supply and the load</text></svg>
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

`ignore_on_halt` keeps the work light on when the machine halts, so you can see what happened. For a dimmable strip use `sigmadeltapwm` as in example 1; with `digital` the light is only on or off. A 24&nbsp;V strip of up to about 48&nbsp;W (2&nbsp;A) fits.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Light wiring">
  <svg viewBox="0 0 1200 800" role="img" aria-labelledby="xb-ssb-light-t"><title id="xb-ssb-light-t">Light wiring: ribbon from G_F to Y IN, A 24 volt supply feeds the board through an XT30 plug on the left edge: minus V to the upper contact, plus V through a fuse to the lower contact. A 24 volt LED strip is plugged into the right edge through an XT30 plug: black to the upper, minus contact, red to the lower, plus contact.</title><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="60.0" width="340.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-diagram.png" x="440.0" y="40.0" width="420.0" height="560.0"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/bar-power-supply-9-terminal.webp" x="10.0" y="590.0" width="330.0" height="177.9"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/dc-led-strip-generic.png" x="945.0" y="380.0" width="240.0" height="60.0"/><path d="M172.5 245.6 L360.0 245.6 L360.0 20.0 L578.0 20.0 L578.0 66.0" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M172.5 245.6 L360.0 245.6 L360.0 20.0 L578.0 20.0 L578.0 66.0" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><rect x="420.0" y="335.0" width="30" height="68.0" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M424.0 369.0H446.0" stroke="#b8961a" stroke-width="1.5"/><path d="M420.0 344.0 L370.0 344.0 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M420.0 344.0 L370.0 344.0 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="420.0" cy="344.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="117.6" cy="745.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M420.0 394.0 L385.0 394.0 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M420.0 394.0 L385.0 394.0 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="420.0" cy="394.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="199.4" cy="745.5" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><rect x="376" y="455" width="18" height="40" rx="4" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><path d="M385 463V487" stroke="#8a6d1e" stroke-width="2"/><rect x="850.0" y="335.0" width="30" height="68.0" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M854.0 369.0H876.0" stroke="#b8961a" stroke-width="1.5"/><path d="M880.0 344.0 L925.0 344.0 L925.0 404.0 L949.0 404.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M880.0 344.0 L925.0 344.0 L925.0 404.0 L949.0 404.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="880.0" cy="344.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="949.0" cy="404.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M880.0 394.0 L905.0 394.0 L905.0 416.0 L949.0 416.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M880.0 394.0 L905.0 394.0 L905.0 416.0 L949.0 416.0" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="880.0" cy="394.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="949.0" cy="416.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><text x="350" y="14" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="352" y="700" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="175" y="450" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="368" y="481" font-size="17" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">3 A fuse</text><text x="1065" y="468" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V LED strip</text><text x="1065" y="492" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">black -, red +</text><text x="650" y="622" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">XT30 plugs on the supply and the load</text></svg>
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

A 12&nbsp;V or 24&nbsp;V diaphragm air pump of up to about 40&nbsp;W at 24&nbsp;V (20&nbsp;W at 12&nbsp;V), or a solenoid valve on a compressed-air line, fits within the board's 2&nbsp;A. A pump motor draws two to three times its running current for a moment at start; the AO3400A is rated for short pulses far above that (datasheet), but a stalled pump keeps drawing it, and nothing on this board turns it off: the supply fuse is the only protection.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Air assist wiring">
  <svg viewBox="0 0 1200 800" role="img" aria-labelledby="xb-ssb-air-t"><title id="xb-ssb-air-t">Air assist wiring: ribbon from G_F to Y IN, A 24 volt supply feeds the board through an XT30 plug on the left edge: minus V to the upper contact, plus V through a fuse to the lower contact. A 24 volt diaphragm air pump is plugged into the right edge through an XT30 plug: black to the upper, minus contact, red to the lower, plus contact.</title><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="60.0" width="340.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-diagram.png" x="440.0" y="40.0" width="420.0" height="560.0"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/bar-power-supply-9-terminal.webp" x="10.0" y="590.0" width="330.0" height="177.9"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/dc-air-pump-generic.png" x="945.0" y="330.0" width="240.0" height="130.4"/><path d="M172.5 245.6 L360.0 245.6 L360.0 20.0 L578.0 20.0 L578.0 66.0" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M172.5 245.6 L360.0 245.6 L360.0 20.0 L578.0 20.0 L578.0 66.0" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><rect x="420.0" y="335.0" width="30" height="68.0" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M424.0 369.0H446.0" stroke="#b8961a" stroke-width="1.5"/><path d="M420.0 344.0 L370.0 344.0 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M420.0 344.0 L370.0 344.0 L370.0 540.0 L117.6 540.0 L117.6 745.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="420.0" cy="344.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="117.6" cy="745.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M420.0 394.0 L385.0 394.0 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M420.0 394.0 L385.0 394.0 L385.0 560.0 L199.4 560.0 L199.4 745.5" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="420.0" cy="394.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="199.4" cy="745.5" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><rect x="376" y="455" width="18" height="40" rx="4" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><path d="M385 463V487" stroke="#8a6d1e" stroke-width="2"/><rect x="850.0" y="335.0" width="30" height="68.0" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M854.0 369.0H876.0" stroke="#b8961a" stroke-width="1.5"/><path d="M880.0 344.0 L925.0 344.0 L925.0 397.8 L952.8 397.8" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M880.0 344.0 L925.0 344.0 L925.0 397.8 L952.8 397.8" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="880.0" cy="344.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="952.8" cy="397.8" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M880.0 394.0 L905.0 394.0 L905.0 413.5 L952.8 413.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M880.0 394.0 L905.0 394.0 L905.0 413.5 L952.8 413.5" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="880.0" cy="394.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="952.8" cy="413.5" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><text x="350" y="14" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="352" y="700" font-size="20" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="175" y="450" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="368" y="481" font-size="17" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">3 A fuse</text><text x="1065" y="488" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V air pump</text><text x="1065" y="512" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">black -, red +</text><text x="650" y="622" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">XT30 plugs on the supply and the load</text></svg>
  </div>
  <figcaption>Laser air assist with a 24&nbsp;V diaphragm pump of up to about 40&nbsp;W. For compressed air, wire a 24&nbsp;V solenoid valve the same way instead.</figcaption>
</figure>
{:/nomarkdown}

### 6. PWM frequency {#config-pwm}

`sigmadeltapwm` has no frequency setting. The firmware updates every software-PWM output 2000 times a second, and the sigma-delta pattern switches the output at most once per update, so the output switches at up to 1&nbsp;kHz (at half power) and less often near 0&nbsp;% and 100&nbsp;%. That suits fans and lights, and keeps the switching losses small.

For a fixed frequency, wire the three-pin **CTRL IN** header (selected with JP1) to a hardware-PWM pin instead of using the Gadgeteer socket's pin 3. On Prime those are pins 6 to 9 of sockets **GC** (`PWM2_1` to `PWM2_4`) and **GD** (`PWM1_1` to `PWM1_4`). The frequency is set per timer, shared by its four channels, with a default of 10&nbsp;kHz. For this board set it to 1&nbsp;kHz:

```ini
[pwm1]
frequency = 1000         # Hz, shared by PWM1_1 to PWM1_4 (default 10000)

[switch]
fan.enable            = true
fan.input_on_command  = M106
fan.input_off_command = M107
fan.output_pin        = PWM1_1     # GD pin 6
fan.output_type       = hwpwm
fan.default_on_value  = 100        # percent for M106 with no S
```

With `hwpwm`, `S` is a duty cycle in percent (0 to 100), not 0 to 255. The transistor's gate is driven straight from the controller pin, so each switching edge takes about half a microsecond and costs energy. At 24&nbsp;V and 2&nbsp;A that is about 0.02&nbsp;W at 1&nbsp;kHz but about 0.19&nbsp;W at 10&nbsp;kHz, which with the conduction loss is too much for the small transistor (calculated). At the 10&nbsp;kHz default keep the load to 1&nbsp;A or less; above 10&nbsp;kHz is not checked.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Hardware PWM wiring">
  <svg viewBox="0 0 1200 860" role="img" aria-labelledby="xb-ssb-pwm-t"><title id="xb-ssb-pwm-t">Hardware PWM wiring: two wires join header G_D of a Smoothieboard V2 Prime to the three-pin CTRL IN header at the bottom edge: G_D pin 6 to CTRL IN pin 3, G_D pin 10 (ground) to CTRL IN pin 1. A 24 volt supply feeds the board through an XT30 plug on the left edge: minus V to the upper contact, plus V through a fuse to the lower contact. A 24 volt fan is plugged into the right edge through an XT30 plug.</title><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="480.0" width="340.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-diagram.png" x="440.0" y="40.0" width="420.0" height="560.0"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/bar-power-supply-9-terminal.webp" x="10.0" y="40.0" width="330.0" height="177.9"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/dc-axial-fan-generic.png" x="945.0" y="300.0" width="240.0" height="210.0"/><path d="M178.5 615.0 L624.6 615.0 L624.6 555.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M178.5 615.0 L624.6 615.0 L624.6 555.0" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><circle cx="178.5" cy="615.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="624.6" cy="555.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><path d="M172.5 615.0 L172.5 643.0 L675.4 643.0 L675.4 555.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M172.5 615.0 L172.5 643.0 L675.4 643.0 L675.4 555.0" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><circle cx="172.5" cy="615.0" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="675.4" cy="555.0" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><rect x="420.0" y="335.0" width="30" height="68.0" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M424.0 369.0H446.0" stroke="#b8961a" stroke-width="1.5"/><path d="M420.0 344.0 L370.0 344.0 L370.0 250.0 L117.6 250.0 L117.6 195.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M420.0 344.0 L370.0 344.0 L370.0 250.0 L117.6 250.0 L117.6 195.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="420.0" cy="344.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="117.6" cy="195.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M420.0 394.0 L385.0 394.0 L385.0 270.0 L199.4 270.0 L199.4 195.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M420.0 394.0 L385.0 394.0 L385.0 270.0 L199.4 270.0 L199.4 195.5" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="420.0" cy="394.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="199.4" cy="195.5" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><rect x="376" y="290" width="18" height="40" rx="4" fill="#d9d9d9" stroke="#0d0f12" stroke-width="1.5"/><path d="M385 298V322" stroke="#8a6d1e" stroke-width="2"/><rect x="850.0" y="335.0" width="30" height="68.0" rx="4" fill="#f0cd2f" stroke="#7a6410" stroke-width="1.5"/><path d="M854.0 369.0H876.0" stroke="#b8961a" stroke-width="1.5"/><path d="M880.0 344.0 L925.0 344.0 L925.0 465.0 L950.0 465.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M880.0 344.0 L925.0 344.0 L925.0 465.0 L950.0 465.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="880.0" cy="344.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="950.0" cy="465.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M880.0 394.0 L905.0 394.0 L905.0 480.0 L950.0 480.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M880.0 394.0 L905.0 394.0 L905.0 480.0 L950.0 480.0" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="880.0" cy="394.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="950.0" cy="480.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><text x="695" y="649" font-size="17" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_D pin 6 to CTRL IN 3</text><text x="695" y="611" font-size="17" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_D pin 10 (GND) to CTRL IN 1</text><text x="175" y="30" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="175" y="845" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="368" y="316" font-size="17" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">3 A fuse</text><text x="1065" y="538" font-size="20" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V fan</text><text x="1065" y="562" font-size="17" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">black -, red +</text><text x="650" y="26" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">XT30 plugs on the supply and the load</text></svg>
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
  <svg viewBox="0 0 1200 920" role="img" aria-labelledby="xb-ssb-fan-out-t"><title id="xb-ssb-fan-out-t">One ten-pin port G_F of a Smoothieboard V2 Prime goes by ribbon cable to the Y IN socket of a screw-terminal breakout. Terminals P3, P4 and P5 each carry the command wire of one small MOSFET basic output board, to pin 3 of its CTRL IN header at the bottom edge. The ground wires of the three boards are joined in a splice connector and go to the GND terminal; each goes to pin 1 of a CTRL IN header.</title><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="30.0" width="300.0" height="300.0"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/equipment/raw-pins-screw-terminal-breakout-diagram.webp" x="340.0" y="40.0" width="420.0" height="297.6"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-diagram.png" x="90.0" y="470.0" width="255.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-diagram.png" x="490.0" y="470.0" width="255.0" height="340.0"/><image href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-diagram.png" x="890.0" y="470.0" width="255.0" height="340.0"/><path d="M153.4 193.8 L322.0 193.8 L322.0 16.0 L437.0 16.0 L437.0 76.3" fill="none" stroke="#0d0f12" stroke-width="14" stroke-linejoin="round"/><path d="M153.4 193.8 L322.0 193.8 L322.0 16.0 L437.0 16.0 L437.0 76.3" fill="none" stroke="#a3a3a3" stroke-width="10" stroke-linejoin="round"/><path d="M687.8 279.4 L687.8 355.0 L1185.0 355.0 L1185.0 865.0 L1002.1 865.0 L1002.1 782.7" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M687.8 279.4 L687.8 355.0 L1185.0 355.0 L1185.0 865.0 L1002.1 865.0 L1002.1 782.7" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><circle cx="687.8" cy="279.4" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1002.1" cy="782.7" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><path d="M1002.1 865.0 L202.1 865.0 L202.1 782.7" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1002.1 865.0 L202.1 865.0 L202.1 782.7" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><circle cx="1002.1" cy="865.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="202.1" cy="782.7" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><path d="M602.1 865.0 L602.1 782.7" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M602.1 865.0 L602.1 782.7" fill="none" stroke="#c9ced6" stroke-width="4" stroke-linejoin="round"/><circle cx="602.1" cy="865.0" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><circle cx="602.1" cy="782.7" r="5" fill="#c9ced6" stroke="#0d0f12" stroke-width="1.5"/><rect x="1173" y="343" width="24" height="24" rx="4" fill="#ff9f43" stroke="#7a4a12"/><path d="M473.4 279.4 L473.4 380.0 L365.0 380.0 L365.0 840.0 L232.9 840.0 L232.9 782.7" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M473.4 279.4 L473.4 380.0 L365.0 380.0 L365.0 840.0 L232.9 840.0 L232.9 782.7" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><circle cx="473.4" cy="279.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="232.9" cy="782.7" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><path d="M504.0 279.4 L504.0 402.0 L765.0 402.0 L765.0 840.0 L632.9 840.0 L632.9 782.7" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M504.0 279.4 L504.0 402.0 L765.0 402.0 L765.0 840.0 L632.9 840.0 L632.9 782.7" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><circle cx="504.0" cy="279.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="632.9" cy="782.7" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><path d="M534.7 279.4 L534.7 424.0 L1165.0 424.0 L1165.0 840.0 L1032.9 840.0 L1032.9 782.7" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M534.7 279.4 L534.7 424.0 L1165.0 424.0 L1165.0 840.0 L1032.9 840.0 L1032.9 782.7" fill="none" stroke="#3a6fd8" stroke-width="4" stroke-linejoin="round"/><circle cx="534.7" cy="279.4" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1032.9" cy="782.7" r="5" fill="#3a6fd8" stroke="#0d0f12" stroke-width="1.5"/><text x="160" y="352" font-size="18" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="314" y="12" font-size="16" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="1165" y="340" font-size="15" text-anchor="end" fill="#ff9f43" stroke="#0d0f12" stroke-width="4" paint-order="stroke">splice: one wire in, three out</text><text x="218" y="900" font-size="16" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">board 1: P3 to CTRL IN 3, GND to CTRL IN 1</text><text x="618" y="900" font-size="16" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">board 2: P4 to CTRL IN 3, GND to CTRL IN 1</text><text x="1018" y="900" font-size="16" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">board 3: P5 to CTRL IN 3, GND to CTRL IN 1</text></svg>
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

The [configuration examples](#configuration) each show the whole wiring for one kind of load: [fan](#get-started), [solenoid valve](#config-solenoid), [light](#config-light), [air assist](#config-air) and [hardware PWM](#config-pwm). The same rules apply to all of them.

- **Fuse.** One 3&nbsp;A fuse in the supply positive, close to the supply. Slow-blow, so a fan or pump can start. The board itself has no fuse or current limit. This fuse protects the wiring from a short circuit, a stalled motor or a reversed supply; it is not shown to blow before the small transistor or the flyback diode is damaged, so after a fault, check that the output still switches.
- **Polarity of the supply.** Check it before plugging in. A reversed supply is not blocked: it flows through the flyback diode and the transistor until the fuse blows, and it can destroy either part first (without a fuse, it will).
- **Supply voltage.** At most 24&nbsp;V. The transistor is rated 30&nbsp;V and there is no surge clamp; a 24&nbsp;V supply leaves room for normal ripple, not for a 36&nbsp;V or 48&nbsp;V supply.
- **Wire size.** 0.5&nbsp;mm² (20&nbsp;AWG) copper is enough for 2&nbsp;A; 1.5&nbsp;mm² (16&nbsp;AWG) is the largest the XT30 solder cups and the 5&nbsp;mm terminal are made for. These are common-practice figures for chassis wiring, not a rating of this board.
- **One connector per side.** Use the XT30, the screw terminal or the pin row, never two on the same side.
- **The positive stays live.** The board switches the load's negative wire. The load's positive contact carries supply voltage whenever the supply is on, even while the load is off. Turn the supply off before touching the load wiring.
- **Shared ground.** The supply's negative is joined to the controller's ground on this board. That is normal for a low-side switch, but keep the supply's negative wire to the board short and thick, and do not use the Gadgeteer ribbon or the CTRL IN wires as a return path for the load.
- **Inductive loads.** Fans, pumps, solenoids and small motors are fine: the flyback diode D1 takes their current when the switch opens. The coil needs no diode of its own.
- **Polarity of the load.** Fans, pumps and LED strips have a black (negative) and a red (positive) wire: black to **-**, red to **+**. Solenoid coils have no polarity.
- **Strain relief.** Tie the wires down through the cable-tie holes beside each connector, so a pulled cable does not lever the connector off the board.

## The lamps {#lights}

Two lamps in one line under the Gadgeteer sockets, on the component side. Each has a solder link on the back; cut it to keep that lamp dark, for example in a dark enclosure.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-yellow"></span>PWR</th><th><span class="xb-led xb-led-blue"></span>ON</th></tr></thead><tbody><tr><th>Where</th><td>Left, under Y IN (D2)</td><td>Right, under Y CHAIN (D3)</td></tr><tr><th>Lit means</th><td>The supply is present: the load's <b>+</b> is live</td><td>The transistor is on: the load's <b>-</b> is pulled to ground</td></tr><tr><th>Dark means</th><td>No supply</td><td>The output is off</td></tr><tr><th>Normal</th><td>On whenever the supply is on</td><td>Follows the command</td></tr><tr><th>Link on the back</th><td>JP10</td><td>JP11</td></tr></tbody></table></div>
{:/nomarkdown}

A dark lamp can also mean its link is cut or the lamp has failed. Both lamps are dim at a 5&nbsp;V supply (about 0.4&nbsp;mA) and brighter at 24&nbsp;V (about 3&nbsp;mA); they draw from the load supply, not from the controller. ON shows that the transistor is on, not that current flows: it also lights with no load plugged in.

## How it works {#how-it-works}

The command (Y IN pin 3, or CTRL IN pin 3 when JP1 is moved) goes through the 100&nbsp;&Omega; resistor R1 straight to the gate of the AO3400A transistor Q1; the 47&nbsp;k&Omega; resistor R2 holds the gate at ground when nothing drives it, so the output stays off with the cable unplugged or the controller starting up. At 3.3&nbsp;V on the gate (3.29&nbsp;V simulated, after the small drop across R1 and R2) the AO3400A is fully on: its datasheet guarantees at most 48&nbsp;m&Omega; already at 2.5&nbsp;V. Q1 connects the load's negative wire to the supply's negative. The load's positive is wired straight to the supply's positive.

When Q1 turns off, the current in a fan, pump or solenoid coil continues through the flyback diode D1 back to the supply's positive, so the voltage on the transistor stays near the supply voltage (24.4&nbsp;V simulated at a 24&nbsp;V supply) instead of spiking. The two lamps run from the load supply through 6.8&nbsp;k&Omega; resistors.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 250" role="img" aria-labelledby="xb-ssb-path-t"><title id="xb-ssb-path-t">Signal and power path of the small MOSFET basic output: the command from Y IN pin 3 or CTRL IN pin 3, selected by JP1, goes through R1 to the gate of Q1, with R2 to ground. Q1 connects the load negative to the supply negative. The supply positive goes straight to the load positive. The flyback diode D1 is across the load.</title>
  <g font-size="14" font-weight="700" fill="#eaeaea" text-anchor="middle">
    <rect x="20" y="20" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="100" y="55">Command</text><text x="100" y="76" font-size="12" font-weight="400" fill="#b3b3b3">Y IN 3 or CTRL IN 3</text>
    <rect x="215" y="20" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="295" y="55">Link JP1</text><text x="295" y="76" font-size="12" font-weight="400" fill="#b3b3b3">chooses the input</text>
    <rect x="430" y="20" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="510" y="55">R1 100 Ω</text><text x="510" y="76" font-size="12" font-weight="400" fill="#b3b3b3">R2 47 kΩ to ground</text>
    <rect x="625" y="20" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="705" y="55">Transistor Q1</text><text x="705" y="76" font-size="12" font-weight="400" fill="#b3b3b3">AO3400A</text>
    <rect x="820" y="20" width="160" height="210" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="900" y="110">Load</text><text x="900" y="131" font-size="12" font-weight="400" fill="#b3b3b3">J5, J7 or J7H</text><text x="900" y="152" font-size="12" font-weight="400" fill="#b3b3b3">D1 across it</text>
    <rect x="20" y="150" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="100" y="185">Supply +</text><text x="100" y="206" font-size="12" font-weight="400" fill="#b3b3b3">J4, J6 or J6H, fused</text>
    <rect x="625" y="150" width="160" height="80" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="705" y="185">Supply −</text><text x="705" y="206" font-size="12" font-weight="400" fill="#b3b3b3">shared ground</text>
  </g>
  <g stroke="#5fb3ff" stroke-width="3" fill="none"><path d="M180 60H212"/><path d="M375 60H427"/><path d="M590 60H622"/><path d="M785 60H817"/><path d="M180 190H600"/><path d="M600 190V240H900V233"/><path d="M705 103V147"/></g>
  <g fill="#5fb3ff"><path d="M206 54L215 60L206 66Z"/><path d="M421 54L430 60L421 66Z"/><path d="M616 54L625 60L616 66Z"/><path d="M811 54L820 60L811 66Z"/><path d="M894 239L900 230L906 239Z"/><path d="M699 141L705 150L711 141Z"/></g>
  <text x="380" y="182" font-size="12" fill="#b3b3b3">supply positive, straight to the load</text>
  </svg>
  </div>
  <figcaption>Command along the top. The supply's positive goes straight to the load's positive (bottom); the transistor connects the load's negative to the supply's negative, which is also the controller's ground.</figcaption>
</figure>
{:/nomarkdown}

## Options {#options}

All solder links are on the back.

| Link | As delivered | Change it to |
| --- | --- | --- |
| JP1, command source | Pads 1 and 2 bridged: command from **Y IN** pin 3 | Cut the 1–2 bridge, check it is open, then bridge pads 2 and 3: command from **CTRL IN** pin 3 |
| JP4 to JP9, chain links | Closed: Y IN pins 4–9 pass on to Y CHAIN pins 3–8 | Cut one to stop that command from reaching the boards further along |
| JP10, JP11, lamp links | Closed: lamp works | Cut to keep that lamp dark (JP10 PWR, JP11 ON) |

Power down both sides before changing a link. Bridge only one pair of JP1. With JP1 set for CTRL IN, Y IN pin 3 is unused on this board and does not continue to Y CHAIN. With JP1 open on both sides, the output stays off.

The four test pads on the back are printed GND, GATE, EXT_PWR (supply positive) and LOAD_NEG (load negative), for a multimeter or an oscilloscope probe.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>PWR dark</td><td>No supply at the board, the supply is reversed, or the fuse has blown.</td><td>Turn off. Measure the supply at the connector and check its polarity (on the XT30 <b>-</b> is upper, on the screw terminal and pin row <b>+</b> is upper). If the fuse blew, find out why before replacing it.</td></tr>
    <tr><td>The fuse blows when the supply is plugged in</td><td>The supply is reversed, or the load wiring is shorted.</td><td>Check the supply polarity, then measure the load: at 24&nbsp;V its resistance must be at least 12&nbsp;&Omega; (2&nbsp;A). After a reversed supply, check that the output still switches: the flyback diode or the transistor may be damaged.</td></tr>
    <tr><td>The fuse blows when the load turns on</td><td>The load draws too much, or is shorted or stalled.</td><td>Check the load's current; this board is for 2&nbsp;A at most.</td></tr>
    <tr><td>ON never lights</td><td>The command does not reach the transistor.</td><td>Check the configured pin is the one that reaches the selected input (pin 3 of the socket the ribbon comes from), the ribbon direction, and JP1. Measure GATE on the back: about 3.3&nbsp;V when on.</td></tr>
    <tr><td>ON lit, load off</td><td>The load wiring is open.</td><td>Measure load <b>+</b> to load <b>-</b>: it should read the supply voltage. Check the plug or screws.</td></tr>
    <tr><td>ON lit with the output commanded off</td><td>Something else pulls the load's negative to ground.</td><td>Check that the load's negative wire does not touch the machine frame or another ground.</td></tr>
    <tr><td>Q1 gets hot</td><td>Too much current, or hardware PWM at a high frequency.</td><td>Keep to 2&nbsp;A, and to 1&nbsp;kHz with <code>hwpwm</code> at full current (<a href="#config-pwm">why</a>).</td></tr>
    <tr><td>A fan hums or does not change speed</td><td>Its own electronics do not like a pulsed supply.</td><td>Use <code>output_type = digital</code> for that fan, or a fan with a separate PWM wire.</td></tr>
    <tr><td>Wrong board switches in a chain</td><td>A board was added or removed, or a chain link is cut.</td><td>Count the boards from the controller: the first uses pin 3, the second pin 4, and so on. Check JP4 to JP9.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/). Say your supply voltage, your load, how JP1 is set and which lamps are lit.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram, version 3.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-bom.csv">Parts list, as delivered (CSV)</a></td><td>Every component with its value, footprint and manufacturer part number: XT30s fitted.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-bom-terminal-5mm.csv">Parts list, screw terminals (CSV)</a></td><td>The same board built with the 5&nbsp;mm screw terminals instead of the XT30s.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-bom-header-2.54mm.csv">Parts list, pin rows (CSV)</a></td><td>The same board built with the 2.54&nbsp;mm rows.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-gerbers.zip">Gerber and drill files (ZIP)</a></td><td>Two-layer fabrication files, as checked by the design-rule check.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-kicad.zip">KiCad project (ZIP)</a></td><td>Schematic, board and rules, for KiCad 9.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page, at full resolution.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-isometric.png">Populated board render (PNG)</a></td><td>Component-side isometric view.</td></tr>
    <tr><td><a href="/images/extensions/single-channel-small-mosfet-basic-output/v03/single-channel-small-mosfet-basic-output-back.png">Underside render (PNG)</a></td><td>The solder links, test pads and printed version on the underside.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
<svg viewBox="0 0 960 570" role="img" aria-labelledby="xb-ssb-mount-t"><title id="xb-ssb-mount-t">Mounting drawing of the small MOSFET basic output board, component side: outline 40 by 54 millimetres with 4 mounting holes and 4 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="320.0" y="78.0" width="320.0" height="432.0" rx="8.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M320.0 56H640.0"/><path d="M320.0 50V62"/><path d="M640.0 50V62"/><path d="M666.0 78.0V510.0"/><path d="M660.0 78.0h12"/><path d="M660.0 510.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">40</text>
  <text x="678.0" y="299.0" font-size="15" font-weight="700" fill="#e6ebf2">54</text>
  <circle cx="320.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="308.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M262.0 104.0h30" fill="none"/><path d="M296.0 104.0l-8 -4v8z"/><path d="M262.0 104.0v30" fill="none"/><path d="M262.0 138.0l-4 -8h8z"/></g>
  <text x="300.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="258.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="360.0" cy="158.0" r="12.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M347.0 158.0h26M360.0 145.0v26" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="351.0" y="187.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 10.00</text>
  <circle cx="600.0" cy="158.0" r="12.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M587.0 158.0h26M600.0 145.0v26" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="609.0" y="187.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  35.00, 10.00</text>
  <circle cx="360.0" cy="478.0" r="12.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M347.0 478.0h26M360.0 465.0v26" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="376.0" y="483.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 50.00</text>
  <circle cx="600.0" cy="478.0" r="12.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M587.0 478.0h26M600.0 465.0v26" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="584.0" y="483.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  35.00, 50.00</text>
  <circle cx="352.0" cy="418.8" r="12.8" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="408.0" cy="418.8" r="12.8" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="552.0" cy="418.8" r="12.8" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="608.0" cy="418.8" r="12.8" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="480.0" y="402.8" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="554.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 40 × 54&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>35.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>50.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>35.00</td><td>50.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>4.00</td><td>42.60</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>11.00</td><td>42.60</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>29.00</td><td>42.60</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>36.00</td><td>42.60</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Measure hole centres from the top-left corner with the component side up, X increasing to the right and Y increasing down. The four M3 holes form a 30 × 40&nbsp;mm rectangle on the 10&nbsp;mm grid; the top pair sits 10&nbsp;mm down, below the Gadgeteer sockets. Keep at least 5&nbsp;mm of air beside the side edges for the XT30 plugs and the screw-terminal wires, and room below the bottom edge for the CTRL IN housing.

## Appendix: electrical specifications {#electrical}

The last column gives the source of each figure. A dash means the figure does not apply. **Open** means not specified.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage</td><td>J4, J6 or J6H</td><td>5 V</td><td>12 or 24 V</td><td>24 V</td><td>Design range. Q1 and D1 are rated 30&nbsp;V and 60&nbsp;V (datasheets); no surge clamp</td></tr>
    <tr><td>Load current, continuous</td><td>J5, J7 or J7H</td><td>—</td><td>—</td><td>2 A</td><td>Set by Q1's heating: 0.27&nbsp;W at the hot, worst-case resistance, 34&nbsp;K rise at 125&nbsp;K/W (datasheet, 1 square inch of copper). Connectors: XT30PW 15&nbsp;A, 5&nbsp;mm terminal 17.5&nbsp;A, 2.54&nbsp;mm pin about 3&nbsp;A. Not measured</td></tr>
    <tr><td>On-resistance of Q1</td><td>Q1</td><td>—</td><td>—</td><td>48 mΩ</td><td>AO3400A datasheet maximum at 2.5&nbsp;V gate, 25&nbsp;°C; about 1.4 times that when hot</td></tr>
    <tr><td>Reverse supply</td><td>J4, J6 or J6H</td><td>Not blocked</td><td>—</td><td>—</td><td>Current flows through D1 and Q1's body diode; only the external fuse stops it</td></tr>
    <tr><td>Command, logic high</td><td>Y IN 3 or CTRL IN 3</td><td>2.5 V</td><td>3.3 V</td><td>12 V</td><td>Lower: the gate voltage at which the on-resistance is guaranteed. Upper: Q1's gate rating (datasheet)</td></tr>
    <tr><td>Command, logic low</td><td>Y IN 3 or CTRL IN 3</td><td>—</td><td>—</td><td>0.4 V</td><td>Below Q1's lowest gate threshold (datasheet)</td></tr>
    <tr><td>Command current</td><td>Y IN 3 or CTRL IN 3</td><td>—</td><td>≈ 70 µA</td><td>—</td><td>Calculated at 3.3&nbsp;V: R1 plus R2, plus the gate charge at each edge</td></tr>
    <tr><td>Turn-on time</td><td>Q1 gate</td><td>—</td><td>0.2 µs</td><td>—</td><td>Simulated, gate rise to 90&nbsp;% from an ideal 3.3&nbsp;V step (linear model, no Miller plateau)</td></tr>
    <tr><td>Switching loss at 24 V, 2 A</td><td>Q1</td><td>—</td><td>0.02 W at 1 kHz</td><td>0.19 W at 10 kHz</td><td>Calculated from about 0.8&nbsp;&micro;s of total edge time per cycle. Not simulated or measured</td></tr>
    <tr><td>Software PWM frequency</td><td>Command</td><td>—</td><td>—</td><td>1 kHz</td><td>The firmware's sigma-delta PWM (2000 updates a second) switches at most once per update. Not measured</td></tr>
    <tr><td>Hardware PWM frequency</td><td>CTRL IN 3</td><td>—</td><td>1 kHz</td><td>10 kHz</td><td>1&nbsp;kHz for full current; at 10&nbsp;kHz keep to 1&nbsp;A (calculated). Above 10&nbsp;kHz: not checked</td></tr>
    <tr><td>Lamp current</td><td>PWR, ON</td><td>0.3 mA</td><td>—</td><td>3.2 mA</td><td>Simulated at 5&nbsp;V and 24&nbsp;V supply, from the load supply</td></tr>
    <tr><td>Isolation</td><td>Controller to load side</td><td>—</td><td>None</td><td>—</td><td>Grounds joined on the board</td></tr>
    <tr><td>Ambient temperature</td><td>Board</td><td>Open</td><td>Open</td><td>Open</td><td>Not specified</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Current rating against copper

The power paths are filled copper areas, not tracks: load negative 413&nbsp;mm² on the top layer, supply positive 843&nbsp;mm² on the bottom layer, and ground planes on both layers. The supply positive copper is narrowest where a 2.95&nbsp;mm wide strip, above the test pads, joins the supply side to the load side; the load negative copper is narrowest where its 2.8&nbsp;mm wide tab reaches the transistor. The copper weight is not yet chosen, so the copper's current capacity is **Open**: it has not been calculated. At 2&nbsp;A these areas are large compared with the current, but that is a judgement, not a calculation or a measurement.

### Simulation results

Circuit simulations in ngspice of the gate drive, the lamps, the switch's conduction loss and the voltage at turn-off, using the values on the board. They check the design calculations; they are not measurements of a built board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Quantity</th><th>Simulated</th><th>Accepted range</th><th>Result</th></tr></thead>
  <tbody>
    <tr><td>Gate rise to 90&nbsp;% (linear model)</td><td>0.20&nbsp;&micro;s</td><td>at most 1.00&nbsp;&micro;s</td><td>pass</td></tr>
    <tr><td>Settled gate voltage, 3.3&nbsp;V command</td><td>3.29&nbsp;V</td><td>3.20&nbsp;V to 3.30&nbsp;V</td><td>pass</td></tr>
    <tr><td>PWR lamp current at 5&nbsp;V</td><td>0.44&nbsp;mA</td><td>0.3 to 1.0&nbsp;mA</td><td>pass</td></tr>
    <tr><td>PWR lamp current at 24&nbsp;V</td><td>3.24&nbsp;mA</td><td>2.0 to 5.0&nbsp;mA</td><td>pass</td></tr>
    <tr><td>ON lamp current at 5&nbsp;V</td><td>0.32&nbsp;mA</td><td>0.2 to 1.0&nbsp;mA</td><td>pass</td></tr>
    <tr><td>ON lamp current at 24&nbsp;V</td><td>3.12&nbsp;mA</td><td>2.0 to 5.0&nbsp;mA</td><td>pass</td></tr>
    <tr><td>Lamp resistor dissipation at 26&nbsp;V</td><td>0.085&nbsp;W</td><td>at most 0.1&nbsp;W (0603 rating)</td><td>pass</td></tr>
    <tr><td>Switch conduction loss at 2&nbsp;A, hot, worst case</td><td>0.269&nbsp;W</td><td>at most 0.3&nbsp;W</td><td>pass</td></tr>
    <tr><td>Junction rise at 125&nbsp;K/W</td><td>33.6&nbsp;K</td><td>at most 40&nbsp;K</td><td>pass</td></tr>
    <tr><td>Drain peak at turn-off, 24&nbsp;V inductive load</td><td>24.4&nbsp;V</td><td>24 to 26&nbsp;V</td><td>pass</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated: switching loss and the gate's Miller plateau (the gate model is linear; the switching loss above is calculated), copper temperature rise, supply surges (the board has no clamp), and lamp brightness.

## Appendix: datasheets {#datasheets}

The first page of the datasheet of the transistor, the diode and the power connector. Click a page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-basic-output/datasheets/ao3400a.pdf"><img src="/images/extensions/single-channel-small-mosfet-basic-output/datasheets/ao3400a-page1.png" alt="First page of the AO3400A datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-basic-output/datasheets/ao3400a.pdf">AO3400A 30V N-Channel MOSFET</a> — Alpha &amp; Omega Semiconductor, 5 pages. The load switch Q1.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-basic-output/datasheets/b560c.pdf"><img src="/images/extensions/single-channel-small-mosfet-basic-output/datasheets/b560c-page1.png" alt="First page of the B520C datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-basic-output/datasheets/b560c.pdf">B520C - B560C 5.0 A Surface-Mount Schottky Barrier Rectifier</a> — Diodes Incorporated, 5 pages. The flyback diode D1.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-small-mosfet-basic-output/datasheets/xt30pw-m.pdf"><img src="/images/extensions/single-channel-small-mosfet-basic-output/datasheets/xt30pw-m-page1.png" alt="First page of the XT30PW datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-small-mosfet-basic-output/datasheets/xt30pw-m.pdf">XT30PW right-angle PCB connector</a> — Amass, 1 page. The supply and load sockets J4 and J5: 15&nbsp;A continuous, 30&nbsp;A peak.</figcaption>
</figure>
{:/nomarkdown}
