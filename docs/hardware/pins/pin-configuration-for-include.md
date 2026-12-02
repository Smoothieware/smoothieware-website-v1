{::nomarkdown}
<span id="pin-configuration"></span>
{:/nomarkdown}

A "pin" is an input or output on the board.

In a lot of cases (step/direction for external stepper motors, button inputs), you can use any pin for any use. In other cases, a given pin is tied to a given peripheral on the board.

Choose a pin that is free and can do what you need. A button needs an input. An external stepper driver needs output pins. Hardware PWM and serial need pins that support those functions. See the [pinout](/pinout) for your board.

Add modifiers after the pin name. For example, `1.19!` on V1 or `PA4!` on V2 inverts the input or output. The pin name on your board may be different. For example:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```
my_pin_name 1.19!
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```
my_pin_name PB3!
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

There are other modifiers for pins:

| Modifier | Symbol | What it does |
| --- | --- | --- |
| Invert pin | `!` | Inverts the input or output. Exclamation mark |
| Open drain | `o` | Selects open drain for an output. Lowercase O letter |
| Pull up | `^` | Turns on the internal pull-up on an input. Caret, `Shift`+`6` on QWERTY keyboards (default on most pins) |
| Pull down | `v` | Turns on the internal pull-down on an input. Lowercase v letter |
| No pullup | `-` | Turns off both internal pulls. Minus sign |
| Repeater mode | `@` | Holds the last input level weakly, on V1 only. At / Arobase sign |
| No modifier | | If you do not set any modifier, the pin is in pull-up mode, as if it had `^` specified |

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Some pins have hardware on the board itself, enforcing a given configuration.<br><br>The main example of this is the endstop inputs, which have on-board pull-up resistors, meaning trying to deactivate pull-ups in configuration (<code>-</code> for them) will not work (configuration cannot deactivate/remove physically present pull-up resistors, it can only act on pull-up pin-configuration peripherals "inside" the chip).
</sl-alert>
{:/nomarkdown}

Inputs normally default to pull-up. Some boards have resistors on the PCB, for example on endstop inputs. The pin modifier changes the pull inside the chip. Check the actual board if you need to change what an unplugged input reads.

## Understanding Pin Modes

The following sections explain what each pin mode means and when you would use it in your 3D printer or CNC mill setup.

### Open-Drain Mode (`o`)

[![Open-drain circuit](/images/open-drain-diagram.png)](/images/open-drain-diagram.png)

**What it is:**
An open-drain pin is like a switch that can only connect to ground (0V) or disconnect completely. Think of it like a light switch that can only turn the light off or leave it "floating": it cannot actively turn the light on by itself.

**How it works:**
When the pin is active, it connects to ground (pulls the voltage down to 0V). When inactive, it simply disconnects and lets other components control the voltage on that wire. A pull-up brings the wire high when every output has let go.

**Why it matters for 3D printers/CNC:**
Open-drain is useful when multiple devices need to share the same signal wire. For example:
- Multiple endstops on one pin: if you wire several endstop switches in series, they can all share one input pin using open-drain. When any switch triggers, it pulls the signal to ground.
- Shared alarm signals: when multiple devices need to signal an error condition on the same wire. Any device pulling the wire low is enough to signal.
- Level shifting: when connecting 5V devices to 3.3V pins, open-drain lets you interface between different voltage levels, as long as the pull-up voltage is safe for every pin on that wire.

**When to use it:**
Use open-drain (`o`) when you need to connect multiple switches or sensors to a single pin, or when interfacing with devices that expect open-collector/open-drain outputs. Check that the pull-up voltage is safe for every pin on that wire.

### Pull-Up Mode (`^`)

[![Pull-up resistor circuit](/images/pull-up-resistor-diagram.png)](/images/pull-up-resistor-diagram.png)

**What it is:**
A pull-up resistor is like a weak spring that gently pulls the pin voltage up to 3.3V when nothing else is controlling it. It's the default mode for most pins on the Smoothieboard. A pull-up keeps an input high until something pulls it down.

**How it works:**
Inside the microcontroller chip, there's a resistor (typically around 50kΩ) connected between the pin and the 3.3V power supply. This resistor is "weak": any external signal can easily override it. When you connect a switch or sensor that pulls the pin to ground, it wins over the pull-up resistor.

