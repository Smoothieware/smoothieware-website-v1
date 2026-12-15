---
layout: default
title: "RS232 BREAKOUT (bouni)"
description: "Isolated three-wire RS-232 breakout with a male DE-9 and screw terminals. Find cable wiring, pinouts, and Smoothieware support."
permalink: /extensions/rs232-breakout
redirect_from:
  - /extensions/bouni-rs232-spindle-control
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <span id="rs232-breakout"></span>
    <p class="xb-lead">Connect your controller's serial port to a spindle drive with a three-wire RS-232 interface, using a nine-pin cable or individual wires.</p>
    <p class="xb-badge">Prototype design · revision v01 · hardware tests pending</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Check your cable</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img class="no-zoom" src="https://assets.smoothieware.org/images/extensions/rs232-breakout/v01/rs232-breakout-diagram.png" alt="Black RS-232 breakout with a male nine-pin connector and green screw terminals at the bottom, and two ribbon sockets at the top.">
    <figcaption>Top-view drawing of revision v01 with the screw terminal fitted.</figcaption>
  </figure>
</div>

<sl-alert variant="warning" open>
  <strong>Revision v01 is a prototype design awaiting hardware tests.</strong> Electrical values come from the component datasheets and the supply-drop model. Email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a> if you need the board for an application.
</sl-alert>
<sl-alert variant="primary" open>
  <strong>SmoothieV2 has no spindle-drive protocol for this interface.</strong> You need host software that speaks your drive's protocol. If firmware support would help your application, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a> for help with implementation.
</sl-alert>

<div class="xb-stats">
  <div class="xb-stat"><b>RS-232</b><span>point-to-point serial</span></div>
  <div class="xb-stat"><b>DE-9</b><span>male, PC-style pinout</span></div>
  <div class="xb-stat"><b>3 wires</b><span>transmit, receive, signal ground</span></div>
  <div class="xb-stat"><b>5 mm</b><span>screw-terminal pitch</span></div>
  <div class="xb-stat"><b>3.3 V</b><span>controller logic</span></div>
  <div class="xb-stat"><b>5 V</b><span>controller supply</span></div>
</div>
{:/nomarkdown}

## Tech specs {#specs}

