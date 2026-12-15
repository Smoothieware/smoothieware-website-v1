---
layout: default
title: "Servo control"
description: "A TMC4671 servo-control interface board with encoder and Hall inputs and a 20-contact power-stage header: pinout, links and limits."
permalink: /extensions/servo-control
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Motors</p>
    <span id="servo-control"></span>
    <p class="xb-lead">A controller board for a brushless servo axis. A Trinamic TMC4671 performs the servo control from step, direction and enable signals plus SPI, reads an encoder and Hall sensors, and talks to a separately specified power stage through a 20-contact header. It carries no motor current itself and is not a hobby-servo pulse distributor.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="{{ '/images/extensions/servo-control/v27/servo-control-diagram.png' | relative_url }}" alt="Top view of the servo control board: two ten-contact sockets along the top edge, the TMC4671 chip at the centre, a twenty-contact power-stage header along the bottom and an eight-pin encoder header at the right.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>TMC4671</b><span>field-oriented servo controller</span></div>
  <div class="xb-stat"><b>20 contacts</b><span>power-stage header, signals only</span></div>
  <div class="xb-stat"><b>Encoder + Hall</b><span>5&nbsp;V single-ended inputs</span></div>
  <div class="xb-stat"><b>3 protected rails</b><span>encoder, stage 5&nbsp;V, stage 3.3&nbsp;V</span></div>
  <div class="xb-stat"><b>3 lights</b><span>red, one per protected rail</span></div>
  <div class="xb-stat"><b>56 × 50</b><span>millimetres, four M3 holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  The 20-contact header J3 is a logic and analogue interface, not a motor-phase connector: never connect a motor or a DC bus to it. An unlit fault light is not permission to energize the motor stage.
</sl-alert>

<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  The design files of this revision (v27) are marked &ldquo;NOT FOR FABRICATION&rdquo;. This page explains the design; it is not an invitation to build the board.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Closed-loop control of a brushless motor through a separate power stage, with encoder and Hall feedback</td></tr>
    <tr><td>Controller</td><td>Trinamic TMC4671-LA (U1) with a 25&nbsp;MHz oscillator (Y1)</td></tr>
    <tr><td>Host interface</td><td>J1, a ten-contact Gadgeteer socket: step, direction, enable and SPI; J2 is a chain socket that continues them</td></tr>
    <tr><td>Power-stage interface</td><td>J3, a 2 &times; 10 2.54&nbsp;mm header: six PWM outputs, brake, enable, two current-sense pairs, a bus-voltage feedback input and protected 3.3&nbsp;V and 5&nbsp;V outputs</td></tr>
    <tr><td>Feedback</td><td>J4, an eight-pin header: encoder A, B and index and Hall U, V and W at 5&nbsp;V, with 4.7&nbsp;k&Omega; pull-ups, 1&nbsp;k&Omega; series paths and clamp arrays</td></tr>
    <tr><td>Protected rails</td><td>Three TPS259631 stages, each followed by an LM66100 output stage: encoder 5&nbsp;V, stage 5&nbsp;V and stage 3.3&nbsp;V. They are labelled 350&nbsp;mA and 200&nbsp;mA.</td></tr>
    <tr><td>Debug</td><td>J5, a six-pin header with UART, a status node and reset</td></tr>
    <tr><td>Lights</td><td>Three red lights, one for each protected rail</td></tr>
    <tr><td>Size</td><td>56 &times; 50&nbsp;mm with four 3.2&nbsp;mm holes on a 40&nbsp;mm square</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> for the host signals; Smoothieware cannot set the motor controller up</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side. The mounting holes, most small parts and the underside parts are not marked.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="{{ '/images/extensions/servo-control/v27/servo-control-diagram.png' | relative_url }}" alt="Top view of the servo control board with twelve numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:29%;top:8%" aria-label="1: host socket">1<span class="xb-pop"><b>Host socket (J1)</b> — a ten-contact socket (Gadgeteer S): host 3.3&nbsp;V and 5&nbsp;V, step, direction, enable, four SPI lines and ground. <i>See the pinout.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:60.7%;top:8%" aria-label="2: chain socket">2<span class="xb-pop"><b>Chain socket (J2)</b> — a second ten-contact socket that continues the host signals to a following board. Contacts 1, 2 and 10 are shared directly; the others depend on links JP3 to JP9.</span></a>
      <a class="xb-mk" href="#tour-3" style="left:44.7%;top:77%" aria-label="3: power stage header">3<span class="xb-pop"><b>Power stage header (J3)</b> — a 2 &times; 10 header for the external power stage: six PWM outputs, brake and enable, current and bus-voltage feedback, and protected 3.3&nbsp;V and 5&nbsp;V outputs. It is not a motor connector.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-4" style="left:89%;top:44%" aria-label="4: encoder and Hall header">4<span class="xb-pop"><b>Encoder and Hall header (J4)</b> — an eight-pin 2.54&nbsp;mm header: encoder 5&nbsp;V, ground, encoder A, B and index, and Hall U, V and W.</span></a>
      <a class="xb-mk xb-pl" href="#tour-5" style="left:6%;top:50%" aria-label="5: debug header">5<span class="xb-pop"><b>Debug header (J5)</b> — a six-pin 2.54&nbsp;mm header: ground, 3.3&nbsp;V, UART receive and transmit, a status node and reset. It is not a USB or RS-232 connector.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:45%;top:44%" aria-label="6: motion controller">6<span class="xb-pop"><b>Motion controller (U1)</b> — a Trinamic TMC4671 that performs the servo control. It needs motor, current-loop and encoder setup before step and direction mean anything.</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:65.5%;top:19.5%" aria-label="7: oscillator">7<span class="xb-pop"><b>Oscillator (Y1)</b> — the 25&nbsp;MHz 3.3&nbsp;V clock of the controller.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:50%;top:28%" aria-label="8: chain links">8<span class="xb-pop"><b>Chain links (JP3 to JP9)</b> — solder links for the chain signals: JP3 to JP6 are open (step, direction, enable and chip select not continued), JP7 to JP9 are bridged (the SPI data and clock continue).</span></a>
      <a class="xb-mk xb-pr" href="#tour-9" style="left:79.5%;top:50%" aria-label="9: encoder ESD arrays">9<span class="xb-pop"><b>Encoder protection arrays (U2, U3)</b> — TPD4E1U06 arrays that clamp the encoder A, B and index lines and the Hall lines.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:30%;top:60%" aria-label="10: current clamps">10<span class="xb-pop"><b>Clamp diodes (D9 to D11 and others)</b> — BAV99 diodes that clamp the analogue feedback inputs.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-11" style="left:87%;top:5%" aria-label="11: encoder fault light">11<span class="xb-pop"><b>Encoder supply fault light (D983)</b> — a red light for the protected encoder 5&nbsp;V branch. Its link JP981 can be cut to disable it.</span></a>
      <a class="xb-mk" href="#tour-12" style="left:24%;top:95%" aria-label="12: stage fault lights">12<span class="xb-pop"><b>Power-stage fault lights (D1083, D1183)</b> — red lights for the protected 5&nbsp;V and 3.3&nbsp;V outputs to the power stage (labelled PS5 FAULT and PS3 FAULT). Links JP1081 and JP1181 can be cut to disable them.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Host socket (J1)</b> — a ten-contact socket (Gadgeteer S): host 3.3&nbsp;V and 5&nbsp;V, step, direction, enable, four SPI lines and ground. <i>See the pinout.</i></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket (J2)</b> — a second ten-contact socket that continues the host signals to a following board. Contacts 1, 2 and 10 are shared directly; the others depend on links JP3 to JP9.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Power stage header (J3)</b> — a 2 &times; 10 header for the external power stage: six PWM outputs, brake and enable, current and bus-voltage feedback, and protected 3.3&nbsp;V and 5&nbsp;V outputs. It is not a motor connector.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Encoder and Hall header (J4)</b> — an eight-pin 2.54&nbsp;mm header: encoder 5&nbsp;V, ground, encoder A, B and index, and Hall U, V and W.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Debug header (J5)</b> — a six-pin 2.54&nbsp;mm header: ground, 3.3&nbsp;V, UART receive and transmit, a status node and reset. It is not a USB or RS-232 connector.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Motion controller (U1)</b> — a Trinamic TMC4671 that performs the servo control. It needs motor, current-loop and encoder setup before step and direction mean anything.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Oscillator (Y1)</b> — the 25&nbsp;MHz 3.3&nbsp;V clock of the controller.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Chain links (JP3 to JP9)</b> — solder links for the chain signals: JP3 to JP6 are open (step, direction, enable and chip select not continued), JP7 to JP9 are bridged (the SPI data and clock continue).</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Encoder protection arrays (U2, U3)</b> — TPD4E1U06 arrays that clamp the encoder A, B and index lines and the Hall lines.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Clamp diodes (D9 to D11 and others)</b> — BAV99 diodes that clamp the analogue feedback inputs.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Encoder supply fault light (D983)</b> — a red light for the protected encoder 5&nbsp;V branch. Its link JP981 can be cut to disable it.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Power-stage fault lights (D1083, D1183)</b> — red lights for the protected 5&nbsp;V and 3.3&nbsp;V outputs to the power stage (labelled PS5 FAULT and PS3 FAULT). Links JP1081 and JP1181 can be cut to disable them.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### J1 (host) and J2 (chain): ten-contact sockets

