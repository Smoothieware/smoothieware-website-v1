---
layout: default
title: "Single-channel AC mechanical relay"
description: "One isolated mains relay for Smoothieboard V2: pinout, wiring for a spindle contactor, vacuum, air pump and lamp, configuration and troubleshooting."
permalink: /extensions/single-channel-ac-mechanical-relay
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Relay output</p>
    <span id="single-channel-ac-mechanical-relay"></span>
    <p class="xb-lead">Switch one mains-powered device from G-code: a lamp, an air pump, a vacuum, a heater, or the coil of a spindle contactor. One ribbon cable or three wires to your controller, one 12&nbsp;V supply, and the device is switched by an isolated relay.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#examples">Examples</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/single-channel-ac-mechanical-relay/v21/single-channel-ac-mechanical-relay-diagram.png" alt="Top view of the single-channel relay board: a green three-way mains screw terminal at the top left with the relay below it, a yellow XT30 connector and a green two-way 12 V screw terminal on the right edge, three small lights in a column in the middle, and two Gadgeteer sockets, Y IN and CHAIN, along the bottom edge.">
    <figcaption>Top view, drawn from the board's design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Firmware support.</strong> Smoothieware V2 switches this relay with its Switch, Temperature control and Temperature switch modules, as shown below. It has no run-on timer: a vacuum or an extractor cannot be told to keep running for a set time after the spindle stops, except by holding the job with <code>G4</code> (see <a href="#ex-vacuum">the vacuum example</a>). If you have a use for this board that the firmware does not support, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>: the maintainer will implement it or help you implement it when it could serve others too, and possibly even otherwise.
</sl-alert>