**Why it matters for 3D printers/CNC:**
Pull-up mode is the standard way to connect switches and sensors:
- Endstop switches: when the switch is open (not triggered), the pull-up keeps the pin at 3.3V (high). When the switch closes, it connects the pin to ground, reading as 0V (low). Use `!` if the firmware needs to treat low as active. See [setting up endstops](/guide-endstops) for checking what the firmware actually reads.
- Thermistor connections: many temperature sensors work with pull-up resistors to create a voltage divider.
- Simple wiring: you only need two wires to your switch, one to the pin and one to ground. No separate power wire needed.

**When to use it:**
Use pull-up (`^`) for most switches, buttons, and sensors. This is the default and works for the majority of inputs on a 3D printer or CNC mill. If you don't specify a modifier, the pin automatically uses pull-up mode.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Hardware vs. Software Pull-ups:</strong> The pull-up mode described here is configured <em>internally</em> inside the microcontroller chip through software. However, some pins on the Smoothieboard have physical pull-up resistors soldered directly on the PCB itself. For example, endstop inputs have hardware pull-up resistors on the board, which means they will always function as pull-ups regardless of your configuration settings. You cannot disable hardware pull-ups through software - the physical resistors on the board will override any configuration you set.
</sl-alert>
{:/nomarkdown}

### Pull-Down Mode (`v`)

[![Pull-down resistor circuit](/images/pull-down-resistor-diagram.png)](/images/pull-down-resistor-diagram.png)

**What it is:**
A pull-down resistor is the opposite of pull-up: it's like a weak spring that gently pulls the pin voltage down to 0V (ground) when nothing else is controlling it.

**How it works:**
Instead of connecting to 3.3V, the internal resistor connects between the pin and ground. The pin reads as 0V (low) by default, and only reads high (3.3V) when something actively drives it high. The pin and board still need to support the signal's voltage.

**Why it matters for 3D printers/CNC:**
Pull-down is less common but useful in specific situations:
- Active-high sensors: some sensors output 3.3V when triggered and disconnect when not triggered. Pull-down ensures the pin reads 0V when disconnected.
- Normally-closed switches: if you are using a switch that is closed by default and opens when triggered, pull-down can simplify your wiring.
- Positive logic preference: when you want the pin to read "low" in the idle state and "high" when activated.

**When to use it:**
Use pull-down (`v`) when connecting sensors or switches that provide a positive voltage when active, or when you specifically want the opposite behavior of pull-up mode. This is relatively rare in typical 3D printer setups.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Hardware vs. Software Pull-downs:</strong> The pull-down mode described here is configured <em>internally</em> inside the microcontroller chip through software. Be aware that some pins on the Smoothieboard may have physical pull-up or pull-down resistors soldered directly on the PCB itself. If a pin has hardware resistors on the board, they will determine the actual pull behavior regardless of your software configuration. Always check the board's schematic or documentation to confirm whether a specific pin has hardware pull resistors before relying on software pull-down configuration.
</sl-alert>
{:/nomarkdown}

### Repeater Mode (`@`)

**What it is:**
Repeater mode is a hybrid that tries to "remember" the last signal it saw and weakly hold it there. It acts like both a pull-up and pull-down at the same time, maintaining whatever state the pin was last in. On V1 the repeater holds the last level weakly after the signal stops driving the pin. Smoothie V2 does not support repeater mode.

**How it works:**
The pin has circuitry that detects whether the last signal was high or low, then uses a weak resistor to keep it in that state. If the pin was pulled high, it acts like a pull-up. If it was pulled low, it acts like a pull-down. It "repeats" the last state it saw.

**Why it matters for 3D printers/CNC:**
Repeater mode is useful in specific edge cases:
- Long wire runs: when you have very long cables (several meters) that might pick up electrical noise, repeater mode helps maintain signal stability.
- Floating inputs: when a pin might be disconnected temporarily but needs to maintain its last known state.
- Reducing noise: the weak holding force helps filter out brief noise spikes on the wire.