Contact 1 is at the left of the socket, marked by a dot; the odd contacts are in the lower row. J2 has the same contact order; the table gives the J1 roles. Plug J1 into Prime header G_E (J36), contact for contact, with a ten-way Gadgeteer ribbon. Use G_E and not G_A: G_A has its MOSI and MISO contacts in the opposite order, so the SPI data lines would cross.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>J1 signal</th><th>Prime G_E pin</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>3.3 V</td><td>Host 3.3&nbsp;V in; shared with J2</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>5 V</td><td>Host 5&nbsp;V in; shared with J2</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">STEP</span></td><td>PE8</td><td>10&nbsp;k&Omega; pull-down</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">DIR</span></td><td>PJ7</td><td>10&nbsp;k&Omega; pull-down</td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">ENABLE</span></td><td>PJ8</td><td>10&nbsp;k&Omega; pull-down; high enables the TMC4671 control and PWM</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">CS</span></td><td>PD15</td><td>SPI chip select, 10&nbsp;k&Omega; pull-up</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">MOSI</span></td><td>PB5 (SPI1 MOSI)</td><td>SPI data to the controller</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">MISO</span></td><td>PA6 (SPI1 MISO)</td><td>SPI data from the controller</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">SCK</span></td><td>PA5 (SPI1 SCK)</td><td>SPI clock</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>GND</td><td>Shared with J2</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### J3: power-stage header (2 × 10)

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Signal</th><th>Contact</th><th>Signal</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>PWM_UH</td><td>2</td><td>PWM_UL</td></tr>
    <tr><td>3</td><td>PWM_VH</td><td>4</td><td>PWM_VL</td></tr>
    <tr><td>5</td><td>PWM_WH</td><td>6</td><td>PWM_WL</td></tr>
    <tr><td>7</td><td>Brake</td><td>8</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>9</td><td>Stage enable</td><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>11</td><td>Current 0 positive</td><td>12</td><td>Current 0 negative</td></tr>
    <tr><td>13</td><td>Current 1 positive</td><td>14</td><td>Current 1 negative</td></tr>
    <tr><td>15</td><td>Bus voltage feedback</td><td>16</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>17</td><td><span class="xb-pill xb-p-3v3">3.3 V</span> protected output</td><td>18</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>19</td><td><span class="xb-pill xb-p-5v">5 V</span> protected output</td><td>20</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The bus-voltage contact (15) is a feedback input with clamp circuitry, not a DC-bus power input; the external stage must scale its bus voltage. No motor-current return capability is established for the ground contacts. Check the cable&rsquo;s pin-one orientation with the power removed.

### J4 encoder and Hall, J5 debug

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Connector</th><th>Contacts</th></tr></thead>
  <tbody>
    <tr><td>J4 encoder and Hall</td><td>1 encoder 5&nbsp;V (protected output), 2 ground, 3 encoder A, 4 encoder B, 5 encoder index N, 6 Hall U, 7 Hall V, 8 Hall W</td></tr>
    <tr><td>J5 debug</td><td>1 ground, 2 3.3&nbsp;V, 3 UART receive (input), 4 UART transmit (output), 5 status, 6 reset</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

A 5&nbsp;V supply does not suit every encoder output type; verify the encoder&rsquo;s levels and current before connecting it.

