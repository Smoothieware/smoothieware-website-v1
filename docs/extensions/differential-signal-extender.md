---
layout: default
title: "Differential signal extender"
description: "A transmitter and one or more receivers that carry one logic signal and 5 V over a Cat5e cable: wiring with real boards, relay, fan and buzzer examples, chaining, several receivers, pinout, limits and files."
permalink: /extensions/differential-signal-extender
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Signal interfaces</p>
    <span id="differential-signal-extender"></span>
    <p class="xb-lead">Send one on/off signal from the controller to a machine part tens of metres away. The transmitter plugs into a ten-pin socket of the controller and sends the signal down one twisted pair of an ordinary Cat5e cable, with 5&nbsp;V on two more contacts. At the far end the receiver rebuilds the signal for another extension board on its ten-pin socket, or for anything with a logic input on its screw terminal.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#uses">Uses</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/differential-signal-extender/v16/differential-signal-extender-rx-diagram.png" alt="Top view of the receiver: a ten-pin Y OUT socket and three small lights along the top edge, a green three-way screw terminal at the top right with a three-pin row under it, and two cable jacks marked IN and OUT along the bottom edge.">
    <figcaption>The receiver, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>
<div class="xb-stats">
  <div class="xb-stat"><b>1 signal</b><span>controller to the far end</span></div>
  <div class="xb-stat"><b>Cat5e</b><span>straight-through cable</span></div>
  <div class="xb-stat"><b>5 V</b><span>carried in the same cable</span></div>
  <div class="xb-stat"><b>2 outputs</b><span>5&nbsp;V terminal, 3.3&nbsp;V socket</span></div>
  <div class="xb-stat"><b>Several receivers</b><span>on one cable</span></div>
  <div class="xb-stat"><b>Low</b><span>output when the cable is idle or cut</span></div>
</div>
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  The cable jacks look like network sockets but are not Ethernet and not PoE. Never connect them to a computer, router or switch. All boards share ground with the controller: this is not an isolating extender.
</sl-alert>
{:/nomarkdown}

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Carry one logic output of the controller to a relay, solid-state relay, fan, buzzer, light or another controller&rsquo;s input far away</td></tr>
    <tr><td>Transmitter</td><td><a href="/images/extensions/differential-signal-extender/datasheets/thvd1451.pdf">THVD1451</a> driver; <a href="/images/extensions/differential-signal-extender/datasheets/mf-msmf.pdf">MF-MSMF050</a> 0.5&nbsp;A resettable fuse and a Schottky diode on the 5&nbsp;V it takes from the controller</td></tr>
    <tr><td>Receiver</td><td><a href="/images/extensions/differential-signal-extender/datasheets/thvd1451.pdf">THVD1451</a> receiver; <a href="/images/extensions/differential-signal-extender/datasheets/ucc27517.pdf">UCC27517</a> output stage on a <a href="/images/extensions/differential-signal-extender/datasheets/tps61322.pdf">TPS613222A</a> 5&nbsp;V boost for the terminal; <a href="/images/extensions/differential-signal-extender/datasheets/sn74lvc1g04.pdf">SN74LVC1G04</a> on an <a href="/images/extensions/differential-signal-extender/datasheets/ap2112.pdf">AP2112K</a> 3.3&nbsp;V regulator for the socket; <a href="/images/extensions/differential-signal-extender/datasheets/ao3401a.pdf">AO3401A</a> reverse-polarity switch</td></tr>
    <tr><td>Direction and polarity</td><td>One way, from the controller. The outputs follow the input: high in, high out</td></tr>
    <tr><td>When the cable fails</td><td>Open, shorted or unpowered cable: both receiver outputs go low</td></tr>
    <tr><td>Transmitter connectors</td><td>Ten-pin socket Y IN, ten-pin socket CHAIN, cable jack CABLE OUT</td></tr>
    <tr><td>Receiver connectors</td><td>Ten-pin socket Y OUT, 5&nbsp;mm three-way screw terminal (G, 5V, S) with a 2.54&nbsp;mm row behind it, cable jacks CABLE IN and CABLE OUT</td></tr>
    <tr><td>Cable</td><td>Straight-through Cat5e or better, all eight cores: signal pair on contacts 1 and 2, 5&nbsp;V on 4 and 5, ground on 3, 6, 7 and 8</td></tr>
    <tr><td>Sizes</td><td>Transmitter 38 &times; 38&nbsp;mm, receiver 58 &times; 48&nbsp;mm, four M3 holes each</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> and Smoothieware V2 through the standard <a href="/switch">Switch module</a>; nothing extra to install. The transmitter needs a ten-pin socket, so Smoothieboard V1 is not covered</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The transmitter sits next to the controller, the receiver at the far end. Boards are shown from the component side. The solder links and test pads are on the back.

### Transmitter

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the transmitter">
    <div class="xb-tour-stage">
      <img src="/images/extensions/differential-signal-extender/v16/differential-signal-extender-tx-diagram.png" alt="Top view of the differential signal extender transmitter with numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:31.5%;top:10.5%" aria-label="1: y in socket">1<span class="xb-pop"><b>Y IN socket</b> — Ribbon cable from the controller. The signal arrives on contact 3.</span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:68.5%;top:10.5%" aria-label="2: chain socket">2<span class="xb-pop"><b>CHAIN socket</b> — The controller&rsquo;s socket continues here for a further board, shifted by one contact: see chaining.</span></a>
      <a class="xb-mk" href="#tour-3" style="left:58.9%;top:76.2%" aria-label="3: cable out jack">3<span class="xb-pop"><b>CABLE OUT jack</b> — Cat5e cable to the first receiver. Not Ethernet.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:51.2%;top:44.0%" aria-label="4: driver">4<span class="xb-pop"><b>Driver</b> — THVD1451: drives the two wires of the pair in opposite directions.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:28.5%;top:45.0%" aria-label="5: fuse">5<span class="xb-pop"><b>Fuse</b> — Resettable, 0.5&nbsp;A, on the 5&nbsp;V from the controller.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:42.0%;top:26.0%" aria-label="6: 5v light">6<span class="xb-pop"><b>5V light</b> — Red, lit while the board has 5&nbsp;V.</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:58.0%;top:26.0%" aria-label="7: sig light">7<span class="xb-pop"><b>SIG light</b> — Blue, lit while the signal is high.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list" start="1">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Y IN socket</b> — Ribbon cable from the controller. The signal arrives on contact 3.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>CHAIN socket</b> — The controller&rsquo;s socket continues here for a further board, shifted by one contact: see <a href="#chaining">chaining</a>.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>CABLE OUT jack</b> — Cat5e cable to the first receiver. Not Ethernet.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Driver</b> — <a href="/images/extensions/differential-signal-extender/datasheets/thvd1451.pdf">THVD1451</a>: drives the two wires of the pair in opposite directions.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Fuse</b> — Resettable, 0.5&nbsp;A, on the 5&nbsp;V from the controller.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>5V light</b> — Red, lit while the board has 5&nbsp;V.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>SIG light</b> — Blue, lit while the signal is high.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

