---
layout: default
title: "3-axis accelerometer"
description: "An ST LIS3DH accelerometer on a Gadgeteer I2C socket with Qwiic: pinout, wiring, addresses, lights, solder links, chaining, limits and files."
permalink: /extensions/three-axis-accelerometer
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Sensors and inputs</p>
    <span id="three-axis-accelerometer"></span>
    <p class="xb-lead">Measure tilt, taps and machine vibration along three axes. One ribbon cable from an I2C header, or a Qwiic cable, connects it. Smoothieware has no driver for it, so reading it needs your own program.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/three-axis-accelerometer/three-axis-accelerometer-assembly-diagram.png" alt="Top view of the accelerometer board: two ten-contact sockets side by side on the top edge, a column of three lights on the left edge, the small sensor in the middle, and a Qwiic connector with four header pads on the bottom edge.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>
<div class="xb-stats">
  <div class="xb-stat"><b>3 axes</b><span>ST LIS3DH</span></div>
  <div class="xb-stat"><b>&plusmn;2 to 16 g</b><span>selectable range</span></div>
  <div class="xb-stat"><b>0x18 / 0x19</b><span>I2C address</span></div>
  <div class="xb-stat"><b>3 lights</b><span>power, INT1, INT2</span></div>
  <div class="xb-stat"><b>3.3 V</b><span>supply and logic only</span></div>
  <div class="xb-stat"><b>40 &times; 40</b><span>millimetres, four M3 holes</span></div>
</div>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Smoothieware cannot read this sensor: no firmware module talks to it. If you have a use for this board that the firmware does not support, email
  <a href="mailto:wolf.arthur@gmail.com">wolf.arthur@gmail.com</a>. We will implement it, or help you implement it, when it could serve others too, and possibly even otherwise.
