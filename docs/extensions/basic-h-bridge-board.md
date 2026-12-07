---
layout: default
title: "Basic H-bridge board"
description: "A compact brushed DC motor driver with speed and direction inputs and a Gadgeteer chaining connector."
permalink: /extensions/basic-h-bridge-board
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<span id="basic-h-bridge-board"></span>
{:/nomarkdown}

The basic H-bridge drives one small brushed DC motor in either direction from a separate motor supply. Use the [advanced H-bridge encoder board](/extensions/advanced-h-bridge-encoder-board) if your application requires an encoder interface.

![Component-side drawing of the screw-terminal assembly, with two host sockets, motor supply, motor output and five indicator lights.](/images/extensions/basic-h-bridge-board/v05/basic-v05-diagram.png)

{::nomarkdown}
<div class="xb-stats">
  <div class="xb-stat"><b>12 V DC</b><span>nominal motor supply</span></div>
  <div class="xb-stat"><b>0.5 A</b><span>continuous motor current design target</span></div>
  <div class="xb-stat"><b>50 × 50 mm</b><span>board outline with four M3 mounting holes</span></div>
</div>
{:/nomarkdown}

Check the [main power input guide](/main-power-input) when choosing the board and motor supplies.

## Electrical targets {#specs}

| Function | Design target |
| --- | --- |
| Motor supply | Nominal 12 V DC |
| Motor load | 0.5 A continuous design target |
| Current regulation | Approximately 1 A nominal trip threshold |
| Control | 3.3 V logic on Gadgeteer pins 3 and 4 |
| Mounting | Four M3 corner holes on a 40 × 40 mm grid |

When the motor slows down, it can send current back into the supply and raise its voltage. Check the board and supply together when stopping your motor under load. Until then, 12 V is a design target.

## Board tour {#tour}

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/basic-h-bridge-board/v05/basic-v05-diagram.png" alt="Top view of the basic H-bridge board with nine numbered markers.">
      <a class="xb-mk" href="#tour-1" style="left:36.60%;top:91.90%" aria-label="Gadgeteer input (J1)">1<span class="xb-pop"><b>Gadgeteer input (J1)</b> Connect the host logic, PWM and direction.</span></a>
      <a class="xb-mk" href="#tour-2" style="left:61.90%;top:91.90%" aria-label="Gadgeteer chain (J2)">2<span class="xb-pop"><b>Gadgeteer chain (J2)</b> Carries onward host signals and logic power.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-3" style="left:19.40%;top:26.80%" aria-label="Motor supply (J3)">3<span class="xb-pop"><b>Motor supply (J3)</b> Connect 12 V and ground.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-4" style="left:79.10%;top:36.70%" aria-label="Motor output (J4)">4<span class="xb-pop"><b>Motor output (J4)</b> Connect the two brushed motor leads.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:52.40%;top:40.40%" aria-label="H-bridge (U1)">5<span class="xb-pop"><b>H-bridge (U1)</b> DRV8876 with phase and enable controls.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:33.40%;top:9.60%" aria-label="5 V indicator (D1)">6<span class="xb-pop"><b>5 V indicator (D1)</b> Shows host 5 V with its rear link closed.</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:41.30%;top:9.60%" aria-label="Motor supply indicator (D2)">7<span class="xb-pop"><b>Motor supply indicator (D2)</b> Shows protected motor supply with its rear link closed.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:53.20%;top:9.60%" aria-label="Command indicators (D3 and D4)">8<span class="xb-pop"><b>Command indicators (D3 and D4)</b> Show the speed and direction input levels.</span></a>
      <a class="xb-mk xb-pb" href="#tour-9" style="left:65.10%;top:9.60%" aria-label="Fault indicator (D5)">9<span class="xb-pop"><b>Fault indicator (D5)</b> Shows the driver fault signal with its rear link closed.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Gadgeteer input (J1)</b> Connect the host logic, PWM and direction.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Gadgeteer chain (J2)</b> Carries onward host signals and logic power.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Motor supply (J3)</b> Connect 12 V and ground.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Motor output (J4)</b> Connect the two brushed motor leads.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>H-bridge (U1)</b> <a href="/images/extensions/basic-h-bridge-board/datasheets/drv8876.pdf">DRV8876</a> with phase and enable controls.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>5 V indicator (D1)</b> Shows host 5 V with its rear link closed.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Motor supply indicator (D2)</b> Shows protected motor supply with its rear link closed.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Command indicators (D3 and D4)</b> Show the speed and direction input levels.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Fault indicator (D5)</b> Shows the driver fault signal with its rear link closed.</div></li>
  </ol>
