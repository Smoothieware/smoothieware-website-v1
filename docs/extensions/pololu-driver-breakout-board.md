---
layout: default
title: "Pololu driver breakout board"
description: "A carrier for three Pololu 2128 A4988 stepper driver modules with separate motor power, three motor terminals and a chain socket: pinout, links and limits."
permalink: /extensions/pololu-driver-breakout-board
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Motors</p>
    <h1 id="pololu-driver-breakout-board">Pololu driver breakout board</h1>
    <p class="xb-lead">A carrier for up to three genuine Pololu 2128 A4988 Black Edition stepper modules. Each module takes STEP and DIR from the host, with one enable shared by all three. Motor power comes from its own XT30 connector and goes to three screw terminals, so motor current does not flow through the controller.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#how-it-works">How it works</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/pololu-driver-breakout-board/pololu-driver-breakout-board-assembly-diagram.png" alt="Top view of the Pololu driver breakout board: two ten-contact sockets along the left edge, three stepper modules, an XT30 power connector at the right and three motor terminals below.">
    <figcaption>Component-side drawing with the XT30 input and screw-terminal motor outputs fitted.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>3 &times; A4988</b><span>Pololu 2128 Black Edition carriers</span></div>
  <div class="xb-stat"><b>8 to 16 V</b><span>motor supply</span></div>
  <div class="xb-stat"><b>Full step</b><span>mode inputs hard-wired low</span></div>
  <div class="xb-stat"><b>Shared enable</b><span>one active-low line for all three</span></div>
  <div class="xb-stat"><b>Front indicators</b><span>logic, motor supply, commands and protection</span></div>
  <div class="xb-stat"><b>100 × 60</b><span>millimetres, four M3 holes</span></div>
</div>

<nav class="xb-nav" aria-label="On this page">
  <a href="#specs">Tech specs</a>
  <a href="#tour">Board tour</a>
  <a href="#pinout">Pinout</a>
  <a href="#what-you-need">What you need</a>
  <a href="#get-started">Get started</a>
  <a href="#configuration">Configuration</a>
  <a href="#how-it-works">How it works</a>
  <a href="#troubleshooting">Troubleshooting</a>
  <a href="#downloads">Downloads</a>
  <a href="#mounting">Mounting</a>
  <a href="#electrical">Electrical</a>
  <a href="#datasheets">Datasheets</a>