</sl-alert>
{:/nomarkdown}

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Detecting tilt, taps or knocks, or measuring machine vibration at low rates. Not a safety sensor</td></tr>
    <tr><td>Sensor</td><td>ST <a href="https://assets.smoothieware.org/datasheets/eeb1316fcb8b5a6e/lis3dh.pdf">LIS3DH</a>, ranges &plusmn;2, 4, 8 or 16&nbsp;g, 1 to 12&nbsp;mg per digit in high-resolution mode</td></tr>
    <tr><td>Interface</td><td>I2C up to 400&nbsp;kHz, address 0x18, or 0x19 with JP4 closed; two interrupt outputs on contacts 3 and 6</td></tr>
    <tr><td>Lights</td><td>Green PWR, blue INT1 and INT2; each can be switched off with a solder link</td></tr>
    <tr><td>Supply</td><td>3.3&nbsp;V only, on power and every signal; at most about 15&nbsp;mA with both interrupt lights lit (calculated). 5&nbsp;V is passed to the chain socket and not used</td></tr>
    <tr><td>Pull-ups</td><td>3.3&nbsp;k&Omega; on SDA and SCL, removable with JP1 and JP2</td></tr>
    <tr><td>Connectors</td><td>Two Gadgeteer type I sockets (Samtec SHF-105, 1.27&nbsp;mm pitch) side by side on the top edge; Qwiic socket and pads for a 2.54&nbsp;mm four-pin header on the bottom edge</td></tr>
    <tr><td>Size</td><td>40 &times; 40&nbsp;mm, four M3 holes on a 30 &times; 20&nbsp;mm pattern</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> header G_G or G_B electrically; no firmware driver</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, sockets at the top. The twelve solder links and the two interrupt test pads are on the underside; they are shown under [Solder links](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/three-axis-accelerometer/three-axis-accelerometer-assembly-diagram.png" alt="Top view of the accelerometer board with 11 numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb xb-pl" href="#tour-1" style="left:6.5%;top:10.0%" aria-label="1: input socket i in">1<span class="xb-pop"><b>Input socket I IN</b> — Takes the ribbon cable from the controller: power, I2C on contacts 8 and 9, interrupts on contacts 3 and 6.<i>Contact 1 is at the small triangle, bottom left of the socket.</i></span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-2" style="left:93.5%;top:10.0%" aria-label="2: chain socket chain">2<span class="xb-pop"><b>Chain socket CHAIN</b> — Passes power, I2C and contacts 4, 5 and 7 to a next board, contact for contact.<i>Contacts 3 and 6 stop here as delivered.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:50.0%;top:37.5%" aria-label="3: accelerometer">3<span class="xb-pop"><b>Accelerometer</b> — The ST LIS3DH measures what the board does, so fasten the board to the part you want to measure.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:67.5%;top:45.2%" aria-label="4: supply capacitors">4<span class="xb-pop"><b>Supply capacitors</b> — Keep the sensor&rsquo;s 3.3&nbsp;V supply steady.</span></a>
      <a class="xb-mk" href="#tour-5" style="left:50.0%;top:71.0%" aria-label="5: bus pull-ups">5<span class="xb-pop"><b>Bus pull-ups</b> — 3.3&nbsp;k&Omega; resistors that hold SDA and SCL high.<i>Keep one set per bus: open JP1 and JP2 on any added board.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-6" style="left:7.1%;top:34.5%" aria-label="6: power light pwr">6<span class="xb-pop"><b>Power light PWR</b> — Green, lit while 3.3&nbsp;V is present.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:30.0%;top:51.2%" aria-label="7: interrupt lights int1 and int2">7<span class="xb-pop"><b>Interrupt lights INT1 and INT2</b> — Blue, lit while the sensor drives that interrupt line high.<i>They stay dark until a program enables an interrupt.</i></span></a>
      <a class="xb-mk" href="#tour-8" style="left:69.0%;top:55.7%" aria-label="8: light drivers">8<span class="xb-pop"><b>Light drivers</b> — Two small transistors light the blue lights, so the interrupt lines carry no light current.</span></a>
      <a class="xb-mk" href="#tour-9" style="left:37.0%;top:90.0%" aria-label="9: qwiic socket">9<span class="xb-pop"><b>Qwiic socket</b> — The same I2C bus and 3.3&nbsp;V on a four-way Qwiic cable.</span></a>
      <a class="xb-mk xb-pr" href="#tour-10" style="left:88.5%;top:91.4%" aria-label="10: header pads">10<span class="xb-pop"><b>Header pads G 3V DA CL</b> — The same four signals for a 2.54&nbsp;mm pin header and jumper wires.<i>No header is fitted as delivered.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-11" style="left:24.0%;top:26.2%" aria-label="11: mounting hole">11<span class="xb-pop"><b>Mounting hole</b> — One of four M3 holes. Use all four: a loose board measures its own rattle.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Input socket I IN</b> — Takes the ribbon cable from the controller: power, I2C on contacts 8 and 9, interrupts on contacts 3 and 6.<small>Contact 1 is at the small triangle, bottom left of the socket.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket CHAIN</b> — Passes power, I2C and contacts 4, 5 and 7 to a next board, contact for contact.<small>Contacts 3 and 6 stop here as delivered.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Accelerometer</b> — The ST <a href="https://assets.smoothieware.org/datasheets/eeb1316fcb8b5a6e/lis3dh.pdf">LIS3DH</a> measures what the board does, so fasten the board to the part you want to measure.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Supply capacitors</b> — Keep the sensor&rsquo;s 3.3&nbsp;V supply steady.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Bus pull-ups</b> — 3.3&nbsp;k&Omega; resistors that hold SDA and SCL high.<small>Keep one set per bus: open JP1 and JP2 on any added board.</small></div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Power light PWR</b> — Green, lit while 3.3&nbsp;V is present.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Interrupt lights INT1 and INT2</b> — Blue, lit while the sensor drives that interrupt line high.<small>They stay dark until a program enables an interrupt.</small></div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Light drivers</b> — Two small transistors light the blue lights, so the interrupt lines carry no light current.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Qwiic socket</b> — The same I2C bus and 3.3&nbsp;V on a four-way Qwiic cable.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Header pads G 3V DA CL</b> — The same four signals for a 2.54&nbsp;mm pin header and jumper wires.<small>No header is fitted as delivered.</small></div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Mounting hole</b> — One of four M3 holes. Use all four: a loose board measures its own rattle.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

Everything on this board works at 3.3&nbsp;V. Contact 2 carries the controller&rsquo;s 5&nbsp;V supply output to the chain socket only: no signal on this board accepts 5&nbsp;V. The recommended header is G_G, because its contacts 8 and 9 are an I2C bus (PF0, PF1) and its other contacts are plain pins with no fixed function. Header G_B also has I2C on contacts 8 and 9.

### I IN: input socket

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Signal</th><th>Use on this board</th><th>Prime header G_G</th><th>Prime header G_B</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Board supply</td><td>3.3 V</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Supply output of the controller; not used, passed to CHAIN</td><td>5 V</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-stat">INT1</span></td><td>Interrupt 1 from the sensor, through JP12</td><td>PH2</td><td>PD9</td></tr>
    <tr><td>4, 5, 7</td><td><span class="xb-pill xb-p-sig">free</span></td><td>Not used, passed to CHAIN</td><td>PH4, PC0, PH3</td><td>PB9, PH14, PK1</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-stat">INT2</span></td><td>Interrupt 2 from the sensor, through JP13</td><td>PF15</td><td>PK0</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">SDA</span></td><td>I2C data</td><td>PF0 (I2C2 SDA)</td><td>PH8 (I2C3 SDA)</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">SCL</span></td><td>I2C clock</td><td>PF1 (I2C2 SCL)</td><td>PA8 (I2C3 SCL)</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td><td>GND</td><td>GND</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

On G_B, contacts 4 and 5 are the controller&rsquo;s UART1 (PB9, PH14); this board leaves them alone and passes them on.

### CHAIN: chain socket

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Carries</th><th>Comes from</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>1, 2, 10</td><td>3.3 V, 5 V, ground</td><td>The same contacts of I IN</td><td>Always connected</td></tr>
    <tr><td>3</td><td>Contact 3 of I IN</td><td>Through JP3</td><td>Not connected (JP3 open)</td></tr>
    <tr><td>4, 5, 7</td><td>Free contacts</td><td>The same contacts of I IN</td><td>Always connected</td></tr>
    <tr><td>6</td><td>Contact 6 of I IN</td><td>Through JP6</td><td>Not connected (JP6 open)</td></tr>
    <tr><td>8, 9</td><td>SDA, SCL</td><td>Through JP8 and JP9</td><td>Connected (links closed)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Qwiic socket and header pads

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pin</th><th>Qwiic socket</th><th>Header pads (printed)</th><th>Signal</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>GND</td><td>G (square pad, left)</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td>2</td><td>3.3 V</td><td>3V</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td></tr>
    <tr><td>3</td><td>SDA</td><td>DA</td><td><span class="xb-pill xb-p-sig">SDA</span></td></tr>
    <tr><td>4</td><td>SCL</td><td>CL</td><td><span class="xb-pill xb-p-sig">SCL</span></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The Qwiic socket, the header pads and contacts 1, 8, 9 and 10 of both sockets are one bus. Power the board from one place only.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>A 3.3&nbsp;V I2C port</b><span>Smoothieboard V2 Prime header G_G, or any 3.3&nbsp;V Qwiic host.</span></div>
  <div class="xb-card"><b>A cable</b><span>Ten-way 1.27&nbsp;mm ribbon with a plug at each end, or a four-way Qwiic cable.</span></div>
  <div class="xb-card"><b>Four M3 screws</b><span>With spacers, to fasten the board to the part you want to measure.</span></div>
  <div class="xb-card"><b>A program that reads it</b><span>Smoothieware has none; see <a href="#configuration">Configuration</a>.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Wiring from the controller">
  <svg viewBox="0 0 900 601" role="img" aria-labelledby="xb-accel-wire"><title id="xb-accel-wire">Wiring: one ten-way ribbon cable from Smoothieboard V2 Prime socket G_G to the accelerometer board socket marked I IN.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20.0" y="70.0" width="487.2" height="487.2"/><image href="/images/extensions/three-axis-accelerometer/three-axis-accelerometer-assembly-diagram.png" x="680.0" y="150.0" width="176.4" height="176.4"/><g fill="none" stroke-linejoin="round"><path d="M252.8 372.3 L252.8 372.3 L620.0 372.3 L620.0 50.0 L726.2 50.0 L726.2 167.6" stroke="#807f99" stroke-width="14"/><path d="M252.8 372.3 L252.8 372.3 L620.0 372.3 L620.0 50.0 L726.2 50.0 L726.2 167.6" stroke="#ede4f0" stroke-width="9"/><path d="M252.8 372.3 L252.8 372.3 L620.0 372.3 L620.0 50.0 L726.2 50.0 L726.2 167.6" stroke="#b55c59" stroke-width="1.6"/></g><rect x="224.4" y="358.4" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="233.7" cy="379.4" r="2.4" fill="#ffcc33"/><rect x="697.9" y="153.8" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="707.1" cy="174.8" r="2.4" fill="#ffcc33"/><text x="263.6" y="583.2" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Smoothieboard V2 Prime</text><text x="214.8" y="378.3" text-anchor="end" font-size="16" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">G_G</text><text x="768.2" y="354.4" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">3-axis accelerometer board</text><text x="760.2" y="141.6" text-anchor="start" font-size="16" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">I IN</text><text x="673.1" y="34.0" text-anchor="middle" font-size="16" fill="#ede4f0" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">10-way ribbon, G_G to I IN</text></svg>
  </div>
  <figcaption>One ribbon cable carries 3.3&nbsp;V, ground, I2C and both interrupt lines. The yellow dots mark contact 1; they must match at both ends. Both boards are drawn at the same scale.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Mount the board</h3>
    <p>Fasten the board with four M3 screws to the part you want to measure, so they move together. Write down which way the board faces.</p>
  </li>
  <li class="xb-step">
    <h3>Connect with the power off</h3>
    <p>Run the ribbon from header G_G to I IN. The dot of contact 1 must match at both ends. Leave the Qwiic socket empty.</p>
  </li>
  <li class="xb-step">
    <h3>Power on</h3>
    <p>Switch the controller on.</p>
    <p class="xb-expect">The green PWR light is on. The blue INT1 and INT2 lights stay dark.</p>
  </li>
  <li class="xb-step">
    <h3>Find the device</h3>
    <p>With your own program or an I2C tool on a host that can drive the bus, read register 0x0F (WHO_AM_I) at address 0x18.</p>
    <p class="xb-expect">By the <a href="https://assets.smoothieware.org/datasheets/eeb1316fcb8b5a6e/lis3dh.pdf">LIS3DH data sheet</a>, it reads 0x33.</p>
  </li>
</ol>
{:/nomarkdown}

Smoothieware itself cannot do the last step: it has no command that reads an I2C device. The sensor starts in power-down mode and with both interrupts off (data sheet register defaults), so it does nothing until a program sets it up.

## Configuration {#configuration}

There is nothing to add to `config.ini` to read this sensor. This was checked in the SmoothieV2 and Smoothieware V1 source: neither has a module for this sensor or for any I2C sensor. SmoothieV2 contains a low-level I2C driver (channel 0 is PF0/PF1 on header G_G, channel 1 is PH8/PA8 on G_B), but only its self-test uses it, so Smoothieware never drives SDA or SCL. Smoothieboard V1 has no Gadgeteer socket.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Smoothieware</th><th>What works</th></tr></thead>
  <tbody>
    <tr><td>Read acceleration, tilt or vibration</td><td>Not supported</td><td>Your own program on another host (<a href="#use-own-program">use 1</a>)</td></tr>
    <tr><td>Pause the job on a knock</td><td>Switch module, input only</td><td>Interrupt line to Smoothieware, sensor set up by a second controller (<a href="#config-pause">example 1</a>)</td></tr>
    <tr><td>Halt the machine on a knock</td><td>Kill button module, input only</td><td>Same wiring (<a href="#config-halt">example 2</a>)</td></tr>
    <tr><td>Two sensors on one port</td><td>Not supported</td><td><a href="#chaining">Chaining</a> with different addresses</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Interrupt line as a Smoothieware input

The two interrupt lines are ordinary logic outputs, and Smoothieware can watch them as input pins. Smoothieware cannot set the sensor up, though: a second 3.3&nbsp;V controller on the Qwiic socket must enable and threshold the interrupt. Set it up active high (the default) and latched, so the line stays high until that controller reads the interrupt source register. Smoothieware checks Switch inputs 50 times a second and the kill button 5 times a second; an unlatched pulse can be missed.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Wiring with a second controller">
  <svg viewBox="0 0 1080 601" role="img" aria-labelledby="xb-accel-qwiic"><title id="xb-accel-qwiic">Ribbon cable from Smoothieboard V2 Prime socket G_G to I IN, and a Qwiic cable from the board to a separate microcontroller that configures the sensor.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20.0" y="70.0" width="487.2" height="487.2"/><image href="/images/extensions/three-axis-accelerometer/three-axis-accelerometer-assembly-diagram.png" x="680.0" y="150.0" width="176.4" height="176.4"/><g fill="none" stroke-linejoin="round"><path d="M252.8 372.3 L620.0 372.3 L620.0 50.0 L726.2 50.0 L726.2 167.6" stroke="#807f99" stroke-width="14"/><path d="M252.8 372.3 L620.0 372.3 L620.0 50.0 L726.2 50.0 L726.2 167.6" stroke="#ede4f0" stroke-width="9"/><path d="M252.8 372.3 L620.0 372.3 L620.0 50.0 L726.2 50.0 L726.2 167.6" stroke="#b55c59" stroke-width="1.6"/></g><rect x="224.4" y="358.4" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="233.7" cy="379.4" r="2.4" fill="#ffcc33"/><rect x="697.9" y="153.8" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="707.1" cy="174.8" r="2.4" fill="#ffcc33"/><g fill="none" stroke-linecap="round"><path d="M768.2 324.7 V402.1 H888.2" stroke="#151515" stroke-width="11"/><path d="M768.2 324.7 V402.1 H888.2" stroke="#2b2b2b" stroke-width="8"/><path d="M768.2 324.7 V402.1 H888.2" stroke="#5fb3ff" stroke-width="1.4" transform="translate(-2 0)"/><path d="M768.2 324.7 V402.1 H888.2" stroke="#ffcc33" stroke-width="1.4" transform="translate(2 0)"/></g><rect x="754.8" y="318.4" width="26.9" height="17.6" rx="1.5" fill="#e8e8e8" stroke="#6b6b6b" stroke-width="1.2"/><text x="263.6" y="583.2" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Smoothieboard V2 Prime</text><text x="214.8" y="378.3" text-anchor="end" font-size="16" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">G_G</text><text x="768.2" y="354.4" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">3-axis accelerometer board</text><text x="896.2" y="407.1" text-anchor="start" font-size="15" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Qwiic cable to your</text><text x="896.2" y="427.1" text-anchor="start" font-size="15" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">3.3 V microcontroller</text><text x="896.2" y="447.1" text-anchor="start" font-size="15" fill="#b3b3b3" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">(sets up the sensor)</text></svg>
  </div>
  <figcaption>Smoothieware watches the interrupt line through the ribbon; a separate 3.3&nbsp;V controller on the Qwiic cable sets the sensor up. That controller is not drawn.</figcaption>
</figure>
{:/nomarkdown}

One pin can be claimed by one entry only. Use example 1 or example 2 for contact 3 (PH2), not both.

### 1. Pause the job on a knock (Switch) {#config-pause}

<span class="xb-pill xb-p-sig">V2</span>

```ini
[switch]
knock.enable             = true      # watch the accelerometer interrupt
knock.input_pin          = PH2       # contact 3 of G_G, INT1
knock.input_pin_behavior = momentary # follow the line
knock.output_on_command  = M600      # suspend the job when the line goes high
```

`M600` suspends the job and `M601` resumes it (Player module). The name `knock` is your choice. For INT2, use `PF15` (contact 6).

### 2. Halt on a knock (Kill button) {#config-halt}

<span class="xb-pill xb-p-sig">V2</span>

```ini
[kill button]
enable        = true    # halt when the pin reads 0
pin           = PH2!    # INT1 on contact 3; ! inverts, so a high line halts
toggle_enable = false
unkill_enable = false   # clear the halt with M999 or $X
```

The kill button halts when its pin reads 0, so the `!` is needed for an active-high interrupt. Send `M999` or `$X` once the second controller has read the interrupt and the line is low again. Without it the machine halts as soon as it starts, because the line idles low. Do not make the interrupt active low instead: the blue light would then be lit while idle. This replaces any kill button entry you already have; there can be only one.

## Uses {#uses}

### 1. Your own program on another host {#use-own-program}

Connect the board to any 3.3&nbsp;V host with a Qwiic socket, with a Qwiic cable, and leave the Gadgeteer sockets empty. Your program configures the range and data rate and reads the three axes, following the [LIS3DH data sheet](https://assets.smoothieware.org/datasheets/eeb1316fcb8b5a6e/lis3dh.pdf). The board then works on its own, without Smoothieware.

### 2. Knock or crash detection

The wiring in the figure above: the ribbon brings INT1 to Smoothieware, and the second controller on the Qwiic cable sets up a click or motion interrupt. Configure Smoothieware with [example 1](#config-pause) or [example 2](#config-halt). This is not a safety function: the kill button of the machine stays the emergency stop.

### 3. Vibration at two places

Two boards on one port, one on the gantry and one on the bed, read by your own program at addresses 0x18 and 0x19. See [Chaining](#chaining).

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
<svg viewBox="0 0 1000 200" role="img" aria-labelledby="xb-accel-how-t">
<title id="xb-accel-how-t">The sensor digitises acceleration and answers over I2C; its interrupt lines go to contacts 3 and 6 and, through small transistors, to the blue lights.</title>
<rect x="20" y="20" width="200" height="62" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="120" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Motion</text><text x="120" y="67" text-anchor="middle" font-size="12" fill="#b3b3b3">three axes</text>
<path d="M220 51H273" stroke="#b3b3b3" stroke-width="3"/><path d="M273 51l-9 -5v10z" fill="#b3b3b3"/>
<rect x="273" y="20" width="200" height="62" rx="2" fill="#1f2226" stroke="#5fb3ff" stroke-width="1.5"/><text x="373" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">LIS3DH</text><text x="373" y="67" text-anchor="middle" font-size="12" fill="#b3b3b3">measure, compare</text>
<path d="M473 51H527" stroke="#b3b3b3" stroke-width="3"/><path d="M527 51l-9 -5v10z" fill="#b3b3b3"/>
<rect x="527" y="20" width="200" height="62" rx="2" fill="#1f2226" stroke="#5fb3ff" stroke-width="1.5"/><text x="627" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">I2C</text><text x="627" y="67" text-anchor="middle" font-size="12" fill="#b3b3b3">contacts 8, 9, Qwiic</text>
<path d="M727 51H780" stroke="#b3b3b3" stroke-width="3"/><path d="M780 51l-9 -5v10z" fill="#b3b3b3"/>
<rect x="780" y="20" width="200" height="62" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="880" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Your program</text><text x="880" y="67" text-anchor="middle" font-size="12" fill="#b3b3b3">set up, read data</text>
<path d="M373 82V123H527" stroke="#b3b3b3" stroke-width="3" fill="none"/><path d="M527 123l-9 -5v10z" fill="#b3b3b3"/>
<rect x="527" y="104" width="200" height="62" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="627" y="131" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">INT1, INT2</text><text x="627" y="151" text-anchor="middle" font-size="12" fill="#b3b3b3">contacts 3 and 6</text>
<path d="M727 135H780" stroke="#b3b3b3" stroke-width="3"/><path d="M780 135l-9 -5v10z" fill="#b3b3b3"/>
<rect x="780" y="104" width="200" height="62" rx="2" fill="#1f2226" stroke="#58a6ff" stroke-width="1.5"/><text x="880" y="131" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Transistor</text><text x="880" y="151" text-anchor="middle" font-size="12" fill="#b3b3b3">lights the blue light</text>
</svg>
  </div>
  <figcaption>One digital path, and an interrupt path that also lights a blue light.</figcaption>
</figure>
{:/nomarkdown}

The LIS3DH contains the sensing element, converter, registers and comparators. Its chip-select pin is tied high, which selects I2C; its address pin is pulled low by a 4.7&nbsp;k&Omega; resistor, giving 0x18, and JP4 ties it high for 0x19. The two interrupt outputs can signal a tap, a free fall, a threshold or new data, once a program enables them. Each one also drives the gate of a small transistor that lights its blue light, because the data sheet gives no output current for the interrupt pins. The axis directions are drawn in the data sheet; confirm them by tilting the board.

## Lights {#lights}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-green"></span>PWR</th><th><span class="xb-led xb-led-blue"></span>INT1</th><th><span class="xb-led xb-led-blue"></span>INT2</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Left edge, top of the column</td><td>Left edge, middle</td><td>Left edge, bottom of the column</td></tr>
    <tr><td>Lit means</td><td>3.3&nbsp;V is present</td><td>Interrupt 1 is high (active)</td><td>Interrupt 2 is high (active)</td></tr>
    <tr><td>Dark means</td><td>No 3.3&nbsp;V, or JP10 is open</td><td>Interrupt 1 is low or not enabled, or JP11 is open</td><td>Interrupt 2 is low or not enabled, or JP14 is open</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Solder links {#options}

All twelve links are on the underside. Positions below are given as seen from the component side, in the tour orientation.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Solder links">
  <svg viewBox="0 0 1000 218" role="img" aria-labelledby="xb-accel-jp-t"><title id="xb-accel-jp-t">Solder links as delivered: JP3, JP4 and JP6 open; the other nine closed.</title><rect x="20" y="10" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="60" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="100" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="84" y="33" width="20" height="10" fill="#e0b84a"/><text x="94" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP1 · closed</text><text x="94" y="90" text-anchor="middle" font-size="12" fill="#b3b3b3">SDA pull-up</text><rect x="182" y="10" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="222" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="262" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="246" y="33" width="20" height="10" fill="#e0b84a"/><text x="256" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP2 · closed</text><text x="256" y="90" text-anchor="middle" font-size="12" fill="#b3b3b3">SCL pull-up</text><rect x="344" y="10" width="148" height="90" rx="2" fill="#1f2226" stroke="#606060" stroke-width="1"/><rect x="384" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="424" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><text x="418" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP4 · open</text><text x="418" y="90" text-anchor="middle" font-size="12" fill="#b3b3b3">address 0x19</text><rect x="506" y="10" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="546" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="586" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="570" y="33" width="20" height="10" fill="#e0b84a"/><text x="580" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP12 · closed</text><text x="580" y="90" text-anchor="middle" font-size="12" fill="#b3b3b3">INT1 to contact 3</text><rect x="668" y="10" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="708" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="748" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="732" y="33" width="20" height="10" fill="#e0b84a"/><text x="742" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP13 · closed</text><text x="742" y="90" text-anchor="middle" font-size="12" fill="#b3b3b3">INT2 to contact 6</text><rect x="830" y="10" width="148" height="90" rx="2" fill="#1f2226" stroke="#606060" stroke-width="1"/><rect x="870" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="910" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><text x="904" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP3 · open</text><text x="904" y="90" text-anchor="middle" font-size="12" fill="#b3b3b3">contact 3 to CHAIN</text><rect x="20" y="114" width="148" height="90" rx="2" fill="#1f2226" stroke="#606060" stroke-width="1"/><rect x="60" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="100" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><text x="94" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP6 · open</text><text x="94" y="194" text-anchor="middle" font-size="12" fill="#b3b3b3">contact 6 to CHAIN</text><rect x="182" y="114" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="222" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="262" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="246" y="137" width="20" height="10" fill="#e0b84a"/><text x="256" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP8 · closed</text><text x="256" y="194" text-anchor="middle" font-size="12" fill="#b3b3b3">SDA to CHAIN</text><rect x="344" y="114" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="384" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="424" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="408" y="137" width="20" height="10" fill="#e0b84a"/><text x="418" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP9 · closed</text><text x="418" y="194" text-anchor="middle" font-size="12" fill="#b3b3b3">SCL to CHAIN</text><rect x="506" y="114" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="546" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="586" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="570" y="137" width="20" height="10" fill="#e0b84a"/><text x="580" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP10 · closed</text><text x="580" y="194" text-anchor="middle" font-size="12" fill="#b3b3b3">PWR light</text><rect x="668" y="114" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="708" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="748" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="732" y="137" width="20" height="10" fill="#e0b84a"/><text x="742" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP11 · closed</text><text x="742" y="194" text-anchor="middle" font-size="12" fill="#b3b3b3">INT1 light</text><rect x="830" y="114" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="870" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="910" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="894" y="137" width="20" height="10" fill="#e0b84a"/><text x="904" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP14 · closed</text><text x="904" y="194" text-anchor="middle" font-size="12" fill="#b3b3b3">INT2 light</text></svg>
  </div>
  <figcaption>All twelve links as delivered; closed links have a bright outline. A closed link is a thin copper bridge between its pads: cut it with a sharp knife to open the link. Close an open link with a small blob of solder across both pads.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Where (component side up)</th><th>What it does</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>JP1</td><td>Below the pull-ups, left</td><td>Connects the SDA pull-up</td><td>Closed</td></tr>
    <tr><td>JP2</td><td>Below the pull-ups, right</td><td>Connects the SCL pull-up</td><td>Closed</td></tr>
    <tr><td>JP4</td><td>Below the sensor, centre</td><td>Changes the address from 0x18 to 0x19</td><td>Open</td></tr>
    <tr><td>JP12</td><td>Left of the sensor</td><td>Joins INT1 to contact 3</td><td>Closed</td></tr>
    <tr><td>JP13</td><td>Right of the sensor</td><td>Joins INT2 to contact 6</td><td>Closed</td></tr>
    <tr><td>JP3</td><td>Between the sockets, upper left</td><td>Passes contact 3 to CHAIN</td><td>Open</td></tr>
    <tr><td>JP6</td><td>Between the sockets, lower left</td><td>Passes contact 6 to CHAIN</td><td>Open</td></tr>
    <tr><td>JP8</td><td>Between the sockets, upper right</td><td>Passes SDA to CHAIN</td><td>Closed</td></tr>
    <tr><td>JP9</td><td>Between the sockets, lower right</td><td>Passes SCL to CHAIN</td><td>Closed</td></tr>
    <tr><td>JP10</td><td>Behind the PWR light</td><td>Powers the PWR light</td><td>Closed</td></tr>
    <tr><td>JP11</td><td>Behind the INT1 light</td><td>Powers the INT1 light</td><td>Closed</td></tr>
    <tr><td>JP14</td><td>Behind the INT2 light</td><td>Powers the INT2 light</td><td>Closed</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Never close JP3 while JP12 is closed, or JP6 while JP13 is closed: the sensor would then drive a contact that the next board may also drive. Two test pads on the underside, printed INT1 and INT2, carry the interrupt lines for a meter or probe.

{::nomarkdown}
<figure class="xb-fig">
  <img src="/images/extensions/three-axis-accelerometer/populated-bottom.png" alt="Underside of the board, seen from below, with the printed names of the twelve solder links and the two test pads." style="display:block;width:100%;max-width:560px;height:auto;margin:0 auto">
  <figcaption>The underside, rendered from the design files and seen from below: left and right are swapped compared with the tour. The printing &ldquo;SHIPPED: JP3 JP4 JP6 OPEN&rdquo; and &ldquo;LED OFF: CUT&rdquo; is on the board.</figcaption>
</figure>
{:/nomarkdown}

## Chaining {#chaining}

Chaining means plugging a second board into the CHAIN socket of this one, so that both share one controller header. On this board nothing shifts: a signal that leaves on CHAIN leaves on the same contact number it arrived on at I IN. Two rules apply to every chain:

1. Two boards never drive the same contact.
2. A contact used by this board is not free for the next one, unless you move it with the links.

As delivered, CHAIN carries power, ground, SDA, SCL and the free contacts 4, 5 and 7. Contacts 3 and 6 stop here, because this board uses them for its interrupts.

### Example: two accelerometers on G_G

A practical chain is a second accelerometer: board A on the gantry, board B on the bed. Both are on one I2C bus, so they need different addresses, one set of pull-ups and one interrupt contact each.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chaining two boards">
  <svg viewBox="0 0 1080 621" role="img" aria-labelledby="xb-accel-chain"><title id="xb-accel-chain">Two accelerometer boards on one controller port: socket G_G to I IN of board A, CHAIN of board A to I IN of board B.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20.0" y="90.0" width="487.2" height="487.2"/><image href="/images/extensions/three-axis-accelerometer/three-axis-accelerometer-assembly-diagram.png" x="620.0" y="190.0" width="176.4" height="176.4"/><image href="/images/extensions/three-axis-accelerometer/three-axis-accelerometer-assembly-diagram.png" x="860.0" y="190.0" width="176.4" height="176.4"/><g fill="none" stroke-linejoin="round"><path d="M252.8 392.3 L580.0 392.3 L580.0 50.0 L666.2 50.0 L666.2 207.6" stroke="#807f99" stroke-width="14"/><path d="M252.8 392.3 L580.0 392.3 L580.0 50.0 L666.2 50.0 L666.2 207.6" stroke="#ede4f0" stroke-width="9"/><path d="M252.8 392.3 L580.0 392.3 L580.0 50.0 L666.2 50.0 L666.2 207.6" stroke="#b55c59" stroke-width="1.6"/></g><g fill="none" stroke-linejoin="round"><path d="M750.2 207.6 L750.2 130.0 L906.2 130.0 L906.2 207.6" stroke="#807f99" stroke-width="14"/><path d="M750.2 207.6 L750.2 130.0 L906.2 130.0 L906.2 207.6" stroke="#ede4f0" stroke-width="9"/><path d="M750.2 207.6 L750.2 130.0 L906.2 130.0 L906.2 207.6" stroke="#b55c59" stroke-width="1.6"/></g><rect x="224.4" y="378.4" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="233.7" cy="399.4" r="2.4" fill="#ffcc33"/><rect x="637.9" y="193.8" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="647.1" cy="214.8" r="2.4" fill="#ffcc33"/><rect x="721.9" y="193.8" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="731.1" cy="214.8" r="2.4" fill="#ffcc33"/><rect x="877.9" y="193.8" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="887.1" cy="214.8" r="2.4" fill="#ffcc33"/><text x="263.6" y="603.2" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Smoothieboard V2 Prime</text><text x="214.8" y="398.3" text-anchor="end" font-size="16" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">G_G</text><text x="708.2" y="394.4" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Board A, address 0x18</text><text x="948.2" y="394.4" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Board B, address 0x19</text><text x="708.2" y="416.4" text-anchor="middle" font-size="15" fill="#b3b3b3" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">INT1 on contact 3 (PH2)</text><text x="948.2" y="416.4" text-anchor="middle" font-size="15" fill="#b3b3b3" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">INT2 on contact 6 (PF15)</text><text x="632.2" y="181.6" text-anchor="end" font-size="15" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">I IN</text><text x="780.2" y="181.6" text-anchor="start" font-size="15" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">CHAIN</text><text x="936.2" y="181.6" text-anchor="start" font-size="15" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">I IN</text><text x="760.0" y="34.0" text-anchor="middle" font-size="15" fill="#ede4f0" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">G_G to I IN of board A</text><text x="828.2" y="116.0" text-anchor="middle" font-size="15" fill="#ede4f0" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">CHAIN of A to I IN of B</text></svg>
  </div>
  <figcaption>Two accelerometers on header G_G. Change the solder links listed in the table below before connecting board B. All three boards are drawn at the same scale.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Board</th><th>Links to change</th><th>Result</th></tr></thead>
  <tbody>
    <tr><td>A (first)</td><td>Open JP13, close JP6</td><td>INT1 stays on contact 3; contact 6 now passes to board B</td></tr>
    <tr><td>B (second)</td><td>Close JP4, open JP1 and JP2</td><td>Address 0x19, no second set of pull-ups, INT2 on contact 6</td></tr>
  </tbody>
</table></div>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Controller G_G contact</th><th>Prime pin and function</th><th>Board A</th><th>Board B</th></tr></thead>
  <tbody>
    <tr><td>1, 2, 10</td><td>3.3 V, 5 V, ground</td><td>Uses 3.3 V and ground, passes all three</td><td>Uses 3.3 V and ground</td></tr>
    <tr><td>3</td><td>PH2, plain input</td><td>INT1 drives it (JP12 closed); stops at JP3</td><td>Not reached (JP3 of board A is open)</td></tr>
    <tr><td>4, 5, 7</td><td>PH4, PC0, PH3, plain pins</td><td>Passed through, same contacts</td><td>Passed through, same contacts</td></tr>
    <tr><td>6</td><td>PF15, plain input</td><td>Passed to CHAIN contact 6 (JP13 open, JP6 closed)</td><td>INT2 drives it (JP13 closed)</td></tr>
    <tr><td>8, 9</td><td>PF0, PF1, I2C2</td><td>Bus, address 0x18, pull-ups</td><td>Bus, address 0x19, no pull-ups</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The contacts that pass through keep their controller function, because nothing shifts: contacts 8 and 9 stay the I2C bus at every board in the chain. A third board can follow on CHAIN of board B; it gets the bus, power and contacts 4, 5 and 7, and nothing on contacts 3 and 6. Any other I2C board can take board B&rsquo;s place, as long as its address is not 0x18 or 0x19. The Qwiic socket continues the same bus to Qwiic boards; the same address rule applies.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>The PWR light is dark</td><td>No 3.3&nbsp;V on contact 1, ribbon reversed, or JP10 open</td><td>Check that the dots of contact 1 match at both ends; check the controller is on</td></tr>
    <tr><td>No answer at 0x18</td><td>JP4 is closed (address 0x19), SDA and SCL swapped, or no pull-ups</td><td>Try 0x19; check JP1 and JP2 are closed on one board of the bus</td></tr>
    <tr><td>Smoothieware does not react to the sensor</td><td>Smoothieware has no driver; the interrupts are off until a program enables them</td><td>See <a href="#configuration">Configuration</a></td></tr>
    <tr><td>The machine halts as soon as it starts</td><td>Kill button on an interrupt pin without <code>!</code></td><td>Use <code>pin = PH2!</code> (example 2)</td></tr>
    <tr><td>A knock is sometimes missed</td><td>The interrupt is a short pulse</td><td>Latch the interrupt in the sensor set-up</td></tr>
    <tr><td>A blue light is lit all the time</td><td>The interrupt is set up active low, or latched and never read</td><td>Use active high; read the interrupt source register to clear it</td></tr>
    <tr><td>The second board in a chain gets no interrupt</td><td>JP3 and JP6 are open as delivered</td><td>Change the links as in the <a href="#chaining">chaining example</a></td></tr>
    <tr><td>Bus unreliable with several boards</td><td>Several sets of pull-ups, or long cables</td><td>Keep one set of pull-ups; shorten the cables; lower the clock</td></tr>
    <tr><td>Noisy readings</td><td>Loose mounting</td><td>Use all four screws</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/). Say which header the board is on, the state of every link you changed, and what the lights show.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/three-axis-accelerometer/schematic.pdf">Schematic (PDF)</a></td><td>The circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/three-axis-accelerometer/bom.csv">Parts list (CSV)</a></td><td>Every component with its value, footprint and part number where one is chosen, with the Qwiic socket</td></tr>
    <tr><td><a href="/images/extensions/three-axis-accelerometer/bom-header-2.54mm.csv">Parts list, header version (CSV)</a></td><td>The same with a 2.54&nbsp;mm pin header fitted instead of the Qwiic socket</td></tr>
    <tr><td><a href="/images/extensions/three-axis-accelerometer/three-axis-accelerometer-assembly-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page</td></tr>
    <tr><td><a href="/images/extensions/three-axis-accelerometer/populated-top.png">Top render (PNG)</a></td><td>Rendered from the design files, with printing</td></tr>
    <tr><td><a href="/images/extensions/three-axis-accelerometer/populated-bottom.png">Underside render (PNG)</a></td><td>Seen from below, with the link names</td></tr>
    <tr><td><a href="/images/extensions/three-axis-accelerometer/populated-isometric.png">Perspective render (PNG)</a></td><td>An angled view of the board</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

For drilling a mounting plate or designing an enclosure. Positions are hole centres, in millimetres, measured from the top-left corner with the board seen from the component side. The top pair of holes sits 10&nbsp;mm down because the sockets take the top edge.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-accel-mount-t">
  <title id="xb-accel-mount-t">Mounting drawing of the accelerometer board, component side: outline 40 by 40 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#b3b3b3">COMPONENT SIDE · millimetres</text>
  <rect x="310.0" y="78.0" width="340.0" height="340.0" rx="8.5" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/>
  <g stroke="#b3b3b3" stroke-width="1.2" fill="none"><path d="M310.0 56H650.0"/><path d="M310.0 50V62"/><path d="M650.0 50V62"/><path d="M676.0 78.0V418.0"/><path d="M670.0 78.0h12"/><path d="M670.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">40</text>
  <text x="688.0" y="253.0" font-size="15" font-weight="700" fill="#eaeaea">40</text>
  <circle cx="310.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="298.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M252.0 104.0h30" fill="none"/><path d="M286.0 104.0l-8 -4v8z"/><path d="M252.0 104.0v30" fill="none"/><path d="M252.0 138.0l-4 -8h8z"/></g>
  <text x="290.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="248.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="352.5" cy="163.0" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M334.9 163.0h35.2M352.5 145.4v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="338.9" y="196.6" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 10.00</text>
  <circle cx="607.5" cy="163.0" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M589.9 163.0h35.2M607.5 145.4v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="621.1" y="196.6" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">2</tspan>  35.00, 10.00</text>
  <circle cx="352.5" cy="333.0" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M334.9 333.0h35.2M352.5 315.4v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="338.9" y="309.4" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 30.00</text>
  <circle cx="607.5" cy="333.0" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M589.9 333.0h35.2M607.5 315.4v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="621.1" y="309.4" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">4</tspan>  35.00, 30.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#b3b3b3">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 40 × 40&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>35.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>30.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>35.00</td><td>30.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The four smaller holes beside the sockets (1.19&nbsp;mm, at 4.13, 15.87, 24.13 and 35.87&nbsp;mm along the top edge, 3.2&nbsp;mm down) are the sockets&rsquo; locating pegs, not mounting holes. The ribbon plugs fit onto the sockets from above, so leave room over the top edge.

## Appendix: electrical specifications {#electrical}

Every figure is a data sheet value, a calculated value or a simulated value, as the last column says. A dash means the figure does not apply.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply and signal level</td><td>3.3 V, all signals</td><td>1.71 V</td><td>3.3 V</td><td>3.6 V</td><td>LIS3DH data sheet</td></tr>
    <tr><td>5 V on contact 2</td><td>Sockets</td><td>&mdash;</td><td>5 V</td><td>&mdash;</td><td>Not used; passed from I IN to CHAIN</td></tr>
    <tr><td>Sensor current at 50 Hz</td><td>LIS3DH</td><td>&mdash;</td><td>11 &micro;A</td><td>&mdash;</td><td>Data sheet, normal mode</td></tr>
    <tr><td>Pull-up current, both lines low</td><td>3.3 V</td><td>&mdash;</td><td>2.0 mA</td><td>&mdash;</td><td>Calculated, 3.3 k&Omega;</td></tr>
    <tr><td>PWR light current</td><td>3.3 V</td><td>&mdash;</td><td>1.2 mA</td><td>&mdash;</td><td>Calculated, 1 k&Omega;</td></tr>
    <tr><td>Interrupt light current, each while lit</td><td>3.3 V</td><td>&mdash;</td><td>6.0 mA</td><td>&mdash;</td><td>Simulated, worst-case transistor threshold</td></tr>
    <tr><td>Board current, everything lit</td><td>3.3 V</td><td>&mdash;</td><td>&mdash;</td><td>15 mA</td><td>Calculated from the rows above</td></tr>
    <tr><td>I2C clock</td><td>SDA, SCL</td><td>&mdash;</td><td>&mdash;</td><td>400 kHz</td><td>Data sheet, fast mode</td></tr>
    <tr><td>Rise time, one pull-up set, 100 pF</td><td>SDA, SCL</td><td>&mdash;</td><td>280 ns</td><td>300 ns</td><td>Simulated; limit for 400 kHz</td></tr>
    <tr><td>Low level, two pull-up sets</td><td>SDA, SCL</td><td>&mdash;</td><td>0.12 V</td><td>0.4 V</td><td>Simulated</td></tr>
    <tr><td>Operating temperature</td><td>LIS3DH</td><td>&minus;40 &deg;C</td><td>&mdash;</td><td>85 &deg;C</td><td>Data sheet</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These are limits of the parts, not operating conditions.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>LIS3DH supply</td><td>3.3 V rail</td><td>&minus;0.3 to 4.8 V</td></tr>
    <tr><td>LIS3DH control pins</td><td>SDA, SCL, address pin</td><td>&minus;0.3 V to supply + 0.3 V (3.6 V at 3.3 V): no 5 V logic</td></tr>
    <tr><td>LIS3DH, powered</td><td>Shock, any axis</td><td>3000 g for 0.5 ms; 10000 g for 0.1 ms</td></tr>
    <tr><td>Capacitors</td><td>Voltage rating</td><td>10 V and 16 V, used at 3.3 V</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

The I2C bus with 100&nbsp;pF of bus capacitance, and one interrupt light driver, were simulated with ngspice.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Simulated results against limits">
<svg viewBox="0 0 1000 286" role="img" aria-labelledby="xb-accel-sim-t">
<title id="xb-accel-sim-t">Each simulated value (yellow mark) against its allowed range (green band).</title>
<text x="385" y="41" text-anchor="end" font-size="13" fill="#eaeaea">Rise time 30 to 70 %, one pull-up set, 100 pF</text><path d="M400 36H860" stroke="#404040" stroke-width="10" stroke-linecap="round"/><path d="M400.0 36H809.4" stroke="#2f8f5b" stroke-width="10"/><path d="M782.1 23v26" stroke="#ffcc33" stroke-width="4"/><text x="880" y="41" font-size="13" font-weight="700" fill="#ffcc33">280&nbsp;ns</text>
<text x="385" y="93" text-anchor="end" font-size="13" fill="#eaeaea">Rise time with two pull-up sets</text><path d="M400 88H860" stroke="#404040" stroke-width="10" stroke-linecap="round"/><path d="M400.0 88H809.4" stroke="#2f8f5b" stroke-width="10"/><path d="M591.1 75v26" stroke="#ffcc33" stroke-width="4"/><text x="880" y="93" font-size="13" font-weight="700" fill="#ffcc33">140&nbsp;ns</text>
<text x="385" y="145" text-anchor="end" font-size="13" fill="#eaeaea">Low level with two pull-up sets</text><path d="M400 140H860" stroke="#404040" stroke-width="10" stroke-linecap="round"/><path d="M400.0 140H809.4" stroke="#2f8f5b" stroke-width="10"/><path d="M518.7 127v26" stroke="#ffcc33" stroke-width="4"/><text x="880" y="145" font-size="13" font-weight="700" fill="#ffcc33">0.12&nbsp;V</text>
<text x="385" y="197" text-anchor="end" font-size="13" fill="#eaeaea">Blue light current, interrupt high, worst-case transistor</text><path d="M400 192H860" stroke="#404040" stroke-width="10" stroke-linecap="round"/><path d="M420.5 192H809.4" stroke="#2f8f5b" stroke-width="10"/><path d="M644.0 179v26" stroke="#ffcc33" stroke-width="4"/><text x="880" y="197" font-size="13" font-weight="700" fill="#ffcc33">6.0&nbsp;mA</text>
<text x="385" y="249" text-anchor="end" font-size="13" fill="#eaeaea">Leakage through a blue light, interrupt low</text><path d="M400 244H860" stroke="#404040" stroke-width="10" stroke-linecap="round"/><path d="M400.0 244H809.4" stroke="#2f8f5b" stroke-width="10"/><path d="M400.0 231v26" stroke="#ffcc33" stroke-width="4"/><text x="880" y="249" font-size="13" font-weight="700" fill="#ffcc33">2&nbsp;pA</text>
</svg>
  </div>
  <figcaption>Simulated value (yellow) against the limit used for it (green). Each bar has its own scale.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Result</th><th>Simulated value</th><th>Limit</th><th>Outcome</th></tr></thead>
  <tbody>
    <tr><td>Rise time 30 to 70 %, one pull-up set, 100 pF</td><td>280&nbsp;ns</td><td>at most 300&nbsp;ns</td><td>Within</td></tr>
    <tr><td>Rise time with two pull-up sets</td><td>140&nbsp;ns</td><td>at most 300&nbsp;ns</td><td>Within</td></tr>
    <tr><td>Low level with two pull-up sets</td><td>0.12&nbsp;V</td><td>at most 0.4&nbsp;V</td><td>Within</td></tr>
    <tr><td>Blue light current, interrupt high, worst-case transistor</td><td>6.0&nbsp;mA</td><td>0.5 to 10&nbsp;mA</td><td>Within</td></tr>
    <tr><td>Leakage through a blue light, interrupt low</td><td>2&nbsp;pA</td><td>at most 1&nbsp;&micro;A</td><td>Within</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated: the sensor itself, vibration response and mounting, real bus capacitance and cable crosstalk, and the brightness of the blue lights.

## Appendix: datasheet {#datasheets}

The first page of the sensor data sheet, a distributor copy of the ST document. Click the page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="https://assets.smoothieware.org/datasheets/eeb1316fcb8b5a6e/lis3dh.pdf"><img src="https://assets.smoothieware.org/images/extensions/three-axis-accelerometer/datasheets/lis3dh-page1.png" alt="First page of the LIS3DH three-axis accelerometer datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/eeb1316fcb8b5a6e/lis3dh.pdf">LIS3DH three-axis accelerometer</a> — STMicroelectronics, 42 pages.</figcaption>
</figure>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
