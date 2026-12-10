---
layout: default
title: "Differential SPI signal extender"
description: "A host and a remote board that carry one SPI bus over the four pairs of a Cat5e cable, with a separate 12 V feed: wiring with a real thermocouple board, firmware-checked configurations, chaining, pinout, timing limits and files."
permalink: /extensions/differential-spi-signal-extender
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Signal interfaces</p>
    <span id="differential-spi-signal-extender"></span>
    <p class="xb-lead">Read an SPI sensor tens of metres away from the controller. The host plugs into a ten-pin SPI socket and sends clock, chip select and data down three twisted pairs of an ordinary Cat5e cable; the remote rebuilds them for one SPI board on its own ten-pin socket and sends the reply back on the fourth pair.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#uses">Uses</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-host-diagram.png" alt="Top view of the SPI extender host board: two ten-pin sockets along the top, 12 V terminals on the left and right edges, a column of lights on the left and the link jack on the bottom edge.">
    <figcaption>The host, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>
<div class="xb-stats">
  <div class="xb-stat"><b>1 SPI bus</b><span>SCK, CS, MOSI out, MISO back</span></div>
  <div class="xb-stat"><b>Cat5e</b><span>straight-through cable, four pairs</span></div>
  <div class="xb-stat"><b>Up to 25 m</b><span>at 1&nbsp;MHz, calculated</span></div>
  <div class="xb-stat"><b>12 V</b><span>on a separate two-wire lead</span></div>
  <div class="xb-stat"><b>3.3 V + 5 V</b><span>made at the remote, 100&nbsp;mA each</span></div>
  <div class="xb-stat"><b>Works today</b><span>with the MAX31855 thermocouple module</span></div>
</div>
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  The link jack looks like a network socket but is not Ethernet. Never connect it to a computer, router or switch. Both boards share ground: this is not an isolating extender.
</sl-alert>
{:/nomarkdown}

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Reach one SPI board mounted far from the controller: a thermocouple at a remote hotend, a chamber or a furnace</td></tr>
    <tr><td>Link</td><td><a href="https://assets.smoothieware.org/datasheets/58ecc4cc07dd1d32/thvd1451.pdf">THVD1451</a> transceivers: three drivers and one receiver on the host, three receivers and one driver on the remote; 100&nbsp;&Omega; end resistor on each pair</td></tr>
    <tr><td>Clock and length</td><td>Up to 25&nbsp;m at 1&nbsp;MHz. The calculation from datasheet maximum delays gives 30&nbsp;m with nothing left for cable loss or skew. Not measured on a cable</td></tr>
    <tr><td>Logic level</td><td>3.3&nbsp;V SPI on both boards</td></tr>
    <tr><td>Host connectors</td><td>Ten-pin socket in (S IN), ten-pin socket on (S CHAIN), 12&nbsp;V in, 12&nbsp;V out, link jack</td></tr>
    <tr><td>Remote connectors</td><td>Ten-pin socket out (S OUT), 12&nbsp;V in, link jack</td></tr>
    <tr><td>Terminals</td><td>5&nbsp;mm two-way screw terminals with the wire entry at the board edge, each with a 2.54&nbsp;mm row behind it as an alternative</td></tr>
    <tr><td>Power</td><td>12&nbsp;V into the host, two wires on to the remote</td></tr>
    <tr><td>Protection</td><td>Electronic fuse (<a href="https://assets.smoothieware.org/datasheets/b781cbce51984715/tps2660.pdf">TPS26600</a>) on both boards for reverse polarity, undervoltage, overvoltage and overload, with fault lights; series diode and surge diode at each 12&nbsp;V input</td></tr>
    <tr><td>Remote supplies</td><td><a href="https://assets.smoothieware.org/datasheets/ef99daa3789d835b/ap63205.pdf">AP63205</a> 5&nbsp;V converter, <a href="https://assets.smoothieware.org/datasheets/ef8d376f2ec356e2/ap2112.pdf">AP2112K</a> 3.3&nbsp;V regulator, <a href="https://assets.smoothieware.org/datasheets/b6a2d18ce02fb21e/tps2553.pdf">TPS2553</a> current-limited 5&nbsp;V output</td></tr>
    <tr><td>Board sizes</td><td>Host 60 &times; 60&nbsp;mm, remote 60 &times; 70&nbsp;mm, four M3 holes each</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> socket G_E with Smoothieware V2; the firmware reads a MAX31855 thermocouple module through it with the standard <a href="/temperaturecontrol">temperature control</a> settings</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The host sits next to the controller, the remote next to the SPI board. Boards are shown from the component side. The solder links, the electronic fuse and the test pads are on the back.

### Host

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the host board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-host-diagram.png" alt="Top view of the SPI extender host board with numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:32.3%;top:9.4%" aria-label="1: s in socket">1<span class="xb-pop"><b>S IN socket</b> — Ribbon cable from the controller&rsquo;s SPI socket.</span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:64.5%;top:9.4%" aria-label="2: s chain socket">2<span class="xb-pop"><b>S CHAIN socket</b> — Continues the controller&rsquo;s socket to a local SPI board: see chaining.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-3" style="left:9.5%;top:42.4%" aria-label="3: 12v in">3<span class="xb-pop"><b>12V IN</b> — Supply for both boards. Plus is the upper screw.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-4" style="left:89.4%;top:40.3%" aria-label="4: 12v out">4<span class="xb-pop"><b>12V OUT</b> — Two wires to the remote. Plus is the lower screw.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:40.3%;top:48.4%" aria-label="5: line drivers">5<span class="xb-pop"><b>Line drivers</b> — Three THVD1451 chips (this one, its right and lower neighbours) send SCK, CS and MOSI; the fourth, lower right, receives MISO.</span></a>
      <a class="xb-mk" href="#tour-6" style="left:75.8%;top:51.6%" aria-label="6: miso buffer">6<span class="xb-pop"><b>MISO buffer</b> — SN74LVC1G125: drives MISO on the socket only while chip select is low, so local boards on CHAIN keep the line to themselves.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:50.0%;top:83.9%" aria-label="7: link jack">7<span class="xb-pop"><b>Link jack</b> — Cat5e cable to the remote. Not Ethernet.</span></a>
      <a class="xb-mk xb-pl" href="#tour-8" style="left:15.3%;top:67.0%" aria-label="8: lights">8<span class="xb-pop"><b>Lights</b> — From the top: FAULT, OVER V, REVERSE, 12V, 3V3 and CS. See the table below.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list" start="1">
    <li id="tour-1"><span class="xb-n">1</span><div><b>S IN socket</b> — Ribbon cable from the controller&rsquo;s SPI socket.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>S CHAIN socket</b> — Continues the controller&rsquo;s socket to a local SPI board: see <a href="#chaining">chaining</a>.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>12V IN</b> — Supply for both boards. Plus is the upper screw.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>12V OUT</b> — Two wires to the remote. Plus is the lower screw.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Line drivers</b> — Three <a href="https://assets.smoothieware.org/datasheets/58ecc4cc07dd1d32/thvd1451.pdf">THVD1451</a> chips (this one, its right and lower neighbours) send SCK, CS and MOSI; the fourth, lower right, receives MISO.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>MISO buffer</b> — <a href="https://assets.smoothieware.org/datasheets/1098d46e4565695e/sn74lvc1g125.pdf">SN74LVC1G125</a>: drives MISO on the socket only while chip select is low, so local boards on CHAIN keep the line to themselves.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Link jack</b> — Cat5e cable to the remote. Not Ethernet.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Lights</b> — From the top: FAULT, OVER V, REVERSE, 12V, 3V3 and CS. See the table below.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

