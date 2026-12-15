---
layout: default
title: "BLTouch-like probe"
description: "A deployable probe controller with a microcontroller, a Hall-sensed solenoid and a BLTouch-style servo and probe wiring: wiring to a Smoothieboard V2 Prime, configuration, pinout, comparison with a BLTouch and datasheets."
permalink: /extensions/bltouch-like-probe
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Probes</p>
    <span id="bltouch-like-probe"></span>
    <p class="xb-lead">The electronics of a deployable bed probe: it takes BLTouch-style servo pulses, drives your 5&nbsp;V solenoid, watches the plunger with a Hall sensor and reports contact on an open-drain trigger output. You add the solenoid, the plunger and the program for its microcontroller.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#bltouch">Compared with a BLTouch</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/bltouch-like-probe/v18/bltouch-like-probe-diagram.png" alt="Top view of the BLTouch-like probe board: a 10-contact ribbon socket at the left, the microcontroller in the middle, a two-way probe output connector at the top right, a two-way solenoid connector and the servo-lead pads at the bottom right, and six small lights.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. J2 is shown as bare pads because it takes either a 2.54&nbsp;mm or a 2.0&nbsp;mm three-way connector; J5 is not fitted.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>STM32G030</b><span>on-board microcontroller that decodes the pulses; you load its program</span></div>
  <div class="xb-stat"><b>Hall sensing</b><span>DRV5055A2 linear sensor reads a magnet on the plunger</span></div>
  <div class="xb-stat"><b>5 V solenoid</b><span>low-side switch, coil current limited to about 1.09&nbsp;A</span></div>
  <div class="xb-stat"><b>BLTouch-style wiring</b><span>3-wire servo lead in, 2-wire trigger out, or one ribbon cable</span></div>
  <div class="xb-stat"><b>Protected 5 V input</b><span>1.5&nbsp;A electronic fuse, cut-off above 5.4&nbsp;V, reverse polarity</span></div>
  <div class="xb-stat"><b>46 × 34</b><span>millimetres, two M3 holes, four cable-tie holes</span></div>
</div>
{:/nomarkdown}

<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="envelope"></sl-icon>
  <strong>No probe program is supplied.</strong> The STM32G030 on the board needs a program that decodes the pulses, drives the solenoid, reads the Hall sensor and sets the trigger output; none is published for it. Smoothieware only sends the pulses and reads the trigger, as shown in the <a href="#configuration">configuration examples</a>. If you have a use for this board that the firmware does not support, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>: the maintainer will implement it, or help you implement it, when it could serve others too, and possibly even otherwise.
