---
layout: default
title: "Basic H-bridge board"
description: "A compact brushed DC motor driver with speed and direction inputs and a Gadgeteer chaining connector."
permalink: /extensions/basic-h-bridge-board
---

{% include _includes/extension-board-page.html %}

# Basic H-bridge board

> **Prototype revision v01.** The schematic and routed layout passed native KiCad checks. Electrical, thermal and mechanical operating limits still need physical qualification. Contact Arthur at [wolf.arthur@gmail.com](mailto:wolf.arthur@gmail.com) if you need this board for a project.

The basic H-bridge drives one small brushed DC motor in either direction from a separate motor supply. Use the [advanced H-bridge encoder board](/extensions/advanced-h-bridge-encoder-board) if your application requires an encoder interface.

![Component side of the basic H-bridge with its two control sockets, motor supply and motor output connectors.](/images/extensions/basic-h-bridge-board/populated-top.png)

{::nomarkdown}
<div class="xb-stats">
  <div class="xb-stat"><b>12 V DC</b><span>nominal motor supply</span></div>
  <div class="xb-stat"><b>0.5 A</b><span>continuous motor current design target</span></div>
  <div class="xb-stat"><b>50 × 50 mm</b><span>board outline with four M3 mounting holes</span></div>
</div>
{:/nomarkdown}

## Electrical targets {#specs}

| Function | Design target |
| --- | --- |
| Motor supply | Nominal 12 V DC |
| Motor load | 0.5 A continuous design target |
| Current regulation | Approximately 1 A nominal trip threshold |
| Control | 3.3 V logic on Gadgeteer pins 3 and 4 |
| Mounting | Four M3 corner holes on a 40 × 40 mm grid |

Supply compatibility depends on the motor and load. During deceleration the
motor can return energy to the drive. The 12 V target is provisional
until the supply and board have been checked together for voltage rise when
stopping under load.

## Board tour {#tour}

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/basic-h-bridge-board/basic-h-bridge-board-assembly-diagram.png" alt="Top view of the basic H-bridge board with nine numbered markers.">
      <a class="xb-mk" href="#tour-1" style="left:28.46%;top:91.83%" aria-label="Gadgeteer input (J1)">1<span class="xb-pop"><b>Gadgeteer input (J1)</b> Connect the host logic, PWM and direction.</span></a>
      <a class="xb-mk" href="#tour-2" style="left:53.80%;top:91.83%" aria-label="Gadgeteer chain (J2)">2<span class="xb-pop"><b>Gadgeteer chain (J2)</b> Carries onward host signals and logic power.</span></a>
      <a class="xb-mk" href="#tour-3" style="left:10.25%;top:36.44%" aria-label="Motor supply (J3)">3<span class="xb-pop"><b>Motor supply (J3)</b> Connect 12 V and ground.</span></a>
      <a class="xb-mk" href="#tour-4" style="left:72.01%;top:26.83%" aria-label="Motor output (J4)">4<span class="xb-pop"><b>Motor output (J4)</b> Connect the two brushed motor leads.</span></a>
      <a class="xb-mk" href="#tour-5" style="left:44.30%;top:40.29%" aria-label="H-bridge (U1)">5<span class="xb-pop"><b>H-bridge (U1)</b> DRV8876 with phase and enable controls.</span></a>
      <a class="xb-mk" href="#tour-6" style="left:25.30%;top:9.52%" aria-label="5 V indicator (D1)">6<span class="xb-pop"><b>5 V indicator (D1)</b> Shows host 5 V with its rear link closed.</span></a>
      <a class="xb-mk" href="#tour-7" style="left:33.21%;top:9.52%" aria-label="Motor supply indicator (D2)">7<span class="xb-pop"><b>Motor supply indicator (D2)</b> Shows protected motor supply with its rear link closed.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:45.09%;top:9.52%" aria-label="Command indicators (D3 and D4)">8<span class="xb-pop"><b>Command indicators (D3 and D4)</b> Show the speed and direction input levels.</span></a>
      <a class="xb-mk" href="#tour-9" style="left:56.97%;top:9.52%" aria-label="Fault indicator (D5)">9<span class="xb-pop"><b>Fault indicator (D5)</b> Shows the driver fault signal with its rear link closed.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><b>Gadgeteer input (J1)</b> Connect the host logic, PWM and direction.</li>
    <li id="tour-2"><b>Gadgeteer chain (J2)</b> Carries onward host signals and logic power.</li>
    <li id="tour-3"><b>Motor supply (J3)</b> Connect 12 V and ground.</li>
    <li id="tour-4"><b>Motor output (J4)</b> Connect the two brushed motor leads.</li>
    <li id="tour-5"><b>H-bridge (U1)</b> DRV8876 with phase and enable controls.</li>
    <li id="tour-6"><b>5 V indicator (D1)</b> Shows host 5 V with its rear link closed.</li>
    <li id="tour-7"><b>Motor supply indicator (D2)</b> Shows protected motor supply with its rear link closed.</li>
    <li id="tour-8"><b>Command indicators (D3 and D4)</b> Show the speed and direction input levels.</li>
    <li id="tour-9"><b>Fault indicator (D5)</b> Shows the driver fault signal with its rear link closed.</li>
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
| 5–9 | Remaining host signals | Routed to chain output contacts 3–7 in order |
| 10 | Ground | Common logic and motor supply return |

