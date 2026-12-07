---
layout: default
title: "RS485/SPINDLE CONTROL BREAKOUT (bouni)"
description: "Isolated RS-485 interface for variable-frequency drives, with a screw terminal and an RJ11 jack: pinout, wiring and firmware limits."
permalink: /extensions/rs485-spindle-control-breakout
redirect_from:
  - /extensions/bouni-rs485-spindle-control
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Spindle</p>
    <span id="rs485-spindle-control-breakout"></span>
    <p class="xb-lead">An isolated RS-485 serial interface between the controller and a variable-frequency drive. The drive connects to a 5&nbsp;mm screw terminal or to an RJ11 jack, and five lights show power and bus traffic.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
      <a class="xb-btn" href="#downloads">Downloads</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/rs485-spindle-control-breakout/rs485-spindle-control-breakout-diagram.webp" alt="Top view of the RS-485 spindle control breakout: the U IN and CHAIN sockets along the top edge, a row of five lights marked 5V, ISO, DIR, TX and RX, the ISOW1412 transceiver in the middle between the HOST and FIELD markings, and along the bottom edge a three-way screw terminal with a 2.54 mm row behind it and an RJ11 jack. A mounting hole sits near each corner.">
    <figcaption>Top view with the screw terminal fitted, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  Smoothieware V2 has no Modbus or drive-command module, so it cannot yet talk to a drive through this board. Smoothieware V1 drives Huanyang drives only. If you have a use case for this board but no support for it in the firmware, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>: we will implement it, or help you implement it, when the idea could serve others too.