**When to use it:**
Use repeater mode (`@`) when you have long cables prone to noise, or when you need a pin to maintain its state even when the signal source briefly disconnects. This is the least commonly used mode in typical 3D printer or CNC setups, most users will never need it. Use a pull-up or pull-down if you need a predictable state when the wire is open.

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Advanced Users Only:</strong> Do not use repeater mode unless you fully understand how it works and have a specific reason for it. This mode can cause unexpected behavior, especially during power-up or reset conditions when the pin state is undefined. Most users should stick with pull-up (<code>^</code>) or pull-down (<code>v</code>) modes. Do not enable repeater mode simply because you think it will "make things better" - it is designed for very specific edge cases and is rarely needed in typical configurations.
</sl-alert>
{:/nomarkdown}

## Combining Multiple Modifiers

**Important:** You can use multiple modifiers on the same pin by placing them one after another. The pin configuration system allows you to combine different flags to achieve exactly the behavior you need.

Put the modifiers next to one another after the pin name, for example `1.24!^` on V1 or `PD0!^` on V2. The pull-up is still a pull-up. The inversion changes what the firmware reads.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```
my_pin_name 2.11!o^
```

In this example, pin {::nomarkdown}<pin>2.11</pin>{:/nomarkdown} is configured with:

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```
my_pin_name PC7!o^
```

In this example, pin `PC7` is configured with:

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

- `!` - Inverted output
- `o` - Open-drain mode
- `^` - Pull-up enabled

### Common Useful Combinations

Here are some practical combinations you might use in your 3D printer or CNC setup.

**1. Inverted with Pull-up (`!^`)**

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```
endstop_pin 1.24!^
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```
endstop_pin PA5!^
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

This is extremely common for endstops. The pull-up keeps the pin high (3.3V) when the switch is open, and the inversion means the firmware reads this as "not triggered." When the switch closes, the pin goes to ground, and the inversion makes the firmware read it as "triggered."

**Why it's useful:** Many endstop configurations expect the opposite logic from what the hardware naturally provides. This lets you match your firmware expectations without rewiring.

**2. Open-drain with Pull-up (`o^`)**

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```
shared_alarm_pin 2.11o^
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```
shared_alarm_pin PC7o^
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

This creates a "wired-OR" configuration where multiple devices can signal on the same wire. Each device uses open-drain to pull the line low when active, and the pull-up resistor keeps it high when no device is signaling.

**Why it's useful:** You can connect multiple safety sensors (like door switches, emergency stops, or temperature alarms) to a single pin. Any sensor triggering will pull the pin low.

**3. Inverted Open-drain (`!o`)**

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```
output_pin 1.18!o
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```
output_pin PB8!o
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

This inverts an open-drain output, which can be useful when controlling devices that expect active-high signals while using open-drain for level shifting.

**Why it's useful:** When interfacing with 5V logic devices from your 3.3V Smoothieboard, you can use open-drain with a pull-up resistor to 5V on the other device. The inversion lets you maintain the expected logic levels.

**4. No Pull with Invert (`!-`)**

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```
external_driver_pin 2.5!-
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```
external_driver_pin PD12!-
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Disables internal pull resistors and inverts the signal. This is useful when external hardware provides its own pull resistors and you need inverted logic.

**Why it's useful:** Some external stepper drivers or relay boards have their own pull-up or pull-down resistors. Using `-` prevents conflicts between internal and external resistors, and `!` adapts the logic level.

**5. Pull-down with Invert (`!v`)**

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```
sensor_pin 1.29!v
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```
sensor_pin PE6!v
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Uses pull-down to keep the pin low by default, then inverts the reading. This means the firmware sees "high" when nothing is connected and "low" when the sensor activates and pulls the pin high.

**Why it's useful:** Some active sensors output a positive voltage when triggered. Pull-down keeps noise low when disconnected, and the inversion can match your firmware's expected logic.

### Important Notes on Combining Modifiers

- Order doesn't matter: `!o^`, `^o!` and `o!^` all do the same thing
- Conflicting modifiers: use just one of `^`, `v`, `-` or, on V1, `@`. Don't combine pull-up (`^`) and pull-down (`v`) on the same pin, or pull-up (`^`) with no-pull (`-`)
- Logical combinations: think through what each modifier does and make sure they work together logically
- Test your setup: when using multiple modifiers, always test that the pin behaves as expected before relying on it for critical functions like endstops or safety sensors. Check the input at rest and again with the switch operated before you rely on it for homing or probing.

### Quick Reference: Common Combinations