### Solder links

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Effect</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>JP3 to JP6</td><td>Continue the chain step, direction, enable and chip select from J1 to J2</td><td>Open</td></tr>
    <tr><td>JP7 to JP9</td><td>Continue MOSI, MISO and the clock</td><td>Bridged</td></tr>
    <tr><td>JP981, JP1081, JP1181</td><td>Cut to disable the encoder, stage 5&nbsp;V and stage 3.3&nbsp;V fault lights</td><td>Bridged</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Closing a chain link joins the host and chain signals; it does not create a separately addressable axis. Leave the chain unused until the downstream board, the selection scheme and the shared supply budget are defined.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>This board</b><span>The servo control board.</span></div>
  <div class="xb-card"><b>A power stage</b><span>An external stage with a compatible 20-contact interface, a motor supply and its own protection.</span></div>
  <div class="xb-card"><b>A brushless motor</b><span>With an encoder, Hall sensors or both.</span></div>
  <div class="xb-card"><b>Cables</b><span>A ten-way Gadgeteer ribbon to the Prime, and a 2 &times; 10 ribbon to the power stage, checked for pin one.</span></div>
  <div class="xb-card"><b>A 3.3&nbsp;V USB-serial cable</b><span>To set the TMC4671 up through J5; Smoothieware does not set this chip up. See Configuration.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Wiring">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1420 1250" role="img" aria-labelledby="xb-sc-wire-t" style="min-width:56rem;max-height:none"><title id="xb-sc-wire-t">Wiring the servo control board. A ten-way Gadgeteer ribbon joins Smoothieboard V2 Prime header G_E (J36) to the board input socket S IN (J1) contact for contact: 1 3.3 V, 2 5 V, 3 PE8 step, 4 PJ7 direction, 5 PJ8 enable, 6 PD15 chip select, 7 PB5 MOSI, 8 PA6 MISO, 9 PA5 clock, 10 ground. The chain socket S CHAIN (J2) stays empty. A 20-way ribbon joins J3 to the control header of a typical three-phase power stage, pin 1 to pin 1. The stage terminals U, V and W go to the motor phases, and V+ and GND to the stage&#8217;s own motor supply. The motor encoder and Hall lead goes to J4: 1 encoder 5 V, 2 ground, 3 A, 4 B, 5 index N, 6 Hall U, 7 Hall V, 8 Hall W. A 3.3 V USB-serial cable joins J5 to a computer for setting up the TMC4671: its ground to contact 1, its TXD to contact 3 RX and its RXD to contact 4 TX.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20.0" y="170.0" width="440.0" height="440.0"/><image href="{{ '/images/extensions/servo-control/v27/servo-control-diagram.png' | relative_url }}" x="620.0" y="150.0" width="435.0" height="390.0"/><g transform="translate(627.1 640.0) scale(7.5)"><rect x=".3" y=".3" width="49.4" height="39.4" rx="1.2" fill="#1e2a24" stroke="#3b4a42" stroke-width=".6"/><circle cx="3" cy="3" r="1.6" fill="#0d0f12" stroke="#6b7480" stroke-width=".4"/><circle cx="3" cy="37" r="1.6" fill="#0d0f12" stroke="#6b7480" stroke-width=".4"/><circle cx="46.6" cy="3.6" r="1.6" fill="#0d0f12" stroke="#6b7480" stroke-width=".4"/><rect x="8.47" y="2.4" width="33.06" height="9.75" rx=".4" fill="#34393f" stroke="#15171a" stroke-width=".3"/><rect x="9.67" y="3.5" width="30.66" height="7.55" fill="#1d2024"/><rect x="22.3" y="2.4" width="5.4" height="1.2" fill="#1d2024"/><rect x="36.11" y="5.68" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC1" data-x="36.43" data-y="6.00"/><rect x="36.11" y="8.22" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC2" data-x="36.43" data-y="8.54"/><rect x="33.57" y="5.68" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC3" data-x="33.89" data-y="6.00"/><rect x="33.57" y="8.22" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC4" data-x="33.89" data-y="8.54"/><rect x="31.03" y="5.68" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC5" data-x="31.35" data-y="6.00"/><rect x="31.03" y="8.22" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC6" data-x="31.35" data-y="8.54"/><rect x="28.49" y="5.68" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC7" data-x="28.81" data-y="6.00"/><rect x="28.49" y="8.22" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC8" data-x="28.81" data-y="8.54"/><rect x="25.95" y="5.68" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC9" data-x="26.27" data-y="6.00"/><rect x="25.95" y="8.22" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC10" data-x="26.27" data-y="8.54"/><rect x="23.41" y="5.68" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC11" data-x="23.73" data-y="6.00"/><rect x="23.41" y="8.22" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC12" data-x="23.73" data-y="8.54"/><rect x="20.87" y="5.68" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC13" data-x="21.19" data-y="6.00"/><rect x="20.87" y="8.22" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC14" data-x="21.19" data-y="8.54"/><rect x="18.33" y="5.68" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC15" data-x="18.65" data-y="6.00"/><rect x="18.33" y="8.22" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC16" data-x="18.65" data-y="8.54"/><rect x="15.79" y="5.68" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC17" data-x="16.11" data-y="6.00"/><rect x="15.79" y="8.22" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC18" data-x="16.11" data-y="8.54"/><rect x="13.25" y="5.68" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC19" data-x="13.57" data-y="6.00"/><rect x="13.25" y="8.22" width=".64" height=".64" fill="#c9a14a" data-terminal="IDC20" data-x="13.57" data-y="8.54"/><path d="M39.63 3.9l1.2 1.1h-2.4z" fill="#d9dde2"/><text x="38.63 " y="14.2" font-size="1.6" font-family="Montserrat, Arial, sans-serif" fill="#d9dde2" text-anchor="middle">1</text><text x="25.00" y="14.2" font-size="1.7" font-family="Montserrat, Arial, sans-serif" font-weight="700" fill="#d9dde2" text-anchor="middle">CONTROL</text><rect x="6" y="17" width="9" height="5" rx=".3" fill="#34393f" stroke="#15171a" stroke-width=".25"/><rect x="6.60" y="16.2" width=".45" height=".8" fill="#b9c0c9"/><rect x="6.60" y="22" width=".45" height=".8" fill="#b9c0c9"/><rect x="7.72" y="16.2" width=".45" height=".8" fill="#b9c0c9"/><rect x="7.72" y="22" width=".45" height=".8" fill="#b9c0c9"/><rect x="8.84" y="16.2" width=".45" height=".8" fill="#b9c0c9"/><rect x="8.84" y="22" width=".45" height=".8" fill="#b9c0c9"/><rect x="9.96" y="16.2" width=".45" height=".8" fill="#b9c0c9"/><rect x="9.96" y="22" width=".45" height=".8" fill="#b9c0c9"/><rect x="11.08" y="16.2" width=".45" height=".8" fill="#b9c0c9"/><rect x="11.08" y="22" width=".45" height=".8" fill="#b9c0c9"/><rect x="12.20" y="16.2" width=".45" height=".8" fill="#b9c0c9"/><rect x="12.20" y="22" width=".45" height=".8" fill="#b9c0c9"/><rect x="13.32" y="16.2" width=".45" height=".8" fill="#b9c0c9"/><rect x="13.32" y="22" width=".45" height=".8" fill="#b9c0c9"/><rect x="14.44" y="16.2" width=".45" height=".8" fill="#b9c0c9"/><rect x="14.44" y="22" width=".45" height=".8" fill="#b9c0c9"/><circle cx="6.9" cy="17.8" r=".35" fill="#dfe4ea" opacity=".6"/><rect x="18.50" y="17.00" width="5.2" height="5" rx=".3" fill="#34393f" stroke="#15171a" stroke-width=".25"/><rect x="19.10" y="15.60" width="4" height="1.4" fill="#b9c0c9" stroke="#6b7480" stroke-width=".15"/><rect x="19.40" y="22.00" width=".8" height="1" fill="#b9c0c9"/><rect x="22.00" y="22.00" width=".8" height="1" fill="#b9c0c9"/><rect x="18.50" y="25.00" width="5.2" height="5" rx=".3" fill="#34393f" stroke="#15171a" stroke-width=".25"/><rect x="19.10" y="23.60" width="4" height="1.4" fill="#b9c0c9" stroke="#6b7480" stroke-width=".15"/><rect x="19.40" y="30.00" width=".8" height="1" fill="#b9c0c9"/><rect x="22.00" y="30.00" width=".8" height="1" fill="#b9c0c9"/><rect x="25.50" y="17.00" width="5.2" height="5" rx=".3" fill="#34393f" stroke="#15171a" stroke-width=".25"/><rect x="26.10" y="15.60" width="4" height="1.4" fill="#b9c0c9" stroke="#6b7480" stroke-width=".15"/><rect x="26.40" y="22.00" width=".8" height="1" fill="#b9c0c9"/><rect x="29.00" y="22.00" width=".8" height="1" fill="#b9c0c9"/><rect x="25.50" y="25.00" width="5.2" height="5" rx=".3" fill="#34393f" stroke="#15171a" stroke-width=".25"/><rect x="26.10" y="23.60" width="4" height="1.4" fill="#b9c0c9" stroke="#6b7480" stroke-width=".15"/><rect x="26.40" y="30.00" width=".8" height="1" fill="#b9c0c9"/><rect x="29.00" y="30.00" width=".8" height="1" fill="#b9c0c9"/><rect x="32.50" y="17.00" width="5.2" height="5" rx=".3" fill="#34393f" stroke="#15171a" stroke-width=".25"/><rect x="33.10" y="15.60" width="4" height="1.4" fill="#b9c0c9" stroke="#6b7480" stroke-width=".15"/><rect x="33.40" y="22.00" width=".8" height="1" fill="#b9c0c9"/><rect x="36.00" y="22.00" width=".8" height="1" fill="#b9c0c9"/><rect x="32.50" y="25.00" width="5.2" height="5" rx=".3" fill="#34393f" stroke="#15171a" stroke-width=".25"/><rect x="33.10" y="23.60" width="4" height="1.4" fill="#b9c0c9" stroke="#6b7480" stroke-width=".15"/><rect x="33.40" y="30.00" width=".8" height="1" fill="#b9c0c9"/><rect x="36.00" y="30.00" width=".8" height="1" fill="#b9c0c9"/><rect x="19.50" y="33.2" width="6.3" height="3.2" fill="#34393f" stroke="#15171a" stroke-width=".2"/><rect x="19.50" y="33.2" width="1.2" height="3.2" fill="#b9c0c9"/><rect x="24.60" y="33.2" width="1.2" height="3.2" fill="#b9c0c9"/><rect x="27.50" y="33.2" width="6.3" height="3.2" fill="#34393f" stroke="#15171a" stroke-width=".2"/><rect x="27.50" y="33.2" width="1.2" height="3.2" fill="#b9c0c9"/><rect x="32.60" y="33.2" width="1.2" height="3.2" fill="#b9c0c9"/><circle cx="7.5" cy="30.5" r="3.6" fill="#2a2d31" stroke="#15171a" stroke-width=".3"/><circle cx="7.5" cy="30.5" r="2.6" fill="none" stroke="#6b7480" stroke-width=".35"/><path d="M4.10 29.50a3.6 3.6 0 0 1 0 2" stroke="#dfe4ea" stroke-width=".6" fill="none"/><circle cx="13.5" cy="33.0" r="3.6" fill="#2a2d31" stroke="#15171a" stroke-width=".3"/><circle cx="13.5" cy="33.0" r="2.6" fill="none" stroke="#6b7480" stroke-width=".35"/><path d="M10.10 32.00a3.6 3.6 0 0 1 0 2" stroke="#dfe4ea" stroke-width=".6" fill="none"/><rect x="41.4" y="13.10" width="8.20" height="26.10" rx=".3" fill="#3aa655" stroke="#1f6b35" stroke-width=".3"/><circle cx="44.50" cy="16.00" r="1.75" fill="#b9c0c9" stroke="#6b7480" stroke-width=".3"/><path d="M43.40 16.00h2.2" stroke="#6b7480" stroke-width=".5" stroke-linecap="round"/><rect x="47.20" y="14.60" width="2.4" height="2.8" fill="#123f20" data-terminal="U" data-x="50.00" data-y="16.00"/><text x="40.60" y="16.60" font-size="1.7" font-family="Montserrat, Arial, sans-serif" font-weight="700" fill="#d9dde2" text-anchor="end">U</text><path d="M41.60 18.54H49.40" stroke="#1f6b35" stroke-width=".25"/><path d="M41.60 18.79H49.40" stroke="#58c474" stroke-width=".12" class="partition-highlight"/><circle cx="44.50" cy="21.08" r="1.75" fill="#b9c0c9" stroke="#6b7480" stroke-width=".3"/><path d="M43.40 21.08h2.2" stroke="#6b7480" stroke-width=".5" stroke-linecap="round"/><rect x="47.20" y="19.68" width="2.4" height="2.8" fill="#123f20" data-terminal="V" data-x="50.00" data-y="21.08"/><text x="40.60" y="21.68" font-size="1.7" font-family="Montserrat, Arial, sans-serif" font-weight="700" fill="#d9dde2" text-anchor="end">V</text><path d="M41.60 23.62H49.40" stroke="#1f6b35" stroke-width=".25"/><path d="M41.60 23.87H49.40" stroke="#58c474" stroke-width=".12" class="partition-highlight"/><circle cx="44.50" cy="26.16" r="1.75" fill="#b9c0c9" stroke="#6b7480" stroke-width=".3"/><path d="M43.40 26.16h2.2" stroke="#6b7480" stroke-width=".5" stroke-linecap="round"/><rect x="47.20" y="24.76" width="2.4" height="2.8" fill="#123f20" data-terminal="W" data-x="50.00" data-y="26.16"/><text x="40.60" y="26.76" font-size="1.7" font-family="Montserrat, Arial, sans-serif" font-weight="700" fill="#d9dde2" text-anchor="end">W</text><path d="M41.60 28.70H49.40" stroke="#1f6b35" stroke-width=".25"/><path d="M41.60 28.95H49.40" stroke="#58c474" stroke-width=".12" class="partition-highlight"/><circle cx="44.50" cy="31.24" r="1.75" fill="#b9c0c9" stroke="#6b7480" stroke-width=".3"/><path d="M43.40 31.24h2.2" stroke="#6b7480" stroke-width=".5" stroke-linecap="round"/><rect x="47.20" y="29.84" width="2.4" height="2.8" fill="#123f20" data-terminal="GND" data-x="50.00" data-y="31.24"/><text x="40.60" y="31.84" font-size="1.7" font-family="Montserrat, Arial, sans-serif" font-weight="700" fill="#d9dde2" text-anchor="end">GND</text><path d="M41.60 33.78H49.40" stroke="#1f6b35" stroke-width=".25"/><path d="M41.60 34.03H49.40" stroke="#58c474" stroke-width=".12" class="partition-highlight"/><circle cx="44.50" cy="36.32" r="1.75" fill="#b9c0c9" stroke="#6b7480" stroke-width=".3"/><path d="M43.40 36.32h2.2" stroke="#6b7480" stroke-width=".5" stroke-linecap="round"/><rect x="47.20" y="34.92" width="2.4" height="2.8" fill="#123f20" data-terminal="V+" data-x="50.00" data-y="36.32"/><text x="40.60" y="36.92" font-size="1.7" font-family="Montserrat, Arial, sans-serif" font-weight="700" fill="#d9dde2" text-anchor="end">V+</text><text x="16" y="28.6" font-size="1.5" font-family="Montserrat, Arial, sans-serif" fill="#d9dde2">POWER STAGE</text></g><g transform="translate(1062.0 992.0) scale(2.6)"><rect x="0" y="26.0" width="20" height="8" fill="#b9c0c9" stroke="#6b7480" stroke-width=".4"/><rect x="3" y="26.0" width="12" height="2" fill="#dfe4ea"/><rect x="20" y="11.0" width="3" height="38" fill="#6b7480"/><rect x="23" y="1.5" width="8" height="57" rx="1" fill="#34393f" stroke="#15171a" stroke-width=".5"/><rect x="24" y="2.5" width="2" height="55" fill="#5c6470"/><rect x="31" y="4.0" width="70" height="52" rx="1" fill="#2a2d31" stroke="#15171a" stroke-width=".5"/><path d="M32 9.80H100" stroke="#3b4046" stroke-width=".8"/><path d="M32 15.60H100" stroke="#3b4046" stroke-width=".8"/><path d="M32 21.40H100" stroke="#3b4046" stroke-width=".8"/><path d="M32 27.20H100" stroke="#3b4046" stroke-width=".8"/><path d="M32 33.00H100" stroke="#3b4046" stroke-width=".8"/><path d="M32 38.80H100" stroke="#3b4046" stroke-width=".8"/><path d="M32 44.60H100" stroke="#3b4046" stroke-width=".8"/><path d="M32 50.40H100" stroke="#3b4046" stroke-width=".8"/><rect x="31" y="4.0" width="70" height="3" fill="#5c6470" opacity=".7"/><rect x="101" y="8.0" width="24" height="44" rx="2" fill="#34393f" stroke="#15171a" stroke-width=".5"/><rect x="102" y="9.0" width="22" height="3" fill="#5c6470"/><text x="66" y="32.0" font-size="5" font-family="Montserrat, Arial, sans-serif" font-weight="700" fill="#d9dde2" text-anchor="middle">BLDC</text><text x="113" y="31.5" font-size="3" font-family="Montserrat, Arial, sans-serif" font-weight="700" fill="#d9dde2" text-anchor="middle">ENC</text><rect x="66" y="0" width="8" height="4.0" fill="#15171a"/><rect x="67" y="0" width="6" height="2" fill="#555b62"/><rect x="110" y="2" width="6" height="6.0" fill="#15171a"/><rect x="110.8" y="2" width="4.4" height="2" fill="#555b62"/><circle cx="70.0" cy="0.0" r=".1" fill="none" data-terminal="phase_lead" data-x="70.0" data-y="0.0"/><circle cx="113.0" cy="2.0" r=".1" fill="none" data-terminal="encoder_lead" data-x="113.0" data-y="2.0"/></g><text x="240.0" y="150.0" font-size="19" font-weight="600" text-anchor="middle" fill="#eaeaea">Smoothieboard V2 Prime</text><text x="950.0" y="128.0" font-size="19" font-weight="600" text-anchor="start" fill="#eaeaea">Servo control board</text><path class="rib" d="M230.2 377.4L560.0 377.4L560.0 108.0L747.1 108.0L747.1 179.3" fill="none" stroke="#807f8f" stroke-width="12" stroke-linejoin="round"/><path d="M230.2 377.4L560.0 377.4L560.0 108.0L747.1 108.0L747.1 179.3" fill="none" stroke="#e6e2ea" stroke-width="7" stroke-linejoin="round"/><path d="M230.2 377.4L560.0 377.4L560.0 108.0L747.1 108.0L747.1 179.3" fill="none" stroke="#b55c59" stroke-width="1.4" stroke-linejoin="round"/><circle cx="230.2" cy="377.4" r="3.5" fill="#bc5552" stroke="#fff" stroke-width="1.2"/><circle cx="747.1" cy="179.3" r="3.5" fill="#bc5552" stroke="#fff" stroke-width="1.2"/><circle cx="230.2" cy="377.4" r="18" fill="none" stroke="#ffcc33" stroke-width="2.5"/><rect x="701.3" y="166.3" width="93.0" height="42.0" rx="4" fill="none" stroke="#ffcc33" stroke-width="2.5"/><rect x="110.5" y="365.4" width="98.7" height="26" rx="2" fill="#16181b" fill-opacity=".88"/><text x="204.2" y="383.4" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">G_E (J36)</text><text x="580.0" y="60.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">Ten-way Gadgeteer ribbon, G_E to S IN (J1),</text><text x="580.0" y="82.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">contact 1 to 1 … 10 to 10</text><rect x="599.6" y="124.0" width="98.7" height="26" rx="2" fill="#16181b" fill-opacity=".88"/><text x="693.3" y="142.0" font-size="17" font-weight="700" text-anchor="end" fill="#ffcc33">S IN (J1)</text><rect x="913.1" y="212.0" width="227.5" height="24" rx="2" fill="#16181b" fill-opacity=".88"/><text x="918.1" y="228.0" font-size="15" font-weight="700" text-anchor="start" fill="#b3b3b3">S CHAIN (J2): leave empty</text><rect x="719.9" y="426.8" width="189.5" height="251.2" fill="#d9d6de" stroke="#807f8f" stroke-width="1.5"/><path d="M729.3 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M738.8 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M748.3 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M757.8 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M767.2 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M776.7 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M786.2 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M795.6 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M805.1 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M814.6 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M824.1 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M833.5 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M843.0 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M852.5 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M862.0 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M871.4 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M880.9 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M890.4 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><path d="M899.8 428.8V676.0" stroke="#a9a6b0" stroke-width="1"/><rect x="903.3" y="426.8" width="6" height="251.2" fill="#b55c59"/><rect x="705.9" y="422.8" width="217.5" height="26" rx="2" fill="#2a2d31" stroke="#15171a" stroke-width="1.5"/><path d="M911.3 426.8l8 0l-4 7z" fill="#eaeaea"/><rect x="705.9" y="656.0" width="217.5" height="26" rx="2" fill="#2a2d31" stroke="#15171a" stroke-width="1.5"/><path d="M911.3 660.0l8 0l-4 7z" fill="#eaeaea"/><rect x="691.6" y="416.8" width="246.4" height="64.5" rx="4" fill="none" stroke="#ffcc33" stroke-width="2.5"/><text x="931.3" y="575.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">20-way ribbon, J3 to the stage control header,</text><text x="931.3" y="597.0" font-size="16" font-weight="500" text-anchor="start" fill="#eaeaea">pin 1 to pin 1 (red stripe, ▼ marks)</text><rect x="918.3" y="490.3" width="158.5" height="25" rx="2" fill="#16181b" fill-opacity=".88"/><text x="923.3" y="507.3" font-size="16" font-weight="700" text-anchor="start" fill="#ffcc33">POWER STAGE (J3)</text><path class="w" d="M1002.1 760.0L1256.0 760.0L1256.0 958.0" fill="none" stroke="#e0c03c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1002.1" cy="760.0" r="3.5" fill="#e0c03c" stroke="#fff" stroke-width="1.2"/><path class="w" d="M1002.1 798.1L1244.0 798.1L1244.0 958.0" fill="none" stroke="#e0c03c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1002.1" cy="798.1" r="3.5" fill="#e0c03c" stroke="#fff" stroke-width="1.2"/><path class="w" d="M1002.1 836.2L1232.0 836.2L1232.0 958.0" fill="none" stroke="#e0c03c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1002.1" cy="836.2" r="3.5" fill="#e0c03c" stroke="#fff" stroke-width="1.2"/><path d="M1244.0 956.0V994.0" stroke="#2b2e32" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M1244.0 956.0V994.0" stroke="#4a4f56" stroke-width="32" stroke-linecap="round" fill="none"/><path class="w" d="M1002.1 874.3L1046.0 874.3L1046.0 1052.0" fill="none" stroke="#9aa1a6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1002.1" cy="874.3" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><path class="w" d="M1002.1 912.4L1031.0 912.4L1031.0 1052.0" fill="none" stroke="#e8d36a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1002.1" cy="912.4" r="3.5" fill="#e8d36a" stroke="#fff" stroke-width="1.2"/><circle cx="1046.0" cy="1056" r="5" fill="#16181b" stroke="#9aa1a6" stroke-width="2"/><circle cx="1031.0" cy="1056" r="5" fill="#16181b" stroke="#e8d36a" stroke-width="2"/><text x="1040.0" y="1088.0" font-size="16" font-weight="600" text-anchor="end" fill="#eaeaea">V+ and GND: the stage’s own motor supply,</text><text x="1040.0" y="1110.0" font-size="16" font-weight="500" text-anchor="end" fill="#b3b3b3">rated for the motor and the stage</text><text x="814.6" y="968.0" font-size="18" font-weight="600" text-anchor="middle" fill="#eaeaea">Three-phase power stage</text><text x="814.6" y="990.0" font-size="16" font-weight="500" text-anchor="middle" fill="#b3b3b3">a typical unit, not a specific model</text><text x="1405.0" y="1178.0" font-size="18" font-weight="600" text-anchor="end" fill="#eaeaea">Brushless servo motor with encoder and Hall sensors</text><text x="1405.0" y="1200.0" font-size="16" font-weight="500" text-anchor="end" fill="#b3b3b3">a typical unit, not a specific model</text><rect x="981.8" y="244.3" width="39.8" height="155.2" rx="2" fill="#efe6cf" stroke="#9c9178" stroke-width="1.5"/><path class="w" d="M1017.6 255.6L1376.8 255.6L1376.8 952.0L1366.3 978.0" fill="none" stroke="#e08a3c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1017.6" cy="255.6" r="3.5" fill="#e08a3c" stroke="#fff" stroke-width="1.2"/><rect x="1105.0" y="245.6" width="53.5" height="24" rx="2" fill="#16181b" fill-opacity=".88"/><text x="1110.0" y="261.6" font-size="15" font-weight="700" text-anchor="start" fill="#eaeaea">1  5V</text><path class="w" d="M1017.6 274.7L1370.8 274.7L1370.8 952.0L1363.3 978.0" fill="none" stroke="#9aa1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1017.6" cy="274.7" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><rect x="1105.0" y="264.7" width="62.2" height="24" rx="2" fill="#16181b" fill-opacity=".88"/><text x="1110.0" y="280.7" font-size="15" font-weight="700" text-anchor="start" fill="#eaeaea">2  GND</text><path class="w" d="M1017.6 293.7L1364.8 293.7L1364.8 952.0L1360.3 978.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1017.6" cy="293.7" r="3.5" fill="#4c9be8" stroke="#fff" stroke-width="1.2"/><rect x="1105.0" y="283.7" width="44.8" height="24" rx="2" fill="#16181b" fill-opacity=".88"/><text x="1110.0" y="299.7" font-size="15" font-weight="700" text-anchor="start" fill="#eaeaea">3  A</text><path class="w" d="M1017.6 312.8L1358.8 312.8L1358.8 952.0L1357.3 978.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1017.6" cy="312.8" r="3.5" fill="#4c9be8" stroke="#fff" stroke-width="1.2"/><rect x="1105.0" y="302.8" width="44.8" height="24" rx="2" fill="#16181b" fill-opacity=".88"/><text x="1110.0" y="318.8" font-size="15" font-weight="700" text-anchor="start" fill="#eaeaea">4  B</text><path class="w" d="M1017.6 331.8L1352.8 331.8L1352.8 952.0L1354.3 978.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1017.6" cy="331.8" r="3.5" fill="#4c9be8" stroke="#fff" stroke-width="1.2"/><rect x="1105.0" y="321.8" width="44.8" height="24" rx="2" fill="#16181b" fill-opacity=".88"/><text x="1110.0" y="337.8" font-size="15" font-weight="700" text-anchor="start" fill="#eaeaea">5  N</text><path class="w" d="M1017.6 350.9L1346.8 350.9L1346.8 952.0L1351.3 978.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1017.6" cy="350.9" r="3.5" fill="#a9d2f5" stroke="#fff" stroke-width="1.2"/><rect x="1105.0" y="340.9" width="88.3" height="24" rx="2" fill="#16181b" fill-opacity=".88"/><text x="1110.0" y="356.9" font-size="15" font-weight="700" text-anchor="start" fill="#eaeaea">6  Hall U</text><path class="w" d="M1017.6 369.9L1340.8 369.9L1340.8 952.0L1348.3 978.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1017.6" cy="369.9" r="3.5" fill="#a9d2f5" stroke="#fff" stroke-width="1.2"/><rect x="1105.0" y="359.9" width="88.3" height="24" rx="2" fill="#16181b" fill-opacity=".88"/><text x="1110.0" y="375.9" font-size="15" font-weight="700" text-anchor="start" fill="#eaeaea">7  Hall V</text><path class="w" d="M1017.6 389.0L1334.8 389.0L1334.8 952.0L1345.3 978.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1017.6" cy="389.0" r="3.5" fill="#a9d2f5" stroke="#fff" stroke-width="1.2"/><rect x="1105.0" y="379.0" width="88.3" height="24" rx="2" fill="#16181b" fill-opacity=".88"/><text x="1110.0" y="395.0" font-size="15" font-weight="700" text-anchor="start" fill="#eaeaea">8  Hall W</text><path d="M1355.8 974.0V999.2" stroke="#2b2e32" stroke-width="34" stroke-linecap="round" fill="none"/><path d="M1355.8 974.0V999.2" stroke="#4a4f56" stroke-width="26" stroke-linecap="round" fill="none"/><rect x="977.8" y="240.3" width="47.8" height="163.2" rx="4" fill="none" stroke="#ffcc33" stroke-width="2.5"/><rect x="946.9" y="412.6" width="121.4" height="25" rx="2" fill="#16181b" fill-opacity=".88"/><text x="1007.6" y="429.6" font-size="16" font-weight="700" text-anchor="middle" fill="#ffcc33">ENCODER (J4)</text><text x="1110.0" y="446.0" font-size="15" font-weight="500" text-anchor="start" fill="#b3b3b3">Contact 1 is a protected 5 V</text><text x="1110.0" y="466.0" font-size="15" font-weight="500" text-anchor="start" fill="#b3b3b3">supply for the encoder</text><rect x="633.1" y="284.1" width="25.5" height="120.8" rx="4" fill="none" stroke="#ffcc33" stroke-width="2.5"/><rect x="655.1" y="260.1" width="102.8" height="25" rx="2" fill="#16181b" fill-opacity=".88"/><text x="660.1" y="277.1" font-size="16" font-weight="700" text-anchor="start" fill="#ffcc33">DEBUG (J5)</text><path class="w" d="M645.8 297.2L578.0 297.2L578.0 646.0" fill="none" stroke="#9aa1a6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="645.8" cy="297.2" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1.2"/><path class="w" d="M645.8 335.3L590.0 335.3L590.0 646.0" fill="none" stroke="#4c9be8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="645.8" cy="335.3" r="3.5" fill="#4c9be8" stroke="#fff" stroke-width="1.2"/><path class="w" d="M645.8 354.3L602.0 354.3L602.0 646.0" fill="none" stroke="#a9d2f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="645.8" cy="354.3" r="3.5" fill="#a9d2f5" stroke="#fff" stroke-width="1.2"/><path d="M590 642.0V700.0H430" stroke="#2b2e32" stroke-width="20" stroke-linejoin="round" fill="none"/><path d="M590 642.0V700.0H430" stroke="#4a4f56" stroke-width="14" stroke-linejoin="round" fill="none"/><g transform="translate(430.0 672.0) scale(-4 4)"><path d="M0 5.5H5V8.5H0Z" fill="#344854"/><path d="M14 2.2H26.5V11.8H14Z" fill="#bbc4c7" stroke="#5e6d72" stroke-width=".65"/><path d="M20 4H22.8V5.6H20ZM20 8.4H22.8V10H20Z" fill="#526167"/><path d="M3 4.3H7L9 1H16.4Q17.5 1 17.5 2.3V11.7Q17.5 13 16.4 13H9L7 9.7H3Z" fill="#344854" stroke="#1d2f37" stroke-width=".65"/><path d="M4 5.2V8.8M6 5.2V8.8M10 2.5H16M10 11.5H16" fill="none" stroke="#6d828a" stroke-width=".55"/></g><text x="316.0" y="812.0" font-size="15" font-weight="600" text-anchor="start" fill="#eaeaea">Cable GND to 1, TXD to 3 (RX),</text><text x="316.0" y="832.0" font-size="15" font-weight="600" text-anchor="start" fill="#eaeaea">RXD to 4 (TX); its power wire</text><text x="316.0" y="852.0" font-size="15" font-weight="600" text-anchor="start" fill="#eaeaea">stays unconnected</text><text x="316.0" y="760.0" font-size="16" font-weight="600" text-anchor="start" fill="#eaeaea">3.3 V USB-serial cable to a computer,</text><text x="316.0" y="782.0" font-size="16" font-weight="500" text-anchor="start" fill="#b3b3b3">for setting up the TMC4671</text></svg>
  </div>
  <figcaption>The Prime and this board are drawn from their design files; the power stage, motor and serial cable are typical units, not specific models. The drawings are not to a common scale. Connect with the power removed. J3 carries signals only: the motor phases and the motor supply go to the power stage, never to this board. A straight 20-way ribbon only fits a stage whose header follows the J3 table contact for contact; otherwise wire each contact from that table.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Define the whole system first</h3>
    <p>Choose a motor, encoder, power stage and supply that work together. Use the motor and power-stage ratings to set the limits for the test. This board provides the control signals; the power stage carries the motor current.</p>
  </li>
  <li class="xb-step">
    <h3>Connect with the power removed</h3>
    <p>With power off, plug a ten-way Gadgeteer ribbon from Prime header G_E (J36) to S IN (J1), contact 1 to contact 1. Leave S CHAIN (J2) empty. Connect the power stage to J3: a straight 2 &times; 10 ribbon, pin 1 to pin 1, only if the stage&rsquo;s header follows the J3 table contact for contact; otherwise wire each contact from that table. Connect the encoder and Hall sensors to J4. Wire the motor phases and the motor supply to the power stage only. Check pin 1 at each plug and use a meter to check the numbered contacts.</p>
    <p class="xb-expect">No motor or bus voltage ever goes on J3.</p>
  </li>
  <li class="xb-step">
    <h3>Check the links</h3>
    <p>Leave JP3 to JP6 open: S CHAIN (J2) is not used in this setup. Inspect the actual bridges before relying on the delivered state.</p>
  </li>
  <li class="xb-step">
    <h3>Set the TMC4671 up through J5</h3>
    <p>Connect a 3.3&nbsp;V USB-serial cable to J5: cable ground to contact 1, cable TXD to contact 3 (RX) and cable RXD to contact 4 (TX). Leave the cable&rsquo;s power wire unconnected. This UART reaches every TMC4671 register, at 9600&nbsp;bit/s by default, using the five-byte datagrams described in the chip&rsquo;s datasheet. Enter the motor, encoder, current-loop and position-loop settings with a setup tool or script that speaks this protocol.</p>
    <p>Set STEP_WIDTH last. Its power-on value is 0, which means step pulses move nothing, so plan to apply the setup again after every power-up.</p>
  </li>
  <li class="xb-step">
    <h3>Add the axis to the configuration and commission restrained</h3>
    <p>Add the step, direction and enable pins to the configuration, as shown in the next section. Have the power stage checked independently, secure the motor with the load disconnected, and make the first moves slow and short.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  If your intended use for this board is not fully supported by Smoothieware, or the firmware support or instructions here are incomplete or unclear, email <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>. Include the board name, firmware version and what you want to do.