| Feature | Specification |
| --- | --- |
| Serial link | Isolated, full duplex, one controller and one drive |
| Drive connectors | Male DE-9 (often called DB9), three-position 5 mm screw terminal, and parallel 2.54 mm pin-header footprint |
| Host connector | Keyed ten-pin Gadgeteer ribbon connector, type U or K with hardware serial |
| Board outline | 70 × 50 mm, with four M3 mounting holes on a 60 × 40 mm grid |
| Flow control | Three-wire link, with hardware handshaking disabled |
| Chaining | Same pin numbers on IN and CHAIN. Transmit and receive stop at this board by default. |
| Transceiver | [Analog Devices ADM3251E](https://assets.smoothieware.org/datasheets/8d2fc83259e1b52f/adm3251e.pdf) |
| Logic translator | [Texas Instruments TXU0202](https://assets.smoothieware.org/datasheets/f8e3f51edcccf12c/txu0202.pdf) |

See the [electrical specifications](#electrical) for the component limits and their conditions.

## Board tour {#tour}

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the RS-232 breakout">
    <div class="xb-tour-stage">
      <img src="https://assets.smoothieware.org/images/extensions/rs232-breakout/v01/rs232-breakout-diagram.png" alt="Top view of the connectors, lights and isolated transceiver" loading="lazy">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:24.6%;top:6.9%" aria-label="1: Controller IN">1<span class="xb-pop"><b>Controller IN</b> — Keyed ribbon cable to the controller serial socket.</span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:56.4%;top:6.9%" aria-label="2: CHAIN">2<span class="xb-pop"><b>CHAIN</b> — Carries power and the unused contacts to the next board.</span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:69.4%;top:15.7%" aria-label="3: 5 V light">3<span class="xb-pop"><b>5 V light</b> — Red when the controller supplies 5 V.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-4" style="left:76.4%;top:15.7%" aria-label="4: TX light">4<span class="xb-pop"><b>TX light</b> — Blue when the host transmits.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-5" style="left:83.3%;top:15.7%" aria-label="5: RX light">5<span class="xb-pop"><b>RX light</b> — Blue when the host receives.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:32.8%;top:40.3%" aria-label="6: Isolated transceiver">6<span class="xb-pop"><b>Isolated transceiver</b> — Transfers serial data and supplies the isolated field circuit.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:46.2%;top:81.0%" aria-label="7: Male DE-9">7<span class="xb-pop"><b>Male DE-9</b> — Connects the drive by a nine-contact serial cable.</span></a>
      <a class="xb-mk xb-pr" href="#tour-8" style="left:76.1%;top:76.9%" aria-label="8: Screw terminals">8<span class="xb-pop"><b>Screw terminals</b> — Three connections for TX, RX and isolated ground.</span></a>
      <a class="xb-mk xb-pr" href="#tour-9" style="left:76.5%;top:58.2%" aria-label="9: Alternate header">9<span class="xb-pop"><b>Alternate header</b> — Three through-holes for the optional 2.54 mm header.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Controller IN</b> — Keyed ribbon cable to the controller serial socket.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>CHAIN</b> — Carries power and the unused contacts to the next board.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>5 V light</b> — Red when the controller supplies 5 V.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>TX light</b> — Blue when the host transmits.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>RX light</b> — Blue when the host receives.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Isolated transceiver</b> — Transfers serial data and supplies the isolated field circuit.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Male DE-9</b> — Connects the drive by a nine-contact serial cable.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Screw terminals</b> — Three connections for TX, RX and isolated ground.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Alternate header</b> — Three through-holes for the optional 2.54 mm header.</div></li>
  </ol>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### Drive connectors

The directions in this table are from the board's point of view. Use one connector for one drive. The DE-9, screw terminal, and pin header share the same lines.

| Board signal | Typical drive terminal | Screw terminal | Alternate pin header | Male DE-9 |
| --- | --- | ---: | ---: | ---: |
| Transmit output | RX or RXD | 1 | 1 | 3 |
| Receive input | TX or TXD | 2 | 2 | 2 |
| Isolated signal ground | SG or signal common | 3 | 3 | 5 |

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Male DE-9 pin positions">
    <svg viewBox="0 0 480 176" role="img" aria-labelledby="rs232-de9-title" font-family="sans-serif">
      <title id="rs232-de9-title">Male DE-9 mating face. Top row left to right 1, 2 receive, 3 transmit, 4, 5 signal ground. Bottom row left to right 6, 7, 8, 9.</title>
      <path d="M43 34H437L402 142H78Z" fill="none" stroke="currentColor" stroke-width="2"/>
      <g fill="currentColor" font-size="16" text-anchor="middle">
        <text x="88" y="76">1</text><text x="164" y="76">2 RX</text><text x="240" y="76">3 TX</text><text x="316" y="76">4</text><text x="392" y="76">5 SG</text>
        <text x="126" y="114">6</text><text x="202" y="114">7</text><text x="278" y="114">8</text><text x="354" y="114">9</text>
      </g>
    </svg>
  </div>
  <figcaption>Look into the board's male connector with the five-contact row at the top. The other contacts are open. Use pin 5 for the return.</figcaption>
</figure>
{:/nomarkdown}

### Host IN and CHAIN

Check your controller's socket chart for a type U or K socket with hardware serial on contacts 4 and 5. Pin 1 powers the 3.3 V logic translator, and pin 2 supplies the transceiver and its isolated converter.

| Contact | IN | CHAIN as wired |
| ---: | --- | --- |
| 1 | 3.3 V | 3.3 V |
| 2 | 5 V | 5 V |
| 3 | Pass-through signal | IN 3 |
| 4 | Host transmit | Open by default |
| 5 | Host receive | Open by default |
| 6 | Pass-through signal | IN 6 |
| 7 | Pass-through signal | IN 7 |
| 8 | Pass-through signal | IN 8 |
| 9 | Pass-through signal | IN 9 |
| 10 | Host ground | Host ground |

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>Controller and keyed ribbon cable</b><span>Check the serial socket and its available 5 V current.</span></div>
  <div class="xb-card"><b>RS-232 drive and its manual</b><span>Check the electrical interface, pinout and three-wire mode.</span></div>
  <div class="xb-card"><b>Serial cable or three conductors</b><span>Choose the cable wiring from the drive's pinout.</span></div>
</div>
{:/nomarkdown}

## Check your cable {#get-started}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step"><h3>Read the drive port label and manual</h3><p>Confirm RS-232 and three-wire operation before attaching a cable. A nine-pin connector can also carry RS-485 or manufacturer-specific signals.</p></li>
  <li class="xb-step"><h3>Check the cable with power off</h3><p>Use your meter's continuity mode to trace board transmit to drive receive, board receive to drive transmit, and board pin 5 to drive signal ground.</p></li>
  <li class="xb-step"><h3>Check for crossed or shorted contacts</h3><p class="xb-expect">Each of the three paths has continuity only to its intended contact at the other end.</p></li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  If your intended use for this board is not fully supported by Smoothieware, or the firmware support or instructions here are incomplete or unclear, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>. Include the board name, firmware version and what you want to do.
</sl-alert>
{:/nomarkdown}

Set the baud rate, data bits, parity and stop bits in the host software. Use the values from your drive's manual.
Turn hardware flow control off. The board passes serial data in both
directions. The host software supplies the commands and interprets the
drive's replies.

SmoothieV2 has no spindle-drive configuration for this interface. Use the
drive maker's serial software or an application that implements the drive
protocol. For PWM speed control and a run contact, see the
[analog spindle control breakout](/extensions/analog-spindle-control-breakout).
For differential serial, see the [RS-485 spindle control breakout](/extensions/rs485-spindle-control-breakout).

## Wiring your drive {#loads}

| Drive port | Board connection | What to check |
| --- | --- | --- |
| Screw terminals marked TX, RX and signal ground | Connect TX OUT to drive RX, RX IN to drive TX, and isolated signal ground to drive signal ground. | Match actual terminal names to the manual. |
| Nine-pin serial port with DCE wiring | Use a straight-through cable carrying 2→2, 3→3 and 5→5. | The drive sends on pin 2 and receives on pin 3. |
| Nine-pin serial port with PC-style DTE wiring | Use a three-wire null-modem cable carrying 2→3, 3→2 and 5→5. | The drive sends on pin 3 and receives on pin 2. |

DTE means data terminal equipment, the wiring used on a PC serial port. DCE
means data communication equipment, with complementary wiring. Cable names
and connector gender alone cannot tell you which pin carries transmit.

## How it works {#how-it-works}

The [TXU0202](https://assets.smoothieware.org/datasheets/f8e3f51edcccf12c/txu0202.pdf)
translates the controller's 3.3 V serial signals to and from 5 V logic. The
[ADM3251E](https://assets.smoothieware.org/datasheets/8d2fc83259e1b52f/adm3251e.pdf)
converts these signals to RS-232 and supplies isolated power to the drive
side of the circuit.

The drive's serial return goes to isolated signal ground. Keep it separate
from the controller ground, and use the connector shell for shielding.

## Status lights and solder links {#options}

<table class="xb-leds">
  <thead><tr><th>Light</th><th>Colour</th><th>What it shows</th><th>Disable link</th></tr></thead>
  <tbody>
    <tr><td>5V</td><td>Red</td><td>Host 5 V is present.</td><td>JP10</td></tr>
    <tr><td>TX</td><td>Blue</td><td>The host is transmitting.</td><td>JP11</td></tr>
    <tr><td>RX</td><td>Blue</td><td>The host is receiving.</td><td>JP12</td></tr>
  </tbody>
</table>

The three light links ship bridged. Open a link with power disconnected to
disable that light. The serial connection continues to work with the lights
disabled. The underside shield link, JP15, defaults open. Close it only if
your installation calls for bonding the DE-9 shell to isolated signal ground.

## Chaining {#chaining}

Connect a second board to CHAIN to share the same host socket. Compare its
required pins with the [IN and CHAIN table](#pinout) first. The power rails
and ground are wired through. Individual underside links pass pins 3 and
6–9. Leave the transmit and receive links on pins 4 and 5 open whenever the
second board could drive either line.

## Troubleshooting {#troubleshooting}

| What you see | Possible cause | What to check |
| --- | --- | --- |
| Commands go out, without a reply | The cable connects two transmit pins or misses the signal return | With power off, verify the three cable paths against the drive manual. |
| The reply is garbled | The host and drive use different serial settings | Match baud rate, parity, data bits and stop bits. |
| The drive waits before sending | Hardware flow control is enabled | Select the drive's three-wire mode and turn handshaking off on the host. |
| Nothing arrives from SmoothieV2 | The firmware sends no drive commands | Try the drive maker's software over a compatible serial interface. |
| The link stops working when you add another board | The chain draws too much power or shares a driven contact | Check the header's power budget and the links on pins 4 and 5. |

When asking for help, include your controller revision, drive model, terminal
labels, cable continuity readings and serial settings. See
[how to ask for help](/help-guidelines).

## Downloads {#downloads}

| File | Revision |
| --- | --- |
| [Schematic (PDF)](https://assets.smoothieware.org/assets/downloads/extensions/rs232-breakout/v01/rs232-breakout-schematic.pdf) | v01 |

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-rs232-mount-t">
  <title id="xb-rs232-mount-t">Mounting drawing of the RS-232 breakout, component side: outline 70 by 50 millimetres with 4 mounting holes and 2 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="242.0" y="78.0" width="476.0" height="340.0" rx="6.8" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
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
  <text x="694.9" y="142.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  65.00, 5.00</text>
  <circle cx="276.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M261.1 384.0h29.8M276.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="265.1" y="363.1" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 45.00</text>
  <circle cx="684.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M669.1 384.0h29.8M684.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="694.9" y="363.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  65.00, 45.00</text>
  <circle cx="548.0" cy="295.6" r="10.9" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="656.8" cy="295.6" r="10.9" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="602.4" y="275.7" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 70 × 50&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>65.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>45.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>65.00</td><td>45.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>45.00</td><td>32.00</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>61.00</td><td>32.00</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

{: .xb-elec}
| Parameter | Applies to | Lower | Nominal | Upper | Basis and conditions |
| --- | --- | ---: | ---: | ---: | --- |
| Logic supply | Controller side | — | 3.3 V | — | Gadgeteer supply specification |
| Transceiver supply | Transceiver supply pins | 4.5 V | 5 V | 5.5 V | Component datasheet, with the isolated converter enabled |
| Transceiver supply current | Transceiver only | — | — | 145 mA | Component datasheet, 5.5 V supply and 3 kΩ line load. Allow separately for other board loads and startup. |
| Board isolation rating | Complete assembly | — | — | — | Pending qualification |

### Component stress limits

The transceiver datasheet specifies an RS-232 receiver input range of
−30 V to +30 V. Use a documented RS-232 source on the receive input. The
range applies to the component and does not establish a board rating.

## Appendix: simulation {#simulation}

A DC supply-drop simulation assumed 4.75 V at the controller and a 150 mA
breakout load. It predicts 4.675 V at the breakout with 0.5 Ω round-trip
resistance and 4.525 V with 1.5 Ω. The transceiver requires at least 4.5 V
at its supply pins to run its isolated converter. Include the ribbon cable
and contacts in the resistance. Additional boards on the same cable consume
some of that margin. Startup current and serial signalling need bench tests.

## Appendix: datasheets {#datasheets}

{::nomarkdown}
<figure class="xb-fig">
  <a href="https://assets.smoothieware.org/datasheets/8d2fc83259e1b52f/adm3251e.pdf"><img class="no-zoom" src="https://assets.smoothieware.org/images/extensions/rs232-breakout/datasheets/adm3251e-page1.png" alt="First page of the Analog Devices ADM3251E datasheet" loading="lazy"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/8d2fc83259e1b52f/adm3251e.pdf">ADM3251E isolated RS-232 line driver and receiver</a> · Analog Devices · Rev. E · 16-page PDF</figcaption>
</figure>
<figure class="xb-fig">
  <a href="https://assets.smoothieware.org/datasheets/f8e3f51edcccf12c/txu0202.pdf"><img class="no-zoom" src="https://assets.smoothieware.org/images/extensions/usb-serial-breakout/datasheets/txu0202-page1.png" alt="First page of the Texas Instruments TXU0202 datasheet" loading="lazy"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/f8e3f51edcccf12c/txu0202.pdf">TXU0202 dual-bit fixed-direction voltage-level translator</a> · Texas Instruments · Rev. A · 41-page PDF</figcaption>
</figure>
{:/nomarkdown}