### Remote

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the remote board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-remote-diagram.png" alt="Top view of the SPI extender remote board with numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-9" style="left:50.0%;top:8.1%" aria-label="9: s out socket">9<span class="xb-pop"><b>S OUT socket</b> — Ribbon cable to your SPI board: the same pins as the controller socket.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-10" style="left:9.5%;top:36.5%" aria-label="10: 12v in">10<span class="xb-pop"><b>12V IN</b> — Two wires from the host. Plus is the upper screw.</span></a>
      <a class="xb-mk xb-pb" href="#tour-11" style="left:40.3%;top:43.1%" aria-label="11: line receivers">11<span class="xb-pop"><b>Line receivers</b> — Three THVD1451 chips rebuild SCK, CS and MOSI; the fourth, lower right, sends MISO back.</span></a>
      <a class="xb-mk" href="#tour-12" style="left:67.7%;top:65.3%" aria-label="12: miso idle gate">12<span class="xb-pop"><b>MISO idle gate</b> — SN74LVC1G32: holds the returning line high while chip select is high, so the host sees a steady level between transfers.</span></a>
      <a class="xb-mk" href="#tour-13" style="left:50.0%;top:86.2%" aria-label="13: link jack">13<span class="xb-pop"><b>Link jack</b> — Cable from the host.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-14" style="left:87.9%;top:28.5%" aria-label="14: supplies">14<span class="xb-pop"><b>Supplies</b> — AP63205 with this coil makes 5&nbsp;V from the 12&nbsp;V; below it, TPS2553 limits the 5&nbsp;V output and AP2112K makes 3.3&nbsp;V.</span></a>
      <a class="xb-mk xb-pl" href="#tour-15" style="left:15.3%;top:59.7%" aria-label="15: lights">15<span class="xb-pop"><b>Lights</b> — From the top: FAULT, OVER V, REVERSE, 12V, 5V, 3V3 and CS. See the table below.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list" start="9">
    <li id="tour-9"><span class="xb-n">9</span><div><b>S OUT socket</b> — Ribbon cable to your SPI board: the same pins as the controller socket.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>12V IN</b> — Two wires from the host. Plus is the upper screw.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Line receivers</b> — Three <a href="https://assets.smoothieware.org/datasheets/58ecc4cc07dd1d32/thvd1451.pdf">THVD1451</a> chips rebuild SCK, CS and MOSI; the fourth, lower right, sends MISO back.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>MISO idle gate</b> — <a href="https://assets.smoothieware.org/datasheets/58f445df950a0143/sn74lvc1g32.pdf">SN74LVC1G32</a>: holds the returning line high while chip select is high, so the host sees a steady level between transfers.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Link jack</b> — Cable from the host.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Supplies</b> — <a href="https://assets.smoothieware.org/datasheets/ef99daa3789d835b/ap63205.pdf">AP63205</a> with this coil makes 5&nbsp;V from the 12&nbsp;V; below it, <a href="https://assets.smoothieware.org/datasheets/b6a2d18ce02fb21e/tps2553.pdf">TPS2553</a> limits the 5&nbsp;V output and <a href="https://assets.smoothieware.org/datasheets/ef8d376f2ec356e2/ap2112.pdf">AP2112K</a> makes 3.3&nbsp;V.</div></li>
    <li id="tour-15"><span class="xb-n">15</span><div><b>Lights</b> — From the top: FAULT, OVER V, REVERSE, 12V, 5V, 3V3 and CS. See the table below.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

