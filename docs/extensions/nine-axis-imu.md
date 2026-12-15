---
layout: default
title: "9-axis IMU"
description: "A Bosch BNO055 orientation sensor on a Gadgeteer I2C socket with Qwiic: pinout, wiring, addresses, lights, solder links, chaining, limits and files."
permalink: /extensions/nine-axis-imu
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Sensors and inputs</p>
    <span id="nine-axis-imu"></span>
    <p class="xb-lead">Know which way a part of your machine points: the sensor combines an accelerometer, a gyroscope and a magnetometer into tilt and heading. One ribbon cable from an I2C header, or a Qwiic cable, connects it. Smoothieware has no driver for it, so reading it needs your own program.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/nine-axis-imu/nine-axis-imu-assembly-diagram.png" alt="Top view of the 9-axis IMU board: two ten-contact sockets side by side on the top edge, the small square sensor in the middle, two lights at the bottom left, and a Qwiic connector with four header pads on the bottom edge.">
    <figcaption>Top view, drawn from the board&rsquo;s design files. This is a drawing, not a photograph.</figcaption>
  </figure>
</div>
<div class="xb-stats">
  <div class="xb-stat"><b>9 axes</b><span>Bosch BNO055, with fusion</span></div>
  <div class="xb-stat"><b>100 Hz</b><span>orientation output</span></div>
  <div class="xb-stat"><b>0x28 / 0x29</b><span>I2C address</span></div>
  <div class="xb-stat"><b>2 lights</b><span>power, interrupt</span></div>
  <div class="xb-stat"><b>3.3 V</b><span>supply and logic only</span></div>
  <div class="xb-stat"><b>40 &times; 30</b><span>millimetres, four M3 holes</span></div>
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
    <tr><td>Purpose</td><td>Measuring tilt, heading or rotation of a machine part, a pendant or a probe. Not a safety sensor</td></tr>
    <tr><td>Sensor</td><td>Bosch Sensortec <a href="https://assets.smoothieware.org/datasheets/5bab02a74fb63c26/bno055.pdf">BNO055</a>: accelerometer &plusmn;2 to 16&nbsp;g, gyroscope &plusmn;125 to 2000&nbsp;&deg;/s, magnetometer &plusmn;1300&nbsp;&micro;T (&plusmn;2500&nbsp;&micro;T on the vertical axis), and a processor that outputs orientation as Euler angles or quaternions at 100&nbsp;Hz</td></tr>
    <tr><td>Interface</td><td>I2C up to 400&nbsp;kHz, with clock stretching; address 0x28, or 0x29 with JP4 closed. Interrupt output on contact 3, reset input on contact 6</td></tr>
    <tr><td>Lights</td><td>Green PWR and blue INT; each can be switched off with a solder link</td></tr>
    <tr><td>Supply</td><td>3.3&nbsp;V only, on power and every signal; at most about 22&nbsp;mA with the INT light lit (calculated). 5&nbsp;V is passed to the chain socket and not used</td></tr>
    <tr><td>Pull-ups</td><td>3.3&nbsp;k&Omega; on SDA and SCL, removable with JP1 and JP2</td></tr>
    <tr><td>Connectors</td><td>Two Gadgeteer type I sockets (Samtec SHF-105, 1.27&nbsp;mm pitch) side by side on the top edge; Qwiic socket and pads for a 2.54&nbsp;mm four-pin header on the bottom edge</td></tr>
    <tr><td>Size</td><td>40 &times; 30&nbsp;mm, four M3 holes on a 30 &times; 10&nbsp;mm pattern</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> header G_G or G_B electrically; no firmware driver</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side, sockets at the top. The eleven solder links and the two test pads are on the underside; they are shown under [Solder links](#options).

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/nine-axis-imu/nine-axis-imu-assembly-diagram.png" alt="Top view of the 9-axis IMU board with 12 numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:26.1%;top:13.1%">1<span class="xb-pop"><b>Input socket I IN</b> — Takes the ribbon cable from the controller: power, I2C on contacts 8 and 9, the interrupt on contact 3 and the reset on contact 6.<i>Contact 1 is at the small triangle, bottom left of the socket.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:73.8%;top:13.1%">2<span class="xb-pop"><b>Chain socket CHAIN</b> — Passes power, I2C and contacts 4, 5 and 7 to a next board, contact for contact.<i>Contacts 3 and 6 stop here as delivered.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:50.0%;top:48.4%">3<span class="xb-pop"><b>Orientation sensor</b> — The Bosch BNO055 measures how the board is turned, so fasten the board to the part you want to follow.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:37.1%;top:48.4%">4<span class="xb-pop"><b>Supply capacitors</b> — Keep the sensor&rsquo;s 3.3&nbsp;V supply steady, with the values its data sheet asks for.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:59.0%;top:48.4%">5<span class="xb-pop"><b>Set-up resistors</b> — Set address 0x28, keep the sensor out of its boot loader, and hold the reset line high.</span></a>
      <a class="xb-mk" href="#tour-6" style="left:50.0%;top:71.2%">6<span class="xb-pop"><b>Bus pull-ups</b> — 3.3&nbsp;k&Omega; resistors that hold SDA and SCL high.<i>Keep one set per bus: open JP1 and JP2 on any added board.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-7" style="left:7.1%;top:81.2%">7<span class="xb-pop"><b>Power light PWR</b> — Green, lit while 3.3&nbsp;V is present.</span></a>
      <a class="xb-mk xb-pl" href="#tour-8" style="left:7.1%;top:90.0%">8<span class="xb-pop"><b>Interrupt light INT</b> — Blue, lit while the sensor holds its interrupt line high.<i>It stays dark until a program enables an interrupt.</i></span></a>
      <a class="xb-mk" href="#tour-9" style="left:30.0%;top:85.6%">9<span class="xb-pop"><b>Light driver</b> — A small transistor lights the blue light, so the interrupt line carries no light current.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:50.0%;top:86.2%">10<span class="xb-pop"><b>Qwiic socket</b> — The same I2C bus and 3.3&nbsp;V on a four-way Qwiic cable.</span></a>
      <a class="xb-mk" href="#tour-11" style="left:73.0%;top:88.6%">11<span class="xb-pop"><b>Header pads G 3V DA CL</b> — The same four signals for a 2.54&nbsp;mm pin header or soldered wires.<i>No header is fitted as delivered.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-12" style="left:14.3%;top:34.4%">12<span class="xb-pop"><b>Mounting hole</b> — One of four M3 holes. Use all four: the sensor reports the movement of whatever holds it.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Input socket I IN</b> — Takes the ribbon cable from the controller: power, I2C on contacts 8 and 9, the interrupt on contact 3 and the reset on contact 6.<small>Contact 1 is at the small triangle, bottom left of the socket.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket CHAIN</b> — Passes power, I2C and contacts 4, 5 and 7 to a next board, contact for contact.<small>Contacts 3 and 6 stop here as delivered.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Orientation sensor</b> — The Bosch <a href="https://assets.smoothieware.org/datasheets/5bab02a74fb63c26/bno055.pdf">BNO055</a> measures how the board is turned, so fasten the board to the part you want to follow.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Supply capacitors</b> — Keep the sensor&rsquo;s 3.3&nbsp;V supply steady, with the values its data sheet asks for.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Set-up resistors</b> — Set address 0x28, keep the sensor out of its boot loader, and hold the reset line high.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Bus pull-ups</b> — 3.3&nbsp;k&Omega; resistors that hold SDA and SCL high.<small>Keep one set per bus: open JP1 and JP2 on any added board.</small></div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Power light PWR</b> — Green, lit while 3.3&nbsp;V is present.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Interrupt light INT</b> — Blue, lit while the sensor holds its interrupt line high.<small>It stays dark until a program enables an interrupt.</small></div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Light driver</b> — A small transistor lights the blue light, so the interrupt line carries no light current.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Qwiic socket</b> — The same I2C bus and 3.3&nbsp;V on a four-way Qwiic cable.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Header pads G 3V DA CL</b> — The same four signals for a 2.54&nbsp;mm pin header or soldered wires.<small>No header is fitted as delivered.</small></div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Mounting hole</b> — One of four M3 holes. Use all four: the sensor reports the movement of whatever holds it.</div></li>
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
    <tr><td>3</td><td><span class="xb-pill xb-p-stat">INT</span></td><td>Interrupt output of the sensor, through JP12</td><td>PH2</td><td>PD9</td></tr>
    <tr><td>4, 5, 7</td><td><span class="xb-pill xb-p-sig">free</span></td><td>Not used, passed to CHAIN</td><td>PH4, PC0, PH3</td><td>PB9, PH14, PK1</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">RESET</span></td><td>Reset input of the sensor, active low, through JP13; held high on the board</td><td>PF15</td><td>PK0</td></tr>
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

The Qwiic socket, the header pads and contacts 1, 8, 9 and 10 of both sockets are one bus and one 3.3&nbsp;V supply. Power the board from one place only: with the ribbon cable plugged in, a Qwiic cable would join the controller&rsquo;s 3.3&nbsp;V to the other device&rsquo;s 3.3&nbsp;V.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>A 3.3&nbsp;V I2C port</b><span>Smoothieboard V2 Prime header G_G, or any 3.3&nbsp;V Qwiic host.</span></div>
  <div class="xb-card"><b>A cable</b><span>Ten-way 1.27&nbsp;mm ribbon with a plug at each end, or a four-way Qwiic cable.</span></div>
  <div class="xb-card"><b>Four M3 screws</b><span>With spacers, to fasten the board to the part you want to follow.</span></div>
  <div class="xb-card"><b>A program that reads it</b><span>Smoothieware has none; see <a href="#configuration">Configuration</a>.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Wiring from the controller">
  <svg viewBox="0 0 900 601" role="img" aria-labelledby="xb-imu-wire"><title id="xb-imu-wire">Wiring: one ten-way ribbon cable from Smoothieboard V2 Prime socket G_G to the 9-axis IMU board socket marked I IN.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20.0" y="70.0" width="487.2" height="487.2"/><image href="/images/extensions/nine-axis-imu/nine-axis-imu-assembly-diagram.png" x="680.0" y="150.0" width="176.4" height="134.4"/><g fill="none" stroke-linejoin="round"><path d="M252.8 372.3 L620.0 372.3 L620.0 50.0 L726.2 50.0 L726.2 167.6" stroke="#807f99" stroke-width="14"/><path d="M252.8 372.3 L620.0 372.3 L620.0 50.0 L726.2 50.0 L726.2 167.6" stroke="#ede4f0" stroke-width="9"/><path d="M252.8 372.3 L620.0 372.3 L620.0 50.0 L726.2 50.0 L726.2 167.6" stroke="#b55c59" stroke-width="1.6"/></g><rect x="224.4" y="358.4" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="233.7" cy="379.4" r="2.4" fill="#ffcc33"/><rect x="697.9" y="153.8" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="707.1" cy="174.8" r="2.4" fill="#ffcc33"/><text x="263.6" y="583.2" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Smoothieboard V2 Prime</text><text x="214.8" y="378.3" text-anchor="end" font-size="16" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">G_G</text><text x="768.2" y="312.4" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">9-axis IMU board</text><text x="760.2" y="141.6" text-anchor="start" font-size="16" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">I IN</text><text x="673.1" y="34.0" text-anchor="middle" font-size="16" fill="#ede4f0" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">10-way ribbon, G_G to I IN</text></svg>
  </div>
  <figcaption>One ribbon cable carries 3.3&nbsp;V, ground, I2C, the interrupt and the reset line. The yellow dots mark contact 1; they must match at both ends. Both boards are drawn at the same scale.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Mount the board</h3>
    <p>Fasten the board with four M3 screws to the part you want to follow, so they move together. Keep it away from motors, magnets and steel if you want a compass heading. Write down which way the board faces.</p>
  </li>
  <li class="xb-step">
    <h3>Connect with the power off</h3>
    <p>Run the ribbon from header G_G to I IN. The dot of contact 1 must match at both ends. Leave the Qwiic socket empty.</p>
  </li>
  <li class="xb-step">
    <h3>Power on</h3>
    <p>Switch the controller on.</p>
    <p class="xb-expect">The green PWR light is on. The blue INT light stays dark.</p>
  </li>
  <li class="xb-step">
    <h3>Find the device</h3>
    <p>With your own program or an I2C tool on a host that can drive the bus, wait at least 400&nbsp;ms after power-on, then read register 0x00 (CHIP_ID) at address 0x28.</p>
    <p class="xb-expect">By the <a href="https://assets.smoothieware.org/datasheets/5bab02a74fb63c26/bno055.pdf">BNO055 data sheet</a>, it reads 0xA0.</p>
  </li>
</ol>
{:/nomarkdown}

Smoothieware itself cannot do the last step: it has no command that reads an I2C device. The sensor starts in its configuration mode with fusion off and every interrupt disabled (data sheet register defaults), so it reports no orientation until a program selects a fusion mode.

## Configuration {#configuration}

There is nothing to add to `config.ini` to read this sensor. This was checked in the SmoothieV2 and Smoothieware V1 source: neither has a module for this sensor (the name BNO055 appears nowhere) or for any I2C sensor. SmoothieV2 contains a low-level I2C driver (channel 0 is PF0/PF1 on header G_G, channel 1 is PH8/PA8 on G_B), but only its self-test uses it, so Smoothieware never drives SDA or SCL. Smoothieboard V1 has no Gadgeteer socket.

What Smoothieware can do is use the two plain lines: watch the interrupt on contact 3, and drive the reset on contact 6.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Smoothieware</th><th>What works</th></tr></thead>
  <tbody>
    <tr><td>Read tilt, heading or rotation</td><td>Not supported</td><td>Your own program on another host (<a href="#use-own-program">use 1</a>)</td></tr>
    <tr><td>Pause the job when the part moves or tilts</td><td>Switch module, input only</td><td>Interrupt line to Smoothieware, sensor set up by a second controller (<a href="#config-pause">example 1</a>)</td></tr>
    <tr><td>Halt the machine on a shock</td><td>Kill button module, input only</td><td>Same wiring (<a href="#config-halt">example 2</a>)</td></tr>
    <tr><td>Restart the sensor</td><td>Switch module, output</td><td>Reset line on contact 6 (<a href="#config-reset">example 3</a>)</td></tr>
    <tr><td>Two sensors on one port</td><td>Not supported</td><td><a href="#chaining">Chaining</a> with different addresses</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Interrupt line as a Smoothieware input

The interrupt is an ordinary logic output, and Smoothieware can watch it as an input pin. Smoothieware cannot set the sensor up, though: a second 3.3&nbsp;V controller must enable an interrupt (registers INT_MSK and INT_EN on register page 1, both 0x00 at reset) and set its threshold. The sensor then raises the line and holds it high until that controller sets RST_INT in register SYS_TRIGGER, so Smoothieware, which checks Switch inputs 50 times a second and the kill button 5 times a second, does not miss it. Smoothieware never uses the I2C bus, so the second controller is the only one talking to the sensor.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Wiring with a second controller">
  <svg viewBox="0 0 1080 601" role="img" aria-labelledby="xb-imu-second"><title id="xb-imu-second">Ribbon cable from Smoothieboard V2 Prime socket G_G to I IN, and three wires from the header pads G, DA and CL of the board to a separate microcontroller that sets the sensor up. The 3V pad is left unconnected.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20.0" y="70.0" width="487.2" height="487.2"/><image href="/images/extensions/nine-axis-imu/nine-axis-imu-assembly-diagram.png" x="680.0" y="150.0" width="176.4" height="134.4"/><g fill="none" stroke-linejoin="round"><path d="M252.8 372.3 L620.0 372.3 L620.0 50.0 L726.2 50.0 L726.2 167.6" stroke="#807f99" stroke-width="14"/><path d="M252.8 372.3 L620.0 372.3 L620.0 50.0 L726.2 50.0 L726.2 167.6" stroke="#ede4f0" stroke-width="9"/><path d="M252.8 372.3 L620.0 372.3 L620.0 50.0 L726.2 50.0 L726.2 167.6" stroke="#b55c59" stroke-width="1.6"/></g><rect x="224.4" y="358.4" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="233.7" cy="379.4" r="2.4" fill="#ffcc33"/><rect x="697.9" y="153.8" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="707.1" cy="174.8" r="2.4" fill="#ffcc33"/><g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M792.8 269.1 V350 H900" stroke="#eaeaea" stroke-width="6"/><path d="M792.8 269.1 V350 H900" stroke="#151515" stroke-width="3.5"/><path d="M814.1 269.1 V340 H900" stroke="#151515" stroke-width="6"/><path d="M814.1 269.1 V340 H900" stroke="#5fb3ff" stroke-width="3.5"/><path d="M824.8 269.1 V330 H900" stroke="#151515" stroke-width="6"/><path d="M824.8 269.1 V330 H900" stroke="#ffcc33" stroke-width="3.5"/></g><g fill="#ffcc33"><circle cx="792.8" cy="269.1" r="3.2"/><circle cx="814.1" cy="269.1" r="3.2"/><circle cx="824.8" cy="269.1" r="3.2"/></g><text x="263.6" y="583.2" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Smoothieboard V2 Prime</text><text x="214.8" y="378.3" text-anchor="end" font-size="16" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">G_G</text><text x="768.2" y="385.0" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">9-axis IMU board</text><text x="908.0" y="325.0" text-anchor="start" font-size="15" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">CL, DA, G to your</text><text x="908.0" y="345.0" text-anchor="start" font-size="15" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">3.3 V microcontroller</text><text x="908.0" y="365.0" text-anchor="start" font-size="15" fill="#b3b3b3" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">(sets the sensor up)</text><text x="760.2" y="141.6" text-anchor="start" font-size="16" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">I IN</text></svg>
  </div>
  <figcaption>Smoothieware watches the interrupt line through the ribbon; a separate 3.3&nbsp;V controller, wired to the header pads G, DA and CL, sets the sensor up. Leave the 3V pad unconnected, because the ribbon already powers the board; for the same reason, do not use a Qwiic cable here. That controller is not drawn.</figcaption>
</figure>
{:/nomarkdown}

One pin can be claimed by one entry only. Use example 1 or example 2 for contact 3 (PH2), not both.

### 1. Pause the job when the part moves (Switch) {#config-pause}

<span class="xb-pill xb-p-sig">V2</span>

```ini
[switch]
imu_int.enable             = true      # watch the IMU interrupt
imu_int.input_pin          = PH2v      # contact 3 of G_G; v = pull-down, like the board
imu_int.input_pin_behavior = momentary # follow the line
imu_int.output_on_command  = M600      # suspend the job when the line goes high
```

`M600` suspends the job and `M601` resumes it (Player module). The name `imu_int` is your choice. Smoothieware gives input pins a pull-up unless the pin name ends in `v` (pull-down) or `-` (none); the board already pulls the line low with 100&nbsp;k&Omega;, so a pull-down keeps the line low when JP12 is open or the board is unplugged. Clear the interrupt from the second controller before resuming, or the line stays high.

### 2. Halt on a shock (Kill button) {#config-halt}

<span class="xb-pill xb-p-sig">V2</span>

```ini
[kill button]
enable        = true    # halt when the pin reads 0
pin           = PH2!v   # interrupt on contact 3; ! inverts, so a high line halts
toggle_enable = false
unkill_enable = false   # clear the halt with M999 or $X
```

The kill button halts when its pin reads 0, so the `!` is needed for this active-high interrupt. Send `M999` or `$X` once the second controller has cleared the interrupt and the line is low again. This replaces any kill button entry you already have; there can be only one.

### 3. Restart the sensor (Switch output) {#config-reset}

<span class="xb-pill xb-p-sig">V2</span>

```ini
[switch]
imu_reset.enable            = true
imu_reset.input_on_command  = M1110   # hold the sensor in reset
imu_reset.input_off_command = M1111   # let it start again
imu_reset.output_pin        = PF15o!  # contact 6; o = open drain, ! = "on" pulls the line low
imu_reset.output_type       = digital
imu_reset.startup_state     = false   # released at start-up
```

Send `M1110` and then `M1111` to restart the sensor, for example after your program loses contact with it. In the console, `switch imu_reset` shows the state. The sensor needs 650&nbsp;ms after the reset before it answers again. The codes M1110 and M1111 are free in SmoothieV2; any unused code works. The board holds the reset line high with 10&nbsp;k&Omega;, so the sensor also runs with no entry at all.

## Uses {#uses}

Most uses of an orientation sensor need a program that reads it, which Smoothieware does not have; that is why there are only three here.

### 1. Your own program on another host {#use-own-program}

Connect the board to any 3.3&nbsp;V host with a Qwiic socket, with a Qwiic cable, and leave the Gadgeteer sockets empty. Your program selects a fusion mode and reads heading, roll and pitch, following the [BNO055 data sheet](https://assets.smoothieware.org/datasheets/5bab02a74fb63c26/bno055.pdf). The board then works on its own, without Smoothieware. Your host&rsquo;s I2C must allow clock stretching, which the sensor uses.

### 2. Motion or shock alarm

The wiring in the figure above: the ribbon brings the interrupt to Smoothieware, and the second controller sets up an any-motion, no-motion or high-g interrupt. Configure Smoothieware with [example 1](#config-pause) or [example 2](#config-halt). This is not a safety function: the kill button of the machine stays the emergency stop.

### 3. Two orientations on one port

Two boards on one port, for example one on a rotary axis and one on the frame, read by your own program at addresses 0x28 and 0x29. See [Chaining](#chaining). A [VL53L1X distance sensor](/extensions/vl53l1x-distance-sensor) can share the port the same way.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
<svg viewBox="0 0 1000 200" role="img" aria-labelledby="xb-imu-how-t">
<title id="xb-imu-how-t">The sensor measures motion and magnetic field, fuses them into orientation and answers over I2C; its interrupt goes to contact 3 and, through a small transistor, to the blue light.</title>
<rect x="20" y="20" width="200" height="62" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="120" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Motion, field</text><text x="120" y="67" text-anchor="middle" font-size="12" fill="#b3b3b3">nine axes</text>
<path d="M220 51H273" stroke="#b3b3b3" stroke-width="3"/><path d="M273 51l-9 -5v10z" fill="#b3b3b3"/>
<rect x="273" y="20" width="200" height="62" rx="2" fill="#1f2226" stroke="#5fb3ff" stroke-width="1.5"/><text x="373" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">BNO055</text><text x="373" y="67" text-anchor="middle" font-size="12" fill="#b3b3b3">measure, fuse</text>
<path d="M473 51H527" stroke="#b3b3b3" stroke-width="3"/><path d="M527 51l-9 -5v10z" fill="#b3b3b3"/>
<rect x="527" y="20" width="200" height="62" rx="2" fill="#1f2226" stroke="#5fb3ff" stroke-width="1.5"/><text x="627" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">I2C</text><text x="627" y="67" text-anchor="middle" font-size="12" fill="#b3b3b3">contacts 8, 9, Qwiic</text>
<path d="M727 51H780" stroke="#b3b3b3" stroke-width="3"/><path d="M780 51l-9 -5v10z" fill="#b3b3b3"/>
<rect x="780" y="20" width="200" height="62" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="880" y="47" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Your program</text><text x="880" y="67" text-anchor="middle" font-size="12" fill="#b3b3b3">set up, read angles</text>
<path d="M373 82V123H527" stroke="#b3b3b3" stroke-width="3" fill="none"/><path d="M527 123l-9 -5v10z" fill="#b3b3b3"/>
<rect x="527" y="104" width="200" height="62" rx="2" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="627" y="131" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">INT</text><text x="627" y="151" text-anchor="middle" font-size="12" fill="#b3b3b3">contact 3</text>
<path d="M727 135H780" stroke="#b3b3b3" stroke-width="3"/><path d="M780 135l-9 -5v10z" fill="#b3b3b3"/>
<rect x="780" y="104" width="200" height="62" rx="2" fill="#1f2226" stroke="#58a6ff" stroke-width="1.5"/><text x="880" y="131" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">Transistor</text><text x="880" y="151" text-anchor="middle" font-size="12" fill="#b3b3b3">lights the blue light</text>
</svg>
  </div>
  <figcaption>One digital path, and an interrupt path that also lights the blue light.</figcaption>
</figure>
{:/nomarkdown}

The BNO055 contains the three sensors and a small processor that combines them into orientation. Its two protocol-select pins are grounded, which selects I2C. Its address pin is pulled low by a 10&nbsp;k&Omega; resistor, giving 0x28, and JP4 ties it high for 0x29. A second 10&nbsp;k&Omega; resistor keeps its boot-loader pin high, so it always starts normally, and a third holds its reset pin high; pulling contact 6 low for more than 20&nbsp;ns restarts it. The interrupt output also drives the gate of a small transistor that lights the blue light, so the light draws nothing from the sensor; a 100&nbsp;k&Omega; resistor keeps that line low when nothing drives it. The axis directions are drawn in the data sheet; confirm them by turning the board.

## Lights {#lights}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-green"></span>PWR</th><th><span class="xb-led xb-led-blue"></span>INT</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Bottom left, upper of the two</td><td>Bottom left, lower of the two</td></tr>
    <tr><td>Lit means</td><td>3.3&nbsp;V is present</td><td>The sensor holds its interrupt line high: an enabled interrupt happened and has not been cleared</td></tr>
    <tr><td>Dark means</td><td>No 3.3&nbsp;V, or JP10 is open</td><td>No interrupt, interrupts not enabled, or JP11 is open</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Solder links {#options}

All eleven links are on the underside. Positions below are given as seen from the component side, in the tour orientation.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Solder links">
  <svg viewBox="0 0 1000 218" role="img" aria-labelledby="xb-imu-jp-t"><title id="xb-imu-jp-t">Solder links as delivered: JP3, JP4 and JP6 open; the other eight closed.</title><rect x="20" y="10" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="60" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="100" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="84" y="33" width="20" height="10" fill="#e0b84a"/><text x="94" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP1 · closed</text><text x="94" y="90" text-anchor="middle" font-size="12" fill="#b3b3b3">SDA pull-up</text><rect x="182" y="10" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="222" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="262" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="246" y="33" width="20" height="10" fill="#e0b84a"/><text x="256" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP2 · closed</text><text x="256" y="90" text-anchor="middle" font-size="12" fill="#b3b3b3">SCL pull-up</text><rect x="344" y="10" width="148" height="90" rx="2" fill="#1f2226" stroke="#606060" stroke-width="1"/><rect x="384" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="424" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><text x="418" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP4 · open</text><text x="418" y="90" text-anchor="middle" font-size="12" fill="#b3b3b3">address 0x29</text><rect x="506" y="10" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="546" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="586" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="570" y="33" width="20" height="10" fill="#e0b84a"/><text x="580" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP12 · closed</text><text x="580" y="90" text-anchor="middle" font-size="12" fill="#b3b3b3">INT to contact 3</text><rect x="668" y="10" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="708" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="748" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="732" y="33" width="20" height="10" fill="#e0b84a"/><text x="742" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP13 · closed</text><text x="742" y="90" text-anchor="middle" font-size="12" fill="#b3b3b3">RESET to contact 6</text><rect x="830" y="10" width="148" height="90" rx="2" fill="#1f2226" stroke="#606060" stroke-width="1"/><rect x="870" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="910" y="24" width="28" height="28" rx="6" fill="#e0b84a"/><text x="904" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP3 · open</text><text x="904" y="90" text-anchor="middle" font-size="12" fill="#b3b3b3">contact 3 to CHAIN</text><rect x="20" y="114" width="148" height="90" rx="2" fill="#1f2226" stroke="#606060" stroke-width="1"/><rect x="60" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="100" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><text x="94" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP6 · open</text><text x="94" y="194" text-anchor="middle" font-size="12" fill="#b3b3b3">contact 6 to CHAIN</text><rect x="182" y="114" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="222" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="262" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="246" y="137" width="20" height="10" fill="#e0b84a"/><text x="256" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP8 · closed</text><text x="256" y="194" text-anchor="middle" font-size="12" fill="#b3b3b3">SDA to CHAIN</text><rect x="344" y="114" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="384" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="424" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="408" y="137" width="20" height="10" fill="#e0b84a"/><text x="418" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP9 · closed</text><text x="418" y="194" text-anchor="middle" font-size="12" fill="#b3b3b3">SCL to CHAIN</text><rect x="506" y="114" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="546" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="586" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="570" y="137" width="20" height="10" fill="#e0b84a"/><text x="580" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP10 · closed</text><text x="580" y="194" text-anchor="middle" font-size="12" fill="#b3b3b3">PWR light</text><rect x="668" y="114" width="148" height="90" rx="2" fill="#1f2226" stroke="#eaeaea" stroke-width="1.5"/><rect x="708" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="748" y="128" width="28" height="28" rx="6" fill="#e0b84a"/><rect x="732" y="137" width="20" height="10" fill="#e0b84a"/><text x="742" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">JP11 · closed</text><text x="742" y="194" text-anchor="middle" font-size="12" fill="#b3b3b3">INT light</text></svg>
  </div>
  <figcaption>All eleven links as delivered; closed links have a bright outline. A closed link is a thin copper bridge between its pads: cut it with a sharp knife to open the link. Close an open link with a small blob of solder across both pads. The printing &ldquo;SHIPPED OPEN: JP3 JP4 JP6&rdquo; and &ldquo;LED OFF: CUT&rdquo; is on the underside.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Where (component side up)</th><th>What it does</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>JP1</td><td>Below the pull-ups, left</td><td>Connects the SDA pull-up</td><td>Closed</td></tr>
    <tr><td>JP2</td><td>Below the pull-ups, right</td><td>Connects the SCL pull-up</td><td>Closed</td></tr>
    <tr><td>JP4</td><td>Right of the sensor</td><td>Changes the address from 0x28 to 0x29</td><td>Open</td></tr>
    <tr><td>JP12</td><td>Below the sensor, right</td><td>Joins the interrupt to contact 3</td><td>Closed</td></tr>
    <tr><td>JP13</td><td>Below the sensor, centre</td><td>Joins the reset to contact 6</td><td>Closed</td></tr>
    <tr><td>JP3</td><td>Row just below the sockets, first from the left</td><td>Passes contact 3 to CHAIN</td><td>Open</td></tr>
    <tr><td>JP6</td><td>Row just below the sockets, second</td><td>Passes contact 6 to CHAIN</td><td>Open</td></tr>
    <tr><td>JP8</td><td>Row just below the sockets, third</td><td>Passes SDA to CHAIN</td><td>Closed</td></tr>
    <tr><td>JP9</td><td>Row just below the sockets, fourth</td><td>Passes SCL to CHAIN</td><td>Closed</td></tr>
    <tr><td>JP10</td><td>Behind the PWR light</td><td>Powers the PWR light</td><td>Closed</td></tr>
    <tr><td>JP11</td><td>Behind the INT light</td><td>Powers the INT light</td><td>Closed</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Never close JP3 while JP12 is closed: the sensor would then drive a contact that the next board may also drive. Closing JP6 with JP13 closed is allowed, because a reset line has no driver on the board: the controller then restarts both boards together. Two test pads on the underside, printed INT and RESET, carry those lines for a meter or probe.

## Chaining {#chaining}

Chaining means plugging a second board into the CHAIN socket of this one, so that both share one controller header. On this board nothing shifts: a signal that leaves on CHAIN leaves on the same contact number it arrived on at I IN. Two rules apply to every chain:

1. Two boards never drive the same contact.
2. A contact used by this board is not free for the next one, unless you move it with the links. An input that no board drives, such as the reset line, may be shared.

As delivered, CHAIN carries power, ground, SDA, SCL and the free contacts 4, 5 and 7. Contacts 3 and 6 stop here, because this board uses them for its interrupt and reset.

### Example: two IMUs on G_G

A practical chain is a second IMU: board A on a rotary axis, board B on the frame as a reference. Both are on one I2C bus, so they need different addresses and one set of pull-ups. In this example the interrupt of board A reaches the controller, and one reset line restarts both.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Chaining two boards">
  <svg viewBox="0 0 1080 621" role="img" aria-labelledby="xb-imu-chain"><title id="xb-imu-chain">Two 9-axis IMU boards on one controller port: socket G_G to I IN of board A, CHAIN of board A to I IN of board B.</title><image href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" x="20.0" y="90.0" width="487.2" height="487.2"/><image href="/images/extensions/nine-axis-imu/nine-axis-imu-assembly-diagram.png" x="620.0" y="190.0" width="176.4" height="134.4"/><image href="/images/extensions/nine-axis-imu/nine-axis-imu-assembly-diagram.png" x="860.0" y="190.0" width="176.4" height="134.4"/><g fill="none" stroke-linejoin="round"><path d="M252.8 392.3 L580.0 392.3 L580.0 50.0 L666.2 50.0 L666.2 207.6" stroke="#807f99" stroke-width="14"/><path d="M252.8 392.3 L580.0 392.3 L580.0 50.0 L666.2 50.0 L666.2 207.6" stroke="#ede4f0" stroke-width="9"/><path d="M252.8 392.3 L580.0 392.3 L580.0 50.0 L666.2 50.0 L666.2 207.6" stroke="#b55c59" stroke-width="1.6"/></g><g fill="none" stroke-linejoin="round"><path d="M750.2 207.6 L750.2 130.0 L906.2 130.0 L906.2 207.6" stroke="#807f99" stroke-width="14"/><path d="M750.2 207.6 L750.2 130.0 L906.2 130.0 L906.2 207.6" stroke="#ede4f0" stroke-width="9"/><path d="M750.2 207.6 L750.2 130.0 L906.2 130.0 L906.2 207.6" stroke="#b55c59" stroke-width="1.6"/></g><rect x="224.4" y="378.4" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="233.7" cy="399.4" r="2.4" fill="#ffcc33"/><rect x="637.9" y="193.8" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="647.1" cy="214.8" r="2.4" fill="#ffcc33"/><rect x="721.9" y="193.8" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="731.1" cy="214.8" r="2.4" fill="#ffcc33"/><rect x="877.9" y="193.8" width="56.7" height="27.7" rx="2" fill="#2a2d31" stroke="#9aa1a6" stroke-width="1.5"/><circle cx="887.1" cy="214.8" r="2.4" fill="#ffcc33"/><text x="263.6" y="603.2" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Smoothieboard V2 Prime</text><text x="214.8" y="398.3" text-anchor="end" font-size="16" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">G_G</text><text x="708.2" y="352.4" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Board A, address 0x28</text><text x="948.2" y="352.4" text-anchor="middle" font-size="17" font-weight="700" fill="#eaeaea" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Board B, address 0x29</text><text x="708.2" y="374.4" text-anchor="middle" font-size="15" fill="#b3b3b3" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">INT on contact 3 (PH2)</text><text x="948.2" y="374.4" text-anchor="middle" font-size="15" fill="#b3b3b3" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">no pull-ups</text><text x="828.2" y="400.4" text-anchor="middle" font-size="15" fill="#b3b3b3" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">Both: reset on contact 6 (PF15)</text><text x="632.2" y="181.6" text-anchor="end" font-size="15" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">I IN</text><text x="780.2" y="181.6" text-anchor="start" font-size="15" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">CHAIN</text><text x="936.2" y="181.6" text-anchor="start" font-size="15" font-weight="700" fill="#ffcc33" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">I IN</text><text x="760.0" y="34.0" text-anchor="middle" font-size="15" fill="#ede4f0" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">G_G to I IN of board A</text><text x="828.2" y="116.0" text-anchor="middle" font-size="15" fill="#ede4f0" paint-order="stroke" stroke="#151515" stroke-width="4" stroke-linejoin="round">CHAIN of A to I IN of B</text></svg>
  </div>
  <figcaption>Two IMUs on header G_G. Change the solder links listed in the table below before connecting board B. All three boards are drawn at the same scale.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Board</th><th>Links to change</th><th>Result</th></tr></thead>
  <tbody>
    <tr><td>A (first)</td><td>Close JP6</td><td>Interrupt stays on contact 3; contact 6 now also reaches board B</td></tr>
    <tr><td>B (second)</td><td>Close JP4, open JP1 and JP2</td><td>Address 0x29, no second set of pull-ups; reset on contact 6</td></tr>
  </tbody>
</table></div>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Controller G_G contact</th><th>Prime pin and function</th><th>Board A</th><th>Board B</th></tr></thead>
  <tbody>
    <tr><td>1, 2, 10</td><td>3.3 V, 5 V, ground</td><td>Uses 3.3 V and ground, passes all three</td><td>Uses 3.3 V and ground</td></tr>
    <tr><td>3</td><td>PH2, plain input</td><td>Interrupt drives it (JP12 closed); stops at JP3</td><td>Not reached (JP3 of board A is open); its interrupt stays on the board, at test pad INT</td></tr>
    <tr><td>4, 5, 7</td><td>PH4, PC0, PH3, plain pins</td><td>Passed through, same contacts</td><td>Passed through, same contacts</td></tr>
    <tr><td>6</td><td>PF15, plain output</td><td>Resets board A (JP13 closed) and passes on (JP6 closed)</td><td>Resets board B (JP13 closed)</td></tr>
    <tr><td>8, 9</td><td>PF0, PF1, I2C2</td><td>Bus, address 0x28, pull-ups</td><td>Bus, address 0x29, no pull-ups</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

To bring board B&rsquo;s interrupt to the controller instead of board A&rsquo;s, open JP12 and close JP3 on board A. The contacts that pass through keep their controller function, because nothing shifts: contacts 8 and 9 stay the I2C bus at every board in the chain. A third board can follow on CHAIN of board B; it gets the bus, power and contacts 4, 5 and 7, and nothing on contact 3. Any other I2C board can take board B&rsquo;s place, as long as its address is not 0x28; the [VL53L1X distance sensor](/extensions/vl53l1x-distance-sensor), at 0x29, can, with this board&rsquo;s JP4 left open. The Qwiic socket continues the same bus to Qwiic boards; the same address rule applies.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>The PWR light is dark</td><td>No 3.3&nbsp;V on contact 1, ribbon reversed, or JP10 open</td><td>Check that the dots of contact 1 match at both ends; check the controller is on</td></tr>
    <tr><td>No answer at 0x28</td><td>JP4 is closed (address 0x29), SDA and SCL swapped, no pull-ups, or the sensor is still starting</td><td>Try 0x29; check JP1 and JP2 are closed on one board of the bus; wait 400&nbsp;ms after power-on, 650&nbsp;ms after a reset</td></tr>
    <tr><td>No answer, and contact 6 is used by another entry</td><td>Contact 6 is held low, which holds the sensor in reset</td><td>Release the pin, or open JP13</td></tr>
    <tr><td>Your host loses bytes or reads garbage</td><td>The host does not allow I2C clock stretching</td><td>Use a host whose I2C waits for a stretched clock, or a lower clock</td></tr>
    <tr><td>Orientation is all zero</td><td>The sensor is still in its configuration mode</td><td>Select a fusion mode in register OPR_MODE</td></tr>
    <tr><td>Heading drifts or jumps</td><td>Magnetometer not calibrated, or steel and motors nearby</td><td>Move the board as the data sheet describes until the system bits of register CALIB_STAT read 3 (fully calibrated); mount it away from motors and magnets</td></tr>
    <tr><td>Smoothieware does not react to the sensor</td><td>Smoothieware has no driver; the interrupt is off until a program enables it</td><td>See <a href="#configuration">Configuration</a></td></tr>
    <tr><td>The blue light stays lit</td><td>The interrupt is latched until cleared</td><td>Set RST_INT in register SYS_TRIGGER from your program</td></tr>
    <tr><td>The second board in a chain gets no interrupt</td><td>JP3 is open as delivered</td><td>Change the links as in the <a href="#chaining">chaining example</a></td></tr>
    <tr><td>Bus unreliable with several boards</td><td>Several sets of pull-ups, or long cables</td><td>Keep one set of pull-ups; shorten the cables; lower the clock</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/). Say which header the board is on, the state of every link you changed, and what the lights show.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/nine-axis-imu/nine-axis-imu-schematic.pdf">Schematic (PDF)</a></td><td>The circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/nine-axis-imu/nine-axis-imu-bom.csv">Parts list (CSV)</a></td><td>Every component with its value, footprint and part number where one is chosen, with the Qwiic socket</td></tr>
    <tr><td><a href="/images/extensions/nine-axis-imu/nine-axis-imu-header-bom.csv">Parts list, header version (CSV)</a></td><td>The same with a 2.54&nbsp;mm pin header fitted instead of the Qwiic socket</td></tr>
    <tr><td><a href="/images/extensions/nine-axis-imu/nine-axis-imu-assembly-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page</td></tr>
    <tr><td><a href="/images/extensions/nine-axis-imu/populated-top.png">Top render (PNG)</a></td><td>Rendered from the design files, with printing</td></tr>
    <tr><td><a href="/images/extensions/nine-axis-imu/populated-header-2.54mm-top.png">Top render, header version (PNG)</a></td><td>The same with the 2.54&nbsp;mm header fitted</td></tr>
    <tr><td><a href="/images/extensions/nine-axis-imu/populated-bottom.png">Underside render (PNG)</a></td><td>Seen from below, with the link names</td></tr>
    <tr><td><a href="/images/extensions/nine-axis-imu/populated-isometric.png">Perspective render (PNG)</a></td><td>An angled view of the board</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

For drilling a mounting plate or designing an enclosure. Positions are hole centres, in millimetres, measured from the top-left corner with the board seen from the component side. The top pair of holes sits 10&nbsp;mm down because the sockets take the top edge.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-imu-mount-t">
  <title id="xb-imu-mount-t">Mounting drawing of the 9-axis IMU board, component side: outline 40 by 30 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#b3b3b3">COMPONENT SIDE · millimetres</text>
  <rect x="253.3" y="78.0" width="453.3" height="340.0" rx="11.3" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/>
  <g stroke="#b3b3b3" stroke-width="1.2" fill="none"><path d="M253.3 56H706.7"/><path d="M253.3 50V62"/><path d="M706.7 50V62"/><path d="M732.7 78.0V418.0"/><path d="M726.7 78.0h12"/><path d="M726.7 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">40</text>
  <text x="744.7" y="253.0" font-size="15" font-weight="700" fill="#eaeaea">30</text>
  <circle cx="253.3" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="241.3" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M195.3 104.0h30" fill="none"/><path d="M229.3 104.0l-8 -4v8z"/><path d="M195.3 104.0v30" fill="none"/><path d="M195.3 138.0l-4 -8h8z"/></g>
  <text x="233.3" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="191.3" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="310.0" cy="191.3" r="18.1" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M287.9 191.3h44.3M310.0 169.2v44.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="291.9" y="229.5" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 10.00</text>
  <circle cx="650.0" cy="191.3" r="18.1" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M627.9 191.3h44.3M650.0 169.2v44.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="668.1" y="229.5" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">2</tspan>  35.00, 10.00</text>
  <circle cx="310.0" cy="304.7" r="18.1" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M287.9 304.7h44.3M310.0 282.5v44.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="291.9" y="276.5" text-anchor="start" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 20.00</text>
  <circle cx="650.0" cy="304.7" r="18.1" fill="#191919" stroke="#ffcc33" stroke-width="2"/>
  <path d="M627.9 304.7h44.3M650.0 282.5v44.3" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="668.1" y="276.5" text-anchor="end" font-size="13" fill="#eaeaea"><tspan font-weight="700" fill="#ffcc33">4</tspan>  35.00, 20.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#b3b3b3">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 40 × 30&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>35.00</td><td>10.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>20.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>35.00</td><td>20.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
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
    <tr><td>Supply and signal level</td><td>3.3 V, all signals</td><td>2.4 V</td><td>3.3 V</td><td>3.6 V</td><td>BNO055 data sheet, main supply</td></tr>
    <tr><td>5 V on contact 2</td><td>Sockets</td><td>&mdash;</td><td>5 V</td><td>&mdash;</td><td>Not used; passed from I IN to CHAIN</td></tr>
    <tr><td>Sensor current, 9 axes at 100 Hz</td><td>BNO055</td><td>&mdash;</td><td>&mdash;</td><td>12.3 mA</td><td>Data sheet, normal mode</td></tr>
    <tr><td>Pull-up current, both lines low</td><td>3.3 V</td><td>&mdash;</td><td>2.0 mA</td><td>&mdash;</td><td>Calculated, 3.3 k&Omega;</td></tr>
    <tr><td>PWR light current</td><td>3.3 V</td><td>&mdash;</td><td>1.2 mA</td><td>&mdash;</td><td>Calculated, 1 k&Omega;</td></tr>
    <tr><td>INT light current while lit</td><td>3.3 V</td><td>&mdash;</td><td>6.0 mA</td><td>&mdash;</td><td>Simulated, worst-case transistor threshold</td></tr>
    <tr><td>Load on the interrupt output</td><td>INT</td><td>&mdash;</td><td>33 &micro;A</td><td>50 &micro;A</td><td>Simulated; 100 k&Omega; pull-down only</td></tr>
    <tr><td>Board current, everything on</td><td>3.3 V</td><td>&mdash;</td><td>&mdash;</td><td>22 mA</td><td>Calculated from the rows above</td></tr>
    <tr><td>I2C clock</td><td>SDA, SCL</td><td>&mdash;</td><td>&mdash;</td><td>400 kHz</td><td>Data sheet, fast mode; the sensor stretches the clock</td></tr>
    <tr><td>Rise time, one pull-up set, 100 pF</td><td>SDA, SCL</td><td>&mdash;</td><td>280 ns</td><td>300 ns</td><td>Simulated; limit for 400 kHz</td></tr>
    <tr><td>Low level, two pull-up sets</td><td>SDA, SCL</td><td>&mdash;</td><td>0.12 V</td><td>0.4 V</td><td>Simulated</td></tr>
    <tr><td>Reset pulse</td><td>Contact 6</td><td>20 ns</td><td>&mdash;</td><td>&mdash;</td><td>Data sheet, low level</td></tr>
    <tr><td>Start-up after power-on</td><td>BNO055</td><td>&mdash;</td><td>400 ms</td><td>&mdash;</td><td>Data sheet, until it answers in configuration mode</td></tr>
    <tr><td>Start-up after a reset</td><td>BNO055</td><td>&mdash;</td><td>650 ms</td><td>&mdash;</td><td>Data sheet, until it answers in configuration mode</td></tr>
    <tr><td>Operating temperature</td><td>BNO055</td><td>&minus;40 &deg;C</td><td>&mdash;</td><td>85 &deg;C</td><td>Data sheet</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These are limits of the parts, not operating conditions.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>BNO055 supply</td><td>3.3 V rail, main supply pin</td><td>&minus;0.3 to 4.2 V</td></tr>
    <tr><td>BNO055 logic supply</td><td>3.3 V rail, logic supply pin</td><td>&minus;0.3 to 3.6 V</td></tr>
    <tr><td>BNO055 logic pins</td><td>SDA, SCL, interrupt, reset, address pin</td><td>&minus;0.3 V to logic supply + 0.3 V (3.6 V at 3.3 V): no 5 V logic</td></tr>
    <tr><td>BNO055</td><td>Shock</td><td>10000 g for 200 &micro;s; 2000 g for 1 ms</td></tr>
    <tr><td>Capacitors</td><td>Voltage rating</td><td>10 V and 16 V, used at 3.3 V</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

The I2C bus with 100&nbsp;pF of bus capacitance, and the interrupt light driver, were simulated with ngspice.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Simulated results against limits">
<svg viewBox="0 0 1000 338" role="img" aria-labelledby="xb-imu-sim-t">
<title id="xb-imu-sim-t">Each simulated value (yellow mark) against its allowed range (green band).</title>
<text x="385" y="41" text-anchor="end" font-size="13" fill="#eaeaea">Rise time 30 to 70 %, one pull-up set, 100 pF</text><path d="M400 36H860" stroke="#404040" stroke-width="10" stroke-linecap="round"/><path d="M400.0 36H809.4" stroke="#2f8f5b" stroke-width="10"/><path d="M782.1 23v26" stroke="#ffcc33" stroke-width="4"/><text x="880" y="41" font-size="13" font-weight="700" fill="#ffcc33">280&nbsp;ns</text>
<text x="385" y="93" text-anchor="end" font-size="13" fill="#eaeaea">Rise time with two pull-up sets</text><path d="M400 88H860" stroke="#404040" stroke-width="10" stroke-linecap="round"/><path d="M400.0 88H809.4" stroke="#2f8f5b" stroke-width="10"/><path d="M591.1 75v26" stroke="#ffcc33" stroke-width="4"/><text x="880" y="93" font-size="13" font-weight="700" fill="#ffcc33">140&nbsp;ns</text>
<text x="385" y="145" text-anchor="end" font-size="13" fill="#eaeaea">Low level with two pull-up sets</text><path d="M400 140H860" stroke="#404040" stroke-width="10" stroke-linecap="round"/><path d="M400.0 140H809.4" stroke="#2f8f5b" stroke-width="10"/><path d="M518.7 127v26" stroke="#ffcc33" stroke-width="4"/><text x="880" y="145" font-size="13" font-weight="700" fill="#ffcc33">0.12&nbsp;V</text>
<text x="385" y="197" text-anchor="end" font-size="13" fill="#eaeaea">Blue light current, interrupt high, worst-case transistor</text><path d="M400 192H860" stroke="#404040" stroke-width="10" stroke-linecap="round"/><path d="M420.5 192H809.4" stroke="#2f8f5b" stroke-width="10"/><path d="M644.2 179v26" stroke="#ffcc33" stroke-width="4"/><text x="880" y="197" font-size="13" font-weight="700" fill="#ffcc33">6.0&nbsp;mA</text>
<text x="385" y="249" text-anchor="end" font-size="13" fill="#eaeaea">Leakage through the blue light, interrupt low</text><path d="M400 244H860" stroke="#404040" stroke-width="10" stroke-linecap="round"/><path d="M400.0 244H809.4" stroke="#2f8f5b" stroke-width="10"/><path d="M400.0 231v26" stroke="#ffcc33" stroke-width="4"/><text x="880" y="249" font-size="13" font-weight="700" fill="#ffcc33">2&nbsp;pA</text>
<text x="385" y="301" text-anchor="end" font-size="13" fill="#eaeaea">Load on the interrupt output while high</text><path d="M400 296H860" stroke="#404040" stroke-width="10" stroke-linecap="round"/><path d="M400.0 296H809.4" stroke="#2f8f5b" stroke-width="10"/><path d="M670.2 283v26" stroke="#ffcc33" stroke-width="4"/><text x="880" y="301" font-size="13" font-weight="700" fill="#ffcc33">33&nbsp;&micro;A</text>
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
    <tr><td>Leakage through the blue light, interrupt low</td><td>2&nbsp;pA</td><td>at most 1&nbsp;&micro;A</td><td>Within</td></tr>
    <tr><td>Load on the interrupt output while high</td><td>33&nbsp;&micro;A</td><td>at most 50&nbsp;&micro;A</td><td>Within</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Not simulated: the sensor itself, its fusion, magnetic disturbance near motors, real bus capacitance and cable crosstalk, and the brightness of the blue light.

## Appendix: datasheet {#datasheets}

The first page of the sensor data sheet. Click the page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="https://assets.smoothieware.org/datasheets/5bab02a74fb63c26/bno055.pdf"><img src="https://assets.smoothieware.org/images/extensions/nine-axis-imu/datasheets/bno055-page1.png" alt="First page of the BNO055 intelligent 9-axis absolute orientation sensor datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/5bab02a74fb63c26/bno055.pdf">BNO055 intelligent 9-axis absolute orientation sensor</a> — Bosch Sensortec, 117 pages.</figcaption>
</figure>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
