---
layout: default
title: Multi-motor single-axis splitter
description: Drive up to four external stepper drives from one Smoothieboard V2 Prime axis, with a separate step enable for each motor.
permalink: /extensions/multi-motor-single-axis-splitter
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-lead">Run up to four external stepper drives from one axis of a Smoothieboard V2 Prime. All motors receive the same steps and direction, and each motor’s steps can be switched off on its own, for example to square a gantry.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/multi-motor-single-axis-splitter/multi-motor-single-axis-splitter-diagram.png" alt="Top view with a host socket on the left, four white motor plugs and a row of nine indicator lights">
    <figcaption>Component-side drawing of version v01.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>4</b><span>drive outputs</span></div>
  <div class="xb-stat"><b>4</b><span>motor enables</span></div>
  <div class="xb-stat"><b>5 V</b><span>push-pull outputs</span></div>
  <div class="xb-stat"><b>9</b><span>indicator lights</span></div>
  <div class="xb-stat"><b>38 × 46 mm</b><span>board size</span></div>
  <div class="xb-stat"><b>30 × 40 mm</b><span>mounting centres</span></div>
</div>
{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  This design has not been manufactured or bench tested. Motors that share one gantry can twist or break it if only some of them move: keep motor power off until every output is checked, and keep a reachable emergency stop that removes drive power. Motor current never passes through this board.
</sl-alert>

## Tech specs {#specs}

| Feature | Value |
| --- | --- |
| Host | Smoothieboard V2 Prime header G_E (J36), 3.3 V signals |
| Outputs | Four, each with STEP, DIR, ENA, 5 V and ground |
| Output level | 5 V push-pull |
| Per-motor control | One input per motor that lets STEP through while high |
| Open inputs | Read high through 10 kΩ pull-ups |
| Output plugs | Five-contact Molex KK 2.54 mm |
| Dimensions | 38 × 46 mm, four M3 holes on a 30 × 40 mm rectangle |

This board succeeds the [original multi-motor splitter](/extensions/historical-multi-motor-single-axis-splitter) by Chris Cecil. It keeps the original’s logic function with newer parts and a different input pin order, so cables made for the original do not carry over. See [mounting dimensions](#mounting) and [electrical specifications](#electrical).

## Board tour {#tour}

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated splitter drawing">
    <div class="xb-tour-stage">
      <img src="/images/extensions/multi-motor-single-axis-splitter/multi-motor-single-axis-splitter-diagram.png" alt="Top view of the multi-motor splitter">
      <a class="xb-mk xb-pb xb-pl" href="#tour-1" style="left:10%;top:34%">1<span class="xb-pop"><b>J1 Y IN</b> — Host socket: both supplies, STEP, DIR, EN and the four per-motor enables.</span></a>
      <a class="xb-mk" href="#tour-2" style="left:45%;top:91%">2<span class="xb-pop"><b>M1</b> — Output plug for the first drive.</span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:45%;top:9%">3<span class="xb-pop"><b>M2</b> — Output plug for the second drive.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-4" style="left:88%;top:32%">4<span class="xb-pop"><b>M4</b> — Output plug for the fourth drive.</span></a>
      <a class="xb-mk xb-pr" href="#tour-5" style="left:88%;top:68%">5<span class="xb-pop"><b>M3</b> — Output plug for the third drive.</span></a>
      <a class="xb-mk" href="#tour-6" style="left:27%;top:80%">6<span class="xb-pop"><b>5V and 3V3 lights</b> — Red shows the host 5 V supply, green the 3.3 V supply.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:49%;top:80%">7<span class="xb-pop"><b>STEP, DIR and EN lights</b> — Blue lights following the three shared inputs.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:69%;top:80%">8<span class="xb-pop"><b>M1 EN to M4 EN lights</b> — Each blue light is on while that motor’s enable input is high.</span></a>
      <a class="xb-mk xb-pl" href="#tour-9" style="left:10%;top:65%">9<span class="xb-pop"><b>J7 mirror</b> — 2×5 header in line with J1, joined pin for pin through cuttable rear links.</span></a>
      <a class="xb-mk xb-pb" href="#tour-10" style="left:52%;top:40%">10<span class="xb-pop"><b>Logic</b> — 5 V logic that gates STEP for each motor and drives the outputs.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>J1 Y IN</b> — Host socket: both supplies, STEP, DIR, EN and the four per-motor enables.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>M1</b> — Output plug for the first drive.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>M2</b> — Output plug for the second drive.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>M4</b> — Output plug for the fourth drive.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>M3</b> — Output plug for the third drive.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>5V and 3V3 lights</b> — Red shows the host 5 V supply, green the 3.3 V supply.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>STEP, DIR and EN lights</b> — Blue lights following the three shared inputs.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>M1 EN to M4 EN lights</b> — Each blue light is on while that motor’s enable input is high.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>J7 mirror</b> — 2×5 header in line with J1, joined pin for pin through cuttable rear links.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Logic</b> — 5 V logic that gates STEP for each motor and drives the outputs.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to find that part.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

| J1 contact | Signal | Prime J36 pin |
| --- | --- | --- |
| 1 | Host 3.3 V | — |
| 2 | Host 5 V | — |
| 3 | STEP, shared | `PE8` |
| 4 | DIR, shared | `PJ7` |
| 5 | EN, shared | `PJ8` |
| 6 | M1 EN | `PD15` |
| 7 | M2 EN | `PB5` |
| 8 | M3 EN | `PA6` |
| 9 | M4 EN | `PA5` |
| 10 | Ground | GND |

J7 repeats the same contact numbers on a 2.54 mm header.

| M1 to M4 contact | Signal | Behaviour |
| --- | --- | --- |
| 1 | +5 V | Host 5 V supply |
| 2 | STEP | Shared STEP while this motor’s enable input is high, otherwise low |
| 3 | DIR | Follows shared DIR |
| 4 | ENA | Follows shared EN |
| 5 | GND | Signal return |

## What you need {#what-you-need}

- Smoothieboard V2 Prime with header G_E (J36) free, and a ten-way ribbon wired contact for contact.
- One external drive per motor that accepts 5 V STEP and DIR signals. The examples use the Leadshine DM542E with its S2 switch at 5 V.
- A five-contact KK 2.54 mm harness for each drive.
- Matched motors and a motor supply sized for the drives.

## Get started {#get-started}

1. With all power off, join Prime J36 to J1 with the ribbon, matching pin one.
2. Add the [configuration](#configuration) below and power the controller alone. The red, green and four motor-enable lights should be on.
3. Send `M811`. The M1 EN light should go out. Send `M810` to bring it back, and repeat for the other three with `M813`/`M812`, `M815`/`M814` and `M817`/`M816`.
4. Power off and wire the drives as in the [wiring drawing](#loads). Set the same microstep value on every drive.
5. With the motors uncoupled from the machine, apply motor power and command a short slow move. All motors should turn. Fix any motor that turns the wrong way by swapping the two wires of one of its coils with power off.
6. Couple the motors only after every direction is right.

## Configuration {#configuration}

| You want | Module | Example |
| --- | --- | --- |
| Drive four motors as one axis | V2 external actuator | `alpha` block below |
| Stop one motor’s steps on command | V2 switch, one per motor | `[switch]` block below |

```ini
[actuator]
alpha.driver = external
alpha.step_pin = PE8
alpha.dir_pin = PJ7
alpha.en_pin = PJ8
alpha.steps_per_mm = 200

[system]
step_pulse_us = 5

[switch]
motor1.enable = true
motor1.output_pin = PD15
motor1.output_type = digital
motor1.startup_state = true
motor1.ignore_on_halt = true
motor1.input_on_command = M810
motor1.input_off_command = M811

motor2.enable = true
motor2.output_pin = PB5
motor2.output_type = digital
motor2.startup_state = true
motor2.ignore_on_halt = true
motor2.input_on_command = M812
motor2.input_off_command = M813

motor3.enable = true
motor3.output_pin = PA6
motor3.output_type = digital
motor3.startup_state = true
motor3.ignore_on_halt = true
motor3.input_on_command = M814
motor3.input_off_command = M815

motor4.enable = true
motor4.output_pin = PA5
motor4.output_type = digital
motor4.startup_state = true
motor4.ignore_on_halt = true
motor4.input_on_command = M816
motor4.input_off_command = M817
```

`steps_per_mm = 200` suits 1,600 pulses per revolution on an 8 mm lead screw; change it for your drives and mechanics. `startup_state = true` lets all four motors step from boot, and `ignore_on_halt = true` keeps the choice unchanged through a halt, so these switches are not a safety stop. PB5, PA6 and PA5 are also the user SPI pins: do not configure a device on that bus at the same time.

To square a gantry, switch off the motor on the side that is already home, jog the other side slowly, then switch it on again. The controller does not know that one side moved, so home the axis afterwards. This sequence is manual.

## Wiring external drives {#loads}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Scroll the four-drive wiring drawing">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1220 1230" style="min-width:56rem;max-height:none" role="img" aria-labelledby="xb-mms-w-t"><title id="xb-mms-w-t">Smoothieboard V2 Prime header J36 joined to the splitter input J1 by a ten-way ribbon. Each of the outputs M1 to M4 wires pin 2 STEP to PUL plus, pin 3 DIR to DIR plus and pin 5 ground to DIR minus and PUL minus of its own DM542E drive. Each drive runs one stepper motor and takes 24 volts from the supply. ENA terminals are open.</title><g font-family="sans-serif"><rect x="760" y="40" width="200" height="222" rx="6" fill="#2c333b" stroke="#8c9196" stroke-width="2"/><text x="860" y="252" font-size="14" text-anchor="middle" fill="#e6ebf2" font-weight="700" paint-order="stroke" stroke="#141418" stroke-width="4">M2 drive · DM542E</text><rect x="760" y="61" width="12" height="14" fill="#c9cfd5"/><text x="778" y="73" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">PUL+</text><rect x="760" y="87" width="12" height="14" fill="#c9cfd5"/><text x="778" y="99" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">PUL−</text><rect x="760" y="113" width="12" height="14" fill="#c9cfd5"/><text x="778" y="125" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">DIR+</text><rect x="760" y="139" width="12" height="14" fill="#c9cfd5"/><text x="778" y="151" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">DIR−</text><rect x="760" y="165" width="12" height="14" fill="#c9cfd5"/><text x="778" y="177" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">ENA+</text><rect x="760" y="191" width="12" height="14" fill="#c9cfd5"/><text x="778" y="203" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">ENA−</text><rect x="948" y="61" width="12" height="14" fill="#c9cfd5"/><text x="942" y="73" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">A+</text><rect x="948" y="87" width="12" height="14" fill="#c9cfd5"/><text x="942" y="99" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">A−</text><rect x="948" y="113" width="12" height="14" fill="#c9cfd5"/><text x="942" y="125" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">B+</text><rect x="948" y="139" width="12" height="14" fill="#c9cfd5"/><text x="942" y="151" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">B−</text><rect x="948" y="165" width="12" height="14" fill="#c9cfd5"/><text x="942" y="177" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">+Vdc</text><rect x="948" y="191" width="12" height="14" fill="#c9cfd5"/><text x="942" y="203" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">GND</text><text x="830" y="201" font-size="12" text-anchor="start" fill="#a9b4c2" paint-order="stroke" stroke="#141418" stroke-width="4">ENA open</text><path d="M760 94H746V146H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M760 94H746V146H760" fill="none" stroke="#9aa1a6" stroke-width="3" stroke-linejoin="round"/><image href="/images/extensions/external-step-dir-signal-breakout/bipolar-stepper-top.png" x="1060" y="54" width="150" height="92"/><path d="M960 68H1045V78H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 68H1045V78H1064" fill="none" stroke="#5f9a6b" stroke-width="3" stroke-linejoin="round"/><path d="M960 94H1045V93H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 94H1045V93H1064" fill="none" stroke="#5f9a6b" stroke-width="3" stroke-linejoin="round"/><path d="M960 120H1045V108H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 120H1045V108H1064" fill="none" stroke="#c9952e" stroke-width="3" stroke-linejoin="round"/><path d="M960 146H1045V123H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 146H1045V123H1064" fill="none" stroke="#c9952e" stroke-width="3" stroke-linejoin="round"/><rect x="760" y="290" width="200" height="222" rx="6" fill="#2c333b" stroke="#8c9196" stroke-width="2"/><text x="860" y="502" font-size="14" text-anchor="middle" fill="#e6ebf2" font-weight="700" paint-order="stroke" stroke="#141418" stroke-width="4">M4 drive · DM542E</text><rect x="760" y="311" width="12" height="14" fill="#c9cfd5"/><text x="778" y="323" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">PUL+</text><rect x="760" y="337" width="12" height="14" fill="#c9cfd5"/><text x="778" y="349" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">PUL−</text><rect x="760" y="363" width="12" height="14" fill="#c9cfd5"/><text x="778" y="375" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">DIR+</text><rect x="760" y="389" width="12" height="14" fill="#c9cfd5"/><text x="778" y="401" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">DIR−</text><rect x="760" y="415" width="12" height="14" fill="#c9cfd5"/><text x="778" y="427" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">ENA+</text><rect x="760" y="441" width="12" height="14" fill="#c9cfd5"/><text x="778" y="453" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">ENA−</text><rect x="948" y="311" width="12" height="14" fill="#c9cfd5"/><text x="942" y="323" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">A+</text><rect x="948" y="337" width="12" height="14" fill="#c9cfd5"/><text x="942" y="349" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">A−</text><rect x="948" y="363" width="12" height="14" fill="#c9cfd5"/><text x="942" y="375" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">B+</text><rect x="948" y="389" width="12" height="14" fill="#c9cfd5"/><text x="942" y="401" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">B−</text><rect x="948" y="415" width="12" height="14" fill="#c9cfd5"/><text x="942" y="427" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">+Vdc</text><rect x="948" y="441" width="12" height="14" fill="#c9cfd5"/><text x="942" y="453" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">GND</text><text x="830" y="451" font-size="12" text-anchor="start" fill="#a9b4c2" paint-order="stroke" stroke="#141418" stroke-width="4">ENA open</text><path d="M760 344H746V396H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M760 344H746V396H760" fill="none" stroke="#9aa1a6" stroke-width="3" stroke-linejoin="round"/><image href="/images/extensions/external-step-dir-signal-breakout/bipolar-stepper-top.png" x="1060" y="304" width="150" height="92"/><path d="M960 318H1045V328H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 318H1045V328H1064" fill="none" stroke="#5f9a6b" stroke-width="3" stroke-linejoin="round"/><path d="M960 344H1045V343H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 344H1045V343H1064" fill="none" stroke="#5f9a6b" stroke-width="3" stroke-linejoin="round"/><path d="M960 370H1045V358H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 370H1045V358H1064" fill="none" stroke="#c9952e" stroke-width="3" stroke-linejoin="round"/><path d="M960 396H1045V373H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 396H1045V373H1064" fill="none" stroke="#c9952e" stroke-width="3" stroke-linejoin="round"/><rect x="760" y="590" width="200" height="222" rx="6" fill="#2c333b" stroke="#8c9196" stroke-width="2"/><text x="860" y="802" font-size="14" text-anchor="middle" fill="#e6ebf2" font-weight="700" paint-order="stroke" stroke="#141418" stroke-width="4">M3 drive · DM542E</text><rect x="760" y="611" width="12" height="14" fill="#c9cfd5"/><text x="778" y="623" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">PUL+</text><rect x="760" y="637" width="12" height="14" fill="#c9cfd5"/><text x="778" y="649" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">PUL−</text><rect x="760" y="663" width="12" height="14" fill="#c9cfd5"/><text x="778" y="675" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">DIR+</text><rect x="760" y="689" width="12" height="14" fill="#c9cfd5"/><text x="778" y="701" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">DIR−</text><rect x="760" y="715" width="12" height="14" fill="#c9cfd5"/><text x="778" y="727" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">ENA+</text><rect x="760" y="741" width="12" height="14" fill="#c9cfd5"/><text x="778" y="753" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">ENA−</text><rect x="948" y="611" width="12" height="14" fill="#c9cfd5"/><text x="942" y="623" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">A+</text><rect x="948" y="637" width="12" height="14" fill="#c9cfd5"/><text x="942" y="649" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">A−</text><rect x="948" y="663" width="12" height="14" fill="#c9cfd5"/><text x="942" y="675" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">B+</text><rect x="948" y="689" width="12" height="14" fill="#c9cfd5"/><text x="942" y="701" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">B−</text><rect x="948" y="715" width="12" height="14" fill="#c9cfd5"/><text x="942" y="727" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">+Vdc</text><rect x="948" y="741" width="12" height="14" fill="#c9cfd5"/><text x="942" y="753" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">GND</text><text x="830" y="751" font-size="12" text-anchor="start" fill="#a9b4c2" paint-order="stroke" stroke="#141418" stroke-width="4">ENA open</text><path d="M760 644H746V696H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M760 644H746V696H760" fill="none" stroke="#9aa1a6" stroke-width="3" stroke-linejoin="round"/><image href="/images/extensions/external-step-dir-signal-breakout/bipolar-stepper-top.png" x="1060" y="604" width="150" height="92"/><path d="M960 618H1045V628H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 618H1045V628H1064" fill="none" stroke="#5f9a6b" stroke-width="3" stroke-linejoin="round"/><path d="M960 644H1045V643H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 644H1045V643H1064" fill="none" stroke="#5f9a6b" stroke-width="3" stroke-linejoin="round"/><path d="M960 670H1045V658H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 670H1045V658H1064" fill="none" stroke="#c9952e" stroke-width="3" stroke-linejoin="round"/><path d="M960 696H1045V673H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 696H1045V673H1064" fill="none" stroke="#c9952e" stroke-width="3" stroke-linejoin="round"/><rect x="760" y="880" width="200" height="222" rx="6" fill="#2c333b" stroke="#8c9196" stroke-width="2"/><text x="860" y="1092" font-size="14" text-anchor="middle" fill="#e6ebf2" font-weight="700" paint-order="stroke" stroke="#141418" stroke-width="4">M1 drive · DM542E</text><rect x="760" y="901" width="12" height="14" fill="#c9cfd5"/><text x="778" y="913" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">PUL+</text><rect x="760" y="927" width="12" height="14" fill="#c9cfd5"/><text x="778" y="939" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">PUL−</text><rect x="760" y="953" width="12" height="14" fill="#c9cfd5"/><text x="778" y="965" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">DIR+</text><rect x="760" y="979" width="12" height="14" fill="#c9cfd5"/><text x="778" y="991" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">DIR−</text><rect x="760" y="1005" width="12" height="14" fill="#c9cfd5"/><text x="778" y="1017" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">ENA+</text><rect x="760" y="1031" width="12" height="14" fill="#c9cfd5"/><text x="778" y="1043" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">ENA−</text><rect x="948" y="901" width="12" height="14" fill="#c9cfd5"/><text x="942" y="913" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">A+</text><rect x="948" y="927" width="12" height="14" fill="#c9cfd5"/><text x="942" y="939" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">A−</text><rect x="948" y="953" width="12" height="14" fill="#c9cfd5"/><text x="942" y="965" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">B+</text><rect x="948" y="979" width="12" height="14" fill="#c9cfd5"/><text x="942" y="991" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">B−</text><rect x="948" y="1005" width="12" height="14" fill="#c9cfd5"/><text x="942" y="1017" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">+Vdc</text><rect x="948" y="1031" width="12" height="14" fill="#c9cfd5"/><text x="942" y="1043" font-size="13" text-anchor="end" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">GND</text><text x="830" y="1041" font-size="12" text-anchor="start" fill="#a9b4c2" paint-order="stroke" stroke="#141418" stroke-width="4">ENA open</text><path d="M760 934H746V986H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M760 934H746V986H760" fill="none" stroke="#9aa1a6" stroke-width="3" stroke-linejoin="round"/><image href="/images/extensions/external-step-dir-signal-breakout/bipolar-stepper-top.png" x="1060" y="894" width="150" height="92"/><path d="M960 908H1045V918H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 908H1045V918H1064" fill="none" stroke="#5f9a6b" stroke-width="3" stroke-linejoin="round"/><path d="M960 934H1045V933H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 934H1045V933H1064" fill="none" stroke="#5f9a6b" stroke-width="3" stroke-linejoin="round"/><path d="M960 960H1045V948H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 960H1045V948H1064" fill="none" stroke="#c9952e" stroke-width="3" stroke-linejoin="round"/><path d="M960 986H1045V963H1064" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 986H1045V963H1064" fill="none" stroke="#c9952e" stroke-width="3" stroke-linejoin="round"/><path d="M960 172H1005" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 172H1005" fill="none" stroke="#d4573f" stroke-width="3" stroke-linejoin="round"/><circle cx="1005.0" cy="172.0" r="3.5" fill="#d4573f" stroke="#fff" stroke-width="1"/><path d="M960 422H1005" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 422H1005" fill="none" stroke="#d4573f" stroke-width="3" stroke-linejoin="round"/><circle cx="1005.0" cy="422.0" r="3.5" fill="#d4573f" stroke="#fff" stroke-width="1"/><path d="M960 722H1005" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 722H1005" fill="none" stroke="#d4573f" stroke-width="3" stroke-linejoin="round"/><circle cx="1005.0" cy="722.0" r="3.5" fill="#d4573f" stroke="#fff" stroke-width="1"/><path d="M960 1012H1005" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 1012H1005" fill="none" stroke="#d4573f" stroke-width="3" stroke-linejoin="round"/><circle cx="1005.0" cy="1012.0" r="3.5" fill="#d4573f" stroke="#fff" stroke-width="1"/><path d="M1005 172V1150" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M1005 172V1150" fill="none" stroke="#d4573f" stroke-width="3" stroke-linejoin="round"/><path d="M960 198H1025" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 198H1025" fill="none" stroke="#8a9099" stroke-width="3" stroke-linejoin="round"/><circle cx="1025.0" cy="198.0" r="3.5" fill="#8a9099" stroke="#fff" stroke-width="1"/><path d="M960 448H1025" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 448H1025" fill="none" stroke="#8a9099" stroke-width="3" stroke-linejoin="round"/><circle cx="1025.0" cy="448.0" r="3.5" fill="#8a9099" stroke="#fff" stroke-width="1"/><path d="M960 748H1025" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 748H1025" fill="none" stroke="#8a9099" stroke-width="3" stroke-linejoin="round"/><circle cx="1025.0" cy="748.0" r="3.5" fill="#8a9099" stroke="#fff" stroke-width="1"/><path d="M960 1038H1025" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M960 1038H1025" fill="none" stroke="#8a9099" stroke-width="3" stroke-linejoin="round"/><circle cx="1025.0" cy="1038.0" r="3.5" fill="#8a9099" stroke="#fff" stroke-width="1"/><path d="M1025 198V1150" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M1025 198V1150" fill="none" stroke="#8a9099" stroke-width="3" stroke-linejoin="round"/><rect x="930" y="1150" width="190" height="64" rx="8" fill="#262626" stroke="#a2a2a2" stroke-width="2"/><text x="1025" y="1178" font-size="15" text-anchor="middle" fill="#e6ebf2" font-weight="700" paint-order="stroke" stroke="#141418" stroke-width="4">24 V DC supply</text><text x="1005" y="1202" font-size="17" text-anchor="middle" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">+</text><text x="1025" y="1202" font-size="17" text-anchor="middle" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">−</text><image href="/images/extensions/external-step-dir-signal-breakout/prime-2590-top.png" x="10" y="90" width="290" height="290"/><text x="10" y="60" font-size="18" text-anchor="start" fill="#e6ebf2" font-weight="700" paint-order="stroke" stroke="#141418" stroke-width="4">Smoothieboard V2 Prime</text><text x="10" y="82" font-size="14" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">header G_E (J36)</text><image href="/images/extensions/multi-motor-single-axis-splitter/multi-motor-single-axis-splitter-diagram.png" x="330" y="420" width="300" height="360"/><path d="M149 227V400H300V543H361" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M149 227V400H300V543H361" fill="none" stroke="#e6e2ea" stroke-width="3" stroke-linejoin="round"/><circle cx="148.6" cy="226.6" r="3.5" fill="#d4573f" stroke="#fff" stroke-width="1"/><circle cx="360.9" cy="543.4" r="3.5" fill="#d4573f" stroke="#fff" stroke-width="1"/><text x="10" y="420" font-size="15" text-anchor="start" fill="#e6ebf2" font-weight="700" paint-order="stroke" stroke="#141418" stroke-width="4">Ten-way ribbon</text><text x="10" y="440" font-size="13" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">J36 to J1, 1 to 1 … 10 to 10</text><path d="M445.7 453.6V68H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M445.7 453.6V68H760" fill="none" stroke="#e0a12e" stroke-width="3" stroke-linejoin="round"/><circle cx="445.7" cy="453.6" r="3.5" fill="#e0a12e" stroke="#fff" stroke-width="1"/><path d="M464.6 453.6V120H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M464.6 453.6V120H760" fill="none" stroke="#4f9fe0" stroke-width="3" stroke-linejoin="round"/><circle cx="464.6" cy="453.6" r="3.5" fill="#4f9fe0" stroke="#fff" stroke-width="1"/><path d="M502.3 453.6V146H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M502.3 453.6V146H760" fill="none" stroke="#9aa1a6" stroke-width="3" stroke-linejoin="round"/><circle cx="502.3" cy="453.6" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1"/><path d="M596.1 516.9H655V318H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M596.1 516.9H655V318H760" fill="none" stroke="#e0a12e" stroke-width="3" stroke-linejoin="round"/><circle cx="596.1" cy="516.9" r="3.5" fill="#e0a12e" stroke="#fff" stroke-width="1"/><path d="M596.1 536.1H677V370H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M596.1 536.1H677V370H760" fill="none" stroke="#4f9fe0" stroke-width="3" stroke-linejoin="round"/><circle cx="596.1" cy="536.1" r="3.5" fill="#4f9fe0" stroke="#fff" stroke-width="1"/><path d="M596.1 574.3H699V396H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M596.1 574.3H699V396H760" fill="none" stroke="#9aa1a6" stroke-width="3" stroke-linejoin="round"/><circle cx="596.1" cy="574.3" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1"/><path d="M596.1 646.0H655V618H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M596.1 646.0H655V618H760" fill="none" stroke="#e0a12e" stroke-width="3" stroke-linejoin="round"/><circle cx="596.1" cy="646.0" r="3.5" fill="#e0a12e" stroke="#fff" stroke-width="1"/><path d="M596.1 665.1H677V670H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M596.1 665.1H677V670H760" fill="none" stroke="#4f9fe0" stroke-width="3" stroke-linejoin="round"/><circle cx="596.1" cy="665.1" r="3.5" fill="#4f9fe0" stroke="#fff" stroke-width="1"/><path d="M596.1 703.4H699V696H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M596.1 703.4H699V696H760" fill="none" stroke="#9aa1a6" stroke-width="3" stroke-linejoin="round"/><circle cx="596.1" cy="703.4" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1"/><path d="M483.4 746.1V908H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M483.4 746.1V908H760" fill="none" stroke="#e0a12e" stroke-width="3" stroke-linejoin="round"/><circle cx="483.4" cy="746.1" r="3.5" fill="#e0a12e" stroke="#fff" stroke-width="1"/><path d="M464.6 746.1V960H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M464.6 746.1V960H760" fill="none" stroke="#4f9fe0" stroke-width="3" stroke-linejoin="round"/><circle cx="464.6" cy="746.1" r="3.5" fill="#4f9fe0" stroke="#fff" stroke-width="1"/><path d="M426.9 746.1V986H760" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M426.9 746.1V986H760" fill="none" stroke="#9aa1a6" stroke-width="3" stroke-linejoin="round"/><circle cx="426.9" cy="746.1" r="3.5" fill="#9aa1a6" stroke="#fff" stroke-width="1"/><path d="M10 995H46" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M10 995H46" fill="none" stroke="#e0a12e" stroke-width="3" stroke-linejoin="round"/><text x="56" y="1000" font-size="14" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">Pin 2 STEP → PUL+</text><path d="M10 1023H46" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M10 1023H46" fill="none" stroke="#4f9fe0" stroke-width="3" stroke-linejoin="round"/><text x="56" y="1028" font-size="14" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">Pin 3 DIR → DIR+</text><path d="M10 1051H46" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M10 1051H46" fill="none" stroke="#9aa1a6" stroke-width="3" stroke-linejoin="round"/><text x="56" y="1056" font-size="14" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">Pin 5 GND → DIR−, linked to PUL−</text><path d="M10 1079H46" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M10 1079H46" fill="none" stroke="#d4573f" stroke-width="3" stroke-linejoin="round"/><text x="56" y="1084" font-size="14" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">+24 V → every +Vdc</text><path d="M10 1107H46" fill="none" stroke="#151517" stroke-width="6" stroke-linejoin="round"/><path d="M10 1107H46" fill="none" stroke="#8a9099" stroke-width="3" stroke-linejoin="round"/><text x="56" y="1112" font-size="14" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">Supply − → every drive GND</text><text x="10" y="1160" font-size="14" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">Each plug: pin 1 (+5 V) and pin 4 (ENA) stay unconnected.</text><text x="10" y="1184" font-size="14" text-anchor="start" fill="#e6ebf2" paint-order="stroke" stroke="#141418" stroke-width="4">Set the S2 switch on every drive to 5 V.</text></g></svg>
  </div>
  <figcaption>Prime J36 to J1, then one DM542E and motor on each output, powered from a 24 V supply. Motor and drive drawings are representative; read the labels on your own units.</figcaption>
</figure>
{:/nomarkdown}

The ENA terminals stay open, which leaves a DM542E enabled. Do not connect contact 4 to a DM542E without checking polarity: on that drive a voltage on ENA disables it, while the controller drives EN high to enable.

## How it works {#how-it-works}

Each motor’s STEP output is the logical AND of the shared STEP and that motor’s enable input. DIR and EN are buffered separately for each output, so every drive loads its own output stage. A separate buffer runs the signal lights, so they do not load the drive outputs.

With the host cable unplugged, all inputs read high. The outputs then sit steadily high and produce no step pulses. What a steady DIR or ENA level means depends on your drive wiring.

### Indicator lights

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
<thead><tr><th></th><th><span class="xb-led xb-led-red"></span> 5V</th><th><span class="xb-led xb-led-green"></span> 3V3</th><th><span class="xb-led xb-led-blue"></span> STEP, DIR, EN</th><th><span class="xb-led xb-led-blue"></span> M1 EN to M4 EN</th></tr></thead>
<tbody>
<tr><th>Lit means</th><td>Host 5 V present</td><td>Host 3.3 V present</td><td>That input is high, or open</td><td>That motor’s step gate is open</td></tr>
<tr><th>Dark means</th><td>No 5 V, or link cut</td><td>No 3.3 V, or link cut</td><td>That input is low</td><td>That motor receives no steps</td></tr>
</tbody></table></div>
{:/nomarkdown}

## Options and jumpers {#options}

All rear links ship closed. Cut with power off.

| Rear marking | Default | When to cut |
| --- | --- | --- |
| J7 P3 LINK to J7 P9 LINK | Closed | Separate that J7 contact from J1 |
| 5V LED, 3V3 LED | Closed | Turn off a supply light |
| STEP, DIR, EN LED | Closed | Turn off a signal light |
| M1 EN LED to M4 EN LED | Closed | Turn off a motor-enable light |

## Chaining {#chaining}

J7 mirrors J1 pin for pin, for jumper wires or a second ribbon to a board that should hear the same signals. Contacts 1, 2 and 10 are always connected; contacts 3 to 9 are connected while their links are closed. Anything on J7 shares the host pins, so keep only one electrical source on each signal.

## Troubleshooting {#troubleshooting}

| When you see | It means | Do this |
| --- | --- | --- |
| Red and green lights dark | No host supply | Check the ribbon ends and measure contacts 1 and 2 of J1 |
| One motor never turns, its EN light off | Its step gate is closed | Send its on command, `M810`, `M812`, `M814` or `M816` |
| One motor never turns, its EN light on | The fault is after the gate | Check that plug’s harness, the drive’s S2 switch and its supply |
| No motor turns and the STEP light never changes | No step pulses arrive | Check `alpha.step_pin` and that nothing else uses PE8 |
| All drives show disabled | Contact 4 is wired to a drive with the opposite polarity | Disconnect ENA and check the drive manual |
| Axis travels the wrong distance | Microstep setting differs from the configuration | Match every drive and `steps_per_mm` |

## Downloads {#downloads}

| File | Description |
| --- | --- |
| [Schematic PDF](/images/extensions/multi-motor-single-axis-splitter/multi-motor-single-axis-splitter-schematic.pdf) | Version v01 circuit |
| [Bill of materials CSV](/images/extensions/multi-motor-single-axis-splitter/multi-motor-single-axis-splitter-bom.csv) | Parts and footprints |
| [Top drawing PNG](/images/extensions/multi-motor-single-axis-splitter/multi-motor-single-axis-splitter-diagram.png) | Component-side view |
| [DM542E manual](/images/extensions/external-step-dir-signal-breakout/datasheets/dm542e.pdf) | Drive used in the wiring drawing |
| [SN74AHCT132](https://www.ti.com/lit/ds/symlink/sn74ahct132.pdf), [SN74ACT240](https://www.ti.com/lit/ds/symlink/sn74act240.pdf), [SN74HCT541](https://www.ti.com/lit/ds/symlink/sn74hct541.pdf) | Logic datasheets |

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-mms-mount-t">
  <title id="xb-mms-mount-t">Mounting drawing of the multi-motor splitter, component side: outline 38 by 46 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="339.6" y="78.0" width="280.9" height="340.0" rx="7.4" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M339.6 56H620.4"/><path d="M339.6 50V62"/><path d="M620.4 50V62"/><path d="M646.4 78.0V418.0"/><path d="M640.4 78.0h12"/><path d="M640.4 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">38</text>
  <text x="658.4" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">46</text>
  <circle cx="339.6" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="327.6" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M281.6 104.0h30" fill="none"/><path d="M315.6 104.0l-8 -4v8z"/><path d="M281.6 104.0v30" fill="none"/><path d="M281.6 138.0l-4 -8h8z"/></g>
  <text x="319.6" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="277.6" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="369.1" cy="100.2" r="11.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M353.3 100.2h31.7M369.1 84.3v31.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="357.3" y="132.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  4.00, 3.00</text>
  <circle cx="590.9" cy="100.2" r="11.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M575.0 100.2h31.7M590.9 84.3v31.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="602.7" y="132.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  34.00, 3.00</text>
  <circle cx="369.1" cy="395.8" r="11.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M353.3 395.8h31.7M369.1 380.0v31.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="357.3" y="374.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  4.00, 43.00</text>
  <circle cx="590.9" cy="395.8" r="11.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M575.0 395.8h31.7M590.9 380.0v31.7" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="602.7" y="374.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  34.00, 43.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 38 × 46&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>4.00</td><td>3.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>34.00</td><td>3.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>4.00</td><td>43.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>34.00</td><td>43.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
  </tbody>
</table></div>

{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
<thead><tr><th>Parameter</th><th>Basis and conditions</th><th>Lower</th><th>Nominal</th><th>Upper</th></tr></thead>
<tbody>
<tr><td>Input high threshold</td><td>Logic datasheets; suits 3.3 V host signals</td><td>—</td><td>—</td><td>2.0 V</td></tr>
<tr><td>Open input</td><td>Design: 10 kΩ pull-up</td><td>—</td><td>3.3 V</td><td>—</td></tr>
<tr><td>5 V current, logic</td><td>All inputs high, datasheet worst case</td><td>—</td><td>—</td><td>about 36 mA</td></tr>
<tr><td>5 V current, lights</td><td>Simulation, all signal lights and red light</td><td>—</td><td>16 mA</td><td>—</td></tr>
<tr><td>5 V current, drive inputs</td><td>Four DM542E with STEP and DIR high, from the manual</td><td>—</td><td>80 mA</td><td>128 mA</td></tr>
<tr><td>5 V current, total</td><td>Sum of the three 5 V rows above, from the controller regulator</td><td>—</td><td>—</td><td>about 180 mA</td></tr>
<tr><td>Output high at 24 mA</td><td>SN74ACT240 with a 4.5 V supply, over temperature</td><td>3.76 V</td><td>—</td><td>—</td></tr>
<tr><td>Output current</td><td>SN74ACT240 per signal</td><td>—</td><td>—</td><td>24 mA</td></tr>
</tbody></table></div>
{:/nomarkdown}

The controller’s shared 5 V regulator is rated about 3 A for everything on it, so allow about 0.2 A of that for this board and four drives. A DM542E asks for 4.5 to 5 V as a high level. The datasheet limits do not prove that margin at every load and temperature: measure the high level at the drive terminals before relying on it.

The outputs have no added short-circuit or surge protection, and the grounds are common between host and drive inputs.

## Appendix: simulation and checks {#simulation}

KiCad electrical and layout rule checks report no errors, and the logic function was checked in a model. Signal timing with real cables, drive compatibility and the squaring sequence have not been measured.
