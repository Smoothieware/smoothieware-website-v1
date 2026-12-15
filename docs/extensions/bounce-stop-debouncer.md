---
layout: default
title: "Bounce Stop debouncer"
description: "Clean up eight switch inputs for Smoothieboard V2 with a MAX6818 hardware debouncer: switches, buttons and 5 to 24 V sensors on one ribbon cable, with a light per input. Wiring, configuration, pinout and limits."
permalink: /extensions/bounce-stop-debouncer
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Inputs</p>
    <span id="bounce-stop-debouncer"></span>
    <p class="xb-lead">Connect up to eight switches, buttons or sensors to your controller through one ten-way cable, and let a <a href="/images/extensions/bounce-stop-debouncer/datasheets/max6816-max6818.pdf">MAX6818</a> debouncer chip remove contact bounce and short noise pulses before Smoothie sees them. Each input has a three-pin connector and a blue light that is lit while the input is low. The inputs accept up to ±25&nbsp;V, so a 24&nbsp;V machine sensor can be wired straight to them, while the signals to the controller stay at 3.3&nbsp;V.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/bounce-stop-debouncer/v01/bounce-stop-debouncer-diagram.png" alt="Top view of the Bounce Stop debouncer: the Y IN and CHAIN ribbon sockets, a 2.54 mm mirror header and a four-pin header along the top edge, a row of ten lights under them, the debouncer chip in the middle and eight three-pin input connectors along the bottom edge.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>8</b><span>debounced inputs, 7 on the ribbon</span></div>
  <div class="xb-stat"><b>40 ms</b><span>debounce time, 20 to 60&nbsp;ms</span></div>
  <div class="xb-stat"><b>±25 V</b><span>accepted on every input</span></div>
  <div class="xb-stat"><b>8 + 2</b><span>input lights and power lights</span></div>
  <div class="xb-stat"><b>1 cable</b><span>ten ways to the controller</span></div>
  <div class="xb-stat"><b>80 × 50</b><span>millimetres, two layers</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>This board has not been built or tested.</b> Every figure on this page comes from the design files, the <a href="/images/extensions/bounce-stop-debouncer/datasheets/max6816-max6818.pdf">MAX6818</a> datasheet or a simulation; none has been measured. Check each input with <code>M119</code> before you rely on it to stop a machine.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Every input reacts <b>20 to 60&nbsp;ms late</b>, by design. Do not use it for probes, encoders or fast homing, and size the spare travel of limit switches for the delay (see <a href="#config-homing">example 1</a>). An input with a broken wire reads <b>high</b>. The board is not a safety device: wire an emergency stop so that it cuts power by itself.
</sl-alert>

<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  Smoothieware has no module that uses the chip&rsquo;s change flag (CH) as an interrupt, or that drives its enable input (EN) to share controller pins between boards; the board works without both. If you have a use for this board that the firmware does not support, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>: the maintainer will implement it or help implement it when it could serve others too, and possibly even otherwise.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Inputs</td><td>Eight, IN1 to IN8, each with signal (S), ground (G) and 5&nbsp;V (5V) pins</td></tr>
    <tr><td>Meant for</td><td>Mechanical switches and buttons to ground, and sensors with an output that pulls low (NPN or open collector), powered at 5&nbsp;V from the board or at up to 24&nbsp;V from the machine</td></tr>
    <tr><td>Debouncer</td><td><a href="/images/extensions/bounce-stop-debouncer/datasheets/max6816-max6818.pdf">MAX6818</a> powered at 3.3&nbsp;V: an input must stay at its new level for 20 to 60&nbsp;ms (40&nbsp;ms typical) before its output follows</td></tr>
    <tr><td>Input level</td><td>Low below 0.8&nbsp;V, high above 2.4&nbsp;V, 0.3&nbsp;V hysteresis; ±25&nbsp;V allowed; 63&nbsp;k&Omega; pull-up inside the chip, so an open input reads high</td></tr>
    <tr><td>Signals to the controller</td><td>3.3&nbsp;V, driven both ways by the chip. Not inverted: an input closed to G reads 0</td></tr>
    <tr><td>Lights</td><td>One blue light per input, lit while the input is low; green 3.3&nbsp;V and red 5&nbsp;V lights. Each has a cut link on the back</td></tr>
    <tr><td>Controller connectors</td><td>Y IN and CHAIN, side by side on the top edge, 2×5 at 1.27&nbsp;mm (Gadgeteer type Y); a 2×5 2.54&nbsp;mm header MIRROR 2.54 with the same contacts as Y IN</td></tr>
    <tr><td>Extra header</td><td>1×4 2.54&nbsp;mm, printed 8 CH EN G: the eighth output, the change flag, the enable input and ground</td></tr>
    <tr><td>Input connectors</td><td>Eight 3-pin 2.54&nbsp;mm keyed headers along the bottom edge (Molex KK&nbsp;254, 22-23-2031)</td></tr>
    <tr><td>Sensor supply</td><td>5&nbsp;V from the controller on every 5V pin, through one resettable fuse (holds 0.2&nbsp;A at 23&nbsp;&deg;C) and a protection diode</td></tr>
    <tr><td>Protection</td><td>±15&nbsp;kV (human body model) on the inputs, from the <a href="/images/extensions/bounce-stop-debouncer/datasheets/max6816-max6818.pdf">MAX6818</a> datasheet. Not tested on this board</td></tr>
    <tr><td>Solder links (back)</td><td>JP3 to JP9 chain lanes, JP13 to JP19 outputs to the controller, JP20 to JP22 options, JP31 to JP40 lights</td></tr>
    <tr><td>Test points</td><td>Pads on the back for 3.3&nbsp;V, ground, the fused 5&nbsp;V and CH</td></tr>
    <tr><td>Isolation</td><td>None. Controller ground, sensor ground and G are the same</td></tr>
    <tr><td>Size</td><td>80 × 50&nbsp;mm, two copper layers, four M3 holes on 70 × 40&nbsp;mm</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> and Smoothieware V2, through the <a href="/endstops">endstops</a>, <a href="/button-box">button box</a>, <a href="/switch">switch</a> and <a href="/killbutton">kill button</a> modules</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

This board succeeds the [original BounceStop](/extensions/historical-bounce-stop) by Chris Cecil. It keeps the original&rsquo;s debouncer chip with a corrected socket pinout, eight lights, a chain socket and protected sensor power, so cables and settings made for the original do not carry over. Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the controller sockets at the top and the input connectors at the bottom. The solder links and test pads are on the back; they are described under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/bounce-stop-debouncer/v01/bounce-stop-debouncer-diagram.png" alt="Top view of the Bounce Stop debouncer with thirteen numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:39.0%;top:8.1%">1<span class="xb-pop"><b>Controller socket (Y IN)</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. <i>Pin 1 is the bottom-left contact, on the row away from the board edge.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:58.5%;top:8.1%">2<span class="xb-pop"><b>Chain socket (CHAIN)</b> — the same socket type for a second board. Power and ground pass straight through; each signal pin passes only once its chain link on the back is bridged.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-3" style="left:20.2%;top:8.2%">3<span class="xb-pop"><b>Mirror header (MIRROR 2.54)</b> — a 2×5 2.54 mm header with the same ten contacts as Y IN, for a 2.54 mm cable or for test leads. <i>Pin 1 is the bottom-left pin.</i></span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-4" style="left:77.1%;top:5.8%">4<span class="xb-pop"><b>Extra header (8 CH EN G)</b> — four 2.54 mm pins, left to right: the eighth output OUT8, the change flag CH, the enable input EN and ground.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-5" style="left:20.7%;top:34.6%">5<span class="xb-pop"><b>Power lights 3V3 and 5V</b> — green for the 3.3 V supply and red for the 5 V supply, both from the controller.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:53.7%;top:34.6%">6<span class="xb-pop"><b>Input lights IN1 to IN8</b> — one blue light per input, lit while that input is low, after the debounce delay. The board reads BLUE LIT = INPUT LOW.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:50.0%;top:59.6%">7<span class="xb-pop"><b>Debouncer chip</b> — the MAX6818, eight debounced channels with input protection, powered at 3.3 V so that its outputs never exceed what the controller pins accept.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:43.2%;top:66.2%">8<span class="xb-pop"><b>Enable pull-down and supply capacitor</b> — R1 (10 kΩ) holds EN low so the outputs are always on; C1 (100 nF) decouples the chip.</span></a>
      <a class="xb-mk" href="#tour-9" style="left:70.7%;top:66.3%">9<span class="xb-pop"><b>Resettable fuse</b> — between the controller&rsquo;s 5 V and the 5V pins of the inputs. It goes high-resistance on a lasting overload, so a shorted sensor cable does not pull the controller&rsquo;s 5 V down, and recovers once the fault is removed and it cools.</span></a>
      <a class="xb-mk xb-pr" href="#tour-10" style="left:77.4%;top:66.3%">10<span class="xb-pop"><b>Protection diode</b> — clamps static discharge on the sensor 5 V.</span></a>
      <a class="xb-mk" href="#tour-11" style="left:26.8%;top:89.4%">11<span class="xb-pop"><b>Input connectors IN1 to IN8</b> — eight 3-pin 2.54 mm keyed headers, all turned the same way. <i>From top to bottom: S, G, 5V.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-12" style="left:17.5%;top:84.6%">12<span class="xb-pop"><b>Signal pin S</b> — the top pin of every input connector, nearest the lights, marked with a small triangle on the drawing. The 5V pin is the one at the board edge. <i>The board itself only prints INPUT PINS: S G 5V.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-13" style="left:7.3%;top:11.5%">13<span class="xb-pop"><b>Mounting holes</b> — four 3.2 mm holes for M3 screws on a 70 × 40 mm rectangle, not connected to anything.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller socket (Y IN)</b> — a 2×5, 1.27 mm Gadgeteer Y socket for the ribbon cable from the controller. <small>Pin 1 is the bottom-left contact, on the row away from the board edge.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket (CHAIN)</b> — the same socket type for a second board. Power and ground pass straight through; each signal pin passes only once its chain link on the back is bridged.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Mirror header (MIRROR 2.54)</b> — a 2×5 2.54 mm header with the same ten contacts as Y IN, for a 2.54 mm cable or for test leads. <small>Pin 1 is the bottom-left pin.</small></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Extra header (8 CH EN G)</b> — four 2.54 mm pins, left to right: the eighth output OUT8, the change flag CH, the enable input EN and ground.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Power lights 3V3 and 5V</b> — green for the 3.3 V supply and red for the 5 V supply, both from the controller.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Input lights IN1 to IN8</b> — one blue light per input, lit while that input is low, after the debounce delay. The board reads BLUE LIT = INPUT LOW.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Debouncer chip</b> — the <a href="/images/extensions/bounce-stop-debouncer/datasheets/max6816-max6818.pdf">MAX6818</a>, eight debounced channels with input protection, powered at 3.3 V so that its outputs never exceed what the controller pins accept.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Enable pull-down and supply capacitor</b> — R1 (10 kΩ) holds EN low so the outputs are always on; C1 (100 nF) decouples the chip.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Resettable fuse</b> — between the controller&rsquo;s 5 V and the 5V pins of the inputs. It goes high-resistance on a lasting overload, so a shorted sensor cable does not pull the controller&rsquo;s 5 V down, and recovers once the fault is removed and it cools.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Protection diode</b> — clamps static discharge on the sensor 5 V.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Input connectors IN1 to IN8</b> — eight 3-pin 2.54 mm keyed headers, all turned the same way. <small>From top to bottom: S, G, 5V.</small></div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Signal pin S</b> — the top pin of every input connector, nearest the lights, marked with a small triangle on the drawing. The 5V pin is the one at the board edge. <small>The board itself only prints INPUT PINS: S G 5V.</small></div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Mounting holes</b> — four 3.2 mm holes for M3 screws on a 70 × 40 mm rectangle, not connected to anything.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. Repeated parts have one marker. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### Y IN: controller socket