</figure>
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th>Meaning when lit</th></tr></thead>
  <tbody>
    <tr><td>5V, red</td><td>Host 5 V is present.</td></tr>
    <tr><td>VM, yellow</td><td>The protected motor supply is present.</td></tr>
    <tr><td>PWM, blue</td><td>The speed request is high. Brightness can vary with duty cycle.</td></tr>
    <tr><td>DIR, blue</td><td>The direction request is high.</td></tr>
    <tr><td>FAULT, red</td><td>The driver is asserting its fault output.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Controller connection {#pinout}

The example direct connection uses Smoothieboard v2 Prime header G_F (J37) with corresponding physical contacts on the extension board. Check pin 1 and the connector orientation before applying power.

| Contact | Prime signal | Motor board function |
| --- | --- | --- |
| 1 | 3.3 V | Logic reference and driver wake |
| 2 | 5 V | Indicators and downstream supply |
| 3 | PB1 | Speed request or enable |
| 4 | PJ4 | Direction |
| 5–9 | Remaining host signals | Pass through rear links JP5–JP9 to J2 contacts 3–7, respectively |
| 10 | Ground | Common logic and motor supply return |

The chain output keeps the rails on contacts 1, 2 and 10 and leaves contacts 8 and 9 open. With power disconnected, open the matching rear solder link to isolate only that forwarded signal. Verify the open circuit before reconnecting either board. Verify the actual host signals and peripheral requirements before attaching a downstream board.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Scroll the two-board chain drawing">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 470" role="img" aria-labelledby="basic-bridge-chain-title">
<title id="basic-bridge-chain-title">Two basic h-bridge boards on Smoothieboard V2 Prime connector G_F</title>
<rect width="1060" height="470" rx="16" fill="#eff2f6"/>
<image x="28" y="75" width="292" height="291.99999999999994" href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp"/>
<image x="423" y="115" width="238" height="195.9778305621536" href="/images/extensions/basic-h-bridge-board/v05/basic-v05-diagram.png"/>
<image x="790" y="115" width="238" height="195.9778305621536" href="/images/extensions/basic-h-bridge-board/v05/basic-v05-diagram.png"/>
<text x="174" y="53" font-size="18" font-weight="600" text-anchor="middle" fill="#1d2a3a">Smoothieboard V2 Prime 2660</text>
<text x="542" y="53" font-size="18" font-weight="600" text-anchor="middle" fill="#1d2a3a">First basic h-bridge</text>
<text x="909" y="53" font-size="18" font-weight="600" text-anchor="middle" fill="#1d2a3a">Second basic h-bridge</text>
<text x="542" y="83" font-size="17" font-weight="600" text-anchor="middle" fill="#1d2a3a">PB1 speed · PJ4 direction</text>
<text x="909" y="83" font-size="17" font-weight="600" text-anchor="middle" fill="#1d2a3a">PA4 speed · PG0 direction</text>
<text x="380" y="448" font-size="17" font-weight="600" text-anchor="middle" fill="#1d2a3a">G_F (J37) to HOST (J1)</text>
<text x="747" y="408" font-size="17" font-weight="600" text-anchor="middle" fill="#1d2a3a">CHAIN (J2) to HOST (J1)</text>
<path d="M167.51,234.39L339,234.39L339,421L510.06,421L510.06,295.15" stroke="#807f99" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M167.51,234.39L339,234.39L339,421L510.06,421L510.06,295.15" stroke="#ede4f0" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M167.51,234.39L339,234.39L339,421L510.06,421L510.06,295.15" stroke="#b55c59" stroke-width="1.2" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="167.51" cy="234.39" r="4" fill="#bc5552" stroke="#fff"/>
<circle cx="510.06" cy="295.15" r="4" fill="#bc5552" stroke="#fff"/>
<path d="M570.36,295.15L570.36,391L877.06,391L877.06,295.15" stroke="#807f99" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M570.36,295.15L570.36,391L877.06,391L877.06,295.15" stroke="#ede4f0" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M570.36,295.15L570.36,391L877.06,391L877.06,295.15" stroke="#b55c59" stroke-width="1.2" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="570.36" cy="295.15" r="4" fill="#bc5552" stroke="#fff"/>
<circle cx="877.06" cy="295.15" r="4" fill="#bc5552" stroke="#fff"/>
</svg>
  </div>
  <figcaption>G_F (J37) drives the first board. J2 carries the next two available control signals to J1 of the second board.</figcaption>
</figure>
{:/nomarkdown}

## Motor and fan connections {#wiring}

| Assembly | 12 V motor supply | Brushed motor |
| --- | --- | --- |
| Screw terminals, the default assembly | J3 pin 1 VIN, pin 2 GND | J4 pin 1 A, pin 2 B |
| 2.54 mm pin headers | J3H pin 1 VIN, pin 2 GND | J4H pin 1 A, pin 2 B |
| XT30 connectors | J5 pin 1 GND, pin 2 VIN | J6 pin 1 A, pin 2 B |

Use one connector from each column. See the [XT30 assembly](/images/extensions/basic-h-bridge-board/xt30-top.png) and the [2.54 mm assembly](/images/extensions/basic-h-bridge-board/pin-header-top.png). Identify pin 1 on the circuit board or schematic before connecting a cable. Changing the order of the motor leads reverses the direction for a given DIR level.

The optional rear fan connector J7 has ground on pin 1 and fan power on pin 2. Pin 3 is open. The rear selector JP16 is bridged by default to the protected motor-supply feed (pins 1–2). This feed is nominally 12 V before the series diode. For a 5 V fan, disconnect both power sources, open 1–2 and verify it is open, then bridge 2–3. Measure the resulting voltage between J7 pins 1 and 2 before connecting a fan. Count fan startup current against the host 5 V budget when using that setting.

To disable an indicator, disconnect power and open its individual rear solder link. JP11 controls 5V, JP12 controls VM, JP13 controls PWM, JP14 controls DIR and JP15 controls FAULT. Opening one leaves the other indicators and driver circuit active.

## What you need {#what-you-need}

Use a Smoothieboard v2 Prime, a keyed 10-contact Gadgeteer cable, a current-limited 12 V supply and a small brushed DC motor. Check that the motor's continuous current fits the 0.5 A design target, and use a meter or scope for the first setup.

## Firmware control {#configuration}

| You want | Module | Example |
| --- | --- | --- |
| Variable speed | SmoothieV2 Switch with GPIO sigma-delta | `M700 S64` |
| Select direction with the motor stopped | SmoothieV2 Switch with a digital output | `M702` or `M703` |

Use the [Switch module](/switch) to drive PB1 and PJ4 on G_F. Set PB1 to digital for on/off control, or try GPIO sigma-delta for variable speed. Use a digital output on PJ4 for direction. The hardware PWM channels are on other pins. Check variable speed on the bench before you use it under load.

Set speed to zero and wait for the shaft to stop before changing direction. A zero speed request brakes the motor while the driver is awake. The motor outputs float when host logic power is removed and the driver goes to sleep. Disconnect the motor supply before rewiring.

### Bench speed and direction controls

This configuration is for one unloaded motor. With motor power disconnected, reserve PB1 and PJ4, check that M700 through M703 are free in your installation, and merge these entries into the existing `[switch]` section. Check both signals with a meter or scope before connecting the motor supply.

```ini
[switch]
bridge_speed.enable            = true
bridge_speed.output_pin        = PB1
bridge_speed.output_type       = sigmadeltapwm
bridge_speed.input_on_command  = M700
bridge_speed.input_off_command = M701
bridge_speed.startup_state     = false
bridge_speed.startup_value     = 0
bridge_speed.halt_set_to       = false

bridge_direction.enable            = true
bridge_direction.output_pin        = PJ4
bridge_direction.output_type       = digital
bridge_direction.input_on_command  = M702
bridge_direction.input_off_command = M703
bridge_direction.startup_state     = false
bridge_direction.halt_set_to       = false
```

`M700 S64` requests about one-quarter duty on the 0–255 scale. `M701` stops the drive. With the motor stopped, `M702` sets direction high and `M703` sets it low. Rotation depends on the motor lead order. Repeat the startup and halt checks before motor commissioning. A halt leaves the motor supply energized.

[Texas Instruments DRV8876 datasheet](/images/extensions/basic-h-bridge-board/datasheets/drv8876.pdf)


### Two independently controlled motors

Use the [chain drawing](#pinout) to connect the first board’s J2 to the second board’s J1. Connect the two motor supplies and loads using the same polarity and pin numbering on each board. Keep the chain links closed for J1 contacts 5 and 6 on the first board. On Prime G_F these contacts carry PA4 and PG0. They arrive at the second board as speed and direction. Add a second pair of Switch entries modelled on the bench example, with PA4 and PG0 as the output pins and four unused commands. Verify that starting or stopping each motor affects only that motor.

### Temperature-triggered brushed blower

Use the switched motor output J4 to drive an appropriately sized brushed DC blower. The rear J7 connector supplies continuous fan power. With the direction at its tested low setting, use a digital speed output to run the blower in one direction. For a sensor already configured with designator M, merge these entries into the SmoothieV2 configuration and replace the example threshold with the value required by your installation. Test the sensor and blower controls with motor power disconnected first.

```ini
[temperature switch]
blower.enable         = true
blower.switch         = bridge_speed
blower.designator     = M
blower.threshold_temp = 45.0
blower.trigger        = level
blower.heatup_poll    = 2
blower.cooldown_poll  = 2

[switch]
bridge_speed.output_type = digital
```

Keep the other bridge speed and direction settings from the bench example. Above the threshold, [TemperatureSwitch](/temperatureswitch) turns the speed Switch on. Below it, the Switch turns off at the next poll. Stop the blower before changing direction.

## Motor and supply wiring {#get-started}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Scroll the motor and supply wiring drawing">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1130 665" role="img" aria-labelledby="basic-bridge-hookup-title">
<title id="basic-bridge-hookup-title">Smoothieboard V2 Prime, Basic H-bridge, a separate 12 V supply and a brushed motor</title>
<desc>Prime G_F J37 connects to J1. J3 pin 1 is supply positive and pin 2 is ground. J4 pins 1 and 2 go to the two motor leads.</desc>
<rect width="1130" height="665" rx="16" fill="#131922"/>
<image x="37" y="136" width="280" height="279.99999999999994" href="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp"/>
<image href="/images/extensions/basic-h-bridge-board/v05/basic-v05-diagram.png" x="430" y="105" width="390" height="321.14014251781475"/>
<text x="175" y="114" fill="#e5e9f2" text-anchor="middle" font-family="sans-serif" font-size="18">Smoothieboard V2 Prime</text>
<text x="625" y="78" fill="#e5e9f2" text-anchor="middle" font-family="sans-serif" font-size="18">Basic H-bridge, screw-terminal assembly</text>
<g aria-label="Generic 12 volt DC power brick with a two-terminal output adapter">
<path d="M51 483H35q-7 0 -7 8v11" fill="none" stroke="#9a9a9a" stroke-width="4"/>
<rect x="51" y="446" width="160" height="57" rx="8" fill="#262626" stroke="#a2a2a2" stroke-width="2"/>
<path d="M58 456v37" stroke="#555" stroke-width="2"/>
<path d="M62 456v37" stroke="#555" stroke-width="2"/>
<path d="M66 456v37" stroke="#555" stroke-width="2"/>
<text x="135" y="480" fill="#e5e5e5" font-family="sans-serif" text-anchor="middle" font-size="17">12 V DC</text>
<path d="M211 476h12v29H185v19" fill="none" stroke="#a4a4a4" stroke-width="4"/>
<rect x="150" y="522" width="91" height="29" rx="3" fill="#33443a" stroke="#99a49b"/>
<circle cx="167" cy="537" r="7" fill="#b7bec4" stroke="#161616"/>
<text x="167" y="517" fill="#ededed" font-family="sans-serif" text-anchor="middle" font-size="17">−</text>
<circle cx="224" cy="537" r="7" fill="#c46b55" stroke="#161616"/>
<text x="224" y="517" fill="#ededed" font-family="sans-serif" text-anchor="middle" font-size="17">+</text>
</g>
<g transform="translate(905 235)" stroke-width="3">
<path d="M18 18h123l15 22v70l-15 18H18Z" fill="#89939f" stroke="#55606a"/>
<ellipse cx="20" cy="73" rx="18" ry="55" fill="#abb4be" stroke="#5b6772"/>
<ellipse cx="145" cy="73" rx="15" ry="50" fill="#59636b" stroke="#46515b"/>
<path d="M145 63h34v20h-34" fill="#b5bec8" stroke="#646e78"/>
<rect x="2" y="43" width="28" height="61" rx="7" fill="#23303b" stroke="#111d26"/>
</g>
<text x="153" y="617" fill="#e5e9f2" text-anchor="middle" font-family="sans-serif" font-size="18">12 V DC motor supply</text>
<text x="980" y="217" fill="#e5e9f2" text-anchor="middle" font-family="sans-serif" font-size="18">Brushed DC motor</text>
<path d="M170.77,288.84L331,288.84L331,516L572.66,516L572.66,400.2" stroke="#807f99" stroke-width="11" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M170.77,288.84L331,288.84L331,516L572.66,516L572.66,400.2" stroke="#ede4f0" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M170.77,288.84L331,288.84L331,516L572.66,516L572.66,400.2" stroke="#b55c59" stroke-width="1.3" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="170.77" cy="288.84" r="4" fill="#bc5552" stroke="#fff"/>
<circle cx="572.66" cy="400.2" r="4" fill="#bc5552" stroke="#fff"/>
<text x="570" y="542" fill="#e5e9f2" text-anchor="middle" font-family="sans-serif" font-size="16">G_F (J37) to J1</text>
<path d="M473.1,222.34L412,222.34L412,580L167,580L167,537" stroke="#131922" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M473.1,222.34L412,222.34L412,580L167,580L167,537" stroke="#aeb5bb" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="473.1" cy="222.34" r="4" fill="#aeb5bb" stroke="#fff"/>
<path d="M473.1,190.97L391,190.97L391,554L224,554L224,537" stroke="#131922" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M473.1,190.97L391,190.97L391,554L224,554L224,537" stroke="#e89953" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="473.1" cy="190.97" r="4" fill="#e89953" stroke="#fff"/>
<rect x="252" y="548" width="38" height="12" fill="#e89953" stroke="#fff"/>
<text x="271" y="541" fill="#e5e9f2" text-anchor="middle" font-family="sans-serif" font-size="14">Fuse</text>
<text x="376" y="638" fill="#e5e9f2" text-anchor="middle" font-family="sans-serif" font-size="16">J3 · pin 1 positive · pin 2 ground</text>
<path d="M771.2,191.46L867,191.46L867,263L907,263" stroke="#131922" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M771.2,191.46L867,191.46L867,263L907,263" stroke="#76c3e6" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="771.2" cy="191.46" r="4" fill="#76c3e6" stroke="#fff"/>
<path d="M771.2,222.83L882,222.83L882,283L907,283" stroke="#131922" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M771.2,222.83L882,222.83L882,283L907,283" stroke="#a2d0a6" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="771.2" cy="222.83" r="4" fill="#a2d0a6" stroke="#fff"/>
<text x="976" y="383" fill="#e5e9f2" text-anchor="middle" font-family="sans-serif" font-size="16">J4 · pin 1 A · pin 2 B</text>
</svg>
  </div>
  <figcaption>The keyed control cable and the separate motor supply meet at the Basic H-bridge. The supply artwork is typical. Follow the terminal markings on your unit.</figcaption>
</figure>
{:/nomarkdown}

With both supplies disconnected, connect the 12 V supply to J3 with positive on pin 1 and return on pin 2. Connect the brushed motor to J4, with motor lead A on pin 1 and B on pin 2. Swapping motor leads reverses the rotation for the same direction setting. J3H and J4H are the alternate 2.54 mm positions. J5 and J6 are the respective horizontal XT30 alternatives. Fit one connector per position. The motor supply shares ground with the controller.

For a bench setup, connect Prime G_F to J1, reserve both pins in the controller configuration above, and keep any chain board disconnected during initial commissioning. After verifying supply polarity, logic output and direction, check the motor unloaded before trying the intended load. Use the two pairs of cable-tie holes for strain relief.

## Troubleshooting {#troubleshooting}

| What you see | Likely cause | What to check |
| --- | --- | --- |
| The motor stays still | Missing motor supply, driver wake or speed command | Check 12 V at J3 and 3.3 V at J1. Confirm the speed signal changes at J1 pin 3. |
| The motor turns the opposite way | The motor leads or the direction level are reversed | Stop the drive, disconnect power and check the leads against J4 pins 1 and 2. |
| The fault indicator lights | The driver detected a fault | Disconnect motor power and inspect the load and wiring before cycling driver wake or host power to clear a latched overcurrent fault. |
| The rear fan stays off | Jumper setting, rail voltage or fan wiring | Check that only one JP16 pair is bridged. Measure J7 pin 2 against pin 1 before plugging the fan in. |
| The downstream board misses a control signal | An open chain link or a contact mismatch | Confirm the relevant JP5–JP9 bridge and check whether the signal reaches J2 contacts 3–7. |

For help, include the assembly option, the controller header, both supply measurements and the status of the five indicator lights.

## Mounting {#mounting}

The outline is 50 × 50 mm. Coordinates are hole centres from the upper-left corner, component side up. Use four M3 standoffs and leave room below the board for the fan plug and solder links. When using a 50 mm fan with 40 × 40 mm fixing centres, check screw length and clearance above the connector bodies before assembly.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Scroll the mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="basic-bridge-mounting-mount-t">
  <title id="basic-bridge-mounting-mount-t">Mounting drawing of the Basic H-bridge, component side: outline 50 by 50 millimetres with 4 mounting holes and 4 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="310.0" y="78.0" width="340.0" height="340.0" rx="6.8" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M310.0 56H650.0"/><path d="M310.0 50V62"/><path d="M650.0 50V62"/><path d="M676.0 78.0V418.0"/><path d="M670.0 78.0h12"/><path d="M670.0 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">50</text>
  <text x="688.0" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">50</text>
  <circle cx="310.0" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="298.0" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M252.0 104.0h30" fill="none"/><path d="M286.0 104.0l-8 -4v8z"/><path d="M252.0 104.0v30" fill="none"/><path d="M252.0 138.0l-4 -8h8z"/></g>
  <text x="290.0" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="248.0" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="344.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M329.1 112.0h29.8M344.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="333.1" y="142.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="616.0" cy="112.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M601.1 112.0h29.8M616.0 97.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="626.9" y="142.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  45.00, 5.00</text>
  <circle cx="344.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M329.1 384.0h29.8M344.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="333.1" y="338.3" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 45.00</text>
  <circle cx="616.0" cy="384.0" r="10.9" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M601.1 384.0h29.8M616.0 369.1v29.8" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="626.9" y="338.3" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  45.00, 45.00</text>
  <circle cx="381.4" cy="235.8" r="10.9" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="568.4" cy="237.8" r="10.9" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="391.6" cy="360.2" r="10.9" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="568.4" cy="360.2" r="10.9" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="477.5" y="215.9" text-anchor="middle" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 50 × 50&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>5.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>45.00</td><td>5.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>5.00</td><td>45.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>45.00</td><td>45.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>10.50</td><td>23.20</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>38.00</td><td>23.50</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>12.00</td><td>41.50</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>38.00</td><td>41.50</td><td>3.2&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Electrical specifications {#electrical}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Value</th><th>Basis</th></tr></thead>
  <tbody>
    <tr><td>Motor supply</td><td>12 V DC nominal</td><td>Design target. Check the supply under motor braking.</td></tr>
    <tr><td>Motor current</td><td>0.5 A continuous</td><td>Design target. Verify thermal performance under the actual load and airflow.</td></tr>
    <tr><td>Current regulation</td><td>Approximately 1 A nominal</td><td>Schematic setting for the driver current reference.</td></tr>
    <tr><td>Control logic</td><td>3.3 V</td><td>Gadgeteer host logic for speed and direction.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Downloads {#downloads}

- [Schematic (PDF)](/images/extensions/basic-h-bridge-board/schematic.pdf)
- [Motor wiring (PNG)](/images/extensions/basic-h-bridge-board/prime-motor-hookup.png) and [two-board chain (PNG)](/images/extensions/basic-h-bridge-board/chaining.png)
- [Parts list (CSV)](/images/extensions/basic-h-bridge-board/bom.csv)
- [Populated isometric view](/images/extensions/basic-h-bridge-board/populated-isometric.png)
- [Bare front](/images/extensions/basic-h-bridge-board/bare-top.png) and [bare rear](/images/extensions/basic-h-bridge-board/bare-bottom.png)

## Appendix: datasheet {#datasheets}

{::nomarkdown}
<div class="xb-cards">
<figure class="xb-card"><a href="/images/extensions/basic-h-bridge-board/datasheets/drv8876.pdf"><img width="145" loading="lazy" src="/images/extensions/basic-h-bridge-board/datasheets/drv8876-first-page.png" alt="First page of the DRV8876 datasheet"><b>DRV8876 datasheet</b></a><figcaption>H-bridge motor driver with integrated current sense and regulation. Texas Instruments, 48 pages.</figcaption></figure>
</div>
{:/nomarkdown}