</sl-alert>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>The servo as the X axis, instead of the onboard X driver</td><td><code>[actuator]</code>, alpha</td><td>Example 1 below</td></tr>
    <tr><td>The servo as the fourth axis (A, or a rotary table)</td><td><code>[actuator]</code>, delta</td><td>Example 2 below</td></tr>
    <tr><td>A fifth or sixth axis</td><td><code>[actuator]</code>, epsilon or zeta</td><td>Firmware built with more axes; see the note below</td></tr>
    <tr><td>The servo slaved to another axis</td><td><code>slaved_to</code></td><td>Not available for this board; see the note below</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The board takes step, direction and enable from Smoothieware, like an external stepper driver. Smoothieware does not set up the TMC4671 itself (the SmoothieV2 source has no TMC4671 support; its Trinamic driver types are tmc2590 and tmc2660): do that first through J5, as in Get started. Do not substitute a TMC2590 or TMC2660 configuration.

**Example 1: the servo drives X.** In the `[actuator]` section, replace the existing `alpha.` pin lines with these. `driver = external` tells the firmware that no onboard driver chip belongs to this axis. The enable pin is not inverted: the board&rsquo;s ENABLE contact enables the TMC4671 when it is high.

```ini
[actuator]
alpha.driver = external    # step and direction go to the servo control board
alpha.step_pin = PE8       # G_E contact 3, STEP
alpha.dir_pin = PJ7        # G_E contact 4, DIR; add ! or set alpha.reversed = true to reverse
alpha.en_pin = PJ8         # G_E contact 5, ENABLE, high enables
alpha.steps_per_mm = 400   # must match the step resolution set in the TMC4671 (STEP_WIDTH)
alpha.max_rate = 6000      # mm/min
alpha.acceleration = 500   # mm/s²
```