Connect Y IN to the header labelled **G_F** on the Smoothieboard V2 Prime with a straight ten-way cable. The last column is the name you use in the configuration file.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>What it does</th><th>Prime pin (header G_F)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Powers the debouncer chip and the green light</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Feeds the 5V pins of the inputs through the fuse, the red and the blue lights. A supply, not a signal</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">OUT1</span></td><td>State of IN1: 1 when open or high, 0 when closed or low</td><td><code>PB1</code></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">OUT2</span></td><td>State of IN2</td><td><code>PJ4</code></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">OUT3</span></td><td>State of IN3</td><td><code>PA4</code></td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">OUT4</span></td><td>State of IN4</td><td><code>PG0</code></td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">OUT5</span></td><td>State of IN5</td><td><code>PJ3</code></td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">OUT6</span></td><td>State of IN6</td><td><code>PG1</code></td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">OUT7</span></td><td>State of IN7 (or IN8, or CH, with links on the back)</td><td><code>PJ2</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td><td>GND</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Y IN pin positions">
  <svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-bs-yin"><title id="xb-bs-yin">Y IN seen from above, board edge at the top: even pins 2 to 10 in the top row from left to right, odd pins 1 to 9 in the bottom row; pin 1 at the bottom left.</title><path d="M240 30H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="22" text-anchor="middle" font-size="14" fill="#ffcc33">board edge</text><rect x="280" y="96" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="320" y="176" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340.0" y="202.0" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><path d="M340 216V250" stroke="#606060" stroke-width="1.5"/><text x="340" y="268" text-anchor="middle" font-size="16" fill="#ff5d5d">3.3 V</text><rect x="320" y="112" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340.0" y="138.0" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><path d="M340 112V84" stroke="#606060" stroke-width="1.5"/><text x="340" y="76" text-anchor="middle" font-size="16" fill="#ff9f43">5 V</text><rect x="400" y="176" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420.0" y="202.0" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><path d="M420 216V250" stroke="#606060" stroke-width="1.5"/><text x="420" y="268" text-anchor="middle" font-size="16" fill="#5fb3ff">OUT1</text><text x="420" y="288" text-anchor="middle" font-size="14" fill="#d0d0d0">PB1</text><rect x="400" y="112" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420.0" y="138.0" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><path d="M420 112V84" stroke="#606060" stroke-width="1.5"/><text x="420" y="60" text-anchor="middle" font-size="16" fill="#5fb3ff">OUT2</text><text x="420" y="78" text-anchor="middle" font-size="14" fill="#d0d0d0">PJ4</text><rect x="480" y="176" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500.0" y="202.0" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><path d="M500 216V250" stroke="#606060" stroke-width="1.5"/><text x="500" y="268" text-anchor="middle" font-size="16" fill="#5fb3ff">OUT3</text><text x="500" y="288" text-anchor="middle" font-size="14" fill="#d0d0d0">PA4</text><rect x="480" y="112" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500.0" y="138.0" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><path d="M500 112V84" stroke="#606060" stroke-width="1.5"/><text x="500" y="60" text-anchor="middle" font-size="16" fill="#5fb3ff">OUT4</text><text x="500" y="78" text-anchor="middle" font-size="14" fill="#d0d0d0">PG0</text><rect x="560" y="176" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580.0" y="202.0" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><path d="M580 216V250" stroke="#606060" stroke-width="1.5"/><text x="580" y="268" text-anchor="middle" font-size="16" fill="#5fb3ff">OUT5</text><text x="580" y="288" text-anchor="middle" font-size="14" fill="#d0d0d0">PJ3</text><rect x="560" y="112" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580.0" y="138.0" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><path d="M580 112V84" stroke="#606060" stroke-width="1.5"/><text x="580" y="60" text-anchor="middle" font-size="16" fill="#5fb3ff">OUT6</text><text x="580" y="78" text-anchor="middle" font-size="14" fill="#d0d0d0">PG1</text><rect x="640" y="176" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660.0" y="202.0" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><path d="M660 216V250" stroke="#606060" stroke-width="1.5"/><text x="660" y="268" text-anchor="middle" font-size="16" fill="#5fb3ff">OUT7</text><text x="660" y="288" text-anchor="middle" font-size="14" fill="#d0d0d0">PJ2</text><rect x="640" y="112" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660.0" y="138.0" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><path d="M660 112V84" stroke="#606060" stroke-width="1.5"/><text x="660" y="76" text-anchor="middle" font-size="16" fill="#b3b3b3">GND</text><path d="M300 236 l14 -14 v14z" fill="#ffcc33"/></svg>
  </div>
  <figcaption>Y IN seen from above, in the same orientation as the board tour, with the board edge at the top. CHAIN and the ribbon connector at the Prime have the same numbering. The yellow corner marks pin 1. The drawing is enlarged; the real pins are 1.27&nbsp;mm apart.</figcaption>
</figure>
{:/nomarkdown}

