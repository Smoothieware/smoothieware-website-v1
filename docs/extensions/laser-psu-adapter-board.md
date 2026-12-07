---
layout: default
title: "Laser PSU adapter board"
description: "Connect a CO2 laser power supply to Smoothieboard V2 with four hardware interlock loops: pinout, wiring, configuration and troubleshooting."
permalink: /extensions/laser-psu-adapter-board
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Laser control</p>
    <span id="laser-psu-adapter-board"></span>
    <p class="xb-lead">Connect a CO2 laser power supply to your Smoothieboard, and let four switches decide whether it may fire: the lid, the cooling water, and two more of your choice. When any of them opens, logic chips on the board block the laser by themselves, without waiting for the firmware.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/laser-psu-adapter-board/v29/laser-psu-adapter-board-assembly-diagram.png" alt="Top view of the laser PSU adapter board: two four-way screw terminals along the lower edge for the four protection loops, a six-way laser supply screw terminal along the top edge with a six-pin header below it, two ribbon-cable sockets on the left edge, a row of five lamps across the middle and four more lamps at the lower right.">
    <figcaption>Top view, drawn from the board's design files. The connector shapes are stylized.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>4</b><span>protection loops for normally closed switches</span></div>
  <div class="xb-stat"><b>3</b><span>outputs to the laser supply: power, fire, enable</span></div>
  <div class="xb-stat"><b>Hardware</b><span>gating: an open loop blocks all three outputs with no firmware involved</span></div>
  <div class="xb-stat"><b>5</b><span>status signals back to the controller, and nine LEDs</span></div>
  <div class="xb-stat"><b>5 V</b><span>output levels, from 3.3&nbsp;V controller signals</span></div>
  <div class="xb-stat"><b>70 × 50</b><span>millimetres, four M3 mounting holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>A CO2 laser can blind and burn in an instant, and its power supply produces lethal high voltage.</strong> This board is not a certified safety device and must not be the only thing protecting people. Keep the laser's own key switch, emergency stop and enclosure in place, wear eye protection rated for your laser, and never work on the supply's wiring while it is plugged in.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  This design has not been physically qualified. Do not connect it to a laser or replace an existing interlock until its wiring, power-loss behavior and stopping response have been independently verified for your supply and machine.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Protection loops</td><td>4 inputs for normally closed, voltage-free switch contacts (lid switch, water-flow switch, emergency stop contact, and so on). A loop is healthy while its switch connects <b>S</b> to <b>G</b>.</td></tr>
    <tr><td>Loop test current</td><td>About 1&nbsp;mA through each closed switch, from the board's 5&nbsp;V supply (calculated)</td></tr>
    <tr><td>Response</td><td>Opening a loop blocks the outputs with no added delay. After a loop closes again, the outputs return roughly 0.1&nbsp;s later (0.03 to 0.2&nbsp;s depending on part tolerances), so a bouncing switch keeps the laser off (simulated).</td></tr>
    <tr><td>Outputs to the laser supply</td><td><b>PWM</b>: power level, 0 to 5&nbsp;V pulses. <b>TTL</b>: fire signal, 5&nbsp;V logic. Both come from <a href="/images/extensions/laser-psu-adapter-board/datasheets/sn74ahct08.pdf">SN74AHCT08</a> AND gates and <a href="/images/extensions/laser-psu-adapter-board/datasheets/sn74ahct86.pdf">SN74AHCT86</a> polarity gates. <b>WP</b>: enable line, a <a href="/images/extensions/laser-psu-adapter-board/datasheets/2n7002.pdf">2N7002</a> transistor that connects the supply's enable terminal (printed P or WP) to ground while firing is permitted.</td></tr>
    <tr><td>Output polarity</td><td>As delivered: PWM active high, TTL active low. Each can be reversed with a solder link.</td></tr>
    <tr><td>Status to the controller</td><td>PERMIT (high while all loops are closed) and one fault signal per loop (high while that loop is open), 3.3&nbsp;V logic from <a href="/images/extensions/laser-psu-adapter-board/datasheets/sn74lvc14a.pdf">SN74LVC14A</a> Schmitt-trigger inverters and a <a href="/images/extensions/laser-psu-adapter-board/datasheets/74hc4002.pdf">74HC4002</a> NOR gate</td></tr>
    <tr><td>Indicators</td><td>9 LEDs, all on the component side. 4 red, one per loop, lit while that loop is open. 1 green PERMIT, lit while firing is permitted. Red 5V and green 3V3, lit while the output stage and the logic have power. Blue PWM and blue FIRE, lit while a power or fire command from the controller is passed to the laser supply.</td></tr>
    <tr><td>Control connector</td><td>2×5-pin, 1.27&nbsp;mm pitch Gadgeteer socket, type Y with PWM on pin 3 and TTL on pin 4</td></tr>
    <tr><td>Laser supply connector</td><td>Two equivalent six-pin connections: a 5.00&nbsp;mm screw terminal along the top edge and a 2.54&nbsp;mm Molex KK&nbsp;254 header just below it</td></tr>
    <tr><td>Loop terminals</td><td>Two 4-way screw terminals, 5.00&nbsp;mm pitch, each with a 2.54&nbsp;mm four-pin row behind it for a plug-in cable instead</td></tr>
    <tr><td>Power</td><td>3.3&nbsp;V and 5&nbsp;V from the controller through the ribbon cable, passed on to the CHAIN socket. The output stage can instead take its 5&nbsp;V from the laser supply; that 5&nbsp;V never reaches the controller or the CHAIN socket.</td></tr>
    <tr><td>Loop input protection</td><td>Each loop input carries protection parts intended to survive an accidental connection of up to 48&nbsp;V DC in either polarity (simulation found no part over its rating). The inputs are for switch contacts only: never connect a voltage to them on purpose.</td></tr>
    <tr><td>Isolation</td><td>None. Controller ground, loop ground and laser supply ground are the same net.</td></tr>
    <tr><td>Size</td><td>70 × 50&nbsp;mm, four M3 mounting holes and two pairs of cable-tie holes</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> and Smoothieware V2 firmware, using the standard <a href="/laser">laser module</a> with a chain or harness that routes a supported PWM output to adapter pin 3</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its limits and its basis is in the [electrical specifications](#electrical) appendix; the hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the loop terminals along the lower edge.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/laser-psu-adapter-board/v29/laser-psu-adapter-board-assembly-diagram.png" alt="Top view of the laser PSU adapter board with eleven numbered markers that are explained in the list below.">
      <a class="xb-mk" href="#tour-1" style="left:45.80%;top:87.50%" aria-label="1: loop terminals">1<span class="xb-pop"><b>Loop terminals</b> — eight screws along the bottom edge, a pair per loop, printed <b>S3 G S4 G</b> on the left block and <b>S1 G S2 G</b> on the right. Each safety switch goes between an S and the G beside it. <i>The left block carries loops 3 and 4.</i></span></a>
      <a class="xb-mk" href="#tour-2" style="left:56.50%;top:65.50%" aria-label="2: plug-in loop rows">2<span class="xb-pop"><b>Plug-in loop rows</b> — a 2.54&nbsp;mm four-pin row behind each terminal block, with the same pins in the same order, for a plug-in cable instead of screws. <i>Use the screws or the row at each block, not both.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:37.50%;top:41.50%" aria-label="3: loop fault lights">3<span class="xb-pop"><b>Loop fault lights</b> — four red lamps printed <b>L1</b> to <b>L4</b>, with LOOP FAULT below them. One lights while its loop is open, which tells you which switch stopped the laser.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:65.30%;top:41.50%" aria-label="4: permit light">4<span class="xb-pop"><b>PERMIT light</b> — green, lit while all four loops are closed and firing is permitted. <i>A dark lamp does not prove the laser is safe.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:34.00%;top:29.80%" aria-label="5: loop logic">5<span class="xb-pop"><b>Loop logic</b> — three chips that clean up the four switch signals and decide PERMIT: yes only if every loop is closed.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-6" style="left:87.20%;top:40.00%" aria-label="6: output gates">6<span class="xb-pop"><b>Output gates</b> — two chips that pass the controller&rsquo;s PWM and fire signals only while PERMIT is yes, set their polarity and convert them to 5&nbsp;V.</span></a>
      <a class="xb-mk xb-pr" href="#tour-7" style="left:85.50%;top:61.00%" aria-label="7: power and command lights">7<span class="xb-pop"><b>Power and command lights</b> — <b>5V</b> (red) and <b>3V3</b> (green) light while the board has power; <b>PWM</b> and <b>FIRE</b> (blue) light while a power or fire command is passed to the laser supply.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-8" style="left:6.90%;top:33.20%" aria-label="8: Y IN socket">8<span class="xb-pop"><b>Y IN</b> — the ribbon-cable socket to your Smoothieboard. <i>See the pinout.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-9" style="left:6.90%;top:66.80%" aria-label="9: CHAIN socket">9<span class="xb-pop"><b>CHAIN</b> — the second ribbon socket, which passes the controller&rsquo;s power, ground and any lines you select on to another board. <i>See the CHAIN socket.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-10" style="left:58.80%;top:29.80%" aria-label="10: laser supply header">10<span class="xb-pop"><b>Laser supply connectors</b> — the six-way screw terminal along the top edge and the six-pin header below it have the same pinout, printed <b>H L P G IN 5V</b>. Use either connector.</span></a>
      <a class="xb-mk xb-pb" href="#tour-10" style="left:72.20%;top:12.50%" aria-label="11: laser supply screw terminal">11<span class="xb-pop"><b>Laser supply connectors</b> — the six-way screw terminal along the top edge and the six-pin header below it have the same pinout, printed <b>H L P G IN 5V</b>. Use either connector.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Loop terminals</b> — eight screws along the bottom edge, a pair per loop, printed <b>S3 G S4 G</b> on the left block and <b>S1 G S2 G</b> on the right. Each safety switch goes between an S and the G beside it. <small>The left block carries loops 3 and 4.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Plug-in loop rows</b> — a 2.54&nbsp;mm four-pin row behind each terminal block, with the same pins in the same order, for a plug-in cable instead of screws. <small>Use the screws or the row at each block, not both.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Loop fault lights</b> — four red lamps printed <b>L1</b> to <b>L4</b>, with LOOP FAULT below them. One lights while its loop is open, which tells you which switch stopped the laser.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>PERMIT light</b> — green, lit while all four loops are closed and firing is permitted. <small>A dark lamp does not prove the laser is safe.</small></div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Loop logic</b> — three chips that clean up the four switch signals and decide PERMIT: yes only if every loop is closed.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Output gates</b> — two chips that pass the controller&rsquo;s PWM and fire signals only while PERMIT is yes, set their polarity and convert them to 5&nbsp;V.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Power and command lights</b> — <b>5V</b> (red) and <b>3V3</b> (green) light while the board has power; <b>PWM</b> and <b>FIRE</b> (blue) light while a power or fire command is passed to the laser supply.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Y IN</b> — the ribbon-cable socket to your Smoothieboard. <small>See the <a href="#pinout">pinout</a>.</small></div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>CHAIN</b> — the second ribbon socket, which passes the controller&rsquo;s power, ground and any lines you select on to another board. <small>See <a href="#chain-socket-and-rear-selectors">the CHAIN socket</a>.</small></div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Laser supply connectors</b> — the six-way screw terminal along the top edge and the six-pin header below it have the same pinout, printed <b>H L P G IN 5V</b>. Use either connector.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways. Markers 10 and 11 point to the two laser supply connectors. The two pairs of holes on the right take cable ties. The solder links (bypass, polarity, 5&nbsp;V source, chain selectors and lamp links) and the test pads are on the underside: see <a href="#options">options</a>.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

Use this pinout with the layout pictured in the board tour and supplied in the downloads. Identify the connectors by their printed labels and verify their pin numbering before wiring.

### Y IN: control connector

PWM and TTL occupy the first two signal positions so the adapter can sit at the end of a chain with only two signals left. The chain must deliver PWM to adapter pin 3, TTL to pin 4, and the two power rails and ground to pins 1, 2 and 10. All four local protect loops still govern the outputs. Leave diagnostic pins 5–9 disconnected wherever upstream boards use those lines.

For a Prime G_C connection, use a chain or harness that brings host pin 7 (its firmware-supported PWM output) to adapter pin 3, and host pin 4 to adapter pin 4. Verify power and ground continuity and isolate unused conductors before connecting the adapter. A straight-through cable from G_C does not provide the documented PWM channel on adapter pin 3.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Y IN pin</th><th>Function</th><th>Direction</th><th>What it does</th><th>Example G_C harness connection</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Power in</td><td>Powers the loop logic</td><td>—</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Power in</td><td>Powers the output stage and the loops, as delivered</td><td>—</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">PWM</span></td><td>From controller</td><td>Power command: wider pulses request more power</td><td>Host pin 7 (<code>PWM2_2</code>)</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">TTL</span></td><td>From controller</td><td>Fire command: high while the laser should be on</td><td><code>PD12</code></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-stat">FAULT 1</span></td><td>To controller</td><td>High while loop 1 is open</td><td>Optional host GPIO input</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-stat">FAULT 2</span></td><td>To controller</td><td>High while loop 2 is open</td><td>Optional host GPIO input</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-stat">PERMIT</span></td><td>To controller</td><td>High while all four loops are closed</td><td>Optional host GPIO input</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-stat">FAULT 3</span></td><td>To controller</td><td>High while loop 3 is open</td><td>Optional host GPIO input</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-stat">FAULT 4</span></td><td>To controller</td><td>High while loop 4 is open</td><td>Optional host GPIO input</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Power</td><td>Ground, shared with the loops and the laser supply</td><td>—</td></tr>
  </tbody>
</table></div>

<p>Both ribbon sockets run along the left edge. On each, the top row is pins 1 and 2 from left to right. Confirm the pin-one mark and polarity at both ends before applying power.</p>
{:/nomarkdown}

### CHAIN socket and rear selectors

With the default rear links, Y IN pins 5–9 report the four local faults and permit state in the order shown above. Use the alternate bridge only for a line that should pass to the next board. With power disconnected, cut the existing bridge and verify isolation before closing the alternate bridge. Each selector takes one setting.

| Y IN pin | Rear selector | Default local signal | Alternate CHAIN pin |
| --- | --- | --- | --- |
| 5 | SJ8 | FAULT 1 | 3 |
| 6 | SJ9 | FAULT 2 | 4 |
| 7 | SJ10 | PERMIT | 5 |
| 8 | SJ11 | FAULT 3 | 6 |
| 9 | SJ12 | FAULT 4 | 7 |

The socket printed **CHAIN**, below Y IN on the left edge, passes the controller's port on to a second board. Pin 1 carries the controller's 3.3&nbsp;V, pin 2 its 5&nbsp;V and pin 10 ground, wired straight from Y IN; the laser supply's 5&nbsp;V never reaches it. Pins 8 and 9 are not connected. The PWM and TTL commands on Y IN pins 3 and 4 are used by this board and do not continue. Keep SJ10 in its local position when the controller uses PERMIT for a firmware halt. The on-board interlock still uses all four loops, whatever the selectors are set to.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-lpa" board="laser PSU adapter" in_label="Y IN" chain_label="CHAIN" lane1="3.3 V, 5 V and ground (pins 1, 2, 10)" s1="direct" lane2="Y IN 5 to 9, through a rear selector" s2="open" lane3="Y IN 3 and 4: PWM and TTL, used here" s3="open" caption="As delivered every selector keeps its Y IN pin on this board's status signals, so only power and ground continue. A selector set to the alternate side passes its line to CHAIN, two pins lower." %}
{:/nomarkdown}

### Loop terminals

Each loop has two screws: **S** (the switch input) and the **G** beside it (ground). Wire a normally closed switch between the two.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Screws, left to right</th><th>S3</th><th>G</th><th>S4</th><th>G</th><th>S1</th><th>G</th><th>S2</th><th>G</th></tr></thead>
  <tbody>
    <tr><td>Belongs to</td><td colspan="2">Loop 3</td><td colspan="2">Loop 4</td><td colspan="2">Loop 1</td><td colspan="2">Loop 2</td></tr>
    <tr><td>Terminal block</td><td colspan="4">Left block (J4)</td><td colspan="4">Right block (J3)</td></tr>
  </tbody>
</table></div>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Between S and G</th><th>The board sees</th><th>Red LED</th><th>Fault signal</th></tr></thead>
  <tbody>
    <tr><td>Switch closed (connected)</td><td>Loop healthy</td><td>Off</td><td>Low</td></tr>
    <tr><td>Switch open, wire broken or unplugged</td><td>Loop open</td><td>On</td><td>High</td></tr>
    <tr><td>BYP link bridged</td><td>Loop always healthy, whatever is connected</td><td>Off</td><td>Low</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

All four G screws are the same ground as the controller. Use switches whose contacts are not connected to anything else.

### Laser supply connectors

Use either the 5.00 mm screw terminal J5 along the top edge or the 2.54 mm keyed header J2 just below it. Both follow the example supply’s order from left to right: **H, L, P, G, IN, 5V**. H is unconnected on the adapter. Leave the supply’s H terminal empty.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Position, left to right</th><th>Pin number</th><th>Marking</th><th>Function</th><th>Typical terminal on a CO2 laser supply</th></tr></thead>
  <tbody>
    <tr><td>1st</td><td>6</td><td><span class="xb-pill xb-p-gnd">H / NC</span></td><td>Unconnected on the adapter. Leave the active-high fire terminal empty.</td><td>H / TH</td></tr>
    <tr><td>2nd</td><td>5</td><td><span class="xb-pill xb-p-sig">L / TTL</span></td><td>Active-low fire command as delivered.</td><td>L / TL</td></tr>
    <tr><td>3rd</td><td>4</td><td><span class="xb-pill xb-p-c">P / WP</span></td><td>Enable line. Connected to ground while firing is permitted.</td><td>P / WP</td></tr>
    <tr><td>4th</td><td>3</td><td><span class="xb-pill xb-p-gnd">G</span></td><td>Ground.</td><td>G</td></tr>
    <tr><td>5th</td><td>2</td><td><span class="xb-pill xb-p-sig">IN / PWM</span></td><td>Power level. 0 to 5 V pulses, held at 0 V while firing is blocked.</td><td>IN</td></tr>
    <tr><td>6th</td><td>1</td><td><span class="xb-pill xb-p-5v">5V</span></td><td>Optional 5 V input from the supply. Leave empty with the default source link.</td><td>5V</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Terminal names differ between laser supplies. The last column shows the labels most CO2 supplies use; check the manual of yours before you connect anything. Pin 1 is at the right-hand end of both connectors when viewed as in the top drawing.

{::nomarkdown}
<p>J7 and J8 are alternate 2.54 mm contact rows for J3 and J4 respectively. Fit either connector at each loop position.</p>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>Smoothieboard V2 Prime</b><span>Running Smoothieware V2 with an available PWM output and a GPIO for TTL.</span></div>
  <div class="xb-card"><b>10-way ribbon cable</b><span>1.27&nbsp;mm pitch, 2×5 connector at the adapter. Use a chain or harness with the routing in the pinout section.</span></div>
  <div class="xb-card"><b>Normally closed switches</b><span>One per loop you use: lid, water flow, and so on. Voltage-free contacts that open when something is wrong.</span></div>
  <div class="xb-card"><b>A 6-way cable for the laser supply</b><span>Use the 5.00&nbsp;mm screw terminal or a 2.54&nbsp;mm Molex KK&nbsp;254 housing at the board end.</span></div>
  <div class="xb-card"><b>The manual of your laser supply</b><span>For the names and levels of its control terminals.</span></div>
  <div class="xb-card"><b>A multimeter</b><span>To check the outputs before the laser supply is connected.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

These steps take you from an unconnected board to outputs you have checked with a multimeter, with the laser supply not connected at all. Connect the supply only after step 6 works.

{::nomarkdown}
<p>The protection loop terminals run along the bottom edge, the laser supply connectors along the top edge and the two ribbon sockets down the left edge. Label the controller cable, the switch wires and the supply cable at both ends before you start.</p>

<ol class="xb-steps">
  <li class="xb-step">
    <h3>Switch everything off</h3>
    <p>Turn off the Smoothieboard and unplug the laser supply from the mains. Keep the laser supply unplugged throughout the bench test.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the ribbon cable</h3>
    <p>Connect the verified chain or harness to <b>Y IN</b>. Check the supply and ground contact positions. Use the pinout to verify that the two controller signals go to adapter pins 3 and 4.</p>
  </li>
  <li class="xb-step">
    <h3>Close all four loops</h3>
    <p>For now, put a short piece of wire between each <b>S</b> screw and the <b>G</b> beside it: four wire links in total. They stand in for your switches during the test.</p>
  </li>
  <li class="xb-step">
    <h3>Power the Smoothieboard and watch the LEDs</h3>
    <p class="xb-expect"><b>You should see:</b> the red <b>5V</b> and green <b>3V3</b> lamps at the lower right lit, the four red loop lamps <b>L1</b> to <b>L4</b> dark and the green <b>PERMIT</b> lamp lit. The blue <b>PWM</b> and <b>FIRE</b> lamps stay dark.</p>
    <p>Now pull one wire link out of its S screw.</p>
    <p class="xb-expect"><b>You should see:</b> the red lamp of that loop lights and PERMIT goes dark at once. Put the link back: the red lamp goes out and PERMIT returns a moment later.</p>
    <p>Repeat for the other three loops. If a loop does not behave like this, go to <a href="#troubleshooting">troubleshooting</a>.</p>
  </li>
  <li class="xb-step">
    <h3>Add the laser to your configuration</h3>
    <p>Copy the <a href="#configuration">configuration</a> below into the configuration file on the Smoothieboard's SD card, then restart the board. Leave the optional kill-button block out until step 6 has passed, so that the test shows the board blocking the outputs by itself.</p>
  </li>
  <li class="xb-step">
    <h3>Check the outputs with a multimeter</h3>
    <p>Set the multimeter to DC volts, black probe on a <b>GND</b> pin of the laser supply connector. With nothing commanded, <b>TTL</b> reads about 5&nbsp;V and <b>PWM</b> about 0&nbsp;V. Then send from the console:</p>
    <pre><code>fire 20</code></pre>
    <p class="xb-expect"><b>You should measure:</b> TTL drops to about 0&nbsp;V and PWM reads about 1&nbsp;V, the average of pulses that are on 20&nbsp;% of the time. The blue FIRE lamp lights and the blue PWM lamp glows dimly. Pull out one wire link: TTL returns to 5&nbsp;V, PWM to 0&nbsp;V and both blue lamps go dark, even though the command is still active.</p>
    <p>Send <code>fire off</code> when you are done, and put the link back.</p>
  </li>
  <li class="xb-step">
    <h3>Fit your switches, then connect the laser supply</h3>
    <p>Replace the wire links with your real switches, one loop at a time, and repeat step 4 by operating each switch. Bridge the <b>BYP</b> link of every loop you leave unused. Then follow <a href="#psu">Wiring the laser supply</a>.</p>
    <p class="xb-warn"><b>Laser hazard.</b> From the moment the supply is connected and plugged in, a command can fire the laser. Close the enclosure and wear your eye protection.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Use the [Laser module](/laser) to drive the two command inputs. Use an input module to read a status output. The examples below show the laser commands and two ways to respond when a protection loop opens.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Control the laser's power and firing from G-code</td><td><a href="/laser">Laser</a></td><td><a href="#config-laser">1. Laser</a></td></tr>
    <tr><td>Halt the machine when a protection loop opens</td><td><a href="/killbutton">Kill button</a></td><td><a href="#config-halt">2. Halt</a></td></tr>
    <tr><td>Pause the job while a loop is open, and resume after</td><td><a href="/switch">Switch</a>, with an input pin</td><td><a href="#config-pause">3. Pause</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Use example 2 or example 3, not both: each claims the pin that reads PERMIT.

### 1. Laser power and firing (Laser module) {#config-laser}

The example uses the G_C harness mapping above. For a different chain, use the host PWM channel and GPIO that actually reach adapter pins 3 and 4. If the file already has a `[pwm2]` or `[laser]` section, change the existing lines instead of adding a second section.

```ini
[pwm2]
frequency = 5000          # PWM frequency of header G_C, in Hz

[laser]
enable        = true
pwm_pin       = PWM2_2    # G_C pin 7 through harness to adapter pin 3
ttl_pin       = PD12      # G_C pin 4  ->  board TTL
maximum_power = 1.0       # highest duty cycle, 1.0 = 100 %
minimum_power = 0.0       # duty cycle at "zero" power
default_power = 0.8       # used when a move gives no S value
```

### 2. Halt the job when a loop opens (Kill button module) {#config-halt}

The board blocks the laser by itself, but the machine would keep moving through a job that is no longer cutting. To make Smoothieware halt as well, let it watch the PERMIT signal on adapter pin 7 with a free GPIO input. This example requires the extra wire from adapter pin 7 to host G_C pin 3:

```ini
[kill button]
enable        = true
pin           = PD14v     # Example: G_C pin 3 wired to adapter pin 7, low = not permitted
toggle_enable = true      # halted for as long as PERMIT is low
unkill_enable = true      # leaves the halted state when PERMIT returns
```

Smoothieware has one kill-button input. Use this only if you are not already using it for a real button.

### 3. Pause the job while a loop is open (Switch module with an input pin) {#config-pause}

A gentler alternative to example 2, with the same extra wire from adapter pin 7 to host G_C pin 3. A Switch entry watches PERMIT and suspends the job instead of halting the machine:

```ini
[switch]
permit.enable             = true
permit.input_pin          = PD14!v     # G_C pin 3 wired to adapter pin 7; active while PERMIT is low
permit.input_pin_behavior = momentary  # follow the signal
permit.output_on_command  = M600       # a loop opened: suspend the job
permit.output_off_command = M601       # all loops closed again: resume
```

The pin is checked fifty times a second. The board blocks the laser by itself and at once; this entry only stops the motion that would otherwise continue without cutting. Resuming a cut in the middle of a line can leave a mark: check the workpiece before you rely on it.

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>G1 X10 S0.5</code></td><td>Cutting move at 50&nbsp;% power. The laser is on only during <code>G1</code>, <code>G2</code> and <code>G3</code> moves.</td></tr>
    <tr><td><code>fire 20</code></td><td>Console command: fire at 20&nbsp;% until <code>fire off</code>. For testing.</td></tr>
    <tr><td><code>fire 20 500</code></td><td>Console command: fire at 20&nbsp;% for 500&nbsp;ms.</td></tr>
    <tr><td><code>fire off</code></td><td>Stop a test fire.</td></tr>
    <tr><td><code>fire status</code></td><td>Report whether a test fire is active.</td></tr>
    <tr><td><code>M221</code></td><td>Report the laser power scale and PWM frequency.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know

- **5000 Hz is a starting value we chose**, not a requirement. Use the PWM frequency your laser supply's manual asks for. The sample configuration files set `[pwm2]` to 50 Hz for hobby servos, which is far too slow for a laser.
- **The frequency applies to the whole header.** All four PWM-capable pins of G_C share it. Check the requirements of any other device sharing that timer.
- **Do not invert the signals in the configuration.** Leave `inverted_pwm` at its default. If your supply needs the opposite polarity, change the [polarity links](#options) on the board, so that the blocked state stays correct too.
- **Check the fire signal with a multimeter before you connect the supply.** Confirm that your firmware drives `ttl_pin` while firing. [Step 6 of Get started](#get-started) measures exactly this. If TTL does not change on `fire 20`, do not connect the supply.
- **The four fault signals are optional.** Smoothieware does not need them, and the red LEDs show the same information. They are available on adapter pins 5, 6, 8 and 9 if you route them to free host inputs.
- **With the kill-button option, the machine starts halted if a loop is open at power-up.** Close the loop and it leaves the halted state by itself.

## Wiring the safety switches {#interlocks}

Each protection loop is a pair of screws, **S** and the **G** beside it, and one switch contact between them. The board sends about 1&nbsp;mA out of S. While the contact is closed that current returns through G and the loop is healthy. When the contact opens, or a wire breaks or falls out, the current stops, the loop reads open at once (the filter adds no delay in this direction), and the board blocks all three laser outputs by itself. Each contact therefore has to be **closed while it is safe to fire** and open otherwise: a normally closed (NC) contact, voltage-free, not shared with any other circuit.

{::nomarkdown}
<figure class="xb-fig"><img src="/images/extensions/laser-psu-adapter-board/v29/v29-interlock-wiring.png" alt="The adapter board with four switches below it. An emergency stop button is wired to the S3 and G screws of the left terminal block, a key switch to S4 and G, a lid switch to S1 and G of the right block, and a water flow switch to S2 and G. Each switch has a red wire to its S screw and a grey wire to the G screw beside it."><figcaption>A typical machine: one switch per loop. Red wire to S, grey wire to the G beside it. The switch drawings are typical units, not specific models; check which pair of contacts on yours is the normally closed pair.</figcaption></figure>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Loop</th><th>Screws</th><th>Typical switch</th><th>Use the contact that is</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>S1, G (right block, left pair)</td><td>Lid switch</td><td>Closed while the lid is shut. On a three-tab microswitch: C and NC, where NC is closed while the lever is released; mount it so the shut lid releases it, or use C and NO if the lid presses it.</td></tr>
    <tr><td>2</td><td>S2, G (right block, right pair)</td><td>Water flow switch</td><td>Closed while cooling water flows. Most inline paddle switches have one contact that closes with flow.</td></tr>
    <tr><td>3</td><td>S3, G (left block, left pair)</td><td>Emergency stop, spare contact</td><td>A second normally closed contact block on the button. The first contact block keeps cutting the laser supply's mains on its own.</td></tr>
    <tr><td>4</td><td>S4, G (left block, right pair)</td><td>Key switch, door switch of a cabinet, air assist pressure switch</td><td>Closed while it is safe: key on, door shut, pressure present.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

1. **Unplug the laser supply and switch off the controller.**
2. **Run a two-core cable from each switch** to its loop. Put one core in S and the other in the G beside it, and tighten both screws. The pair has no polarity. A plug-in cable can use the 2.54&nbsp;mm row behind each terminal block instead, with the same order of pins.
3. **Several switches on one loop**: wire their contacts in series, one after the other between S and G. Any open contact opens the loop, but the lamp can then no longer say which switch it was.
4. **Bridge the BYP link of every loop you leave empty**, or put a short wire between its S and G. Never bypass a loop that has a switch.
5. **Keep the loop resistance low.** The board needs less than about 560&nbsp;&Omega; between S and G to see a loop as closed (simulated). A few metres of 0.25&nbsp;mm² cable add well under 1&nbsp;&Omega; (calculated); a dirty or worn contact can add far more.
6. **Test every switch.** With the controller on and the supply still unplugged, operate each switch in turn: its red lamp L1 to L4 must light, PERMIT must go dark, and it must recover only after the switch closes again. Repeat this test regularly; the board cannot detect a switch that is stuck closed.

All four G screws are the controller's ground. Never wire a loop to a contact that also carries another voltage, such as a lid switch already wired into the laser supply's own interlock circuit: use a separate contact of the same switch, or a second switch.

## Wiring the laser supply {#psu}

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Unplug the laser supply from the mains and wait before touching its terminals.</strong> Its high-voltage output can hold a charge after switch-off. Connect only the low-voltage control terminals described here; never open the supply or touch the tube connections.
</sl-alert>

{::nomarkdown}
<figure class="xb-fig"><img src="/images/extensions/laser-psu-adapter-board/v29/v29-low-voltage-psu-wiring.png" alt="Low-voltage wiring from the laser supply screw terminal at the top of the adapter to L, P, G and IN on an example CO2 laser supply panel. H and 5 V are open."><figcaption>Check your supply’s terminal names and positions against its manual before wiring.</figcaption></figure>
{:/nomarkdown}

1. **Find the control terminals in your supply's manual.** Most CO2 supplies have a six-way block printed H, L, P, G, IN, 5V: H (fire when high, also printed TH), L (fire when low, TL), P (enable when connected to ground, WP), G (ground), IN (power level) and 5V.
2. **Choose one PSU connector and connect four wires**, as in the [control-terminal diagram](#psu): board **GND** to G, **PWM** to IN, **TTL** to L, **WP** to P, as shown above. The four wires run in the same order on both ends when your supply matches the example panel. Leave the board's 5V pin unconnected unless you [power the output stage from the supply](#options).
3. **Preserve the machine’s independent flow and enclosure interlocks.** The field inputs take isolated contacts. If the machine design provides spare isolated contacts, use those to monitor the interlocks and leave the machine’s own safeguards wired in.
4. **Leave H unconnected**, and remove any link the machine's previous controller had on L.
5. **Keep the cable short** and away from the high-voltage lead to the tube. Two holes along the board's right side take a cable tie for strain relief.
6. **Test at low power first.** With the enclosure closed and eye protection on, send `fire 10 200` and check that the tube fires briefly. Then open each switch in turn and check that the same command no longer fires.

The intended output states with the links as delivered are shown below. They have not been verified on hardware, including during power loss or a disconnected cable.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Situation</th><th>PERMIT LED</th><th>WP</th><th>TTL</th><th>PWM</th></tr></thead>
  <tbody>
    <tr><td>All loops closed, laser idle</td><td>On</td><td>Connected to ground</td><td>5&nbsp;V</td><td>0&nbsp;V</td></tr>
    <tr><td>All loops closed, laser commanded on</td><td>On</td><td>Connected to ground</td><td>0&nbsp;V</td><td>Pulses, 0 to 5&nbsp;V</td></tr>
    <tr><td>Any loop open, whatever is commanded</td><td>Off</td><td>Disconnected</td><td>5&nbsp;V</td><td>0&nbsp;V</td></tr>
    <tr><td>Controller switched off or ribbon cable unplugged</td><td>Off</td><td>Disconnected</td><td>Unpowered: level not defined</td><td>Unpowered: level not defined</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### What the LEDs tell you {#leds}

Nine lamps, all on the component side. The printed name is the one beside each lamp.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Lamp</th><th>Where</th><th>Lit means</th></tr></thead>
  <tbody>
    <tr><td><span class="xb-led xb-led-red"></span>L1</td><td>Middle row, first from the left</td><td>Loop 1 is open: its switch is open, or a wire is loose or broken.</td></tr>
    <tr><td><span class="xb-led xb-led-red"></span>L2</td><td>Middle row, second</td><td>Loop 2 is open.</td></tr>
    <tr><td><span class="xb-led xb-led-red"></span>L3</td><td>Middle row, third</td><td>Loop 3 is open.</td></tr>
    <tr><td><span class="xb-led xb-led-red"></span>L4</td><td>Middle row, fourth</td><td>Loop 4 is open.</td></tr>
    <tr><td><span class="xb-led xb-led-green"></span>PERMIT</td><td>Middle row, right end</td><td>All four loops are closed and firing is permitted.</td></tr>
    <tr><td><span class="xb-led xb-led-red"></span>5V</td><td>Lower right row, first</td><td>The output stage has its 5&nbsp;V, from the controller or, with SRC5V moved, from the laser supply.</td></tr>
    <tr><td><span class="xb-led xb-led-green"></span>3V3</td><td>Lower right row, second</td><td>The loop logic has its 3.3&nbsp;V from the controller.</td></tr>
    <tr><td><span class="xb-led xb-led-blue"></span>PWM</td><td>Lower right row, third</td><td>A power command is passing to the laser supply: the controller sends PWM and PERMIT is on. Brighter at higher power.</td></tr>
    <tr><td><span class="xb-led xb-led-blue"></span>FIRE</td><td>Lower right row, fourth</td><td>A fire command is passing to the laser supply: the controller sends TTL and PERMIT is on.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

A lit red indicator identifies a loop that reports open. An unlit indicator can also mean its LED link is open, the indicator has failed, or the board has lost power. Isolate the laser supply and verify it is de-energized before working on the machine.

Three things this board does not do, and what to do about them:

- **It is not a certified safety device.** It has one signal path per loop, no self-checking and no approval. Keep an emergency stop that cuts the laser supply's mains, and a key switch.
- **It does not hold TTL at 5 V when the controller is off.** An unpowered output can pull the supply's L terminal towards 0 V, which means "fire" as delivered. The design intends WP to disconnect in that situation, but the power-loss behavior and the supply's response have not been verified. Do not rely on WP as the sole means of stopping the laser.
- **It does not detect a switch that is stuck closed or bypassed.** Test every switch by operating it, when you install it and regularly afterwards.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-lpa-how-t">
    <title id="xb-lpa-how-t">Four loop inputs are filtered and combined into one PERMIT signal. PERMIT gates the PWM and TTL commands from the controller and switches the WP output. PERMIT and the four fault signals also go back to the controller.</title>
    <g fill="#292929" stroke="#606060" stroke-width="1.5">
      <rect x="20" y="30" width="150" height="150" rx="8"/>
      <rect x="220" y="30" width="150" height="150" rx="8"/>
      <rect x="420" y="60" width="150" height="90" rx="8" stroke="#ffcc33"/>
      <rect x="690" y="30" width="130" height="56" rx="8"/>
      <rect x="690" y="110" width="130" height="56" rx="8"/>
      <rect x="690" y="190" width="130" height="56" rx="8"/>
      <rect x="20" y="230" width="150" height="76" rx="8"/>
    </g>
    <g font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">
      <text x="95" y="56">4 loop inputs</text>
      <text x="295" y="56">Filter</text>
      <text x="495" y="98">All four closed?</text><text x="495" y="122" fill="#ffcc33">PERMIT</text>
      <text x="755" y="54">PWM gate</text><text x="755" y="134">TTL gate</text><text x="755" y="214">WP switch</text>
      <text x="95" y="256">Controller</text>
    </g>
    <g font-size="12" fill="#b3b3b3" text-anchor="middle">
      <text x="95" y="84">S1 · S2 · S3 · S4</text><text x="95" y="108">switch closed</text><text x="95" y="124">= healthy</text><text x="95" y="156">protected inputs</text>
      <text x="295" y="84">open: at once</text><text x="295" y="108">closed again:</text><text x="295" y="124">after ≈ 0.2 s</text><text x="295" y="156">red LED per loop</text>
      <text x="495" y="140">green LED</text>
      <text x="755" y="72">pass only if PERMIT</text><text x="755" y="152">pass only if PERMIT</text><text x="755" y="232">on only if PERMIT</text>
      <text x="95" y="278">PWM and TTL</text><text x="95" y="294">commands</text>
    </g>
    <g stroke="#eaeaea" stroke-width="2.5" fill="none">
      <path d="M170 105H212"/><path d="M370 105H412"/>
      <path d="M570 105H630V58H682"/><path d="M630 105V218H682"/><path d="M630 138H682"/>
      <path d="M820 58H900"/><path d="M820 138H900"/><path d="M820 218H900"/>
    </g>
    <g fill="#eaeaea"><path d="M220 105l-9-5v10z"/><path d="M420 105l-9-5v10z"/><path d="M690 58l-9-5v10z"/><path d="M690 138l-9-5v10z"/><path d="M690 218l-9-5v10z"/><path d="M908 58l-9-5v10z"/><path d="M908 138l-9-5v10z"/><path d="M908 218l-9-5v10z"/></g>
    <g stroke="#5fb3ff" stroke-width="2.5" fill="none">
      <path d="M170 256H655V74H682"/><path d="M170 282H668V154H682"/>
    </g>
    <g fill="#5fb3ff"><path d="M690 74l-9-5v10z"/><path d="M690 154l-9-5v10z"/></g>
    <g stroke="#c9a6ff" stroke-width="2.5" fill="none" stroke-dasharray="5 5">
      <path d="M495 150V206H295V180"/><path d="M295 206H200V240H178"/>
    </g>
    <path d="M170 240l9-5v10z" fill="#c9a6ff"/>
    <g font-size="13" font-weight="700"><text x="916" y="63" fill="#5fb3ff">PWM</text><text x="916" y="143" fill="#5fb3ff">TTL</text><text x="916" y="223" fill="#eaeaea">WP</text></g>
    <text x="916" y="250" font-size="12" fill="#b3b3b3">to the laser</text><text x="916" y="266" font-size="12" fill="#b3b3b3">supply</text>
    <text x="385" y="224" font-size="12" fill="#c9a6ff" text-anchor="middle">status: PERMIT and 4 fault signals</text>
  </svg>
  </div>
  <figcaption>Solid white: the path that decides whether the laser may fire. Blue: commands from the controller. Dashed violet: status reported back.</figcaption>
</figure>
{:/nomarkdown}

**Loop inputs.** The board feeds about 1 mA into each S screw. A closed switch carries that current to ground and the input reads low: healthy. An open switch, a broken wire or an unplugged connector all leave the input high: open. A loop therefore cannot be made healthy by a wire falling off.

**Filter.** When a loop opens, its fault signal rises immediately. When it closes, the signal waits roughly 0.1 s (0.03 to 0.2 s with part tolerances, simulated) before clearing. A switch that chatters keeps the laser off for as long as it chatters. The same delay holds the laser off for a moment each time the board powers up.

**PERMIT.** One gate combines the four fault signals: PERMIT is yes only when none of them is active. It lights the green LED and is reported to the controller.

**Lamps.** Each loop's fault signal drives its red lamp; PERMIT drives the green one. The 5V and 3V3 lamps sit on the two supply rails. The blue PWM and FIRE lamps hang on the outputs of the AND gates, after PERMIT has been applied, so they show what is actually passed towards the supply. They draw nothing from the PWM and TTL outputs themselves.

**Output gates.** The PWM and fire commands from the controller each pass through a gate whose other input is PERMIT. Without PERMIT, both outputs go to their "off" level, whatever the controller commands. A third path drives a transistor that connects WP to ground only while PERMIT is yes. None of this passes through the firmware.

**Without the controller.** When the controller is off or the ribbon cable is unplugged, PERMIT is pulled low, and both command inputs are pulled low by resistors on the board.

## Options {#options}

The three options are solder links on the underside, printed PWM (the PWM polarity link, beside the TTL POL link), TTL POL and SRC5V. Each has three pads: the middle pad 2 is joined to one of the outer two. All three are delivered with pads 1 and 2 joined by a thin copper bridge; pad 1 is the outer pad nearer the middle of the board. The underside legends repeat this: "POL 1-2: PWM HIGH, TTL LOW" and "SRC5V: 1-2 HOST 2-3 PSU". To change one, cut the bridge between pads 1 and 2, check with a multimeter that they are apart, and put a drop of solder across pads 2 and 3. Do this with the board unpowered. The drawings show the pads as you see them with the board turned over sideways, so that the loop terminals are still along the bottom edge: pad 1 is then on the right.

{::nomarkdown}
<div class="xb-jumpers">
  <div class="xb-jumper">
    <b>PWM</b> (PWM polarity)
    <svg viewBox="0 0 230 86" role="img" aria-label="Three pads: pads 1 and 2 joined means active high; pads 2 and 3 joined means active low.">
      <rect x="90" y="14" width="120" height="36" rx="10" fill="#33290d" stroke="#ffcc33" stroke-width="2.5"/>
      <g fill="#e0b84a" stroke="#6b5310"><rect x="33" y="20" width="24" height="24" rx="5"/><rect x="103" y="20" width="24" height="24" rx="5"/><rect x="173" y="20" width="24" height="24" rx="5"/></g>
      <g font-size="12" fill="#eaeaea" text-anchor="middle"><text x="45" y="74">3 low</text><text x="115" y="74" fill="#b3b3b3">2 common</text><text x="185" y="74">1 high</text></g>
    </svg>
    <span>Pads 1 and 2, as delivered: more power means wider 5&nbsp;V pulses; blocked means 0&nbsp;V (shown). Pads 2 and 3: reversed, blocked means 5&nbsp;V.</span>
  </div>
  <div class="xb-jumper">
    <b>TTL POL</b>
    <svg viewBox="0 0 230 86" role="img" aria-label="Three pads: pads 1 and 2 joined means fire when low; pads 2 and 3 joined means fire when high.">
      <rect x="90" y="14" width="120" height="36" rx="10" fill="#33290d" stroke="#ffcc33" stroke-width="2.5"/>
      <g fill="#e0b84a" stroke="#6b5310"><rect x="33" y="20" width="24" height="24" rx="5"/><rect x="103" y="20" width="24" height="24" rx="5"/><rect x="173" y="20" width="24" height="24" rx="5"/></g>
      <g font-size="12" fill="#eaeaea" text-anchor="middle"><text x="45" y="74">3 high</text><text x="115" y="74" fill="#b3b3b3">2 common</text><text x="185" y="74">1 low</text></g>
    </svg>
    <span>Pads 1 and 2, as delivered: 0&nbsp;V fires, for an L terminal (shown). Pads 2 and 3: 5&nbsp;V fires, for an H terminal.</span>
  </div>
  <div class="xb-jumper">
    <b>SRC5V</b>
    <svg viewBox="0 0 230 86" role="img" aria-label="Three pads: pads 1 and 2 joined takes 5 volts from the controller; pads 2 and 3 joined takes 5 volts from the laser supply.">
      <rect x="90" y="14" width="120" height="36" rx="10" fill="#33290d" stroke="#ffcc33" stroke-width="2.5"/>
      <g fill="#e0b84a" stroke="#6b5310"><rect x="33" y="20" width="24" height="24" rx="5"/><rect x="103" y="20" width="24" height="24" rx="5"/><rect x="173" y="20" width="24" height="24" rx="5"/></g>
      <g font-size="12" fill="#eaeaea" text-anchor="middle"><text x="45" y="74">3 PSU</text><text x="115" y="74" fill="#b3b3b3">2 common</text><text x="185" y="74">1 HOST</text></g>
    </svg>
    <span>Pads 1 and 2, as delivered: the output stage runs from the controller's 5&nbsp;V (shown). Pads 2 and 3: it runs from the laser supply's 5&nbsp;V terminal.</span>
  </div>
</div>
{:/nomarkdown}

**Powering the output stage from the laser supply.** SRC5V selects the supply's 5 V terminal for the output stage. The intended TTL and PWM levels with the controller off, and isolation between the two 5 V sources, require verification with the actual supply and board before use.

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Never join all three SRC5V pads.</strong> That connects the controller's 5 V directly to the laser supply's 5 V, and one can drive current into the other.
</sl-alert>

**Bypassing unused loops.** Bridge the BYP link of each loop you do not use with solder. A wire link in the screw terminal does the same and is easier to undo. Never bypass a loop that has a switch on it "for a quick test": the board cannot tell the difference.

**Indicator LEDs.** Each of the nine lamps has a small cut link in series, all on the underside, printed with the lamp's name. Cut a link to disable that lamp. The logic works the same without it.

**Test pads.** The underside has pads for 3.3 V, the output stage's 5 V, PERMIT and ground, for checking the board with a multimeter.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>5V and 3V3 both dark</td><td>The board has no power.</td><td>Check continuity for adapter power pins 1 and 2 and ground pin 10 through the chain or harness.</td></tr>
    <tr><td>3V3 lit, 5V dark</td><td>The output stage has no 5&nbsp;V: pin 2 is not connected, or SRC5V is set to the laser supply and the supply's 5V terminal is not wired.</td><td>Check adapter pin 2, the SRC5V link and, if moved, the 5V wire to the supply.</td></tr>
    <tr><td>FIRE lights with no fire command</td><td>The controller is driving TTL: the laser module is firing, or <code>ttl_pin</code> is another output.</td><td>Send <code>fire off</code> and check the <code>[laser]</code> pins. Do not connect the supply until FIRE stays dark at rest.</td></tr>
    <tr><td>A red LED stays lit</td><td>That loop is open.</td><td>Check its switch is closed, both wires are tight in S and G, and the wire is not broken. If the loop is unused, bridge its BYP link.</td></tr>
    <tr><td>A closed loop still shows a red LED, with a long cable or a worn switch</td><td>The total resistance of the wire and the switch contacts is too high for the board to see the loop as closed (limit about 560&nbsp;&Omega; in simulation).</td><td>Measure the loop with a multimeter, shorten or thicken the wire, and clean or replace the switch.</td></tr>
    <tr><td>A red LED never lights, even with the wire removed</td><td>That loop is bypassed, or its LED link is cut.</td><td>Inspect the BYP link of that loop for solder. PERMIT going dark when you remove the wire shows the loop itself works.</td></tr>
    <tr><td>All red LEDs dark but PERMIT also dark</td><td>The PERMIT LED link is cut, or the board has only part of its power.</td><td>Measure the PERMIT test pad on the underside: about 3.3&nbsp;V means the logic permits firing.</td></tr>
    <tr><td>PERMIT is lit but the laser does not fire</td><td>The command is not reaching the supply, or the polarity does not match it.</td><td>Repeat step 6 of <a href="#get-started">Get started</a> with a multimeter. If the outputs are right, compare them with what your supply's manual expects and check the <a href="#options">polarity links</a>.</td></tr>
    <tr><td>TTL and PWM do not change on <code>fire 20</code></td><td>The laser module is not configured, or uses other pins.</td><td>Check <code>enable = true</code>, <code>pwm_pin = PWM2_2</code> and <code>ttl_pin = PD12</code> under <code>[laser]</code>, then restart the board.</td></tr>
    <tr><td>The laser fires weakly or erratically</td><td>The PWM frequency does not suit the supply.</td><td>Set <code>frequency</code> under <code>[pwm2]</code> to the value in the supply's manual.</td></tr>
    <tr><td>The laser fires at full power when it should be off</td><td>A polarity link does not match the supply.</td><td>Unplug the supply at once. Check which of TL and TH you wired, and the TTL POL and PWM polarity links.</td></tr>
    <tr><td>The machine halts by itself during a job</td><td>With the kill-button option: a loop opened, even briefly.</td><td>Look at the red LEDs while it happens. A flow switch near its threshold or a lid switch that rattles are the usual causes.</td></tr>
    <tr><td>The machine keeps moving after the laser was blocked</td><td>The board stops the laser, not the motion.</td><td>Add the optional <a href="#configuration">kill-button configuration</a>.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/). Say the model of your laser supply, how the three links are set, and which LEDs are lit.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/laser-psu-adapter-board/v29/schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram, version 29.</td></tr>
    <tr><td><a href="/images/extensions/laser-psu-adapter-board/v29/bom.csv">Parts list (CSV)</a></td><td>Every component with its value and footprint, fitted or not.</td></tr>
    <tr><td><a href="/images/extensions/laser-psu-adapter-board/v29/laser-psu-adapter-v29-gerbers.zip">Gerber and drill files (ZIP)</a></td><td>Four-layer fabrication files, as checked by the design-rule check.</td></tr>
    <tr><td><a href="/images/extensions/laser-psu-adapter-board/v29/laser-psu-adapter-v29-kicad.zip">KiCad project (ZIP)</a></td><td>Schematic, board, rules and the board's own libraries, for KiCad 9.</td></tr>
    <tr><td><a href="/images/extensions/laser-psu-adapter-board/v29/laser-psu-adapter-board-assembly-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page, at full resolution.</td></tr>
    <tr><td><a href="/images/extensions/laser-psu-adapter-board/v29/populated-isometric.png">Populated board render (PNG)</a></td><td>Component-side isometric view.</td></tr>
    <tr><td><a href="/images/extensions/laser-psu-adapter-board/v29/populated-bottom.png">Underside render (PNG)</a></td><td>The solder links, test pads and legends on the underside.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-laser-psu-adapter-board-mount-t">
  <title id="xb-laser-psu-adapter-board-mount-t">Mounting drawing of the laser psu adapter, component side: outline 70 by 50 millimetres with 4 mounting holes and 4 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="242.0" y="78.0" width="476.0" height="340.0" rx="0.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M242.0 56H718.0"/><path d="M242.0 50V62"/><path d="M718.0 50V62"/><path d="M744.0 78.0V418.0"/><path d="M738.0 78.0h12"/><path d="M738.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">70</text>
  <text x="756.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">50</text>
  <circle cx="242.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="230.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M184.0 104.0h30" fill="none"/><path d="M218.0 104.0l-8 -4v8z"/><path d="M184.0 104.0v30" fill="none"/><path d="M184.0 138.0l-4 -8h8z"/></g>
  <text x="222.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="180.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="276.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M261.1 112.0h29.8M276.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="265.1" y="142.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="684.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M669.1 112.0h29.8M684.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="694.9" y="189.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  65.00, 5.00</text>
  <circle cx="276.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M261.1 384.0h29.8M276.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="265.1" y="363.1" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 45.00</text>
  <circle cx="684.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M669.1 384.0h29.8M684.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="694.9" y="323.7" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  65.00, 45.00</text>
  <circle cx="622.8" cy="118.8" r="8.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="622.8" cy="159.6" r="8.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="636.4" cy="343.2" r="8.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="636.4" cy="384.0" r="8.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="629.6" y="101.3" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 70 × 50&nbsp;mm, square corners, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>
{:/nomarkdown}

The board outline is 70 × 50 mm. Measure hole centres from the top-left corner with the component side up, X increasing to the right and Y increasing down.

| Hole | X (mm) | Y (mm) |
| --- | ---: | ---: |
| M3, upper left | 5 | 5 |
| M3, upper right | 65 | 5 |
| M3, lower left | 5 | 45 |
| M3, lower right | 65 | 45 |
| Upper cable tie | 56 | 6 |
| Upper cable tie | 56 | 12 |
| Lower cable tie | 58 | 39 |
| Lower cable tie | 58 | 45 |

## Appendix: electrical specifications {#electrical}

The last column gives the source of each figure. A dash means the figure does not apply. **Open** means not specified.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Logic supply</td><td>Y IN pin 1</td><td>—</td><td>3.3 V</td><td>—</td><td>From the controller</td></tr>
    <tr><td>Output-stage and loop supply</td><td>Y IN pin 2, or the 5V screw with SRC5V on PSU</td><td>—</td><td>5 V</td><td>—</td><td>From the controller as delivered</td></tr>
    <tr><td>Loop test current</td><td>S1 to S4, switch closed</td><td>—</td><td>≈ 1 mA</td><td>—</td><td>Calculated from the design</td></tr>
    <tr><td>Wire and contact resistance of a closed loop</td><td>S1 to S4, whole loop</td><td>—</td><td>—</td><td>≈ 560 Ω</td><td>Simulated (ngspice), worst-case chip threshold. Above this a closed loop may read as open. Typical switches and short cables are far below it.</td></tr>
    <tr><td>Delay from loop open to outputs blocked</td><td>PWM, TTL, WP</td><td>—</td><td>No added delay</td><td>—</td><td>By design; simulated at about 0.2&nbsp;ms; not measured</td></tr>
    <tr><td>Delay from loop closed to outputs restored</td><td>PWM, TTL, WP</td><td>0.03 s</td><td>≈ 0.1 s</td><td>0.2 s</td><td>Simulated (ngspice) over part tolerances, capacitor loss at DC bias and the chip's switching threshold range</td></tr>
    <tr><td>PWM output level</td><td>PWM</td><td>0 V</td><td>—</td><td>5 V</td><td>Pulses; 5&nbsp;V logic output stage. Simulated at 20&nbsp;kHz into 1&nbsp;nF and 1&nbsp;k&Omega; with a 4.75&nbsp;V supply: 4.0&nbsp;V high, 0.3&nbsp;&micro;s rise</td></tr>
    <tr><td>TTL output level</td><td>TTL</td><td>0 V</td><td>—</td><td>5 V</td><td>5&nbsp;V logic. As delivered 0&nbsp;V means fire.</td></tr>
    <tr><td>WP output</td><td>WP</td><td>—</td><td>—</td><td>Open</td><td>Transistor to ground while firing is permitted. Simulated low level 0.1 to 0.5&nbsp;V while sinking 20&nbsp;mA; the supply's own input current and the transistor's voltage limit are not specified</td></tr>
    <tr><td>Status outputs</td><td>PERMIT, FAULT 1 to 4</td><td>0 V</td><td>—</td><td>3.3 V</td><td>3.3&nbsp;V logic</td></tr>
    <tr><td>PWM frequency</td><td>PWM</td><td>Open</td><td>Open</td><td>Open</td><td>Set by the laser supply; the board's own limit is not measured</td></tr>
    <tr><td>Supply current</td><td>Y IN pins 1 and 2</td><td>—</td><td>≈ 5.4 mA (5 V)<br>≈ 4.8 mA (3.3 V)</td><td>≈ 9.6 mA (5 V)</td><td>Calculated. The upper 5 V figure adds ≈ 2.1 mA for each blue lamp while lit (PWM and FIRE both on). The nominal figures are the simulated loop and logic currents (four loops connected, every loop and PERMIT lamp lit) plus the calculated currents of the power and command lamps, assuming 2.0&nbsp;V across a red or green lamp and 2.9&nbsp;V across a blue one. The load the laser supply puts on PWM, TTL and WP adds to the 5&nbsp;V figure. Not measured</td></tr>
    <tr><td>Isolation</td><td>Controller, loops, laser supply</td><td>—</td><td>None</td><td>—</td><td>All three grounds are one net</td></tr>
    <tr><td>Ambient temperature</td><td>Board</td><td>Open</td><td>Open</td><td>Open</td><td>Not specified</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These are limits of individual parts, beyond which the part can be damaged. They are not operating conditions; stay inside the table above.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>Loop inputs</td><td>Accidental DC voltage on S1 to S4</td><td>48&nbsp;V either polarity: simulation found no part over its rating, the reversed-polarity case loads the 4.7&nbsp;k loop resistors to about 77&nbsp;% of their rating, so do not go higher</td></tr>
    <tr><td>Outputs to the laser supply</td><td>Voltage applied to PWM, TTL or WP</td><td>Open</td></tr>
    <tr><td>5V screw</td><td>Voltage from the laser supply</td><td>Open; the terminal is an input for a 5&nbsp;V supply only</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

These are circuit simulations, not measurements. The circuit was simulated with the open-source ngspice engine, with the logic chips modelled from their datasheet limits (no manufacturer simulation models exist for them). The laser supply's own input circuit is not known, so the output tests use generic loads. The simulation files and logs are kept with the design files.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>What was simulated</th><th>Result</th><th>Requirement</th><th>Verdict</th></tr></thead>
  <tbody>
    <tr><td>Every combination of the four loops, PWM and TTL commands and the two polarity jumpers (256 cases)</td><td>Any open loop puts PWM and TTL at their idle level and releases the PERMIT output; closed loops pass the commands</td><td>No open loop may let the laser fire</td><td>Pass</td></tr>
    <tr><td>Closed loop, wire and contact resistance</td><td>Reads closed up to about 560&nbsp;&Omega; in total (0.15&nbsp;V with zero resistance)</td><td>Below 0.6&nbsp;V at the loop input of the gate</td><td>Pass</td></tr>
    <tr><td>Open loop</td><td>4.4 to 4.8&nbsp;V at the gate input</td><td>Above 2.0&nbsp;V</td><td>Pass</td></tr>
    <tr><td>+48&nbsp;V accidentally applied to a loop</td><td>Gate input clamped at 5.6&nbsp;V; the 47&nbsp;k resistor dissipates 38&nbsp;mW</td><td>Gate input below 6.5&nbsp;V; resistor below 125&nbsp;mW</td><td>Pass</td></tr>
    <tr><td>&minus;48&nbsp;V (reversed polarity) applied to a loop</td><td>Gate input clamped at &minus;0.59&nbsp;V by 1&nbsp;mA; the 4.7&nbsp;k resistor dissipates 580&nbsp;mW and draws 11&nbsp;mA from the 5&nbsp;V rail</td><td>Clamp current below 50&nbsp;mA; resistor below 750&nbsp;mW</td><td>Pass, with little margin on the resistor</td></tr>
    <tr><td>A loop opens (trip)</td><td>Trips in 0.16&nbsp;ms</td><td>No delay on opening</td><td>Pass</td></tr>
    <tr><td>A loop closes (reset delay)</td><td>57 to 169&nbsp;ms with nominal parts; 28 to 203&nbsp;ms over part tolerances and capacitor loss at DC bias</td><td>About 100&nbsp;ms</td><td>Pass</td></tr>
    <tr><td>WP output, 20&nbsp;mA sunk</td><td>0.10 to 0.50&nbsp;V low level across transistor limits</td><td>Below 0.8&nbsp;V</td><td>Pass</td></tr>
    <tr><td>PWM output, 20&nbsp;kHz into 1&nbsp;nF and 1&nbsp;k&Omega;, 4.75&nbsp;V supply</td><td>4.0&nbsp;V high, rise time 315&nbsp;ns</td><td>At least 3.5&nbsp;V</td><td>Pass</td></tr>
    <tr><td>Open loop with the 5&nbsp;V supply absent and worst-case chip input leakage (5&nbsp;&micro;A)</td><td>The open loop is not guaranteed to read open (the guarantee holds up to about 1.3&nbsp;&micro;A)</td><td>Above 2.0&nbsp;V</td><td>Warning; the simulation assumes the outputs are disabled. Actual unpowered behavior and the supply's response remain unverified.</td></tr>
  </tbody>
</table></div>

<figure class="xb-fig">
  <img src="https://assets.smoothieware.org/images/extensions/laser-psu-adapter-board/simulation/01-loop-sense-and-overvoltage.png" alt="Three graphs. Left: the loop input voltage rises with loop resistance and stays under the 0.6 volt limit up to about 560 ohms. Middle: the loop input voltage stays between about minus 0.6 and 5.6 volts for any voltage from minus 60 to plus 60 volts on the loop wiring. Right: the power in the two loop resistors against voltage on the wiring.">
  <figcaption>Loop input: closed-loop margin, clamp against voltage on the loop wiring, and resistor stress.</figcaption>
</figure>

<figure class="xb-fig">
  <img src="https://assets.smoothieware.org/images/extensions/laser-psu-adapter-board/simulation/02-debounce.png" alt="Two graphs. Left: the debounce capacitor voltage rises over about 60 to 170 milliseconds after a loop closes, crossing the gate's switching window. Right: the capacitor voltage falls within a fraction of a millisecond after a loop opens.">
  <figcaption>Debounce: slow re-arming after a loop closes, immediate trip when it opens.</figcaption>
</figure>

<figure class="xb-fig">
  <img src="https://assets.smoothieware.org/images/extensions/laser-psu-adapter-board/simulation/03-output-stage.png" alt="Two graphs. Left: the 20 kilohertz PWM output waveform for three cable and load cases. Right: the WP output low level against sunk current for three transistor corner cases, all below 0.8 volts.">
  <figcaption>Outputs: PWM waveform into cable and load, and the WP output low level.</figcaption>
</figure>
{:/nomarkdown}

Not simulated: the PCB layout, interference, surge energy, temperature, and the controller side. The assumptions and the full list of 39 checks are in the board's simulation folder.

## Appendix: datasheets {#datasheets}

The first page of the datasheet of each chip and of the output transistor. Click a page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/laser-psu-adapter-board/datasheets/sn74lvc14a.pdf"><img src="/images/extensions/laser-psu-adapter-board/datasheets/sn74lvc14a-page1.png" alt="First page of the SNx4LVC14A datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/laser-psu-adapter-board/datasheets/sn74lvc14a.pdf">SNx4LVC14A Hex Schmitt-Trigger Inverters</a> — Texas Instruments, 41 pages. The loop input and filter inverters U1 and U2.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/laser-psu-adapter-board/datasheets/74hc4002.pdf"><img src="/images/extensions/laser-psu-adapter-board/datasheets/74hc4002-page1.png" alt="First page of the 74HC4002 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/laser-psu-adapter-board/datasheets/74hc4002.pdf">74HC4002; 74HCT4002 Dual 4-input NOR gate</a> — Nexperia, 15 pages. The PERMIT gate U3.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/laser-psu-adapter-board/datasheets/sn74ahct08.pdf"><img src="/images/extensions/laser-psu-adapter-board/datasheets/sn74ahct08-page1.png" alt="First page of the SNx4AHCT08 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/laser-psu-adapter-board/datasheets/sn74ahct08.pdf">SNx4AHCT08 Quadruple 2-Input Positive-AND Gates</a> — Texas Instruments, 41 pages. The output gates U4, which pass PWM and TTL only while PERMIT is on.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/laser-psu-adapter-board/datasheets/sn74ahct86.pdf"><img src="/images/extensions/laser-psu-adapter-board/datasheets/sn74ahct86-page1.png" alt="First page of the SNx4AHCT86 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/laser-psu-adapter-board/datasheets/sn74ahct86.pdf">SNx4AHCT86 Quadruple 2-Input Exclusive-OR Gates</a> — Texas Instruments, 39 pages. The polarity gates and 5&nbsp;V drivers U5.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/laser-psu-adapter-board/datasheets/2n7002.pdf"><img src="/images/extensions/laser-psu-adapter-board/datasheets/2n7002-page1.png" alt="First page of the 2N7002 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/laser-psu-adapter-board/datasheets/2n7002.pdf">2N7002 N-channel MOSFET</a> — Diodes Incorporated, 5 pages. The WP enable transistor Q1.</figcaption>
</figure>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
