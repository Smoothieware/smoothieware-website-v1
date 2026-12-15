---
layout: default
title: External STEP/DIR breakout with indicators
description: Route three axes from Smoothieboard V2 Prime to external stepper drives and check the host rails and shared enable signal.
permalink: /extensions/external-step-dir-signal-breakout
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-lead">Connect three external stepper drives to one Smoothieboard V2 Prime header. Three lights show the host’s 5 V and 3.3 V supplies and the level of its shared enable signal.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/external-step-dir-signal-breakout/external-step-dir-signal-breakout-diagram.png" alt="Top view with three drive headers above three indicator lights and two host sockets">
    <figcaption>Component-side drawing with X, Y and Z across the top.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>3</b><span>axes</span></div>
  <div class="xb-stat"><b>1</b><span>shared enable</span></div>
  <div class="xb-stat"><b>3.3 V</b><span>host logic</span></div>
  <div class="xb-stat"><b>3</b><span>indicator lights</span></div>
  <div class="xb-stat"><b>70 × 40 mm</b><span>board size</span></div>
  <div class="xb-stat"><b>60 × 30 mm</b><span>mounting centres</span></div>
</div>
{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Keep motor power on the drives’ power terminals. The breakout passes 3.3 V logic directly from the controller. Use a suitable interface for a drive that needs different input levels or current. Secure the motors and disconnect drive power before changing drive or motor wiring.
</sl-alert>

## Tech specs {#specs}

| Feature | Value |
| --- | --- |
| Host | Smoothieboard V2 Prime J37 with the pins in the table below |
| Drive outputs | X, Y and Z with independent STEP and DIR and shared EN |
| Output plugs | Five-contact Molex KK 2.54 mm |
| Supply on output contact V | Open by default. Select host 3.3 V or 5 V with one rear link |
| Signal routing | Direct 3.3 V logic from the host. Output supply selection leaves the logic level unchanged |
| Dimensions | 70 × 40 mm with four Ø3.2 mm mounting holes and six Ø3.2 mm restraint holes |

See [mounting dimensions](#mounting) and [electrical specifications](#electrical) before making a harness. The [original passive breakout](/extensions/historical-external-stepper-signal-breakout) uses the same host and drive contact order and has different mounting dimensions.

## Board tour {#tour}

Hold the board with X, Y and Z at the top. The host ribbon plugs in at the bottom left.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated breakout drawing">
    <div class="xb-tour-stage">
      <img src="/images/extensions/external-step-dir-signal-breakout/external-step-dir-signal-breakout-diagram.png" alt="Top view of the external STEP/DIR breakout">
      <a class="xb-mk" href="#tour-1" style="left:25%;top:88%">1<span class="xb-pop"><b>Y IN</b> — Receives host power and the STEP, DIR and EN signals.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-2" style="left:23%;top:23%">2<span class="xb-pop"><b>X</b> — Connects the X-axis drive.</span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:49%;top:23%">3<span class="xb-pop"><b>Y</b> — Connects the Y-axis drive.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:75%;top:23%">4<span class="xb-pop"><b>Z</b> — Connects the Z-axis drive.</span></a>
      <a class="xb-mk" href="#tour-5" style="left:41%;top:67%">5<span class="xb-pop"><b>5V POWER</b> — The red light monitors the host’s 5 V supply.</span></a>
      <a class="xb-mk" href="#tour-6" style="left:51%;top:67%">6<span class="xb-pop"><b>3V3 POWER</b> — The green light monitors the host’s 3.3 V supply.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:61%;top:67%">7<span class="xb-pop"><b>EN HIGH</b> — The blue light follows a high level on the common enable line.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:73%;top:88%">8<span class="xb-pop"><b>Y SHARE</b> — Passes both host supplies and ground. Rear links select which signals it shares.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Y IN</b> — Receives host power and the STEP, DIR and EN signals.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>X</b> — Connects the X-axis drive.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Y</b> — Connects the Y-axis drive.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Z</b> — Connects the Z-axis drive.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>5V POWER</b> — The red light monitors the host’s 5 V supply.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>3V3 POWER</b> — The green light monitors the host’s 3.3 V supply.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>EN HIGH</b> — The blue light follows a high level on the common enable line.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Y SHARE</b> — Passes both host supplies and ground. Rear links select which signals it shares.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to find that part. Each drive connector has two restraint holes just below it.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

| Contact | Y IN signal | Prime J37 pin | Y SHARE |
| --- | --- | --- | --- |
| 1 | Host 3.3 V | 3.3 V | Straight through |
| 2 | Host 5 V | 5 V | Straight through |
| 3 | X DIR | `PB1` | Contact 3, open link |
| 4 | X STEP | `PJ4` | Contact 4, open link |
| 5 | Y STEP | `PA4` | Contact 5, open link |
| 6 | Z STEP | `PG0` | Contact 6, open link |
| 7 | Y DIR | `PJ3` | Contact 7, open link |
| 8 | Z DIR | `PG1` | Contact 8, open link |
| 9 | Shared EN | `PJ2` | Contact 9, open link |
| 10 | Ground | GND | Straight through |

At each X, Y and Z output, read the contacts left to right with the drive headers at the top. The first contact is V.

| Contact | Marking | Connection |
| --- | --- | --- |
| 1 | V | Open with both voltage links open |
| 2 | STEP | This axis’s step pulse |
| 3 | DIR | This axis’s direction |
| 4 | EN | Same host enable on all three outputs |
| 5 | G | Logic return |

## What you need {#what-you-need}

- Smoothieboard V2 Prime with its J37 pins available and a keyed cable wired straight through.
- A five-contact KK 2.54 mm harness per drive. Check the mating housing and contact positions against the breakout.
- An external drive, its matched motor and a motor supply sized for the drive.
- For a Leadshine DM542E, a regulated 5 V signal supply and two suitable 3.3 V-controlled open-drain channels per drive. An open-drain channel pulls its output low when driven and otherwise releases it.

## Get started {#get-started}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Check the two host rails with only the controller connected.">
<svg viewBox="0 0 920 540" role="img" aria-labelledby="xb-step-dir-start-title">
  <title id="xb-step-dir-start-title">Controller-only check with Prime J37 connected to Y IN</title>
  <g fill="#e6ebf2" font-family="sans-serif" font-size="21">
    <text x="35" y="46">Smoothieboard V2 Prime</text>
    <text x="580" y="46">External STEP/DIR breakout</text>
  </g>
  <image href="/images/extensions/external-step-dir-signal-breakout/prime-2590-top.png" x="35" y="64" width="464" height="464"/>
  <image href="/images/extensions/external-step-dir-signal-breakout/external-step-dir-signal-breakout-diagram.png" x="580" y="64" width="288" height="168"/>
  <path d="M257 317H489Q539 317 539 367V408H644Q684 408 684 368V208" fill="none" stroke="#171719" stroke-width="15"/>
  <path d="M257 317H489Q539 317 539 367V408H644Q684 408 684 368V208" fill="none" stroke="#72b4f7" stroke-width="8"/>
  <g fill="#72b4f7" stroke="#141418" stroke-width="2">
    <circle cx="257" cy="317" r="7"/>
    <circle cx="684" cy="208" r="7"/>
  </g>
  <g fill="#e6ebf2" font-family="sans-serif" font-size="17">
    <text x="148" y="306" paint-order="stroke" stroke="#141418" stroke-width="5">Prime J37</text>
    <text x="695" y="264">Y IN</text>
    <text x="568" y="452">Keyed cable, pins 1–10 straight through</text>
    <text x="568" y="491">Leave X, Y, Z and Y SHARE empty.</text>
  </g>
</svg>
  </div>
  <figcaption>Check the two host rails with only the controller connected.</figcaption>
</figure>
{:/nomarkdown}

1. Turn off the controller and the drive supply. Leave the two output voltage links and the seven signal-sharing links open.
2. Connect Prime J37 to Y IN with the pin-one ends matched. Leave Y SHARE empty.
3. Power the controller alone. Check for the red and green lights and measure the two incoming rails if either light is dark.
4. Turn the controller off again. Connect the X output to the drive interface following the [drive wiring](#loads). Power the controller and signal supply to configure X and check STEP and DIR at the drive terminals. Leave motor power off.
5. Secure the motor, apply drive power and command a short move with the motor unloaded. Confirm direction before coupling the motor to the machine.

The red and green lights show which host rails are present. The blue light should follow the electrical level on EN whenever the 3.3 V rail and its LED link are present.

## Configuration {#configuration}

| You want | Module | Example |
| --- | --- | --- |
| Move one external axis | V2 external actuator | Use the alpha settings and leave the other breakout outputs empty |
| Move independent X, Y and Z axes | V2 external actuators | Assign the three STEP/DIR pairs using the complete example below |

Set up each external axis in the V2 actuator section. Reuse an existing actuator section if there is one. Free each J37 pin from any other firmware setting before assigning it here.

```ini
[actuator]
alpha.driver = external
alpha.step_pin = PJ4
alpha.dir_pin = PB1
alpha.en_pin = nc
alpha.steps_per_mm = 40

beta.driver = external
beta.step_pin = PA4
beta.dir_pin = PJ3
beta.en_pin = nc
beta.steps_per_mm = 40

gamma.driver = external
gamma.step_pin = PG0
gamma.dir_pin = PG1
gamma.en_pin = nc
gamma.steps_per_mm = 200

[system]
step_pulse_us = 5
```

These settings assume 1,600 pulses per revolution, 40 mm of belt travel per revolution on X and Y, and an 8 mm lead screw on Z. Change the steps per millimetre to match your drive settings and mechanics. With `en_pin = nc`, the firmware leaves the shared enable pin unassigned. If your installation uses that line, check the drive’s enable polarity and use one firmware owner for `PJ2`. Test the enable state with motor power off.

## Wiring external drives {#loads}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Scroll the three-drive wiring drawing">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 895" role="img" aria-labelledby="xb-step-dir-drives-title">
<title id="xb-step-dir-drives-title">Three separately powered DM542E drives and their motors</title>
<desc>Each breakout output connects STEP, DIR and ground to two open-drain channels. Their outputs connect to the matching drive control inputs. Each motor is wired to its drive, and each drive receives a separate 24 V branch.</desc>
<g font-family="sans-serif" fill="#e6ebf2" font-size="17">
<text x="35" y="38" text-anchor="start" font-size="20">From Prime J37</text>
<text x="35" y="70" text-anchor="start" font-size="15">Keyed cable to Y IN</text>
<text x="312" y="38" text-anchor="start" font-size="20">3.3 V-controlled interfaces</text>
<text x="630" y="38" text-anchor="start" font-size="20">DM542E · S2 at 5 V</text>
<text x="867" y="38" text-anchor="start" font-size="20">Stepper motors</text>
<image href="/images/extensions/external-step-dir-signal-breakout/external-step-dir-signal-breakout-diagram.png" x="0" y="0" width="216" height="126" transform="translate(207 114) rotate(90)"/>
<path d="M103 91V192H99" fill="none" stroke="#151517" stroke-width="9" stroke-linejoin="round"/>
<path d="M103 91V192H99" fill="none" stroke="#72b4f7" stroke-width="4" stroke-linejoin="round"/>
<circle cx="99" cy="192" r="4.6" fill="#72b4f7" stroke="#151517" stroke-width="1.5"/>
<image href="/images/extensions/external-step-dir-signal-breakout/dm542e-top.png" x="0" y="0" width="236" height="151" transform="translate(762 110) rotate(90)"/>
<image href="/images/extensions/external-step-dir-signal-breakout/bipolar-stepper-top.png" x="850" y="125" width="162" height="98"/>
<path d="M623.0 152H600V102H822V176H850" fill="none" stroke="#151517" stroke-width="9" stroke-linejoin="round"/>
<path d="M623.0 152H600V102H822V176H850" fill="none" stroke="#a8b7c8" stroke-width="4" stroke-linejoin="round"/>
<path d="M532 171H623.0" fill="none" stroke="#151517" stroke-width="9" stroke-linejoin="round"/>
<path d="M532 171H623.0" fill="none" stroke="#ecbb5e" stroke-width="4" stroke-linejoin="round"/>
<circle cx="623.0" cy="171" r="4.6" fill="#ecbb5e" stroke="#151517" stroke-width="1.5"/>
<text x="528" y="163" text-anchor="end" font-size="15">24 V branch</text>
<text x="528" y="184" text-anchor="end" font-size="14">+Vdc and GND</text>
<text x="872" y="239" text-anchor="start" font-size="15">X · A± and B±</text>
<path d="M191 165H273V290H312" fill="none" stroke="#151517" stroke-width="9" stroke-linejoin="round"/>
<path d="M191 165H273V290H312" fill="none" stroke="#72b4f7" stroke-width="4" stroke-linejoin="round"/>
<circle cx="191" cy="165" r="4.6" fill="#72b4f7" stroke="#151517" stroke-width="1.5"/>
<rect x="312" y="265" width="200" height="51" rx="3" fill="#24272b" stroke="#5d6874"/>
<text x="324" y="285" text-anchor="start" font-size="16">X · Open drain × 2</text>
<text x="324" y="305" text-anchor="start" font-size="13">STEP, DIR and signal return</text>
<path d="M512 290H623.0" fill="none" stroke="#151517" stroke-width="9" stroke-linejoin="round"/>
<path d="M512 290H623.0" fill="none" stroke="#72b4f7" stroke-width="4" stroke-linejoin="round"/>
<circle cx="623.0" cy="290" r="4.6" fill="#72b4f7" stroke="#151517" stroke-width="1.5"/>
<text x="565" y="279" text-anchor="middle" font-size="15">P1</text>
<text x="565" y="311" text-anchor="middle" font-size="14">PUL− / DIR−</text>
<text x="314" y="341" text-anchor="start" font-size="14">5 V signal supply feeds PUL+ and DIR+</text>
<image href="/images/extensions/external-step-dir-signal-breakout/dm542e-top.png" x="0" y="0" width="236" height="151" transform="translate(762 358) rotate(90)"/>
<image href="/images/extensions/external-step-dir-signal-breakout/bipolar-stepper-top.png" x="850" y="373" width="162" height="98"/>
<path d="M623.0 400H600V350H822V424H850" fill="none" stroke="#151517" stroke-width="9" stroke-linejoin="round"/>
<path d="M623.0 400H600V350H822V424H850" fill="none" stroke="#a8b7c8" stroke-width="4" stroke-linejoin="round"/>
<path d="M532 419H623.0" fill="none" stroke="#151517" stroke-width="9" stroke-linejoin="round"/>
<path d="M532 419H623.0" fill="none" stroke="#ecbb5e" stroke-width="4" stroke-linejoin="round"/>
<circle cx="623.0" cy="419" r="4.6" fill="#ecbb5e" stroke="#151517" stroke-width="1.5"/>
<text x="528" y="411" text-anchor="end" font-size="15">24 V branch</text>
<text x="528" y="432" text-anchor="end" font-size="14">+Vdc and GND</text>
<text x="872" y="487" text-anchor="start" font-size="15">Y · A± and B±</text>
<path d="M191 222H249V538H312" fill="none" stroke="#151517" stroke-width="9" stroke-linejoin="round"/>
<path d="M191 222H249V538H312" fill="none" stroke="#72b4f7" stroke-width="4" stroke-linejoin="round"/>
<circle cx="191" cy="222" r="4.6" fill="#72b4f7" stroke="#151517" stroke-width="1.5"/>
<rect x="312" y="513" width="200" height="51" rx="3" fill="#24272b" stroke="#5d6874"/>
<text x="324" y="533" text-anchor="start" font-size="16">Y · Open drain × 2</text>
<text x="324" y="553" text-anchor="start" font-size="13">STEP, DIR and signal return</text>
<path d="M512 538H623.0" fill="none" stroke="#151517" stroke-width="9" stroke-linejoin="round"/>
<path d="M512 538H623.0" fill="none" stroke="#72b4f7" stroke-width="4" stroke-linejoin="round"/>
<circle cx="623.0" cy="538" r="4.6" fill="#72b4f7" stroke="#151517" stroke-width="1.5"/>
<text x="565" y="527" text-anchor="middle" font-size="15">P1</text>
<text x="565" y="559" text-anchor="middle" font-size="14">PUL− / DIR−</text>
<text x="314" y="589" text-anchor="start" font-size="14">5 V signal supply feeds PUL+ and DIR+</text>
<image href="/images/extensions/external-step-dir-signal-breakout/dm542e-top.png" x="0" y="0" width="236" height="151" transform="translate(762 606) rotate(90)"/>
<image href="/images/extensions/external-step-dir-signal-breakout/bipolar-stepper-top.png" x="850" y="621" width="162" height="98"/>
<path d="M623.0 648H600V598H822V672H850" fill="none" stroke="#151517" stroke-width="9" stroke-linejoin="round"/>
<path d="M623.0 648H600V598H822V672H850" fill="none" stroke="#a8b7c8" stroke-width="4" stroke-linejoin="round"/>
<path d="M532 667H623.0" fill="none" stroke="#151517" stroke-width="9" stroke-linejoin="round"/>
<path d="M532 667H623.0" fill="none" stroke="#ecbb5e" stroke-width="4" stroke-linejoin="round"/>
<circle cx="623.0" cy="667" r="4.6" fill="#ecbb5e" stroke="#151517" stroke-width="1.5"/>
<text x="528" y="659" text-anchor="end" font-size="15">24 V branch</text>
<text x="528" y="680" text-anchor="end" font-size="14">+Vdc and GND</text>
<text x="872" y="735" text-anchor="start" font-size="15">Z · A± and B±</text>
<path d="M191 279H225V786H312" fill="none" stroke="#151517" stroke-width="9" stroke-linejoin="round"/>
<path d="M191 279H225V786H312" fill="none" stroke="#72b4f7" stroke-width="4" stroke-linejoin="round"/>
<circle cx="191" cy="279" r="4.6" fill="#72b4f7" stroke="#151517" stroke-width="1.5"/>
<rect x="312" y="761" width="200" height="51" rx="3" fill="#24272b" stroke="#5d6874"/>
<text x="324" y="781" text-anchor="start" font-size="16">Z · Open drain × 2</text>
<text x="324" y="801" text-anchor="start" font-size="13">STEP, DIR and signal return</text>
<path d="M512 786H623.0" fill="none" stroke="#151517" stroke-width="9" stroke-linejoin="round"/>
<path d="M512 786H623.0" fill="none" stroke="#72b4f7" stroke-width="4" stroke-linejoin="round"/>
<circle cx="623.0" cy="786" r="4.6" fill="#72b4f7" stroke="#151517" stroke-width="1.5"/>
<text x="565" y="775" text-anchor="middle" font-size="15">P1</text>
<text x="565" y="807" text-anchor="middle" font-size="14">PUL− / DIR−</text>
<text x="314" y="837" text-anchor="start" font-size="14">5 V signal supply feeds PUL+ and DIR+</text>
</g>
</svg>
  </div>
  <figcaption>Connect the three axes the same way. Each yellow line is a separate motor-supply feed and return. The 5 V signal supply feeds the optocoupler inputs.</figcaption>
</figure>
{:/nomarkdown}

For the [Leadshine DM542E](/images/extensions/external-step-dir-signal-breakout/datasheets/dm542e.pdf), set S2 to 5 V. Give each drive one open-drain channel for PUL− and one for DIR−. Connect the X, Y or Z STEP and DIR pins to the channel inputs. Tie each channel return to the breakout’s G contact and to the negative terminal of the regulated 5 V signal supply.

Connect PUL+ and DIR+ to the separate 5 V positive terminal. Measure at the drive inputs with motor power off. Check a pulse width of at least 2.5 µs and a direction lead time of at least 5 µs. Reserve the breakout’s V contact by leaving both voltage links open in this installation.

Wire the 24 V motor supply to each drive’s power connector through a separate branch of the distribution block. Connect the A and B winding pairs to their own drive and set the drive current and microstep switches for the motor. For the first test leave the two ENA contacts on each drive open. The drives can energize their motors when powered.

### Terminal schedule for each axis

| From | To | What it carries |
| --- | --- | --- |
| Output STEP through its open-drain channel | P1 PUL− | Step pulses |
| Output DIR through its open-drain channel | P1 DIR− | Direction |
| Regulated 5 V positive | P1 PUL+ and DIR+ | Drive optocoupler supply |
| Output G, both channel returns and 5 V negative | Common signal return | Logic reference |
| 24 V supply positive and return | P3 +Vdc and GND | Drive power |
| Motor winding pairs | P3 A+, A−, B+, B− | Motor current |

For a discrete open-drain channel, connect the breakout signal to the gate of an [AO3400A MOSFET](/images/extensions/external-step-dir-signal-breakout/datasheets/ao3400a.pdf) through 100 Ω. Fit a 100 kΩ resistor from gate to source. Connect the source to the signal return and the drain to the drive minus input. Use one channel per signal. Check that the input current and pulse timing meet the drive manual with motor power off.

Use shielded cable for the drive control inputs. Route the control harness separately from the motor and drive power harness. Match the names printed on the drive terminals.

## How it works {#how-it-works}

The X, Y and Z pairs run from Y IN to their respective outputs. EN runs directly to contact 4 on all three outputs. A separate [Schmitt-trigger buffer](/images/extensions/external-step-dir-signal-breakout/datasheets/sn74lvc1g17.pdf) senses EN through a 4.7 kΩ resistor and drives the blue light. A 100 kΩ pull-down defines the observer input if EN floats.

{::nomarkdown}
<div class="xb-tablewrap">
  <table class="xb-leds">
    <thead><tr><th></th><th><span class="xb-led xb-led-red"></span> 5V POWER</th><th><span class="xb-led xb-led-green"></span> 3V3 POWER</th><th><span class="xb-led xb-led-blue"></span> EN HIGH</th></tr></thead>
    <tbody>
      <tr><th>Where</th><td>Left</td><td>Centre</td><td>Right</td></tr>
      <tr><th>Lit means</th><td>Host 5 V reaches the light</td><td>Host 3.3 V reaches the light</td><td>EN is high while the observer has power</td></tr>
      <tr><th>Dark means</th><td>Check host 5 V and the rear LED link</td><td>Check host 3.3 V and the rear LED link</td><td>Check EN, host 3.3 V and the rear LED link</td></tr>
    </tbody>
  </table>
</div>
{:/nomarkdown}

## Options and jumpers {#options}

With power off, set the rear links for your wiring.

| Rear marking | Default | When to change it |
| --- | --- | --- |
| 3V3 OUT | Open | Bridge for host 3.3 V on V, with 5V OUT open |
| 5V OUT | Open | Bridge for host 5 V on V, with 3V3 OUT open |
| 5V POWER LED | Closed | Open to disable the red light |
| 3V3 POWER LED | Closed | Open to disable the green light |
| EN HIGH LED | Closed | Open to disable the blue light |
| 3–9 | Open | Bridge a numbered link to share that signal with Y SHARE |

Close at most one voltage link. Closing both joins the two host rails. Use an external supply for the drive interface when its load exceeds the host rail budget.

## Chaining {#chaining}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Bridge links 3 and 4 on the first breakout to send the same X commands to the second. Other signal links stay open.">
<svg viewBox="0 0 900 440" role="img" aria-labelledby="xb-step-dir-chain-title">
  <title id="xb-step-dir-chain-title">Two identical breakouts sharing X STEP and X DIR</title>
  <g fill="#e6ebf2" font-family="sans-serif" font-size="21">
    <text x="50" y="40">Breakout 1 · Prime connected to Y IN</text>
    <text x="520" y="40">Breakout 2</text>
  </g>
  <image href="/images/extensions/external-step-dir-signal-breakout/external-step-dir-signal-breakout-diagram.png" x="50" y="66" width="360" height="210"/>
  <image href="/images/extensions/external-step-dir-signal-breakout/external-step-dir-signal-breakout-diagram.png" x="520" y="66" width="360" height="210"/>
  <path d="M280 246V325Q280 350 305 350H625Q650 350 650 325V246" fill="none" stroke="#171719" stroke-width="15"/>
  <path d="M280 246V325Q280 350 305 350H625Q650 350 650 325V246" fill="none" stroke="#72b4f7" stroke-width="8"/>
  <g fill="#72b4f7" stroke="#141418" stroke-width="2">
    <circle cx="280" cy="246" r="7"/>
    <circle cx="650" cy="246" r="7"/>
  </g>
  <g fill="#e6ebf2" font-family="sans-serif" font-size="18">
    <text x="295" y="298">Y SHARE</text>
    <text x="664" y="298">Y IN</text>
    <text x="465" y="333" text-anchor="middle">3 → 3 X DIR · 4 → 4 X STEP</text>
    <text x="465" y="390" text-anchor="middle">1: 3.3 V · 2: 5 V · 10: GND, all straight through</text>
  </g>
</svg>
  </div>
  <figcaption>Bridge links 3 and 4 on the first breakout to send the same X commands to the second. Other signal links stay open.</figcaption>
</figure>
{:/nomarkdown}

Contacts 1, 2 and 10 pass straight through. Contacts 3–9 also pass to the same contact number if the corresponding rear link is closed. Every signal on those seven contacts already serves one or more local drive outputs.

A second breakout can listen to the same X, Y and Z commands if the interface load and timing fit the host outputs. It receives copies of those commands and adds no independent axes. Keep one electrical driver on each shared signal, use the same return, and check the waveform at the furthest drive.

## Troubleshooting {#troubleshooting}

| What you see | Check | What to do |
| --- | --- | --- |
| Both power lights are dark | Host cable or controller power | Match both ends of the keyed cable and measure 5 V and 3.3 V at Y IN |
| Blue light is dark while a drive moves | Actual EN state, 3.3 V and LED link | Measure EN. An unassigned enable pin does not need to be high for the drive to move |
| Motor holds position but never moves | STEP pulse at the drive and drive voltage selector | Check the open-drain interface and confirm S2 and the signal supply match |
| Axis travels the wrong distance | Microstep switches and steps per millimetre | Set the firmware to the drive’s pulses per revolution and machine travel |
| Nothing reaches an output’s V contact | Rear output links | Select one supply if the circuit needs it. Keep both links open for the DM542E example |
| Nothing reaches a Y SHARE signal | Matching rear link | Bridge only the link for the signal the next board should receive |

When reporting a problem, include the controller header, output, drive model, selector positions and measured signal levels.

## Downloads {#downloads}

| File | Description |
| --- | --- |
| [Schematic PDF](/images/extensions/external-step-dir-signal-breakout/external-step-dir-signal-breakout-schematic.pdf) | Host pins, signal links, and indicator circuit |
| [Bill of materials CSV](/images/extensions/external-step-dir-signal-breakout/external-step-dir-signal-breakout-bom.csv) | Part values and footprints |
| [Top drawing PNG](/images/extensions/external-step-dir-signal-breakout/external-step-dir-signal-breakout-diagram.png) | Component-side view |

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-step-dir-mount-t">
  <title id="xb-step-dir-mount-t">Mounting drawing of the External STEP/DIR signal breakout, component side: outline 70 by 40 millimetres with 4 mounting holes and 6 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="182.5" y="78.0" width="595.0" height="340.0" rx="8.5" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M182.5 56H777.5"/><path d="M182.5 50V62"/><path d="M777.5 50V62"/><path d="M803.5 78.0V418.0"/><path d="M797.5 78.0h12"/><path d="M797.5 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">70</text>
  <text x="815.5" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">40</text>
  <circle cx="182.5" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="170.5" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M124.5 104.0h30" fill="none"/><path d="M158.5 104.0l-8 -4v8z"/><path d="M124.5 104.0v30" fill="none"/><path d="M124.5 138.0l-4 -8h8z"/></g>
  <text x="162.5" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="120.5" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="225.0" cy="120.5" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M207.4 120.5h35.2M225.0 102.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="211.4" y="154.1" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="735.0" cy="120.5" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M717.4 120.5h35.2M735.0 102.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="748.6" y="154.1" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  65.00, 5.00</text>
  <circle cx="225.0" cy="375.5" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M207.4 375.5h35.2M225.0 357.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="211.4" y="351.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 35.00</text>
  <circle cx="735.0" cy="375.5" r="13.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M717.4 375.5h35.2M735.0 357.9v35.2" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="748.6" y="351.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  65.00, 35.00</text>
  <circle cx="283.6" cy="181.7" r="13.6" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="353.4" cy="181.7" r="13.6" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="445.1" cy="181.7" r="13.6" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="514.9" cy="181.7" r="13.6" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="606.6" cy="181.7" r="13.6" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="676.4" cy="181.7" r="13.6" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="480.0" y="159.1" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 70 × 40&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>65.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>35.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>65.00</td><td>35.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>11.90</td><td>12.20</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>20.10</td><td>12.20</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>30.90</td><td>12.20</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>39.10</td><td>12.20</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>49.90</td><td>12.20</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>58.10</td><td>12.20</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Keep space above the three drive sockets for their plugs and use the pairs of restraint holes to carry harness pull. The four corner holes take M3 hardware. The cable-restraint holes are also Ø3.2 mm.

## Appendix: electrical specifications {#electrical}

{::nomarkdown}
<div class="xb-tablewrap">
  <table class="xb-elec">
    <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
    <tbody>
      <tr><td>Logic supply</td><td>Y IN contact 1</td><td>—</td><td>3.3 V</td><td>—</td><td>Host interface. Supplies the green light and the EN observer</td></tr>
      <tr><td>5 V supply</td><td>Y IN contact 2</td><td>—</td><td>5 V</td><td>—</td><td>Host interface. Supplies the red light</td></tr>
      <tr><td>Drive signal level</td><td>STEP, DIR, EN</td><td>0 V logic low</td><td>3.3 V logic high</td><td>—</td><td>Direct host signals. Drive loading must fit the host GPIO</td></tr>
      <tr><td>Observer input load</td><td>EN held at 3.0 V</td><td>24 µA</td><td>29 µA</td><td>34 µA</td><td>Rounded DC model with ±1% resistors and ±5 µA input leakage. Excludes the drive loads</td></tr>
      <tr><td>Output supply</td><td>X, Y and Z contact V</td><td>—</td><td>Open, 3.3 V or 5 V</td><td>—</td><td>Follows the one selected host rail. Current is limited by the host and attached wiring</td></tr>
    </tbody>
  </table>
</div>
{:/nomarkdown}

### Component stress limits

The [buffer datasheet](/images/extensions/external-step-dir-signal-breakout/datasheets/sn74lvc1g17.pdf) lists absolute limits of −0.5 V to 6.5 V at its supply and input pins. These are component stress limits. Keep the shared EN line within the Smoothieboard’s 3.3 V logic interface.

## Appendix: datasheets {#datasheets}

{::nomarkdown}
<figure class="xb-card">
  <a href="/images/extensions/external-step-dir-signal-breakout/datasheets/sn74lvc1g17.pdf"><img src="/images/extensions/external-step-dir-signal-breakout/datasheets/sn74lvc1g17-first-page.png" alt="First page of the Texas Instruments SN74LVC1G17 buffer datasheet"></a>
  <figcaption><a href="/images/extensions/external-step-dir-signal-breakout/datasheets/sn74lvc1g17.pdf">SN74LVC1G17 Single Schmitt-Trigger Buffer</a>, Texas Instruments, 53 pages.</figcaption>
</figure>
<figure class="xb-card">
  <a href="/images/extensions/external-step-dir-signal-breakout/datasheets/dm542e.pdf"><img src="/images/extensions/external-step-dir-signal-breakout/datasheets/dm542e-first-page.png" alt="Cover of the Leadshine DM542E user manual"></a>
  <figcaption><a href="/images/extensions/external-step-dir-signal-breakout/datasheets/dm542e.pdf">DM542E Digital Stepper Drive User Manual</a>, Leadshine, 14 pages.</figcaption>
</figure>
<figure class="xb-card">
  <a href="/images/extensions/external-step-dir-signal-breakout/datasheets/ao3400a.pdf"><img src="/images/extensions/external-step-dir-signal-breakout/datasheets/ao3400a-first-page.png" alt="First page of the Alpha and Omega Semiconductor AO3400A datasheet"></a>
  <figcaption><a href="/images/extensions/external-step-dir-signal-breakout/datasheets/ao3400a.pdf">AO3400A N-channel MOSFET datasheet</a>, Alpha and Omega Semiconductor, 5 pages.</figcaption>
</figure>
{:/nomarkdown}

## Appendix: enable observer model {#simulation}

The DC model applies 0 V or 3.0 V to EN and varies the two observer resistors by ±1% and the buffer input leakage by ±5 µA. At a 3.0 V input, the buffer sees at least 2.84 V in the model. The specified 3.0 V rising threshold is at most 1.92 V.

With EN disconnected, the model gives no more than 0.505 V at the observer input before input clamping. This is below the specified 0.89 V minimum falling threshold at a 3.0 V buffer supply. The model covers static voltage and current. Check the actual enable level, pulse timing at the drive, and power-up behaviour before coupling the motors to the machine.
