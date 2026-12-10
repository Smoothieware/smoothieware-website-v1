---
layout: default
title: "SPI Thermocouple Breakout"
description: "Reads one type K thermocouple with a MAX31855K converter on the SPI header of a Smoothieboard: wiring with real boards, hotend, read-only, four-board chain, temperature switch and V1 examples, lights, pinout, limits and files."
permalink: /extensions/spi-thermocouple-breakout
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Temperature</p>
    <span id="spi-thermocouple-breakout"></span>
    <p class="xb-lead">Read a type K thermocouple from Smoothieware, up to about 1350&nbsp;&deg;C: a hotend that runs hotter than a thermistor allows, a furnace, a heated chamber. The thermocouple&rsquo;s two wires go on a 5&nbsp;mm screw terminal; a MAX31855K converter measures them, adds the temperature of its own cold junction and sends the result over SPI. One ten-way ribbon cable connects it to header G_E of a Smoothieboard V2 Prime, and Smoothieware&rsquo;s own <code>max31855</code> sensor reads it, in both V1 and V2. A chain socket passes the header on, so up to four boards share it, each on its own chip select, without changing a link.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-diagram.png" alt="Top view of the SPI thermocouple breakout: two ten-pin ribbon sockets S IN and CHAIN along the top edge, a line of three lights 5V, 3V3 and CS under them, the converter chip on the right, the light timer chip on the left, and a green two-way screw terminal for the thermocouple at the bottom edge, with four mounting holes in the corners.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>Type K</b><span>&minus;200 to +1350&nbsp;&deg;C thermocouple range of the converter</span></div>
  <div class="xb-stat"><b>0.25&nbsp;&deg;C</b><span>resolution; &plusmn;2&nbsp;&deg;C converter error to 700&nbsp;&deg;C (data sheet)</span></div>
  <div class="xb-stat"><b>max31855</b><span>sensor already in Smoothieware V1 and V2</span></div>
  <div class="xb-stat"><b>4</b><span>boards on one header, no link to change</span></div>
  <div class="xb-stat"><b>3</b><span>lights: 5V, 3V3 and CS (being read)</span></div>
  <div class="xb-stat"><b>30 × 34</b><span>millimetres, four M3 holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Prototype design, not built or tested yet.</b> Revision v17 exists as design files only. The numbers on this page come from the converter&rsquo;s data sheet, calculations and circuit simulation, not from measurements on a real board.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>Use an insulated (ungrounded) thermocouple.</b> The converter measures the probe against the controller&rsquo;s ground and reports a fault when a probe wire touches ground or 3.3&nbsp;V. A probe whose junction touches a grounded heater block reads as a fault, or reads wrong. The board does not isolate the probe from the controller and is not an over-temperature cut-out: keep the heater&rsquo;s own thermal fuse or cut-out.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Read one type K thermocouple from Smoothieware, for heater control or read-only monitoring</td></tr>
    <tr><td>Converter</td><td>MAX31855KASA+ (Analog Devices, formerly Maxim): cold-junction compensation, 14-bit result in 0.25&nbsp;&deg;C steps, open-probe and short-to-ground or short-to-3.3&nbsp;V detection</td></tr>
    <tr><td>Thermocouple</td><td>Type K only (the &ldquo;K&rdquo; in the part number); insulated junction; two wires on a 5&nbsp;mm screw terminal, TC&minus; and TC+</td></tr>
    <tr><td>Controller</td><td>Smoothieboard V2 Prime header G_E (SPI1, chip select on pin 6) with a ten-way ribbon cable; Smoothieboard V1 with five wires to the test pads on the back</td></tr>
    <tr><td>Firmware</td><td>Smoothieware V2 and V1, <code>sensor = max31855</code> in a temperature control. No new driver needed</td></tr>
    <tr><td>Supply</td><td>3.3&nbsp;V from the controller for the converter, about 3&nbsp;mA with the lights; 5&nbsp;V only for the red 5V light</td></tr>
    <tr><td>Chaining</td><td>CHAIN socket: up to four boards on one header, each on its own chip select, with every link as delivered</td></tr>
    <tr><td>Lights</td><td>Red 5V, green 3V3, blue CS (lit while Smoothieware reads the board); each with a cut link on the back</td></tr>
    <tr><td>Options</td><td>2.54&nbsp;mm two-pin row behind the terminal instead of the screw terminal; MISO pull-up link; five test pads</td></tr>
    <tr><td>Size</td><td>30 &times; 34&nbsp;mm, four M3 holes on a 20 &times; 20&nbsp;mm pattern</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a>, <a href="/smoothieboard-v1">Smoothieboard V1</a></td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its conditions is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, with the ribbon sockets at the top and the thermocouple terminal at the bottom. The solder links and test pads are on the back; they are shown under [options](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-diagram.png" alt="Top view of the SPI thermocouple breakout with ten numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:26.6%;top:11.7%">1<span class="xb-pop"><b>Controller socket S IN (J1)</b> — a 2&times;5, 1.27&nbsp;mm Gadgeteer socket for the ribbon cable from header G_E. It brings 3.3&nbsp;V and 5&nbsp;V in, and the SPI bus with this board&rsquo;s chip select on pin 6. <i>Printed S IN beside it. Pin 1 is the inner left contact, under the small triangle.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:73.4%;top:11.7%">2<span class="xb-pop"><b>Chain socket CHAIN (J2)</b> — for the next board. It passes power and the SPI bus straight on, and moves controller pins 3, 4 and 5 to chain pins 6, 3 and 4, so the next board finds its own chip select on pin 6. <i>Printed CHAIN beside it.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:50.0%;top:26.1%">3<span class="xb-pop"><b>Lights (D1 to D3)</b> — red 5V, green 3V3 and blue CS, in a line under the sockets, away from the converter so their warmth does not reach the cold junction. <i>Printed 5V, 3V3 and CS under them.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-4" style="left:18.8%;top:50.0%">4<span class="xb-pop"><b>Light timer (U2)</b> — an SN74LVC1G123 one-shot that lights the CS light for about 50&nbsp;ms each time the controller reads the board; R3 and C4 beside it set the time, C3 below it decouples it.</span></a>
      <a class="xb-mk xb-pr" href="#tour-5" style="left:77.2%;top:56.1%">5<span class="xb-pop"><b>Converter (U1)</b> — a MAX31855KASA+ that measures the thermocouple voltage, adds the temperature of its own cold junction and sends both temperatures and three fault flags over SPI. It sits right behind the terminal so that both stay at the same temperature. C1 below it decouples it.</span></a>
      <a class="xb-mk" href="#tour-6" style="left:62.2%;top:55.6%">6<span class="xb-pop"><b>Input capacitor (C2)</b> — 10&nbsp;nF across the two thermocouple wires, as the data sheet asks, to keep radio-frequency noise out of the converter.</span></a>
      <a class="xb-mk xb-pr" href="#tour-7" style="left:91.9%;top:55.8%">7<span class="xb-pop"><b>Pull-ups (R1, R2)</b> — R1 holds the chip select high while no controller drives it; R2, through link JP10 on the back, pulls MISO high so that a missing board reads as a fault.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:50.0%;top:60.0%">8<span class="xb-pop"><b>2.54&nbsp;mm row (J3H)</b> — two holes behind the terminal for a pin header instead of the screw terminal, in the same order: TC&minus; left, TC+ right. Empty as delivered. <i>Printed TC&minus; TC+ above it.</i></span></a>
      <a class="xb-mk" href="#tour-9" style="left:50.0%;top:81.0%">9<span class="xb-pop"><b>THERMOCOUPLE terminal (J3)</b> — a 5.00&nbsp;mm two-way screw terminal, wires entering from the bottom edge: TC&minus; on the left, TC+ on the right. The yellow wire of an ANSI type K probe is TC+. <i>Printed TC&minus; TC+ on the row behind it.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-10" style="left:18.8%;top:86.1%">10<span class="xb-pop"><b>Mounting holes</b> — four M3 holes on a 20&nbsp;&times;&nbsp;20&nbsp;mm square, not connected to anything. See mounting dimensions.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller socket S IN (J1)</b> — a 2&times;5, 1.27&nbsp;mm Gadgeteer socket for the ribbon cable from header G_E. It brings 3.3&nbsp;V and 5&nbsp;V in, and the SPI bus with this board&rsquo;s chip select on pin 6. <small>Printed S IN beside it. Pin 1 is the inner left contact, under the small triangle.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket CHAIN (J2)</b> — for the next board. It passes power and the SPI bus straight on, and moves controller pins 3, 4 and 5 to chain pins 6, 3 and 4, so the next board finds its own chip select on pin 6. <small>Printed CHAIN beside it.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Lights (D1 to D3)</b> — red 5V, green 3V3 and blue CS, in a line under the sockets, away from the converter so their warmth does not reach the cold junction. <small>Printed 5V, 3V3 and CS under them.</small></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Light timer (U2)</b> — an SN74LVC1G123 one-shot that lights the CS light for about 50&nbsp;ms each time the controller reads the board; R3 and C4 beside it set the time, C3 below it decouples it.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Converter (U1)</b> — a MAX31855KASA+ that measures the thermocouple voltage, adds the temperature of its own cold junction and sends both temperatures and three fault flags over SPI. It sits right behind the terminal so that both stay at the same temperature. C1 below it decouples it.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Input capacitor (C2)</b> — 10&nbsp;nF across the two thermocouple wires, as the data sheet asks, to keep radio-frequency noise out of the converter.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Pull-ups (R1, R2)</b> — R1 holds the chip select high while no controller drives it; R2, through link JP10 on the back, pulls MISO high so that a missing board reads as a fault.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>2.54&nbsp;mm row (J3H)</b> — two holes behind the terminal for a pin header instead of the screw terminal, in the same order: TC&minus; left, TC+ right. Empty as delivered. <small>Printed TC&minus; TC+ above it.</small></div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>THERMOCOUPLE terminal (J3)</b> — a 5.00&nbsp;mm two-way screw terminal, wires entering from the bottom edge: TC&minus; on the left, TC+ on the right. The yellow wire of an ANSI type K probe is TC+. <small>Printed TC&minus; TC+ on the row behind it.</small></div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Mounting holes</b> — four M3 holes on a 20&nbsp;&times;&nbsp;20&nbsp;mm square, not connected to anything. See <a href="#mounting">mounting dimensions</a>.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### S IN: controller socket

Connect S IN to header **G_E** of the Smoothieboard V2 Prime with a straight ten-way cable. G_E is the only Prime header with the SPI1 bus that Smoothieware&rsquo;s MAX31855 sensor uses (<code>spi_channel = 0</code>). The last column gives each pin on G_E, checked against the V2 pin list.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Signal</th><th>On this board</th><th>Prime G_E</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Supply of the converter, the light timer and the 3V3 light; passed to CHAIN pin 1</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Only the red 5V light; passed to CHAIN pin 2</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">P3</span></td><td>Not used here; passed to CHAIN pin 6 (the next board&rsquo;s chip select)</td><td><code>PE8</code></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">P4</span></td><td>Not used here; passed to CHAIN pin 3</td><td><code>PJ7</code></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">P5</span></td><td>Not used here; passed to CHAIN pin 4</td><td><code>PJ8</code></td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">CS</span></td><td>Chip select of this board&rsquo;s converter, low while it is read. 10&nbsp;k&Omega; pull-up to 3.3&nbsp;V</td><td><code>PD15</code></td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">MOSI</span></td><td>Not used by the converter; passed to CHAIN pin 7</td><td><code>PB5</code></td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">MISO</span></td><td>Data out of the converter (only while CS is low); 10&nbsp;k&Omega; pull-up through link JP10; passed to CHAIN pin 8</td><td><code>PA6</code></td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">SCK</span></td><td>Clock into the converter; passed to CHAIN pin 9</td><td><code>PA5</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground, also the thermocouple&rsquo;s reference</td><td>GND</td></tr>
  </tbody>
</table></div>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Socket contact layout">
  <svg viewBox="0 0 1000 330" role="img" aria-labelledby="xb-tc-sock-t"><title id="xb-tc-sock-t">Socket S IN seen from above with the board edge at the top: even pins 2, 4, 6, 8 and 10 in the row along the edge from left to right, odd pins 1, 3, 5, 7 and 9 in the inner row; pin 1 at the inner left, under the small triangle. Pin 1 is 3.3 V, pin 2 is 5 V, pin 6 is the chip select, pin 8 MISO, pin 9 SCK, pin 10 ground.</title><path d="M240 40H760" stroke="#ffcc33" stroke-width="2" stroke-dasharray="8 6"/><text x="500" y="28" text-anchor="middle" font-size="14" fill="#ffcc33">board edge (north)</text><rect x="280" y="90" width="440" height="140" rx="10" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><rect x="320" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="340" y="258" text-anchor="middle" font-size="14" fill="#ff5d5d">3.3 V</text><rect x="320" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="340" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><text x="340" y="82" text-anchor="middle" font-size="14" fill="#ff9f43">5 V</text><rect x="400" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="420" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">P3</text><rect x="400" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="420" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><text x="420" y="82" text-anchor="middle" font-size="14" fill="#b3b3b3">P4</text><rect x="480" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="500" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">P5</text><rect x="480" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="500" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><text x="500" y="82" text-anchor="middle" font-size="14" fill="#5fb3ff">CS</text><rect x="560" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="580" y="258" text-anchor="middle" font-size="14" fill="#b3b3b3">MOSI</text><rect x="560" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="580" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><text x="580" y="82" text-anchor="middle" font-size="14" fill="#5fb3ff">MISO</text><rect x="640" y="172" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="660" y="258" text-anchor="middle" font-size="14" fill="#5fb3ff">SCK</text><rect x="640" y="108" width="40" height="40" rx="5" fill="#c9a14a"/><text x="660" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><text x="660" y="82" text-anchor="middle" font-size="14" fill="#939393">GND</text><path d="M330 222 l10 -14 l10 14z" fill="#e4e4e4"/><text x="500" y="300" text-anchor="middle" font-size="14" fill="#b3b3b3">pin 1 under the small triangle; CHAIN beside it has the same layout</text></svg>
  </div>
  <figcaption>S IN seen from the component side. CHAIN beside it has the same layout.</figcaption>
</figure>
{:/nomarkdown}

### THERMOCOUPLE: probe terminal

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact (left to right)</th><th>Printed</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-gnd">TC&minus;</span></td><td>Negative thermocouple wire (alumel). Red in the ANSI colour code, white in IEC 60584</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-sig">TC+</span></td><td>Positive thermocouple wire (chromel). Yellow in the ANSI colour code, green in IEC 60584</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The same two contacts are in the 2.54&nbsp;mm row behind the terminal, in the same order. The converter reads a swapped pair as a temperature that falls when the probe heats up. Check the colours against your probe&rsquo;s own data sheet: the code differs between standards, and the magnetic wire (attracted by a magnet) is TC&minus;.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards"><div class="xb-card"><b>Controller</b><span>A Smoothieboard V2 Prime with Smoothieware V2 and header G_E free, or a Smoothieboard V1 (five wires soldered to the board, see <a href="#config-v1">example 5</a>).</span></div><div class="xb-card"><b>10-way ribbon cable</b><span>For V2: 1.27&nbsp;mm pitch, 2×5 connectors at both ends, wired pin 1 to pin 1.</span></div><div class="xb-card"><b>A type K thermocouple</b><span>With an insulated (ungrounded) junction, for example a sheathed probe or a glass-fibre insulated wire probe. A J, T or other type reads wrong on this converter.</span></div><div class="xb-card"><b>Type K extension wire</b><span>If the probe lead is too short: thermocouple extension wire of the same type, never copper wire, which adds an error wherever its ends are at different temperatures.</span></div><div class="xb-card"><b>A small screwdriver</b><span>For the terminal: strip about 6&nbsp;mm; ferrules help with thin stranded leads.</span></div></div>
{:/nomarkdown}

## Get started {#get-started}

Start on the bench: plug the board in, connect the probe, and check that `M305` reads the room temperature and that the reading rises when you hold the probe tip between your fingers. Only then build the probe into the machine.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimal wiring">
  <svg viewBox="0 0 1200 900" role="img" aria-labelledby="xb-tc-start-t"><title id="xb-tc-start-t">Get started: a ten-way ribbon cable joins header G_E of a Smoothieboard V2 Prime to the S IN socket of the thermocouple board. A type K thermocouple probe is wired to the two-way THERMOCOUPLE terminal at the bottom of the board: the red negative wire to TC minus on the left, the yellow positive wire to TC plus on the right.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10.0" y="150.0" width="400.0" height="400.0"/><image href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-diagram.png" x="640.0" y="110.0" width="380.0" height="427.6"/><image href="/images/extensions/spi-thermocouple-breakout/v17/equipment/thermocouple-k-probe-generic.png" x="790.0" y="630.0" width="64.8" height="248.4"/><path d="M201.1 338.6 L560.0 338.6 L560.0 70.0 L740.7 70.0 L740.7 159.4" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M201.1 338.6 L560.0 338.6 L560.0 70.0 L740.7 70.0 L740.7 159.4" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M800.2 456.8 L800.2 605.0 L811.6 605.0 L811.6 630.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M800.2 456.8 L800.2 605.0 L811.6 605.0 L811.6 630.0" fill="none" stroke="#e0474c" stroke-width="4" stroke-linejoin="round"/><path d="M859.8 456.8 L859.8 615.0 L833.2 615.0 L833.2 630.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M859.8 456.8 L859.8 615.0 L833.2 615.0 L833.2 630.0" fill="none" stroke="#e5c100" stroke-width="4" stroke-linejoin="round"/><circle cx="800.2" cy="456.8" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="811.6" cy="630.0" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="859.8" cy="456.8" r="4.5" fill="#e5c100" stroke="#0d0f12" stroke-width="1.5"/><circle cx="833.2" cy="630.0" r="4.5" fill="#e5c100" stroke="#0d0f12" stroke-width="1.5"/><text x="210" y="578" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="570" y="52" font-size="18" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">ribbon: G_E to S IN, pin 1 to pin 1</text><text x="760" y="760" font-size="20" text-anchor="end" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">type K probe</text><text x="760" y="784" font-size="17" text-anchor="end" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">red TC&#8722;, yellow TC+</text></svg>
  </div>
  <figcaption>Minimal wiring: the ribbon cable from header G_E to S IN, and a type K probe on the THERMOCOUPLE terminal, negative wire (red in the ANSI code) on TC&minus;, positive wire (yellow) on TC+. The probe&rsquo;s junction must be insulated from its sheath.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Switch the controller off</h3>
    <p>Leave every solder link as delivered.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the probe</h3>
    <p>Put the positive wire (yellow in the ANSI code) on <b>TC+</b> and the negative wire (red) on <b>TC&minus;</b> of the THERMOCOUPLE terminal, then tighten both screws.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the controller</h3>
    <p>Plug the ribbon cable into header <b>G_E</b> of the Prime and into <b>S IN</b>, the left socket, pin 1 to pin 1 (the triangle on each socket).</p>
  </li>
  <li class="xb-step">
    <h3>Configure and power up</h3>
    <p>Add the lines of <a href="#config-readonly">example 2</a> (a read-only sensor) to the configuration file and restart.</p>
    <p class="xb-expect">Red 5V and green 3V3 are on. Blue CS lights as soon as Smoothieware starts reading the board.</p>
  </li>
  <li class="xb-step">
    <h3>Read it</h3>
    <p>Send <code>M105</code>, then <code>M305</code>.</p>
    <p class="xb-expect"><code>M105</code> reports the chamber temperature next to the others, close to room temperature. <code>M305</code> prints <code>MAX31855 raw read</code> with the thermocouple and internal temperatures.</p>
    <p>Hold the probe tip between your fingers: the reading climbs towards about 30&nbsp;&deg;C. If it falls instead, the two wires are swapped.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Smoothieware reads the board with its built-in `max31855` sensor, in a temperature control section. The settings below were checked against the Smoothieware V2 source code and its sample configuration; the V1 example follows the V1 source.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Control a hotend heater with a thermocouple</td><td><a href="/temperaturecontrol">Temperature control</a></td><td><a href="#config-hotend">1. Hotend</a></td></tr>
    <tr><td>Only show a temperature, with no heater</td><td><a href="/temperaturecontrol">Temperature control</a>, read-only</td><td><a href="#config-readonly">2. Chamber, read only</a></td></tr>
    <tr><td>Read up to four thermocouples on one header</td><td><a href="/temperaturecontrol">Temperature control</a></td><td><a href="#config-chain">3. Four boards in a chain</a></td></tr>
    <tr><td>Switch a fan or another output at a temperature</td><td><a href="/temperatureswitch">Temperature switch</a></td><td><a href="#config-switch">4. Fan at 60&nbsp;&deg;C</a></td></tr>
    <tr><td>Use the board on a Smoothieboard V1</td><td><a href="/temperaturecontrol">Temperature control</a> (V1)</td><td><a href="#config-v1">5. Smoothieboard V1</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The settings that matter for this board:

- **`sensor = max31855`** selects the thermocouple driver instead of a thermistor.
- **`spi_channel = 0`** is SPI1, the bus on header G_E. Every `max31855` sensor must use the same channel.
- **`spi_select_pin`** is the chip select: `PD15` for a board on G_E (pin 6). A chained board uses the pin the chain hands it, see example 3.
- **`readings_per_second`** (default 20) sets how often the board is read; Smoothieware averages the last four readings. The converter itself makes a new reading every 70 to 100&nbsp;ms, so faster reading only repeats values.

Merge the lines into your configuration file, adding to a section that already exists. Each controller pin can be used by one entry only.

### 1. Hotend (Temperature control) {#config-hotend}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> One board on G_E, wired as in <a href="#get-started">Get started</a>, with the probe in the heater block and the heater on the Prime&rsquo;s first heater output.</p>{:/nomarkdown}

```ini
[temperature control]
hotend.enable = true              # enable this temperature control
hotend.sensor = max31855          # thermocouple on this board instead of a thermistor
hotend.spi_channel = 0            # SPI1, the bus on header G_E
hotend.spi_select_pin = PD15      # G_E pin 6: this board's chip select
hotend.heater_pin = PE0           # the heater output this hotend uses
hotend.designator = T             # reported as T in M105
hotend.tool_id = 0                # T0 selects it
hotend.max_temp = 300             # heater is switched off above this reading
hotend.min_temp = 0               # and below this one
```

Tune the heater with `M303 E0 S230` afterwards and copy the values it prints into the configuration as `hotend.p_factor`, `hotend.i_factor` and `hotend.d_factor`. A thermocouple reacts faster than most thermistors, so PID values from a thermistor setup are not a good start. Smoothieware averages the last four readings and ignores single faulty ones; when four readings in a row are faults (open probe, probe wire on ground or 3.3&nbsp;V, no answer from the board) while the heater is on, it switches the heater off and halts, as it does when the reading leaves the `min_temp` to `max_temp` range. `M999` clears the halt.

### 2. Chamber, read only (Temperature control) {#config-readonly}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> One board on G_E, the probe in the chamber air. No heater: <code>heater_pin = nc</code> makes a read-only temperature that <code>M105</code> reports.</p>{:/nomarkdown}

```ini
[temperature control]
chamber.enable = true             # enable this temperature control
chamber.sensor = max31855         # thermocouple on this board
chamber.spi_channel = 0           # SPI1, the bus on header G_E
chamber.spi_select_pin = PD15     # G_E pin 6: this board's chip select
chamber.heater_pin = nc           # no heater: read-only
chamber.designator = C            # reported as C in M105
```

### 3. Four boards in a chain (Temperature control) {#config-chain}

{::nomarkdown}
<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> Four boards: the first on G_E, each next one on the CHAIN socket of the one before it. Every board takes its chip select from its own pin 6, and the chain hands each board a different controller pin there, so the four boards need no link change. See <a href="#chaining">chaining</a> for how the pins move.</p>
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Four boards in a chain">
  <svg viewBox="0 0 1200 820" role="img" aria-labelledby="xb-tc-chain-t"><title id="xb-tc-chain-t">Four thermocouple boards in a chain: a ribbon cable from header G_E of the Prime goes to S IN of board 1; a ribbon from the CHAIN socket of each board goes to S IN of the next. Each board has its own type K probe on its THERMOCOUPLE terminal. Board 1 is read with chip select PD15, board 2 with PE8, board 3 with PJ7 and board 4 with PJ8.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="6.0" y="60.0" width="300.0" height="300.0"/><image href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-diagram.png" x="330.0" y="140.0" width="196.0" height="220.6"/><image href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-diagram.png" x="548.0" y="140.0" width="196.0" height="220.6"/><image href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-diagram.png" x="766.0" y="140.0" width="196.0" height="220.6"/><image href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-diagram.png" x="984.0" y="140.0" width="196.0" height="220.6"/><image href="/images/extensions/spi-thermocouple-breakout/v17/equipment/thermocouple-k-probe-generic.png" x="412.4" y="520.0" width="62.4" height="239.2"/><image href="/images/extensions/spi-thermocouple-breakout/v17/equipment/thermocouple-k-probe-generic.png" x="630.4" y="520.0" width="62.4" height="239.2"/><image href="/images/extensions/spi-thermocouple-breakout/v17/equipment/thermocouple-k-probe-generic.png" x="848.4" y="520.0" width="62.4" height="239.2"/><image href="/images/extensions/spi-thermocouple-breakout/v17/equipment/thermocouple-k-probe-generic.png" x="1066.4" y="520.0" width="62.4" height="239.2"/><path d="M910.1 165.5 L910.1 112.0 L1035.9 112.0 L1035.9 165.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M910.1 165.5 L910.1 112.0 L1035.9 112.0 L1035.9 165.5" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M692.1 165.5 L692.1 112.0 L817.9 112.0 L817.9 165.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M692.1 165.5 L692.1 112.0 L817.9 112.0 L817.9 165.5" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M474.1 165.5 L474.1 112.0 L599.9 112.0 L599.9 165.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M474.1 165.5 L474.1 112.0 L599.9 112.0 L599.9 165.5" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M149.3 201.4 L318.0 201.4 L318.0 100.0 L381.9 100.0 L381.9 165.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M149.3 201.4 L318.0 201.4 L318.0 100.0 L381.9 100.0 L381.9 165.5" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round"/><path d="M412.6 318.9 L412.6 480.0 L433.2 480.0 L433.2 520.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M412.6 318.9 L412.6 480.0 L433.2 480.0 L433.2 520.0" fill="none" stroke="#e0474c" stroke-width="4" stroke-linejoin="round"/><path d="M443.4 318.9 L443.4 492.0 L454.0 492.0 L454.0 520.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M443.4 318.9 L443.4 492.0 L454.0 492.0 L454.0 520.0" fill="none" stroke="#e5c100" stroke-width="4" stroke-linejoin="round"/><path d="M630.6 318.9 L630.6 480.0 L651.2 480.0 L651.2 520.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M630.6 318.9 L630.6 480.0 L651.2 480.0 L651.2 520.0" fill="none" stroke="#e0474c" stroke-width="4" stroke-linejoin="round"/><path d="M661.4 318.9 L661.4 492.0 L672.0 492.0 L672.0 520.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M661.4 318.9 L661.4 492.0 L672.0 492.0 L672.0 520.0" fill="none" stroke="#e5c100" stroke-width="4" stroke-linejoin="round"/><path d="M848.6 318.9 L848.6 480.0 L869.2 480.0 L869.2 520.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M848.6 318.9 L848.6 480.0 L869.2 480.0 L869.2 520.0" fill="none" stroke="#e0474c" stroke-width="4" stroke-linejoin="round"/><path d="M879.4 318.9 L879.4 492.0 L890.0 492.0 L890.0 520.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M879.4 318.9 L879.4 492.0 L890.0 492.0 L890.0 520.0" fill="none" stroke="#e5c100" stroke-width="4" stroke-linejoin="round"/><path d="M1066.6 318.9 L1066.6 480.0 L1087.2 480.0 L1087.2 520.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1066.6 318.9 L1066.6 480.0 L1087.2 480.0 L1087.2 520.0" fill="none" stroke="#e0474c" stroke-width="4" stroke-linejoin="round"/><path d="M1097.4 318.9 L1097.4 492.0 L1108.0 492.0 L1108.0 520.0" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M1097.4 318.9 L1097.4 492.0 L1108.0 492.0 L1108.0 520.0" fill="none" stroke="#e5c100" stroke-width="4" stroke-linejoin="round"/><circle cx="412.6" cy="318.9" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="433.2" cy="520.0" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="443.4" cy="318.9" r="4.5" fill="#e5c100" stroke="#0d0f12" stroke-width="1.5"/><circle cx="454.0" cy="520.0" r="4.5" fill="#e5c100" stroke="#0d0f12" stroke-width="1.5"/><circle cx="630.6" cy="318.9" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="651.2" cy="520.0" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="661.4" cy="318.9" r="4.5" fill="#e5c100" stroke="#0d0f12" stroke-width="1.5"/><circle cx="672.0" cy="520.0" r="4.5" fill="#e5c100" stroke="#0d0f12" stroke-width="1.5"/><circle cx="848.6" cy="318.9" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="869.2" cy="520.0" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="879.4" cy="318.9" r="4.5" fill="#e5c100" stroke="#0d0f12" stroke-width="1.5"/><circle cx="890.0" cy="520.0" r="4.5" fill="#e5c100" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1066.6" cy="318.9" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1087.2" cy="520.0" r="4.5" fill="#e0474c" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1097.4" cy="318.9" r="4.5" fill="#e5c100" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1108.0" cy="520.0" r="4.5" fill="#e5c100" stroke="#0d0f12" stroke-width="1.5"/><text x="156" y="388" font-size="22" text-anchor="middle" fill="#ffffff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime</text><text x="455" y="400" font-size="20" text-anchor="start" fill="#ffffff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">board 1</text><text x="455" y="424" font-size="18" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">CS PD15</text><text x="673" y="400" font-size="20" text-anchor="start" fill="#ffffff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">board 2</text><text x="673" y="424" font-size="18" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">CS PE8</text><text x="891" y="400" font-size="20" text-anchor="start" fill="#ffffff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">board 3</text><text x="891" y="424" font-size="18" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">CS PJ7</text><text x="1109" y="400" font-size="20" text-anchor="start" fill="#ffffff" font-weight="700" stroke="#0d0f12" stroke-width="4" paint-order="stroke">board 4</text><text x="1109" y="424" font-size="18" text-anchor="start" fill="#d0d0d0" stroke="#0d0f12" stroke-width="4" paint-order="stroke">CS PJ8</text></svg>
  </div>
  <figcaption>Four boards in a chain on header G_E, each with its own probe. The ribbon from each CHAIN socket goes to S IN of the next board; every board reads its chip select on its own pin 6, which the chain fills with PD15, PE8, PJ7 and PJ8 in turn.</figcaption>
</figure>
{:/nomarkdown}

```ini
[temperature control]
hotend.enable = true              # first board, on G_E
hotend.sensor = max31855
hotend.spi_channel = 0            # the same channel for every max31855
hotend.spi_select_pin = PD15      # G_E pin 6
hotend.heater_pin = PE0
hotend.designator = T
hotend.tool_id = 0

hotend2.enable = true             # second board, on CHAIN of the first
hotend2.sensor = max31855
hotend2.spi_channel = 0
hotend2.spi_select_pin = PE8      # G_E pin 3, arrives on this board's pin 6
hotend2.heater_pin = PB8
hotend2.designator = T2
hotend2.tool_id = 1

chamber.enable = true             # third board
chamber.sensor = max31855
chamber.spi_channel = 0
chamber.spi_select_pin = PJ7      # G_E pin 4, arrives on this board's pin 6
chamber.heater_pin = nc
chamber.designator = C

enclosure.enable = true           # fourth board
enclosure.sensor = max31855
enclosure.spi_channel = 0
enclosure.spi_select_pin = PJ8    # G_E pin 5, arrives on this board's pin 6
enclosure.heater_pin = nc
enclosure.designator = C2
```

A fifth board in the chain finds nothing on its pin 6 and cannot be read. Pins 3, 4 and 5 of G_E are taken by the chip selects of boards 2 to 4: do not use `PE8`, `PJ7` or `PJ8` for anything else when those boards are fitted.

### 4. Fan at 60 °C (Temperature switch) {#config-switch}

{::nomarkdown}<p><span class="xb-pill xb-p-sig">Smoothieware V2</span> The hotend of example 1 turns the hotend fan on above 60&nbsp;&deg;C and off again below it. The fan is a switch named <code>fan2</code>, as in the V2 sample configuration.</p>{:/nomarkdown}

```ini
[temperature switch]
hotend.enable = true              # enable this temperature switch
hotend.designator = T             # watch the temperature control whose designator starts with T
hotend.switch = fan2              # the switch to turn on and off
hotend.threshold_temp = 60.0      # on above, off below, in degrees C
hotend.heatup_poll = 15           # check every 15 s while heating
hotend.cooldown_poll = 60         # check every 60 s while cooling
```

### 5. Smoothieboard V1 {#config-v1}

The ribbon sockets do not fit a Smoothieboard V1. Solder five wires to the test pads on the back of the board instead (see [test pads](#test-pads)) and connect them to the V1 pins below. The red 5V light stays dark: nothing feeds it.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Test pad on this board</th><th>Smoothieboard V1</th></tr></thead>
  <tbody>
    <tr><td>+3V3</td><td>3.3&nbsp;V</td></tr>
    <tr><td>GND</td><td>GND</td></tr>
    <tr><td>CS</td><td><code>0.16</code></td></tr>
    <tr><td>SCK</td><td><code>0.15</code> (SPI channel 0 clock)</td></tr>
    <tr><td>MISO</td><td><code>0.17</code> (SPI channel 0 data in)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

<span class="xb-pill xb-p-sig">Smoothieware V1</span>

```ini
temperature_control.hotend.enable            true       # enable this temperature control
temperature_control.hotend.sensor            max31855   # thermocouple instead of a thermistor
temperature_control.hotend.chip_select_pin   0.16       # chip select (the default)
temperature_control.hotend.spi_channel       0          # 0.15 clock, 0.17 data in, 0.18 data out
temperature_control.hotend.heater_pin        2.7        # the hotend heater output
temperature_control.hotend.designator        T          # reported as T in M105
```

The RepRapDiscount graphic LCD of the V1 uses SPI channel 0 as well; with that LCD fitted, see the [temperature control](/temperaturecontrol) page, which explains how to keep the two on separate buses.

### Commands

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M105</code></td><td>Reports every temperature, this one under its designator (<code>T</code>, <code>C</code>, &hellip;). A fault shows as &minus;100 in V2.</td></tr>
    <tr><td><code>M305</code></td><td>V2: for each temperature control, prints the raw word read from the converter, the thermocouple and internal (cold-junction) temperatures, and the fault in words: <code>open circuit</code>, <code>short to ground</code>, <code>short to Vcc</code> or <code>no SPI slave present</code>.</td></tr>
    <tr><td><code>M104 S220</code>, <code>M109 S220</code></td><td>Set a hotend target (example 1); <code>M109</code> waits until it is reached.</td></tr>
    <tr><td><code>M303 E0 S230</code></td><td>Tunes the heater&rsquo;s PID values at 230&nbsp;&deg;C.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Good to know

- **The cold junction is the converter itself.** The converter measures its own temperature and adds it to the probe&rsquo;s reading. It sits close to the terminal on the same ground copper; keep heaters, power resistors and warm air away from the board, or the reading shifts with them.
- **Use type K wire all the way.** Every joint between the probe and the terminal must be type K wire or a type K connector. A piece of copper wire adds an error equal to the temperature difference across it.
- **Twist the two wires** and keep them away from heater and stepper motor wires. The 10&nbsp;nF capacitor across the input filters what the twist does not cancel.
- **A reading of exactly 0&nbsp;&deg;C** on every board means MISO never goes high; check that JP10 is closed on at least one board.

## How it works {#how-it-works}

The thermocouple produces about 41&nbsp;&micro;V for each degree of difference between its tip (the hot junction) and the place where its wires meet the board (the cold junction). The MAX31855K converter amplifies that voltage, measures its own die temperature as the cold-junction temperature, adds the two and delivers a 14-bit result in steps of 0.25&nbsp;&deg;C. It converts continuously, about every 70&nbsp;ms, and checks the probe for an open circuit or a wire touching ground or 3.3&nbsp;V.

Smoothieware reads the result by taking CS low and clocking 16 bits out of MISO. The lowest bit is the fault flag: when it is set, the reading is discarded. A 10&nbsp;nF capacitor across the input, close to the converter, filters interference picked up by the probe leads.

The CS line also starts a timer (an SN74LVC1G123 one-shot): every read lights the blue CS light for about 50&nbsp;ms. At Smoothieware&rsquo;s 20 reads per second it stays lit while the board is being read, and goes dark when reading stops.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Situation</th><th>Converter answers</th><th>Smoothieware shows</th></tr></thead>
  <tbody>
    <tr><td>Probe connected, normal</td><td>The temperature</td><td>The temperature</td></tr>
    <tr><td>Probe missing or broken</td><td>Fault: open circuit</td><td>&minus;100 in <code>M105</code>, <code>open circuit</code> in <code>M305</code>; a heater that is on halts</td></tr>
    <tr><td>A probe wire on ground (grounded junction on a grounded block)</td><td>Fault: short to ground</td><td>The same, <code>short to ground</code></td></tr>
    <tr><td>Board unplugged, JP10 closed</td><td>Nothing: MISO stays high, all ones</td><td>&minus;100, <code>no SPI slave present</code></td></tr>
    <tr><td>Board unplugged, JP10 cut on every board</td><td>Nothing: MISO floats</td><td>Unpredictable, often 0&nbsp;&deg;C: keep JP10 closed on at least one board</td></tr>
    <tr><td>Wires swapped</td><td>A temperature that moves the wrong way</td><td>Falls when the probe heats up</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What the lights tell you {#leds}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds"><thead><tr><th></th><th><span class="xb-led xb-led-red"></span>5V</th><th><span class="xb-led xb-led-green"></span>3V3</th><th><span class="xb-led xb-led-blue"></span>CS</th></tr></thead><tbody>
<tr><th>Where</th><td>Under S IN, left of the line</td><td>Middle of the line</td><td>Right of the line, under CHAIN</td></tr>
<tr><th>Lit means</th><td>The 5&nbsp;V of the controller reaches the board (the board itself does not use it)</td><td>The converter has its 3.3&nbsp;V supply</td><td>The controller is reading this board: each read lights it for about 50&nbsp;ms</td></tr>
<tr><th>Normal</th><td>On with a V2; off on a V1 wired through the test pads</td><td>On</td><td>Looks steady while Smoothieware reads the board (20 reads a second); off when nothing reads it</td></tr>
<tr><th>Turn off by cutting</th><td>JP11</td><td>JP12</td><td>JP13</td></tr></tbody></table></div>
{:/nomarkdown}

Cutting a light link turns that light off only; the board works the same.

## Options {#options}

### MISO pull-up: link JP10 {#jp10}

JP10 connects a 10&nbsp;k&Omega; pull-up to the MISO line, closed as delivered. With it, a board that does not answer reads all ones, which Smoothieware reports as a fault. Boards in a chain all share MISO; up to four closed pull-ups together still leave the converter&rsquo;s low level at about 0.33&nbsp;V (simulated at 3.6&nbsp;V, the worst case), so you may leave them all closed. Cut JP10 on all but one board when other devices on the same bus need a weaker pull-up.

### Light links JP11 to JP13

One link per light, closed as delivered: JP11 for 5V, JP12 for 3V3, JP13 for CS. Cut one with a sharp knife to turn that light off.

### Chain links JP3 to JP9

Six links on the back, closed as delivered, join S IN pins 3, 4, 5, 7, 8 and 9 to CHAIN pins 6, 3, 4, 7, 8 and 9; the back reads CHAIN P3&gt;6 P4&gt;3 P5&gt;4. Cut one to keep that controller pin away from the chained boards.

### Test pads {#test-pads}

Five round pads on the back, each named beside it: **GND**, **+3V3**, **CS**, **MISO** and **SCK**. Use them to watch the bus with a logic analyser, or to wire the board to a Smoothieboard V1 ([example 5](#config-v1)).

{::nomarkdown}
<figure class="xb-fig">
  <img src="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-back.png" alt="Back of the board, seen from behind so that left and right are swapped: at the top the pins of the two sockets and the text v17 CERN-OHL-S-2.0; in the middle a three by three grid of solder links (the six chain links and the three light links) with the text CHAIN P3>6 P4>3 P5>4 under it, and link JP10 beside the grid; below them the round test pads SCK, MISO and CS on one side and +3V3 and GND on the other; under them the web address smoothieware.org/extensions/spi-thermocouple-breakout, and the two terminal pins at the bottom." style="display:block;width:100%;max-width:560px;height:auto;margin:0 auto">
  <figcaption>The back of the board, seen from behind (left and right swapped), with the links and test pads. A render of the design files.</figcaption>
</figure>
{:/nomarkdown}

### Pin row instead of the terminal

As delivered the board carries the screw terminal. Instead, a 2.54&nbsp;mm two-pin header can go in the row behind it (J3H), in the same order TC&minus;, TC+, for a probe with a plug. Use type K thermocouple connectors and wire on that header if you can: an ordinary pin header adds a small error when its two pins are at different temperatures. The parts list for that build is in [downloads](#downloads). Fit one or the other, not both.

## Chaining {#chaining}

CHAIN passes power, the SPI bus and three controller pins on to a second board, with those three pins moved: S IN pin 3 leaves on CHAIN pin 6, where the next board takes its chip select, and pins 4 and 5 leave on CHAIN pins 3 and 4. MOSI, MISO and SCK pass straight through. This way each board in the chain reads its own chip select on pin 6.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chain contact map">
  <svg viewBox="0 0 1000 400" role="img" aria-labelledby="xb-tc-map-t"><title id="xb-tc-map-t">Contact map from S IN to CHAIN: pins 1, 2 and 10 pass straight across; pin 6 is this board's chip select and stops here; pin 3 moves to chain pin 6, pin 4 to chain pin 3 and pin 5 to chain pin 4; MOSI, MISO and SCK on pins 7, 8 and 9 pass straight through links JP7 to JP9; chain pin 5 has nothing.</title><text x="148" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="#ffcc33">S IN</text><text x="852" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="#ffcc33">CHAIN</text><rect x="120" y="27" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><rect x="824" y="27" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">1</text><text x="108" y="45" text-anchor="end" font-size="13" fill="#b3b3b3">3.3 V</text><rect x="120" y="61" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="80" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><rect x="824" y="61" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="80" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">2</text><text x="108" y="79" text-anchor="end" font-size="13" fill="#b3b3b3">5 V</text><rect x="120" y="95" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><rect x="824" y="95" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">3</text><text x="108" y="113" text-anchor="end" font-size="13" fill="#b3b3b3">P3</text><rect x="120" y="129" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="148" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><rect x="824" y="129" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="148" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">4</text><text x="108" y="147" text-anchor="end" font-size="13" fill="#b3b3b3">P4</text><rect x="120" y="163" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="182" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><rect x="824" y="163" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="182" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">5</text><text x="108" y="181" text-anchor="end" font-size="13" fill="#b3b3b3">P5</text><rect x="120" y="197" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="216" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><rect x="824" y="197" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="216" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">6</text><text x="108" y="215" text-anchor="end" font-size="13" fill="#b3b3b3">CS</text><rect x="120" y="231" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="250" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><rect x="824" y="231" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="250" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">7</text><text x="108" y="249" text-anchor="end" font-size="13" fill="#b3b3b3">MOSI</text><rect x="120" y="265" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="284" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><rect x="824" y="265" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="284" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">8</text><text x="108" y="283" text-anchor="end" font-size="13" fill="#b3b3b3">MISO</text><rect x="120" y="299" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="318" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><rect x="824" y="299" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="318" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">9</text><text x="108" y="317" text-anchor="end" font-size="13" fill="#b3b3b3">SCK</text><rect x="120" y="333" width="56" height="26" rx="4" fill="#c9a14a"/><text x="148" y="352" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><rect x="824" y="333" width="56" height="26" rx="4" fill="#c9a14a"/><text x="852" y="352" text-anchor="middle" font-size="15" font-weight="700" fill="#15171a">10</text><text x="108" y="351" text-anchor="end" font-size="13" fill="#b3b3b3">GND</text><path d="M176 40 H824" stroke="#939393" stroke-width="3"/><path d="M176 74 H824" stroke="#939393" stroke-width="3"/><path d="M176 108 C300 108 380 210 480 210" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M520 210 H824" stroke="#5fb3ff" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="478" y="202" width="16" height="16" rx="2"/><rect x="506" y="202" width="16" height="16" rx="2"/></g><rect x="494" y="207" width="12" height="6" fill="#e0b84a"/><text x="500" y="198" text-anchor="middle" font-size="12" fill="#e0b84a">JP3</text><path d="M176 142 C300 142 380 108 480 108" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M520 108 H824" stroke="#5fb3ff" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="478" y="100" width="16" height="16" rx="2"/><rect x="506" y="100" width="16" height="16" rx="2"/></g><rect x="494" y="105" width="12" height="6" fill="#e0b84a"/><text x="500" y="96" text-anchor="middle" font-size="12" fill="#e0b84a">JP4</text><path d="M176 176 C300 176 380 142 480 142" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M520 142 H824" stroke="#5fb3ff" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="478" y="134" width="16" height="16" rx="2"/><rect x="506" y="134" width="16" height="16" rx="2"/></g><rect x="494" y="139" width="12" height="6" fill="#e0b84a"/><text x="500" y="130" text-anchor="middle" font-size="12" fill="#e0b84a">JP5</text><path d="M176 244 C300 244 380 244 480 244" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M520 244 H824" stroke="#5fb3ff" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="478" y="236" width="16" height="16" rx="2"/><rect x="506" y="236" width="16" height="16" rx="2"/></g><rect x="494" y="241" width="12" height="6" fill="#e0b84a"/><text x="500" y="232" text-anchor="middle" font-size="12" fill="#e0b84a">JP7</text><path d="M176 278 C300 278 380 278 480 278" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M520 278 H824" stroke="#5fb3ff" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="478" y="270" width="16" height="16" rx="2"/><rect x="506" y="270" width="16" height="16" rx="2"/></g><rect x="494" y="275" width="12" height="6" fill="#e0b84a"/><text x="500" y="266" text-anchor="middle" font-size="12" fill="#e0b84a">JP8</text><path d="M176 312 C300 312 380 312 480 312" fill="none" stroke="#5fb3ff" stroke-width="3"/><path d="M520 312 H824" stroke="#5fb3ff" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="478" y="304" width="16" height="16" rx="2"/><rect x="506" y="304" width="16" height="16" rx="2"/></g><rect x="494" y="309" width="12" height="6" fill="#e0b84a"/><text x="500" y="300" text-anchor="middle" font-size="12" fill="#e0b84a">JP9</text><path d="M176 346 H824" stroke="#939393" stroke-width="3"/><path d="M176 210 H236" stroke="#5fb3ff" stroke-width="3"/><circle cx="242" cy="210" r="6" fill="#5fb3ff"/><text x="500" y="392" text-anchor="middle" font-size="13" fill="#d0d0d0">Pin 6 (CS) ends at this board&rsquo;s converter.</text><text x="812" y="181" text-anchor="end" font-size="13" fill="#b3b3b3">nothing</text></svg>
  </div>
  <figcaption>Contact map from S IN to CHAIN. Pins 1, 2 and 10 pass straight through; pin 6 stops at this board; pin 3 becomes the next board&rsquo;s chip select. All six links are closed as delivered.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Board in the chain</th><th>Its chip select arrives on pin 6 from</th><th>Prime pin with header G_E</th><th>Configuration</th></tr></thead>
  <tbody>
    <tr><td>1 (on G_E)</td><td>G_E pin 6</td><td><code>PD15</code></td><td><code>spi_select_pin = PD15</code></td></tr>
    <tr><td>2</td><td>G_E pin 3, through board 1</td><td><code>PE8</code></td><td><code>spi_select_pin = PE8</code></td></tr>
    <tr><td>3</td><td>G_E pin 4, through boards 1 and 2</td><td><code>PJ7</code></td><td><code>spi_select_pin = PJ7</code></td></tr>
    <tr><td>4</td><td>G_E pin 5, through boards 1 to 3</td><td><code>PJ8</code></td><td><code>spi_select_pin = PJ8</code></td></tr>
    <tr><td>5</td><td>Nothing</td><td>—</td><td>Not possible</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

[Example 3](#config-chain) shows the four boards and their configuration. Another kind of board further down the chain finds the controller pins in the moved order shown above; check that it can live with the pins it gets. Each board takes about 3&nbsp;mA of the 3.3&nbsp;V and 1&nbsp;mA of the 5&nbsp;V on pins 1 and 2.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>3V3 and 5V dark</td><td>No supply: the ribbon cable is unplugged, on the wrong header or the wrong way round, or the links are cut.</td><td>Check the cable is pin 1 to pin 1; measure +3V3 against GND on the back.</td></tr>
    <tr><td>3V3 on, CS dark</td><td>Smoothieware does not read the board: the temperature control is not enabled, its configuration has an error, or <code>spi_select_pin</code> is not this board&rsquo;s chip select.</td><td>Check the startup messages for <code>MAX31855</code> errors; check the pin against the <a href="#chaining">chain table</a>.</td></tr>
    <tr><td><code>M305</code>: <code>open circuit</code></td><td>The probe is not connected, a wire is loose, or the probe is broken.</td><td>Tighten the terminal; measure the probe with an ohmmeter, a few ohms is normal.</td></tr>
    <tr><td><code>M305</code>: <code>short to ground</code> or <code>short to Vcc</code></td><td>A probe wire touches ground or 3.3&nbsp;V, often a grounded-junction probe in a grounded heater block.</td><td>Use an insulated-junction probe; check the leads for damaged insulation.</td></tr>
    <tr><td><code>M305</code>: <code>no SPI slave present</code></td><td>Nothing answers on this chip select: wrong header, wrong pin, a fifth board in the chain, or a cut chain link.</td><td>Use G_E; check <code>spi_select_pin</code> and the chain links JP3 to JP5.</td></tr>
    <tr><td>Reading falls when the probe heats up</td><td>The two probe wires are swapped.</td><td>Swap them on the terminal.</td></tr>
    <tr><td>Reading off by a few degrees at room temperature</td><td>The board is warmer than the air, or a copper joint sits in the probe lead.</td><td>Move the board away from heat; use type K wire for every joint.</td></tr>
    <tr><td>Reading jumps by several degrees</td><td>Interference on the probe leads.</td><td>Twist the two wires; route them away from heater and motor wires.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting). Include the probe&rsquo;s type, how it is mounted, your temperature control lines, and what `M305` replies.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and manufacturer part number, with the screw terminal</td></tr>
    <tr><td><a href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-bom-header-2.54mm.csv">Parts list, 2.54&nbsp;mm row (CSV)</a></td><td>The same, with a pin header in J3H instead of the terminal</td></tr>
    <tr><td><a href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-gerbers.zip">Manufacturing files (ZIP)</a></td><td>Gerber and drill files</td></tr>
    <tr><td><a href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page</td></tr>
    <tr><td><a href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-back.png">Back view (PNG)</a></td><td>A render of the back, with the solder links and test pads</td></tr>
    <tr><td><a href="/images/extensions/spi-thermocouple-breakout/v17/spi-thermocouple-breakout-isometric.png">Perspective view (PNG)</a></td><td>A render of the assembled board</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

Positions are hole centres in millimetres from the corner marked 0, 0, seen from the component side. The four holes take M3 screws; the small locating holes of the two ten-pin sockets are not shown. The board has no cable-tie holes: the board is too small to fit them beside the four mounting holes, so fix the probe lead to the machine near the board instead. The probe wires leave past the bottom edge: leave about 15&nbsp;mm of room there for the wires and a screwdriver.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-tc-mount-mount-t">
  <title id="xb-tc-mount-mount-t">Mounting drawing of the SPI thermocouple breakout, component side: outline 30 by 34 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="330.0" y="78.0" width="300.0" height="340.0" rx="10.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M330.0 56H630.0"/><path d="M330.0 50V62"/><path d="M630.0 50V62"/><path d="M656.0 78.0V418.0"/><path d="M650.0 78.0h12"/><path d="M650.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">30</text>
  <text x="668.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">34</text>
  <circle cx="330.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="318.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M272.0 104.0h30" fill="none"/><path d="M306.0 104.0l-8 -4v8z"/><path d="M272.0 104.0v30" fill="none"/><path d="M272.0 138.0l-4 -8h8z"/></g>
  <text x="310.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="268.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="380.0" cy="178.0" r="16.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M360.0 178.0h40.0M380.0 158.0v40.0" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="364.0" y="214.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 10.00</text>
  <circle cx="580.0" cy="178.0" r="16.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M560.0 178.0h40.0M580.0 158.0v40.0" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="596.0" y="214.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  25.00, 10.00</text>
  <circle cx="380.0" cy="378.0" r="16.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M360.0 378.0h40.0M380.0 358.0v40.0" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="364.0" y="352.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 30.00</text>
  <circle cx="580.0" cy="378.0" r="16.0" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M560.0 378.0h40.0M580.0 358.0v40.0" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="596.0" y="352.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  25.00, 30.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 30 × 34&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>25.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>30.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>25.00</td><td>30.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Values at 3.3&nbsp;V and 5&nbsp;V from the controller unless stated. The last column says where each value comes from: a data sheet, a calculation or the simulation below.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage</td><td>S IN pin 1 (3.3&nbsp;V)</td><td>3.0&nbsp;V</td><td>3.3&nbsp;V</td><td>3.6&nbsp;V</td><td>MAX31855 operating range (data sheet)</td></tr>
    <tr><td>Supply current</td><td>S IN pin 1 (3.3&nbsp;V)</td><td>—</td><td>about 2.8&nbsp;mA</td><td>about 4.1&nbsp;mA</td><td>Converter 0.9&nbsp;mA typical, 1.5&nbsp;mA maximum (data sheet); 3V3 light 1.26&nbsp;mA and CS light 0.32&nbsp;mA (simulated); light timer 0.28&nbsp;mA while active (data sheet); pull-ups 0.33&nbsp;mA each while their line is low (calculated)</td></tr>
    <tr><td>Supply current</td><td>S IN pin 2 (5&nbsp;V)</td><td>—</td><td>1.03&nbsp;mA</td><td>—</td><td>5V light only (simulated); the board works without 5&nbsp;V</td></tr>
    <tr><td>Thermocouple range</td><td>THERMOCOUPLE, type K</td><td>&minus;200&nbsp;&deg;C</td><td>—</td><td>+1350&nbsp;&deg;C</td><td>Converter range (data sheet); the probe&rsquo;s own rating may be lower</td></tr>
    <tr><td>Resolution</td><td>Thermocouple reading</td><td>—</td><td>0.25&nbsp;&deg;C</td><td>—</td><td>Data sheet; the cold-junction reading has 0.0625&nbsp;&deg;C</td></tr>
    <tr><td>Converter error</td><td>Thermocouple reading</td><td>&minus;2&nbsp;&deg;C</td><td>—</td><td>+2&nbsp;&deg;C</td><td>&minus;200 to +700&nbsp;&deg;C; &plusmn;4&nbsp;&deg;C from 700 to 1350&nbsp;&deg;C; &plusmn;6&nbsp;&deg;C over the full range (data sheet). Add the probe&rsquo;s own tolerance</td></tr>
    <tr><td>Conversion time</td><td>Converter</td><td>—</td><td>70&nbsp;ms</td><td>100&nbsp;ms</td><td>Data sheet; Smoothieware V2 reads 20 times a second and averages four readings</td></tr>
    <tr><td>SPI clock</td><td>SCK</td><td>—</td><td>1&nbsp;MHz</td><td>5&nbsp;MHz</td><td>Smoothieware V2 uses 1&nbsp;MHz (firmware); 5&nbsp;MHz is the converter limit (data sheet)</td></tr>
    <tr><td>MISO low level, four boards chained</td><td>MISO, four 10&nbsp;k&Omega; pull-ups</td><td>—</td><td>0.33&nbsp;V</td><td>0.66&nbsp;V</td><td>Simulated at 3.6&nbsp;V, the worst case, with the data sheet output (0.4&nbsp;V at 1.6&nbsp;mA); 1.31&nbsp;mA into the converter pin</td></tr>
    <tr><td>Input filter corner</td><td>THERMOCOUPLE, 10&nbsp;nF, 10&nbsp;m lead</td><td>—</td><td>1.13&nbsp;MHz</td><td>—</td><td>Simulated with 2 &times; 7&nbsp;&Omega; of lead resistance</td></tr>
    <tr><td>Thermocouple to ground</td><td>TC+ and TC&minus;</td><td>0&nbsp;V</td><td>—</td><td>3.3&nbsp;V</td><td>The probe junction must be insulated; a probe touching ground or 3.3&nbsp;V reads as a fault (data sheet)</td></tr>
    <tr><td>Operating temperature</td><td>Board</td><td><b>Open</b></td><td>—</td><td><b>Open</b></td><td>Not established; the converter is rated &minus;40 to +125&nbsp;&deg;C (data sheet). Keep the board away from the heater: its temperature is the cold junction</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

Three circuits were simulated in ngspice: the three lights, the shared MISO line with four boards chained, and the thermocouple input filter. The converter itself has no simulation model. These are not measurements.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Check</th><th>Result</th><th>Accepted range</th></tr></thead>
  <tbody>
    <tr><td>3V3 light current (green, 1&nbsp;k&Omega;)</td><td>1.26&nbsp;mA</td><td>0.5 to 2.0&nbsp;mA</td></tr>
    <tr><td>5V light current (red, 3.3&nbsp;k&Omega;)</td><td>1.03&nbsp;mA</td><td>0.4 to 1.5&nbsp;mA</td></tr>
    <tr><td>CS light current (blue, 680&nbsp;&Omega; from the timer output)</td><td>0.32&nbsp;mA</td><td>0.1 to 2.0&nbsp;mA</td></tr>
    <tr><td>MISO low level with four pull-ups closed, 3.6&nbsp;V supply</td><td>0.33&nbsp;V</td><td>up to 0.66&nbsp;V</td></tr>
    <tr><td>Current into the converter&rsquo;s data pin, four pull-ups, 3.6&nbsp;V</td><td>1.31&nbsp;mA</td><td>up to 1.6&nbsp;mA</td></tr>
    <tr><td>Thermocouple input filter corner</td><td>1.13&nbsp;MHz</td><td>0.1 to 10&nbsp;MHz</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: datasheets {#datasheets}

The first page of each important part&rsquo;s datasheet. Click a page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="/images/extensions/spi-thermocouple-breakout/datasheets/max31855.pdf"><img src="/images/extensions/spi-thermocouple-breakout/datasheets/max31855-page1.png" alt="First page of the MAX31855 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/spi-thermocouple-breakout/datasheets/max31855.pdf">MAX31855 Cold-Junction Compensated Thermocouple-to-Digital Converter</a> — Maxim Integrated (now Analog Devices), revision 5, 13 pages. The converter U1 (MAX31855KASA+, type K).</figcaption>
</figure>
<figure class="xb-fig">
  <a href="/images/extensions/spi-thermocouple-breakout/datasheets/sn74lvc1g123.pdf"><img src="/images/extensions/spi-thermocouple-breakout/datasheets/sn74lvc1g123-page1.png" alt="First page of the SN74LVC1G123 datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="/images/extensions/spi-thermocouple-breakout/datasheets/sn74lvc1g123.pdf">SN74LVC1G123 Single Retriggerable Monostable Multivibrator With Schmitt-Trigger Inputs</a> — Texas Instruments, revision E, 32 pages. The CS light timer U2.</figcaption>
</figure>
{:/nomarkdown}

Other parts: the input capacitor is a Murata [GRM1885C1H103JA01](https://www.murata.com/en-global/products/productdetail?partno=GRM1885C1H103JA01%23) (10&nbsp;nF, C0G), the terminal a Phoenix Contact MKDS 1,5/2 ([1715721](https://www.phoenixcontact.com/en-pc/products/pcb-terminal-block-mkds-15-2-1715721)), the sockets Samtec SHF-105-01-L-D-TH-LC.

See all boards on the [extension boards](/extension-boards) page.