### Receiver

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the receiver">
    <div class="xb-tour-stage">
      <img src="/images/extensions/differential-signal-extender/v16/differential-signal-extender-rx-diagram.png" alt="Top view of the differential signal extender receiver with numbered markers that are explained in the list below.">
      <a class="xb-mk" href="#tour-8" style="left:37.6%;top:81.0%" aria-label="8: cable in jack">8<span class="xb-pop"><b>CABLE IN jack</b> — Cable from the transmitter, or from the CABLE OUT of the previous receiver.</span></a>
      <a class="xb-mk" href="#tour-9" style="left:74.3%;top:81.0%" aria-label="9: cable out jack">9<span class="xb-pop"><b>CABLE OUT jack</b> — Cable on to the next receiver. All eight contacts are joined to CABLE IN.</span></a>
      <a class="xb-mk xb-pb" href="#tour-10" style="left:27.5%;top:8.4%" aria-label="10: y out socket">10<span class="xb-pop"><b>Y OUT socket</b> — Ribbon cable to another extension board: the signal at 3.3&nbsp;V on contact 3.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-11" style="left:77.5%;top:13.6%" aria-label="11: screw terminal">11<span class="xb-pop"><b>Screw terminal</b> — S, 5V and G from the left: the signal at 5&nbsp;V for a field wire. The three-pin row below it is the 2.54&nbsp;mm alternative, fitted instead of the terminal.</span></a>
      <a class="xb-mk" href="#tour-12" style="left:61.7%;top:52.0%" aria-label="12: receiver">12<span class="xb-pop"><b>Receiver</b> — THVD1451: compares the two wires of the pair.</span></a>
      <a class="xb-mk xb-pb" href="#tour-13" style="left:46.7%;top:36.0%" aria-label="13: output driver">13<span class="xb-pop"><b>Output driver</b> — UCC27517: drives S at 5&nbsp;V.</span></a>
      <a class="xb-mk xb-pb" href="#tour-14" style="left:29.0%;top:44.0%" aria-label="14: 5 v boost">14<span class="xb-pop"><b>5 V boost</b> — TPS613222A: makes a steady 5&nbsp;V for the S output from the cable&rsquo;s 4.4&nbsp;V.</span></a>
      <a class="xb-mk" href="#tour-15" style="left:36.7%;top:54.8%" aria-label="15: 3.3 v regulator">15<span class="xb-pop"><b>3.3 V regulator</b> — AP2112K: 3.3&nbsp;V for the Y OUT socket; SN74LVC1G04 next to it makes the 3.3&nbsp;V signal.</span></a>
      <a class="xb-mk xb-pb" href="#tour-16" style="left:42.7%;top:6.8%" aria-label="16: lights">16<span class="xb-pop"><b>Lights</b> — From the left: red 5V (cable power), green 3V3, blue OUT (signal high).</span></a>
    </div>
  </div>
  <ol class="xb-tour-list" start="8">
    <li id="tour-8"><span class="xb-n">8</span><div><b>CABLE IN jack</b> — Cable from the transmitter, or from the CABLE OUT of the previous receiver.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>CABLE OUT jack</b> — Cable on to the next receiver. All eight contacts are joined to CABLE IN.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Y OUT socket</b> — Ribbon cable to another extension board: the signal at 3.3&nbsp;V on contact 3.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Screw terminal</b> — S, 5V and G from the left: the signal at 5&nbsp;V for a field wire. The three-pin row below it is the 2.54&nbsp;mm alternative, fitted instead of the terminal.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Receiver</b> — <a href="/images/extensions/differential-signal-extender/datasheets/thvd1451.pdf">THVD1451</a>: compares the two wires of the pair.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Output driver</b> — <a href="/images/extensions/differential-signal-extender/datasheets/ucc27517.pdf">UCC27517</a>: drives S at 5&nbsp;V.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>5 V boost</b> — <a href="/images/extensions/differential-signal-extender/datasheets/tps61322.pdf">TPS613222A</a>: makes a steady 5&nbsp;V for the S output from the cable&rsquo;s 4.4&nbsp;V.</div></li>
    <li id="tour-15"><span class="xb-n">15</span><div><b>3.3 V regulator</b> — <a href="/images/extensions/differential-signal-extender/datasheets/ap2112.pdf">AP2112K</a>: 3.3&nbsp;V for the Y OUT socket; <a href="/images/extensions/differential-signal-extender/datasheets/sn74lvc1g04.pdf">SN74LVC1G04</a> next to it makes the 3.3&nbsp;V signal.</div></li>
    <li id="tour-16"><span class="xb-n">16</span><div><b>Lights</b> — From the left: red 5V (cable power), green 3V3, blue OUT (signal high).</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