The X motor socket on the Prime is then unused. The `steps_per_mm` above is only an example: work it out from the STEP_WIDTH you set in the TMC4671, the encoder resolution and the mechanics.

**Example 2: the servo drives a fourth axis.** Use the same pins on `delta`, the fourth actuator, and replace its existing lines. The sample configurations use delta for an extruder or an A axis, so this board then takes over that role.

```ini
[actuator]
delta.driver = external
delta.step_pin = PE8
delta.dir_pin = PJ7
delta.en_pin = PJ8
delta.steps_per_mm = 100   # steps per degree for a rotary axis, from your setup
delta.max_rate = 3000
delta.acceleration = 200
```

**More axes.** Actuators are numbered alpha, beta, gamma, delta, epsilon, zeta and must be used in that order without gaps. The standard firmware build has four; a fifth or sixth actuator needs firmware built with more axes (`axis=5` or `axis=6` when building). From the fifth actuator on, `external` is already the default driver.

**Slaving.** The `slaved_to` setting, which makes one motor follow another (for example a second motor on a gantry), only works with the onboard driver chips. An external driver such as this board cannot be slaved in the current firmware. If you need that, email [wolf.arthur@gmail.com](mailto:wolf.arthur@gmail.com) with your machine and what you want to do.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 170" role="img" aria-labelledby="xb-how-t">
    <title id="xb-how-t">The host on J1 talks to the TMC4671, which sends PWM commands out through J3 to an external power stage and the motor; encoder and Hall signals enter on J4, and current and bus-voltage feedback return on J3.</title>
    <g font-size="13" font-weight="700" text-anchor="middle" fill="#eaeaea">
      <rect x="10" y="55" width="150" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="85" y="80">J1 host</text><text x="85" y="100" font-weight="400" fill="#b3b3b3">step, dir, SPI</text>
      <rect x="230" y="55" width="170" height="60" rx="8" fill="#292929" stroke="#6fe08a"/><text x="315" y="80">TMC4671</text><text x="315" y="100" font-weight="400" fill="#b3b3b3">servo control</text>
      <rect x="470" y="55" width="150" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="545" y="80">J3</text><text x="545" y="100" font-weight="400" fill="#b3b3b3">power-stage header</text>
      <rect x="690" y="55" width="150" height="60" rx="8" fill="#292929" stroke="#6fe08a"/><text x="765" y="80">External stage</text><text x="765" y="100" font-weight="400" fill="#b3b3b3">and motor</text>
      <rect x="230" y="135" width="170" height="30" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="315" y="155">J4 encoder, Hall</text>
    </g>
    <g stroke-width="3" fill="none" stroke="#b3b3b3"><path d="M160 85H230"/><path d="M400 85H470"/><path d="M620 85H690"/><path d="M315 135V115"/></g>
  </svg>
  </div>
  <figcaption>PWM, brake and enable leave through J3; current and bus-voltage feedback return the same way. The encoder and Hall signals enter on J4.</figcaption>