</nav>
{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  This board design has not been physically qualified. Verify the controller connection, carrier orientation, power protection, motor current and cooling before using it with motors.
</sl-alert>

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Carry up to three Pololu stepper driver modules and bring out their motor connections</td></tr>
    <tr><td>Driver modules</td><td>Pololu 2128 A4988 Black Edition, in sockets A1, A2 and A3. Generic clones and other driver chips are not automatically substitutes.</td></tr>
    <tr><td>Host signals</td><td>J1 contacts 3 to 8: STEP and DIR for each of the three drivers; contact 9: one shared active-low enable</td></tr>
    <tr><td>Logic level</td><td>3.3&nbsp;V logic. The 5&nbsp;V contact is forwarded to the chain socket.</td></tr>
    <tr><td>Motor power</td><td>XT30 connector J3. The supply range is 8 to 16&nbsp;V DC; the 35&nbsp;V figure of the carrier module is not permission to run a 24&nbsp;V system on this board.</td></tr>
    <tr><td>Stepping mode</td><td>The mode inputs of every module are tied low on the board, which gives full steps. Reset and sleep are pulled up, and the enable defaults to disabled.</td></tr>
    <tr><td>Motor current</td><td>Set on each module&rsquo;s own trimmer; the board does not program it</td></tr>
    <tr><td>Input protection</td><td>An LTC4368-type stage with fault, over-voltage and reverse lights, plus an SMBJ18A surge diode</td></tr>
    <tr><td>Sockets</td><td>Two ten-contact sockets: J1 in, J2 chain out through ten solder links</td></tr>
    <tr><td>Size</td><td>100 &times; 60&nbsp;mm with four M3 mounting holes, three airflow openings and two cable-tie holes</td></tr>
    <tr><td>Intended host</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a>; verify the header, cable orientation and signal assignments before connecting.</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

The numbers on the drawing match the list below it. The board is shown from the component side. The mounting holes, cable-tie holes and most small parts are not marked.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/pololu-driver-breakout-board/pololu-driver-breakout-board-assembly-diagram.png" alt="Top view of the Pololu driver breakout board with fourteen numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pl" href="#tour-1" style="left:5.10%;top:51.13%" aria-label="Input socket (J1)">1<span class="xb-pop"><b>Input socket (J1)</b> — Host logic supplies, three STEP and DIR pairs, shared enable and ground.</span></a>
      <a class="xb-mk xb-pl" href="#tour-2" style="left:5.10%;top:73.63%" aria-label="Chain socket (J2)">2<span class="xb-pop"><b>Chain socket (J2)</b> — Passes the same host contacts through rear links SJ1 through SJ10.</span></a>
      <a class="xb-mk xb-pr" href="#tour-3" style="left:89.22%;top:38.71%" aria-label="Motor power (J3)">3<span class="xb-pop"><b>Motor power (J3)</b> — Horizontal XT30 input. The 5.08 mm screw terminal J10 is the alternative.</span></a>
      <a class="xb-mk xb-pl" href="#tour-4" style="left:21.75%;top:89.03%" aria-label="Motor 1 terminal (J4)">4<span class="xb-pop"><b>Motor 1 terminal (J4)</b> — The first stepper winding pairs are on contacts 1–2 and 3–4.</span></a>
      <a class="xb-mk" href="#tour-5" style="left:45.10%;top:89.03%" aria-label="Motor 2 terminal (J5)">5<span class="xb-pop"><b>Motor 2 terminal (J5)</b> — The second motor uses the same winding contact order.</span></a>
      <a class="xb-mk" href="#tour-6" style="left:68.45%;top:89.03%" aria-label="Motor 3 terminal (J6)">6<span class="xb-pop"><b>Motor 3 terminal (J6)</b> — The third motor uses the same winding contact order.</span></a>
      <a class="xb-mk xb-pl" href="#tour-7" style="left:21.75%;top:46.77%" aria-label="Driver module A1">7<span class="xb-pop"><b>Driver module A1</b> — First Pololu 2128 A4988 Black Edition carrier over the first airflow opening.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:45.10%;top:46.77%" aria-label="Driver module A2">8<span class="xb-pop"><b>Driver module A2</b> — Second carrier over the middle airflow opening.</span></a>
      <a class="xb-mk" href="#tour-9" style="left:65.51%;top:46.77%" aria-label="Driver module A3">9<span class="xb-pop"><b>Driver module A3</b> — Third carrier over the right airflow opening.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:43.85%;top:76.29%" aria-label="Motor header alternatives">10<span class="xb-pop"><b>Motor header alternatives</b> — Three 2.54 mm rows sit behind the motor screw terminals. Fit one connector per motor.</span></a>
      <a class="xb-mk" href="#tour-11" style="left:40.20%;top:17.74%" aria-label="Supply and command indicators">11<span class="xb-pop"><b>Supply and command indicators</b> — The front row shows logic, motor supply and each driver’s enable, direction and step activity.</span></a>
      <a class="xb-mk xb-pr" href="#tour-12" style="left:85.05%;top:53.55%" aria-label="Input protection (UF101)">12<span class="xb-pop"><b>Input protection (UF101)</b> — The LTC4368 input protection circuit monitors the motor supply and the shunt.</span></a>
      <a class="xb-mk xb-pr" href="#tour-13" style="left:73.53%;top:17.74%" aria-label="Protection fault indicators">13<span class="xb-pop"><b>Protection fault indicators</b> — FAULT, OV and REV are at the right end of the front light row.</span></a>
      <a class="xb-mk xb-pl" href="#tour-14" style="left:4.90%;top:36.29%" aria-label="Fan connection (J11)">14<span class="xb-pop"><b>Fan connection (J11)</b> — Supply selection at rear SJ103. Confirm the supply voltage and budget before connecting the fan.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Input socket (J1)</b> — Host logic supplies, three STEP and DIR pairs, shared enable and ground.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket (J2)</b> — Passes the same host contacts through rear links SJ1 through SJ10.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Motor power (J3)</b> — Horizontal XT30 input. The 5.08 mm screw terminal J10 is the alternative.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Motor 1 terminal (J4)</b> — The first stepper winding pairs are on contacts 1–2 and 3–4.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Motor 2 terminal (J5)</b> — The second motor uses the same winding contact order.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Motor 3 terminal (J6)</b> — The third motor uses the same winding contact order.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Driver module A1</b> — First Pololu 2128 A4988 Black Edition carrier over the first airflow opening.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Driver module A2</b> — Second carrier over the middle airflow opening.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Driver module A3</b> — Third carrier over the right airflow opening.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Motor header alternatives</b> — Three 2.54 mm rows sit behind the motor screw terminals. Fit one connector per motor.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>Supply and command indicators</b> — The front row shows logic, motor supply and each driver’s enable, direction and step activity.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Input protection (UF101)</b> — The LTC4368 input protection circuit monitors the motor supply and the shunt.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>Protection fault indicators</b> — FAULT, OV and REV are at the right end of the front light row.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>Fan connection (J11)</b> — Supply selection at rear SJ103. Confirm the supply voltage and budget before connecting the fan.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### J1: input socket and J2: chain socket

With the board oriented as shown, contact 1 is the bottom-right contact in each of the two vertical sockets. Odd contacts sit on the right and even contacts on the left. J2 repeats the J1 signals through solder links.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>J1 (input)</th><th>J2 (chain)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td><span class="xb-pill xb-p-3v3">3.3 V</span> via SJ1</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span> forwarded to the chain</td><td><span class="xb-pill xb-p-5v">5 V</span> via SJ2</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">STEP1</span></td><td>STEP1 via SJ3</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">DIR1</span></td><td>DIR1 via SJ4</td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-sig">STEP2</span></td><td>STEP2 via SJ5</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">DIR2</span></td><td>DIR2 via SJ6</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">STEP3</span></td><td>STEP3 via SJ7</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">DIR3</span></td><td>DIR3 via SJ8</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">ENABLE_N</span> shared, active low</td><td>ENABLE_N via SJ9</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td><span class="xb-pill xb-p-gnd">GND</span> via SJ10</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### What the chain socket can do

The first carrier takes STEP and DIR from contacts 3 and 4. The second takes contacts 5 and 6, and the third takes contacts 7 and 8. Contact 9 enables all three. With the chain links intact, J2 forwards every contact at its original position, so a cable from J2 to another board's J1 carries the same commands.

For example, two Pololu breakout boards populated only at A1 would both receive the first axis's STEP, DIR and enable commands. Each board takes motor power through its own power input. Check host signal loading, shared logic-rail current and ground connections before using this arrangement. For an independently controlled extra axis, use a separate controller output with its own STEP and DIR signals.

### Power and motor connectors

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Connector</th><th>Contact</th><th>Function</th></tr></thead>
  <tbody>
    <tr><td rowspan="2">J3 power (XT30)</td><td>1</td><td><span class="xb-pill xb-p-sig">VIN</span> motor supply positive</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-gnd">GND</span></td></tr>
    <tr><td rowspan="4">J4 motor 1</td><td>1, 2</td><td>Winding 1: 1A and 1B</td></tr>
    <tr><td>3, 4</td><td>Winding 2: 2A and 2B</td></tr>
    <tr><td colspan="2">J5 motor 2</td><td>The same order, for the second driver</td></tr>
    <tr><td colspan="2">J6 motor 3</td><td>The same order, for the third driver</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Identify the two winding pairs with the power removed. For power, fit J3 (XT30PW-M) or J10 (5.08 mm screw terminal). Pin 1 is supply positive and pin 2 is ground on both. Verify the mating plug before connecting power.

For each motor, use J4, J5 or J6, or fit its corresponding 2.54 mm alternative J7, J8 or J9. Each alternative keeps the same 1A, 1B, 2A, 2B order. Verify the current rating of the actual header, plug and wire. The default assembly leaves J7–J10 unfitted.

The optional fan connects to J11. Pin 1 is ground, pin 2 is the selected fan supply, and pin 3 is unused. SJ103 starts open. Bridge pads 1–2 for host 5 V or 2–3 for the protected motor rail. Choose the pair matching the fan voltage and available rail current.

### Solder links

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>Effect</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>SJ1 to SJ10</td><td>Join each J1 signal to the same contact of J2. Cut to isolate the chain socket.</td><td>Bridged; confirm on the board</td></tr>
    <tr><td>JPF101</td><td>Cut to disable the fault light</td><td>Bridged</td></tr>
    <tr><td>JPF102</td><td>Cut to disable the over-voltage light</td><td>Bridged</td></tr>
    <tr><td>JPF103</td><td>Cut to disable the reverse-connection light</td><td>Bridged</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>Pololu 2128 modules</b><span>One to three genuine A4988 Black Edition carriers.</span></div>
  <div class="xb-card"><b>A motor supply</b><span>Separate from the controller, on the XT30 connector.</span></div>
  <div class="xb-card"><b>Stepper motors</b><span>With their winding pairs identified.</span></div>
  <div class="xb-card"><b>A host cable</b><span>From a Prime header to J1. </span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

![Smoothieboard V2 Prime connects from G_F J37 to Pololu breakout J1. A separate 12 V supply connects to J3, and J4 drives the two winding pairs.](/images/extensions/pololu-driver-breakout-board/prime-stepper-wiring.png)

This example uses one module in socket A1. The four motor lead colors distinguish the conductors in the drawing. Identify your own motor’s winding pairs before wiring.

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Identify the motor windings</h3>
    <p>With all power removed, find the two winding pairs and wire them to J4 contacts 1 and 2 and 3 and 4.</p>
  </li>
  <li class="xb-step">
    <h3>Fit one module and set its current</h3>
    <p>Check the module orientation against the motor-supply and logic pin markings. Set the current limit with the module&rsquo;s own procedure before any motor test. The board does not set it.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the host</h3>
    <p>Run a cable from the Prime header to J1. Verify the header, the rail positions and the cable orientation with the power removed. Never power the motors from the host rails.</p>
    <p class="xb-expect">The Prime allocation under Configuration does not set a rail-current allowance.</p>
  </li>
  <li class="xb-step">
    <h3>Leave the other sockets empty</h3>
    <p>The enable is shared, so the board cannot disable one module on its own. For a single-motor test, leave the other two sockets empty and their motor terminals unconnected.</p>
  </li>
  <li class="xb-step">
    <h3>Power the motors last</h3>
    <p>Apply the motor supply only after the logic is verified, and never unplug a motor while the supply is energized.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

| You want | Module | Example |
| --- | --- | --- |
| Drive X, Y and Z | Actuator | [Three axes](#config-xyz) |
| Drive one motor | Actuator | [A1 only](#config-one) |
| Keep the controller axes and add A, B and C | Actuator | [Six axes](#config-six-axis) |
| Keep the controller axes and add extruders | Extruder and actuator | [Independent extruders](#config-extruders) |
| Move two motors together | Actuator and a shared harness | [Parallel signals](#config-parallel) |

Use one example at a time. Reserve the seven G_F control signals for this board. All populated channels share one active-low enable.

### 1. X, Y and Z on this board {#config-xyz}

![Smoothieboard Prime connected to the Pololu carrier, with motors connected to all three outputs.](/images/extensions/pololu-driver-breakout-board/three-motor-wiring.png)

The step values assume full-step mode, 200-step motors, a 20-tooth, 2 mm pitch belt on X and Y, and an 8 mm lead screw on Z. Connect X, Y and Z to A1, A2 and A3 respectively. The `!` on the enable pin matches the active-low input. The enable pin belongs to the first actuator, and it switches all three drivers. The longer step pulse gives margin over the driver&rsquo;s 1&nbsp;µs minimum.

```ini
[actuator]
alpha.driver = external
alpha.step_pin = PB1
alpha.dir_pin = PJ4
alpha.en_pin = PJ2!
alpha.steps_per_mm = 5

beta.driver = external
beta.step_pin = PA4
beta.dir_pin = PG0
beta.en_pin = nc
beta.steps_per_mm = 5

gamma.driver = external
gamma.step_pin = PJ3
gamma.dir_pin = PG1
gamma.en_pin = nc
gamma.steps_per_mm = 25

[system]
step_pulse_us = 2
```

After a restart, `M17` enables the motors and `M84` disables them. `M18 X` disables all three here, because they share the enable line.

### 2. Reverse an axis {#config-direction}

```ini
[actuator]
beta.reversed = true
```

### 3. Calibrate steps per millimetre {#config-steps}

Divide motor full steps per turn by the distance the mechanism moves in one turn. A 200-step motor on a 2 mm pitch belt with a 16-tooth pulley moves 32 mm per turn, so set `alpha.steps_per_mm = 6.25`. The carrier holds the mode pins low, so it runs each module in full-step mode.

### 4. Limit speed and acceleration {#config-limits}

`max_rate` is in millimetres per minute and `acceleration` in millimetres per second squared. Start low and raise the values once the axis moves reliably.

```ini
[actuator]
alpha.max_rate = 6000
alpha.acceleration = 500
gamma.max_rate = 600
gamma.acceleration = 100
```

### 5. Use only the A1 socket {#config-one}

Y and Z keep their existing driver wiring and settings. Leave carrier sockets A2 and A3 empty.

```ini
[actuator]
alpha.driver = external
alpha.step_pin = PB1
alpha.dir_pin = PJ4
alpha.en_pin = PJ2!

[system]
step_pulse_us = 2
```

### 6. Keep X, Y and Z on the controller and add A, B and C {#config-six-axis}

Use a [six-axis firmware build](/6axis) and keep the existing X, Y and Z wiring and settings. Connect the three additional motors to the carrier's A1, A2 and A3 outputs in A, B and C order. Feed the extension board from its own motor power input. All three channels share the active-low enable, assigned to A in these examples. Use the controller's global motor enable or disable when operating the three channels together.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Smoothieboard V1 requires a breakout harness. Use the HOST pinout above to connect regulated 3.3 V to pin 1, the six STEP and DIR signals to pins 3–8, the common active-low enable to pin 9, and ground to pin 10. Leave pin 2 open for this installation. Check that your V1 revision exposes seven free outputs with compatible 3.3 V logic levels. Replace each angle-bracketed name with the corresponding verified V1 pin. Set the step pulse to at least 2 µs.

```text
delta_step_pin       <A_STEP>
delta_dir_pin        <A_DIR>
delta_en_pin         <COMMON_ENABLE>!
delta_steps_per_mm   100
epsilon_step_pin     <B_STEP>
epsilon_dir_pin      <B_DIR>
epsilon_en_pin       nc
epsilon_steps_per_mm 100
zeta_step_pin        <C_STEP>
zeta_dir_pin         <C_DIR>
zeta_en_pin          nc
zeta_steps_per_mm    100
microseconds_per_step_pulse 2
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

On Smoothieboard V2 Prime, connect the extension board to G_F. Use a build with six actuator slots and six primary axes. Merge these lines into the existing sections in `config.ini` and reserve the G_F signals for this board.

```ini
[actuator]
delta.driver = external
delta.step_pin = PB1
delta.dir_pin = PJ4
delta.en_pin = PJ2!
delta.steps_per_mm = 100
epsilon.driver = external
epsilon.step_pin = PA4
epsilon.dir_pin = PG0
epsilon.en_pin = nc
epsilon.steps_per_mm = 100
zeta.driver = external
zeta.step_pin = PJ3
zeta.dir_pin = PG1
zeta.en_pin = nc
zeta.steps_per_mm = 100

[system]
step_pulse_us = 2
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Calculate the steps per millimetre or degree for each mechanism and set its speed and acceleration before running motion. The sample value of 100 is a starting point for the configuration, with calibration required for each axis.

### 7. Keep X, Y and Z and add two or three extruder motors {#config-extruders}

On Smoothieboard V2 Prime, leave X, Y and Z on their existing drivers. Connect G_F to the board input and wire the first two extruder motors to the first two driver outputs. Use the third output for a third extruder on a build with six actuator slots. Use the `delta`, `epsilon`, and optional `zeta` pin assignments from the six-axis example. Configure X, Y and Z as the three primary motion axes. Set each extruder actuator's steps per millimetre from its drive gearing and calibrate it before printing.

Merge these lines into the `[extruder]` section. Add the third pair only if you connected a third motor and configured `zeta`.

```ini
[extruder]
e0.enable = true
e0.tool_id = 0
e1.enable = true
e1.tool_id = 1
e2.enable = true
e2.tool_id = 2
```

Tool IDs 0, 1, and 2 select the fourth, fifth, and sixth actuators. These are motor assignments. Set up each heater and temperature sensor separately using the [multiple extruders guide](/multiple-extruders). Four independent extruders plus X, Y and Z require seven actuator slots. The documented V1 and V2 builds provide at most six.

### 8. Move two motors together {#config-parallel}

A hardware split can send the same STEP and DIR signals to two driver inputs. Use one controller output for STEP and one for DIR, tie the logic grounds together, and check the controller's drive capability for both inputs before connecting. The drivers must use compatible step settings. Both motors then receive the same motion commands and share the carrier's enable. This wiring cannot home the two motors independently. Keep power off while changing the harness.

The V2 `slaved_to` path in the reviewed firmware configures on-board TMC drivers. For an external driver it does not configure this wiring. For independent homing or a different arrangement, contact the firmware maintainer at [wolf.arthur@gmail.com](mailto:wolf.arthur@gmail.com).

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
  <svg viewBox="0 0 1000 170" role="img" aria-labelledby="xb-how-t">
    <title id="xb-how-t">The host sends STEP, DIR and a shared enable to three driver modules; the motor supply enters at the XT30 connector, passes the input protection and feeds the modules, which drive the three motor terminals.</title>
    <g font-size="13" font-weight="700" text-anchor="middle" fill="#eaeaea">
      <rect x="20" y="55" width="150" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="95" y="80">J1 input</text><text x="95" y="100" font-weight="400" fill="#b3b3b3">STEP, DIR, enable</text>
      <rect x="230" y="55" width="180" height="60" rx="8" fill="#292929" stroke="#6fe08a"/><text x="320" y="80">Three A4988 modules</text><text x="320" y="100" font-weight="400" fill="#b3b3b3">Pololu 2128 carriers</text>
      <rect x="470" y="55" width="150" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="545" y="80">J4, J5, J6</text><text x="545" y="100" font-weight="400" fill="#b3b3b3">motor terminals</text>
      <rect x="680" y="55" width="150" height="60" rx="8" fill="#292929" stroke="#5fb3ff"/><text x="755" y="80">Input protection</text><text x="755" y="100" font-weight="400" fill="#b3b3b3">LTC4368, D1</text>
      <rect x="880" y="55" width="100" height="60" rx="8" fill="#1f2226" stroke="#e0a877"/><text x="930" y="80">J3</text><text x="930" y="100" font-weight="400" fill="#b3b3b3">XT30</text>
    </g>
    <g stroke-width="3" fill="none" stroke="#b3b3b3"><path d="M170 85H230"/><path d="M410 85H470"/><path d="M680 85H620"/><path d="M880 85H830"/></g>
  </svg>
  </div>
  <figcaption>Logic comes in on J1; motor power comes in separately on J3 and reaches the modules after the protection stage.</figcaption>
</figure>
{:/nomarkdown}

Each module receives its STEP and DIR from J1. The three modules share the enable, which defaults to disabled. J2 passes the same signals on to another board through ten solder links.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-red"></span>Fault</th><th><span class="xb-led xb-led-red"></span>Over-voltage</th><th><span class="xb-led xb-led-red"></span>Reverse</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Front row, marked FAULT</td><td>Front row, marked OV</td><td>Front row, marked REV</td></tr>
    <tr><td>Lit means</td><td>The protection stage reports a fault</td><td>The protection stage reports over-voltage</td><td>The supply is connected the wrong way round</td></tr>
    <tr><td>Disable it</td><td>Cut JPF101</td><td>Cut JPF102</td><td>Cut JPF103</td></tr>
  </tbody>
</table></div>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Check</th></tr></thead>
  <tbody>
    <tr><td>Motor does not turn</td><td>The enable level (active low, default disabled), the motor supply on J3, the module current setting, the winding wiring.</td></tr>
    <tr><td>Motor turns the wrong way</td><td>Swap the wires of one winding with the power removed, or invert the direction pin in the configuration.</td></tr>
    <tr><td>More than one motor moves on one command</td><td>Check which STEP and DIR pair reaches each driver and whether a second board is repeating the same signals through J2. The shared enable turns on all populated drivers together.</td></tr>
    <tr><td>Steps are coarse</td><td>The mode inputs are tied low on this board, so full steps are the only mode.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/).

{% include _includes/stepper-driver-board-comparison.html %}

## Cooling and enclosure {#compact-carrier-draft}

The 100 × 60 mm board has a 9 × 9 mm airflow opening underneath each driver. Use an enclosure fan or duct that can reach the modules without stressing the cable or blocking the socket latches. Check temperatures at the intended motor current, voltage and duty cycle. The apertures do not establish a current rating.

The logic and motor lights have their own rear links, SJ101 and SJ102. The three command lights for each driver use the corresponding rear links SJ121–SJ123, SJ131–SJ133 and SJ141–SJ143. The step indicator circuit lengthens the visible pulse. Verify the indicator timing and colors on the assembled board.

The motor power routes use 0.8 mm copper or wider on their tracks. The three local regulator and sense branches to the input-protection IC use 0.20 mm traces within their own board rule areas. Physical current, connector, thermal and fan performance still require qualification.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/schematic.pdf">Schematic (PDF)</a></td><td>The complete circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/bom.csv">Parts list (CSV)</a></td><td>Every component with its value and footprint</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/pololu-driver-breakout-board-assembly-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page, at full resolution</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/populated-isometric.png">Assembled view (PNG)</a></td><td>Default connector population and three carrier modules</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/alternate-connector-isometric.png">Alternate connectors (PNG)</a> · <a href="/images/extensions/pololu-driver-breakout-board/alternate-connector-top.png">Top view</a></td><td>Board with the alternate connector positions populated</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/alternate-connector-population.csv">Alternate connector list (CSV)</a></td><td>Connector positions to fit or leave empty</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/bare-top.png">Bare component side (PNG)</a></td><td>Airflow openings, pads and terminal markings</td></tr>
    <tr><td><a href="/images/extensions/pololu-driver-breakout-board/bare-bottom.png">Bare underside (PNG)</a></td><td>Rear solder links and connector pads</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-pololu-driver-breakout-board-mount-t">
  <title id="xb-pololu-driver-breakout-board-mount-t">Mounting drawing of the pololu driver breakout, component side: outline 100 by 60 millimetres with 4 mounting holes and 2 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="196.7" y="78.0" width="566.7" height="340.0" rx="0.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <rect x="291.2" y="216.8" width="51.0" height="51.0" fill="#141920" stroke="#a9b4c2" stroke-dasharray="4 3"><title>Driver 1 airflow opening, 9 × 9 mm</title></rect>
  <text x="316.7" y="247.3" text-anchor="middle" font-size="13" fill="#e6ebf2">A1</text>
  <rect x="426.2" y="216.8" width="51.0" height="51.0" fill="#141920" stroke="#a9b4c2" stroke-dasharray="4 3"><title>Driver 2 airflow opening, 9 × 9 mm</title></rect>
  <text x="451.7" y="247.3" text-anchor="middle" font-size="13" fill="#e6ebf2">A2</text>
  <rect x="544.2" y="216.8" width="51.0" height="51.0" fill="#141920" stroke="#a9b4c2" stroke-dasharray="4 3"><title>Driver 3 airflow opening, 9 × 9 mm</title></rect>
  <text x="569.7" y="247.3" text-anchor="middle" font-size="13" fill="#e6ebf2">A3</text>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M196.7 56H763.3"/><path d="M196.7 50V62"/><path d="M763.3 50V62"/><path d="M789.3 78.0V418.0"/><path d="M783.3 78.0h12"/><path d="M783.3 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">100</text>
  <text x="801.3" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">60</text>
  <circle cx="196.7" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="184.7" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M138.7 104.0h30" fill="none"/><path d="M172.7 104.0l-8 -4v8z"/><path d="M138.7 104.0v30" fill="none"/><path d="M138.7 138.0l-4 -8h8z"/></g>
  <text x="176.7" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="134.7" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="225.0" cy="106.3" r="9.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M211.9 106.3h26.1M225.0 93.3v26.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="215.9" y="135.4" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="735.0" cy="106.3" r="9.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M721.9 106.3h26.1M735.0 93.3v26.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="744.1" y="166.7" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  95.00, 5.00</text>
  <circle cx="225.0" cy="389.7" r="9.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M211.9 389.7h26.1M225.0 376.6v26.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="215.9" y="370.6" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 55.00</text>
  <circle cx="735.0" cy="389.7" r="9.1" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M721.9 389.7h26.1M735.0 376.6v26.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="744.1" y="370.6" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  95.00, 55.00</text>
  <circle cx="729.3" cy="138.6" r="7.1" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="752.0" cy="138.6" r="7.1" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="714.2" y="142.6" text-anchor="end" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 100 × 60&nbsp;mm, square corners, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>
{:/nomarkdown}

Hole and opening coordinates are measured in millimetres from the upper-left corner of the 100 × 60 mm outline, component side up.

| Feature | X (mm) | Y (mm) | Size |
| --- | ---: | ---: | --- |
| Upper-left mounting | 5 | 5 | Ø3.2 mm, non-plated |
| Upper-right mounting | 95 | 5 | Ø3.2 mm, non-plated |
| Lower-left mounting | 5 | 55 | Ø3.2 mm, non-plated |
| Lower-right mounting | 95 | 55 | Ø3.2 mm, non-plated |
| First tie hole | 94 | 10.7 | Ø2.5 mm, non-plated |
| Second tie hole | 98 | 10.7 | Ø2.5 mm, non-plated |
| Driver 1 opening, upper-left corner | 16.68 | 24.5 | 9 × 9 mm |
| Driver 2 opening, upper-left corner | 40.50 | 24.5 | 9 × 9 mm |
| Driver 3 opening, upper-left corner | 61.32 | 24.5 | 9 × 9 mm |

## Appendix: electrical specifications {#electrical}

Every figure is a design value or a value from the parts list, as the last column says. A dash means no figure is given.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Motor supply</td><td>J3</td><td>8 V</td><td>12 V (example)</td><td>16 V</td><td>Board supply range</td></tr>
    <tr><td>Module logic supply</td><td>Modules</td><td>3 V</td><td>3.3 V</td><td>5.5 V</td><td>Pololu product page for the 2128 module</td></tr>
    <tr><td>Module motor supply</td><td>Modules</td><td>8 V</td><td>—</td><td>35 V</td><td>Pololu product page; the board range is narrower</td></tr>
    <tr><td>Surge diode</td><td>D1</td><td>—</td><td>SMBJ18A</td><td>—</td><td>Parts list</td></tr>
    <tr><td>Logic supply from host</td><td>J1 contact 1</td><td>—</td><td>3.3 V</td><td>—</td><td>Check the host current allowance</td></tr>
    <tr><td>Motor current per module</td><td>A1 to A3</td><td>—</td><td>Set on the module</td><td>—</td><td>See the carrier’s current and thermal limits</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Prime headers

Verify numbered continuity on the Prime connector with the power removed.

See all boards on the [extension boards](/extension-boards) page.

## Appendix: datasheets {#datasheets}

{::nomarkdown}
<figure class="xb-fig"><a href="/images/extensions/pololu-driver-breakout-board/a4988.pdf"><img src="/images/extensions/pololu-driver-breakout-board/a4988-datasheet-cover.png" alt="First page of the A4988 datasheet" loading="lazy" width="340"></a><figcaption><a href="/images/extensions/pololu-driver-breakout-board/a4988.pdf">A4988 datasheet</a> · Allegro MicroSystems · 20 pages.</figcaption></figure>
{:/nomarkdown}