IN8 has no pin of its own on the cable: its output OUT8 is on the extra header, and can replace OUT7 on pin 9 with links JP19 and JP20 (see [options](#options)). The signal pins never carry more than 3.3&nbsp;V, whatever the inputs see. Treat these controller pins as 3.3&nbsp;V only: a board plugged into CHAIN must never put more than 3.3&nbsp;V on them either.

### Input connectors IN1 to IN8

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Position</th><th>Printed</th><th>Function</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Top, nearest the lights</td><td>S</td><td><span class="xb-pill xb-p-sig">Signal</span> up to ±25&nbsp;V; reads low below 0.8&nbsp;V</td></tr>
    <tr><td>2</td><td>Middle</td><td>G</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>3</td><td>Bottom, at the board edge</td><td>5V</td><td><span class="xb-pill xb-p-5v">5 V supply output</span> for a sensor, fused, shared by all eight inputs</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Input connector pin positions">
  <svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-bs-kk"><title id="xb-bs-kk">The eight input connectors IN1 to IN8 in a row, seen from above: in each one S is the top pin, nearest the lights, marked with a triangle, G the middle pin and 5V the bottom pin at the board edge.</title><text x="540" y="20" text-anchor="middle" font-size="15" fill="#d0d0d0">toward the lights and the chip</text><path d="M540 34V66" stroke="#d0d0d0" stroke-width="1.5"/><path d="M534 42l6 -10 6 10z" fill="#d0d0d0"/><path d="M120 300H960" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="540" y="322" text-anchor="middle" font-size="14" fill="#ffcc33">board edge</text><text x="100" y="122" text-anchor="end" font-size="18" font-weight="700" fill="#5fb3ff">S</text><text x="100" y="140" text-anchor="end" font-size="12" fill="#b3b3b3">pin 1</text><text x="100" y="192" text-anchor="end" font-size="18" font-weight="700" fill="#b3b3b3">G</text><text x="100" y="210" text-anchor="end" font-size="12" fill="#b3b3b3">pin 2</text><text x="100" y="262" text-anchor="end" font-size="18" font-weight="700" fill="#ff9f43">5V</text><text x="100" y="280" text-anchor="end" font-size="12" fill="#b3b3b3">pin 3</text><rect x="130" y="70" width="84" height="220" rx="8" fill="#e9e6dc" stroke="#8a8779" stroke-width="2"/><path d="M160 70l12 12 12 -12z" fill="#8a7a55"/><text x="172" y="62" text-anchor="middle" font-size="16" fill="#ffffff">IN1</text><rect x="154" y="96" width="36" height="36" rx="4" fill="#c9a14a" stroke="#5fb3ff" stroke-width="3"/><text x="172" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">S</text><rect x="154" y="166" width="36" height="36" rx="4" fill="#c9a14a" stroke="#b3b3b3" stroke-width="3"/><text x="172" y="190" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">G</text><rect x="154" y="236" width="36" height="36" rx="4" fill="#c9a14a" stroke="#ff9f43" stroke-width="3"/><text x="172" y="260" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">5V</text><rect x="235" y="70" width="84" height="220" rx="8" fill="#e9e6dc" stroke="#8a8779" stroke-width="2"/><path d="M265 70l12 12 12 -12z" fill="#8a7a55"/><text x="277" y="62" text-anchor="middle" font-size="16" fill="#ffffff">IN2</text><rect x="259" y="96" width="36" height="36" rx="4" fill="#c9a14a" stroke="#5fb3ff" stroke-width="3"/><text x="277" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">S</text><rect x="259" y="166" width="36" height="36" rx="4" fill="#c9a14a" stroke="#b3b3b3" stroke-width="3"/><text x="277" y="190" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">G</text><rect x="259" y="236" width="36" height="36" rx="4" fill="#c9a14a" stroke="#ff9f43" stroke-width="3"/><text x="277" y="260" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">5V</text><rect x="340" y="70" width="84" height="220" rx="8" fill="#e9e6dc" stroke="#8a8779" stroke-width="2"/><path d="M370 70l12 12 12 -12z" fill="#8a7a55"/><text x="382" y="62" text-anchor="middle" font-size="16" fill="#ffffff">IN3</text><rect x="364" y="96" width="36" height="36" rx="4" fill="#c9a14a" stroke="#5fb3ff" stroke-width="3"/><text x="382" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">S</text><rect x="364" y="166" width="36" height="36" rx="4" fill="#c9a14a" stroke="#b3b3b3" stroke-width="3"/><text x="382" y="190" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">G</text><rect x="364" y="236" width="36" height="36" rx="4" fill="#c9a14a" stroke="#ff9f43" stroke-width="3"/><text x="382" y="260" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">5V</text><rect x="445" y="70" width="84" height="220" rx="8" fill="#e9e6dc" stroke="#8a8779" stroke-width="2"/><path d="M475 70l12 12 12 -12z" fill="#8a7a55"/><text x="487" y="62" text-anchor="middle" font-size="16" fill="#ffffff">IN4</text><rect x="469" y="96" width="36" height="36" rx="4" fill="#c9a14a" stroke="#5fb3ff" stroke-width="3"/><text x="487" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">S</text><rect x="469" y="166" width="36" height="36" rx="4" fill="#c9a14a" stroke="#b3b3b3" stroke-width="3"/><text x="487" y="190" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">G</text><rect x="469" y="236" width="36" height="36" rx="4" fill="#c9a14a" stroke="#ff9f43" stroke-width="3"/><text x="487" y="260" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">5V</text><rect x="550" y="70" width="84" height="220" rx="8" fill="#e9e6dc" stroke="#8a8779" stroke-width="2"/><path d="M580 70l12 12 12 -12z" fill="#8a7a55"/><text x="592" y="62" text-anchor="middle" font-size="16" fill="#ffffff">IN5</text><rect x="574" y="96" width="36" height="36" rx="4" fill="#c9a14a" stroke="#5fb3ff" stroke-width="3"/><text x="592" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">S</text><rect x="574" y="166" width="36" height="36" rx="4" fill="#c9a14a" stroke="#b3b3b3" stroke-width="3"/><text x="592" y="190" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">G</text><rect x="574" y="236" width="36" height="36" rx="4" fill="#c9a14a" stroke="#ff9f43" stroke-width="3"/><text x="592" y="260" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">5V</text><rect x="655" y="70" width="84" height="220" rx="8" fill="#e9e6dc" stroke="#8a8779" stroke-width="2"/><path d="M685 70l12 12 12 -12z" fill="#8a7a55"/><text x="697" y="62" text-anchor="middle" font-size="16" fill="#ffffff">IN6</text><rect x="679" y="96" width="36" height="36" rx="4" fill="#c9a14a" stroke="#5fb3ff" stroke-width="3"/><text x="697" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">S</text><rect x="679" y="166" width="36" height="36" rx="4" fill="#c9a14a" stroke="#b3b3b3" stroke-width="3"/><text x="697" y="190" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">G</text><rect x="679" y="236" width="36" height="36" rx="4" fill="#c9a14a" stroke="#ff9f43" stroke-width="3"/><text x="697" y="260" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">5V</text><rect x="760" y="70" width="84" height="220" rx="8" fill="#e9e6dc" stroke="#8a8779" stroke-width="2"/><path d="M790 70l12 12 12 -12z" fill="#8a7a55"/><text x="802" y="62" text-anchor="middle" font-size="16" fill="#ffffff">IN7</text><rect x="784" y="96" width="36" height="36" rx="4" fill="#c9a14a" stroke="#5fb3ff" stroke-width="3"/><text x="802" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">S</text><rect x="784" y="166" width="36" height="36" rx="4" fill="#c9a14a" stroke="#b3b3b3" stroke-width="3"/><text x="802" y="190" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">G</text><rect x="784" y="236" width="36" height="36" rx="4" fill="#c9a14a" stroke="#ff9f43" stroke-width="3"/><text x="802" y="260" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">5V</text><rect x="865" y="70" width="84" height="220" rx="8" fill="#e9e6dc" stroke="#8a8779" stroke-width="2"/><path d="M895 70l12 12 12 -12z" fill="#8a7a55"/><text x="907" y="62" text-anchor="middle" font-size="16" fill="#ffffff">IN8</text><rect x="889" y="96" width="36" height="36" rx="4" fill="#c9a14a" stroke="#5fb3ff" stroke-width="3"/><text x="907" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">S</text><rect x="889" y="166" width="36" height="36" rx="4" fill="#c9a14a" stroke="#b3b3b3" stroke-width="3"/><text x="907" y="190" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">G</text><rect x="889" y="236" width="36" height="36" rx="4" fill="#c9a14a" stroke="#ff9f43" stroke-width="3"/><text x="907" y="260" text-anchor="middle" font-size="14" font-weight="700" fill="#15171a">5V</text></svg>
  </div>
  <figcaption>The eight input connectors seen from above, as on the board: S at the top under the small triangle, nearest the lights; G in the middle; 5V at the board edge. The board prints the order only once, as INPUT PINS: S G 5V.</figcaption>
</figure>
{:/nomarkdown}

The board prints the order **S G 5V** once, in the middle, but does not mark the S end at the connectors: S is always the pin nearest the lights. Check any ready-made switch or sensor cable against this before plugging it in; a reversed cable puts 5&nbsp;V on G and shorts the supply through the fuse. The 5V pin is a supply output only: never connect a sensor&rsquo;s 12 or 24&nbsp;V supply to it.

### CHAIN, MIRROR 2.54 and the extra header

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>CHAIN</th><th>MIRROR 2.54</th><th>Extra header 8 CH EN G</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>3.3&nbsp;V, straight through</td><td>Same as Y IN pin 1</td><td><span class="xb-pill xb-p-sig">OUT8</span> output of IN8</td></tr>
    <tr><td>2</td><td>5&nbsp;V, straight through, not fused</td><td>Same as Y IN pin 2</td><td><span class="xb-pill xb-p-stat">CH</span> change flag, goes low when any output changes</td></tr>
    <tr><td>3 to 9</td><td>Controller pins 3 to 9, each only after its chain link JP3 to JP9 is bridged (all open as delivered)</td><td>Same as Y IN pins 3 to 9</td><td>Pin 3: <span class="xb-pill xb-p-stat">EN</span> enable, active low, held low by R1. Pin 4: <span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>10</td><td>Ground, straight through</td><td>Same as Y IN pin 10</td><td>—</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

MIRROR 2.54 is wired contact for contact to Y IN: use one or the other for the controller, never both. Its pin 1 is the bottom-left pin, pin 2 above it, pin 3 to the right of pin 1. The extra header reads 8, CH, EN, G from left to right.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime running Smoothieware V2, with its G_F header free.</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>1.27&nbsp;mm pitch, 2×5 cable connectors at both ends, wired pin 1 to pin 1.</span></div><div class="xb-card"><b>Switches, buttons or sensors</b><span>Up to seven on the cable: microswitches (normally closed contacts for limits), panel buttons, door switches, or NPN sensors from 5 to 24&nbsp;V.</span></div><div class="xb-card"><b>Input cables</b><span>With a 3-way 2.54&nbsp;mm housing that mates with the Molex KK&nbsp;254 header and its crimp contacts.</span></div><div class="xb-card"><b>Soldering iron</b><span>Only to change a link on the back: chaining, IN8 on the cable, or turning a light off.</span></div><div class="xb-card"><b>Mounting</b><span>Four M3 screws and spacers, so the underside touches no metal.</span></div></div>
{:/nomarkdown}

## Get started {#get-started}

Start with one lever microswitch on IN1, wired through its normally closed contact. Check that Smoothie sees it change before you try to home an axis.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1200 790" role="img" aria-labelledby="xb-bs-start-t"><title id="xb-bs-start-t">Get started: a ribbon cable joins Prime header G_F to the board socket Y IN; a lever microswitch on IN1 has its C tab wired to the G pin and its NC tab to the S pin, the top pin of the input header; NO and the 5V pin stay unconnected.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="90.0" width="400.0" height="400.0"/><image href="/images/extensions/bounce-stop-debouncer/v01/bounce-stop-debouncer-diagram.png" x="620.0" y="90.0" width="560.0" height="355.1"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/lever-microswitch-generic.png" x="470.0" y="570.0" width="168.0" height="162.0"/><path d="M201.1 308.4 L560.0 308.4 L560.0 44.0 L838.2 44.0 L838.2 118.3" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 308.4 L560.0 308.4 L560.0 44.0 L838.2 44.0 L838.2 118.3" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M506.0 711.6 L506.0 760.0 L732.5 760.0 L732.5 407.5 L717.5 407.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M506.0 711.6 L506.0 760.0 L732.5 760.0 L732.5 407.5 L717.5 407.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M602.0 711.6 L602.0 738.0 L702.5 738.0 L702.5 390.1 L717.5 390.1" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M602.0 711.6 L602.0 738.0 L702.5 738.0 L702.5 390.1 L717.5 390.1" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="506.0" cy="711.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="717.5" cy="407.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="602.0" cy="711.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="717.5" cy="390.1" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="516" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="552" y="30" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="554" y="528" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">IN1: X minimum switch</text><text x="554" y="552" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">C to G, NC to S, NO not used</text><text x="692" y="396" font-size="18" text-anchor="end" fill="#5fb3ff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">S</text></svg>
  </div>
  <figcaption>Minimal wiring: the ribbon cable from header G_F to Y IN, and one microswitch with its C tab on G and its NC tab on S of IN1. S is the top pin of each input header, nearest the lights; 5V is the pin at the board edge.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Connect the controller</h3>
    <p>With all power off, plug the ribbon cable into the header labelled <b>G_F</b> and into <b>Y IN</b>, pin 1 to pin 1.</p>
  </li>
  <li class="xb-step">
    <h3>Connect one switch</h3>
    <p>Wire the switch&rsquo;s common tab <b>C</b> to <b>G</b> and its normally closed tab <b>NC</b> to <b>S</b> of <b>IN1</b>. S is the top pin, nearest the lights.</p>
  </li>
  <li class="xb-step">
    <h3>Power the controller</h3>
    <p>No machine motion is needed for this test.</p>
    <p class="xb-expect">The green and red lights are on. The blue light IN1 is lit, because the closed contact holds IN1 low. It goes out a moment after you press the switch lever, and comes back a moment after you release it.</p>
  </li>
  <li class="xb-step">
    <h3>Configure and check</h3>
    <p>Add the X entry of <a href="#config-homing">example 1</a>, restart, and send <code>M119</code> with the switch released and then pressed.</p>
    <p class="xb-expect">The reply shows <code>X_min:0</code> when released and <code>X_min:1</code> when pressed.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Set each pin in the firmware module that should read it. The settings below were checked against the Smoothieware V2 source code; the five examples together use IN1 to IN7, one controller pin each, so they can all be in one configuration file.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Find the zero position of each axis with microswitches on long or noisy cables</td><td><a href="/endstops">Endstops</a>, homing</td><td><a href="#config-homing">1. Homing switches</a></td></tr>
    <tr><td>Stop the machine at the end of an axis with a 24&nbsp;V sensor</td><td><a href="/endstops">Endstops</a>, limit only</td><td><a href="#config-limit">2. Inductive limit sensor</a></td></tr>
    <tr><td>Pause and resume the job from a panel button</td><td><a href="/button-box">Button box</a></td><td><a href="#config-button">3. Pause button</a></td></tr>
    <tr><td>Pause the job when a door opens</td><td><a href="/switch">Switch</a>, with an input pin</td><td><a href="#config-door">4. Door switch</a></td></tr>
    <tr><td>Halt with a button</td><td><a href="/killbutton">Kill button</a></td><td><a href="#config-kill">5. Kill button</a></td></tr>
    <tr><td>Add a fast probe without the debounce delay</td><td><a href="/zprobe">Probe</a>, on a chained board</td><td><a href="#chaining">Chaining</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

What the controller reads:

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>At the input</th><th>Blue light</th><th>Controller pin, without <code>!</code></th></tr></thead>
  <tbody>
    <tr><td>Closed to G, or pulled below 0.8&nbsp;V</td><td>Lit</td><td>0</td></tr>
    <tr><td>Open, broken wire, or driven above 2.4&nbsp;V</td><td>Dark</td><td>1</td></tr>
    <tr><td>Ribbon cable unplugged</td><td>—</td><td>1 with <code>^</code></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

How the pin name ends decides how Smoothie reads it:

- **`^`** turns the controller&rsquo;s pull-up on. The chip drives its outputs both ways, so no pull resistor is needed, but `^` makes an unplugged ribbon cable read 1, which is the safe reading for normally closed switches. The pull-up adds about 0.1&nbsp;mA to the 1.4&nbsp;mA of the blue light, still within the 1.6&nbsp;mA at which the chip guarantees a low level of at most 0.4&nbsp;V. Inputs get the pull-up even without `^`, unless the name ends in `v` or `-`. All examples use `^`.
- **`!`** inverts the reading. Use it when the closed or low state is the one that should count as pressed or triggered.

Each controller pin can be claimed by one entry only. Merge the lines into your configuration file, adding to a section that already exists.

### 1. Homing switches (Endstops module) {#config-homing}

Three lever microswitches, wired C to G and NC to S: X and Y at the low end of their travel on IN1 and IN2, Z at the top on IN3. `G28` homes them. This is the board&rsquo;s main use: switch cables that run along motor cables pick up spikes that a plain input can read as a press, and the debouncer ignores anything shorter than 20&nbsp;ms.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Homing switch wiring">
  <svg viewBox="0 0 1200 870" role="img" aria-labelledby="xb-bs-home-t"><title id="xb-bs-home-t">Homing switches: three lever microswitches on IN3, IN2 and IN1, from left to right, each with C to G and NC to S; the ribbon joins G_F to Y IN.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="90.0" width="400.0" height="400.0"/><image href="/images/extensions/bounce-stop-debouncer/v01/bounce-stop-debouncer-diagram.png" x="620.0" y="90.0" width="560.0" height="355.1"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/lever-microswitch-generic.png" x="30.0" y="600.0" width="168.0" height="162.0"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/lever-microswitch-generic.png" x="230.0" y="600.0" width="168.0" height="162.0"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/lever-microswitch-generic.png" x="430.0" y="600.0" width="168.0" height="162.0"/><path d="M201.1 308.4 L560.0 308.4 L560.0 44.0 L838.2 44.0 L838.2 118.3" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 308.4 L560.0 308.4 L560.0 44.0 L838.2 44.0 L838.2 118.3" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M66.0 741.6 L66.0 846.0 L836.6 846.0 L836.6 407.5 L821.6 407.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M66.0 741.6 L66.0 846.0 L836.6 846.0 L836.6 407.5 L821.6 407.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M162.0 741.6 L162.0 829.0 L806.6 829.0 L806.6 390.1 L821.6 390.1" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M162.0 741.6 L162.0 829.0 L806.6 829.0 L806.6 390.1 L821.6 390.1" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M266.0 741.6 L266.0 810.0 L784.6 810.0 L784.6 407.5 L769.6 407.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M266.0 741.6 L266.0 810.0 L784.6 810.0 L784.6 407.5 L769.6 407.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M362.0 741.6 L362.0 793.0 L754.6 793.0 L754.6 390.1 L769.6 390.1" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M362.0 741.6 L362.0 793.0 L754.6 793.0 L754.6 390.1 L769.6 390.1" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M466.0 741.6 L466.0 774.0 L732.5 774.0 L732.5 407.5 L717.5 407.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M466.0 741.6 L466.0 774.0 L732.5 774.0 L732.5 407.5 L717.5 407.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M562.0 741.6 L562.0 757.0 L702.5 757.0 L702.5 390.1 L717.5 390.1" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M562.0 741.6 L562.0 757.0 L702.5 757.0 L702.5 390.1 L717.5 390.1" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="66.0" cy="741.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="821.6" cy="407.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="162.0" cy="741.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="821.6" cy="390.1" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="266.0" cy="741.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="769.6" cy="407.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="362.0" cy="741.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="769.6" cy="390.1" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="466.0" cy="741.6" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="717.5" cy="407.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="562.0" cy="741.6" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="717.5" cy="390.1" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="516" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="552" y="30" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="114" y="560" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">IN3: Z max</text><text x="114" y="584" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">C to G, NC to S</text><text x="314" y="560" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">IN2: Y min</text><text x="314" y="584" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">C to G, NC to S</text><text x="514" y="560" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">IN1: X min</text><text x="514" y="584" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">C to G, NC to S</text></svg>
  </div>
  <figcaption>Three microswitches on IN1 to IN3, each through its normally closed contact. A broken switch wire then reads as a pressed switch, which stops homing instead of driving the axis into its end.</figcaption>
</figure>
{:/nomarkdown}

```ini
[endstops]
minx.enable           = true
minx.pin              = PB1^         # IN1  (G_F pin 3)
minx.axis             = X
minx.homing_direction = home_to_min
minx.homing_position  = 0
minx.max_travel       = 300          # a little more than the axis length, mm
minx.fast_rate        = 20           # mm/s for the first approach
minx.slow_rate        = 2            # mm/s for the accurate approach
minx.retract          = 5            # mm to back off between the two
minx.limit_enable     = false

miny.enable           = true
miny.pin              = PJ4^         # IN2  (G_F pin 4)
miny.axis             = Y
miny.homing_direction = home_to_min
miny.homing_position  = 0
miny.max_travel       = 300
miny.fast_rate        = 20
miny.slow_rate        = 2
miny.retract          = 5
miny.limit_enable     = false

maxz.enable           = true
maxz.pin              = PA4^         # IN3  (G_F pin 5)
maxz.axis             = Z
maxz.homing_direction = home_to_max
maxz.homing_position  = 120          # Z position at the switch, mm
maxz.max_travel       = 150
maxz.fast_rate        = 10
maxz.slow_rate        = 2
maxz.retract          = 3
maxz.limit_enable     = false
```

With normally closed switches there is no `!`: the closed switch reads 0, and an open switch or a broken wire reads 1, which the module treats as triggered.

**Allow for the delay.** The axis keeps moving for up to 60&nbsp;ms (worst case) after the switch opens, before Smoothie even sees it, and then needs its own stopping distance:

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Speed toward the switch</th><th>Extra travel at 40&nbsp;ms (typical)</th><th>Extra travel at 60&nbsp;ms (worst case)</th></tr></thead>
  <tbody>
    <tr><td>2&nbsp;mm/s (<code>slow_rate</code> above)</td><td>0.08&nbsp;mm</td><td>0.12&nbsp;mm</td></tr>
    <tr><td>20&nbsp;mm/s (<code>fast_rate</code> above)</td><td>0.8&nbsp;mm</td><td>1.2&nbsp;mm</td></tr>
    <tr><td>100&nbsp;mm/s (a limit hit during a rapid move)</td><td>4&nbsp;mm</td><td>6&nbsp;mm</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Choose a `fast_rate` at which the switch&rsquo;s spare travel (overtravel) covers the worst-case figure plus the stopping distance, and keep `slow_rate` low: the position where the axis stops then shifts by at most slow rate × 60&nbsp;ms. Set `limit_enable = true` on an entry to also halt the machine when the switch is hit outside homing, and check from the table that the axis can overrun that far without damage.

### 2. Inductive limit sensor, 24 V (Endstops module) {#config-limit}

A three-wire NPN inductive sensor made for 10 to 30&nbsp;V, powered from the machine&rsquo;s 24&nbsp;V supply, as a limit at the far end of X on IN4. Its output wire goes straight to S: the input accepts up to 25&nbsp;V and the board passes on a clean 3.3&nbsp;V signal. The sensor&rsquo;s negative lead must also go to G, so the sensor and the board share a ground.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Inductive sensor wiring">
  <svg viewBox="0 0 1200 900" role="img" aria-labelledby="xb-bs-ind-t"><title id="xb-bs-ind-t">A 24 volt NPN inductive sensor on IN4: black lead to S, blue lead to G of IN4 and to minus V of the 24 volt supply, brown lead to plus V of the supply. The 5V pin of IN4 stays unconnected.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="90.0" width="400.0" height="400.0"/><image href="/images/extensions/bounce-stop-debouncer/v01/bounce-stop-debouncer-diagram.png" x="620.0" y="90.0" width="560.0" height="355.1"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/inductive-proximity-sensor-generic.png" x="830.0" y="560.0" width="91.0" height="280.0"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="60.0" y="600.0" width="402.5" height="217.0"/><path d="M201.1 308.4 L560.0 308.4 L560.0 44.0 L838.2 44.0 L838.2 118.3" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 308.4 L560.0 308.4 L560.0 44.0 L838.2 44.0 L838.2 118.3" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M851.0 567.0 L851.0 500.0 L858.6 500.0 L858.6 390.1 L873.6 390.1" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M851.0 567.0 L851.0 500.0 L858.6 500.0 L858.6 390.1 L873.6 390.1" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M875.5 567.0 L875.5 470.0 L888.6 470.0 L888.6 407.5 L873.6 407.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M875.5 567.0 L875.5 470.0 L888.6 470.0 L888.6 407.5 L873.6 407.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M191.2 789.7 L191.2 870.0 L1040.0 870.0 L1040.0 488.0 L875.5 488.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M191.2 789.7 L191.2 870.0 L1040.0 870.0 L1040.0 488.0 L875.5 488.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M291.0 789.7 L291.0 845.0 L1015.0 845.0 L1015.0 515.0 L900.0 515.0 L900.0 567.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M291.0 789.7 L291.0 845.0 L1015.0 845.0 L1015.0 515.0 L900.0 515.0 L900.0 567.0" fill="none" stroke="#ff5d5d" stroke-width="4" stroke-linejoin="round"/><circle cx="851.0" cy="567.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="873.6" cy="390.1" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="875.5" cy="567.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="873.6" cy="407.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="191.2" cy="789.7" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="875.5" cy="488.0" r="7" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="291.0" cy="789.7" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><circle cx="900.0" cy="567.0" r="5" fill="#ff5d5d" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="516" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="552" y="30" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="815" y="640" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">IN4: inductive sensor</text><text x="815" y="664" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">NPN output, 24 V supply</text><text x="815" y="688" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">black to S</text><text x="815" y="712" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">blue to G and to −V</text><text x="815" y="736" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">brown to +V</text><text x="261" y="585" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply</text><text x="150" y="895" font-size="16" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">mains L, N, PE: as the supply&#8217;s manual says</text></svg>
  </div>
  <figcaption>A 24&nbsp;V NPN inductive sensor on IN4. It takes its power from the machine&rsquo;s 24&nbsp;V supply, not from the board: brown to +V, blue to −V. Blue also goes to G of IN4, so the sensor and the board share a ground, and black goes to S. The 5V pin of IN4 is not used.</figcaption>
</figure>
{:/nomarkdown}

```ini
[endstops]
limx.enable       = true
limx.pin          = PG0^!         # IN4  (G_F pin 6), NPN output: low near metal
limx.axis         = X
limx.limit_enable = true          # halt with "ALARM: Hard limit" when metal is detected
```

An entry with no `homing_direction` is a limit only. The NPN output pulls S low when metal is near, so the pin is inverted to read 1 then.

- **Keep the supply at 24&nbsp;V or less.** The inputs work up to 25&nbsp;V, only 1&nbsp;V above a nominal 24&nbsp;V supply: never turn its voltage trimmer up, and do not use 28 or 36&nbsp;V supplies. A sensor driving its input to 24&nbsp;V also feeds about 0.3&nbsp;mA into the controller&rsquo;s 3.3&nbsp;V supply through the chip.
- **NPN only.** A PNP output switches to the supply and leaves S floating when off, and the chip&rsquo;s pull-up then reads it as high in both states. It does not work without an extra pull-down resistor from S to G.
- With `!`, an unplugged ribbon cable reads 0, not triggered. Check with `M119` after any rewiring.
- 5&nbsp;V sensors can take their power from the 5V pin of the input instead: brown to 5V, blue to G, black to S. All eight 5V pins share 0.2&nbsp;A.

### 3. Pause button (Button box module) {#config-button}

A normally open panel push-button on IN5, terminal 1 to G and terminal 2 to S. Each press pauses the job, and the next press resumes it. The figure of this example also shows examples 4 and 5.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Front panel wiring">
  <svg viewBox="0 0 1200 950" role="img" aria-labelledby="xb-bs-panel-t"><title id="xb-bs-panel-t">Front panel, from left to right: a normally closed mushroom kill button on IN7, a door switch on IN6 that is closed while the door is shut, and a normally open push-button on IN5 for pause and resume; each has one terminal on G and the other on S.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="90.0" width="400.0" height="400.0"/><image href="/images/extensions/bounce-stop-debouncer/v01/bounce-stop-debouncer-diagram.png" x="620.0" y="90.0" width="560.0" height="355.1"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/kill-button-generic.png" x="20.0" y="580.0" width="220.0" height="250.0"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/door-switch-generic.png" x="300.0" y="640.0" width="220.0" height="130.0"/><image href="/images/extensions/bounce-stop-debouncer/v01/equipment/panel-push-button-generic.png" x="580.0" y="580.0" width="150.0" height="220.0"/><path d="M201.1 308.4 L560.0 308.4 L560.0 44.0 L838.2 44.0 L838.2 118.3" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 308.4 L560.0 308.4 L560.0 44.0 L838.2 44.0 L838.2 118.3" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M95.0 817.5 L95.0 925.0 L1044.8 925.0 L1044.8 407.5 L1029.8 407.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M95.0 817.5 L95.0 925.0 L1044.8 925.0 L1044.8 407.5 L1029.8 407.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M165.0 817.5 L165.0 907.0 L1014.8 907.0 L1014.8 390.1 L1029.8 390.1" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M165.0 817.5 L165.0 907.0 L1014.8 907.0 L1014.8 390.1 L1029.8 390.1" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M315.0 690.0 L272.0 690.0 L272.0 889.0 L992.7 889.0 L992.7 407.5 L977.7 407.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M315.0 690.0 L272.0 690.0 L272.0 889.0 L992.7 889.0 L992.7 407.5 L977.7 407.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M315.0 740.0 L286.0 740.0 L286.0 871.0 L962.7 871.0 L962.7 390.1 L977.7 390.1" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M315.0 740.0 L286.0 740.0 L286.0 871.0 L962.7 871.0 L962.7 390.1 L977.7 390.1" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M625.0 787.5 L625.0 853.0 L940.7 853.0 L940.7 407.5 L925.7 407.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M625.0 787.5 L625.0 853.0 L940.7 853.0 L940.7 407.5 L925.7 407.5" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><path d="M685.0 787.5 L685.0 835.0 L910.7 835.0 L910.7 390.1 L925.7 390.1" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M685.0 787.5 L685.0 835.0 L910.7 835.0 L910.7 390.1 L925.7 390.1" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="95.0" cy="817.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1029.8" cy="407.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="165.0" cy="817.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1029.8" cy="390.1" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="315.0" cy="690.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="977.7" cy="407.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="315.0" cy="740.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="977.7" cy="390.1" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="625.0" cy="787.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="925.7" cy="407.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="685.0" cy="787.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="925.7" cy="390.1" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="516" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="552" y="30" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="130" y="552" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">IN7: kill button</text><text x="130" y="574" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">normally closed</text><text x="410" y="612" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">IN6: door switch</text><text x="410" y="634" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">closed while shut</text><text x="655" y="552" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">IN5: pause</text><text x="655" y="574" font-size="18" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">push-button, open</text></svg>
  </div>
  <figcaption>The front-panel uses of examples 3 to 5: a kill button on IN7, a door switch on IN6 and a pause button on IN5. Each has one terminal on G and the other on S; the 5V pins are not used.</figcaption>
</figure>
{:/nomarkdown}

```ini
[button box]
pause.enable = true
pause.pin    = PJ3^!              # IN5  (G_F pin 7), pressed = low
pause.press  = SUSPEND            # pauses the job, or resumes it if paused
```

The button box acts when its pin reads 1, so the `!` turns the pressed (low) state into 1. `SUSPEND` sends `M600` when the job is running and `M601` when it is paused. The module checks its buttons 20 times a second (`common.poll_frequency_hz`); add the debounce delay and a press acts within about 0.1&nbsp;s. For a jog button instead, use `press = $J -c X1 S0.2` and `release = $J STOP`: X then moves at 0.2 times its maximum speed while the button is held.

### 4. Door switch (Switch module with an input pin) {#config-door}

A door switch on IN6 that is closed while the door is shut, terminal 1 to G and terminal 2 to S. When the door opens, the job pauses.

```ini
[switch]
door.enable             = true
door.input_pin          = PG1^        # IN6  (G_F pin 8), closed while the door is shut
door.input_pin_behavior = momentary
door.output_on_command  = M600        # door opened: pause the job
```

Smoothie checks the pin 50 times a second. Opening the door sends `M600`, which pauses a job played from the SD card. There is no `output_off_command` on purpose: closing the door must not restart the job. Send `M601` when you are ready. A broken wire reads as an open door.

### 5. Kill button (Kill button module) {#config-kill}

A mushroom push-button with a **normally closed** contact on IN7, terminal 1 to G and terminal 2 to S. Pressing it opens the contact, and so does a broken wire: either one halts Smoothie.

```ini
[kill button]
enable        = true
pin           = PJ2^!         # IN7  (G_F pin 9), normally closed button
toggle_enable = false         # true for a button that latches down
unkill_enable = true          # holding the button 2 s clears the halt
```

The `!` is needed because the module halts when its pin reads 0: the closed contact reads 0, the inverted reading 1. The halt comes 20 to 60&nbsp;ms after the press. This button halts Smoothie in firmware only. To cut machine power, use an independent [emergency stop circuit](/emergencystop).

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M119</code></td><td>Shows each homing switch as 1 (triggered) or 0, then every endstop pin with its level.</td></tr>
    <tr><td><code>$X</code> or <code>M999</code></td><td>Leaves the halted state after a limit or the kill button.</td></tr>
    <tr><td><code>M600</code> / <code>M601</code></td><td>Pause and continue a job played from the SD card.</td></tr>
    <tr><td><code>G28</code></td><td>Homes the axes that have a homing switch.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know

- **An input with nothing connected reads 1**, and its light stays dark. Enable only the inputs that have something connected.
- **No firmware debounce is needed.** Leave `common.debounce_ms` under `[endstops]` at 0: the board already waits 20 to 60&nbsp;ms, and a firmware delay would add to it.
- **The blue lights help wiring.** A light that follows the switch shows that the switch side is right; if `M119` does not follow, look at the cable, the links and the configuration.
- **IN8** reaches the controller only after you cut JP19 and bridge JP20, and then replaces IN7 on pin 9 (see [options](#options)).

## Wiring switches and sensors {#sensors}

**Switches and contacts** go between S and G. A normally closed contact reads 0 at rest and 1 when pressed or when a wire breaks: use it for limits, homing and kill buttons. A normally open contact reads 1 at rest and 0 when closed: buttons and other contacts that close.

**Electronic sensors**:

- The output must **pull to ground** (NPN or open collector). A PNP output does not work without an extra pull-down from S to G.
- It must pull S below **0.8&nbsp;V** to read low. The chip&rsquo;s pull-up sends at most about 0.1&nbsp;mA, so almost every sensor manages this.
- Power a 5&nbsp;V sensor from the 5V pin; the eight 5V pins share one 0.2&nbsp;A fuse. Power a 12 or 24&nbsp;V sensor from the machine&rsquo;s supply and join its negative lead to G, as in [example 2](#config-limit).
- Never put more than **25&nbsp;V** or less than &minus;25&nbsp;V on S.
- Use **no input of this board for a probe, an encoder or a pulse output**: anything shorter than 20&nbsp;ms is filtered out, and longer pulses arrive 20 to 60&nbsp;ms late. Chain an undelayed board for those (see [chaining](#chaining)).

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Debounce timing">
  <svg viewBox="0 0 1000 300" role="img" aria-labelledby="xb-bs-time"><title id="xb-bs-time">Timing of one input: the switch input bounces for a few milliseconds when it closes and when it opens; the output to the controller changes only once each time, 20 to 60 milliseconds after the input has settled.</title><path d="M140.0 60 H204.0 V120 H210.4 V60 H216.8 V120 H226.4 V60 H229.6 V120 H620.0 V60 H623.2 V120 H629.6 V60 H636.0 V120 H639.2 V60 H972.0 V60" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M140.0 190 H357.6 V250 H767.2 V190 H972.0" fill="none" stroke="#7dd87d" stroke-width="3"/><text x="120" y="96.0" text-anchor="end" font-size="16" fill="#5fb3ff">Input S</text><text x="120" y="216.0" text-anchor="end" font-size="16" fill="#7dd87d">Output</text><text x="120" y="236.0" text-anchor="end" font-size="13" fill="#d0d0d0">to controller</text><path d="M229.60000000000002 150H357.6" stroke="#ffcc33" stroke-width="1.5"/><path d="M229.60000000000002 142V158M357.6 142V158" stroke="#ffcc33" stroke-width="1.5"/><text x="293.6" y="142" text-anchor="middle" font-size="14" fill="#ffcc33">40 ms</text><path d="M357.6 158V190" stroke="#ffcc33" stroke-width="1" stroke-dasharray="4 4"/><path d="M639.2 150H767.2" stroke="#ffcc33" stroke-width="1.5"/><path d="M639.2 142V158M767.2 142V158" stroke="#ffcc33" stroke-width="1.5"/><text x="703.2" y="142" text-anchor="middle" font-size="14" fill="#ffcc33">40 ms</text><path d="M767.2 158V190" stroke="#ffcc33" stroke-width="1" stroke-dasharray="4 4"/><text x="216.8" y="40" text-anchor="middle" font-size="14" fill="#d0d0d0">switch closes, bounces</text><text x="629.6" y="40" text-anchor="middle" font-size="14" fill="#d0d0d0">switch opens, bounces</text><text x="492.0" y="278" text-anchor="middle" font-size="14" fill="#d0d0d0">low: blue light lit</text></svg>
  </div>
  <figcaption>One input closing and opening, not to scale in height. Each change reaches the controller once, after the input has stayed still for the debounce time: 40&nbsp;ms typical, 20 to 60&nbsp;ms depending on the chip.</figcaption>
</figure>
{:/nomarkdown}

The [MAX6818](/images/extensions/bounce-stop-debouncer/datasheets/max6816-max6818.pdf) samples each input continuously. When an input changes, the chip starts a timer; every bounce restarts it. Only when the input has stayed at its new level for the whole debounce time, 20 to 60&nbsp;ms (40&nbsp;ms typical), does the matching output follow. Short spikes and the bouncing of a switch contact therefore never reach the controller, and every real change arrives once, late by the debounce time.

Each input has a 63&nbsp;k&Omega; pull-up inside the chip and protection against ±25&nbsp;V and static discharge, so switches need no other parts. The chip runs from the controller&rsquo;s 3.3&nbsp;V, so its outputs are 3.3&nbsp;V signals whatever the inputs see. Each output also drives a blue light from 5&nbsp;V through 1.5&nbsp;k&Omega;: it lights while the output is low, about 1.4&nbsp;mA. While the output is high, the 1.7&nbsp;V left across light and resistor is too little to light it.

The chip also has an enable input EN and a change flag CH. EN is held low by R1, so the outputs are always on. CH goes low when any output changes and only goes high again when EN goes from high to low; with EN held low it stays low after the first change. Both are on the extra header, and can be put on controller pins with links, but no firmware module uses them yet.

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-blue"></span>IN1 to IN8</th><th><span class="xb-led xb-led-green"></span>3V3</th><th><span class="xb-led xb-led-red"></span>5V</th></tr></thead><tbody><tr><th>Where</th><td>In the row of lights, above the printed IN1 to IN8</td><td>Left end of the row</td><td>Beside 3V3</td></tr><tr><th>Lit means</th><td>The input is low after the debounce delay: its contact is closed, or its sensor pulls low</td><td>3.3&nbsp;V arrives from the controller</td><td>5&nbsp;V arrives from the controller</td></tr><tr><th>Dark means</th><td>The input is open or high, its link is cut, there is no 5&nbsp;V, or EN is held high</td><td>No 3.3&nbsp;V: the board does not work. Check the cable</td><td>No 5&nbsp;V: the blue lights and the 5V pins are off, but switch inputs still work</td></tr><tr><th>Turn off by cutting</th><td>JP33 to JP40</td><td>JP31</td><td>JP32</td></tr></tbody></table></div>
{:/nomarkdown}

The blue lights follow the outputs, not the raw inputs, so a light changes 20 to 60&nbsp;ms after its switch. While EN is held high (only possible with JP22 or the extra header), all blue lights are dark and the outputs are switched off. In that state each light hangs between 5&nbsp;V and an output pin of the chip; whether the voltage it then puts on the pin stays below the chip&rsquo;s limit (supply + 0.3&nbsp;V) is **unchecked**: neither simulated nor measured. Keep EN low, as delivered, unless you need it.

## Options {#options}

All solder links are on the back of the board, printed with their names. A [render of the back](/images/extensions/bounce-stop-debouncer/v01/bounce-stop-debouncer-back.png) shows where they are. Change them only with all power off. A closed link is cut with a sharp knife; an open link is closed with a blob of solder across its two pads. Check each change with a meter.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Links</th><th>Printed</th><th>As delivered</th><th>What they do</th></tr></thead>
  <tbody>
    <tr><td>JP13 to JP19</td><td>OUT1 TO P3 … OUT7 TO P9</td><td>Closed</td><td>Join outputs OUT1 to OUT7 to controller pins 3 to 9. Cut one to free that pin</td></tr>
    <tr><td>JP3 to JP9</td><td>CHAIN P3 … CHAIN P9</td><td>Open</td><td>Join controller pin 3 to 9 to the same pin of CHAIN</td></tr>
    <tr><td>JP20</td><td>OUT8 TO P9</td><td>Open</td><td>Puts OUT8 (IN8) on pin 9. Cut JP19 first</td></tr>
    <tr><td>JP21</td><td>CH TO P9</td><td>Open</td><td>Puts the change flag on pin 9. Cut JP19 first; never together with JP20</td></tr>
    <tr><td>JP22</td><td>EN FROM P8</td><td>Open</td><td>Lets controller pin 8 drive EN. Cut JP18 first</td></tr>
    <tr><td>JP31, JP32</td><td>LED 3V3, LED 5V</td><td>Closed</td><td>Power lights; cut to turn off</td></tr>
    <tr><td>JP33 to JP40</td><td>LED IN1 … LED IN8</td><td>Closed</td><td>Input lights; cut to turn off. The inputs work the same</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

**Never bridge two links that put different signals on one pin.** Pin 9 takes only one of JP19, JP20 and JP21; pin 8 only one of JP18 and JP22. A pin passed to CHAIN while its output link is still closed is driven by this board, so the next board may only read it.

**IN8 on the cable.** Cut JP19 and bridge JP20: pin 9 (`PJ2`) then carries IN8 instead of IN7.

**Bus mode with EN.** Cut JP18 and bridge JP22, and controller pin 8 (`PG1`) drives EN: high switches all outputs off. Smoothieware has no module for this, and the light voltage in this state is unchecked (see [lights](#leds)).

**Test pads.** The back has round pads for **+3V3**, **GND**, the fused sensor 5&nbsp;V (**+5V_FIELD**) and **CH**.

## Chaining a second board {#chaining}

Power and ground always pass from Y IN to CHAIN. The seven signal pins stop at this board as delivered: to pass pin _n_ on, cut its output link (JP13 for pin 3 up to JP19 for pin 9) and bridge its chain link (JP3 up to JP9). Pin _n_ of Y IN then leaves on pin _n_ of CHAIN, at the same position: nothing shifts.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-bs" board="Bounce Stop debouncer" in_label="Y IN" chain_label="CHAIN" lane1="pins 3 to 8: IN1 to IN6" s1="open" lane2="pin 9: JP19 cut, JP9 bridged" s2="closed" lane3="pins 1, 2, 10: power, ground" s3="closed" caption="On this board the chain links JP3 to JP9 are open as delivered; power and ground (pins 1, 2 and 10) have no links and always pass." %}
<div class="xb-tablewrap"><table>
  <thead><tr><th>What</th><th>Arrives on Y IN</th><th>Leaves on CHAIN</th><th>How</th></tr></thead>
  <tbody>
    <tr><td>3.3&nbsp;V</td><td>Pin 1</td><td>Pin 1</td><td>Straight through</td></tr>
    <tr><td>5&nbsp;V</td><td>Pin 2</td><td>Pin 2</td><td>Straight through, not fused</td></tr>
    <tr><td>Controller pins <code>PB1</code>, <code>PJ4</code>, <code>PA4</code>, <code>PG0</code>, <code>PJ3</code>, <code>PG1</code>, <code>PJ2</code></td><td>Pins 3 to 9</td><td>Pins 3 to 9, same order</td><td>Only after the chain link JP3 to JP9 is bridged; cut the output link JP13 to JP19 too, unless the next board only reads the pin</td></tr>
    <tr><td>Ground</td><td>Pin 10</td><td>Pin 10</td><td>Straight through</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every pin passed on keeps its full function on the controller: all seven are plain inputs and outputs on header G_F, with no analog, PWM or bus use there.

**Example: a probe beside debounced switches.** The debouncer keeps IN1 to IN6 on pins 3 to 8 and passes pin 9 (`PJ2`) to an [Endstop inputs (basic)](/extensions/endstop-inputs-basic) board, which reads a touch plate on its INP6 within about 1&nbsp;ms. On the debouncer, cut JP19 and bridge JP9; IN7 then no longer reaches the controller, so drop the kill button of example 5 or move it to the endstop board. The endstop board needs no change: its other channels sit on pins 3 to 8, which the debouncer does not pass on.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chained boards">
  <svg viewBox="0 0 1200 920" role="img" aria-labelledby="xb-bs-chain-t"><title id="xb-bs-chain-t">Chaining: the ribbon from Prime header G_F goes to Y IN of the debouncer; a second ribbon goes from its CHAIN socket to the INPUT socket of an Endstop inputs (basic) board below it. A touch plate on INP6 of that board has its plate lead on S and its tool clip lead on the minus pin.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="60.0" width="400.0" height="400.0"/><image href="/images/extensions/bounce-stop-debouncer/v01/bounce-stop-debouncer-diagram.png" x="620.0" y="60.0" width="560.0" height="355.1"/><image href="/images/extensions/endstop-inputs-basic/v05/endstop-inputs-basic-diagram.png" x="660.0" y="520.0" width="474.0" height="234.0"/><image href="/images/extensions/endstop-inputs-basic/v05/equipment/passive-touch-plate.png" x="-570.0" y="500.0" width="270.0" height="352.0" transform="scale(-1 1)"/><path d="M947.5 88.3 L947.5 26.0 L1185.0 26.0 L1185.0 800.0 L845.8 800.0 L845.8 725.2" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M947.5 88.3 L947.5 26.0 L1185.0 26.0 L1185.0 800.0 L845.8 800.0 L845.8 725.2" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M201.1 278.4 L560.0 278.4 L560.0 26.0 L838.2 26.0 L838.2 88.3" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 278.4 L560.0 278.4 L560.0 26.0 L838.2 26.0 L838.2 88.3" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M492.0 852.0 L492.0 875.0 L600.0 875.0 L600.0 470.0 L1071.9 470.0 L1071.9 546.9" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M492.0 852.0 L492.0 875.0 L600.0 875.0 L600.0 470.0 L1071.9 470.0 L1071.9 546.9" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M380.0 852.0 L380.0 897.0 L620.0 897.0 L620.0 490.0 L1058.2 490.0 L1058.2 546.9" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M380.0 852.0 L380.0 897.0 L620.0 897.0 L620.0 490.0 L1058.2 490.0 L1058.2 546.9" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="492.0" cy="852.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1071.9" cy="546.9" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="380.0" cy="852.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1058.2" cy="546.9" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="486" font-size="24" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="548" y="50" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_F to Y IN</text><text x="1175" y="830" font-size="18" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: CHAIN to INPUT</text><text x="900" y="450" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Bounce Stop debouncer</text><text x="897" y="790" font-size="21" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Endstop inputs (basic)</text><text x="290" y="640" font-size="21" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">INP6: touch plate</text><text x="290" y="664" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">plate to S,</text><text x="290" y="688" font-size="18" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">tool clip to −</text></svg>
  </div>
  <figcaption>The debouncer passes host pin 9 (<code>PJ2</code>) on to an Endstop inputs (basic) board, where a touch plate on INP6 reads it without the debounce delay. Debouncer: JP19 cut, JP9 bridged. Pins 1, 2 and 10 always pass through.</figcaption>
</figure>
{:/nomarkdown}

```ini
[zprobe]
enable        = true
probe_pin     = PJ2-!         # INP6 of the endstop board (pin 9), passed on by the debouncer
slow_feedrate = 2             # mm/s while probing
fast_feedrate = 20            # mm/s between probe points
probe_height  = 5             # mm above the surface to start from
```

The touch plate closes to ground when the tool touches it, so the pin is inverted. Before any probing move, check with `M119` that the probe reads 0 at rest and 1 when you touch the plate with the tool. The endstop board&rsquo;s page has the details of the [touch plate](/extensions/endstop-inputs-basic#config-probe).

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>No light at all</td><td>No power from the controller, or the cable is the wrong way round or on the wrong header.</td><td>Check the cable is on G_F and Y IN, pin 1 to pin 1.</td></tr>
    <tr><td>Red light on, green dark</td><td>No 3.3&nbsp;V: the chip is off.</td><td>Check the cable and its pin 1.</td></tr>
    <tr><td>A 5&nbsp;V sensor gets no power, the red light is on</td><td>The fuse has tripped: a sensor cable is shorted or reversed.</td><td>Turn power off, unplug the sensors, check each cable against S G 5V, wait for the fuse to cool, then plug them back one at a time.</td></tr>
    <tr><td>A blue light stays dark when its switch is closed</td><td>The switch is not between S and G, a wire is broken, the cable is turned round, or its light link JP33 to JP40 is cut.</td><td>Join S and G of that input with a wire: the light must come on after a moment.</td></tr>
    <tr><td>The blue light follows the switch but <code>M119</code> does not</td><td>The output link JP13 to JP19 is cut, another pin is configured, or the cable is not on G_F.</td><td>Check the link and the pin name; IN8 needs JP20.</td></tr>
    <tr><td>An input reacts slowly</td><td>Normal: 20 to 60&nbsp;ms, plus the module&rsquo;s own check interval.</td><td>Use a chained undelayed board for anything that must be fast.</td></tr>
    <tr><td>A pulse sensor or encoder is not seen</td><td>Pulses shorter than 20&nbsp;ms are filtered out.</td><td>Connect it to an undelayed input instead.</td></tr>
    <tr><td>A PNP sensor always reads 1</td><td>A PNP output leaves S floating when off, and the chip&rsquo;s pull-up reads it high.</td><td>Use an NPN sensor, or add a pull-down from S to G.</td></tr>
    <tr><td>The machine halts with <code>ALARM: Hard limit</code> as soon as an axis moves</td><td>An enabled limit input reads triggered.</td><td>Send <code>M119</code>; disable unused entries and check the switch wiring.</td></tr>
    <tr><td>Smoothie halts as soon as it starts, with a kill button configured</td><td>The kill button input reads open.</td><td>Check the button is wired through its normally closed contact and the pin ends in <code>^!</code>.</td></tr>
    <tr><td>All blue lights dark, inputs dead, 3V3 and 5V lit</td><td>EN is high: JP22 or the extra header drives it.</td><td>Open JP22 and leave EN unconnected; R1 then holds it low.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include the text printed on your board, which links you changed, what is connected to each input, which lights are on, and what `M119` replies.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/bounce-stop-debouncer/v01/bounce-stop-debouncer-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/bounce-stop-debouncer/v01/bounce-stop-debouncer-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and manufacturer part number</td></tr>
    <tr><td><a href="/images/extensions/bounce-stop-debouncer/v01/bounce-stop-debouncer-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/bounce-stop-debouncer/v01/bounce-stop-debouncer-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
    <tr><td><a href="/images/extensions/bounce-stop-debouncer/v01/bounce-stop-debouncer-isometric.png">Perspective view (PNG)</a></td><td>A render of the assembled board</td></tr>
    <tr><td><a href="/images/extensions/bounce-stop-debouncer/datasheets/max6816-max6818.pdf">MAX6818 datasheet (PDF)</a></td><td>The debouncer chip&rsquo;s datasheet, 12 pages</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Positions are hole centres in millimetres from the corner marked 0, 0, seen from the component side. The four holes take M3 screws; the small locating holes of the two ten-pin sockets are not shown.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-bs-mount-t">
  <title id="xb-bs-mount-t">Mounting drawing of the Bounce Stop debouncer, component side: outline 80 by 50 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="208.0" y="78.0" width="544.0" height="340.0" rx="6.8" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M208.0 56H752.0"/><path d="M208.0 50V62"/><path d="M752.0 50V62"/><path d="M778.0 78.0V418.0"/><path d="M772.0 78.0h12"/><path d="M772.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">80</text>
  <text x="790.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">50</text>
  <circle cx="208.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="196.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M150.0 104.0h30" fill="none"/><path d="M184.0 104.0l-8 -4v8z"/><path d="M150.0 104.0v30" fill="none"/><path d="M150.0 138.0l-4 -8h8z"/></g>
  <text x="188.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="146.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="242.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M227.1 112.0h29.8M242.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="231.1" y="142.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="718.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M703.1 112.0h29.8M718.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="728.9" y="142.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  75.00, 5.00</text>
  <circle cx="242.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M227.1 384.0h29.8M242.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="231.1" y="363.1" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 45.00</text>
  <circle cx="718.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M703.1 384.0h29.8M718.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="728.9" y="363.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  75.00, 45.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 80 × 50&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>75.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>45.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>75.00</td><td>45.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

One channel; the eight channels are identical. Chip figures are from the [MAX6818](/images/extensions/bounce-stop-debouncer/datasheets/max6816-max6818.pdf) datasheet at the board&rsquo;s 3.3&nbsp;V supply where the datasheet gives them; the rest are calculated or simulated, as stated.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Debounce time</td><td>Every input</td><td>20&nbsp;ms</td><td>40&nbsp;ms</td><td>60&nbsp;ms</td><td>Datasheet, &minus;40 to 85&nbsp;&deg;C</td></tr>
    <tr><td>Input voltage, working</td><td>S pins</td><td>&minus;25&nbsp;V</td><td>—</td><td>25&nbsp;V</td><td>Datasheet</td></tr>
    <tr><td>Input low threshold</td><td>S pins</td><td>—</td><td>—</td><td>0.8&nbsp;V</td><td>Datasheet: below this the input reads low</td></tr>
    <tr><td>Input high threshold</td><td>S pins</td><td>2.0&nbsp;V</td><td>—</td><td>2.4&nbsp;V</td><td>Datasheet: 2.0&nbsp;V at a 2.7&nbsp;V supply, 2.4&nbsp;V at 5&nbsp;V; above this the input reads high</td></tr>
    <tr><td>Input hysteresis</td><td>S pins</td><td>—</td><td>0.3&nbsp;V</td><td>—</td><td>Datasheet</td></tr>
    <tr><td>Input pull-up</td><td>S pins, to 3.3&nbsp;V</td><td>32&nbsp;k&Omega;</td><td>63&nbsp;k&Omega;</td><td>100&nbsp;k&Omega;</td><td>Datasheet</td></tr>
    <tr><td>Input current</td><td>S pin at ±15&nbsp;V</td><td>—</td><td>—</td><td>±1&nbsp;mA</td><td>Datasheet</td></tr>
    <tr><td>Current into the 3.3&nbsp;V supply</td><td>S pin driven to 25&nbsp;V</td><td>—</td><td>0.3&nbsp;mA</td><td>—</td><td>Calculated through the pull-up; the controller&rsquo;s supply absorbs it</td></tr>
    <tr><td>Output low</td><td>Controller pin, light lit</td><td>—</td><td>0.35&nbsp;V</td><td>0.4&nbsp;V</td><td>Simulated 0.354&nbsp;V with the light&rsquo;s load; datasheet limit at 1.6&nbsp;mA</td></tr>
    <tr><td>Output high</td><td>Controller pin</td><td>2.3&nbsp;V</td><td>3.3&nbsp;V</td><td>—</td><td>Datasheet: supply &minus; 1&nbsp;V at 0.4&nbsp;mA; the light draws almost nothing while the output is high</td></tr>
    <tr><td>Blue light current</td><td>Input low</td><td>—</td><td>1.42&nbsp;mA</td><td>—</td><td>Simulated, 1.5&nbsp;k&Omega; from 5&nbsp;V</td></tr>
    <tr><td>Blue light current</td><td>Input high</td><td>—</td><td>0</td><td>—</td><td>Simulated: about 1&nbsp;nA</td></tr>
    <tr><td>Chip supply current</td><td>3.3&nbsp;V</td><td>—</td><td>6&nbsp;&micro;A</td><td>20&nbsp;&micro;A</td><td>Datasheet, at 5&nbsp;V and no load</td></tr>
    <tr><td>Board current, 3.3&nbsp;V</td><td>Pin 1</td><td>—</td><td>1.2&nbsp;mA</td><td>—</td><td>Calculated: mostly the green light</td></tr>
    <tr><td>Board current, 5&nbsp;V, no sensors</td><td>Pin 2</td><td>3&nbsp;mA</td><td>—</td><td>14&nbsp;mA</td><td>Calculated: red light about 3&nbsp;mA, plus 1.4&nbsp;mA per lit blue light</td></tr>
    <tr><td>Sensor supply current, all 5V pins together</td><td>Fuse</td><td>—</td><td>0.2&nbsp;A hold</td><td>—</td><td>Fuse datasheet at 23&nbsp;&deg;C; less when warmer</td></tr>
    <tr><td>Undervoltage lockout</td><td>Chip supply</td><td>—</td><td>1.9&nbsp;V</td><td>2.6&nbsp;V</td><td>Datasheet: below it the inputs pass straight to the outputs, without debouncing</td></tr>
    <tr><td>Static discharge</td><td>S pins</td><td>—</td><td>±15&nbsp;kV</td><td>—</td><td>Datasheet, human body model; ±8&nbsp;kV contact discharge (IEC 1000-4-2). Not tested on this board</td></tr>
    <tr><td>Operating temperature</td><td>Board</td><td><b>Open</b></td><td>—</td><td><b>Open</b></td><td>Not established; the chip is rated &minus;40 to 85&nbsp;&deg;C</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These limits apply to the individual parts. Use the operating values in the table above when wiring the board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>S pins</td><td>Voltage to ground</td><td>±30&nbsp;V (<a href="/images/extensions/bounce-stop-debouncer/datasheets/max6816-max6818.pdf">MAX6818</a> absolute maximum)</td></tr>
    <tr><td>Outputs, CH</td><td>Voltage</td><td>&minus;0.3&nbsp;V to supply + 0.3&nbsp;V (<a href="/images/extensions/bounce-stop-debouncer/datasheets/max6816-max6818.pdf">MAX6818</a> absolute maximum). <b>Unchecked</b> while EN is high: see <a href="#leds">lights</a></td></tr>
    <tr><td>EN, chip supply</td><td>Voltage</td><td>&minus;0.3&nbsp;V to 6&nbsp;V (datasheet)</td></tr>
    <tr><td>Resettable fuse</td><td>Voltage across it</td><td>24&nbsp;V (part rating)</td></tr>
    <tr><td>Sensor 5&nbsp;V</td><td>Static discharge</td><td>Clamped by a protection diode; not tested</td></tr>
    <tr><td>3.3&nbsp;V and 5&nbsp;V to CHAIN</td><td>Current</td><td><b>Open</b>: not fused</td></tr>
    <tr><td>Resistors and lights</td><td>Power and current</td><td><b>Open</b></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

The output stage of one channel was simulated in ngspice: the chip&rsquo;s output as a switch with its datasheet limits, the blue light from 5&nbsp;V through 1.5&nbsp;k&Omega;, and the enable pull-down. These are not measurements.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Check</th><th>Result</th><th>Limit</th></tr></thead>
  <tbody>
    <tr><td>Blue light current, output low</td><td>1.417&nbsp;mA</td><td>Lit, below the 1.6&nbsp;mA output rating</td></tr>
    <tr><td>Output low voltage with the light&rsquo;s load</td><td>0.354&nbsp;V</td><td>At most 0.4&nbsp;V</td></tr>
    <tr><td>Light current, output high</td><td>0.0009&nbsp;&micro;A</td><td>Dark</td></tr>
    <tr><td>EN with nothing driving it</td><td>0&nbsp;V</td><td>Low: outputs on</td></tr>
    <tr><td>EN driven by a controller pin (JP22)</td><td>3.284&nbsp;V</td><td>High: outputs off</td></tr>
    <tr><td>Controller current to hold EN high</td><td>0.328&nbsp;mA</td><td>Small for a controller pin</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated: the debounce timing (taken from the datasheet), light brightness, noise and surge on long cables, static discharge, and ±25&nbsp;V on the inputs.

## Appendix: datasheet {#datasheets}

The first page of the debouncer chip&rsquo;s datasheet. Click the page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/bounce-stop-debouncer/datasheets/max6816-max6818.pdf"><img src="/images/extensions/bounce-stop-debouncer/datasheets/max6816-max6818-page1.png" alt="First page of the MAX6816, MAX6817 and MAX6818 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/bounce-stop-debouncer/datasheets/max6816-max6818.pdf">MAX6816/MAX6817/MAX6818 ±15kV ESD-Protected, Single/Dual/Octal, CMOS Switch Debouncers</a> — Maxim Integrated (now Analog Devices), document 19-4770, 12 pages.</figcaption>
</figure>
{:/nomarkdown}

## Appendix: historical page {#historical}

The [historical page for BounceStop](/extensions/historical-bounce-stop) describes Chris Cecil&rsquo;s original design files.

See all boards on the [extension boards](/extension-boards) page.