</figure>
{:/nomarkdown}

Closed-loop field-oriented control uses current feedback and the rotor position to regulate torque. Analog Devices describes the chip&rsquo;s [torque, velocity and position control functions](https://www.analog.com/en/products/tmc4671.html); the complete system depends on your motor, power stage and setup. The pull-down resistors on the PWM, brake and enable outputs describe biasing only: they do not guarantee the external stage&rsquo;s state during reset or loss of power.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-red"></span>Encoder fault (D983)</th><th><span class="xb-led xb-led-red"></span>PS5 fault (D1083)</th><th><span class="xb-led xb-led-red"></span>PS3 fault (D1183)</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Top right, labelled ENC FAULT</td><td>Bottom left, labelled PS5 FAULT</td><td>Bottom left, labelled PS3 FAULT</td></tr>
    <tr><td>Lit means</td><td>The protected encoder 5&nbsp;V branch reports a fault</td><td>The protected stage 5&nbsp;V branch reports a fault</td><td>The protected stage 3.3&nbsp;V branch reports a fault</td></tr>
    <tr><td>Disable it</td><td>Cut JP981</td><td>Cut JP1081</td><td>Cut JP1181</td></tr>
  </tbody>
</table></div>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Check</th></tr></thead>
  <tbody>
    <tr><td>No response to step and direction</td><td>The TMC4671 needs its registers set first through J5, and STEP_WIDTH must not be 0; repeat the setup after every power-up. Check that the actuator uses <code>driver = external</code> with PE8, PJ7 and PJ8, and that the ribbon goes to G_E.</td></tr>
    <tr><td>A fault light is on</td><td>The load on that protected output. Opening the light link only blanks the light; it does not disconnect the supply or prove a fault-free load.</td></tr>
    <tr><td>No encoder or Hall reading</td><td>The encoder&rsquo;s supply and output levels on J4, and the order of the contacts.</td></tr>
    <tr><td>Chain board does not respond</td><td>Which of JP3 to JP6 are closed; closing them joins host and chain signals and does not address a separate axis.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/).

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="{{ '/images/extensions/servo-control/v27/schematic.pdf' | relative_url }}">Schematic (PDF)</a></td><td>The complete circuit diagram.</td></tr>
    <tr><td><a href="{{ '/images/extensions/servo-control/v27/bom.csv' | relative_url }}">Parts list (CSV)</a></td><td>Every component with its value and footprint</td></tr>
    <tr><td><a href="{{ '/images/extensions/servo-control/v27/servo-control-diagram.png' | relative_url }}">Board drawing (PNG)</a></td><td>The top view used on this page, at full resolution</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