</sl-alert>
<div class="xb-stats">
  <div class="xb-stat"><b>RS-485</b><span>half duplex, isolated</span></div>
  <div class="xb-stat"><b>ISOW1412</b><span>transceiver with its own isolated supply</span></div>
  <div class="xb-stat"><b>terminal + RJ11</b><span>two ways to reach the drive</span></div>
  <div class="xb-stat"><b>5</b><span>status lights</span></div>
  <div class="xb-stat"><b>120 Ω</b><span>termination on a solder link</span></div>
  <div class="xb-stat"><b>50 × 50 mm</b><span>board size with four M3 mounting holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <b>A serial link is not a stop circuit.</b> If the controller crashes or the cable comes loose, the drive keeps its last command. Keep an independent way of stopping the spindle, and keep mains and motor wiring away from this board. For drives that take an analog speed command, see <a href="/extensions/analog-spindle-control-breakout">ANALOG SPINDLE CONTROL BREAKOUT (bouni)</a>.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Function</td><td>Isolated half-duplex RS-485 interface for drive control</td></tr>
    <tr><td>Bus connectors</td><td>J3 5&nbsp;mm screw terminal A+, B−, GND (or the 2.54&nbsp;mm row J3H behind it), and J4 RJ11 jack, contact 4 A+, contact 3 B−</td></tr>
    <tr><td>Host connector</td><td>J1 (Gadgeteer): direction on contact 3, UART transmit 4, receive 5; chain on J2</td></tr>
    <tr><td>Transceiver</td><td><a href="/images/extensions/rs485-spindle-control-breakout/datasheets/isow1412.pdf">ISOW1412</a>, up to 500&nbsp;kbit/s, 1/8 unit load, field side at 3.3&nbsp;V</td></tr>
    <tr><td>Bus protection</td><td><a href="/images/extensions/rs485-spindle-control-breakout/datasheets/sm712.pdf">SM712</a> surge diodes</td></tr>
    <tr><td>Supplies</td><td>5&nbsp;V and 3.3&nbsp;V from the host connector; the field side is powered across the barrier by the ISOW1412</td></tr>
    <tr><td>Termination</td><td>R4, 120&nbsp;Ω, through link SJ1 (open as delivered)</td></tr>
    <tr><td>Lights</td><td>5V, ISO, DIR, TX, RX, each on its own rear link</td></tr>
    <tr><td>Size</td><td>50 × 50&nbsp;mm, four M3 holes on a 40 × 40&nbsp;mm pattern</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Board tour {#tour}

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated component-side drawing">
    <div class="xb-tour-stage">
      <img src="/images/extensions/rs485-spindle-control-breakout/rs485-spindle-control-breakout-diagram.webp" alt="Component-side drawing of the RS-485 spindle control breakout">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:34.7%;top:8.1%" aria-label="1: Host input J1">1<span class="xb-pop"><b>Host input J1</b> — Keyed Gadgeteer socket marked U IN. Contact 3 is direction, 4 UART transmit, 5 UART receive.</span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:65.5%;top:8.1%" aria-label="2: Chain output J2">2<span class="xb-pop"><b>Chain output J2</b> — Passes the socket on to another board. Contacts 3 to 5 stop here as delivered.</span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:48.1%;top:19.1%" aria-label="3: Status lights">3<span class="xb-pop"><b>Status lights</b> — Red 5V, green ISO, blue DIR, TX and RX. Each has a rear disconnect link.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-4" style="left:80.7%;top:31.2%" aria-label="4: Light buffers U2 and U3">4<span class="xb-pop"><b>Light buffers U2 and U3</b> — Drive the TX and RX lights so the lights never load the UART lines.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:50.1%;top:45.8%" aria-label="5: Isolated transceiver U1">5<span class="xb-pop"><b>Isolated transceiver U1</b> — ISOW1412. The only part that crosses the copper-free band between HOST and FIELD.</span></a>
      <a class="xb-mk xb-pr" href="#tour-6" style="left:87.0%;top:58.5%" aria-label="6: Termination R4">6<span class="xb-pop"><b>Termination R4</b> — 120 Ω across the bus when rear link SJ1 is closed.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:49.9%;top:71.0%" aria-label="7: Bus protection D1">7<span class="xb-pop"><b>Bus protection D1</b> — SM712 surge diodes on A+ and B−.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:34.7%;top:71.7%" aria-label="8: Alternate row J3H">8<span class="xb-pop"><b>Alternate row J3H</b> — Three 2.54 mm pads in the same order as J3: A+, B−, GND.</span></a>
      <a class="xb-mk" href="#tour-9" style="left:34.7%;top:85.8%" aria-label="9: Bus terminal J3">9<span class="xb-pop"><b>Bus terminal J3</b> — 5 mm screw terminal, wire openings at the board edge.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:67.8%;top:80.1%" aria-label="10: RJ11 jack J4">10<span class="xb-pop"><b>RJ11 jack J4</b> — Contact 4 A+, contact 3 B−, as on Delta drives. Rear links SJ3 and SJ4 swap the pair.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Host input J1</b> — Keyed Gadgeteer socket marked U IN. Contact 3 is direction, 4 UART transmit, 5 UART receive.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain output J2</b> — Passes the socket on to another board. Contacts 3 to 5 stop here as delivered.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Status lights</b> — Red 5V, green ISO, blue DIR, TX and RX. Each has a rear disconnect link.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Light buffers U2 and U3</b> — Drive the TX and RX lights so the lights never load the UART lines.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Isolated transceiver U1</b> — ISOW1412. The only part that crosses the copper-free band between HOST and FIELD.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Termination R4</b> — 120 Ω across the bus when rear link SJ1 is closed.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Bus protection D1</b> — SM712 surge diodes on A+ and B−.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Alternate row J3H</b> — Three 2.54 mm pads in the same order as J3: A+, B−, GND.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Bus terminal J3</b> — 5 mm screw terminal, wire openings at the board edge.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>RJ11 jack J4</b> — Contact 4 A+, contact 3 B−, as on Delta drives. Rear links SJ3 and SJ4 swap the pair.</div></li>
  </ol>
  <figcaption>Select a marker to jump to its description. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

<span id="connect-and-try-it"></span>

### Host connector J1

On Smoothieboard V2 Prime, header G_D puts UART0 on contacts 4 and 5, so a straight ribbon cable from G_D lines up with this board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>J1 contact</th><th>Connected to</th><th>On Prime G_D</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><code>+3V3</code>, host logic supply of the transceiver</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><code>+5V</code>, transceiver power and lights</td><td>5 V</td></tr>
    <tr><td>3</td><td><code>RS485_DIR</code>: high sends, low listens (10 kΩ pull-down)</td><td>PE7</td></tr>
    <tr><td>4</td><td><code>UART_TX</code>, data from the controller to the bus</td><td>PD8, UART0 TX</td></tr>
    <tr><td>5</td><td><code>UART_RX</code>, data from the bus to the controller (10 kΩ pull-up)</td><td>PB11, UART0 RX</td></tr>
    <tr><td>6 to 9</td><td>not used, passed straight to J2</td><td>PWM1_1 to PWM1_4</td></tr>
    <tr><td>10</td><td><code>GND</code></td><td>ground</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Bus terminal J3 and row J3H

Fit either the 5&nbsp;mm screw terminal J3 or the 2.54&nbsp;mm row J3H behind it. Both have the same order, printed as A+ B− GND over the row.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>J3 or J3H pin</th><th>Label</th><th>Connects to</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><code>A+</code></td><td>The drive&rsquo;s positive RS-485 line (Delta SG+; often marked RS+ or 485+ elsewhere)</td></tr>
    <tr><td>2</td><td><code>B−</code></td><td>The drive&rsquo;s negative RS-485 line (Delta SG−; often marked RS− or 485−)</td></tr>
    <tr><td>3</td><td><code>GND</code></td><td>Isolated field ground. Connect only to a drive terminal that the manual names as the RS-485 signal ground.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### RJ11 jack J4

There is no universal pinout for RS-485 on an RJ11 jack. J4 follows Delta drives such as the VFD-M, which put the pair on the two centre contacts. J4 is wired in parallel with J3, so both reach the same bus.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>J4 contact</th><th>As delivered</th><th>Rear link</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>not connected (Delta puts +15&nbsp;V here)</td><td>—</td></tr>
    <tr><td>2</td><td>not connected; field ground when SJ2 is closed</td><td>SJ2, open</td></tr>
    <tr><td>3</td><td><code>B−</code></td><td>SJ3, three pads: 1-2 bridged gives B−, 2-3 gives A+</td></tr>
    <tr><td>4</td><td><code>A+</code></td><td>SJ4, three pads: 1-2 bridged gives A+, 2-3 gives B−</td></tr>
    <tr><td>5, 6</td><td>not connected</td><td>—</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

To swap the pair for a device that uses the opposite order, cut the 1-2 bridge on both SJ3 and SJ4 and bridge pads 2-3 on both. Always change the two links together. The contact numbers follow the jack drawing and assume a straight six-wire cable (contact 1 to contact 1); a flat telephone cable reverses the order.

### Chain connector J2

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>J2 contact</th><th>Connected to</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><code>+3V3</code></td></tr>
    <tr><td>2</td><td><code>+5V</code></td></tr>
    <tr><td>3 to 5</td><td>J1 contacts 3 to 5 through rear links JP3 to JP5, open as delivered</td></tr>
    <tr><td>6 to 9</td><td>J1 contacts 6 to 9, directly</td></tr>
    <tr><td>10</td><td><code>GND</code></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Status indicators

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
<thead><tr><th>Light</th><th>Shows</th><th>Rear link</th></tr></thead>
<tbody>
<tr><td>Red 5V</td><td>Host 5 V is present.</td><td>JP10</td></tr>
<tr><td>Green ISO</td><td>The transceiver&rsquo;s isolated field supply is running.</td><td>JP11</td></tr>
<tr><td>Blue DIR</td><td>The direction line is high: the board is sending.</td><td>JP12</td></tr>
<tr><td>Blue TX</td><td>Flickers while the controller transmits.</td><td>JP13</td></tr>
<tr><td>Blue RX</td><td>Flickers while data arrives from the bus.</td><td>JP14</td></tr>
</tbody>
</table></div>
{:/nomarkdown}

A light can be disconnected by cutting its own rear link with the board unpowered. At 9600 bit/s a short command is a brief flicker.

### Rear links and test points

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Item</th><th>Purpose</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>SJ1</td><td>Connects the 120 Ω termination R4 across A+ and B−</td><td>open</td></tr>
    <tr><td>SJ2</td><td>Field ground to J4 contact 2</td><td>open</td></tr>
    <tr><td>SJ3, SJ4</td><td>Pair order on J4</td><td>contact 4 A+, contact 3 B−</td></tr>
    <tr><td>JP3 to JP5</td><td>Pass J1 contacts 3 to 5 on to J2</td><td>open</td></tr>
    <tr><td>TP1, TP2, TP6</td><td>Host ground, 5 V, 3.3 V</td><td>—</td></tr>
    <tr><td>TP3, TP4, TP5</td><td>Direction, UART transmit, UART receive</td><td>—</td></tr>
    <tr><td>TP7</td><td>Transceiver fault output (low on a fault)</td><td>—</td></tr>
    <tr><td>TP8, TP9</td><td>Field ground and isolated 3.3 V supply</td><td>—</td></tr>
    <tr><td>TP10, TP11</td><td>Bus lines A+ and B−</td><td>—</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>RS-485 board</b><span>Built from the design files</span></div>
  <div class="xb-card"><b>Ribbon cable</b><span>10-way, keyed, for the power-up check on Prime</span></div>
  <div class="xb-card"><b>A supported drive</b><span>Huanyang HY series with Smoothieware V1; others need firmware support</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

This check powers the board from Smoothieboard V2 Prime and needs no firmware support. Leave the drive disconnected.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Power-up check: a ribbon cable from Prime header G_D to J1">
  <div style="min-width: 42rem">
    <img src="/images/extensions/rs485-spindle-control-breakout/prime-rs485-power-up-wiring.png" alt="A ten-way ribbon cable runs from Prime header G_D to the board's U IN socket J1, red stripe on pin 1. G_D pin 3 (PE7) is direction, pin 4 UART0 transmit, pin 5 UART0 receive. With power on, the red 5V and green ISO lights are lit. On the rear, TP9 to TP8 reads about 3.3 V.">
  </div>
  </div>
  <figcaption>Power-up check: one ribbon cable from Prime header G_D. The bus terminals stay open.</figcaption>
</figure>
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Connect the ribbon</h3>
    <p>With power off, plug a keyed 10-way ribbon cable into Prime header G_D and into J1 (U IN). The red stripe marks pin 1 at both ends.</p>
  </li>
  <li class="xb-step">
    <h3>Power up</h3>
    <p>Power the Prime. The red 5V and the green ISO lights come on. DIR, TX and RX stay dark while nothing is sent.</p>
    <p class="xb-expect">Red 5V and green ISO lit, the three blue lights dark.</p>
  </li>
  <li class="xb-step">
    <h3>Measure the isolated supply</h3>
    <p>On the rear, measure from TP8 (field ground) to TP9 (isolated supply) with a DC voltmeter. The ISOW1412 makes this supply from host 5 V.</p>
    <p class="xb-expect">About 3.3 V. Between host ground TP1 and field ground TP8 there is no connection.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

<span id="smoothieware-use"></span>

| You want | Module | Example |
| --- | --- | --- |
| Run a Huanyang spindle from Smoothieware V1 | Spindle, `spindle.type modbus`, `spindle.vfd_type huanyang` | [V1 with a Huanyang drive](#v1-huanyang) |
| Run a drive from Smoothieware V2 | None yet: V2 has no Modbus, Huanyang or drive-command module | See the note at the top of this page |

### Smoothieware V1 with a Huanyang drive {#v1-huanyang}

Smoothieware V1 boards have no Gadgeteer sockets, so wire J1 by contact number with single wires: J1 contact 1 to 3.3 V, contact 2 to 5 V, contact 10 to ground, and three free GPIO pins to contacts 3, 4 and 5. The pins below are the example pins of the V1 sample configuration; pick free pins from your board&rsquo;s [pinout](/pinout) instead if these are taken.

```ini
spindle.enable            true
spindle.type              modbus      # the RS-485 spindle module
spindle.vfd_type          huanyang    # the only drive type V1 supports
spindle.rx_pin            2.6         # from J1 contact 5 (UART_RX, data from the drive)
spindle.tx_pin            2.4         # to J1 contact 4 (UART_TX, data to the drive)
spindle.dir_pin           2.5         # to J1 contact 3 (RS485_DIR, high while sending)
```

The setting names and the drive type come from `SpindleMaker.cpp` and `ModbusSpindleControl.cpp` in the [Smoothieware V1 source](https://github.com/Smoothieware/Smoothieware/tree/edge/src/modules/tools/spindle). In the V1 sample file the comments on `rx_pin` and `tx_pin` are swapped; the source reads `rx_pin` as the receive line. V1 sends at 9600 bit/s, 8 data bits, no parity, 1 stop bit, with a software serial port, and sets the direction pin high while it sends. `M3 S12000` starts the spindle at 12000 RPM, `M5` stops it and `M957` reports the speed the drive returns. More settings are on the [spindle module](/spindle-module) page.

Set these parameters on the Huanyang drive, as listed in the V1 source:

| Parameter | Value | Meaning |
| --- | --- | --- |
| PD001 | 2 | Run commands from the RS-485 port |
| PD002 | 2 | Frequency from the RS-485 port |
| PD023 | 1 | Reverse run enabled |
| PD163 | 1 | Drive address 1 |
| PD164 | 1 | 9600 bit/s |
| PD165 | 3 | RTU, 8N1 |

Good to know:

- V1 converts speed to drive frequency as RPM ÷ 60 in whole hertz, which suits a two-pole spindle: 24000 RPM asks for 400 Hz. Check the drive&rsquo;s frequency limits for your spindle.
- The Huanyang protocol is not standard Modbus. Other drives need their own firmware support.
- The serial link does not replace a stop circuit; see [Emergency Stop](/emergencystop).

## Connecting a drive {#drive}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Bus wiring to a Huanyang drive or a Delta VFD-M drive">
  <div style="min-width: 42rem">
    <img src="/images/extensions/rs485-spindle-control-breakout/rs485-drive-wiring.png" alt="J3 pin 1 (A+) goes to the Huanyang RS-485 + terminal and J3 pin 2 (B-) to the - terminal. Alternatively a straight six-wire cable joins J4 to the RS-485 jack of a Delta VFD-M drive, contact 4 SG+ and contact 3 SG-.">
  </div>
  </div>
  <figcaption>Two pair wires from J3 to a Huanyang drive, or a straight six-wire cable from J4 to a Delta VFD-M. The drive boxes are simplified drawings.</figcaption>
</figure>
{:/nomarkdown}

With the drive switched off and discharged as its manual says, connect the pair with a twisted pair cable:

- **Huanyang HY series:** J3 A+ to the drive&rsquo;s RS-485 + terminal and J3 B− to its − terminal; the terminal names vary between models, so check the drive manual. Set the parameters above. If the drive does not answer, swap A+ and B−: makers disagree on the names.
- **Delta VFD-M:** a straight six-wire cable from J4 to the drive&rsquo;s RS-485 jack puts A+ on SG+ (contact 4) and B− on SG− (contact 3). Smoothieware has no Delta driver. For use with other host software, the drive manual lists Pr.00 = 03 (frequency from RS-485), Pr.01 = 03 or 04 (run commands from RS-485), Pr.88 = drive address, Pr.89 = 01 (9600 bit/s) and Pr.92 = 03 (Modbus RTU, 8N2).

Close SJ1 when this board is at one end of the bus, which is the usual case with one drive. Many drives have their own termination setting for the other end.

## How it works {#how-it-works}

The [ISOW1412](/images/extensions/rs485-spindle-control-breakout/datasheets/isow1412.pdf) carries data and its own field-side power across the isolation barrier. When the direction line on J1 contact 3 is high, the transceiver drives the bus from UART transmit; when it is low, or the pin is released, it listens and passes the bus to UART receive. On the field side it runs at 3.3&nbsp;V, which keeps the 5&nbsp;V draw from the host low. The [SM712](/images/extensions/rs485-spindle-control-breakout/datasheets/sm712.pdf) clamps surges on the bus lines. The green ISO light is driven from the transceiver&rsquo;s isolated-supply status through a [BSS138](/images/extensions/rs485-spindle-control-breakout/datasheets/bss138.pdf), and two [74AHCT1G04](/images/extensions/rs485-spindle-control-breakout/datasheets/sn74ahct1g04.pdf) buffers drive the TX and RX lights.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Data path: the direction line selects sending or listening">
  <svg viewBox="0 0 1000 130" role="img" aria-labelledby="xb-bsmr-path"><title id="xb-bsmr-path">UART transmit and receive and the direction line on J1 cross the isolation barrier inside the ISOW1412 to the RS-485 bus on J3 and J4.</title><rect x="20" y="20" width="218" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="129" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Controller UART</text><text x="129" y="82" text-anchor="middle" font-size="12" fill="#b3b3b3">J1 contacts 3, 4, 5</text><path d="M240 65H262" stroke="#5fb3ff" stroke-width="3"/><path d="M260 58L269 65L260 72Z" fill="#5fb3ff"/><rect x="271" y="20" width="218" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="380" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Isolated transceiver U1</text><text x="380" y="82" text-anchor="middle" font-size="12" fill="#b3b3b3">ISOW1412, data and power</text><path d="M491 65H513" stroke="#5fb3ff" stroke-width="3"/><path d="M511 58L520 65L511 72Z" fill="#5fb3ff"/><rect x="522" y="20" width="218" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="631" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Protection and termination</text><text x="631" y="82" text-anchor="middle" font-size="12" fill="#b3b3b3">SM712, 120 Ω on SJ1</text><path d="M742 65H764" stroke="#5fb3ff" stroke-width="3"/><path d="M762 58L771 65L762 72Z" fill="#5fb3ff"/><rect x="773" y="20" width="207" height="90" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="876" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Drive bus</text><text x="876" y="82" text-anchor="middle" font-size="12" fill="#b3b3b3">J3 or J4: A+, B−</text></svg>
  </div>
  <figcaption>Data path: the direction line selects sending or listening.</figcaption>
</figure>
{:/nomarkdown}

## Chaining {#chaining}

J2 passes the Gadgeteer socket on to a further board. The direction and UART contacts 3 to 5 are used by this board and stop here as delivered. Contacts 6 to 9 have no link and always pass on, so on Prime G_D the PWM pins stay available to the next board.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-rs485-spindle-control-breakout" board="RS-485 board" in_label="U IN" chain_label="CHAIN" lane1="pin 2, 5 V (pins 1, 6 to 10 likewise, no link)" s1="direct" lane2="pin 3, direction" s2="open" lane3="pin 4, UART transmit" s3="open" caption="On this board contacts 6 to 9 have no links either: they pass on directly, like power and ground. Contacts 3, 4 and 5 stop here as delivered." %}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contacts</th><th>Link as designed</th><th>On CHAIN</th></tr></thead>
  <tbody>
    <tr><td>1, 2, 10</td><td>none, wired through</td><td>3.3 V, 5 V, ground</td></tr>
    <tr><td>6, 7, 8, 9</td><td>none, wired through</td><td>passed on</td></tr>
    <tr><td>3 (direction), 4 (transmit), 5 (receive)</td><td>JP3 to JP5, open</td><td>stop here</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Check</th></tr></thead>
  <tbody>
    <tr><td>Green ISO light dark</td><td>Check 5 V on J1 contact 2 (TP2) and 3.3 V on contact 1 (TP6). TP7 low means the transceiver reports a fault.</td></tr>
    <tr><td>TX flickers, DIR never lights</td><td>The direction pin is not driven. Check the <code>dir_pin</code> setting and the wire to J1 contact 3.</td></tr>
    <tr><td>TX and DIR flicker, RX never does</td><td>The drive does not answer. Check A+ and B− (swap them once), the drive address, speed and format parameters, and the termination.</td></tr>
    <tr><td>Works on J3 but not on J4</td><td>Check the cable: a flat telephone cable reverses the contacts. Use a straight cable or swap SJ3 and SJ4.</td></tr>
    <tr><td>No light at all</td><td>Check the ribbon orientation and that links JP10 and JP11 are not cut.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting).

## Downloads {#downloads}

- [Schematic PDF](/images/extensions/rs485-spindle-control-breakout/schematic.pdf)
- [KiCad project](/images/extensions/rs485-spindle-control-breakout/kicad-project.zip) and [bill of materials](/images/extensions/rs485-spindle-control-breakout/bom.csv)
- [Screw terminal assembly from above](/images/extensions/rs485-spindle-control-breakout/populated-top.png), [rear view](/images/extensions/rs485-spindle-control-breakout/populated-bottom.png) and [perspective view](/images/extensions/rs485-spindle-control-breakout/populated-isometric.png)
- [Alternate 2.54 mm row assembly from above](/images/extensions/rs485-spindle-control-breakout/pin-header-top.png) and [perspective view](/images/extensions/rs485-spindle-control-breakout/pin-header-isometric.png)
- [Bare front view](/images/extensions/rs485-spindle-control-breakout/bare-top.png) and [bare rear](/images/extensions/rs485-spindle-control-breakout/bare-bottom.png)

The board is a design that has not yet been built or measured. The RJ11 jack in the bill of materials (Amphenol 54601-906WPLF) is listed as obsolete; choose a stocked jack with the same footprint before ordering.

## Mounting {#mounting}

Use four M3 standoffs on a 40 × 40 mm grid. Leave room to unplug the ribbon cables, the RJ11 plug and to reach the terminal screws. Keep brackets and other metal away from the copper-free band across the middle of the board.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-rs485-spindle-mount-t">
  <title id="xb-rs485-spindle-mount-t">Mounting drawing of the RS-485 spindle control breakout, component side: outline 50 by 50 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="310.0" y="78.0" width="340.0" height="340.0" rx="0.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M310.0 56H650.0"/><path d="M310.0 50V62"/><path d="M650.0 50V62"/><path d="M676.0 78.0V418.0"/><path d="M670.0 78.0h12"/><path d="M670.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">50</text>
  <text x="688.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">50</text>
  <circle cx="310.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="298.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M252.0 104.0h30" fill="none"/><path d="M286.0 104.0l-8 -4v8z"/><path d="M252.0 104.0v30" fill="none"/><path d="M252.0 138.0l-4 -8h8z"/></g>
  <text x="290.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="248.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <rect x="310.0" y="208.6" width="340.0" height="51.7" fill="#2a3340" opacity=".8"/>
  <text x="480.0" y="239.0" text-anchor="middle" font-size="12" fill="#a9b4c2">copper-free isolation band, y 19.2 to 26.8</text>
  <circle cx="344.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M329.1 112.0h29.8M344.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="333.1" y="142.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="616.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M601.1 112.0h29.8M616.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="626.9" y="142.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  45.00, 5.00</text>
  <circle cx="344.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M329.1 384.0h29.8M344.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="333.1" y="363.1" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 45.00</text>
  <circle cx="616.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M601.1 384.0h29.8M616.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="626.9" y="363.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  45.00, 45.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 50 × 50&nbsp;mm, square corners, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>45.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>45.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>45.00</td><td>45.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

These values come from the datasheets, the design files and a circuit simulation of the design; none is a measurement of a built board. A dash means the design gives no value for it.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Host 5 V current</td><td>J1 contact 2</td><td>—</td><td>—</td><td>136 mA</td><td>Calculated planning maximum: transceiver maximum at 500 kbit/s plus all lights</td></tr>
    <tr><td>Logic levels</td><td>J1 contacts 3 to 5</td><td>—</td><td>3.3 V</td><td>—</td><td>Transceiver logic supply from J1 contact 1</td></tr>
    <tr><td>Data rate</td><td>J3, J4</td><td>—</td><td>9600 bit/s with V1</td><td>500 kbit/s</td><td><a href="/images/extensions/rs485-spindle-control-breakout/datasheets/isow1412.pdf">ISOW1412</a> datasheet</td></tr>
    <tr><td>Differential output</td><td>A+ to B−</td><td>1.5 V</td><td>—</td><td>—</td><td>Datasheet minimum with 54 Ω load (both ends terminated); simulated 1.56 V</td></tr>
    <tr><td>Termination</td><td>A+ to B−</td><td>—</td><td>120 Ω</td><td>—</td><td>Only with SJ1 closed</td></tr>
    <tr><td>Isolated supply</td><td>TP9 to TP8</td><td>—</td><td>3.3 V</td><td>—</td><td>ISOW1412 set for 3.3 V field operation, ±5 % per datasheet</td></tr>
    <tr><td>Host to field copper spacing</td><td>Isolation band</td><td>7.6 mm</td><td>—</td><td>—</td><td>Measured in the design files (7.60 mm top, 8.20 mm bottom). The isolation rating is the transceiver&rsquo;s (5 kV<sub>RMS</sub> per UL 1577); no rating is claimed for the board.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Design source {#sources}

The downloadable KiCad sources and circuit drawings describe the board shown above. See the [spindle control breakout family](/extensions/spindle-control-breakouts) to compare drive interfaces, or browse all [extension boards](/extension-boards).

## Component datasheets {#datasheets}

{::nomarkdown}
<div class="xb-cards">
<figure class="xb-card"><a href="/images/extensions/rs485-spindle-control-breakout/datasheets/isow1412.pdf"><img width="145" loading="lazy" src="/images/extensions/rs485-spindle-control-breakout/datasheets/isow1412-first-page.png" alt="First page of the ISOW1412 datasheet"><b>ISOW1412 datasheet</b></a><figcaption>Isolated RS-485 transceiver with integrated isolated power. Texas Instruments, 54 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/rs485-spindle-control-breakout/datasheets/sm712.pdf"><img width="145" loading="lazy" src="/images/extensions/rs485-spindle-control-breakout/datasheets/sm712-first-page.png" alt="First page of the SM712 datasheet"><b>SM712 datasheet</b></a><figcaption>Asymmetrical surge protection diode array for RS-485. 5 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/rs485-spindle-control-breakout/datasheets/sn74ahct1g04.pdf"><img width="145" loading="lazy" src="/images/extensions/rs485-spindle-control-breakout/datasheets/sn74ahct1g04-first-page.png" alt="First page of the SN74AHCT1G04 datasheet"><b>SN74AHCT1G04 datasheet</b></a><figcaption>Single inverter gate driving the TX and RX lights. Texas Instruments, 24 pages.</figcaption></figure>
<figure class="xb-card"><a href="/images/extensions/rs485-spindle-control-breakout/datasheets/bss138.pdf"><img width="145" loading="lazy" src="/images/extensions/rs485-spindle-control-breakout/datasheets/bss138-first-page.png" alt="First page of the BSS138 datasheet"><b>BSS138 datasheet</b></a><figcaption>N-channel MOSFET switching the ISO and DIR lights. onsemi, 8 pages.</figcaption></figure>
<div class="xb-card"><b><a href="https://cdn.amphenol-icc.com/media/wysiwyg/files/drawing/c-bmj-0082.pdf">RJ11 jack drawing</a></b><span>Amphenol 54601 series, 6-position horizontal jack (maker&rsquo;s drawing, not copied here).</span></div>
</div>
{:/nomarkdown}