</sl-alert>

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Check three things before wiring.</strong>
  <ol>
    <li><strong>J2 printing reads backwards.</strong> &ldquo;G 5V S&rdquo; starts above the right-hand contact and reads away from the connector. From left to right the J2 contacts are <b>S, 5V, G</b>: on a BLTouch-style lead, brown (ground) goes on the right, orange (signal) on the left. See the <a href="#pinout-j2">J2 table</a>.</li>
    <li><strong>Use header G_C or G_D on the Prime, not G_F.</strong> The pulses arrive on contact 7 of J1. On the Prime, contact 7 has a hardware PWM output only on G_C (PWM2_2) and G_D (PWM1_2); on G_F it is a plain pin (PJ3) and cannot make servo pulses.</li>
    <li><strong>SJ1 is closed as delivered.</strong> The board then takes its 5&nbsp;V, solenoid included, from the Gadgeteer 5&nbsp;V contact, which all nine Prime headers share through one small current-limited switch. For a solenoid, cut SJ1, bridge SJ2 and feed 5&nbsp;V on J2 (<a href="#get-started">Get started</a>). Never have SJ1 and SJ2 closed together.</li>
  </ol>
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Controller for a deployable Z probe: servo-style command in, solenoid out, plunger position sensed by a Hall sensor, trigger out</td></tr>
    <tr><td>Microcontroller</td><td><a href="/images/extensions/bltouch-like-probe/datasheets/stm32g030.pdf">STM32G030F6P6</a> (STMicroelectronics), programmed through the J5 serial-wire pads. No program is included.</td></tr>
    <tr><td>Plunger sensing</td><td><a href="/images/extensions/bltouch-like-probe/datasheets/drv5055.pdf">DRV5055A2</a> linear Hall sensor (U2), 30&nbsp;mV/mT at 3.3&nbsp;V, read by the microcontroller</td></tr>
    <tr><td>Solenoid drive</td><td>5&nbsp;V through a <a href="/images/extensions/bltouch-like-probe/datasheets/tps2553.pdf">TPS2553</a> current limiter (about 1.09&nbsp;A), <a href="https://assets.smoothieware.org/datasheets/9c60d0b6c1ddc760/ao3400a.pdf">AO3400A</a> low-side switch, B5819W flyback diode. You choose the solenoid.</td></tr>
    <tr><td>Command input</td><td>J1 contact 7 or J2 contact 3: 3.3&nbsp;V servo pulses, through 1&nbsp;k&Omega; to the microcontroller, ESD-protected by a <a href="/images/extensions/bltouch-like-probe/datasheets/tpd4e1u06.pdf">TPD4E1U06</a></td></tr>
    <tr><td>Trigger output</td><td><a href="https://assets.smoothieware.org/datasheets/e12090e28c1734d0/bss138.pdf">BSS138</a> open-drain transistor on J3 and J1 contact 3, optional 10&nbsp;k&Omega; pull-up to 3.3&nbsp;V (link SJ4)</td></tr>
    <tr><td>Alarm output</td><td>Microcontroller output to J1 contact 6 through link SJ3 (open as delivered)</td></tr>
    <tr><td>Supply</td><td>5&nbsp;V on J1 contact 2 (link SJ1, closed) or J2 contact 2 (link SJ2, open)</td></tr>
    <tr><td>Supply protection</td><td><a href="/images/extensions/bltouch-like-probe/datasheets/tps2596.pdf">TPS259631</a> electronic fuse (1.5&nbsp;A, automatic retry), <a href="/images/extensions/bltouch-like-probe/datasheets/tps3700.pdf">TPS3700</a> cut-off above 5.4&nbsp;V, reverse-polarity transistor with an <a href="/images/extensions/bltouch-like-probe/datasheets/lmc555.pdf">LMC555</a> warning blinker, <a href="/images/extensions/bltouch-like-probe/datasheets/lm66200.pdf">LM66200</a> back-feed blocking, 5&nbsp;V TVS diode</td></tr>
    <tr><td>3.3 V supply</td><td><a href="/images/extensions/bltouch-like-probe/datasheets/ap2112.pdf">AP2112K-3.3</a> regulator for the microcontroller and the Hall sensor</td></tr>
    <tr><td>Connectors</td><td>J1 Gadgeteer socket P (Samtec SHF-105, 2&nbsp;×&nbsp;5, 1.27&nbsp;mm); J2 servo lead (2.54&nbsp;mm or 2.0&nbsp;mm, 3-way); J3 trigger and J4 solenoid (Molex KK 254, 2-way); J5 serial-wire pads (5-way, 2.54&nbsp;mm, not fitted)</td></tr>
    <tr><td>Lights</td><td>Six: 3.3&nbsp;V, alarm, active, over-voltage, fuse fault, reverse supply</td></tr>
    <tr><td>Size</td><td>46 &times; 34&nbsp;mm, two M3 holes, four 2.5&nbsp;mm cable-tie holes</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> (ribbon cable) and Smoothieboard V1 (servo lead and trigger lead)</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Check the [electrical specifications](#electrical) before choosing a solenoid. See the [hole positions](#mounting) if you are making a mount, and the [comparison with a BLTouch](#bltouch) for what this board does and does not do.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/bltouch-like-probe/v18/bltouch-like-probe-diagram.png" alt="Top view of the BLTouch-like probe board with sixteen numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pl" href="#tour-1" style="left:6%;top:61.1%" aria-label="1: ribbon socket">1<span class="xb-pop"><b>Ribbon socket (J1)</b> — Gadgeteer socket P to the Prime. Contact 3 is the trigger output, 6 the alarm (through SJ3), 7 the servo pulses, 2 the 5&nbsp;V supply (through SJ1). <i>See the pinout.</i></span></a>
      <a class="xb-mk" href="#tour-2" style="left:70.6%;top:76%" aria-label="2: servo lead">2<span class="xb-pop"><b>Servo lead (J2)</b> — the BLTouch-style 3-wire input. From left to right S, 5V, G, the reverse of the printing. Takes a 2.54&nbsp;mm or 2.0&nbsp;mm connector. Its 5&nbsp;V reaches the board only with SJ2 bridged.</span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:76%;top:5%" aria-label="3: trigger output">3<span class="xb-pop"><b>Trigger output (J3)</b> — S (left) and G (right), the BLTouch-style 2-wire probe lead to an endstop or probe input. The same signal is on J1 contact 3.</span></a>
      <a class="xb-mk xb-pr" href="#tour-4" style="left:87.3%;top:78%" aria-label="4: solenoid connector">4<span class="xb-pop"><b>Solenoid (J4)</b> — contact 1 (left) is the switched low side, contact 2 (right) the current-limited 5&nbsp;V.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-5" style="left:96%;top:47.4%" aria-label="5: serial-wire pads">5<span class="xb-pop"><b>Serial-wire pads (J5)</b> — not fitted. Solder a 5-way 2.54&nbsp;mm header to load the program: top to bottom GND, SWCLK, SWDIO, NRST, 3.3&nbsp;V.</span></a>
      <a class="xb-mk" href="#tour-6" style="left:31%;top:56.7%" aria-label="6: microcontroller">6<span class="xb-pop"><b>Microcontroller (U1)</b> — an STM32G030F6P6. It reads the pulses and the Hall sensor and drives the solenoid, the trigger, the alarm and two lights, as your program decides.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:43.8%;top:66%" aria-label="7: Hall sensor">7<span class="xb-pop"><b>Hall sensor (U2)</b> — a DRV5055A2 linear sensor. Mount the board so the magnet on the plunger moves over this part.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-8" style="left:84.2%;top:49.4%" aria-label="8: solenoid switch">8<span class="xb-pop"><b>Solenoid switch (Q1)</b> — an AO3400A MOSFET on the solenoid&rsquo;s low side, with the B5819W flyback diode (D2) beside it.</span></a>
      <a class="xb-mk xb-pb" href="#tour-9" style="left:66.9%;top:40%" aria-label="9: coil current limit">9<span class="xb-pop"><b>Coil current limit (U4)</b> — a TPS2553 that limits the solenoid supply to about 1.09&nbsp;A and recovers by itself.</span></a>
      <a class="xb-mk xb-pb" href="#tour-10" style="left:60%;top:5%" aria-label="10: trigger transistor">10<span class="xb-pop"><b>Trigger transistor (Q3)</b> — a BSS138 that pulls the trigger output to ground. Open drain: it needs a pull-up, on the controller or through SJ4.</span></a>
      <a class="xb-mk xb-pl" href="#tour-11" style="left:16%;top:86.4%" aria-label="11: link SJ1">11<span class="xb-pop"><b>Link SJ1 &ldquo;5V:GADGETEER&rdquo;</b> — closed as delivered: the board runs from J1 contact 2. Cut the trace between its pads when you power the board from J2.</span></a>
      <a class="xb-mk" href="#tour-12" style="left:58.3%;top:72%" aria-label="12: link SJ2">12<span class="xb-pop"><b>Link SJ2 &ldquo;5V:SERVO-HDR&rdquo;</b> — open as delivered. Bridge it to power the board from J2 contact 2, after cutting SJ1.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-13" style="left:17%;top:36.9%" aria-label="13: link SJ3">13<span class="xb-pop"><b>Link SJ3 &ldquo;ALARM:J1.6&rdquo;</b> — open as delivered. Bridge it to send the alarm output to J1 contact 6.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-14" style="left:88.3%;top:27%" aria-label="14: link SJ4">14<span class="xb-pop"><b>Link SJ4 &ldquo;PULLUP:10K&rdquo;</b> — open as delivered. Bridge it to pull the trigger output up to 3.3&nbsp;V through 10&nbsp;k&Omega;.</span></a>
      <a class="xb-mk xb-pb" href="#tour-15" style="left:35.4%;top:4%" aria-label="15: status lights">15<span class="xb-pop"><b>Status lights (D3, D4, D5)</b> — left to right PWR (green, 3.3&nbsp;V present), ALM (red) and ACT (amber), the last two set by your program.</span></a>
      <a class="xb-mk xb-pb" href="#tour-16" style="left:52%;top:15%" aria-label="16: supply protection">16<span class="xb-pop"><b>Supply protection</b> — the amber 5V OV light (D81) is here; the red 5V FAULT light (D83) is at the top left and the red REV light (D87) at the bottom left. The fuse, cut-off and blinker chips are on the back.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Ribbon socket (J1)</b> — Gadgeteer socket P to the Prime. Contact 3 is the trigger output, 6 the alarm (through SJ3), 7 the servo pulses, 2 the 5&nbsp;V supply (through SJ1). <i>See the pinout.</i></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Servo lead (J2)</b> — the BLTouch-style 3-wire input. From left to right S, 5V, G, the reverse of the printing. Takes a 2.54&nbsp;mm or 2.0&nbsp;mm connector. Its 5&nbsp;V reaches the board only with SJ2 bridged.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Trigger output (J3)</b> — S (left) and G (right), the BLTouch-style 2-wire probe lead to an endstop or probe input. The same signal is on J1 contact 3.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Solenoid (J4)</b> — contact 1 (left) is the switched low side, contact 2 (right) the current-limited 5&nbsp;V.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Serial-wire pads (J5)</b> — not fitted. Solder a 5-way 2.54&nbsp;mm header to load the program: top to bottom GND, SWCLK, SWDIO, NRST, 3.3&nbsp;V.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Microcontroller (U1)</b> — an <a href="/images/extensions/bltouch-like-probe/datasheets/stm32g030.pdf">STM32G030F6P6</a>. It reads the pulses and the Hall sensor and drives the solenoid, the trigger, the alarm and two lights, as your program decides.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Hall sensor (U2)</b> — a <a href="/images/extensions/bltouch-like-probe/datasheets/drv5055.pdf">DRV5055A2</a> linear sensor. Mount the board so the magnet on the plunger moves over this part.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Solenoid switch (Q1)</b> — an <a href="https://assets.smoothieware.org/datasheets/9c60d0b6c1ddc760/ao3400a.pdf">AO3400A</a> MOSFET on the solenoid&rsquo;s low side, with the B5819W flyback diode (D2) beside it.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Coil current limit (U4)</b> — a <a href="/images/extensions/bltouch-like-probe/datasheets/tps2553.pdf">TPS2553</a> that limits the solenoid supply to about 1.09&nbsp;A and recovers by itself.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Trigger transistor (Q3)</b> — a <a href="https://assets.smoothieware.org/datasheets/e12090e28c1734d0/bss138.pdf">BSS138</a> that pulls the trigger output to ground. Open drain: it needs a pull-up, on the controller or through SJ4.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Link SJ1 &ldquo;5V:GADGETEER&rdquo;</b> — closed as delivered: the board runs from J1 contact 2. Cut the trace between its pads when you power the board from J2.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Link SJ2 &ldquo;5V:SERVO-HDR&rdquo;</b> — open as delivered. Bridge it to power the board from J2 contact 2, after cutting SJ1.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Link SJ3 &ldquo;ALARM:J1.6&rdquo;</b> — open as delivered. Bridge it to send the alarm output to J1 contact 6.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Link SJ4 &ldquo;PULLUP:10K&rdquo;</b> — open as delivered. Bridge it to pull the trigger output up to 3.3&nbsp;V through 10&nbsp;k&Omega;.</div></li>
    <li id="tour-15"><span class="xb-n">15</span><div><b>Status lights (D3, D4, D5)</b> — left to right PWR (green, 3.3&nbsp;V present), ALM (red) and ACT (amber), the last two set by your program.</div></li>
    <li id="tour-16"><span class="xb-n">16</span><div><b>Supply protection</b> — the amber 5V OV light (D81) is here; the red 5V FAULT light (D83) is at the top left and the red REV light (D87) at the bottom left. The fuse, cut-off and blinker chips are on the back.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### J1: ribbon socket, and where it lands on the Prime {#pinout-j1}

Contact 1 is the lower contact of the column farther from the board edge (marked 1 on the board); odd contacts are in that column, even contacts in the column along the edge. The ribbon connects contact n of J1 to contact n of the Prime header.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>On this board</th><th>Prime G_C (J34)</th><th>Prime G_D (J35)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Not connected</td><td>3.3&nbsp;V</td><td>3.3&nbsp;V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span> supply in, through SJ1 (closed)</td><td>5&nbsp;V, shared by all headers</td><td>5&nbsp;V, shared by all headers</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">TRIGGER</span> open-drain output</td><td>PD14</td><td>PE7</td></tr>
    <tr><td>4, 5</td><td>Not connected</td><td>PD12, PD10</td><td>PD8, PB11</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-stat">ALARM</span> output, through SJ3 (open)</td><td>PI5</td><td>PE9</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">PULSES</span> servo command input</td><td>PI6, <b>PWM2_2</b></td><td>PE11, <b>PWM1_2</b></td></tr>
    <tr><td>8, 9</td><td>Not connected</td><td>PI7, PI2</td><td>PE13, PE14</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td><td>Ground</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Pin names from the Smoothieware V2 pin list (`pins.md`) and its PWM driver: PWM2 is timer 8 on PI5, PI6, PI7 and PI2, PWM1 is timer 1 on PE9, PE11, PE13 and PE14. Other Prime headers have no PWM output on contact 7.

### J2, J3, J4 and J5 {#pinout-j2}

Contacts are listed left to right as seen in the tour.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Connector</th><th>Left to right</th><th>BLTouch lead colour</th></tr></thead>
  <tbody>
    <tr><td>J2 servo lead</td><td><span class="xb-pill xb-p-sig">S</span> pulses (contact 3), <span class="xb-pill xb-p-5v">5V</span> through SJ2 (contact 2), <span class="xb-pill xb-p-gnd">G</span> (contact 1)</td><td>orange, red, brown</td></tr>
    <tr><td>J3 trigger output</td><td><span class="xb-pill xb-p-sig">S</span> trigger (contact 1), <span class="xb-pill xb-p-gnd">G</span> (contact 2)</td><td>white, black</td></tr>
    <tr><td>J4 solenoid</td><td>switched low side (contact 1), <span class="xb-pill xb-p-5v">5 V</span> limited supply (contact 2)</td><td>—</td></tr>
    <tr><td>J5 serial wire (top to bottom)</td><td><span class="xb-pill xb-p-gnd">GND</span>, SWCLK, SWDIO, NRST, <span class="xb-pill xb-p-3v3">3.3 V</span></td><td>—</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

J1 contact 7 and J2 contact 3 are the same signal: drive only one of them. J1 contact 3 and J3 contact 1 are the same output.

### Solder links {#links}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Printed</th><th>What it does</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>SJ1</td><td>5V:GADGETEER</td><td>Connects J1 contact 2 to the board&rsquo;s 5&nbsp;V input</td><td>Closed (cut the trace to open)</td></tr>
    <tr><td>SJ2</td><td>5V:SERVO-HDR</td><td>Connects J2 contact 2 to the board&rsquo;s 5&nbsp;V input</td><td>Open</td></tr>
    <tr><td>SJ3</td><td>ALARM:J1.6</td><td>Sends the alarm output to J1 contact 6</td><td>Open</td></tr>
    <tr><td>SJ4</td><td>PULLUP:10K</td><td>10&nbsp;k&Omega; pull-up from the trigger output to 3.3&nbsp;V</td><td>Open</td></tr>
    <tr><td>JP1, JP2, JP3</td><td>—</td><td>Cut to turn the ACT, ALM and PWR lights off</td><td>Closed</td></tr>
    <tr><td>JP80, JP81, JP82</td><td>CUT TO DISABLE</td><td>Cut to turn the over-voltage, fuse-fault and reverse lights off</td><td>Closed</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>This board</b><span>With a program loaded into its microcontroller through J5.</span></div>
  <div class="xb-card"><b>A 5 V push-pull solenoid</b><span>With a plunger, a return spring and a small magnet on the plunger, drawing no more than about 1&nbsp;A.</span></div>
  <div class="xb-card"><b>A mount</b><span>Holds the solenoid, the probe pin and the board so the magnet travels over the Hall sensor U2.</span></div>
  <div class="xb-card"><b>Cables</b><span>A 10-way 1.27&nbsp;mm ribbon with IDC plugs for the Prime, or a BLTouch-style 3-wire and 2-wire lead set; a 2-wire lead for 5&nbsp;V power.</span></div>
  <div class="xb-card"><b>A serial-wire programmer</b><span>Any STM32 SWD probe, and a 5-way 2.54&nbsp;mm header for J5.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

The figure shows everything for the first two configuration examples: the 24&nbsp;V supply, the Prime, the ribbon cable, the 5&nbsp;V feed for the solenoid, the solenoid and where its magnet goes.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Full wiring">
  <svg viewBox="0 0 1200 1000" role="img" aria-labelledby="xb-blt-full-t"><title id="xb-blt-full-t">Full wiring: a 24 volt supply feeds the Prime VMOT input; a ribbon cable joins Prime header G_C to the probe board J1; the Prime 5 V OUT terminal feeds the probe board J2 5V and G contacts; a 5 volt solenoid plugs into J4; the plunger magnet sits over the Hall sensor U2.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="10" width="464" height="464"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="10" y="690" width="460" height="248"/><image href="/images/extensions/bltouch-like-probe/v18/bltouch-like-probe-diagram.png" x="640" y="330" width="384" height="288"/><image href="/images/extensions/bltouch-like-probe/push-pull-solenoid-5v-generic.png" x="940" y="700" width="256" height="120"/><path d="M231.7 159.5 H560 V505.8 H679.0" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M231.7 159.5 H560 V505.8 H679.0" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><circle cx="231.7" cy="159.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="679.0" cy="505.8" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M99.7 322.1 V640 H911.1 V578.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M99.7 322.1 V640 H911.1 V578.0" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><circle cx="99.7" cy="322.1" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="911.1" cy="578.0" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><path d="M113.7 322.1 V652 H931.4 V578.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M113.7 322.1 V652 H931.4 V578.0" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="113.7" cy="322.1" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="931.4" cy="578.0" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><path d="M964.6 580.8 V670 H900 V796.0 H953.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M964.6 580.8 V670 H900 V796.0 H953.6" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="964.6" cy="580.8" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="953.6" cy="796.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M984.9 580.8 V682 H914 V806.4 H953.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M984.9 580.8 V682 H914 V806.4 H953.6" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><circle cx="984.9" cy="580.8" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="953.6" cy="806.4" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><path d="M274.0 906.8 V960 H520 V223.1 H430.5" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M274.0 906.8 V960 H520 V223.1 H430.5" fill="none" stroke="#ffd75f" stroke-width="4" stroke-linejoin="round"/><circle cx="274.0" cy="906.8" r="5" fill="#ffd75f" stroke="#0d0f12" stroke-width="1.5"/><circle cx="430.5" cy="223.1" r="5" fill="#ffd75f" stroke="#0d0f12" stroke-width="1.5"/><path d="M160.0 906.8 V972 H532 V248.7 H430.3" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M160.0 906.8 V972 H532 V248.7 H430.3" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="160.0" cy="906.8" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="430.3" cy="248.7" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="807.8" cy="497.8" r="16" fill="none" stroke="#ffcc33" stroke-width="3"/><path d="M819.8 509.8 L1156.4 746.0" stroke="#ffcc33" stroke-width="2" stroke-dasharray="6 5" fill="none"/><text x="240" y="498" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="600" y="150" font-size="15" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon cable: G_C (J34) to J1</text><text x="126" y="300" font-size="15" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5 V OUT (J43)</text><text x="150" y="628" font-size="15" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5 V OUT: + to J2 5V, &#8722; to J2 G</text><text x="548" y="215" font-size="15" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">VMOT (J9)</text><text x="240" y="682" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V supply (typical unit)</text><text x="560" y="952" font-size="15" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">24 V: + yellow, &#8722; grey, to VMOT</text><text x="832" y="322" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">BLTouch-like probe</text><text x="1110" y="680" font-size="15" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">5 V solenoid on J4</text><text x="1068" y="850" font-size="15" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">magnet over Hall sensor U2</text><circle cx="677.8" cy="578.6" r="13" fill="none" stroke="#ffcc33" stroke-width="3"/><circle cx="863.8" cy="517.8" r="13" fill="none" stroke="#ffcc33" stroke-width="3"/><text x="600" y="730" font-size="15" text-anchor="start" fill="#ffcc33" stroke="#0d0f12" stroke-width="4" paint-order="stroke">on the probe board: cut SJ1, bridge SJ2</text></svg>
  </div>
  <figcaption>Full wiring for examples 1 and 2. The ribbon from header G_C carries the deploy and stow pulses (contact 7) and the probe trigger (contact 3). The solenoid is powered from the Prime&rsquo;s 5&nbsp;V OUT terminal through J2, because the Gadgeteer 5&nbsp;V contact is shared by all nine headers and is not meant for a solenoid: cut SJ1 and bridge SJ2 first. The plunger&rsquo;s magnet must move over the Hall sensor U2. Mains input of the supply not drawn. Drawings are illustrations: the supply and solenoid are typical units, not specific models.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Load the probe program</h3>
    <p>Solder a 5-way header to J5 and load your program with an SWD probe, powering the board from the probe&rsquo;s 3.3&nbsp;V or from J2. The examples below assume it follows the BLTouch pulse table: 647&nbsp;&micro;s deploys, 1473&nbsp;&micro;s stows, 1162&nbsp;&micro;s clears an alarm.</p>
  </li>
  <li class="xb-step">
    <h3>Set the links</h3>
    <p>For a solenoid, cut the trace of SJ1 and bridge SJ2, so the board draws from the 5&nbsp;V lead on J2 instead of the shared Gadgeteer 5&nbsp;V. Bridge SJ3 if you want the alarm on the ribbon, SJ4 if your controller input has no pull-up.</p>
  </li>
  <li class="xb-step">
    <h3>Wire it</h3>
    <p>With everything off: ribbon from Prime header G_C (J34) to J1; Prime 5V OUT (J43) + to J2 5V, &minus; to J2 G (middle and right contacts); solenoid to J4. Fit the solenoid so the plunger magnet passes over U2.</p>
  </li>
  <li class="xb-step">
    <h3>Check on the bench</h3>
    <p>Power up with the probe clear of the bed. PWR lights green; no red light. Send <code>M280</code> and <code>M281</code> and watch the pin go down and up, then press the pin by hand and check that <code>M119</code> or a <code>G30</code> in the air reports the trigger, before any probing move over the bed.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Smoothieware sends the pulses with the [Switch module](/switch) on a hardware PWM pin and reads the trigger with the [Z-probe module](/zprobe). Each example below was checked against the Smoothieware source; the probe&rsquo;s reaction to each pulse is set by the program in its microcontroller.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Deploy and stow by command, probe with <code>G30</code>, all on one ribbon (V2)</td><td>Switch, Z-probe</td><td><a href="#config-v2">1</a></td></tr>
    <tr><td>Deploy and stow by itself around bed levelling (V2)</td><td>Cartesian grid levelling</td><td><a href="#config-grid">2</a></td></tr>
    <tr><td>The trigger on the Z minimum endstop input (V2)</td><td>Z-probe</td><td><a href="#config-zmin">3</a></td></tr>
    <tr><td>Pause the job when the probe reports an alarm (V2)</td><td>Switch with an input pin</td><td><a href="#config-alarm">4</a></td></tr>
    <tr><td>Use it on a Smoothieboard V1 (V1)</td><td>Switch, Z-probe, rectangular grid</td><td><a href="#config-v1">5</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### 1. Deploy, stow and probe over one ribbon (Switch and Z-probe modules) {#config-v2}

<span class="xb-pill">V2</span> Wiring: the full wiring figure in [Get started](#get-started). The pulses come out of G_C contact 7 (PWM2_2), the trigger comes back on G_C contact 3 (PD14).

```ini
[pwm2]
frequency = 50                      # 20 ms servo period; applies to all four PWM2 outputs (G_C contacts 6 to 9)

[switch]
probe_servo.enable = true
probe_servo.input_on_command = M280
probe_servo.input_off_command = M281
probe_servo.output_pin = PWM2_2     # G_C contact 7 (PI6)
probe_servo.output_type = hwpwm
probe_servo.startup_state = false  # start stowed
probe_servo.default_on_value = 3.235  # M280 with no value: 3.235 % of 20 ms = 647 us, deploy
probe_servo.startup_value = 7.365     # at power-up and on M281: 1473 us, stow

[zprobe]
enable = true
probe_pin = PD14^                   # G_C contact 3; ^ turns on the pin's pull-up (or bridge SJ4)
slow_feedrate = 5                   # mm/s
fast_feedrate = 100                 # mm/s
probe_height = 5                    # mm
max_travel = 200                    # mm
```

`hwpwm` takes a duty cycle in percent, so `S` values are percentages of the 20&nbsp;ms period; `P` gives the pulse width in microseconds directly. If your probe program reports contact by pulling the output low, add `!` to the pin (`PD14^!`).

On G_D instead of G_C: `output_pin = PWM1_2` (G_D contact 7, PE11), a `[pwm1]` section with `frequency = 50`, and `probe_pin = PE7^` (G_D contact 3). PWM1 then runs at 50&nbsp;Hz for all its outputs, so it cannot also drive a laser.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>Pulse sent</th><th>BLTouch meaning</th></tr></thead>
  <tbody>
    <tr><td><code>M280</code></td><td>647&nbsp;&micro;s</td><td>Push-pin down (deploy)</td></tr>
    <tr><td><code>M281</code></td><td>1473&nbsp;&micro;s</td><td>Push-pin up (stow)</td></tr>
    <tr><td><code>M280 P1162</code></td><td>1162&nbsp;&micro;s</td><td>Alarm release</td></tr>
    <tr><td><code>M280 P1782</code></td><td>1782&nbsp;&micro;s</td><td>Self-test</td></tr>
    <tr><td><code>M280 P2194</code></td><td>2194&nbsp;&micro;s</td><td>Alarm release and push-pin up</td></tr>
    <tr><td><code>G30</code></td><td>—</td><td>Probe down until the trigger, report the height</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The pulse widths are those of the BLTouch Smart V3.1 manual; the output keeps repeating the last pulse every 20&nbsp;ms until the next command. Deploy with `M280` before a lone `G30`, and stow with `M281` afterwards.

### 2. Deploy and stow around bed levelling (Cartesian grid levelling strategy) {#config-grid}

<span class="xb-pill">V2</span> Wiring and the `[pwm2]`, `[switch]` and `[zprobe]` sections as in example 1. Add `leveling = cartesian grid` to `[zprobe]`, then:

```ini
[cartesian grid leveling strategy]
x_size = 200                 # bed size in X, mm
y_size = 200                 # bed size in Y, mm
grid_x_size = 7              # 7 x 7 points
grid_y_size = 7
do_home = true
probe_offsets = 0,25,0       # probe tip position relative to the nozzle, X,Y,Z in mm: measure yours
initial_height = 10
before_probe_gcode = M280    # deploy before probing
after_probe_gcode = M281     # stow afterwards
```

`G32` homes, sends `M280`, probes the grid, then sends `M281`; `G29` does the same for a flatness check. `M374` saves the grid. The two settings are read only by this strategy; `G30` does not use them.

### 3. Trigger on the Z minimum endstop input (Z-probe module) {#config-zmin}

<span class="xb-pill">V2</span> The trigger travels on its own 2-wire lead from J3 to the Prime&rsquo;s ZMIN connector, where a Z switch would normally go, as on a BLTouch harness. The ribbon still carries the pulses.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Probe on the Z minimum input">
  <svg viewBox="0 0 1200 540" role="img" aria-labelledby="xb-blt-zmin-t"><title id="xb-blt-zmin-t">Probe output to the Z minimum endstop input: probe board J3 signal to the Prime ZMIN connector contact 3, J3 ground to ZMIN contact 2; the ribbon from G_C to J1 still carries the deploy and stow pulses.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="40" width="464" height="464"/><image href="/images/extensions/bltouch-like-probe/v18/bltouch-like-probe-diagram.png" x="640" y="170" width="384" height="288"/><path d="M231.7 189.5 H560 V345.8 H679.0" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M231.7 189.5 H560 V345.8 H679.0" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><circle cx="231.7" cy="189.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="679.0" cy="345.8" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M921.0 209.5 V22 H213.6 V72.3" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M921.0 209.5 V22 H213.6 V72.3" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><circle cx="921.0" cy="209.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="213.6" cy="72.3" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M941.3 209.5 V32 H223.7 V72.3" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M941.3 209.5 V32 H223.7 V72.3" fill="none" stroke="#939393" stroke-width="4" stroke-linejoin="round"/><circle cx="941.3" cy="209.5" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><circle cx="223.7" cy="72.3" r="5" fill="#939393" stroke="#0d0f12" stroke-width="1.5"/><text x="240" y="528" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="555" y="270" font-size="15" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon:</text><text x="555" y="290" font-size="15" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">G_C (J34) to J1</text><text x="600" y="60" font-size="15" text-anchor="start" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">J3 S to ZMIN contact 3, J3 G to ZMIN contact 2 (GND)</text><text x="832" y="490" font-size="17" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">BLTouch-like probe</text><text x="832" y="514" font-size="15" text-anchor="middle" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">solenoid and its 5 V feed as in the full wiring</text></svg>
  </div>
  <figcaption>Example 3: the trigger goes to the Prime&rsquo;s ZMIN endstop connector (J28) through J3, the place a Z switch would normally use, and the ribbon from G_C still carries the pulses. Leave ZMIN contact 1 unconnected. The solenoid and its 5&nbsp;V feed are wired as in the full wiring figure.</figcaption>
</figure>
{:/nomarkdown}

```ini
[zprobe]
enable = true
probe_pin = PI0^             # ZMIN connector (J28), contact 3; add ! if your program pulls low on contact
slow_feedrate = 5
fast_feedrate = 100
probe_height = 5
max_travel = 200
```

Set `minz.enable = false` in `[endstops]` so the endstop module does not also claim PI0, and home Z another way (to a maximum switch, or with the probe). The `[pwm2]` and `[switch]` sections are as in example 1.

### 4. Pause the job on an alarm (Switch module with an input pin) {#config-alarm}

<span class="xb-pill">V2</span> Bridge SJ3 so the alarm output reaches J1 contact 6, which is G_C contact 6 (PI5) on the ribbon; wiring otherwise as in the full wiring figure. Your probe program decides when the alarm is raised and its polarity; this example assumes it drives the line high on an alarm.

```ini
[switch]
probe_alarm.enable = true
probe_alarm.input_pin = PI5            # G_C contact 6, SJ3 bridged; add ! if your program drives it low on an alarm
probe_alarm.input_pin_behavior = momentary
probe_alarm.output_on_command = suspend  # pause the job being played
```

PI5 is also the PWM2_1 output, but only PWM2_2 is used in example 1, so PI5 is free as an input. `resume` continues the job after you clear the alarm with `M280 P1162`.

### 5. Smoothieboard V1 (Switch, Z-probe and rectangular grid) {#config-v1}

<span class="xb-pill">V1</span> A Smoothieboard V1 has no Gadgeteer header, so wire the board like a BLTouch: the 3-wire lead on J2, the 2-wire lead on J3. J2 contacts left to right: S to a free hardware PWM pin (on 3- and 4-driver boards, 1.23 is free; see [PWM-capable pins](/pwm-capable)), 5V to a 5&nbsp;V supply that can carry the solenoid current, G to its ground and the board ground. J3: S to the Z minimum endstop signal (1.28), G to that header&rsquo;s ground. Cut SJ1 and bridge SJ2.

```
switch.probe_servo.enable               true
switch.probe_servo.input_on_command     M280
switch.probe_servo.input_off_command    M281
switch.probe_servo.output_pin           1.23
switch.probe_servo.output_type          hwpwm
switch.probe_servo.pwm_period_ms        20       # 50 Hz, the default
switch.probe_servo.default_on_value     3.235    # M280: 647 us, deploy
switch.probe_servo.startup_value        7.365    # power-up and M281: 1473 us, stow

gamma_min_endstop                       nc       # free 1.28 for the probe
zprobe.enable                           true
zprobe.probe_pin                        1.28^    # Z minimum endstop header; 1.28^! if your program pulls low on contact
zprobe.slow_feedrate                    5
zprobe.fast_feedrate                    100
zprobe.probe_height                     5

leveling-strategy.rectangular-grid.enable              true
leveling-strategy.rectangular-grid.before_probe_gcode  M280
leveling-strategy.rectangular-grid.after_probe_gcode   M281
```

V1 configuration values cannot contain spaces, which is why the grid settings use the bare `M280` and `M281` and the deploy and stow pulse widths live in the switch settings. Add the other rectangular-grid settings (size, grid points, offsets) as on the [Z-probe](/zprobe) page.

### Good to know

- The pulses are 3.3&nbsp;V logic on both the Prime and the V1; the board&rsquo;s input expects that level.
- One `[pwm2]` frequency serves all four PWM2 outputs: any other device on G_C contacts 6, 8 or 9 then also runs at 50&nbsp;Hz.
- The Gadgeteer 5&nbsp;V contact of the Prime comes from one MT9700 current-limited switch shared by all nine headers. It is fine for the board&rsquo;s logic and lights, not for a solenoid: use the J2 feed.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Block diagram">
  <svg viewBox="0 0 1000 470" role="img" aria-labelledby="xb-blt-how-t"><title id="xb-blt-how-t">Block diagram. Power: J1 contact 2 through SJ1, or J2 contact 2 through SJ2, then the reverse-polarity transistor, the electronic fuse with its over-voltage cut-off, and the blocking switch to the 5 volt rail. The 5 volt rail feeds the 3.3 volt regulator and, through the coil current limiter, the solenoid on J4, switched by Q1. Signals: the command on J1 contact 7 or J2 contact 3 enters the microcontroller, which reads the Hall sensor and drives the probe output transistor to J3 and J1 contact 3, the alarm to J1 contact 6 through SJ3, and two lights.</title>
  <g font-size="14" text-anchor="middle" fill="#eaeaea">
    <rect x="10" y="30" width="150" height="56" rx="8" fill="#1f2226" stroke="#ff9f43"/><text x="85" y="54">J1.2 via SJ1</text><text x="85" y="74">J2.2 via SJ2</text>
    <rect x="200" y="30" width="150" height="56" rx="8" fill="#292929" stroke="#ff9f43"/><text x="275" y="54">Q2 reverse</text><text x="275" y="74">D87 blinks if reversed</text>
    <rect x="390" y="30" width="190" height="56" rx="8" fill="#292929" stroke="#ff9f43"/><text x="485" y="54">U81 fuse 1.5 A, U80</text><text x="485" y="74">cut-off above 5.4 V</text>
    <rect x="620" y="30" width="150" height="56" rx="8" fill="#292929" stroke="#ff9f43"/><text x="695" y="54">U380 blocks</text><text x="695" y="74">back-feed</text>
    <rect x="810" y="30" width="180" height="56" rx="8" fill="#292929" stroke="#ff9f43"/><text x="900" y="62" font-weight="700">5 V rail</text>
    <rect x="810" y="140" width="180" height="56" rx="8" fill="#292929" stroke="#ff9f43"/><text x="900" y="164">U4 coil limit</text><text x="900" y="184">about 1.09 A</text>
    <rect x="810" y="250" width="180" height="56" rx="8" fill="#1f2226" stroke="#ff9f43"/><text x="900" y="274">J4 solenoid</text><text x="900" y="294">switched by Q1</text>
    <rect x="620" y="140" width="150" height="56" rx="8" fill="#292929" stroke="#ff5d5d"/><text x="695" y="164">U3 3.3 V</text><text x="695" y="184">regulator</text>
    <rect x="390" y="230" width="190" height="96" rx="8" fill="#292929" stroke="#6fe08a"/><text x="485" y="262" font-weight="700">U1 STM32G030</text><text x="485" y="284">your program</text><text x="485" y="306">decodes, drives, reads</text>
    <rect x="620" y="250" width="150" height="56" rx="8" fill="#292929" stroke="#5fb3ff"/><text x="695" y="274">U2 Hall sensor</text><text x="695" y="294">plunger magnet</text>
    <rect x="10" y="250" width="190" height="56" rx="8" fill="#1f2226" stroke="#5fb3ff"/><text x="105" y="274">command in</text><text x="105" y="294">J1.7 or J2.3</text>
    <rect x="10" y="380" width="190" height="56" rx="8" fill="#1f2226" stroke="#5fb3ff"/><text x="105" y="404">trigger out (Q3)</text><text x="105" y="424">J3 and J1.3</text>
    <rect x="250" y="380" width="190" height="56" rx="8" fill="#1f2226" stroke="#b58cff"/><text x="345" y="404">alarm out</text><text x="345" y="424">J1.6 via SJ3</text>
    <rect x="490" y="380" width="190" height="56" rx="8" fill="#1f2226" stroke="#b58cff"/><text x="585" y="404">lights</text><text x="585" y="424">ALM (D4), ACT (D5)</text>
  </g>
  <g stroke-width="3" fill="none">
    <path d="M160 58H200M350 58H390M580 58H620M770 58H810" stroke="#ff9f43"/>
    <path d="M900 86V140M900 196V250" stroke="#ff9f43"/>
    <path d="M840 86V112H695V140" stroke="#ff9f43"/>
    <path d="M695 196V218H485V230" stroke="#ff5d5d"/>
    <path d="M580 278H620" stroke="#5fb3ff"/>
    <path d="M200 278H390" stroke="#5fb3ff"/>
    <path d="M440 326V352H105V380" stroke="#5fb3ff"/><path d="M440 352H345V380M530 326V380" stroke="#b58cff"/>
    <path d="M560 240H790V292H810" stroke="#5fb3ff" stroke-dasharray="6 5"/>
  </g>
  </svg>
  </div>
  <figcaption>Inside the board. Orange: 5&nbsp;V power path, red: 3.3&nbsp;V, blue: command, Hall and solenoid switching, violet: outputs to the controller and the lights. What happens between the command and the outputs is set by the program loaded into U1.</figcaption>
</figure>
{:/nomarkdown}

The 5&nbsp;V input (from J1 through SJ1, or from J2 through SJ2) passes a reverse-polarity transistor, then a <a href="/images/extensions/bltouch-like-probe/datasheets/tps2596.pdf">TPS259631</a> electronic fuse that a <a href="/images/extensions/bltouch-like-probe/datasheets/tps3700.pdf">TPS3700</a> switches off above about 5.4&nbsp;V, then an <a href="/images/extensions/bltouch-like-probe/datasheets/lm66200.pdf">LM66200</a> that stops current flowing back out. From that 5&nbsp;V rail, an <a href="/images/extensions/bltouch-like-probe/datasheets/ap2112.pdf">AP2112K-3.3</a> makes 3.3&nbsp;V for the microcontroller and the Hall sensor, and a <a href="/images/extensions/bltouch-like-probe/datasheets/tps2553.pdf">TPS2553</a> feeds the solenoid with its current limited to about 1.09&nbsp;A. The microcontroller switches the solenoid&rsquo;s low side with Q1, reads the plunger position from the <a href="/images/extensions/bltouch-like-probe/datasheets/drv5055.pdf">DRV5055A2</a> (its output rises or falls with the magnet&rsquo;s field, 30&nbsp;mV per millitesla at 3.3&nbsp;V), and pulls the trigger output low through Q3. The command, trigger and alarm lines pass a <a href="/images/extensions/bltouch-like-probe/datasheets/tpd4e1u06.pdf">TPD4E1U06</a> ESD protector at J1.

### What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-green"></span>PWR (D3)</th><th><span class="xb-led xb-led-red"></span>ALM (D4)</th><th><span class="xb-led xb-led-amber"></span>ACT (D5)</th><th><span class="xb-led xb-led-amber"></span>5V OV (D81)</th><th><span class="xb-led xb-led-red"></span>5V FAULT (D83)</th><th><span class="xb-led xb-led-red"></span>REV (D87)</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Top row, left</td><td>Top row, middle</td><td>Top row, right</td><td>Top, beside &ldquo;5V OV&rdquo;</td><td>Top left</td><td>Bottom left</td></tr>
    <tr><td>Lit means</td><td>3.3&nbsp;V present</td><td>Alarm, as set by your program</td><td>Activity, as set by your program</td><td>Input above about 5.4&nbsp;V, supply cut</td><td>Electronic fuse tripped (over 1.5&nbsp;A or too hot); it retries by itself</td><td>Blinking: supply connected the wrong way round</td></tr>
    <tr><td>Turn it off</td><td>Cut JP3</td><td>Cut JP2</td><td>Cut JP1</td><td>Cut JP80</td><td>Cut JP81</td><td>Cut JP82</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>What you see</th><th>Likely cause</th><th>What to do</th></tr></thead>
  <tbody>
    <tr><td>No light at all</td><td>No 5&nbsp;V reaches the board: J2 feed with SJ2 still open, or SJ1 cut with only the ribbon connected</td><td>Check the <a href="#links">links</a> against the way you feed the board</td></tr>
    <tr><td>REV blinks</td><td>5&nbsp;V and ground swapped, usually a J2 lead plugged by its printing</td><td>Turn the lead round: left to right S, 5V, G</td></tr>
    <tr><td>5V FAULT lit or flickering when the solenoid moves</td><td>Solenoid draws more than the fuse allows, or the 5&nbsp;V feed sags</td><td>Use a solenoid under about 1&nbsp;A; feed it through J2, not the Gadgeteer 5&nbsp;V</td></tr>
    <tr><td>5V OV lit</td><td>Supply above about 5.4&nbsp;V</td><td>Use a regulated 5&nbsp;V supply</td></tr>
    <tr><td><code>M280</code> does nothing</td><td>No <code>[pwm2]</code> (or <code>[pwm1]</code>) section, or the ribbon is on a header without PWM on contact 7</td><td>Add the section; move the ribbon to G_C or G_D</td></tr>
    <tr><td>The pin moves but the trigger never reports</td><td>No pull-up on the trigger line, or wrong polarity</td><td>Add <code>^</code> to the pin or bridge SJ4; try <code>!</code></td></tr>
    <tr><td>The program cannot see the plunger</td><td>Magnet too far from U2 or the wrong pole facing it</td><td>Bring the magnet closer to U2 or turn it over</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/).

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="https://assets.smoothieware.org/images/extensions/bltouch-like-probe/bltouch-like-probe-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="https://assets.smoothieware.org/images/extensions/bltouch-like-probe/bltouch-like-probe-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and footprint</td></tr>
    <tr><td><a href="/images/extensions/bltouch-like-probe/v18/bltouch-like-probe-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page, at full resolution</td></tr>
    <tr><td><a href="#datasheets">Datasheets</a></td><td>The nine chips on the board, below</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

For drilling a mounting plate or designing the probe body. Positions are hole centres, in millimetres, measured from the top-left corner with the board seen from the component side. The Hall sensor U2 sits at 20.0, 20.0 on the component side; the magnet must pass over it.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-blt-mount-mount-t">
  <title id="xb-blt-mount-mount-t">Mounting drawing of the BLTouch-like probe, component side: outline 46 by 34 millimetres with 2 mounting holes and 4 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="250.0" y="78.0" width="460.0" height="340.0" rx="10.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M250.0 56H710.0"/><path d="M250.0 50V62"/><path d="M710.0 50V62"/><path d="M736.0 78.0V418.0"/><path d="M730.0 78.0h12"/><path d="M730.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">46</text>
  <text x="748.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">34</text>
  <circle cx="250.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="238.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M192.0 104.0h30" fill="none"/><path d="M226.0 104.0l-8 -4v8z"/><path d="M192.0 104.0v30" fill="none"/><path d="M192.0 138.0l-4 -8h8z"/></g>
  <text x="230.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="188.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="350.0" cy="178.0" r="16.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M330.0 178.0h40.0M350.0 158.0v40.0" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="334.0" y="214.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  10.00, 10.00</text>
  <circle cx="550.0" cy="178.0" r="16.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M530.0 178.0h40.0M550.0 158.0v40.0" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="566.0" y="214.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  30.00, 10.00</text>
  <circle cx="280.0" cy="108.0" r="12.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="330.0" cy="108.0" r="12.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="626.5" cy="171.3" r="12.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="681.0" cy="327.2" r="12.5" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="479.4" y="357.7" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 46 × 34&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>10.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>30.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>3.00</td><td>3.00</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>8.00</td><td>3.00</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>37.65</td><td>9.33</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>43.10</td><td>24.92</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Every figure is a design value, a value calculated from the design, or a value from a part&rsquo;s datasheet, as the last column says. A dash means the figure does not apply.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage</td><td>J1 contact 2 or J2 contact 2</td><td>—</td><td>5.0&nbsp;V</td><td>5.35 to 5.45&nbsp;V</td><td>Upper: over-voltage cut-off, calculated from the TPS3700 400&nbsp;mV threshold (396 to 404&nbsp;mV) and the 125&nbsp;k&Omega; / 10&nbsp;k&Omega; divider; restarts below about 5.33&nbsp;V</td></tr>
    <tr><td>Second over-voltage limit</td><td>U81 TPS259631</td><td>—</td><td>5.88&nbsp;V</td><td>—</td><td>Calculated: 1.2&nbsp;V lockout threshold &times; (39&nbsp;k&Omega; + 10&nbsp;k&Omega;) / 10&nbsp;k&Omega;</td></tr>
    <tr><td>Input current limit</td><td>U81 TPS259631</td><td>—</td><td>1.51&nbsp;A</td><td>—</td><td>Calculated, datasheet equation 5 with 604&nbsp;&Omega;; automatic retry after a fault</td></tr>
    <tr><td>Solenoid current limit</td><td>U4 TPS2553, J4</td><td>1.01&nbsp;A</td><td>1.09&nbsp;A</td><td>1.17&nbsp;A</td><td>Calculated, datasheet equations 1 to 3 with 23.7&nbsp;k&Omega;</td></tr>
    <tr><td>3.3 V rail</td><td>U3 AP2112K-3.3</td><td>—</td><td>3.3&nbsp;V</td><td>600&nbsp;mA</td><td>Datasheet guaranteed output current</td></tr>
    <tr><td>Hall sensitivity</td><td>U2 DRV5055A2 at 3.3&nbsp;V</td><td>28.5&nbsp;mV/mT</td><td>30&nbsp;mV/mT</td><td>31.5&nbsp;mV/mT</td><td>Datasheet, 25&nbsp;&deg;C</td></tr>
    <tr><td>Command input</td><td>J1 contact 7, J2 contact 3</td><td>—</td><td>3.3&nbsp;V logic</td><td>—</td><td>Design: 1&nbsp;k&Omega; series, 100&nbsp;k&Omega; to ground, then the microcontroller pin</td></tr>
    <tr><td>Trigger output</td><td>J3 contact 1, J1 contact 3</td><td>—</td><td>Open drain</td><td>0.22&nbsp;A, 50&nbsp;V</td><td><a href="https://assets.smoothieware.org/datasheets/e12090e28c1734d0/bss138.pdf">BSS138</a> datasheet maximum; 100&nbsp;pF to ground; optional 10&nbsp;k&Omega; to 3.3&nbsp;V (SJ4)</td></tr>
    <tr><td>Gadgeteer 5 V available</td><td>Prime, all nine headers together</td><td>—</td><td>a few hundred mA</td><td>—</td><td>Prime design: one MT9700 switch with a 21.5&nbsp;k&Omega; setting resistor, outside the range its datasheet characterises (1&nbsp;A at 6.8&nbsp;k&Omega;)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Part</th><th>Role</th><th>Limit</th><th>In this design</th></tr></thead>
  <tbody>
    <tr><td>Q1 <a href="https://assets.smoothieware.org/datasheets/9c60d0b6c1ddc760/ao3400a.pdf">AO3400A</a></td><td>Solenoid switch</td><td>30&nbsp;V, 5.7&nbsp;A</td><td>5&nbsp;V, at most about 1.17&nbsp;A</td></tr>
    <tr><td>D2 B5819W</td><td>Flyback diode</td><td>40&nbsp;V, 1&nbsp;A</td><td>Carries the coil current for a moment at switch-off</td></tr>
    <tr><td>Q3 <a href="https://assets.smoothieware.org/datasheets/e12090e28c1734d0/bss138.pdf">BSS138</a></td><td>Trigger output</td><td>50&nbsp;V, 0.22&nbsp;A</td><td>Pull-up current only</td></tr>
    <tr><td>D1 SMAJ5.0A</td><td>Supply surge clamp</td><td>5.0&nbsp;V stand-off</td><td>5&nbsp;V rail</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: compared with a BLTouch {#bltouch}

A BLTouch is a complete probe sold by ANTCLABS; this board is the electronics for a probe you build. It uses the same two-lead wiring and can follow the same pulse table, but only through the program you load. The BLTouch figures are from the [BLTouch Smart V3.1 manual](https://www.antclabs.com/_files/ugd/f5a1c8_d40d077cf5c24918bd25b6524f649f11.pdf) (ANTCLABS, 5 pages) and the [BLTouch product page](https://www.antclabs.com/bltouch-v3); this board&rsquo;s figures are from its design files and the datasheets below.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th></th><th>BLTouch Smart V3.1</th><th>This board</th></tr></thead>
  <tbody>
    <tr><td>What you get</td><td>A finished probe: case, push-pin, sensing, electronics and firmware</td><td>The electronics only; you add the solenoid, pin, magnet, body and the microcontroller program</td></tr>
    <tr><td>Pin actuation</td><td>Built-in electromagnet and push-pin, polycarbonate case and pin</td><td>Any 5&nbsp;V push-pull solenoid on J4, current limited to about 1.09&nbsp;A</td></tr>
    <tr><td>Sensing</td><td>Inside the case; the method is not described in the manual</td><td>DRV5055A2 linear Hall sensor on the board, read by the microcontroller</td></tr>
    <tr><td>Commands</td><td>Servo pulses: 647&nbsp;&micro;s deploy, 1162&nbsp;&micro;s alarm release, 1473&nbsp;&micro;s stow, 1782&nbsp;&micro;s self-test, 1884 to 2091&nbsp;&micro;s settings, 2194&nbsp;&micro;s alarm release and stow</td><td>Servo pulses into the microcontroller; their meaning is set by your program</td></tr>
    <tr><td>Supply</td><td>4.8 to 5.1&nbsp;V; 15&nbsp;mA, 300&nbsp;mA peak while the pin moves</td><td>5&nbsp;V; electronic fuse 1.5&nbsp;A, cut-off above about 5.4&nbsp;V, reverse-polarity protection; current set by your solenoid</td></tr>
    <tr><td>Trigger output</td><td>Open drain (default) or 5&nbsp;V logic, chosen by command; at most 5&nbsp;V, 300&nbsp;mA; pulse at least 10&nbsp;ms</td><td>Open drain (<a href="https://assets.smoothieware.org/datasheets/e12090e28c1734d0/bss138.pdf">BSS138</a>), optional 10&nbsp;k&Omega; pull-up to 3.3&nbsp;V; pulse length set by your program</td></tr>
    <tr><td>Wiring</td><td>3-wire lead brown GND, red 5&nbsp;V, orange signal; 2-wire lead black GND, white trigger; 150&nbsp;mm</td><td>Same split on J2 (S, 5V, G left to right) and J3 (S, G), or both on one 10-way ribbon to a Prime</td></tr>
    <tr><td>Indication</td><td>Blue and red light</td><td>Six lights: 3.3&nbsp;V, alarm, activity, over-voltage, fuse fault, reverse supply</td></tr>
    <tr><td>Alarm</td><td>Cleared by a 1162 or 2194&nbsp;&micro;s pulse; red light flashes on a 5&nbsp;V or ground wiring fault</td><td>Alarm light and an optional alarm line to J1 contact 6 (SJ3); behaviour set by your program</td></tr>
    <tr><td>Repeatability</td><td>About 0.005&nbsp;mm standard deviation, maker&rsquo;s figure</td><td>Depends on your mechanism; not specified</td></tr>
    <tr><td>Size and fixing</td><td>Body about 36&nbsp;mm tall, two &Oslash;3.2&nbsp;mm holes 18&nbsp;mm apart, 10&nbsp;g</td><td>Flat board 46&nbsp;&times;&nbsp;34&nbsp;mm, two M3 holes 20&nbsp;mm apart; size of the finished probe set by your solenoid and body</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

In short: wired to a controller, the two look the same (a servo lead in, a trigger lead out, the same commands in the configuration). Everything that makes a BLTouch accurate and safe, the pin mechanics, the sensing thresholds, the self-test and the alarm logic, is here your design and your program.

## Appendix: datasheets {#datasheets}

The first page of the datasheet of each chip on the board. Click a page to open the full datasheet, stored on this site.

{::nomarkdown}
<figure><a href="/images/extensions/bltouch-like-probe/datasheets/stm32g030.pdf"><img src="/images/extensions/bltouch-like-probe/datasheets/stm32g030-page1.png" alt="First page of the datasheet: STM32G030x6/x8 Arm Cortex-M0+ 32-bit MCU, up to 64 KB Flash, 8 KB RAM" loading="lazy" style="max-width:480px;width:100%;height:auto"></a><figcaption><a href="/images/extensions/bltouch-like-probe/datasheets/stm32g030.pdf">STM32G030x6/x8 Arm Cortex-M0+ 32-bit MCU, up to 64 KB Flash, 8 KB RAM</a> — STMicroelectronics, 100 pages. On this board: U1 microcontroller.</figcaption></figure>
<figure><a href="/images/extensions/bltouch-like-probe/datasheets/drv5055.pdf"><img src="/images/extensions/bltouch-like-probe/datasheets/drv5055-page1.png" alt="First page of the datasheet: DRV5055 Ratiometric Linear Hall Effect Sensor (Rev. C)" loading="lazy" style="max-width:480px;width:100%;height:auto"></a><figcaption><a href="/images/extensions/bltouch-like-probe/datasheets/drv5055.pdf">DRV5055 Ratiometric Linear Hall Effect Sensor (Rev. C)</a> — Texas Instruments, 35 pages. On this board: U2 Hall sensor.</figcaption></figure>
<figure><a href="/images/extensions/bltouch-like-probe/datasheets/tps2553.pdf"><img src="/images/extensions/bltouch-like-probe/datasheets/tps2553-page1.png" alt="First page of the datasheet: TPS255xx Precision Adjustable Current-Limited Power-Distribution Switches (Rev. G)" loading="lazy" style="max-width:480px;width:100%;height:auto"></a><figcaption><a href="/images/extensions/bltouch-like-probe/datasheets/tps2553.pdf">TPS255xx Precision Adjustable Current-Limited Power-Distribution Switches (Rev. G)</a> — Texas Instruments, 46 pages. On this board: U4 coil current limit.</figcaption></figure>
<figure><a href="/images/extensions/bltouch-like-probe/datasheets/tps2596.pdf"><img src="/images/extensions/bltouch-like-probe/datasheets/tps2596-page1.png" alt="First page of the datasheet: TPS2596 2.7 to 19 V, 0.125 to 2 A, 89 m&Omega; eFuse (Rev. A), covers the TPS259631" loading="lazy" style="max-width:480px;width:100%;height:auto"></a><figcaption><a href="/images/extensions/bltouch-like-probe/datasheets/tps2596.pdf">TPS2596 2.7 to 19 V, 0.125 to 2 A, 89 m&Omega; eFuse (Rev. A), covers the TPS259631</a> — Texas Instruments, 47 pages. On this board: U81 electronic fuse.</figcaption></figure>
<figure><a href="/images/extensions/bltouch-like-probe/datasheets/tps3700.pdf"><img src="/images/extensions/bltouch-like-probe/datasheets/tps3700-page1.png" alt="First page of the datasheet: TPS3700 High-voltage (18 V) window voltage detector (Rev. G)" loading="lazy" style="max-width:480px;width:100%;height:auto"></a><figcaption><a href="/images/extensions/bltouch-like-probe/datasheets/tps3700.pdf">TPS3700 High-voltage (18 V) window voltage detector (Rev. G)</a> — Texas Instruments, 27 pages. On this board: U80 over-voltage cut-off.</figcaption></figure>
<figure><a href="/images/extensions/bltouch-like-probe/datasheets/lm66200.pdf"><img src="/images/extensions/bltouch-like-probe/datasheets/lm66200-page1.png" alt="First page of the datasheet: LM66200 1.6 V to 5 V, 2.5 A Dual Ideal Diode With Automatic Switchover" loading="lazy" style="max-width:480px;width:100%;height:auto"></a><figcaption><a href="/images/extensions/bltouch-like-probe/datasheets/lm66200.pdf">LM66200 1.6 V to 5 V, 2.5 A Dual Ideal Diode With Automatic Switchover</a> — Texas Instruments, 21 pages. On this board: U380 back-feed blocking.</figcaption></figure>
<figure><a href="/images/extensions/bltouch-like-probe/datasheets/ap2112.pdf"><img src="/images/extensions/bltouch-like-probe/datasheets/ap2112-page1.png" alt="First page of the datasheet: AP2112 600 mA CMOS LDO regulator with enable" loading="lazy" style="max-width:480px;width:100%;height:auto"></a><figcaption><a href="/images/extensions/bltouch-like-probe/datasheets/ap2112.pdf">AP2112 600 mA CMOS LDO regulator with enable</a> — Diodes Incorporated, 18 pages. On this board: U3 3.3 V regulator.</figcaption></figure>
<figure><a href="/images/extensions/bltouch-like-probe/datasheets/lmc555.pdf"><img src="/images/extensions/bltouch-like-probe/datasheets/lmc555-page1.png" alt="First page of the datasheet: LMC555 CMOS Timer (Rev. O)" loading="lazy" style="max-width:480px;width:100%;height:auto"></a><figcaption><a href="/images/extensions/bltouch-like-probe/datasheets/lmc555.pdf">LMC555 CMOS Timer (Rev. O)</a> — Texas Instruments, 35 pages. On this board: U82 reverse-supply warning blinker.</figcaption></figure>
<figure><a href="/images/extensions/bltouch-like-probe/datasheets/tpd4e1u06.pdf"><img src="/images/extensions/bltouch-like-probe/datasheets/tpd4e1u06-page1.png" alt="First page of the datasheet: TPD4E1U06 Quad-Channel, High-Speed ESD Protection Device (Rev. E)" loading="lazy" style="max-width:480px;width:100%;height:auto"></a><figcaption><a href="/images/extensions/bltouch-like-probe/datasheets/tpd4e1u06.pdf">TPD4E1U06 Quad-Channel, High-Speed ESD Protection Device (Rev. E)</a> — Texas Instruments, 27 pages. On this board: U5 ESD protection.</figcaption></figure>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