For drilling a mounting plate or designing an enclosure. Positions are hole centres, in millimetres, measured from the top-left corner with the board seen from the component side.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-sc-mount-t">
  <title id="xb-sc-mount-t">Mounting drawing of the Servo control board, component side: outline 56 by 50 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#b3b3b3">COMPONENT SIDE · millimetres</text>
  <rect x="289.6" y="78.0" width="380.8" height="340.0" rx="10.2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/>
  <g stroke="#b3b3b3" stroke-width="1.2" fill="none"><path d="M289.6 56H670.4"/><path d="M289.6 50V62"/><path d="M670.4 50V62"/><path d="M696.4 78.0V418.0"/><path d="M690.4 78.0h12"/><path d="M690.4 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">56</text>
  <text x="708.4" y="253.0" font-size="15" font-weight="700" fill="#eaeaea">50</text>
  <circle cx="289.6" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="277.6" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M231.6 104.0h30" fill="none"/><path d="M265.6 104.0l-8 -4v8z"/><path d="M231.6 104.0v30" fill="none"/><path d="M231.6 138.0l-4 -8h8z"/></g>
  <text x="269.6" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="227.6" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="323.6" cy="112.0" r="10.9" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M308.7 112.0h29.8M323.6 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="312.7" y="142.9" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="595.6" cy="112.0" r="10.9" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M580.7 112.0h29.8M595.6 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="606.5" y="142.9" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">2</tspan>  45.00, 5.00</text>
  <circle cx="323.6" cy="384.0" r="10.9" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M308.7 384.0h29.8M323.6 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="312.7" y="363.1" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 45.00</text>
  <circle cx="595.6" cy="384.0" r="10.9" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M580.7 384.0h29.8M595.6 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="606.5" y="363.1" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">4</tspan>  45.00, 45.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#b3b3b3">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 56 × 50&nbsp;mm, corners rounded to a 1.5&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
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