| Combination | What it does | Use case |
| --- | --- | --- |
| `!^` | Inverts an input with an internal pull-up | Endstops with reversed logic |
| `o^` | Selects open drain, with a pull-up on hardware that supports it | Multiple sensors on one pin |
| `!o` | Inverts an open-drain output | Level shifting with inverted logic |
| `!-` | Inverts an input with no internal pull | External pull resistors with reversed logic |
| `!v` | Inverts an input with an internal pull-down | Active-high sensors with reversed logic |

**Summary:**
- Pull-up (`^`): default, best for switches and sensors (pin high by default, goes low when triggered)
- Pull-down (`v`): opposite of pull-up (pin low by default, goes high when triggered)
- Open-drain (`o`): for sharing pins between multiple devices or level shifting
- Repeater (`@`): for long cables or maintaining state (rarely needed, V1 only)

## Default Pin Assignments

This table shows the default pin assignments for common functions on V1. Use the [pinout for your board](/pinout) to see which pins are where.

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

The pins depend on the controller and board revision. For V2 Prime, start with the [board guide and pin map](/smoothieboard-v2-prime#gadgeteer-expansion-headers). The V2 sample configs in the [SmoothieV2 repository](https://github.com/Smoothieware/SmoothieV2/tree/master/ConfigSamples) show working pin assignments.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Configuration Example

Add modifiers to the pins already used in your config. Here is a typical configuration showing stepper and endstop pin assignments, from the V1 Smoothieboard config.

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

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Tip:</strong> Use the example configuration file as a starting point, then customize the settings (like speeds, accelerations, and thermistor values) for your specific machine. This ensures all pin assignments are correct for your hardware.
</sl-alert>
{:/nomarkdown}

## Appendix: V2 default pins from the older wiki

This table and example come from the older wiki. They have not been checked against the current V2 hardware and the pin names may not match the V2 Prime pinout, so use the [V2 Prime board guide and pin map](/smoothieboard-v2-prime#gadgeteer-expansion-headers) and the [SmoothieV2 sample configs](https://github.com/Smoothieware/SmoothieV2/tree/master/ConfigSamples) for real assignments.

| Function | Pin | Notes |
|----------|-----|-------|
| X Step | {::nomarkdown}<pin>PF0</pin>{:/nomarkdown} | Alpha stepper |
| X Dir | {::nomarkdown}<pin>PF1</pin>{:/nomarkdown} | Alpha stepper |
| Y Step | {::nomarkdown}<pin>PF2</pin>{:/nomarkdown} | Beta stepper |
| Y Dir | {::nomarkdown}<pin>PF3</pin>{:/nomarkdown} | Beta stepper |
| Z Step | {::nomarkdown}<pin>PF4</pin>{:/nomarkdown} | Gamma stepper |
| Z Dir | {::nomarkdown}<pin>PF5</pin>{:/nomarkdown} | Gamma stepper |
| E0 Step | {::nomarkdown}<pin>PF6</pin>{:/nomarkdown} | Delta stepper / Extruder |
| E0 Dir | {::nomarkdown}<pin>PF7</pin>{:/nomarkdown} | Delta stepper / Extruder |
| Min X | {::nomarkdown}<pin>PG0</pin>{:/nomarkdown} | X endstop |
| Min Y | {::nomarkdown}<pin>PG1</pin>{:/nomarkdown} | Y endstop |
| Min Z | {::nomarkdown}<pin>PG2</pin>{:/nomarkdown} | Z endstop |
| Max X | {::nomarkdown}<pin>PG3</pin>{:/nomarkdown} | X max endstop |
| Max Y | {::nomarkdown}<pin>PG4</pin>{:/nomarkdown} | Y max endstop |
| Max Z | {::nomarkdown}<pin>PG5</pin>{:/nomarkdown} | Z max endstop |
| Hotend | {::nomarkdown}<pin>PE5</pin>{:/nomarkdown} | PWM output |
| Bed | {::nomarkdown}<pin>PE6</pin>{:/nomarkdown} | PWM output |

The older wiki's V2 example configuration (in the old flat format, which V2 does not use):

```text
# Stepper and endstop configuration
alpha_step_pin                       PF0
alpha_dir_pin                        PF1!
alpha_en_pin                         PC0
alpha_min_endstop                    PG0^
alpha_max_endstop                    PG3^

beta_step_pin                        PF2
beta_dir_pin                         PF3!
beta_en_pin                          PC3
beta_min_endstop                     PG1^
beta_max_endstop                     PG4^
```