<div class="xb-stats">
  <div class="xb-stat"><b>1</b><span>isolated relay</span></div>
  <div class="xb-stat"><b>NO + NC</b><span>changeover contacts</span></div>
  <div class="xb-stat"><b>12 A</b><span>resistive, at up to 250&nbsp;V&nbsp;AC</span></div>
  <div class="xb-stat"><b>Optical</b><span>isolation between your controller and the coil circuit</span></div>
  <div class="xb-stat"><b>3 lights</b><span>coil, 12&nbsp;V and 5&nbsp;V</span></div>
  <div class="xb-stat"><b>70 × 70</b><span>millimetres, four M3 mounting holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="lightning-charge"></sl-icon>
  <strong>Mains voltage can kill.</strong> The three-way screw terminal at the top left of this board carries mains voltage when a load is connected. Wire it only if you are competent to do mains work, always with every supply unplugged, and mount the finished board inside a closed, earthed enclosure. This board is not certified to any electrical safety standard.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Channels</td><td>1 relay</td></tr>
    <tr><td>Contacts</td><td>Changeover (SPDT): common <b>C</b>, normally open <b>NO</b>, normally closed <b>NC</b>. The relay has two sets of pins for its one contact; the board joins them, so one set of contacts reaches the terminal.</td></tr>
    <tr><td>Load rating</td><td>12&nbsp;A resistive at up to 250&nbsp;V&nbsp;AC, 50/60&nbsp;Hz. Motors: up to 0.5&nbsp;kW (1/2&nbsp;HP, 4.9&nbsp;A full-load) at 240&nbsp;V single-phase, by the relay's datasheet; larger motors through a contactor.</td></tr>
    <tr><td>Relay</td><td>Relpol <a href="/images/extensions/single-channel-ac-mechanical-relay/datasheets/rm85.pdf">RM85-2011-35-1012</a>, soldered, 12&nbsp;V coil, 360&nbsp;Ω (33&nbsp;mA at 20&nbsp;°C)</td></tr>
    <tr><td>Load terminal</td><td>3-way screw terminal, 7.5&nbsp;mm pitch (Degson DG302-7.5-03P), wires enter from the top edge</td></tr>
    <tr><td>Control input</td><td>One logic input, on when HIGH, 3.3&nbsp;V compatible. An unconnected or LOW input keeps the relay off.</td></tr>
    <tr><td>Control connectors</td><td>Two, carrying the same signals; use one. <b>Y IN</b>: a 10-pin Gadgeteer socket (2&nbsp;×&nbsp;5, 1.27&nbsp;mm) for a ribbon cable from the Smoothieboard. <b>GND 5V IN</b>: a 3-pin header, a 2.54&nbsp;mm Molex KK on the standard board or a 2&nbsp;mm JST PH on the compact version.</td></tr>
    <tr><td>Chaining</td><td><b>CHAIN</b>, a second Gadgeteer socket beside Y IN. The relay uses pin 3; the controller's pins 4 to 9 move down one place to CHAIN pins 3 to 8, so a second board finds its first signal on pin 3.</td></tr>
    <tr><td>Coil supply</td><td>Regulated external 12&nbsp;V on a 5&nbsp;mm 2-way screw terminal or an XT30 connector, side by side on the right edge, each with its own fuse and blocking diode. Alternatively the board can make its own 12&nbsp;V from the controller's 5&nbsp;V through an isolated converter.</td></tr>
    <tr><td>Isolation</td><td>An optocoupler between the controller and the coil circuit; the relay itself between the coil circuit and the load. At least 9.8&nbsp;mm of bare board between the mains copper and everything else in the design files (rule: 8.2&nbsp;mm).</td></tr>
    <tr><td>Lights</td><td>Blue <b>COIL</b>, lit while the coil is driven; yellow <b>12V PWR</b>, the coil supply; red <b>5V PWR</b>, the controller's 5&nbsp;V. Each can be disabled by cutting a link on the back.</td></tr>
    <tr><td>Size</td><td>70 × 70&nbsp;mm, 1.6&nbsp;mm two-layer board, four M3 mounting holes and four cable-tie holes</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> and Smoothieware V2 firmware. Uses the standard <a href="/switch">Switch module</a>; nothing extra to install.</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its limits and its basis is in the [electrical specifications](#electrical) appendix; the hole positions are in the [mounting dimensions](#mounting) appendix and the parts' datasheets in the [datasheets](#datasheets) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the mains terminal at the top left.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/single-channel-ac-mechanical-relay/v21/single-channel-ac-mechanical-relay-diagram.png" alt="Top view of the relay board with sixteen numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:24.3%;top:9.0%" aria-label="1: load terminal">1<span class="xb-pop"><b>Load terminal</b> — a three-way 7.5&nbsp;mm screw terminal marked <b>NO</b>, <b>NC</b> and <b>C</b>, wires entering from the top edge. This is the only mains area. <i>The printed warning beside the relay reminds you that NC is live while the coil is off.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-2" style="left:19.1%;top:43.8%" aria-label="2: relay">2<span class="xb-pop"><b>Relay</b> — one soldered 12&nbsp;V relay (RM85). You hear it click each time it switches.</span></a>
      <a class="xb-mk" href="#tour-3" style="left:31.3%;top:58.3%" aria-label="3: coil and 12 V lights">3<span class="xb-pop"><b>COIL and 12V PWR lights</b> — blue <b>COIL</b> is lit while the relay coil is driven; yellow <b>12V PWR</b> is lit while the coil supply is present. <i>Each has a cut link on the back, marked LED CUT.</i></span></a>
      <a class="xb-mk" href="#tour-4" style="left:31.3%;top:73.6%" aria-label="4: 5 V light">4<span class="xb-pop"><b>5V PWR light</b> — red, lit while the controller's 5&nbsp;V reaches the board through the 2&nbsp;A host fuse, left of HOST ARM. <i>Cut link on the back, marked LED CUT.</i></span></a>
      <a class="xb-mk" href="#tour-5" style="left:40.3%;top:72.6%" aria-label="5: optocoupler">5<span class="xb-pop"><b>Optocoupler</b> — carries the on/off command as light, so there is no electrical path from your controller to the coil circuit.</span></a>
      <a class="xb-mk xb-pl" href="#tour-6" style="left:9.1%;top:72.3%" aria-label="6: 3-pin control header">6<span class="xb-pop"><b>GND 5V IN</b> — the 3-pin control header: ground, 5&nbsp;V and the command. <i>Same signals as Y IN; use one or the other. See the pinout.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-7" style="left:23.7%;top:93.8%" aria-label="7: Y IN socket">7<span class="xb-pop"><b>Y IN</b> — the Gadgeteer socket for a ribbon cable from the Smoothieboard. The relay listens to pin 3.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:44.5%;top:93.8%" aria-label="8: CHAIN socket">8<span class="xb-pop"><b>CHAIN</b> — a second Gadgeteer socket for the next board: Y IN pins 4 to 9 leave here on pins 3 to 8. <i>Six links on the back, marked 4 to 9, cut to stop a pin. See chaining.</i></span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-9" style="left:90.9%;top:41.5%" aria-label="9: TERM 12V input">9<span class="xb-pop"><b>TERM 12V input</b> — a 5&nbsp;mm two-way screw terminal for the 12&nbsp;V coil supply, wires entering from the right edge. Upper screw <b>+</b>, lower screw <b>−</b>. <i>The 2.54&nbsp;mm pin pair to its left, marked + and −, is not fitted; it is an alternative in the same order.</i></span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-10" style="left:87.5%;top:23.3%" aria-label="10: XT30 12 V input">10<span class="xb-pop"><b>XT30 12V input</b> — a polarised connector for the 12&nbsp;V coil supply, beside the screw terminal. <b>+</b> is the upper contact.</span></a>
      <a class="xb-mk xb-pb" href="#tour-11" style="left:56.3%;top:36.1%" aria-label="11: 12V IN selector">11<span class="xb-pop"><b>12V IN selector</b> — three pins: <b>TERM</b> (left pair) or <b>XT30</b> (right pair). <i>Delivered with no jumper fitted, so the coil has no power until you choose.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-12" style="left:69.5%;top:36.1%" aria-label="12: COIL SUPPLY selector">12<span class="xb-pop"><b>COIL SUPPLY selector</b> — three pins: <b>12V IN</b> (left pair, as delivered) or <b>HOST</b> (right pair), the board's own converter.</span></a>
      <a class="xb-mk xb-pl" href="#tour-13" style="left:21.2%;top:82.6%" aria-label="13: HOST ARM link">13<span class="xb-pop"><b>HOST ARM link</b> — two pins, left open. A jumper here lets the board make its own 12&nbsp;V from the controller's 5&nbsp;V. <i>See power options.</i></span></a>
      <a class="xb-mk xb-pr" href="#tour-14" style="left:88.1%;top:70.4%" aria-label="14: isolated converter">14<span class="xb-pop"><b>Isolated 5&nbsp;V to 12&nbsp;V converter</b> — used only in host-powered mode.</span></a>
      <a class="xb-mk xb-pb" href="#tour-15" style="left:66.7%;top:24.0%" aria-label="15: coil input fuses">15<span class="xb-pop"><b>Coil input fuses</b> — one 500&nbsp;mA fuse and one blocking diode in each 12&nbsp;V input path, the XT30 path above and the TERM path below.</span></a>
      <a class="xb-mk xb-pb" href="#tour-16" style="left:63.2%;top:46.5%" aria-label="16: coil protection chip">16<span class="xb-pop"><b>Coil protection chip</b> — an electronic fuse (TPS259474L) that limits the current and the voltage of the coil supply.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Load terminal</b> — a three-way 7.5&nbsp;mm screw terminal marked <b>NO</b>, <b>NC</b> and <b>C</b>, wires entering from the top edge. This is the only mains area. <small>The printed warning beside the relay reminds you that NC is live while the coil is off.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Relay</b> — one soldered 12&nbsp;V relay (<a href="/images/extensions/single-channel-ac-mechanical-relay/datasheets/rm85.pdf">RM85</a>). You hear it click each time it switches.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>COIL and 12V PWR lights</b> — blue <b>COIL</b> is lit while the relay coil is driven; yellow <b>12V PWR</b> is lit while the coil supply is present. <small>Each has a cut link on the back, marked LED CUT.</small></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>5V PWR light</b> — red, lit while the controller's 5&nbsp;V reaches the board through the 2&nbsp;A host fuse, left of HOST ARM. <small>Cut link on the back, marked LED CUT.</small></div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Optocoupler</b> — carries the on/off command as light, so there is no electrical path from your controller to the coil circuit.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>GND 5V IN</b> — the 3-pin control header: ground, 5&nbsp;V and the command. <small>Same signals as Y IN; use one or the other. See the <a href="#pinout">pinout</a>.</small></div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Y IN</b> — the Gadgeteer socket for a ribbon cable from the Smoothieboard. The relay listens to pin 3.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>CHAIN</b> — a second Gadgeteer socket for the next board: Y IN pins 4 to 9 leave here on pins 3 to 8. <small>Six links on the back, marked 4 to 9, cut to stop a pin. See <a href="#chaining">chaining</a>.</small></div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>TERM 12V input</b> — a 5&nbsp;mm two-way screw terminal for the 12&nbsp;V coil supply, wires entering from the right edge. Upper screw <b>+</b>, lower screw <b>−</b>. <small>The 2.54&nbsp;mm pin pair to its left, marked + and −, is not fitted; it is an alternative in the same order.</small></div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>XT30 12V input</b> — a polarised connector for the 12&nbsp;V coil supply, beside the screw terminal. <b>+</b> is the upper contact.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>12V IN selector</b> — three pins: <b>TERM</b> (left pair) or <b>XT30</b> (right pair). <small>Delivered with no jumper fitted, so the coil has no power until you choose.</small></div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>COIL SUPPLY selector</b> — three pins: <b>12V IN</b> (left pair, as delivered) or <b>HOST</b> (right pair), the board's own converter.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>HOST ARM link</b> — two pins, left open. A jumper here lets the board make its own 12&nbsp;V from the controller's 5&nbsp;V. <small>See <a href="#options">power options</a>.</small></div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Isolated 5&nbsp;V to 12&nbsp;V converter</b> — used only in host-powered mode.</div></li>
    <li id="tour-15"><span class="xb-n">15</span><div><b>Coil input fuses</b> — one 500&nbsp;mA fuse and one blocking diode in each 12&nbsp;V input path, the XT30 path above and the TERM path below.</div></li>
    <li id="tour-16"><span class="xb-n">16</span><div><b>Coil protection chip</b> — an electronic fuse (<a href="/images/extensions/single-channel-ac-mechanical-relay/datasheets/tps25947.pdf">TPS259474L</a>) that limits the current and the voltage of the coil supply.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### Control connectors

The relay needs ground, 5&nbsp;V and one command signal. They arrive either on the **Y IN** Gadgeteer socket, through a 10-way ribbon cable from a Smoothieboard header such as **G_F**, or on the 3-pin **GND 5V IN** header, through three single wires. Both connectors are wired to the same signals: use one, never both.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Signal</th><th>Y IN pin</th><th>GND 5V IN pin</th><th>What it does</th><th>Smoothieboard V2 Prime, header G_F</th></tr></thead>
  <tbody>
    <tr><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>1</td><td>—</td><td>Not used by the relay; passed on to CHAIN</td><td>pin 1</td></tr>
    <tr><td><span class="xb-pill xb-p-5v">5 V</span></td><td>2</td><td>2 (middle)</td><td>Powers the input side of the optocoupler and the 5V PWR light, through the 2&nbsp;A fuse</td><td>pin 2</td></tr>
    <tr><td><span class="xb-pill xb-p-sig">CMD</span></td><td>3</td><td>3 (right, marked IN)</td><td>Relay command: HIGH switches the relay on</td><td>pin 3, <code>PB1</code></td></tr>
    <tr><td>Passed on</td><td>4 to 9</td><td>—</td><td>To CHAIN pins 3 to 8, see <a href="#chaining">chaining</a></td><td>pins 4 to 9</td></tr>
    <tr><td><span class="xb-pill xb-p-gnd">GND</span></td><td>10</td><td>1 (left)</td><td>Controller ground</td><td>pin 10</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

On the 3-pin header, pin 1 is on the left as the board is shown in the tour; the printed label **GND 5V IN** names the three pins in order. The command is a static level, not a pulse train. The relay coil never draws from the 5&nbsp;V pin unless you choose the host-powered mode.

### Load terminal

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Terminal</th><th>Name</th><th>Connects to</th></tr></thead>
  <tbody>
    <tr><td>Left</td><td><b>NO</b></td><td>Common while the relay is on (normally open)</td></tr>
    <tr><td>Middle</td><td><b>NC</b></td><td>Common while the relay is off (normally closed)</td></tr>
    <tr><td>Right</td><td><b>C</b></td><td>Common contact; the live wire goes here</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The names are printed below each screw on the component side; the back repeats them as <b>C NC NO</b>, the order seen from behind. When the coil is off, <b>C</b> is joined to <b>NC</b>, so <b>NC</b> can be live with the controller switched off.

### 12 V inputs

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Connector</th><th>Contact</th><th>Function</th></tr></thead>
  <tbody>
    <tr><td rowspan="2">TERM 12V (5&nbsp;mm two-way screw terminal on the right edge, wires enter from the right)</td><td>Upper screw, <b>+</b></td><td>+12&nbsp;V</td></tr>
    <tr><td>Lower screw, <b>−</b></td><td>0&nbsp;V (coil ground)</td></tr>
    <tr><td rowspan="2">TERM 12V pin pair (2.54&nbsp;mm, not fitted, to the left of the screw terminal)</td><td>Upper pin, <b>+</b></td><td>+12&nbsp;V</td></tr>
    <tr><td>Lower pin, <b>−</b></td><td>0&nbsp;V (coil ground)</td></tr>
    <tr><td rowspan="2">XT30 (above the screw terminal)</td><td>Upper contact, <b>+</b></td><td>+12&nbsp;V</td></tr>
    <tr><td>Lower contact, <b>−</b></td><td>0&nbsp;V (coil ground)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The polarity is taken from the board's copper and printed beside each connector. Check it against your own supply lead before plugging in; each input has a blocking diode, but a reversed supply leaves the coil without power.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>Smoothieboard V2 Prime</b><span>Running Smoothieware V2, with a free Gadgeteer header such as G_F, or one free output pin, its 5&nbsp;V pin and a ground pin.</span></div>
  <div class="xb-card"><b>A 10-way Gadgeteer ribbon cable</b><span>1.27&nbsp;mm, from the controller header to Y IN. Or three jumper leads to the 3-pin header, with the plug that matches the version you have (2.54&nbsp;mm or 2&nbsp;mm).</span></div>
  <div class="xb-card"><b>12&nbsp;V DC power supply</b><span>Regulated, with its own isolated output, wired to TERM 12V or plugged into the XT30.</span></div>
  <div class="xb-card"><b>One jumper cap</b><span>2.54&nbsp;mm, for the 12V IN selector, which is delivered without one.</span></div>
  <div class="xb-card"><b>A fuse or breaker for the load</b><span>The board does not fuse your load. Size it for the device and wire, never above 12&nbsp;A.</span></div>
  <div class="xb-card"><b>An earthed enclosure</b><span>Closed, with strain relief on the mains cable.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

Leave the load terminal empty for this test. Check that the relay follows both commands in step 6 before you wire a load.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="First test wiring">
  <!-- fig:start --><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 960" role="img" aria-labelledby="xb-ac1-start-t" style="min-width:56rem;max-height:none" font-family="system-ui,sans-serif"><title id="xb-ac1-start-t">Bench wiring for the first test. A ten-way Gadgeteer ribbon joins header G_F of the Smoothieboard V2 Prime to the Y IN socket on the bottom edge of the relay board, pin 1 to pin 1. A 12 volt supply feeds the TERM 12V screw terminal on the right edge: plus to the upper screw, minus to the lower screw. A jumper cap joins the left and middle pins of the 12V IN selector (TERM); the COIL SUPPLY selector stays on its left and middle pins (12V IN) as delivered and the HOST ARM link stays open. The load terminal at the top stays empty.</title><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/single-channel-ac-mechanical-relay-diagram.png" x="500" y="70" width="576.0" height="576.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20" y="260" width="420" height="420"/><path d="M220.7 489.3L280.7 489.3L280.7 680.0L636.3 680.0L636.3 616.6" fill="none" stroke="#807f8f" stroke-width="14" stroke-linejoin="round"/><path d="M220.7 489.3L280.7 489.3L280.7 680.0L636.3 680.0L636.3 616.6" fill="none" stroke="#e6e2ea" stroke-width="9" stroke-linejoin="round"/><path d="M220.7 489.3L280.7 489.3L280.7 680.0L636.3 680.0L636.3 616.6" fill="none" stroke="#b55c59" stroke-width="1.6" stroke-linejoin="round" transform="translate(-3 -3)"/><rect x="207.7" y="480.3" width="26" height="18" rx="2" fill="#2a2d31" stroke="#15171a" stroke-width="1.5"/><rect x="623.3" y="607.6" width="26" height="18" rx="2" fill="#2a2d31" stroke="#15171a" stroke-width="1.5"/><circle cx="220.7" cy="489.3" r="18" fill="none" stroke="#ffcc33" stroke-width="2.5"/><rect x="162.1" y="477.3" width="40.6" height="26" rx="3" fill="#16181b" fill-opacity=".9"/><text x="196.7" y="495.3" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">G_F</text><text x="230.0" y="248.0" font-size="18" font-weight="600" text-anchor="middle" fill="#eaeaea">Smoothieboard V2 Prime</text><text x="30.0" y="714.0" font-size="15" font-weight="600" text-anchor="start" fill="#eaeaea">Ten-way Gadgeteer ribbon from G_F to Y IN, red edge on pin 1 at both ends</text><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="930.0" y="680.0" width="345.0" height="186.0"/><path d="M1024.8 329.2L1330.0 329.2L1330.0 900.0L1099.5 900.0L1099.5 842.6" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1024.8 329.2L1330.0 329.2L1330.0 900.0L1099.5 900.0L1099.5 842.6" fill="none" stroke="#2b2e33" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1024.8" cy="329.2" r="4" fill="#2b2e33" stroke="#fff" stroke-width="1.4"/><circle cx="1099.5" cy="842.6" r="4" fill="#2b2e33" stroke="#fff" stroke-width="1.4"/><path d="M1024.8 288.6L1360.0 288.6L1360.0 925.0L1128.0 925.0L1128.0 842.6" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1024.8 288.6L1360.0 288.6L1360.0 925.0L1128.0 925.0L1128.0 842.6" fill="none" stroke="#e0483f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1024.8" cy="288.6" r="4" fill="#e0483f" stroke="#fff" stroke-width="1.4"/><circle cx="1128.0" cy="842.6" r="4" fill="#e0483f" stroke="#fff" stroke-width="1.4"/><rect x="1147.4" y="260.6" width="213.6" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="1355.0" y="276.6" font-size="15" font-weight="600" text-anchor="end" fill="#eaeaea">+12 V to the upper screw</text><rect x="1134.2" y="343.2" width="196.8" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="1325.0" y="359.2" font-size="15" font-weight="600" text-anchor="end" fill="#eaeaea">0 V to the lower screw</text><text x="1102.5" y="668.0" font-size="14" font-weight="500" text-anchor="middle" fill="#b3b3b3">12 V DC supply (mains side wired as its manual says)</text><rect x="797.0" y="271.0" width="34.3" height="14" rx="3" fill="#15171a" stroke="#ffcc33" stroke-width="2.5"/><rect x="873.0" y="271.0" width="34.3" height="14" rx="3" fill="#15171a" stroke="#ffcc33" stroke-width="2.5"/><rect x="682.6" y="23.0" width="137.4" height="25" rx="3" fill="#16181b" fill-opacity=".9"/><text x="814.0" y="40.0" font-size="16" font-weight="700" text-anchor="end" fill="#ffcc33">Jumper on TERM</text><path d="M808.0 46L814.2 266.0" stroke="#ffcc33" stroke-width="2"/><rect x="904.3" y="24.0" width="306.0" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="910.3" y="40.0" font-size="15" font-weight="600" text-anchor="start" fill="#b3b3b3">COIL SUPPLY on 12V IN, as delivered</text><path d="M914.3 46L890.2 266.0" stroke="#b3b3b3" stroke-width="2"/><circle cx="622.2" cy="546.0" r="18" fill="none" stroke="#ffcc33" stroke-width="2.5"/><rect x="472.6" y="508.0" width="129.6" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="596.2" y="524.0" font-size="15" font-weight="700" text-anchor="end" fill="#ffcc33">HOST ARM: open</text><rect x="366.4" y="108.0" width="129.6" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="490.0" y="124.0" font-size="15" font-weight="600" text-anchor="end" fill="#b3b3b3">Load terminal:</text><rect x="391.6" y="134.0" width="104.4" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="490.0" y="150.0" font-size="15" font-weight="600" text-anchor="end" fill="#b3b3b3">leave empty</text></svg><!-- /fig:start -->
  </div>
  <figcaption>First test: a ribbon cable from header G_F of the Smoothieboard to Y IN, a 12&nbsp;V supply on TERM 12V, a jumper on the TERM pair of the 12V IN selector, COIL SUPPLY left on 12V IN and HOST ARM open. Drawn from the board's design files; the supply and controller are typical units.</figcaption>
</figure>
{:/nomarkdown}

1. **Unplug everything.** Leave the 12&nbsp;V supply and the controller unpowered.
2. **Fit the 12V IN selector.** Put the jumper cap on the pair on the side of the input you will use: the left and middle pins for **TERM**, the middle and right pins for **XT30** ([markers 9, 10 and 11](#tour)).
3. **Check the COIL SUPPLY selector** (marker 12): it must be on **12V IN**, the left pair, as delivered; and the **HOST ARM** link (marker 13) must be open.
4. **Connect the controller.** Plug a 10-way ribbon cable from header G_F into Y IN, red edge on pin 1 at both ends. Or wire ground, 5&nbsp;V and the command pin to the 3-pin header as in the [pinout](#pinout).
5. **Connect the 12&nbsp;V supply**: + to the upper screw of TERM 12V, − to the lower screw. Power the supply and the controller. The red **5V PWR** and yellow **12V PWR** lights come on.
6. **Add the configuration** from [the first example](#config-onoff) and type `switch relay1 on`. Listen for the relay to click and check that the blue **COIL** light comes on. `switch relay1 off` should release the relay and turn the light off.

If the relay does not click, go to [troubleshooting](#troubleshooting).

## Configuration {#configuration}

The relay follows one output pin. Choose the firmware module from what you are switching; the [examples](#examples) below show complete wiring for common machine devices.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Switch a device on and off from G-code or the console</td><td><a href="/switch">Switch</a>, digital output</td><td><a href="#config-onoff">One relay</a>, <a href="#ex-lamp">work lamp</a></td></tr>
    <tr><td>Use the usual machine commands: spindle, vacuum, air</td><td><a href="/switch">Switch</a>, with other commands</td><td><a href="#ex-spindle">Spindle contactor</a>, <a href="#ex-vacuum">vacuum</a>, <a href="#ex-air">air assist</a></td></tr>
    <tr><td>Hold a temperature with a mains heater</td><td><a href="/temperaturecontrol">Temperature control</a>, on/off regulation</td><td><a href="#config-heater">Heater</a></td></tr>
    <tr><td>Start a fan or an extractor when something gets hot</td><td><a href="/temperatureswitch">Temperature switch</a></td><td><a href="#config-tempswitch">Automatic extractor</a></td></tr>
    <tr><td>Switch the relay with a button on the machine</td><td><a href="/switch">Switch</a>, with an input pin</td><td><a href="#config-button">Push-button</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Smoothieware V2 has no separate spindle-relay or power-supply module: commands such as `M3` and `M5` reach a relay through the Switch module. A pin can be claimed by one entry only. The lines go into the configuration file on the controller's SD card; if your file already has a `[switch]` section, add the lines to it instead of creating a second one.

### One relay (Switch module) {#config-onoff}

The relay is one entry: an output pin, a command that turns it on and a command that turns it off.

```ini
[switch]
relay1.enable            = true
relay1.output_pin        = PB1        # G_F pin 3, the relay command (Y IN pin 3)
relay1.output_type       = digital    # plain on/off
relay1.input_on_command  = M64
relay1.input_off_command = M65
relay1.subcode           = 1          # M64.1 on, M65.1 off
relay1.startup_state     = false      # off when the board starts
relay1.halt_set_to       = false      # off when the machine halts
```

`M64.1` switches the relay on and `M65.1` switches it off; from the console, `switch relay1 on` and `switch relay1 off`. Typing `switch` on its own lists every switch and its state.

### Good to know

- **The command numbers are yours to choose.** Smoothieware V2 does not use `M7`, `M8`, `M9`, `M64` or `M65` for anything else, so they are free for relays.
- **The name is yours too.** `relay1` can be `vacuum` or `lamp`; it is what you type after `switch` in the console.
- **The relay switches in step with the job.** When the command appears in a G-code file, Smoothieware finishes the moves before it, then switches.
- **The relay is off at power-up and on halt** as far as the firmware is concerned: `startup_state = false` and `halt_set_to = false`. While the controller is starting, its pins may not be driven; the board keeps the relay off for a floating input.
- **On and off only.** Keep `output_type = digital`. A mechanical relay cannot be dimmed or pulsed, and the relay's datasheet allows at most 600 switching cycles an hour at its full resistive load.

## Examples {#examples}

Each example shows the load side of the board with real wiring, and the configuration lines that go with it. The control cable and the 12&nbsp;V coil supply are the same as in [Get started](#get-started) and are not drawn again. The devices drawn are typical units, not specific models; read your device's rating plate before you wire it.

### Spindle or router through a contactor {#ex-spindle}

A router or spindle motor draws a large starting current, and most are well above the relay's 0.5&nbsp;kW motor rating, so the relay does not switch the motor. It switches the 12&nbsp;V DC coil of a contactor, and the contactor's own poles switch the spindle's mains.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Spindle contactor wiring">
  <!-- fig:spindle --><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 1120" role="img" aria-labelledby="xb-ac1-spindle-t" style="min-width:56rem;max-height:none" font-family="system-ui,sans-serif"><title id="xb-ac1-spindle-t">Spindle through a contactor. The relay board switches only the 12 volt DC coil of a Schneider LC1D09JD contactor: plus 12 volts from the supply to C, NO to coil terminal A1, coil terminal A2 back to the supply minus. The same supply also feeds TERM 12V. The spindle mains go only through the contactor: live from the breaker to 1/L1 and out of 2/T1 to the spindle, neutral to 3/L2 and out of 4/T2, earth straight to the spindle.</title><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/single-channel-ac-mechanical-relay-diagram.png" x="520" y="150" width="432.0" height="432.0"/><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/equipment/schneider-lc1d09jd.png" x="150.0" y="260.0" width="225.0" height="385.0"/><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/equipment/mains-supply-fused-generic.png" x="20.0" y="0.0" width="180.0" height="210.0"/><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/equipment/shapeoko-2-stock-rotary-tool.png" x="90.0" y="690.0" width="206.8" height="382.8"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="980.0" y="800.0" width="345.0" height="186.0"/><path d="M913.6 344.4L1350.0 344.4L1350.0 1028.6L1149.5 1028.6L1149.5 962.6" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M913.6 344.4L1350.0 344.4L1350.0 1028.6L1149.5 1028.6L1149.5 962.6" fill="none" stroke="#2b2e33" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="913.6" cy="344.4" r="4" fill="#2b2e33" stroke="#fff" stroke-width="1.4"/><circle cx="1149.5" cy="962.6" r="4" fill="#2b2e33" stroke="#fff" stroke-width="1.4"/><path d="M913.6 313.9L1370.0 313.9L1370.0 1048.6L1178.0 1048.6L1178.0 962.6" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M913.6 313.9L1370.0 313.9L1370.0 1048.6L1178.0 1048.6L1178.0 962.6" fill="none" stroke="#e0483f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="913.6" cy="313.9" r="4" fill="#e0483f" stroke="#fff" stroke-width="1.4"/><circle cx="1178.0" cy="962.6" r="4" fill="#e0483f" stroke="#fff" stroke-width="1.4"/><path d="M1206.5 962.6L1206.5 1068.6L1390.0 1068.6L1390.0 100.0L670.0 100.0L670.0 189.0" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1206.5 962.6L1206.5 1068.6L1390.0 1068.6L1390.0 100.0L670.0 100.0L670.0 189.0" fill="none" stroke="#e0483f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1206.5" cy="962.6" r="4" fill="#e0483f" stroke="#fff" stroke-width="1.4"/><circle cx="670.0" cy="189.0" r="4" fill="#e0483f" stroke="#fff" stroke-width="1.4"/><path d="M580.0 189.0L580.0 120.0L395.0 120.0L395.0 375.0L335.0 375.0" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M580.0 189.0L580.0 120.0L395.0 120.0L395.0 375.0L335.0 375.0" fill="none" stroke="#e0483f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="580.0" cy="189.0" r="4" fill="#e0483f" stroke="#fff" stroke-width="1.4"/><circle cx="335.0" cy="375.0" r="4" fill="#e0483f" stroke="#fff" stroke-width="1.4"/><path d="M335.0 530.0L495.0 530.0L495.0 1088.6L1092.5 1088.6L1092.5 962.6" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M335.0 530.0L495.0 530.0L495.0 1088.6L1092.5 1088.6L1092.5 962.6" fill="none" stroke="#2b2e33" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="335.0" cy="530.0" r="4" fill="#2b2e33" stroke="#fff" stroke-width="1.4"/><circle cx="1092.5" cy="962.6" r="4" fill="#2b2e33" stroke="#fff" stroke-width="1.4"/><path d="M188.0 186.0L196.0 186.0L196.0 270.0L190.0 270.0L190.0 310.0" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M188.0 186.0L196.0 186.0L196.0 270.0L190.0 270.0L190.0 310.0" fill="none" stroke="#9a5b2c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="188.0" cy="186.0" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><circle cx="190.0" cy="310.0" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><path d="M188.0 198.0L262.5 198.0L262.5 310.0" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M188.0 198.0L262.5 198.0L262.5 310.0" fill="none" stroke="#2f6fd6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="188.0" cy="198.0" r="4" fill="#2f6fd6" stroke="#fff" stroke-width="1.4"/><circle cx="262.5" cy="310.0" r="4" fill="#2f6fd6" stroke="#fff" stroke-width="1.4"/><path d="M190.0 595.0L190.0 652.0L56.0 652.0L56.0 737.0L123.0 737.0" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M190.0 595.0L190.0 652.0L56.0 652.0L56.0 737.0L123.0 737.0" fill="none" stroke="#9a5b2c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="190.0" cy="595.0" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><circle cx="123.0" cy="737.0" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><path d="M262.5 595.0L262.5 664.0L42.0 664.0L42.0 745.0L123.0 745.0" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M262.5 595.0L262.5 664.0L42.0 664.0L42.0 745.0L123.0 745.0" fill="none" stroke="#2f6fd6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="262.5" cy="595.0" r="4" fill="#2f6fd6" stroke="#fff" stroke-width="1.4"/><circle cx="123.0" cy="745.0" r="4" fill="#2f6fd6" stroke="#fff" stroke-width="1.4"/><path d="M188.0 162.0L440.0 162.0L440.0 1100.0L22.0 1100.0L22.0 753.0L123.0 753.0" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M188.0 162.0L440.0 162.0L440.0 1100.0L22.0 1100.0L22.0 753.0L123.0 753.0" fill="none" stroke="#3f9c35" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M188.0 162.0L440.0 162.0L440.0 1100.0L22.0 1100.0L22.0 753.0L123.0 753.0" fill="none" stroke="#f2d22e" stroke-width="5" stroke-dasharray="9 9" stroke-linejoin="round"/><circle cx="188.0" cy="162.0" r="4" fill="#3f9c35" stroke="#fff" stroke-width="1.4"/><circle cx="123.0" cy="753.0" r="4" fill="#3f9c35" stroke="#fff" stroke-width="1.4"/><rect x="676.0" y="76.0" width="96.0" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="682.0" y="92.0" font-size="15" font-weight="600" text-anchor="start" fill="#eaeaea">+12 V to C</text><rect x="452.8" y="96.0" width="121.2" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="568.0" y="112.0" font-size="15" font-weight="600" text-anchor="end" fill="#eaeaea">NO to coil A1</text><rect x="504.0" y="744.0" width="87.6" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="510.0" y="760.0" font-size="15" font-weight="600" text-anchor="start" fill="#eaeaea">A2 to 0 V</text><rect x="204.0" y="14.0" width="658.8" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="210.0" y="30.0" font-size="15" font-weight="600" text-anchor="start" fill="#eaeaea">Mains: L to 1/L1, N to 3/L2; out on 2/T1, 4/T2; earth straight to the spindle</text><text x="306.0" y="990.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">Spindle</text><text x="306.0" y="1012.0" font-size="14" font-weight="500" text-anchor="start" fill="#b3b3b3">a typical unit,</text><text x="306.0" y="1032.0" font-size="14" font-weight="500" text-anchor="start" fill="#b3b3b3">not a specific model</text><rect x="991.1" y="770.0" width="322.8" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="1152.5" y="786.0" font-size="15" font-weight="600" text-anchor="middle" fill="#eaeaea">12 V DC supply: TERM 12V and the coil</text></svg><!-- /fig:spindle -->
  </div>
  <figcaption>The relay contacts carry only the contactor's 12&nbsp;V coil current: + from the 12&nbsp;V supply to <b>C</b>, <b>NO</b> to coil terminal A1, A2 back to the supply's −. The same supply feeds TERM 12V. Mains for the spindle passes through the contactor's poles only. The contactor drawn is a Schneider LC1D09JD (12&nbsp;V DC coil); use one rated for your spindle's current.</figcaption>
</figure>
{:/nomarkdown}

```ini
[switch]
spindle.enable            = true
spindle.output_pin        = PB1      # G_F pin 3
spindle.output_type       = digital
spindle.input_on_command  = M3       # spindle on
spindle.input_off_command = M5       # spindle off
spindle.startup_state     = false
spindle.halt_set_to       = false    # spindle off on halt
```

- There is no `subcode` line, so plain `M3` and `M5` match. The firmware still records an `S` speed given with `M3`, but this relay only switches: speed is set on the spindle itself or on its own drive.
- **Coil current and suppression come from the contactor's data sheet.** A 12&nbsp;V DC coil of a small contactor draws a few watts, well within the relay's DC rating (16&nbsp;A at 24&nbsp;V&nbsp;DC). If the contactor has no built-in suppressor, fit a diode across A1 and A2, cathode on A1, so the coil's switch-off spike does not arc on the relay contacts.
- The spindle should also stop through your emergency stop circuit, independently of this board.

### Dust extraction vacuum {#ex-vacuum}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Vacuum wiring">
  <!-- fig:vacuum --><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 690" role="img" aria-labelledby="xb-ac1-vac-t" style="min-width:56rem;max-height:none" font-family="system-ui,sans-serif"><title id="xb-ac1-vac-t">Dust extraction vacuum on the relay. Live from the mains breaker goes to C; NO goes to the vacuum&amp;#8217;s live wire. Neutral and earth go straight from the supply to the vacuum. NC stays empty.</title><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/single-channel-ac-mechanical-relay-diagram.png" x="470" y="120" width="432.0" height="432.0"/><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/equipment/mains-supply-fused-generic.png" x="1080.0" y="150.0" width="240.0" height="280.0"/><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/equipment/shop-vacuum-generic.png" x="90.0" y="330.0" width="374.0" height="272.0"/><path d="M1304.0 398.0L1300.0 398.0L1300.0 60.0L620.0 60.0L620.0 159.0" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1304.0 398.0L1300.0 398.0L1300.0 60.0L620.0 60.0L620.0 159.0" fill="none" stroke="#9a5b2c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1304.0" cy="398.0" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><circle cx="620.0" cy="159.0" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><path d="M530.0 159.0L530.0 90.0L50.0 90.0L50.0 527.2L107.0 527.2" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M530.0 159.0L530.0 90.0L50.0 90.0L50.0 527.2L107.0 527.2" fill="none" stroke="#9a5b2c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="530.0" cy="159.0" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><circle cx="107.0" cy="527.2" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><path d="M1304.0 414.0L1320.0 414.0L1320.0 592.0L36.0 592.0L36.0 540.8L107.0 540.8" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1304.0 414.0L1320.0 414.0L1320.0 592.0L36.0 592.0L36.0 540.8L107.0 540.8" fill="none" stroke="#2f6fd6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1304.0" cy="414.0" r="4" fill="#2f6fd6" stroke="#fff" stroke-width="1.4"/><circle cx="107.0" cy="540.8" r="4" fill="#2f6fd6" stroke="#fff" stroke-width="1.4"/><path d="M1304.0 366.0L1340.0 366.0L1340.0 614.0L22.0 614.0L22.0 554.4L107.0 554.4" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1304.0 366.0L1340.0 366.0L1340.0 614.0L22.0 614.0L22.0 554.4L107.0 554.4" fill="none" stroke="#3f9c35" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M1304.0 366.0L1340.0 366.0L1340.0 614.0L22.0 614.0L22.0 554.4L107.0 554.4" fill="none" stroke="#f2d22e" stroke-width="5" stroke-dasharray="9 9" stroke-linejoin="round"/><circle cx="1304.0" cy="366.0" r="4" fill="#3f9c35" stroke="#fff" stroke-width="1.4"/><circle cx="107.0" cy="554.4" r="4" fill="#3f9c35" stroke="#fff" stroke-width="1.4"/><rect x="628.0" y="36.0" width="264.0" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="634.0" y="52.0" font-size="15" font-weight="600" text-anchor="start" fill="#eaeaea">Live (L) from the breaker to C</text><rect x="249.6" y="66.0" width="272.4" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="516.0" y="82.0" font-size="15" font-weight="600" text-anchor="end" fill="#eaeaea">Switched live: NO to the device</text><rect x="539.9" y="105.0" width="70.2" height="22" rx="3" fill="#16181b" fill-opacity=".9"/><text x="575.0" y="119.0" font-size="13" font-weight="600" text-anchor="middle" fill="#b3b3b3">NC empty</text><rect x="675.6" y="568.0" width="448.8" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="900.0" y="584.0" font-size="15" font-weight="600" text-anchor="middle" fill="#eaeaea">Neutral (N) and earth (PE) go straight to the device</text><text x="1200.0" y="456.0" font-size="16" font-weight="600" text-anchor="middle" fill="#eaeaea">Mains supply with breaker</text><text x="277.0" y="628.0" font-size="16" font-weight="600" text-anchor="middle" fill="#eaeaea">Dust extraction vacuum</text><text x="277.0" y="650.0" font-size="14" font-weight="500" text-anchor="middle" fill="#b3b3b3">a typical unit, not a specific model</text><text x="686.0" y="662.0" font-size="15" font-weight="500" text-anchor="middle" fill="#b3b3b3">Control ribbon and 12 V supply as in Get started (not drawn)</text></svg><!-- /fig:vacuum -->
  </div>
  <figcaption>Live from the breaker to <b>C</b>, <b>NO</b> to the vacuum's live wire; neutral and earth go straight to the vacuum. <b>NC</b> stays empty. Only for a vacuum within the relay's motor rating; otherwise wire a contactor as in the spindle example.</figcaption>
</figure>
{:/nomarkdown}

```ini
[switch]
vacuum.enable            = true
vacuum.output_pin        = PB1      # G_F pin 3
vacuum.output_type       = digital
vacuum.input_on_command  = M7       # vacuum on
vacuum.input_off_command = M9       # vacuum (and air) off
vacuum.startup_state     = false
vacuum.halt_set_to       = false
```

- **Check the motor rating first.** The relay's datasheet allows a single-phase motor of up to 0.5&nbsp;kW at 240&nbsp;V (1/2&nbsp;HP, 4.9&nbsp;A full-load current), and no more than 4.9&nbsp;A full-load on 110 to 120&nbsp;V. Most workshop vacuums of 1000&nbsp;W and more exceed it: switch them through a contactor as in the [spindle example](#ex-spindle), with these same configuration lines. These are the manufacturer's figures; they have not been tested on this board.
- **Run-on after the spindle stops** has no setting in Smoothieware V2. In your G-code, `M5`, then `G4 S10`, then `M9` keeps the vacuum running for 10&nbsp;s after the spindle stops, but the machine waits during those 10&nbsp;s. See the firmware support note at the top of the page.

### Laser air-assist pump {#ex-air}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Air pump wiring">
  <!-- fig:airpump --><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 690" role="img" aria-labelledby="xb-ac1-air-t" style="min-width:56rem;max-height:none" font-family="system-ui,sans-serif"><title id="xb-ac1-air-t">Laser air-assist pump on the relay. Live from the mains breaker goes to C; NO goes to the pump&amp;#8217;s live wire. Neutral and earth go straight from the supply to the pump. NC stays empty.</title><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/single-channel-ac-mechanical-relay-diagram.png" x="470" y="120" width="432.0" height="432.0"/><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/equipment/mains-supply-fused-generic.png" x="1080.0" y="150.0" width="240.0" height="280.0"/><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/equipment/air-pump-generic.png" x="80.0" y="360.0" width="324.0" height="180.0"/><path d="M1304.0 398.0L1300.0 398.0L1300.0 60.0L620.0 60.0L620.0 159.0" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1304.0 398.0L1300.0 398.0L1300.0 60.0L620.0 60.0L620.0 159.0" fill="none" stroke="#9a5b2c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1304.0" cy="398.0" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><circle cx="620.0" cy="159.0" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><path d="M530.0 159.0L530.0 90.0L40.0 90.0L40.0 453.6L90.8 453.6" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M530.0 159.0L530.0 90.0L40.0 90.0L40.0 453.6L90.8 453.6" fill="none" stroke="#9a5b2c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="530.0" cy="159.0" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><circle cx="90.8" cy="453.6" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><path d="M1304.0 414.0L1320.0 414.0L1320.0 592.0L26.0 592.0L26.0 468.0L90.8 468.0" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1304.0 414.0L1320.0 414.0L1320.0 592.0L26.0 592.0L26.0 468.0L90.8 468.0" fill="none" stroke="#2f6fd6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1304.0" cy="414.0" r="4" fill="#2f6fd6" stroke="#fff" stroke-width="1.4"/><circle cx="90.8" cy="468.0" r="4" fill="#2f6fd6" stroke="#fff" stroke-width="1.4"/><path d="M1304.0 366.0L1340.0 366.0L1340.0 614.0L12.0 614.0L12.0 482.4L90.8 482.4" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1304.0 366.0L1340.0 366.0L1340.0 614.0L12.0 614.0L12.0 482.4L90.8 482.4" fill="none" stroke="#3f9c35" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M1304.0 366.0L1340.0 366.0L1340.0 614.0L12.0 614.0L12.0 482.4L90.8 482.4" fill="none" stroke="#f2d22e" stroke-width="5" stroke-dasharray="9 9" stroke-linejoin="round"/><circle cx="1304.0" cy="366.0" r="4" fill="#3f9c35" stroke="#fff" stroke-width="1.4"/><circle cx="90.8" cy="482.4" r="4" fill="#3f9c35" stroke="#fff" stroke-width="1.4"/><rect x="628.0" y="36.0" width="264.0" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="634.0" y="52.0" font-size="15" font-weight="600" text-anchor="start" fill="#eaeaea">Live (L) from the breaker to C</text><rect x="249.6" y="66.0" width="272.4" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="516.0" y="82.0" font-size="15" font-weight="600" text-anchor="end" fill="#eaeaea">Switched live: NO to the device</text><rect x="539.9" y="105.0" width="70.2" height="22" rx="3" fill="#16181b" fill-opacity=".9"/><text x="575.0" y="119.0" font-size="13" font-weight="600" text-anchor="middle" fill="#b3b3b3">NC empty</text><rect x="675.6" y="568.0" width="448.8" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="900.0" y="584.0" font-size="15" font-weight="600" text-anchor="middle" fill="#eaeaea">Neutral (N) and earth (PE) go straight to the device</text><text x="1200.0" y="456.0" font-size="16" font-weight="600" text-anchor="middle" fill="#eaeaea">Mains supply with breaker</text><text x="242.0" y="566.0" font-size="16" font-weight="600" text-anchor="middle" fill="#eaeaea">Air-assist pump</text><text x="242.0" y="588.0" font-size="14" font-weight="500" text-anchor="middle" fill="#b3b3b3">a typical unit, not a specific model</text><text x="686.0" y="662.0" font-size="15" font-weight="500" text-anchor="middle" fill="#b3b3b3">Control ribbon and 12 V supply as in Get started (not drawn)</text></svg><!-- /fig:airpump -->
  </div>
  <figcaption>Live from the breaker to <b>C</b>, <b>NO</b> to the pump's live wire; neutral and earth go straight to the pump. <b>NC</b> stays empty.</figcaption>
</figure>
{:/nomarkdown}

```ini
[switch]
air.enable            = true
air.output_pin        = PB1      # G_F pin 3
air.output_type       = digital
air.input_on_command  = M8       # air on, as written by laser CAM programs
air.input_off_command = M9       # air off
air.startup_state     = false
air.halt_set_to       = false
```

Air-assist pumps are small motors, typically tens of watts, well inside the relay's motor rating; check the plate on yours. If you run both the vacuum and the air pump, give each its own relay board (a second board on [CHAIN](#chaining) uses `PJ4`); both entries answer to `M9`, so one `M9` switches both off.

### Work lamp {#ex-lamp}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Lamp wiring">
  <!-- fig:lamp --><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 690" role="img" aria-labelledby="xb-ac1-lamp-t" style="min-width:56rem;max-height:none" font-family="system-ui,sans-serif"><title id="xb-ac1-lamp-t">Work lamp on the relay. Live from the mains breaker goes to C; NO goes to the lamp&amp;#8217;s live wire. Neutral and earth go straight from the supply to the lamp. NC stays empty.</title><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/single-channel-ac-mechanical-relay-diagram.png" x="470" y="120" width="432.0" height="432.0"/><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/equipment/mains-supply-fused-generic.png" x="1080.0" y="150.0" width="240.0" height="280.0"/><image href="/images/extensions/single-channel-ac-mechanical-relay/v21/equipment/led-work-lamp-generic.png" x="80.0" y="330.0" width="324.0" height="216.0"/><path d="M1304.0 398.0L1300.0 398.0L1300.0 60.0L620.0 60.0L620.0 159.0" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1304.0 398.0L1300.0 398.0L1300.0 60.0L620.0 60.0L620.0 159.0" fill="none" stroke="#9a5b2c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1304.0" cy="398.0" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><circle cx="620.0" cy="159.0" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><path d="M530.0 159.0L530.0 90.0L40.0 90.0L40.0 499.2L98.0 499.2" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M530.0 159.0L530.0 90.0L40.0 90.0L40.0 499.2L98.0 499.2" fill="none" stroke="#9a5b2c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="530.0" cy="159.0" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><circle cx="98.0" cy="499.2" r="4" fill="#9a5b2c" stroke="#fff" stroke-width="1.4"/><path d="M1304.0 414.0L1320.0 414.0L1320.0 592.0L26.0 592.0L26.0 513.6L98.0 513.6" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1304.0 414.0L1320.0 414.0L1320.0 592.0L26.0 592.0L26.0 513.6L98.0 513.6" fill="none" stroke="#2f6fd6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1304.0" cy="414.0" r="4" fill="#2f6fd6" stroke="#fff" stroke-width="1.4"/><circle cx="98.0" cy="513.6" r="4" fill="#2f6fd6" stroke="#fff" stroke-width="1.4"/><path d="M1304.0 366.0L1340.0 366.0L1340.0 614.0L12.0 614.0L12.0 528.0L98.0 528.0" fill="none" stroke="#0c0d0f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M1304.0 366.0L1340.0 366.0L1340.0 614.0L12.0 614.0L12.0 528.0L98.0 528.0" fill="none" stroke="#3f9c35" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M1304.0 366.0L1340.0 366.0L1340.0 614.0L12.0 614.0L12.0 528.0L98.0 528.0" fill="none" stroke="#f2d22e" stroke-width="5" stroke-dasharray="9 9" stroke-linejoin="round"/><circle cx="1304.0" cy="366.0" r="4" fill="#3f9c35" stroke="#fff" stroke-width="1.4"/><circle cx="98.0" cy="528.0" r="4" fill="#3f9c35" stroke="#fff" stroke-width="1.4"/><rect x="628.0" y="36.0" width="264.0" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="634.0" y="52.0" font-size="15" font-weight="600" text-anchor="start" fill="#eaeaea">Live (L) from the breaker to C</text><rect x="249.6" y="66.0" width="272.4" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="516.0" y="82.0" font-size="15" font-weight="600" text-anchor="end" fill="#eaeaea">Switched live: NO to the device</text><rect x="539.9" y="105.0" width="70.2" height="22" rx="3" fill="#16181b" fill-opacity=".9"/><text x="575.0" y="119.0" font-size="13" font-weight="600" text-anchor="middle" fill="#b3b3b3">NC empty</text><rect x="675.6" y="568.0" width="448.8" height="24" rx="3" fill="#16181b" fill-opacity=".9"/><text x="900.0" y="584.0" font-size="15" font-weight="600" text-anchor="middle" fill="#eaeaea">Neutral (N) and earth (PE) go straight to the device</text><text x="1200.0" y="456.0" font-size="16" font-weight="600" text-anchor="middle" fill="#eaeaea">Mains supply with breaker</text><text x="242.0" y="572.0" font-size="16" font-weight="600" text-anchor="middle" fill="#eaeaea">Work lamp</text><text x="242.0" y="594.0" font-size="14" font-weight="500" text-anchor="middle" fill="#b3b3b3">a typical unit, not a specific model</text><text x="686.0" y="662.0" font-size="15" font-weight="500" text-anchor="middle" fill="#b3b3b3">Control ribbon and 12 V supply as in Get started (not drawn)</text></svg><!-- /fig:lamp -->
  </div>
  <figcaption>Live from the breaker to <b>C</b>, <b>NO</b> to the lamp's live wire; neutral and earth go straight to the lamp. <b>NC</b> stays empty.</figcaption>
</figure>
{:/nomarkdown}

```ini
[switch]
lamp.enable            = true
lamp.output_pin        = PB1      # G_F pin 3
lamp.output_type       = digital
lamp.input_on_command  = M64
lamp.input_off_command = M65
lamp.subcode           = 1        # M64.1 on, M65.1 off
lamp.startup_state     = false
```

`switch lamp on` and `switch lamp off` work from the console. The relay's datasheet gives no rating for lamps: an incandescent lamp counts as a resistive load once warm, but its cold filament and the power supply of an LED lamp both draw a short surge when switched on. A work lamp of a few tens of watts is far below the 12&nbsp;A rating; for large lamp banks, use a contactor.

### A mains heater held at a temperature (Temperature control module) {#config-heater}

The heater needs its own temperature sensor on one of the controller's thermistor inputs. With `bang_bang` the firmware switches the relay fully on below the target and fully off above it, which is the mode meant for relays:

```ini
[temperature control]
chamber.enable              = true
chamber.heater_pin          = PB1         # G_F pin 3
chamber.thermistor          = EPCOS100K   # the type of your sensor
chamber.thermistor_pin      = ADC1_2      # a free thermistor input (ADC1_2 is the T2 input)
chamber.designator          = C           # letter shown in temperature reports
chamber.set_m_code          = 141         # M141 S50 sets 50 degrees C
chamber.set_and_wait_m_code = 191         # M191 S50 sets it and waits
chamber.max_temp            = 80          # the firmware refuses to go higher
chamber.bang_bang           = true        # on/off regulation: required for a relay
chamber.hysteresis          = 2           # degrees C either side of the target
```

- **Remove any `[switch]` entry that uses `PB1`** when you do this: the pin can belong to one entry only.
- **Never leave out `bang_bang = true`.** Without it the firmware pulses the pin many times a second, which a mechanical relay cannot follow and which wears it out. A larger `hysteresis` makes the relay switch less often.
- **The name `chamber` and the codes `M141` and `M191` are examples.** A heater with a name of your own would otherwise answer to `M140` and `M190`, the same codes as the heated bed.
- **`thermistor_pin` is the name of an analog input channel**, not of a pin. Use an input that nothing else reads.
- **The firmware watches the sensor** and halts with an alarm when the reading leaves its limits or the heater does not follow its target. That is a help, not a safety device: a relay contact can weld shut. A mains heater needs a thermal cut-out that works without the controller.

### An extractor that starts by itself (Temperature switch module) {#config-tempswitch}

The temperature switch module has no pin of its own. It watches a temperature and operates a Switch entry, here `relay1` from [the first example](#config-onoff):

```ini
[temperature switch]
extract.enable         = true
extract.designator     = T        # watch the heaters whose letter is T (the hotends)
extract.switch         = relay1   # name of the Switch entry it operates
extract.threshold_temp = 50.0     # on at or above 50 degrees C, off below
extract.heatup_poll    = 15       # check every 15 s while cold
extract.cooldown_poll  = 60       # check every 60 s while hot
```

`M64.1` and `M65.1` still switch the relay by hand.

### A push-button for the relay (Switch module with an input pin) {#config-button}

A second Switch entry can watch a button and send the command of the relay. The button needs an input pin of its own, on another header of the controller, because the command pin is an output. Here a button between pin 3 of header **G_C** and ground toggles the relay:

```ini
[switch]
lightbutton.enable             = true
lightbutton.input_pin          = PD14!^   # G_C pin 3; the button connects it to ground
lightbutton.input_pin_behavior = toggle   # each press changes the state
lightbutton.output_on_command  = M64.1    # relay on
lightbutton.output_off_command = M65.1    # relay off
```

The pin is checked fifty times a second, so a very short press can be missed. With `momentary` in place of `toggle` the relay is on only while the button is held.

## Wiring the load {#loads}

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="lightning-charge"></sl-icon>
  <strong>Unplug every mains supply before you touch the load terminal.</strong> The load circuit has its own supply: switching the controller off does not make it safe.
</sl-alert>

1. **Run the live wire through the relay.** Mains live goes through a fuse or breaker to **C**. A wire from **NO** goes on to the device. Neutral and earth go straight from the supply to the device and do not pass through the board, as in the [examples](#examples).
2. **Choose NO or NC deliberately.** On **NO** the device is off whenever the relay is off: at power-up, on halt, when the 12&nbsp;V supply or the control cable is unplugged. On **NC** the device runs in all those situations. Use NC only for something that must keep running when the controller is off.
3. **Fuse the circuit.** The board has no fuse on the load side; the back of the board says so. Fit a fuse or breaker rated for the device and its wire, and never above 12&nbsp;A.
4. **Use the right wire and tighten firmly.** Use wire rated for the mains voltage and the fuse you chose. Strip only enough to fill the terminal, leave no stray strands, and tug the wire after tightening. Tie the cable to the two cable-tie holes beside the terminal.
5. **Enclose it.** Mount the board on standoffs in a closed, earthed enclosure, with strain relief on the mains cable, before you plug anything in.

What the lights tell you, one column per light:

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-red"></span>5V PWR</th><th><span class="xb-led xb-led-yellow"></span>12V PWR</th><th><span class="xb-led xb-led-blue"></span>COIL</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Bottom of the column of lights (marker 4 of the <a href="#tour">board tour</a>)</td><td>Middle of the column (marker 3)</td><td>Top of the column (marker 3)</td></tr>
    <tr><td>Lit means</td><td>The controller's 5&nbsp;V reaches the board, through the cable and the 2&nbsp;A fuse.</td><td>The relay coil has its 12&nbsp;V supply, from whichever source the selectors choose.</td><td>The coil is driven: <b>C</b> is connected to <b>NO</b>.</td></tr>
    <tr><td>Dark means</td><td>No 5&nbsp;V from the controller: check the cable.</td><td>No coil supply: check the 12V IN jumper, the COIL SUPPLY jumper and the supply.</td><td>The coil is not driven: <b>C</b> is connected to <b>NC</b>. A dark light does not prove that a terminal is safe to touch.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

To switch a light off for good, cut its link on the back of the board, marked LED CUT (the 5V PWR link is the lower one); bridge it with solder to restore it.

Three things this board does not do, and what to do about them:

- **Large motors, compressors and large power supplies** draw several times their rated current when they start. The 12&nbsp;A figure is for steady, resistive loads such as heaters; motors only up to 0.5&nbsp;kW. For a spindle, a compressor or a large vacuum, use the relay to switch a contactor, as in the [spindle example](#ex-spindle).
- **It is not a safety device.** A relay contact can weld shut and keep a device running after the command to stop. Emergency stops and door interlocks must cut power independently of this board.
- **It does not tell you whether a terminal is live.** <b>NC</b> stays connected to <b>C</b> whenever the relay has not pulled in, whatever the lights show.

## How it works {#how-it-works}

The command from the controller never touches the coil circuit. Its path is:

1. The command pin drives a small transistor through a 1.5&nbsp;kΩ resistor; a 100&nbsp;kΩ resistor holds the input low when nothing is connected.
2. The transistor lights the LED inside the optocoupler (<a href="/images/extensions/single-channel-ac-mechanical-relay/datasheets/ltv-817.pdf">LTV-817</a>), fed from the 5&nbsp;V pin through a 620&nbsp;Ω resistor.
3. On the other side of the optocoupler, a second transistor (AO3400A) connects the coil to the coil supply's 0&nbsp;V.
4. A flyback diode absorbs the voltage spike when the coil releases, and a 6.2&nbsp;V zener diode clamps the gate.
5. The relay contacts, which are electrically separate from everything else, connect <b>C</b> to <b>NO</b>.

The coil supply is protected by a fuse and a blocking diode on each input, then by an electronic fuse (TPS259474L) with a voltage clamp across its output. Three grounds are kept apart: the controller's, the coil supply's and the floating load circuit. In the design files, the mains copper is at least 9.8&nbsp;mm from everything else (rule 8.2&nbsp;mm), and the controller side is at least 3.48&nbsp;mm from the coil side (rule 3.4&nbsp;mm).

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 142" role="img" aria-labelledby="xb-single-channel-ac-mechanical-relay-path"><title id="xb-single-channel-ac-mechanical-relay-path">Command pin, 1.5 kΩ, 100 kΩ holds it low then Small transistor then Optocoupler LED, fed from 5 V then AO3400A, connects coil to coil 0 V then Relay coil, with flyback diode.</title><rect x="20" y="14" width="165" height="112" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="102" y="57" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Command pin</text><text x="102" y="77" text-anchor="middle" font-size="13" fill="#b3b3b3">1.5 kΩ, 100 kΩ holds</text><text x="102" y="93" text-anchor="middle" font-size="13" fill="#b3b3b3">it low</text><rect x="219" y="14" width="165" height="112" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="301" y="65" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Small transistor</text><path d="M188.8 70H209.8" fill="none" stroke="#5fb3ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M208 63L217 70L208 77Z" fill="#5fb3ff"/><rect x="418" y="14" width="165" height="112" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="500" y="56" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Optocoupler LED,</text><text x="500" y="74" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">fed from 5 V</text><path d="M387.6 70H408.6" fill="none" stroke="#5fb3ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M407 63L416 70L407 77Z" fill="#5fb3ff"/><rect x="616" y="14" width="165" height="112" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="699" y="57" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">AO3400A</text><text x="699" y="77" text-anchor="middle" font-size="13" fill="#b3b3b3">connects coil to coil</text><text x="699" y="93" text-anchor="middle" font-size="13" fill="#b3b3b3">0 V</text><path d="M586.4 70H607.4" fill="none" stroke="#5fb3ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M605 63L614 70L605 77Z" fill="#5fb3ff"/><rect x="815" y="14" width="165" height="112" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="898" y="56" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Relay coil, with</text><text x="898" y="74" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">flyback diode</text><path d="M785.2 70H806.2" fill="none" stroke="#5fb3ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M804 63L813 70L804 77Z" fill="#5fb3ff"/></svg>
  </div>
  <figcaption>How the command passes through this board.</figcaption>
</figure>
{:/nomarkdown}

## Power options and jumpers {#options}

Change jumpers only with every supply unplugged. The back of the board repeats the delivered state: HOST ARM open, 12V IN off, COIL SUPPLY on 12V IN.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Selector</th><th>Pins</th><th>Choice</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td rowspan="2"><b>12V IN</b> (marker 11)</td><td>left + middle (TERM)</td><td>TERM 12V screw terminal</td><td rowspan="2">No jumper: the coil has no power until you choose</td></tr>
    <tr><td>middle + right (XT30)</td><td>XT30 connector</td></tr>
    <tr><td rowspan="2"><b>COIL SUPPLY</b> (marker 12)</td><td>left + middle (12V IN)</td><td>External 12&nbsp;V from the 12V IN selector</td><td rowspan="2">12V IN</td></tr>
    <tr><td>middle + right (HOST)</td><td>The board's own converter, from the controller's 5&nbsp;V</td></tr>
    <tr><td><b>HOST ARM</b> (marker 13)</td><td>both pins</td><td>Feeds the converter from the controller's 5&nbsp;V. Leave it open when you use an external supply.</td><td>Open</td></tr>
    <tr><td><b>LED CUT</b> links (back)</td><td>solder bridges</td><td>Cut one to disable the COIL, 12V PWR or 5V PWR light</td><td>Closed</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

**Host-powered mode** needs the COIL SUPPLY jumper on HOST and the HOST ARM link closed: the board then makes about 12&nbsp;V from the controller's 5&nbsp;V through a 3&nbsp;W isolated converter (EVISUN WRB0512S-3WR2) behind a 2&nbsp;A fuse and an electronic fuse. It draws about 0.39&nbsp;A from the controller's 5&nbsp;V (calculated, not measured), more than the 0.32&nbsp;A nominally allowed per Gadgeteer socket, out of a 5&nbsp;V regulator of about 3&nbsp;A shared by the whole Smoothieboard. Check what else your controller powers before using it; an external 12&nbsp;V supply is the normal choice.

The 5&nbsp;V and 12&nbsp;V sources are never joined on the board: no jumper links the controller's ground to the coil ground.

## Chaining {#chaining}

**CHAIN** passes the rest of the controller's header on to a second board. The relay uses pin 3 of **Y IN**; pins 4 to 9 move down one place and leave on CHAIN pins 3 to 8, so the next board, which also looks at pin 3 first, gets a new signal instead of this relay's command. Power and ground pass straight through.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-ac1" board="Single-channel AC relay board" in_label="Y IN" chain_label="CHAIN" lane1="pins 1, 2 and 10: power and ground" s1="direct" lane2="pin 3: the relay command, stops here" s2="open" lane3="pins 4 to 9: moved down to CHAIN 3 to 8" s3="closed" caption="Power and ground pass on without links; the relay's command stops on this board; the six remaining pins pass on through links that are closed as delivered." %}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Contact map from Y IN to CHAIN">
  <!-- fig:chainmap --><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 390" role="img" aria-labelledby="xb-ac1-map-t"><title id="xb-ac1-map-t">Contact map from IN (J_GIN1) to CHAIN (J_GCH1): pins 1, 2 and 10 pass straight across; pin 3 is the relay command and stops at this board; pins 4 to 9 move up one place to chain pins 3 to 8 through links JP_CH4 to JP_CH9; chain pin 9 has nothing.</title><rect x="120" y="40" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="59" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><rect x="724" y="40" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="59" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><path d="M176 53H724" stroke="#ff5d5d" stroke-width="3"/><rect x="120" y="74" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><rect x="724" y="74" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="93" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><path d="M176 87H724" stroke="#ff9f43" stroke-width="3"/><rect x="120" y="108" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="127" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><rect x="724" y="108" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="127" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><path d="M176 121H300" stroke="#5fb3ff" stroke-width="3"/><text x="310" y="126" font-size="14" fill="#5fb3ff">relay command: stops here</text><rect x="120" y="142" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="161" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><rect x="724" y="142" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="161" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><path d="M176 155H420 L520 121H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="572" y="113" width="56" height="16" rx="3" fill="#ffcc33"/><text x="600" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP_CH4</text><rect x="120" y="176" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="195" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><rect x="724" y="176" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="195" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><path d="M176 189H420 L520 155H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="572" y="147" width="56" height="16" rx="3" fill="#ffcc33"/><text x="600" y="159" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP_CH5</text><rect x="120" y="210" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="229" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><rect x="724" y="210" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="229" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><path d="M176 223H420 L520 189H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="572" y="181" width="56" height="16" rx="3" fill="#ffcc33"/><text x="600" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP_CH6</text><rect x="120" y="244" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="263" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><rect x="724" y="244" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="263" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><path d="M176 257H420 L520 223H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="572" y="215" width="56" height="16" rx="3" fill="#ffcc33"/><text x="600" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP_CH7</text><rect x="120" y="278" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="297" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><rect x="724" y="278" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="297" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><path d="M176 291H420 L520 257H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="572" y="249" width="56" height="16" rx="3" fill="#ffcc33"/><text x="600" y="261" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP_CH8</text><rect x="120" y="312" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="331" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><rect x="724" y="312" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="331" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><path d="M176 325H420 L520 291H724" fill="none" stroke="#b3b3b3" stroke-width="3"/><rect x="572" y="283" width="56" height="16" rx="3" fill="#ffcc33"/><text x="600" y="295" text-anchor="middle" font-size="11" font-weight="700" fill="#15171a">JP_CH9</text><rect x="120" y="346" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="365" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><rect x="724" y="346" width="56" height="26" rx="4" fill="#c9a14a"/><text x="752" y="365" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><path d="M176 359H724" stroke="#939393" stroke-width="3"/><text x="810" y="330" font-size="14" fill="#b3b3b3">pin 9: nothing</text><text x="148" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">IN (J_GIN1)</text><text x="752" y="26" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">CHAIN (J_GCH1)</text></svg><!-- /fig:chainmap -->
  </div>
  <figcaption>Which Y IN contact leaves on which CHAIN contact, read from the board's copper. The links JP_CH4 to JP_CH9 are on the back of the board, marked 4 to 9 under "IN 4-9 TO CHAIN 3-8: CUT TO STOP".</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>What</th><th>Arrives on Y IN</th><th>Leaves on CHAIN</th><th>Prime header G_F</th><th>How</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V</td><td>Pin 1</td><td>Pin 1</td><td>pin 1</td><td>Straight through</td></tr>
    <tr><td>5&nbsp;V</td><td>Pin 2</td><td>Pin 2</td><td>pin 2</td><td>Straight through, before this board's 2&nbsp;A fuse</td></tr>
    <tr><td>Relay command</td><td>Pin 3</td><td>—</td><td><code>PB1</code></td><td>Used by this board</td></tr>
    <tr><td>Next board's first signal</td><td>Pin 4</td><td>Pin 3</td><td><code>PJ4</code></td><td>Link 4, closed</td></tr>
    <tr><td>Further signals</td><td>Pins 5 to 9</td><td>Pins 4 to 8</td><td><code>PA4</code>, <code>PG0</code>, <code>PJ3</code>, <code>PG1</code>, <code>PJ2</code></td><td>Links 5 to 9, closed</td></tr>
    <tr><td>Nothing</td><td>—</td><td>Pin 9</td><td>—</td><td>Not connected</td></tr>
    <tr><td>Ground</td><td>Pin 10</td><td>Pin 10</td><td>pin 10</td><td>Straight through</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

**Example: two relays on one header.** Plug a second single-channel relay board into CHAIN with a short ribbon cable. Its relay listens to its own Y IN pin 3, which is this board's Y IN pin 4, `PJ4` on G_F. Give it a second Switch entry:

```ini
[switch]
relay2.enable            = true
relay2.output_pin        = PJ4        # G_F pin 4, arriving on the second board's pin 3
relay2.output_type       = digital
relay2.input_on_command  = M64
relay2.input_off_command = M65
relay2.subcode           = 2          # M64.2 on, M65.2 off
relay2.startup_state     = false
relay2.halt_set_to       = false
```

Up to seven relay boards can follow one another on one G_F header this way, using `PB1`, `PJ4`, `PA4`, `PG0`, `PJ3`, `PG1` and `PJ2`. Every board in the chain takes its 5&nbsp;V from the same header: about 6&nbsp;mA per relay that is on (calculated), plus about 3&nbsp;mA for each board's 5V PWR light. To stop a pin from reaching boards further down, cut its link on the back; bridge it with solder to reconnect it. This board never drives the passed-on pins, so they keep their abilities on the controller.

For several relays on a single board, see the [seven-channel AC mechanical relay](/extensions/seven-channel-ac-mechanical-relay).

{% include _includes/relay-board-comparison.html %}

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>5V PWR light dark</td><td>No 5&nbsp;V from the controller.</td><td>Check the ribbon cable is seated with its red edge on pin 1 at both ends, or check the three wires of the 3-pin header. If the controller is on and the cable is right, the 2&nbsp;A fuse may have opened.</td></tr>
    <tr><td>12V PWR light dark</td><td>The coil has no 12&nbsp;V.</td><td>Check that the 12V IN selector has a jumper on the input you are using: the board is delivered without one. Check that COIL SUPPLY is on 12V IN, and the supply's polarity.</td></tr>
    <tr><td>Both power lights on, no click and no COIL light, but <code>switch</code> reports the relay as on</td><td>The command is not reaching the board.</td><td>Check that the pin in your configuration is the one wired to pin 3 of Y IN (or IN on the 3-pin header): <code>PB1</code> on G_F. On a chained board, the pin is the one listed in the <a href="#chaining">chaining table</a>, and the links before it must be closed.</td></tr>
    <tr><td>The console rejects <code>switch relay1 on</code>, or <code>switch</code> does not list the relay</td><td>The configuration was not loaded.</td><td>Check the lines are under <code>[switch]</code>, that <code>enable</code> is <code>true</code>, and restart the board.</td></tr>
    <tr><td>COIL light on but there is no click</td><td>The coil voltage is too low for the relay to pull in.</td><td>Measure the supply under load: the relay pulls in at about 8.4&nbsp;V at 20&nbsp;°C, and the supply should be 12&nbsp;V.</td></tr>
    <tr><td>Relay clicks and COIL light on, but the device does not start</td><td>The fault is in the load wiring.</td><td>Unplug everything. Check the fuse, that live goes to C and the device to NO, and that the device's neutral is connected. With a contactor, check its coil wiring (A1 to NO, A2 to the supply's −).</td></tr>
    <tr><td>The device runs when the relay is off and stops when it is on</td><td>The device is wired to NC instead of NO.</td><td>Unplug everything and move the wire from NC to NO.</td></tr>
    <tr><td>A device keeps running after its relay is switched off</td><td>The relay contact may have welded, usually after switching a load that was too large.</td><td>Cut the power to the device at its own switch or breaker. Do not rely on that relay again; read the notes on motors under <a href="#loads">Wiring the load</a>.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/). Say how the selectors are set, which lights are on, and what the `switch` command reports.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/single-channel-ac-mechanical-relay/v21/single-channel-ac-mechanical-relay-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/single-channel-ac-mechanical-relay/v21/single-channel-ac-mechanical-relay-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and footprint; manufacturer part numbers where chosen, "procurement pending" where not yet</td></tr>
    <tr><td><a href="/images/extensions/single-channel-ac-mechanical-relay/v21/single-channel-ac-mechanical-relay-gerbers.zip">Gerber and drill files (ZIP)</a></td><td>The files a board maker needs; a candidate, not yet built or tested</td></tr>
    <tr><td><a href="/images/extensions/single-channel-ac-mechanical-relay/v21/single-channel-ac-mechanical-relay-isometric.png">3D view (PNG)</a></td><td>A rendering of the assembled board from the design files</td></tr>
    <tr><td><a href="/images/extensions/single-channel-ac-mechanical-relay/v21/single-channel-ac-mechanical-relay-back.png">Back view (PNG)</a></td><td>The back of the board, with the cut links and their labels</td></tr>
    <tr><td><a href="/images/extensions/single-channel-ac-mechanical-relay/v21/single-channel-ac-mechanical-relay-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page, at full resolution</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: datasheets {#datasheets}

The first page of the datasheet of each important part. Click a page to open the PDF. The datasheet of the isolated converter (EVISUN WRB0512S-3WR2) is not included.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-ac-mechanical-relay/datasheets/rm85.pdf"><img src="/images/extensions/single-channel-ac-mechanical-relay/datasheets/rm85-page1.png" alt="First page of the RM85 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-ac-mechanical-relay/datasheets/rm85.pdf">RM85 miniature relays</a> — Relpol, 12 pages. The relay: contact ratings (AC1, AC15, motor loads), coil data and insulation.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-ac-mechanical-relay/datasheets/ltv-817.pdf"><img src="/images/extensions/single-channel-ac-mechanical-relay/datasheets/ltv-817-page1.png" alt="First page of the LTV-817 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-ac-mechanical-relay/datasheets/ltv-817.pdf">LTV-817/827/847 series photocoupler</a> — Lite-On, 18 pages. The optocoupler.</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/single-channel-ac-mechanical-relay/datasheets/tps25947.pdf"><img src="/images/extensions/single-channel-ac-mechanical-relay/datasheets/tps25947-page1.png" alt="First page of the TPS25947 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/single-channel-ac-mechanical-relay/datasheets/tps25947.pdf">TPS25947xx 2.7 V to 23 V, 5.5 A eFuse</a> — Texas Instruments, 75 pages. The two electronic fuses (TPS259474L): one on the 12&nbsp;V coil supply, one on the controller's 5&nbsp;V feed to the converter.</figcaption>
</figure>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

For drilling a mounting plate or designing an enclosure. Positions are hole centres, in millimetres, measured from the corner marked 0, 0 with the board seen from the component side. The north-west corner holds the mains terminal, so the fourth hole sits at 45, 5 instead of in that corner.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-ac1-mount-t">
  <title id="xb-ac1-mount-t">Mounting drawing of the single-channel AC relay board, component side: outline 70 by 70 millimetres with 4 mounting holes and 4 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="310.0" y="78.0" width="340.0" height="340.0" rx="9.7" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M310.0 56H650.0"/><path d="M310.0 50V62"/><path d="M650.0 50V62"/><path d="M676.0 78.0V418.0"/><path d="M670.0 78.0h12"/><path d="M670.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">70</text>
  <text x="688.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">70</text>
  <circle cx="310.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="298.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M252.0 104.0h30" fill="none"/><path d="M286.0 104.0l-8 -4v8z"/><path d="M252.0 104.0v30" fill="none"/><path d="M252.0 138.0l-4 -8h8z"/></g>
  <text x="290.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="248.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="528.6" cy="102.3" r="7.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M516.8 102.3h23.5M528.6 90.5v23.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="536.3" y="130.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  45.00, 5.00</text>
  <circle cx="625.7" cy="102.3" r="7.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M613.9 102.3h23.5M625.7 90.5v23.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="633.5" y="130.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  65.00, 5.00</text>
  <circle cx="334.3" cy="393.7" r="7.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M322.5 393.7h23.5M334.3 381.9v23.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="326.5" y="375.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 65.00</text>
  <circle cx="625.7" cy="393.7" r="7.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M613.9 393.7h23.5M625.7 381.9v23.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="633.5" y="375.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  65.00, 65.00</text>
  <circle cx="465.4" cy="92.6" r="6.1" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="489.7" cy="92.6" r="6.1" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="601.4" cy="255.8" r="6.1" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="625.7" cy="255.8" r="6.1" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="545.6" y="279.8" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 70 × 70&nbsp;mm, corners rounded to a 2&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>45.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>65.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>65.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>65.00</td><td>65.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>32.00</td><td>3.00</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>37.00</td><td>3.00</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>60.00</td><td>36.60</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>65.00</td><td>36.60</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

The last column gives the source or condition of each figure. A dash means the figure does not apply or is not specified.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Load voltage</td><td>C, NO, NC</td><td>—</td><td>—</td><td>250 V AC</td><td>50/60&nbsp;Hz</td></tr>
    <tr><td>Load current, resistive</td><td>The channel</td><td>—</td><td>—</td><td>12 A</td><td>Board rating, below the relay's 16&nbsp;A AC1 rating; one throw powered</td></tr>
    <tr><td>Motor load</td><td>The channel</td><td>—</td><td>—</td><td>0.5 kW</td><td>Relay datasheet: AC3, 240&nbsp;V single-phase; UL 508 1/2&nbsp;HP, 4.9&nbsp;A full-load at 240&nbsp;V; not tested on this board</td></tr>
    <tr><td>DC load</td><td>C, NO</td><td>—</td><td>—</td><td>16 A at 24 V</td><td>Relay datasheet, DC1 (resistive); for a contactor coil</td></tr>
    <tr><td>Switching rate</td><td>The relay</td><td>—</td><td>—</td><td>600 per hour</td><td>Relay datasheet, at full AC1 load</td></tr>
    <tr><td>Coil supply voltage</td><td>TERM 12V or XT30</td><td>Open</td><td>12 V</td><td>Open</td><td>Regulated external 12&nbsp;V</td></tr>
    <tr><td>Coil current</td><td>Coil supply</td><td>—</td><td>33 mA</td><td>—</td><td>Relay data: 12&nbsp;V coil, 360&nbsp;Ω at 20&nbsp;°C</td></tr>
    <tr><td>Relay pick-up voltage</td><td>Coil</td><td>—</td><td>8.4 V</td><td>—</td><td>Relay data, at 20&nbsp;°C</td></tr>
    <tr><td>Coil input fuse</td><td>TERM 12V and XT30</td><td>—</td><td>500 mA</td><td>—</td><td>From the part number, 0452.500MRL, one per input</td></tr>
    <tr><td>Host-power fuse</td><td>5&nbsp;V from the controller</td><td>—</td><td>2 A</td><td>—</td><td>From the part number, 0452002.MRL</td></tr>
    <tr><td>Control signal, on</td><td>Command pin</td><td>Open</td><td>3.3 V</td><td>Open</td><td>3.3&nbsp;V compatible by design; thresholds not measured</td></tr>
    <tr><td>Current from the command pin, relay on</td><td>Command pin</td><td>—</td><td>≈ 2 mA</td><td>—</td><td>Calculated from the 1.5&nbsp;kΩ input resistor</td></tr>
    <tr><td>Current from the 5 V pin, relay on</td><td>5&nbsp;V pin</td><td>—</td><td>≈ 9 mA</td><td>—</td><td>Calculated: about 6&nbsp;mA through the 620&nbsp;Ω optocoupler resistor and 3&nbsp;mA through the 1&nbsp;kΩ resistor of the 5V PWR light</td></tr>
    <tr><td>Current from the 5 V pin, host-powered mode</td><td>5&nbsp;V pin</td><td>—</td><td>≈ 0.39 A</td><td>—</td><td>Calculated estimate of the converter's input, not measured; the Smoothieboard's 5&nbsp;V regulator gives about 3&nbsp;A in total</td></tr>
    <tr><td>Clearance around mains copper</td><td>Board</td><td>9.8 mm</td><td>—</td><td>—</td><td>Measured in the design files (9.81&nbsp;mm), rule 8.2&nbsp;mm; relay's own coil-to-contact clearance and creepage at least 10&nbsp;mm (datasheet)</td></tr>
    <tr><td>Clearance, controller side to coil side</td><td>Board</td><td>3.48 mm</td><td>—</td><td>—</td><td>Measured in the design files, rule 3.4&nbsp;mm</td></tr>
    <tr><td>Isolation test voltage</td><td>Coil to contacts</td><td>—</td><td>5000 V AC</td><td>—</td><td>Relay datasheet, dielectric strength; the board itself is not tested</td></tr>
    <tr><td>Temperature rise at 12 A</td><td>Board</td><td>Open</td><td>Open</td><td>Open</td><td>Not measured</td></tr>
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
    <tr><td>Relay contacts</td><td>Lamp or power-supply switch-on surge</td><td>Open: the relay's datasheet gives no lamp or capacitive rating</td></tr>
    <tr><td>Coil supply inputs</td><td>Reversed polarity</td><td>Blocked by a diode on each input; not tested</td></tr>
    <tr><td>Control input</td><td>Voltage on the command pin</td><td>Open</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