### Lights {#lights}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th></th><th><span class="xb-led xb-led-red"></span> 5V</th><th><span class="xb-led xb-led-blue"></span> SIG</th><th><span class="xb-led xb-led-red"></span> 5V</th><th><span class="xb-led xb-led-green"></span> 3V3</th><th><span class="xb-led xb-led-blue"></span> OUT</th></tr></thead>
  <tbody>
    <tr><td>Board</td><td>Transmitter D3</td><td>Transmitter D4</td><td>Receiver D4</td><td>Receiver D6</td><td>Receiver D5</td></tr>
    <tr><td>Lit means</td><td>5&nbsp;V from the controller</td><td>Signal high at the input</td><td>5&nbsp;V arriving in the cable</td><td>3.3&nbsp;V for the Y OUT socket</td><td>Output high</td></tr>
    <tr><td>Disable it</td><td>Cut JP3</td><td>Cut JP10</td><td>Cut JP4</td><td>Cut JP6</td><td>Cut JP3</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The transmitter SIG light and the receiver OUT light should always agree. If they do not, see [troubleshooting](#troubleshooting).

## Pinout {#pinout}

### Ten-pin sockets

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Signal</th><th>Transmitter Y IN</th><th>Transmitter CHAIN</th><th>Receiver Y OUT</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>From the controller, passed to CHAIN</td><td>Passed on</td><td>3.3&nbsp;V made on the receiver, for the board you plug in</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>From the controller: powers the transmitter and, through the cable, every receiver</td><td>Passed on</td><td>Cable 5&nbsp;V, about 4.4&nbsp;V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">SIG</span></td><td>The signal to send. 10&nbsp;k&Omega; pull-down</td><td>Contact 4 of Y IN (link JP4)</td><td>The received signal, 3.3&nbsp;V logic</td></tr>
    <tr><td>4 to 8</td><td><span class="xb-pill xb-p-sig">I/O</span></td><td>Passed to CHAIN, one number lower</td><td>Contacts 5 to 9 of Y IN (links JP5 to JP9)</td><td>Not connected</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">I/O</span></td><td>Passed to CHAIN contact 8</td><td>Not connected</td><td>Not connected</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td><td>Ground</td><td>Ground</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

On the Smoothieboard V2 Prime, socket G_F (J37) carries PB1 on contact 3 and PJ4 on contact 4, so a transmitter on G_F sends PB1 and a second transmitter on its CHAIN socket sends PJ4. Contacts of other sockets are listed on the [Prime pinout](/smoothieboard-v2-prime).

### Receiver screw terminal

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Terminal</th><th>Signal</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td>S, left screw</td><td><span class="xb-pill xb-p-sig">S</span></td><td>The signal at 5&nbsp;V logic, from a gate driver. Up to 50&nbsp;mA continuous: enough for a logic input, a solid-state relay input or an optocoupler</td></tr>
    <tr><td>5V, middle screw</td><td><span class="xb-pill xb-p-5v">5V</span></td><td>The cable rail, about 4.4&nbsp;V, not regulated. Shared with contact 2 of Y OUT</td></tr>
    <tr><td>G, right screw</td><td><span class="xb-pill xb-p-gnd">G</span></td><td>Ground, shared with the controller through the cable</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The screw openings face the top edge of the board. The 2.54&nbsp;mm row J2H behind the terminal carries the same three signals, marked S, 5V and G; fit one or the other, never both.

### Cable jacks

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Signal</th><th>In the cable</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-sig">LINE +</span></td><td>Signal pair, first wire</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-sig">LINE −</span></td><td>Signal pair, second wire</td></tr>
    <tr><td>4, 5</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Power for the receivers</td></tr>
    <tr><td>3, 6, 7, 8</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td></tr>
    <tr><td>Metal shell</td><td>Shield</td><td>Joined to ground through 1&nbsp;M&Omega; and 1&nbsp;nF on each board; link JP2 bonds it directly</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Use a straight-through cable, wired the same way at both plugs (T568A or T568B). A crossover cable swaps the pair and the power. The v15 cable pinout is unchanged, so an existing cable keeps working.

### Solder links {#options}

All links are on the back. Open a closed link by cutting the copper between its two pads; close an open one with a blob of solder.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Board</th><th>As delivered</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td>JP1 CABLE 5V</td><td>Transmitter</td><td>Closed</td><td>Sends the controller&rsquo;s 5&nbsp;V into the cable for the receivers. Cut it only if the receivers get power some other way</td></tr>
    <tr><td>JP4 to JP9</td><td>Transmitter</td><td>Closed</td><td>Pass Y IN contacts 4 to 9 to CHAIN contacts 3 to 8. Cut one to keep that pin away from the next board</td></tr>
    <tr><td>JP3, JP10</td><td>Transmitter</td><td>Closed</td><td>5V and SIG lights</td></tr>
    <tr><td>JP5 TERMINATION</td><td>Receiver</td><td>Closed</td><td>Ends the cable. Cut it on every receiver except the last one on the cable</td></tr>
    <tr><td>JP1 TERM DC</td><td>Receiver</td><td>Open</td><td>Shorts the 10&nbsp;nF in series with the 100&nbsp;&Omega; termination, which makes it a plain 100&nbsp;&Omega; load. Leave open unless a long cable gives errors</td></tr>
    <tr><td>JP4, JP6, JP3</td><td>Receiver</td><td>Closed</td><td>5V, 3V3 and OUT lights</td></tr>
    <tr><td>JP2 SHIELD TO GND</td><td>Both</td><td>Open</td><td>Joins the cable shield directly to ground</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>One transmitter and one receiver</b><span>Add a receiver for each further place that needs the same signal.</span></div>
  <div class="xb-card"><b>A controller with a free ten-pin socket</b><span>On the <a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a>, this page uses G_F.</span></div>
  <div class="xb-card"><b>Ten-pin 1.27&nbsp;mm ribbon cables</b><span>One to the transmitter, one for a board on the receiver&rsquo;s Y OUT socket.</span></div>
  <div class="xb-card"><b>A straight-through Cat5e cable</b><span>Or better, with all eight cores. Used only for this link.</span></div>
  <div class="xb-card"><b>Something to drive</b><span>Another extension board on Y OUT, or a logic input wired to the S terminal.</span></div>
  <div class="xb-card"><b>A small screwdriver and a multimeter</b><span>For the terminal, and to check the cable before switching on.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimum wiring">
  <svg viewBox="0 0 1200 640" role="img" aria-labelledby="xb-dse-wire"><title id="xb-dse-wire">Wiring: a ribbon cable from socket G_F of the Smoothieboard V2 Prime to Y IN of the transmitter, a straight Cat5e cable from the transmitter CABLE OUT jack to the receiver CABLE IN jack, and a ribbon cable from the receiver Y OUT socket to the DC solid-state relay board.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="10" width="440" height="440"/><image href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-tx-diagram.png" x="500" y="50" width="179.5" height="179.5"/><image href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-rx-diagram.png" x="760" y="300" width="269.6" height="224.5"/><image href="https://assets.smoothieware.org/images/extensions/dc-ssr-board/dc-ssr-board-diagram.webp" x="880" y="40" width="300" height="232.9"/><path d="M220.2 250.2 H475 V22 H556.5 V68.7" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M220.2 250.2 H475 V22 H556.5 V68.7" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="220.2" cy="250.2" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="556.5" cy="68.7" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M589.8 225.3 V580 H845.3 V520.3" fill="none" stroke="#0d0f12" stroke-width="13" stroke-linejoin="round"/><path d="M589.8 225.3 V580 H845.3 V520.3" fill="none" stroke="#5fb3ff" stroke-width="9" stroke-linejoin="round"/><path d="M834.0 318.7 V290 H1159.9 V234.0" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M834.0 318.7 V290 H1159.9 V234.0" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="834.0" cy="318.7" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="1159.9" cy="234.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="230" y="478" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime, socket G_F</text><text x="695" y="150" text-anchor="start" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Transmitter</text><text x="1040" y="415" text-anchor="start" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Receiver</text><text x="1030" y="30" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">DC solid-state relay board</text><text x="717" y="612" text-anchor="middle" font-size="20" font-weight="700" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Cat5e cable into CABLE IN</text></svg>
  </div>
  <figcaption>The minimum set: one ribbon at each end and one straight-through Cat5e cable. The receiver gets its power from the cable, so the far end needs no supply of its own for the logic. The relay board is one example of a board that takes its command on contact 3.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Switch the machine off</h3>
    <p>Do all wiring with power off. Do not plug the cable in or out while the controller is on.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the transmitter</h3>
    <p>Ribbon cable from socket <b>G_F</b> of the Prime to <b>Y IN</b> of the transmitter, pin 1 to pin 1 (the triangle on each socket).</p>
  </li>
  <li class="xb-step">
    <h3>Lay the cable</h3>
    <p>Straight-through Cat5e from the transmitter jack to the receiver jack marked <b>IN</b>.</p>
  </li>
  <li class="xb-step">
    <h3>Switch on with nothing on the receiver</h3>
    <p>Look at both boards.</p>
    <p class="xb-expect">Transmitter: red 5V light on, blue SIG off. Receiver: red 5V and green 3V3 on, blue OUT off.</p>
  </li>
  <li class="xb-step">
    <h3>Add the configuration</h3>
    <p>Add the <a href="#config-switch">first example</a> to your configuration and restart the controller.</p>
  </li>
  <li class="xb-step">
    <h3>Test the link</h3>
    <p>Send <code>M64.21</code>, then <code>M65.21</code>.</p>
    <p class="xb-expect">Both blue lights come on together, then go off together. A multimeter between S and G on the receiver terminal reads about 5&nbsp;V, then 0&nbsp;V.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the far board</h3>
    <p>Switch off, plug the board you want to drive into the receiver&rsquo;s <b>Y OUT</b> socket, or wire the terminal, and switch on again.</p>
    <p class="xb-expect">The far board follows the commands.</p>
  </li>
</ol>
{:/nomarkdown}

## Uses {#uses}

Each use below is a real board on the other end of the cable. The settings are in [configuration](#configuration); every example uses the Switch module, which needs no extra module and no new firmware.

### A solid-state relay at the far end of the machine

The [DC solid-state relay board](/extensions/dc-ssr-board) takes its 3.3&nbsp;V on contact 1 and its command on contact 3, which is exactly what the receiver&rsquo;s Y OUT socket gives, as in the [wiring figure](#get-started). Use it to switch a fan, a pump or a light on the far side of a large machine without running the load current back to the controller.

### An enclosure fan run by temperature

The same relay board, switched by the [temperature switch](/temperatureswitch) module instead of by hand: the fan at the far end comes on when the hotend passes 60&nbsp;°C and goes off when it cools. See [example 2](#config-fan).

### A buzzer at a remote operator station

The [buzzer breakout](/extensions/buzzer-breakout) sounds while contact 3 is high. Plugged into a receiver at an operator station, it tells the operator that a job is done or needs attention.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Remote buzzer">
  <svg viewBox="0 0 1200 440" role="img" aria-labelledby="xb-dse-buzzer"><title id="xb-dse-buzzer">A buzzer at a remote operator station: a ribbon cable from the receiver Y OUT socket to J1 Y IN of the buzzer breakout; the receiver gets the signal and its power over Cat5e from the transmitter at the controller.</title><image href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-rx-diagram.png" x="40" y="70" width="269.6" height="224.5"/><image href="https://assets.smoothieware.org/images/extensions/buzzer-breakout/v14/buzzer-breakout-diagram.webp" x="760" y="60" width="340" height="338.5"/><path d="M114.0 88.7 V30 H836.5 V117.9" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M114.0 88.7 V30 H836.5 V117.9" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="114.0" cy="88.7" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="836.5" cy="117.9" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M125.3 290.3 V360" fill="none" stroke="#0d0f12" stroke-width="13" stroke-linejoin="round"/><path d="M125.3 290.3 V360" fill="none" stroke="#5fb3ff" stroke-width="9" stroke-linejoin="round"/><text x="20" y="392" text-anchor="start" font-size="18" font-weight="700" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Cat5e from the transmitter</text><text x="330" y="200" text-anchor="start" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Receiver, Y OUT</text><text x="930" y="428" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Buzzer breakout, J1 Y IN</text></svg>
  </div>
  <figcaption>The buzzer breakout takes its 5&nbsp;V from contact 2 and sounds while contact 3 is high. Here contact 2 is the cable rail, about 4.4&nbsp;V, so the buzzer is a little quieter than next to the controller.</figcaption>
</figure>
{:/nomarkdown}

### A mains relay through the screw terminal

Boards with a three-wire control connector take the terminal instead. The [single-channel AC mechanical relay](/extensions/single-channel-ac-mechanical-relay) needs ground, 5&nbsp;V and a command: G, 5V and S. Use it for a dust collector or a vacuum in another room; its own page covers the mains side.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Remote relay">
  <svg viewBox="0 0 1200 530" role="img" aria-labelledby="xb-dse-relay"><title id="xb-dse-relay">Three wires from the receiver screw terminal to the control connector of the single-channel AC mechanical relay board: S to the command contact, 5V to 5V and G to ground.</title><image href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-rx-diagram.png" x="40" y="80" width="269.6" height="224.5"/><image href="https://assets.smoothieware.org/images/extensions/single-channel-ac-mechanical-relay/single-channel-ac-mechanical-relay-diagram.webp" x="760" y="40" width="400" height="400"/><path d="M204.0 87.0 V40 H740 V350 H862.9 V396.2" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M204.0 87.0 V40 H740 V350 H862.9 V396.2" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round"/><path d="M226.5 87.0 V50 H730 V362 H850.5 V396.2" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M226.5 87.0 V50 H730 V362 H850.5 V396.2" fill="none" stroke="#ff6b6b" stroke-width="4" stroke-linejoin="round"/><path d="M249.0 87.0 V60 H720 V374 H838.2 V396.2" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round"/><path d="M249.0 87.0 V60 H720 V374 H838.2 V396.2" fill="none" stroke="#8a94a3" stroke-width="4" stroke-linejoin="round"/><circle cx="204.0" cy="87.0" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="226.5" cy="87.0" r="5" fill="#ff6b6b" stroke="#0d0f12" stroke-width="1.5"/><circle cx="249.0" cy="87.0" r="5" fill="#8a94a3" stroke="#0d0f12" stroke-width="1.5"/><circle cx="862.9" cy="396.2" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="850.5" cy="396.2" r="5" fill="#ff6b6b" stroke="#0d0f12" stroke-width="1.5"/><circle cx="838.2" cy="396.2" r="5" fill="#8a94a3" stroke="#0d0f12" stroke-width="1.5"/><path d="M125.3 300.3 V380" fill="none" stroke="#0d0f12" stroke-width="13" stroke-linejoin="round"/><path d="M125.3 300.3 V380" fill="none" stroke="#5fb3ff" stroke-width="9" stroke-linejoin="round"/><text x="20" y="410" text-anchor="start" font-size="18" font-weight="700" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Cat5e from the transmitter</text><text x="330" y="220" text-anchor="start" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Receiver, terminal J2</text><text x="330" y="248" text-anchor="start" font-size="17" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">S, 5V, G from the left</text><text x="940" y="512" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">AC relay board, control connector</text></svg>
  </div>
  <figcaption>Blue S to the relay&rsquo;s command contact (3), red 5V to its 5&nbsp;V contact (2), grey G to its ground (1). Read the contact numbers printed on the relay board. The relay draws about 6&nbsp;mA from 5V and switches mains: follow its own page for the load side.</figcaption>
</figure>
{:/nomarkdown}

### The same signal in several places

A beacon on each side of the machine, or a relay in two cabinets: daisy-chain receivers on one cable as described in [several receivers](#several-receivers). Every receiver follows the same signal.

### A second signal from the same socket

Plug a second transmitter into the CHAIN socket of the first, as described in [chaining](#chaining). It sends the next pin of the socket over its own cable to its own receiver.

## Configuration {#configuration}

The transmitter is one plain output pin to the firmware: the [Switch module](/switch) drives it, and anything that can use a switch (a command, the temperature switch, a macro) can use the far end. The settings below were checked against the Smoothieware V2 source code (`Switch.cpp`, `TemperatureSwitch.cpp`) and its sample configurations; the pin names come from the V2 `pins.md`.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Switch the far board on and off by command</td><td><a href="/switch">Switch</a>, digital output</td><td><a href="#config-switch">1. Command</a></td></tr>
    <tr><td>Switch it by temperature</td><td>Switch and <a href="/temperatureswitch">temperature switch</a></td><td><a href="#config-fan">2. Temperature</a></td></tr>
    <tr><td>Send a second signal</td><td>Switch, on the next pin</td><td><a href="#config-second">3. Second transmitter</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Each controller pin can be claimed by one entry only. If your file already has a `[switch]` or `[temperature switch]` section, add the lines to it instead of creating a second one.

### 1. Switch the far board by command {#config-switch}

```ini
[switch]
far.enable            = true
far.output_pin        = PB1        # G_F contact 3, transmitter Y IN contact 3
far.output_type       = digital    # plain on/off
far.input_on_command  = M64
far.input_off_command = M65
far.subcode           = 21         # M64.21 on, M65.21 off
far.startup_state     = false      # off when the controller starts
far.halt_set_to       = false      # off when the machine halts
```

`M64.21` switches the far end on and `M65.21` switches it off; from the console, `switch far on` and `switch far off`. The same lines drive any of the boards in [uses](#uses): the relay board, the buzzer or the mains relay. The subcode keeps these commands apart from other boards that also use `M64`; pick any free number. The off state at start and halt is a firmware setting, not a safety function: the level during reset is set by the 10&nbsp;k&Omega; pull-down on the transmitter input, which also holds the output low.

### 2. Switch it by temperature {#config-fan}

```ini
[switch]
enclosure_fan.enable            = true
enclosure_fan.output_pin        = PB1        # G_F contact 3
enclosure_fan.output_type       = digital
enclosure_fan.input_on_command  = M64
enclosure_fan.input_off_command = M65
enclosure_fan.subcode           = 21
enclosure_fan.startup_state     = false

[temperature switch]
enclosure.enable         = true
enclosure.designator     = T              # watch the temperature controls whose designator starts with T
enclosure.switch         = enclosure_fan  # the switch above
enclosure.threshold_temp = 60.0           # on above 60 °C, off below
enclosure.heatup_poll    = 15             # check every 15 s while heating
enclosure.cooldown_poll  = 60             # check every 60 s while cooling
```

This replaces example 1 on the same pin. `M64.21` and `M65.21` still work for a manual override.

### 3. A second transmitter on CHAIN {#config-second}

```ini
[switch]
far2.enable            = true
far2.output_pin        = PJ4        # G_F contact 4: CHAIN contact 3 of the first transmitter
far2.output_type       = digital
far2.input_on_command  = M64
far2.input_off_command = M65
far2.subcode           = 22         # M64.22 on, M65.22 off
far2.startup_state     = false
far2.halt_set_to       = false
```

Keep example 1 or 2 for the first transmitter. A third transmitter on the second one&rsquo;s CHAIN socket would see G_F contact 5, `PA4`.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1200 180" role="img" aria-labelledby="xb-dse-path"><title id="xb-dse-path">Signal path: controller pin, transmitter driver, one twisted pair in the Cat5e cable, receiver, then a 5 volt output on the terminal and a 3.3 volt output on the ten-pin socket.</title><rect x="20" y="40" width="170" height="100" rx="8" fill="#1f2226" stroke="#dfe4ee"/><text x="105" y="82" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Controller pin</text><text x="105" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">3.3 V logic</text><path d="M190 90 H260" fill="none" stroke="#0d0f12" stroke-width="9" stroke-linejoin="round"/><path d="M190 90 H260" fill="none" stroke="#5fb3ff" stroke-width="5" stroke-linejoin="round"/><rect x="260" y="40" width="170" height="100" rx="8" fill="#1f2226" stroke="#dfe4ee"/><text x="345" y="82" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Transmitter</text><text x="345" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">THVD1451 driver</text><path d="M430 90 H520" fill="none" stroke="#0d0f12" stroke-width="9" stroke-linejoin="round"/><path d="M430 90 H520" fill="none" stroke="#5fb3ff" stroke-width="5" stroke-linejoin="round"/><rect x="520" y="40" width="170" height="100" rx="8" fill="#1f2226" stroke="#dfe4ee"/><text x="605" y="82" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Cat5e pair</text><text x="605" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">contacts 1 and 2</text><path d="M690 90 H770" fill="none" stroke="#0d0f12" stroke-width="9" stroke-linejoin="round"/><path d="M690 90 H770" fill="none" stroke="#5fb3ff" stroke-width="5" stroke-linejoin="round"/><rect x="770" y="40" width="170" height="100" rx="8" fill="#1f2226" stroke="#dfe4ee"/><text x="855" y="82" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Receiver</text><text x="855" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">THVD1451, inverted</text><path d="M940 90 H1010" fill="none" stroke="#0d0f12" stroke-width="9" stroke-linejoin="round"/><path d="M940 90 H1010" fill="none" stroke="#5fb3ff" stroke-width="5" stroke-linejoin="round"/><rect x="1010" y="40" width="170" height="100" rx="8" fill="#1f2226" stroke="#dfe4ee"/><text x="1095" y="82" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Two outputs</text><text x="1095" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">S at 5 V, OUT at 3.3 V</text></svg>
  </div>
  <figcaption>One direction only: from the controller to the far end. The cable also carries 5&nbsp;V on contacts 4 and 5 to power the receivers.</figcaption>
</figure>
{:/nomarkdown}

An ordinary logic signal is one wire compared with ground. Over a long cable, noise and the voltage drop in the ground wire upset it. The transmitter&rsquo;s <a href="/images/extensions/differential-signal-extender/datasheets/thvd1451.pdf">THVD1451</a> drives the two wires of a twisted pair in opposite directions; the receiver looks only at the difference between them, so noise that reaches both wires equally cancels out.

At the receiver the pair is connected the other way round. The <a href="/images/extensions/differential-signal-extender/datasheets/thvd1451.pdf">THVD1451</a> reads an open, shorted or idle pair as high; with the inputs swapped, that state reaches the outputs as low after the inverting stages. So a cut cable, an unplugged transmitter or a controller that has not started yet all give a low output, the safe state for a relay or a heater.

The cable also carries the transmitter&rsquo;s 5&nbsp;V on two contacts and ground on four. After the fuse, the diode, 25&nbsp;m of cable and the receiver&rsquo;s reverse-polarity switch, about 4.4&nbsp;V arrives. A <a href="/images/extensions/differential-signal-extender/datasheets/tps61322.pdf">TPS613222A</a> raises it back to a steady 5&nbsp;V for the <a href="/images/extensions/differential-signal-extender/datasheets/ucc27517.pdf">UCC27517</a> that drives S; an <a href="/images/extensions/differential-signal-extender/datasheets/ap2112.pdf">AP2112K</a> makes 3.3&nbsp;V for the Y OUT socket.

The last receiver ends the pair with 100&nbsp;&Omega; in series with 10&nbsp;nF. The capacitor stops a steady current from flowing through the termination when the signal stays at one level for a long time, so the transmitter does not heat up and the 5&nbsp;V budget is not spent on the termination. Receivers in the middle of the cable only listen: their termination link is cut.

{% include _includes/extender-board-comparison.html %}

## Several receivers on one cable {#several-receivers}

Each receiver has a CABLE IN and a CABLE OUT jack, joined contact for contact. Run the cable from the transmitter to IN of the first receiver, from its OUT to IN of the next, and so on. Cut JP5 on every receiver except the last one.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Several receivers">
  <svg viewBox="0 0 1200 395" role="img" aria-labelledby="xb-dse-multi"><title id="xb-dse-multi">Several receivers on one cable: the transmitter CABLE OUT jack goes to CABLE IN of receiver 1, its CABLE OUT to CABLE IN of receiver 2, and its CABLE OUT to CABLE IN of the last receiver. Link JP5 is cut on receivers 1 and 2 and left closed on the last one.</title><image href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-tx-diagram.png" x="20" y="90" width="119.7" height="119.7"/><image href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-rx-diagram.png" x="250" y="90" width="179.7" height="149.7"/><image href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-rx-diagram.png" x="560" y="90" width="179.7" height="149.7"/><image href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-rx-diagram.png" x="870" y="90" width="179.7" height="149.7"/><path d="M79.8 206.9 V290 H306.9 V236.9" fill="none" stroke="#0d0f12" stroke-width="13" stroke-linejoin="round"/><path d="M79.8 206.9 V290 H306.9 V236.9" fill="none" stroke="#5fb3ff" stroke-width="9" stroke-linejoin="round"/><path d="M372.9 236.9 V290 H616.9 V236.9" fill="none" stroke="#0d0f12" stroke-width="13" stroke-linejoin="round"/><path d="M372.9 236.9 V290 H616.9 V236.9" fill="none" stroke="#5fb3ff" stroke-width="9" stroke-linejoin="round"/><path d="M682.9 236.9 V290 H926.9 V236.9" fill="none" stroke="#0d0f12" stroke-width="13" stroke-linejoin="round"/><path d="M682.9 236.9 V290 H926.9 V236.9" fill="none" stroke="#5fb3ff" stroke-width="9" stroke-linejoin="round"/><path d="M57.6 102.5 V45" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M57.6 102.5 V45" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="57.6" cy="102.5" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="57.6" cy="45" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><text x="75" y="32" text-anchor="start" font-size="17" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Ribbon from socket G_F</text><text x="80" y="330" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Transmitter</text><text x="340" y="330" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Receiver 1: cut JP5</text><text x="650" y="330" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Receiver 2: cut JP5</text><text x="960" y="330" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Last receiver: JP5 closed</text><text x="600" y="372" text-anchor="middle" font-size="17" font-weight="700" fill="#a9b4c2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Each receiver drives its own board or terminal; all follow the same signal.</text></svg>
  </div>
  <figcaption>Daisy-chain the cable through the receivers: OUT of one to IN of the next. Only the last receiver keeps its termination link JP5.</figcaption>
</figure>
{:/nomarkdown}

All receivers share the 5&nbsp;V that the transmitter sends, which passes through its 0.5&nbsp;A fuse and drops along the cable. Count about 15&nbsp;mA for each receiver plus what each one powers. Three receivers on one cable have not been tested; the number that works depends on the cable length and the loads.

## Chaining {#chaining}

The transmitter uses only contact 3 of its socket. Its CHAIN socket passes the others on, each one contact lower, so the next board on the chain finds the controller&rsquo;s contact 4 on its own contact 3. This is how several single-signal boards share one controller socket.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chaining">
  <svg viewBox="0 0 1200 515" role="img" aria-labelledby="xb-dse-chain"><title id="xb-dse-chain">Chaining: socket G_F of the Prime to Y IN of transmitter 1, and its CHAIN socket to Y IN of transmitter 2. Each transmitter sends its own signal down its own Cat5e cable to its own receiver.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="10" y="10" width="440" height="440"/><image href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-tx-diagram.png" x="500" y="60" width="179.5" height="179.5"/><image href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-tx-diagram.png" x="820" y="60" width="179.5" height="179.5"/><path d="M220.2 250.2 H475 V30 H556.5 V78.7" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M220.2 250.2 H475 V30 H556.5 V78.7" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="220.2" cy="250.2" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="556.5" cy="78.7" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M623.1 78.7 V40 H876.5 V78.7" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round"/><path d="M623.1 78.7 V40 H876.5 V78.7" fill="none" stroke="#9aa4b2" stroke-width="12" stroke-linejoin="round"/><circle cx="623.1" cy="78.7" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><circle cx="876.5" cy="78.7" r="5" fill="#5fb3ff" stroke="#0d0f12" stroke-width="1.5"/><path d="M589.8 235.3 V420" fill="none" stroke="#0d0f12" stroke-width="13" stroke-linejoin="round"/><path d="M589.8 235.3 V420" fill="none" stroke="#5fb3ff" stroke-width="9" stroke-linejoin="round"/><path d="M909.8 235.3 V420" fill="none" stroke="#0d0f12" stroke-width="13" stroke-linejoin="round"/><path d="M909.8 235.3 V420" fill="none" stroke="#5fb3ff" stroke-width="9" stroke-linejoin="round"/><text x="589.8" y="448" text-anchor="middle" font-size="18" font-weight="700" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Cat5e to receiver A</text><text x="909.8" y="448" text-anchor="middle" font-size="18" font-weight="700" fill="#5fb3ff" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Cat5e to receiver B</text><text x="230" y="478" text-anchor="middle" font-size="20" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Smoothieboard V2 Prime, socket G_F</text><text x="589.8" y="490" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Transmitter 1: G_F pin 3, PB1</text><text x="909.8" y="490" text-anchor="middle" font-size="18" font-weight="700" fill="#e6ebf2" stroke="#0d0f12" stroke-width="4" paint-order="stroke">Transmitter 2: G_F pin 4, PJ4</text></svg>
  </div>
  <figcaption>Two signals from one controller socket: the second transmitter sees G_F pin 4 on its own pin 3, through the closed links JP4 to JP9 of the first.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Arrives on Y IN</th><th>Leaves on CHAIN</th><th>How</th></tr></thead>
  <tbody>
    <tr><td>Contacts 1, 2 and 10 (power and ground)</td><td>Contacts 1, 2 and 10</td><td>Direct</td></tr>
    <tr><td>Contact 3</td><td>—</td><td>Used by this transmitter</td></tr>
    <tr><td>Contacts 4 to 9</td><td>Contacts 3 to 8</td><td>Links JP4 to JP9, closed</td></tr>
    <tr><td>—</td><td>Contact 9</td><td>Not connected</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The receiver has no chain socket of its own: it is chained on the cable, as [several receivers](#several-receivers) shows.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>What you see</th><th>What it means</th><th>What to do</th></tr></thead>
  <tbody>
    <tr><td>No light on the receiver</td><td>No 5&nbsp;V in the cable: transmitter not powered, link JP1 CABLE 5V cut, crossover or broken cable</td><td>Check the transmitter&rsquo;s red 5V light, use a straight-through cable with all eight cores connected</td></tr>
    <tr><td>Red 5V light on the receiver, green 3V3 off</td><td>Link JP6 cut, or the 3.3&nbsp;V regulator is overloaded</td><td>Unplug the board on Y OUT and look again</td></tr>
    <tr><td>Transmitter blue SIG light follows the command, receiver blue OUT light stays off</td><td>The pair is open or swapped, or the cable is not straight-through</td><td>Test contacts 1 and 2 end to end. A swapped pair inverts the signal</td></tr>
    <tr><td>Receiver output always high, transmitter light off</td><td>Contacts 1 and 2 swapped somewhere in the cable</td><td>Use a factory-made straight-through cable</td></tr>
    <tr><td>Output does not follow the command at all</td><td>Pin not configured, or configured on the wrong pin</td><td>Type <code>switch</code> in the console: the entry must show its pin. On G_F the transmitter uses PB1</td></tr>
    <tr><td>Middle receiver works, the last one does not, or errors on a long run</td><td>JP5 is closed on more than one receiver, or cut on the last one</td><td>Only the last receiver on the cable keeps JP5 closed</td></tr>
    <tr><td>The board on Y OUT resets or the 5V light dims</td><td>Too much current from the cable rail</td><td>Keep the receiver&rsquo;s 5V, contact 2 and 3.3&nbsp;V together below 100&nbsp;mA. Power heavy loads separately</td></tr>
    <tr><td>Lights on the transmitter flicker when the far end is plugged in</td><td>A short or a large capacitor at the far end trips the 0.5&nbsp;A fuse</td><td>Unplug the far end, wait for the fuse to cool, find the short</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting).

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>Board</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-tx-schematic.pdf">Transmitter schematic (PDF)</a></td><td>Transmitter</td></tr>
    <tr><td><a href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-tx-bom.csv">Transmitter parts list (CSV)</a></td><td>Transmitter</td></tr>
    <tr><td><a href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-tx-gerbers.zip">Transmitter manufacturing files (Gerber and drill, ZIP)</a></td><td>Transmitter</td></tr>
    <tr><td><a href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-tx-diagram.png">Transmitter board drawing (PNG)</a></td><td>Transmitter</td></tr>
    <tr><td><a href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-rx-schematic.pdf">Receiver schematic (PDF)</a></td><td>Receiver</td></tr>
    <tr><td><a href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-rx-bom.csv">Receiver parts list (CSV)</a></td><td>Receiver</td></tr>
    <tr><td><a href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-rx-gerbers.zip">Receiver manufacturing files (Gerber and drill, ZIP)</a></td><td>Receiver</td></tr>
    <tr><td><a href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-rx-diagram.png">Receiver board drawing (PNG)</a></td><td>Receiver</td></tr>
    <tr><td><a href="/images/extensions/differential-signal-extender/v16/differential-signal-extender-rx-bom-header-2.54mm.csv">Receiver parts list with the 2.54&nbsp;mm row instead of the terminal (CSV)</a></td><td>Receiver</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

These are the v16 design files. The boards have not been built yet: check the files before ordering.

## Appendix: mounting dimensions {#mounting}

For drilling a mounting plate or designing an enclosure. Positions are hole centres, in millimetres, measured from the top-left corner with the board seen from the component side. Leave room for the ribbon plugs at the top edge, the cable plugs at the bottom edge and the wires at the receiver terminal.

### Transmitter

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-dse-tx-mount-t">
  <title id="xb-dse-tx-mount-t">Mounting drawing of the transmitter, component side: outline 38 by 38 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="310.0" y="78.0" width="340.0" height="340.0" rx="8.9" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M310.0 56H650.0"/><path d="M310.0 50V62"/><path d="M650.0 50V62"/><path d="M676.0 78.0V418.0"/><path d="M670.0 78.0h12"/><path d="M670.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">38</text>
  <text x="688.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">38</text>
  <circle cx="310.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="298.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M252.0 104.0h30" fill="none"/><path d="M286.0 104.0l-8 -4v8z"/><path d="M252.0 104.0v30" fill="none"/><path d="M252.0 138.0l-4 -8h8z"/></g>
  <text x="290.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="248.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="345.8" cy="167.5" r="14.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M327.5 167.5h36.6M345.8 149.2v36.6" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="331.5" y="201.8" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  4.00, 10.00</text>
  <circle cx="614.2" cy="167.5" r="14.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M595.9 167.5h36.6M614.2 149.2v36.6" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="628.5" y="201.8" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  34.00, 10.00</text>
  <circle cx="345.8" cy="346.4" r="14.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M327.5 346.4h36.6M345.8 328.1v36.6" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="331.5" y="322.1" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  4.00, 30.00</text>
  <circle cx="614.2" cy="346.4" r="14.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M595.9 346.4h36.6M614.2 328.1v36.6" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="628.5" y="322.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  34.00, 30.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 38 × 38&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>4.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>34.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>4.00</td><td>30.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>34.00</td><td>30.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Receiver

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-dse-rx-mount-t">
  <title id="xb-dse-rx-mount-t">Mounting drawing of the receiver, component side: outline 58 by 48 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="274.6" y="78.0" width="410.8" height="340.0" rx="7.1" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M274.6 56H685.4"/><path d="M274.6 50V62"/><path d="M685.4 50V62"/><path d="M711.4 78.0V418.0"/><path d="M705.4 78.0h12"/><path d="M705.4 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">58</text>
  <text x="723.4" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">48</text>
  <circle cx="274.6" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="262.6" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M216.6 104.0h30" fill="none"/><path d="M250.6 104.0l-8 -4v8z"/><path d="M216.6 104.0v30" fill="none"/><path d="M216.6 138.0l-4 -8h8z"/></g>
  <text x="254.6" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="212.6" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="302.9" cy="106.3" r="11.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M287.6 106.3h30.7M302.9 91.0v30.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="291.6" y="137.7" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  4.00, 4.00</text>
  <circle cx="657.1" cy="106.3" r="11.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M641.8 106.3h30.7M657.1 91.0v30.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="668.4" y="137.7" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  54.00, 4.00</text>
  <circle cx="302.9" cy="389.7" r="11.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M287.6 389.7h30.7M302.9 374.3v30.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="291.6" y="368.3" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  4.00, 44.00</text>
  <circle cx="657.1" cy="389.7" r="11.3" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M641.8 389.7h30.7M657.1 374.3v30.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="668.4" y="368.3" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  54.00, 44.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 58 × 48&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>4.00</td><td>4.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>54.00</td><td>4.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>4.00</td><td>44.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>54.00</td><td>44.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

Each figure is a design, calculated, simulated or manufacturer&rsquo;s datasheet value, as the last column says. A dash means no figure is given.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>5&nbsp;V input fuse hold current</td><td>Transmitter, Y IN contact 2</td><td>—</td><td>0.5&nbsp;A</td><td>—</td><td>Datasheet, <a href="/images/extensions/differential-signal-extender/datasheets/mf-msmf.pdf">MF-MSMF050</a>; covers the transmitter and every receiver</td></tr>
    <tr><td>Transmitter own current</td><td>Transmitter</td><td>—</td><td>about 10&nbsp;mA</td><td>—</td><td>Calculated: driver supply and lights</td></tr>
    <tr><td>Signal input high level</td><td>Transmitter, Y IN contact 3</td><td>2&nbsp;V</td><td>3.3&nbsp;V</td><td>Driver supply, about 4.7&nbsp;V</td><td>Datasheet, driver input high level from 2&nbsp;V to its supply; 10&nbsp;k&Omega; pull-down to ground</td></tr>
    <tr><td>Cable 5&nbsp;V at the receiver</td><td>Receiver 5V, Y OUT contact 2</td><td>—</td><td>about 4.4&nbsp;V</td><td>—</td><td>Calculated: 4.75&nbsp;V host, fuse, diode, 25&nbsp;m of cable and the reverse-polarity switch</td></tr>
    <tr><td>Receiver own current, output idle</td><td>Each receiver</td><td>—</td><td>about 15&nbsp;mA</td><td>—</td><td>Calculated: receiver, regulators, inverter and lights</td></tr>
    <tr><td>5V terminal, Y OUT contact 2 and 3.3&nbsp;V together</td><td>Each receiver</td><td>—</td><td>—</td><td>100&nbsp;mA</td><td>Design target</td></tr>
    <tr><td>S output current, continuous</td><td>Receiver terminal S</td><td>—</td><td>—</td><td>50&nbsp;mA</td><td>Design target; the <a href="/images/extensions/differential-signal-extender/datasheets/ucc27517.pdf">UCC27517</a> is rated 0.3&nbsp;A continuous</td></tr>
    <tr><td>S output high level</td><td>Receiver terminal S</td><td>—</td><td>5&nbsp;V</td><td>—</td><td>Boost output, design</td></tr>
    <tr><td>Y OUT contact 3 high level</td><td>Receiver</td><td>3.0&nbsp;V</td><td>3.29&nbsp;V</td><td>3.3&nbsp;V</td><td>Simulated into a 47&nbsp;k&Omega; load, 100&nbsp;&Omega; series resistor</td></tr>
    <tr><td>Signalling rate</td><td>Link</td><td>—</td><td>—</td><td>50&nbsp;Mbit/s</td><td>Datasheet, <a href="/images/extensions/differential-signal-extender/datasheets/thvd1451.pdf">THVD1451</a>; far above any switch use. Not measured on a cable</td></tr>
    <tr><td>Driver differential output</td><td>Transmitter</td><td>2.1&nbsp;V</td><td>—</td><td>—</td><td>Datasheet, into 60&nbsp;&Omega;</td></tr>
    <tr><td>Receiver thresholds</td><td>Receiver</td><td>−200&nbsp;mV</td><td>−130 and −100&nbsp;mV</td><td>−20&nbsp;mV</td><td>Datasheet, falling and rising; 30&nbsp;mV hysteresis</td></tr>
    <tr><td>Termination</td><td>Last receiver</td><td>—</td><td>100&nbsp;&Omega; + 10&nbsp;nF</td><td>—</td><td>Design; JP1 removes the capacitor</td></tr>
    <tr><td>Cable length</td><td>Link</td><td>—</td><td>25&nbsp;m</td><td>—</td><td>Design target, not measured</td></tr>
    <tr><td>Board size</td><td>Transmitter</td><td>—</td><td>38 &times; 38&nbsp;mm</td><td>—</td><td>Design</td></tr>
    <tr><td>Board size</td><td>Receiver</td><td>—</td><td>58 &times; 48&nbsp;mm</td><td>—</td><td>Design</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These are limits of single parts, not operating conditions of the boards.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>Transceiver, <a href="/images/extensions/differential-signal-extender/datasheets/thvd1451.pdf">THVD1451</a></td><td>Supply</td><td>−0.5 to 7&nbsp;V</td></tr>
    <tr><td>Transceiver, <a href="/images/extensions/differential-signal-extender/datasheets/thvd1451.pdf">THVD1451</a></td><td>Bus pins, to ground or between them</td><td>−18 to 18&nbsp;V</td></tr>
    <tr><td>Transceiver, <a href="/images/extensions/differential-signal-extender/datasheets/thvd1451.pdf">THVD1451</a></td><td>Logic input (the signal on Y IN contact 3)</td><td>−0.3 to 5.7&nbsp;V</td></tr>
    <tr><td>Output driver, <a href="/images/extensions/differential-signal-extender/datasheets/ucc27517.pdf">UCC27517</a></td><td>Supply</td><td>−0.3 to 20&nbsp;V</td></tr>
    <tr><td>Output driver, <a href="/images/extensions/differential-signal-extender/datasheets/ucc27517.pdf">UCC27517</a></td><td>Output current, continuous</td><td>0.3&nbsp;A</td></tr>
    <tr><td>Boost, <a href="/images/extensions/differential-signal-extender/datasheets/tps61322.pdf">TPS613222A</a></td><td>Switch and output pins</td><td>−0.3 to 6&nbsp;V</td></tr>
    <tr><td>3.3&nbsp;V regulator, <a href="/images/extensions/differential-signal-extender/datasheets/ap2112.pdf">AP2112K</a></td><td>Input</td><td>6.5&nbsp;V</td></tr>
    <tr><td>Inverter, <a href="/images/extensions/differential-signal-extender/datasheets/sn74lvc1g04.pdf">SN74LVC1G04</a></td><td>Supply and input</td><td>−0.5 to 6.5&nbsp;V</td></tr>
    <tr><td>Reverse-polarity switch, <a href="/images/extensions/differential-signal-extender/datasheets/ao3401a.pdf">AO3401A</a></td><td>Drain to source</td><td>−30&nbsp;V</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

A circuit simulation of the transmitter input, the termination and the light and output resistor networks. It does not model the chips&rsquo; switching, the cable, several receivers, noise or electrostatic discharge, and it is not a measurement of a board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Board</th><th>Quantity</th><th>Simulated</th><th>Limit</th><th>Verdict</th></tr></thead>
  <tbody>
    <tr><td>Transmitter</td><td>Driver input with the host pin high (3.3 V)</td><td>3.27&nbsp;V</td><td>2 to 3.3&nbsp;V</td><td>Within</td></tr>
    <tr><td>Transmitter</td><td>Driver input with the host pin low</td><td>-0.000614&nbsp;V</td><td>at most 0.8&nbsp;V</td><td>Within</td></tr>
    <tr><td>Transmitter</td><td>Driver input 10-90 % rise</td><td>8.1e-09&nbsp;s</td><td>at most 1e-07&nbsp;s</td><td>Within</td></tr>
    <tr><td>Transmitter</td><td>Red 5V light current at a 4.4 V rail</td><td>1.22&nbsp;mA</td><td>0.4 to 2.5&nbsp;mA</td><td>Within</td></tr>
    <tr><td>Transmitter</td><td>Blue SIG light current at a 4.4 V rail</td><td>0.752&nbsp;mA</td><td>0.2 to 2.5&nbsp;mA</td><td>Within</td></tr>
    <tr><td>Receiver</td><td>Differential voltage at the receiver after 1 us high (AC termination)</td><td>2.08&nbsp;V</td><td>0.2 to 2.2&nbsp;V</td><td>Within</td></tr>
    <tr><td>Receiver</td><td>Peak differential voltage at the receiver</td><td>2.08&nbsp;V</td><td>0.2 to 2.2&nbsp;V</td><td>Within</td></tr>
    <tr><td>Receiver</td><td>Red 5V light current at a 4.4 V cable rail</td><td>1.22&nbsp;mA</td><td>0.4 to 2.5&nbsp;mA</td><td>Within</td></tr>
    <tr><td>Receiver</td><td>Green 3V3 light current</td><td>1.25&nbsp;mA</td><td>0.2 to 2.5&nbsp;mA</td><td>Within</td></tr>
    <tr><td>Receiver</td><td>Blue OUT light current at a 5 V output</td><td>0.686&nbsp;mA</td><td>0.4 to 2.5&nbsp;mA</td><td>Within</td></tr>
    <tr><td>Receiver</td><td>3.3 V copy high level into a 47k load</td><td>3.29&nbsp;V</td><td>3 to 3.3&nbsp;V</td><td>Within</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: datasheets {#datasheets}

The first page of each chip datasheet that sets these boards&rsquo; limits, with the full file one click away.

{::nomarkdown}
<figure>
  <a href="/images/extensions/differential-signal-extender/datasheets/thvd1451.pdf"><img src="/images/extensions/differential-signal-extender/datasheets/thvd1451-page1.png" alt="First page of the datasheet: THVD14x0 and THVD14x1 RS-485 transceivers with ±18 V bus protection" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/differential-signal-extender/datasheets/thvd1451.pdf">THVD14x0 and THVD14x1 RS-485 transceivers with ±18 V bus protection</a> — Texas Instruments, 54 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="/images/extensions/differential-signal-extender/datasheets/ucc27517.pdf"><img src="/images/extensions/differential-signal-extender/datasheets/ucc27517-page1.png" alt="First page of the datasheet: UCC27516 and UCC27517 single-channel low-side gate drivers" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/differential-signal-extender/datasheets/ucc27517.pdf">UCC27516 and UCC27517 single-channel low-side gate drivers</a> — Texas Instruments, 37 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="/images/extensions/differential-signal-extender/datasheets/tps61322.pdf"><img src="/images/extensions/differential-signal-extender/datasheets/tps61322-page1.png" alt="First page of the datasheet: TPS61322 boost converter in SOT-23" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/differential-signal-extender/datasheets/tps61322.pdf">TPS61322 boost converter in SOT-23</a> — Texas Instruments, 37 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="/images/extensions/differential-signal-extender/datasheets/ap2112.pdf"><img src="/images/extensions/differential-signal-extender/datasheets/ap2112-page1.png" alt="First page of the datasheet: AP2112 600 mA CMOS LDO regulator" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/differential-signal-extender/datasheets/ap2112.pdf">AP2112 600 mA CMOS LDO regulator</a> — Diodes Incorporated, 18 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="/images/extensions/differential-signal-extender/datasheets/sn74lvc1g04.pdf"><img src="/images/extensions/differential-signal-extender/datasheets/sn74lvc1g04-page1.png" alt="First page of the datasheet: SN74LVC1G04 single inverter gate" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/differential-signal-extender/datasheets/sn74lvc1g04.pdf">SN74LVC1G04 single inverter gate</a> — Texas Instruments, 47 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="/images/extensions/differential-signal-extender/datasheets/ao3401a.pdf"><img src="/images/extensions/differential-signal-extender/datasheets/ao3401a-page1.png" alt="First page of the datasheet: AO3401A 30 V P-channel MOSFET" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/differential-signal-extender/datasheets/ao3401a.pdf">AO3401A 30 V P-channel MOSFET</a> — Alpha and Omega Semiconductor, 5 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="/images/extensions/differential-signal-extender/datasheets/bss138bk.pdf"><img src="/images/extensions/differential-signal-extender/datasheets/bss138bk-page1.png" alt="First page of the datasheet: BSS138BK 60 V N-channel MOSFET" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/differential-signal-extender/datasheets/bss138bk.pdf">BSS138BK 60 V N-channel MOSFET</a> — Nexperia, 16 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="/images/extensions/differential-signal-extender/datasheets/pesd5v0s1ba.pdf"><img src="/images/extensions/differential-signal-extender/datasheets/pesd5v0s1ba-page1.png" alt="First page of the datasheet: PESD5V0S1BA bidirectional ESD protection diode" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/differential-signal-extender/datasheets/pesd5v0s1ba.pdf">PESD5V0S1BA bidirectional ESD protection diode</a> — Nexperia, 11 pages.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure>
  <a href="/images/extensions/differential-signal-extender/datasheets/mf-msmf.pdf"><img src="/images/extensions/differential-signal-extender/datasheets/mf-msmf-page1.png" alt="First page of the datasheet: MF-MSMF series resettable fuses" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/differential-signal-extender/datasheets/mf-msmf.pdf">MF-MSMF series resettable fuses</a> — Bourns, 16 pages.</figcaption>
</figure>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