### Lights {#lights}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th></th><th><span class="xb-led xb-led-red"></span> FAULT</th><th><span class="xb-led xb-led-red"></span> OVER V</th><th><span class="xb-led xb-led-red"></span> REVERSE</th><th><span class="xb-led xb-led-yellow"></span> 12V</th><th><span class="xb-led xb-led-red"></span> 5V</th><th><span class="xb-led xb-led-green"></span> 3V3</th><th><span class="xb-led xb-led-blue"></span> CS</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Both</td><td>Both</td><td>Both</td><td>Both</td><td>Remote</td><td>Both</td><td>Both</td></tr>
    <tr><td>Lit means</td><td>The fuse is off</td><td>Supply above about 13.8&nbsp;V</td><td>12&nbsp;V connected backwards</td><td>Protected 12&nbsp;V present</td><td>5&nbsp;V on S OUT</td><td>3.3&nbsp;V present</td><td>Chip select low: a transfer is running</td></tr>
    <tr><td>Disable it</td><td>Cut SJF1</td><td>Cut SJF2</td><td>Cut SJF3</td><td>Cut JP1 (host), JP3 (remote)</td><td>Cut JP2</td><td>Cut JP10 (host), JP1 (remote)</td><td>Cut JP11 (host), JP4 (remote)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The two CS lights flicker together, a few times a second, while the firmware reads the sensor. If the host one flickers and the remote one does not, see [troubleshooting](#troubleshooting).

## Pinout {#pinout}

### Ten-pin sockets

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Signal</th><th>Host S IN</th><th>Host S CHAIN</th><th>Remote S OUT</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>From the controller; powers the host chips</td><td>Passed on</td><td>Made on the remote, 100&nbsp;mA for your board</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>From the controller; not used on the host</td><td>Passed on</td><td>Made on the remote, current-limited switch, 100&nbsp;mA for your board</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">I/O</span></td><td>Passed to CHAIN. Link SJ1 can put the 12&nbsp;V status on it</td><td>Passed on</td><td>Not connected</td></tr>
    <tr><td>4, 5</td><td><span class="xb-pill xb-p-sig">I/O</span></td><td>Passed to CHAIN</td><td>Passed on</td><td>Not connected</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">CS</span></td><td>Chip select of the far board, active low. 10&nbsp;k&Omega; pull-up</td><td>Not connected (link JP6, open)</td><td>Chip select, 100&nbsp;&Omega; in series</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">MOSI</span></td><td>Data out. 10&nbsp;k&Omega; pull-down</td><td>Shared, link closed</td><td>Data out, 100&nbsp;&Omega; in series</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">MISO</span></td><td>Data in, driven only while contact 6 is low</td><td>Shared, link closed</td><td>Data in. 100&nbsp;k&Omega; pull-up</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">SCK</span></td><td>Clock. 10&nbsp;k&Omega; pull-down</td><td>Shared, link closed</td><td>Clock, 100&nbsp;&Omega; in series</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td><td>Ground</td><td>Ground</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

On the Smoothieboard V2 Prime, socket G_E (J36) is the SPI socket: SCK on PA5, MISO on PA6 and MOSI on PB5 are SPI channel 0 of the firmware, and contact 6 is PD15. Contacts 3, 4 and 5 are PE8, PJ7 and PJ8, from the V2 <code>pins.md</code>. Any socket with SPI on contacts 7 to 9 works the same way.

### Link jack and cable

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Jack contact</th><th>Signal</th><th>Twisted pair</th></tr></thead>
  <tbody>
    <tr><td>1, 2</td><td><span class="xb-pill xb-p-sig">SCK + and −</span></td><td>Pair 1, host to remote</td></tr>
    <tr><td>3, 6</td><td><span class="xb-pill xb-p-sig">CS + and −</span></td><td>Pair 2, host to remote</td></tr>
    <tr><td>4, 5</td><td><span class="xb-pill xb-p-sig">MOSI + and −</span></td><td>Pair 3, host to remote</td></tr>
    <tr><td>7, 8</td><td><span class="xb-pill xb-p-sig">MISO + and −</span></td><td>Pair 4, remote to host</td></tr>
    <tr><td>Metal shell</td><td>Shield</td><td>Joined to ground through 1&nbsp;M&Omega; and 1&nbsp;nF on each board; link SJ2 (host) or SJ1 (remote) bonds it directly</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Use a straight-through cable, wired the same way at both plugs (T568A or T568B), with all eight cores. The cable carries no power: the 12&nbsp;V travels on its own two wires. The pair assignment is printed on the back of both boards.

### 12 V terminals

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Terminal</th><th>Board</th><th>Connect to</th></tr></thead>
  <tbody>
    <tr><td>12V IN + and −</td><td>Host</td><td>A 12&nbsp;V DC supply</td></tr>
    <tr><td>12V OUT + and −</td><td>Host</td><td>12V IN of the remote, plus to plus</td></tr>
    <tr><td>12V IN + and −</td><td>Remote</td><td>12V OUT of the host, or the same 12&nbsp;V supply</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The screw openings face outwards at the board edge. Plus is the upper screw on both 12V IN terminals and the lower screw on host 12V OUT: read the printed signs at each terminal. Each terminal has a 2.54&nbsp;mm two-pin row behind it with the same two signals, for a plug-on lead; fit one or the other.

### Solder links {#options}

All links are on the back. Open a closed link by cutting the copper between its two pads; close an open one with a blob of solder.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Board</th><th>As delivered</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td>JP6</td><td>Host</td><td>Open</td><td>Would pass chip select to S CHAIN. Leave open: a local board needs a chip select of its own</td></tr>
    <tr><td>JP7, JP8, JP9</td><td>Host</td><td>Closed</td><td>Share MOSI, MISO and SCK with S CHAIN</td></tr>
    <tr><td>SJ3 12V TO REMOTE</td><td>Host</td><td>Closed</td><td>Connects the protected 12&nbsp;V to 12V OUT. Cut it if the remote has its own supply</td></tr>
    <tr><td>SJ1 STATUS TO P3</td><td>Host</td><td>Open</td><td>Close it to pull socket contact 3 low while 12&nbsp;V is present, through 1&nbsp;k&Omega;, for a firmware input that checks the link power</td></tr>
    <tr><td>SJ2 (host), SJ1 (remote)</td><td>Both</td><td>Open</td><td>Joins the cable shield directly to ground</td></tr>
    <tr><td>SJF1, SJF2, SJF3</td><td>Both</td><td>Closed</td><td>FAULT, OVER V and REVERSE lights</td></tr>
    <tr><td>JP1, JP10, JP11 (host); JP1 to JP4 (remote)</td><td>Both</td><td>Closed</td><td>Status lights, as in the lights table</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>One host and one remote</b><span>One remote per host: the cable carries one chip select.</span></div>
  <div class="xb-card"><b>A controller with an SPI socket</b><span>On the <a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a>, G_E.</span></div>
  <div class="xb-card"><b>An SPI board for the far end</b><span>The <a href="/extensions/historical-thermocouple-interface">thermocouple board</a> works with the firmware as it is.</span></div>
  <div class="xb-card"><b>Ten-pin 1.27&nbsp;mm ribbon cables</b><span>One to the host, one to the far board.</span></div>
  <div class="xb-card"><b>A straight-through Cat5e cable</b><span>Or better, all eight cores. 25&nbsp;m at most.</span></div>
  <div class="xb-card"><b>A 12&nbsp;V DC supply and wire</b><span>Two wires to the host and two from the host to the remote.</span></div>
  <div class="xb-card"><b>A small screwdriver and a multimeter</b><span>For the terminals, and to check the polarity before switching on.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimum wiring">
  <svg viewBox="0 0 1200 880" role="img" aria-labelledby="xb-dspi-wire"><title id="xb-dspi-wire">Wiring: a ribbon cable from controller socket G_E to host S IN, 12 volts into the host, two wires from the host 12V OUT terminal to the remote 12V IN terminal, a straight Cat5e cable from the host jack to the remote jack, and a ribbon cable from remote S OUT to a MAX31855 thermocouple board.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="10" width="440" height="440"/><image href="https://assets.smoothieware.org/images/extensions/equipment/bar-power-supply-9-terminal.webp" x="10" y="560" width="460" height="248"/><image href="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-host-diagram.png" x="500" y="40" width="278.6" height="278.6"/><image href="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-remote-diagram.png" x="840" y="40" width="278.6" height="323.6"/><image href="https://assets.smoothieware.org/images/extensions/historical-thermocouple-interface/historical-thermocouple-interface-diagram.png" x="880" y="470" width="260" height="246.0"/><path d="M220.2 217.4 H466 V20 H589.8 V65.9" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M220.2 217.4 H466 V20 H589.8 V65.9" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="220.2" cy="217.4" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="589.8" cy="65.9" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M639.3 314.3 V420 H979.3 V359.3" fill="none" stroke="#0d0f12" stroke-width="13" stroke-linejoin="round"/><path d="M639.3 314.3 V420 H979.3 V359.3" fill="none" stroke="#5fb3ff" stroke-width="9" stroke-linejoin="round"/><path d="M979.3 65.9 V20 H1186 V593.0 H1090.6" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M979.3 65.9 V20 H1186 V593.0 H1090.6" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="979.3" cy="65.9" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1090.6" cy="593.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M274 777 V830 H506.6 V147.8 H528.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M274 777 V830 H506.6 V147.8 H528.6" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><path d="M236 777 V855 H488.6 V170.3 H528.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M236 777 V855 H488.6 V170.3 H528.6" fill="none" stroke="#8a94a3" stroke-width="4" stroke-linejoin="round"/><path d="M750.0 163.5 H796.6 V147.8 H868.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M750.0 163.5 H796.6 V147.8 H868.6" fill="none" stroke="#ff9f43" stroke-width="4" stroke-linejoin="round"/><path d="M750.0 141.0 H818.6 V170.3 H868.6" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M750.0 141.0 H818.6 V170.3 H868.6" fill="none" stroke="#8a94a3" stroke-width="4" stroke-linejoin="round"/><circle cx="274" cy="777" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="236" cy="777" r="5" fill="#8a94a3" stroke="#0d0f12" stroke-width="1.5"/><circle cx="528.6" cy="147.8" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="528.6" cy="170.3" r="5" fill="#8a94a3" stroke="#0d0f12" stroke-width="1.5"/><circle cx="750.0" cy="163.5" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="750.0" cy="141.0" r="5" fill="#8a94a3" stroke="#0d0f12" stroke-width="1.5"/><circle cx="868.6" cy="147.8" r="5" fill="#ff9f43" stroke="#0d0f12" stroke-width="1.5"/><circle cx="868.6" cy="170.3" r="5" fill="#8a94a3" stroke="#0d0f12" stroke-width="1.5"/><text x="230" y="478" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime, socket G_E</text><text x="240" y="545" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">12 V supply</text><text x="560" y="350" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Host</text><text x="1060" y="395" text-anchor="start" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Remote</text><text x="810" y="448" text-anchor="middle" font-size="20" font-weight="700" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Cat5e cable, up to 25 m</text><text x="800" y="120" text-anchor="middle" font-size="20" font-weight="700" fill="#ff9f43" stroke="#0d0f12" stroke-width="4" paint-order="stroke">12 V lead</text><text x="1010" y="760" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Thermocouple board on S OUT</text><text x="1010" y="786" text-anchor="middle" font-size="17" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">probe into its T+ and T− screws</text></svg>
  </div>
  <figcaption>The minimum wiring: plus to plus and minus to minus on both 12&nbsp;V runs, one straight Cat5e cable, one ribbon cable at each end. The supply is a typical unit; follow the printing on yours.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Switch the machine off</h3>
    <p>Do all wiring with power off. Do not plug cables in or out while the controller is on.</p>
  </li>
  <li class="xb-step">
    <h3>Wire the 12&nbsp;V</h3>
    <p>Supply plus and minus to host <b>12V IN</b>. Host <b>12V OUT</b> plus to remote <b>12V IN</b> plus, minus to minus.</p>
    <p class="xb-expect">A multimeter on the loose wires shows the right polarity before they go into the terminals.</p>
  </li>
  <li class="xb-step">
    <h3>Lay the cable</h3>
    <p>Straight-through Cat5e from the host jack to the remote jack.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the controller</h3>
    <p>Ribbon cable from socket <b>G_E</b> of the Prime to <b>S IN</b> of the host, pin 1 to pin 1.</p>
  </li>
  <li class="xb-step">
    <h3>Switch on with nothing on the remote</h3>
    <p>Look at both boards.</p>
    <p class="xb-expect">Host: yellow 12V and green 3V3 lights on. Remote: yellow 12V, red 5V and green 3V3 on. No FAULT, OVER V or REVERSE light, no CS light.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the thermocouple board</h3>
    <p>Switch off. Ribbon cable from remote <b>S OUT</b> to the thermocouple board, and the probe into its T+ and T− screws.</p>
  </li>
  <li class="xb-step">
    <h3>Add the configuration</h3>
    <p>Add <a href="#config-hotend">example 1</a> or <a href="#config-chamber">example 2</a> and restart the controller.</p>
    <p class="xb-expect">Both blue CS lights flicker together; <code>M105</code> reports the probe temperature, about room temperature.</p>
  </li>
</ol>
{:/nomarkdown}

## Uses {#uses}

Each use below has a real board at the far end and settings checked against the Smoothieware V2 source. The [MAX31855 thermocouple board](/extensions/historical-thermocouple-interface) is the SPI sensor that the firmware reads today; it takes 3.3&nbsp;V on contact 1, chip select on 6, data out on 8 and clock on 9, which is exactly what S OUT gives.

### A thermocouple at a far hotend

A large machine, or a hotend on a long gantry, puts the thermocouple tens of metres of cable away from the controller. The small thermocouple voltage stays at the probe: the converter sits beside it on the remote, and only digital signals travel down the Cat5e cable. The [wiring figure](#get-started) shows this set-up; the settings are [example 1](#config-hotend).

### A chamber or furnace monitor

A thermocouple in the air of a heated enclosure, a drying cabinet or a kiln, read but not controlled by the firmware. The temperature appears in every <code>M105</code> report and in the web interface. The settings are [example 2](#config-chamber).

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chamber monitor">
  <svg viewBox="0 0 1200 450" role="img" aria-labelledby="xb-dspi-chamber"><title id="xb-dspi-chamber">A chamber monitor: the remote board on the enclosure wall, a ribbon cable from its S OUT socket to a MAX31855 thermocouple board whose probe hangs in the chamber air.</title><image href="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-remote-diagram.png" x="60" y="40" width="260.0" height="302.0"/><image href="https://assets.smoothieware.org/images/extensions/historical-thermocouple-interface/historical-thermocouple-interface-diagram.png" x="720" y="70" width="300" height="283.9"/><path d="M190.0 64.2 V18 H660 V211.9 H963.0" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M190.0 64.2 V18 H660 V211.9 H963.0" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="190.0" cy="64.2" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="963.0" cy="211.9" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M190.0 338.0 V400" fill="none" stroke="#0d0f12" stroke-width="13" stroke-linejoin="round"/><path d="M190.0 338.0 V400" fill="none" stroke="#5fb3ff" stroke-width="9" stroke-linejoin="round"/><text x="40" y="425" text-anchor="start" font-size="18" font-weight="700" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Cat5e and 12 V from the host at the controller</text><text x="870" y="389.9" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Thermocouple board, probe in the chamber air</text><text x="330" y="200" text-anchor="start" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Remote, on the</text><text x="330" y="226" text-anchor="start" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">enclosure wall</text></svg>
  </div>
  <figcaption>The same parts as the minimum wiring, mounted at the enclosure. Only the configuration differs: the temperature is read, nothing is heated.</figcaption>
</figure>
{:/nomarkdown}

### A second sensor next to the controller

The host&rsquo;s S CHAIN socket shares clock and data with a local SPI board, for example a second thermocouple board inside the electronics box. It needs its own chip select: see [chaining](#chaining) and [example 3](#config-local).

### Other SPI boards

The remote passes any 3.3&nbsp;V SPI board with the usual ten-pin pinout. These boards fit electrically but have no Smoothieware driver yet:

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Board</th><th>Chip</th><th>What it would do at the far end</th></tr></thead>
  <tbody>
    <tr><td><a href="/extensions/spi-thermocouple-breakout">SPI thermocouple breakout</a></td><td>MAX31855K</td><td>Type K thermocouple, with cold-junction compensation and fault reporting</td></tr>
    <tr><td><a href="/extensions/spi-pt100-amplifier-board">SPI PT100 amplifier</a></td><td>MAX31865</td><td>A platinum resistance probe, for an accurate chamber or bed reading</td></tr>
    <tr><td><a href="/extensions/spi-io-expander">SPI I/O expander</a></td><td>Port expander</td><td>Inputs and outputs at an operator station</td></tr>
    <tr><td><a href="/extensions/sd-card-breakout">SD card breakout</a></td><td>SD card</td><td>Not useful at a distance: keep it next to the controller</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Smoothieware does not support those boards yet. If you have a use for one at the end of this extender, email
  <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>: we will implement it, or help you implement it.
</sl-alert>
{:/nomarkdown}

Stepper drivers that are set up over SPI are not a use for this extender: they also need step and direction signals, which it does not carry.

## Configuration {#configuration}

The extender itself needs no setting: the firmware talks to the far board as if it were plugged into G_E. The settings below were checked against the Smoothieware V2 source code (`TemperatureControl.cpp`, `max31855.cpp`) and its sample configurations; the pin names come from the V2 `pins.md`.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Heat a hotend read by a far thermocouple</td><td><a href="/temperaturecontrol">Temperature control</a>, MAX31855 sensor</td><td><a href="#config-hotend">1. Far hotend</a></td></tr>
    <tr><td>Read a far temperature without heating</td><td>Temperature control, no heater</td><td><a href="#config-chamber">2. Chamber monitor</a></td></tr>
    <tr><td>Add a second sensor on S CHAIN</td><td>Temperature control, second chip select</td><td><a href="#config-local">3. Local sensor</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every MAX31855 entry must name the same SPI channel, and each needs its own chip-select pin. The firmware clocks the sensor at 1&nbsp;MHz; this setting is fixed in the source and cannot be changed in the configuration.

### 1. A far hotend {#config-hotend}

```ini
[temperature control]
hotend.enable          = true
hotend.sensor          = max31855   # instead of the thermistor
hotend.spi_channel     = 0          # SPI on G_E contacts 7, 8, 9
hotend.spi_select_pin  = PD15       # G_E contact 6, carried to remote S OUT contact 6
hotend.heater_pin      = PE0        # the hotend heater output, as in the sample file
hotend.tool_id         = 0          # T0
hotend.designator      = T
```

Remove or comment out the `hotend.thermistor` and `hotend.thermistor_pin` lines of the same entry. The heater and its PID values stay as they are. The runaway checks of the temperature control module still apply: if the reading stops, the firmware halts the machine.

### 2. A chamber monitor {#config-chamber}

```ini
[temperature control]
chamber.enable              = true
chamber.sensor              = max31855
chamber.spi_channel         = 0
chamber.spi_select_pin      = PD15     # G_E contact 6
chamber.heater_pin          = nc       # read only: nothing is heated
chamber.designator          = C        # shown as C: in M105
chamber.set_m_code          = 141      # keeps M140 for the bed
chamber.set_and_wait_m_code = 191
```

`M105` then reports `C:` with the chamber temperature. With no heater, the set codes do nothing; they are moved off `M140` and `M190` only so that this entry does not answer the bed commands.

### 3. A local sensor on S CHAIN {#config-local}

```ini
[temperature control]
box.enable              = true
box.sensor              = max31855
box.spi_channel         = 0          # the same channel as the far sensor
box.spi_select_pin      = PJ7        # G_E contact 4, moved to contact 6 by the modified cable
box.heater_pin          = nc
box.designator          = E
box.set_m_code          = 142
box.set_and_wait_m_code = 192
```

Keep example 1 or 2 for the far sensor. The two sensors are read in turn and never at the same time.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1200 190" role="img" aria-labelledby="xb-dspi-path"><title id="xb-dspi-path">Signal path: clock, chip select and data out travel from the controller through the host, three cable pairs and the remote to the SPI board; data in travels back on the fourth pair.</title><rect x="20" y="40" width="170" height="100" rx="2" fill="#1f2226" stroke="#dfe4ee"/><text x="105" y="82" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Controller</text><text x="105" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">SCK, MOSI, CS</text><path d="M190 78 H260" fill="none" stroke="#0d0f12" stroke-width="9" stroke-linejoin="round"/><path d="M190 78 H260" fill="none" stroke="#5fb3ff" stroke-width="5" stroke-linejoin="round"/><path d="M260 104 H190" fill="none" stroke="#0d0f12" stroke-width="9" stroke-linejoin="round"/><path d="M260 104 H190" fill="none" stroke="#ff9f43" stroke-width="5" stroke-linejoin="round"/><rect x="260" y="40" width="170" height="100" rx="2" fill="#1f2226" stroke="#dfe4ee"/><text x="345" y="82" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Host</text><text x="345" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">3 THVD1451 drivers</text><path d="M430 78 H520" fill="none" stroke="#0d0f12" stroke-width="9" stroke-linejoin="round"/><path d="M430 78 H520" fill="none" stroke="#5fb3ff" stroke-width="5" stroke-linejoin="round"/><path d="M520 104 H430" fill="none" stroke="#0d0f12" stroke-width="9" stroke-linejoin="round"/><path d="M520 104 H430" fill="none" stroke="#ff9f43" stroke-width="5" stroke-linejoin="round"/><rect x="520" y="40" width="170" height="100" rx="2" fill="#1f2226" stroke="#dfe4ee"/><text x="605" y="82" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Cat5e cable</text><text x="605" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">4 twisted pairs</text><path d="M690 78 H770" fill="none" stroke="#0d0f12" stroke-width="9" stroke-linejoin="round"/><path d="M690 78 H770" fill="none" stroke="#5fb3ff" stroke-width="5" stroke-linejoin="round"/><path d="M770 104 H690" fill="none" stroke="#0d0f12" stroke-width="9" stroke-linejoin="round"/><path d="M770 104 H690" fill="none" stroke="#ff9f43" stroke-width="5" stroke-linejoin="round"/><rect x="770" y="40" width="170" height="100" rx="2" fill="#1f2226" stroke="#dfe4ee"/><text x="855" y="82" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Remote</text><text x="855" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">3 receivers, 1 driver</text><path d="M940 78 H1010" fill="none" stroke="#0d0f12" stroke-width="9" stroke-linejoin="round"/><path d="M940 78 H1010" fill="none" stroke="#5fb3ff" stroke-width="5" stroke-linejoin="round"/><path d="M1010 104 H940" fill="none" stroke="#0d0f12" stroke-width="9" stroke-linejoin="round"/><path d="M1010 104 H940" fill="none" stroke="#ff9f43" stroke-width="5" stroke-linejoin="round"/><rect x="1010" y="40" width="170" height="100" rx="2" fill="#1f2226" stroke="#dfe4ee"/><text x="1095" y="82" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Your SPI board</text><text x="1095" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">on S OUT</text><text x="600" y="175" text-anchor="middle" font-size="15" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Blue: SCK, CS and MOSI out to the far end. Orange: MISO back to the controller.</text></svg>
  </div>
  <figcaption>Three pairs go out, one comes back. Each pair carries one signal as the difference between its two wires.</figcaption>
</figure>
{:/nomarkdown}

An SPI signal is a fast logic level on one wire compared with ground. Over a long cable, noise and the voltage drop in the ground wire upset it. The host&rsquo;s <a href="https://assets.smoothieware.org/datasheets/58ecc4cc07dd1d32/thvd1451.pdf">THVD1451</a> drivers send each signal as the difference between the two wires of a twisted pair; the receivers at the other end look only at that difference, so noise that reaches both wires equally cancels out. Each pair ends in a 100&nbsp;&Omega; resistor that matches the cable.

The reply comes back the same way on the fourth pair. On the remote, an <a href="https://assets.smoothieware.org/datasheets/58f445df950a0143/sn74lvc1g32.pdf">SN74LVC1G32</a> holds that line high while chip select is high, so the host never reads a floating line. On the host, an <a href="https://assets.smoothieware.org/datasheets/1098d46e4565695e/sn74lvc1g125.pdf">SN74LVC1G125</a> puts the reply on the socket only while chip select is low; at other times local boards on S CHAIN have the MISO line to themselves.

Every signal takes time to cross the cable, about 5.4&nbsp;ns per metre. The reply is the slow path: the clock edge goes out, the sensor answers, and the answer comes back before the controller samples it half a clock period later. Adding the datasheet maximum delays of every chip on that path gives 177&nbsp;ns; the rest of the half period is cable, both ways. At the firmware&rsquo;s 1&nbsp;MHz request that leaves about 30&nbsp;m. If the controller actually divides its clock down to 781&nbsp;kHz, as the firmware source suggests, about 43&nbsp;m. These figures are calculated, not measured, and leave nothing for cable loss or pair skew, so this page keeps to 25&nbsp;m.

Both boards run from a 12&nbsp;V lead rather than from the cable, so a long cable does not starve the remote. An electronic fuse on each board turns the supply off if it is reversed, too low, too high or overloaded, and lights a red light to say why.

{% include _includes/extender-board-comparison.html %}

## Chaining {#chaining}

The host&rsquo;s S CHAIN socket carries the controller socket on to a local SPI board. Power, ground and contacts 3 to 5 go straight through; clock and data are shared through the closed links JP7 to JP9. Chip select stops at the host (link JP6 open), so the local board needs another chip-select pin.

A standard SPI board takes chip select on contact 6. For the [MAX31855 board](/extensions/historical-thermocouple-interface), make the cable between S CHAIN and the local board with conductor 6 cut, and conductor 4 joined to conductor 6 at the board&rsquo;s plug: the board then gets G_E contact 4, `PJ7`, as its chip select. The board does not use contact 4 itself.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chaining">
  <svg viewBox="0 0 1200 500" role="img" aria-labelledby="xb-dspi-chain"><title id="xb-dspi-chain">Chaining: controller socket G_E to host S IN, and host S CHAIN to a second thermocouple board mounted next to the controller through a modified ribbon cable.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="10" width="440" height="440"/><image href="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-host-diagram.png" x="460" y="30" width="278.6" height="278.6"/><image href="https://assets.smoothieware.org/images/extensions/historical-thermocouple-interface/historical-thermocouple-interface-diagram.png" x="880" y="60" width="260" height="246.0"/><path d="M220.2 217.4 H455 V14 H549.8 V55.9" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M220.2 217.4 H455 V14 H549.8 V55.9" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="220.2" cy="217.4" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="549.8" cy="55.9" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M639.8 55.9 V14 H860 V183.0 H1090.6" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M639.8 55.9 V14 H860 V183.0 H1090.6" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="639.8" cy="55.9" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1090.6" cy="183.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M599.3 304.3 V430" fill="none" stroke="#0d0f12" stroke-width="13" stroke-linejoin="round"/><path d="M599.3 304.3 V430" fill="none" stroke="#5fb3ff" stroke-width="9" stroke-linejoin="round"/><text x="599.3" y="456" text-anchor="middle" font-size="18" font-weight="700" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Cat5e to the remote</text><text x="230" y="478" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime, socket G_E</text><text x="1010" y="336.0" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Second thermocouple board</text><text x="1010" y="362.0" text-anchor="middle" font-size="16" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">cable: conductor 6 cut, 4 joined to 6 at this plug</text></svg>
  </div>
  <figcaption>One controller socket serves a far board and a local board. Clock and data are shared; each board needs its own chip select, which is why the local board&rsquo;s cable is modified.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Arrives on S IN</th><th>Leaves on S CHAIN</th><th>How</th></tr></thead>
  <tbody>
    <tr><td>Contacts 1, 2 and 10 (power and ground)</td><td>Contacts 1, 2 and 10</td><td>Direct</td></tr>
    <tr><td>Contacts 3, 4 and 5</td><td>Contacts 3, 4 and 5</td><td>Direct</td></tr>
    <tr><td>Contact 6, chip select</td><td>—</td><td>Link JP6, open</td></tr>
    <tr><td>Contacts 7, 8 and 9, MOSI, MISO, SCK</td><td>Contacts 7, 8 and 9</td><td>Links JP7 to JP9, closed</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The remote has no chain socket. The cable carries one chip select, so a second far board needs its own host, remote and cable.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>What you see</th><th>What it means</th><th>What to do</th></tr></thead>
  <tbody>
    <tr><td>Reads 0 or an error, no light on the remote</td><td>No 12&nbsp;V at the remote: host 12V OUT not wired, wires swapped, or link SJ3 on the host cut</td><td>Check plus to plus and minus to minus between host 12V OUT and remote 12V IN</td></tr>
    <tr><td>Temperature reads as an error, all lights on</td><td>The configuration names the wrong pin or channel</td><td>G_E uses <code>spi_channel = 0</code> and <code>spi_select_pin = PD15</code>. All SPI sensors must name the same channel</td></tr>
    <tr><td>Blue CS light on the host flashes, never on the remote</td><td>The cable is not straight-through, or the CS pair (contacts 3 and 6) is broken</td><td>Use a factory-made straight-through cable</td></tr>
    <tr><td>Readings are wrong or jump on a long cable only</td><td>The reply arrives too late for the clock</td><td>Shorten the cable. The firmware clock cannot be lowered from the configuration</td></tr>
    <tr><td>A board on S CHAIN answers at the same time as the far board</td><td>Both boards use the same chip select</td><td>Give the local board its own CS pin, as in <a href="#config-local">example 3</a></td></tr>
    <tr><td>Red FAULT light</td><td>The electronic fuse switched off: voltage too low or too high, overload or overheating</td><td>Check the supply voltage and what the remote powers</td></tr>
    <tr><td>Red OVER V light</td><td>Supply above about 13.8&nbsp;V</td><td>Use a 12&nbsp;V supply</td></tr>
    <tr><td>Red REVERSE light</td><td>Plus and minus swapped at 12V IN</td><td>Swap the two wires</td></tr>
    <tr><td>Remote red 5V light off, green 3V3 on</td><td>The 5&nbsp;V switch has cut a short or an overload on S OUT</td><td>Unplug the far board, then plug it in again</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting).

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>Board</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-host-schematic.pdf">Host schematic (PDF)</a></td><td>Host</td></tr>
    <tr><td><a href="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-host-bom.csv">Host parts list (CSV)</a></td><td>Host</td></tr>
    <tr><td><a href="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-host-gerbers.zip">Host manufacturing files (Gerber and drill, ZIP)</a></td><td>Host</td></tr>
    <tr><td><a href="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-host-diagram.png">Host board drawing (PNG)</a></td><td>Host</td></tr>
    <tr><td><a href="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-remote-schematic.pdf">Remote schematic (PDF)</a></td><td>Remote</td></tr>
    <tr><td><a href="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-remote-bom.csv">Remote parts list (CSV)</a></td><td>Remote</td></tr>
    <tr><td><a href="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-remote-gerbers.zip">Remote manufacturing files (Gerber and drill, ZIP)</a></td><td>Remote</td></tr>
    <tr><td><a href="/images/extensions/differential-spi-signal-extender/v19/differential-spi-signal-extender-remote-diagram.png">Remote board drawing (PNG)</a></td><td>Remote</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

For drilling a mounting plate or designing an enclosure. Positions are hole centres, in millimetres, measured from the top-left corner with the board seen from the component side. Leave room for the ribbon plugs at the top edge, the wires at the side terminals and the cable plug at the bottom edge.

### Host board

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-dspi-host-mount-t">
  <title id="xb-dspi-host-mount-t">Mounting drawing of the host board, component side: outline 60 by 60 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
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
  </tbody>
</table></div>
{:/nomarkdown}

### Remote board

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-dspi-remote-mount-t">
  <title id="xb-dspi-remote-mount-t">Mounting drawing of the remote board, component side: outline 60 by 70 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="334.3" y="78.0" width="291.4" height="340.0" rx="4.9" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M334.3 56H625.7"/><path d="M334.3 50V62"/><path d="M625.7 50V62"/><path d="M651.7 78.0V418.0"/><path d="M645.7 78.0h12"/><path d="M645.7 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">60</text>
  <text x="663.7" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">70</text>
  <circle cx="334.3" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="322.3" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M276.3 104.0h30" fill="none"/><path d="M310.3 104.0l-8 -4v8z"/><path d="M276.3 104.0v30" fill="none"/><path d="M276.3 138.0l-4 -8h8z"/></g>
  <text x="314.3" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="272.3" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="358.6" cy="102.3" r="7.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M346.8 102.3h23.5M358.6 90.5v23.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="350.8" y="130.1" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="601.4" cy="102.3" r="7.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M589.7 102.3h23.5M601.4 90.5v23.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="609.2" y="130.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  55.00, 5.00</text>
  <circle cx="358.6" cy="393.7" r="7.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M346.8 393.7h23.5M358.6 381.9v23.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="350.8" y="375.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 65.00</text>
  <circle cx="601.4" cy="393.7" r="7.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M589.7 393.7h23.5M601.4 381.9v23.5" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="609.2" y="375.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  55.00, 65.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 60 × 70&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>55.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>65.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>55.00</td><td>65.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Each figure is a design, calculated, simulated or manufacturer&rsquo;s datasheet value, as the last column says. A dash means no figure is given.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage at 12V IN</td><td>Host and remote</td><td>9.8&nbsp;V to start</td><td>12&nbsp;V</td><td>14.3&nbsp;V cutoff</td><td>Simulated thresholds; turns off again below 9.0&nbsp;V</td></tr>
    <tr><td>Overvoltage light threshold</td><td>Host and remote</td><td>—</td><td>13.8&nbsp;V</td><td>—</td><td>Simulated</td></tr>
    <tr><td>Input current limit</td><td>Host, covering the remote</td><td>—</td><td>about 0.5&nbsp;A</td><td>—</td><td>Calculated from the electronic fuse current-limit resistor</td></tr>
    <tr><td>Current from controller 3.3&nbsp;V</td><td>Host</td><td>—</td><td>—</td><td>about 120&nbsp;mA</td><td>Calculated: three drivers into their 100&nbsp;&Omega; ends, receiver, buffer and lights; the controller socket must supply it</td></tr>
    <tr><td>3.3&nbsp;V for the far board</td><td>Remote S OUT contact 1</td><td>—</td><td>—</td><td>100&nbsp;mA</td><td>Design target</td></tr>
    <tr><td>5&nbsp;V for the far board</td><td>Remote S OUT contact 2</td><td>—</td><td>—</td><td>100&nbsp;mA</td><td>Design target</td></tr>
    <tr><td>5&nbsp;V switch current limit</td><td>Remote</td><td>155&nbsp;mA</td><td>178&nbsp;mA</td><td>207&nbsp;mA</td><td>Calculated from the datasheet equation, 150&nbsp;k&Omega;</td></tr>
    <tr><td>SPI clock used by the firmware</td><td>MAX31855 sensor</td><td>—</td><td>1&nbsp;MHz requested</td><td>5&nbsp;MHz</td><td>Firmware source; upper value is the MAX31855 datasheet maximum</td></tr>
    <tr><td>MISO path delay, cable excluded</td><td>Link</td><td>—</td><td>—</td><td>177&nbsp;ns</td><td>Calculated, sum of datasheet maximum delays</td></tr>
    <tr><td>Cable length at 1&nbsp;MHz</td><td>Link</td><td>—</td><td>25&nbsp;m</td><td>30&nbsp;m</td><td>Calculated at 5.4&nbsp;ns/m with no allowance for loss or skew, not measured</td></tr>
    <tr><td>Receiver threshold, differential</td><td>Link</td><td>−200&nbsp;mV</td><td>—</td><td>−20&nbsp;mV</td><td>Datasheet, <a href="https://assets.smoothieware.org/datasheets/58ecc4cc07dd1d32/thvd1451.pdf">THVD1451</a></td></tr>
    <tr><td>Termination</td><td>Each pair, receiving end</td><td>—</td><td>100&nbsp;&Omega;</td><td>—</td><td>Design</td></tr>
    <tr><td>Board size</td><td>Host</td><td>—</td><td>60 &times; 60&nbsp;mm</td><td>—</td><td>Design</td></tr>
    <tr><td>Board size</td><td>Remote</td><td>—</td><td>60 &times; 70&nbsp;mm</td><td>—</td><td>Design</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These are limits of single parts, not operating conditions of the boards.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>Transceiver, <a href="https://assets.smoothieware.org/datasheets/58ecc4cc07dd1d32/thvd1451.pdf">THVD1451</a></td><td>Supply</td><td>−0.5 to 7&nbsp;V</td></tr>
    <tr><td>Transceiver, <a href="https://assets.smoothieware.org/datasheets/58ecc4cc07dd1d32/thvd1451.pdf">THVD1451</a></td><td>Bus pins, to ground or between them</td><td>−18 to 18&nbsp;V</td></tr>
    <tr><td>Buffer and gate, <a href="https://assets.smoothieware.org/datasheets/1098d46e4565695e/sn74lvc1g125.pdf">SN74LVC1G125</a>, <a href="https://assets.smoothieware.org/datasheets/58f445df950a0143/sn74lvc1g32.pdf">SN74LVC1G32</a></td><td>Supply and inputs</td><td>−0.5 to 6.5&nbsp;V</td></tr>
    <tr><td>Electronic fuse, <a href="https://assets.smoothieware.org/datasheets/b781cbce51984715/tps2660.pdf">TPS26600</a></td><td>Input pin</td><td>−60 to 62&nbsp;V</td></tr>
    <tr><td>5&nbsp;V converter, <a href="https://assets.smoothieware.org/datasheets/ef99daa3789d835b/ap63205.pdf">AP63205</a></td><td>Input pin</td><td>35&nbsp;V continuous</td></tr>
    <tr><td>3.3&nbsp;V regulator, <a href="https://assets.smoothieware.org/datasheets/ef8d376f2ec356e2/ap2112.pdf">AP2112K</a></td><td>Input pin</td><td>6.5&nbsp;V</td></tr>
    <tr><td>5&nbsp;V switch, <a href="https://assets.smoothieware.org/datasheets/b6a2d18ce02fb21e/tps2553.pdf">TPS2553</a></td><td>Input and output pins</td><td>7&nbsp;V</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

A circuit simulation of the supply thresholds, the status divider, an ideal terminated cable pair, the timing budget and the light currents. It does not model the chips&rsquo; switching, cable losses, crosstalk, noise or electrostatic discharge, and it is not a measurement of a board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Board</th><th>Quantity</th><th>Simulated</th><th>Limit</th><th>Verdict</th></tr></thead>
  <tbody>
    <tr><td>Both</td><td>Input turn-on voltage</td><td>9.76&nbsp;V</td><td>9.4 to 10.2&nbsp;V</td><td>Within</td></tr>
    <tr><td>Both</td><td>Input turn-off voltage</td><td>9.02&nbsp;V</td><td>8.6 to 9.4&nbsp;V</td><td>Within</td></tr>
    <tr><td>Both</td><td>Input overvoltage cutoff</td><td>14.3&nbsp;V</td><td>13.8 to 14.8&nbsp;V</td><td>Within</td></tr>
    <tr><td>Both</td><td>Overvoltage lamp threshold</td><td>13.8&nbsp;V</td><td>13.4 to 14.2&nbsp;V</td><td>Within</td></tr>
    <tr><td>Host</td><td>BSS138 gate at the 9.0 V undervoltage turn-off of the protection (threshold at most 1.5 V)</td><td>2.88&nbsp;V</td><td>1.5 to 20&nbsp;V</td><td>Within</td></tr>
    <tr><td>Host</td><td>BSS138 gate at the 14.3 V overvoltage cutoff (limit 20 V)</td><td>4.57&nbsp;V</td><td>1.5 to 20&nbsp;V</td><td>Within</td></tr>
    <tr><td>Both</td><td>Settled differential at the receiver, 15 m (receiver threshold 0.2 V)</td><td>1.67&nbsp;V</td><td>at least 0.2&nbsp;V</td><td>Within</td></tr>
    <tr><td>Both</td><td>Delay from driver step to receiver, 15 m (ideal lossless line)</td><td>81&nbsp;ns</td><td>—</td><td>—</td></tr>
    <tr><td>Both</td><td>Peak over settled level, 15 m (reflections with matched termination)</td><td>1</td><td>at most 1.1&nbsp;</td><td>Within</td></tr>
    <tr><td>Both</td><td>Settled differential at the receiver, 30 m (receiver threshold 0.2 V)</td><td>1.67&nbsp;V</td><td>at least 0.2&nbsp;V</td><td>Within</td></tr>
    <tr><td>Both</td><td>Delay from driver step to receiver, 30 m (ideal lossless line)</td><td>162&nbsp;ns</td><td>—</td><td>—</td></tr>
    <tr><td>Both</td><td>Peak over settled level, 30 m (reflections with matched termination)</td><td>1</td><td>at most 1.1&nbsp;</td><td>Within</td></tr>
    <tr><td>Both</td><td>Fixed MISO path delay, datasheet maxima (excluding cable)</td><td>177&nbsp;ns</td><td>—</td><td>—</td></tr>
    <tr><td>Both</td><td>Longest cable for 1 MHz SCK (MAX31855 request), calculated</td><td>29.9&nbsp;m</td><td>—</td><td>—</td></tr>
    <tr><td>Both</td><td>Longest cable for 781 kHz SCK (Prime SPI0 divider result, calculated from firmware source)</td><td>42.9&nbsp;m</td><td>—</td><td>—</td></tr>
    <tr><td>Both</td><td>Longest cable for 500 kHz SCK, calculated</td><td>76.2&nbsp;m</td><td>—</td><td>—</td></tr>
    <tr><td>Both</td><td>Yellow 12V light at 12 V</td><td>2.09&nbsp;mA</td><td>0.2 to 5&nbsp;mA</td><td>Within</td></tr>
    <tr><td>Host</td><td>Green 3V3 light</td><td>1.25&nbsp;mA</td><td>0.2 to 5&nbsp;mA</td><td>Within</td></tr>
    <tr><td>Host</td><td>Blue CS light with CS low (host pin sinks it)</td><td>0.576&nbsp;mA</td><td>0.2 to 5&nbsp;mA</td><td>Within</td></tr>
    <tr><td>Remote</td><td>Red 5V light</td><td>3.21&nbsp;mA</td><td>0.2 to 5&nbsp;mA</td><td>Within</td></tr>
    <tr><td>Remote</td><td>Green 3V3 light</td><td>2.56&nbsp;mA</td><td>0.2 to 5&nbsp;mA</td><td>Within</td></tr>
    <tr><td>Remote</td><td>Blue CS light with CS low (receiver output sinks it)</td><td>0.576&nbsp;mA</td><td>0.2 to 5&nbsp;mA</td><td>Within</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: datasheets {#datasheets}

The first page of each chip datasheet that sets these boards&rsquo; limits, with the full file one click away.

{::nomarkdown}
<figure>
  <a href="https://assets.smoothieware.org/datasheets/58ecc4cc07dd1d32/thvd1451.pdf"><img src="https://assets.smoothieware.org/images/extensions/differential-spi-signal-extender/datasheets/thvd1451-page1.png" alt="First page of the datasheet: THVD14x0 and THVD14x1 RS-485 transceivers with ±18 V bus protection" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/58ecc4cc07dd1d32/thvd1451.pdf">THVD14x0 and THVD14x1 RS-485 transceivers with ±18 V bus protection</a> — Texas Instruments, 54 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="https://assets.smoothieware.org/datasheets/1098d46e4565695e/sn74lvc1g125.pdf"><img src="https://assets.smoothieware.org/images/extensions/differential-spi-signal-extender/datasheets/sn74lvc1g125-page1.png" alt="First page of the datasheet: SN74LVC1G125 single bus buffer gate with 3-state output" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/1098d46e4565695e/sn74lvc1g125.pdf">SN74LVC1G125 single bus buffer gate with 3-state output</a> — Texas Instruments, 30 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="https://assets.smoothieware.org/datasheets/58f445df950a0143/sn74lvc1g32.pdf"><img src="https://assets.smoothieware.org/images/extensions/differential-spi-signal-extender/datasheets/sn74lvc1g32-page1.png" alt="First page of the datasheet: SN74LVC1G32 single 2-input positive-OR gate" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/58f445df950a0143/sn74lvc1g32.pdf">SN74LVC1G32 single 2-input positive-OR gate</a> — Texas Instruments, 30 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="https://assets.smoothieware.org/datasheets/b781cbce51984715/tps2660.pdf"><img src="https://assets.smoothieware.org/images/extensions/differential-spi-signal-extender/datasheets/tps2660-page1.png" alt="First page of the datasheet: TPS2660x 60 V eFuse with reverse polarity protection" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/b781cbce51984715/tps2660.pdf">TPS2660x 60 V eFuse with reverse polarity protection</a> — Texas Instruments, 55 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="https://assets.smoothieware.org/datasheets/b6a2d18ce02fb21e/tps2553.pdf"><img src="https://assets.smoothieware.org/images/extensions/differential-i2c-signal-extender/datasheets/tps2553-page1.png" alt="First page of the datasheet: TPS255x precision adjustable current-limited power switches" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/b6a2d18ce02fb21e/tps2553.pdf">TPS255x precision adjustable current-limited power switches</a> — Texas Instruments, 46 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="https://assets.smoothieware.org/datasheets/ef99daa3789d835b/ap63205.pdf"><img src="https://assets.smoothieware.org/images/extensions/differential-i2c-signal-extender/datasheets/ap63205-page1.png" alt="First page of the datasheet: AP63205 synchronous buck converter" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/ef99daa3789d835b/ap63205.pdf">AP63205 synchronous buck converter</a> — Diodes Incorporated, 18 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="https://assets.smoothieware.org/datasheets/ef8d376f2ec356e2/ap2112.pdf"><img src="https://assets.smoothieware.org/images/extensions/differential-i2c-signal-extender/datasheets/ap2112-page1.png" alt="First page of the datasheet: AP2112 600 mA CMOS LDO regulator" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/ef8d376f2ec356e2/ap2112.pdf">AP2112 600 mA CMOS LDO regulator</a> — Diodes Incorporated, 18 pages.</figcaption>
</figure>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
