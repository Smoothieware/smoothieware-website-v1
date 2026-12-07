{::nomarkdown}
<span id="pin-configuration"></span>
{:/nomarkdown}

Choose a pin that is free and can do what you need. A button needs an input. An external stepper driver needs output pins. Hardware PWM and serial need pins that support those functions. See the [pinout](/pinout) for your board.

Add modifiers after the pin name. For example, `1.19!` on V1 or `PA4!` on V2 inverts the input or output. The pin name on your board may be different.

| Modifier | What it does |
| --- | --- |
| `!` | Inverts the input or output |
| `o` | Selects open drain for an output |
| `^` | Turns on the internal pull-up on an input |
| `v` | Turns on the internal pull-down on an input |
| `-` | Turns off both internal pulls |
| `@` | Holds the last input level weakly, on V1 only |

Inputs normally default to pull-up. Some boards have resistors on the PCB, for example on endstop inputs. The pin modifier changes the pull inside the chip. Check the actual board if you need to change what an unplugged input reads.

## Understanding Pin Modes

### Open-Drain Mode (`o`)

[![Open-drain circuit](/images/open-drain-diagram.png)](/images/open-drain-diagram.png)

An open-drain output can pull a wire low or let go of it. A pull-up brings the wire high when every output has let go. Use this with devices designed to share a signal, such as open-drain alarm outputs. Check that the pull-up voltage is safe for every pin on that wire.

### Pull-Up Mode (`^`)

[![Pull-up resistor circuit](/images/pull-up-resistor-diagram.png)](/images/pull-up-resistor-diagram.png)

A pull-up keeps an input high until something pulls it down. For a dry switch wired between input and ground, the input reads high with the switch open and low with it closed. Use `!` if the firmware needs to treat low as active. See [setting up endstops](/guide-endstops) for checking what the firmware actually reads.

### Pull-Down Mode (`v`)

[![Pull-down resistor circuit](/images/pull-down-resistor-diagram.png)](/images/pull-down-resistor-diagram.png)

A pull-down keeps an input low when nothing is driving it. Use it with a signal that drives the input high. The pin and board still need to support the signal's voltage.

### Repeater Mode (`@`)

On V1 the repeater holds the last level weakly after the signal stops driving the pin. Use a pull-up or pull-down if you need a predictable state when the wire is open. Smoothie V2 does not support repeater mode.

## Combining Multiple Modifiers

### Common Useful Combinations

Put the modifiers next to one another after the pin name, for example `1.24!^` on V1 or `PD0!^` on V2. The pull-up is still a pull-up. The inversion changes what the firmware reads.

### Important Notes on Combining Modifiers

Use just one of `^`, `v`, `-` or, on V1, `@`. Check the input at rest and again with the switch operated before you rely on it for homing or probing.

### Quick Reference: Common Combinations

| Combination | What it does |
| --- | --- |
| `!^` | Inverts an input with an internal pull-up |
| `o^` | Selects open drain, with a pull-up on hardware that supports it |
| `!o` | Inverts an open-drain output |
| `!-` | Inverts an input with no internal pull |
| `!v` | Inverts an input with an internal pull-down |

## Default Pin Assignments

Use the [pinout for your board](/pinout). These are example assignments from the Smoothieboard V1 config.

{::nomarkdown}

<versioned orientation="vertical">
<v1>
{:/nomarkdown}

| Function | Pin | Notes |
|----------|-----|-------|
| X Step | {::nomarkdown}<pin>2.0</pin>{:/nomarkdown} | Alpha stepper |
| X Dir | {::nomarkdown}<pin>0.5</pin>{:/nomarkdown} | Alpha stepper |
| Y Step | {::nomarkdown}<pin>2.1</pin>{:/nomarkdown} | Beta stepper |
| Y Dir | {::nomarkdown}<pin>0.11</pin>{:/nomarkdown} | Beta stepper |
| Z Step | {::nomarkdown}<pin>2.2</pin>{:/nomarkdown} | Gamma stepper |
| Z Dir | {::nomarkdown}<pin>0.20</pin>{:/nomarkdown} | Gamma stepper |
| E0 Step | {::nomarkdown}<pin>2.3</pin>{:/nomarkdown} | Delta stepper / Extruder |
| E0 Dir | {::nomarkdown}<pin>0.22</pin>{:/nomarkdown} | Delta stepper / Extruder |
| Min X | {::nomarkdown}<pin>1.24</pin>{:/nomarkdown} | X endstop |
| Min Y | {::nomarkdown}<pin>1.26</pin>{:/nomarkdown} | Y endstop |
| Min Z | {::nomarkdown}<pin>1.28</pin>{:/nomarkdown} | Z endstop |
| Max X | {::nomarkdown}<pin>1.25</pin>{:/nomarkdown} | X max endstop |
| Max Y | {::nomarkdown}<pin>1.27</pin>{:/nomarkdown} | Y max endstop |
| Max Z | {::nomarkdown}<pin>1.29</pin>{:/nomarkdown} | Z max endstop |
| Hotend | {::nomarkdown}<pin>2.7</pin>{:/nomarkdown} | PWM output |
| Bed | {::nomarkdown}<pin>2.5</pin>{:/nomarkdown} | PWM output |

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

The pins depend on the controller and board revision. For V2 Prime, start with the [board guide and pin map](/smoothieboard-v2-prime#gadgeteer-expansion-headers).

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Configuration Example

Add modifiers to the pins already used in your config. Here are two examples from the V1 Smoothieboard config.

{::nomarkdown}

<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```
# Stepper and endstop configuration
alpha_step_pin                       2.0
alpha_dir_pin                        0.5!
alpha_en_pin                         0.4
alpha_min_endstop                    1.24^
alpha_max_endstop                    1.25^

beta_step_pin                        2.1
beta_dir_pin                         0.11!
beta_en_pin                          0.10
beta_min_endstop                     1.26^
beta_max_endstop                     1.27^
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Use the pins from your own config. This example changes the direction pin on an external driver and sets the pull-up on an X endstop. Set the other [endstop options](/endstops-options) for your switch as well.

```ini
[actuator]
alpha.dir_pin = PG1!

[endstops]
minx.pin = PD0^
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}