The chain output keeps the rails on contacts 1, 2 and 10 and leaves contacts 8 and 9 open. Verify the actual host signals and peripheral requirements before attaching a downstream board.

![Two basic h-bridge boards on Smoothieboard V2 Prime connector G_F.](/images/extensions/basic-h-bridge-board/chaining.png)

## What you need {#what-you-need}

Use a Smoothieboard v2 Prime, a keyed 10-contact Gadgeteer cable, a current-limited 12 V supply and a small brushed DC motor. Check that the motor's continuous current fits the 0.5 A design target, and use a meter or scope for the first setup.

## Firmware control {#configuration}

| You want | Module | Example |
| --- | --- | --- |
| Variable speed | SmoothieV2 Switch with GPIO sigma-delta | `M700 S64` |
| Select direction with the motor stopped | SmoothieV2 Switch with a digital output | `M702` or `M703` |

The SmoothieV2 Switch module supports digital and sigma-delta outputs on GPIO. G_F can use digital enable or GPIO sigma-delta on PB1 and digital direction on PJ4. The published hardware PWM channel names refer to different controller pins. Variable-speed operation on this board still needs bench validation.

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

[Texas Instruments DRV8876 datasheet](https://www.ti.com/lit/ds/symlink/drv8876.pdf)


## Motor and supply wiring {#get-started}

With both supplies disconnected, connect the 12 V supply to J3 with positive on pin 1 and return on pin 2. Connect the brushed motor to J4, with motor lead A on pin 1 and B on pin 2. Swapping motor leads reverses the rotation for the same direction setting. J3H and J4H are the alternate 2.54 mm positions. J5 and J6 are the respective horizontal XT30 alternatives. Fit one connector per position. The motor supply shares ground with the controller.

For a bench setup, connect Prime G_F to J1, reserve both pins in the controller configuration above, and keep any chain board disconnected during initial commissioning. After verifying supply polarity, logic output and direction, check the motor unloaded before trying the intended load. Use the two pairs of cable-tie holes for strain relief.

## Troubleshooting {#troubleshooting}

If the motor stays still, check the 12 V input, the host 3.3 V reference and the PWM command at J1. If the fault light turns on, stop the motor and disconnect its supply. Check the load and motor wiring before cycling driver wake or host power to clear a latched overcurrent fault.

## Mounting {#mounting}

The outline is 50 × 50 mm. Coordinates are hole centres from the upper-left corner, component side up.

| Hole | X (mm) | Y (mm) |
| --- | ---: | ---: |
| M3, upper left | 5 | 5 |
| M3, upper right | 45 | 5 |
| M3, lower left | 5 | 45 |
| M3, lower right | 45 | 45 |
| Left cable tie, upper | 10.5 | 23.2 |
| Left cable tie, lower | 12 | 41.5 |
| Right cable tie, upper | 38 | 23.5 |
| Right cable tie, lower | 38 | 41.5 |

## Electrical specifications {#electrical}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Value</th><th>Basis</th></tr></thead>
  <tbody>
    <tr><td>Motor supply</td><td>12 V DC nominal</td><td>Design target. Check the supply under motor braking.</td></tr>
    <tr><td>Motor current</td><td>0.5 A continuous</td><td>Design target pending thermal validation.</td></tr>
    <tr><td>Current regulation</td><td>Approximately 1 A nominal</td><td>Schematic setting for the driver current reference.</td></tr>
    <tr><td>Control logic</td><td>3.3 V</td><td>Gadgeteer host logic for speed and direction.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Downloads {#downloads}

- [Schematic (PDF)](/images/extensions/basic-h-bridge-board/schematic.pdf)
- [Parts list (CSV)](/images/extensions/basic-h-bridge-board/bom.csv)
- [Populated isometric view](/images/extensions/basic-h-bridge-board/populated-isometric.png)
- [Bare front](/images/extensions/basic-h-bridge-board/bare-top.png) and [bare rear](/images/extensions/basic-h-bridge-board/bare-bottom.png)