The last column gives the source of each figure. **Open** means not specified.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Encoder 5 V output</td><td>J4 contact 1</td><td>Open</td><td>5 V</td><td>350 mA</td><td>Label on the protection stage</td></tr>
    <tr><td>Stage 5 V output</td><td>J3 contact 19</td><td>Open</td><td>5 V</td><td>200 mA</td><td>Parts-list label</td></tr>
    <tr><td>Stage 3.3 V output</td><td>J3 contact 17</td><td>Open</td><td>3.3 V</td><td>200 mA</td><td>Parts-list label</td></tr>
    <tr><td>Host supply budget</td><td>J1 contacts 1, 2</td><td>Open</td><td>Open</td><td>Open</td><td>Not specified</td></tr>
    <tr><td>Clock</td><td>Y1</td><td>—</td><td>25 MHz</td><td>—</td><td>Parts list, 3.3&nbsp;V oscillator</td></tr>
    <tr><td>Input levels, encoder types, thermal behaviour</td><td>J3, J4</td><td>Open</td><td>Open</td><td>Open</td><td>Not specified</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Prime headers

J1 plugs into Prime header G_E (J36): contact 3 PE8 step, 4 PJ7 direction, 5 PJ8 enable, 6 PD15 chip select, 7 PB5 SPI1 MOSI, 8 PA6 SPI1 MISO, 9 PA5 SPI1 clock, with 3.3&nbsp;V on contact 1, 5&nbsp;V on contact 2 and ground on contact 10. Check numbered continuity, including the rail positions, with the power removed.

See all boards on the [extension boards](/extension-boards) page.
