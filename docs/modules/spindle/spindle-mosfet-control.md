---
title: "Spindle mosfet control"
permalink: /spindle-mosfet-control
---

{::nomarkdown}
<span id="spindle-control-with-a-mosfet"></span>
{:/nomarkdown}

If you are not using a VFD, and your spindle motor is a DC motor of low enough power, you can control it directly using the MOSFETs on the Smoothieboard.

The power must be low enough in both voltage and current, **including** any current extremes when stalled.

## Overview

MOSFETs are present on-board, but have limited current capacity (up to 12A). Check the [MOSFET output table](/mosfets-table) for your board. A motor can draw much more current at startup or when it stalls than it does while running. If the motor exceeds the output rating, use a separate motor controller.

A motor keeps current flowing for a short time when the MOSFET switches off. Give that current a path through a flyback diode, or it can make a voltage spike that damages the board. On this low-side circuit, the diode goes across the motor, with the marked end (cathode) toward the positive supply and the anode toward the switched terminal. Choose a diode rated for the expected current, voltage and PWM switching conditions. See [MOSFET wiring](/mosfets) for the supply and output connections.

A flyback diode is needed when controlling a motor, an electromechanical relay or any other inductive load. For more information, see:

- [Wikipedia: Flyback diode](https://en.wikipedia.org/wiki/Flyback_diode)
- [Driving inductive load, Electronics StackExchange](https://electronics.stackexchange.com/questions/358210/driving-inductive-load-from-ic-with-mosfet)

Motors have the property of inductance, which is the electrical equivalent of inertia. The motor current will continue to flow after the MOSFET is switched off, because the energy stored in the inductor by the current does not instantly disappear. The current will decrease as the stored energy is dissipated.

This current flow results in the voltage across the motor reversing and increasing (or "spiking") until the current finds a path to flow. An appropriately connected flyback diode with sufficient voltage and current ratings will provide a safe, **intended** path for the motor current. Without a diode, when the MOSFET turns off the motor voltage will spike up until the current finds an **unintended** path. Typically this degrades or immediately destroys the MOSFET and perhaps other circuitry such as that driving the MOSFET gate.

Connect the diode in reverse across the motor (when the MOSFET is on, it must **NOT** cause power to flow through the diode). Connect the anode ('arrow') to the MOSFET Drain terminal and the cathode ('bar', often marked by a line on the package) to the motor power supply.

The diode should be rated for a voltage exceeding the maximum expected supply voltage by at least 20% (a higher voltage rating usually costs little), and (conservatively) a current at least equal to half the motor current (the current through the diode will not be continuous). An example part number is 6A4-T, rated 6A and 400V, under $1 USD.

The same considerations apply to other inductive loads such as solenoid valves and relay coils.

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Critical Warning:</strong> It is critical that you add a diode across your motor if you are going to control it with a Smoothieboard. If you do not do this, you are absolutely guaranteed to destroy the MOSFET, and possibly the Smoothieboard.
</sl-alert>
{:/nomarkdown}

[Solid state relays](/general-appendixes#solid-state-relays) are controlled via a GPIO pin, and can control higher loads, but are on/off only (no control of the exact amount of power sent via PWM). For a separate drive that only needs an on/off signal, see [spindle control](/spindle-control) and the [relay section of the appendixes](/general-appendixes#solid-state-relays).

## Important Note

A MOSFET cannot provide power if it is not provided power via an input.

Make sure you properly connect both the input power and output connections.

## MOSFETs

The spindle is switched by one of the MOSFET outputs, wired between the power supply and the MOSFET terminal, which switches to ground.

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="book"></sl-icon>
  <strong>Learn more:</strong> <a href="/mosfets">MOSFET wiring</a>
</sl-alert>
{:/nomarkdown}

In order to configure your Smoothieboard to use a specific MOSFET, you need to know which pin corresponds to which MOSFET.

Here is a recapitulating table to help you find that out:

The big MOSFETs and the small MOSFETs don't have the same current limits. Check the ratings of your board before you connect a load, exceeding them can damage it.

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="book"></sl-icon>
  <strong>Learn more:</strong> <a href="/mosfets-table">MOSFET specifications and pairs</a>, <a href="/mosfets">MOSFET wiring</a>
</sl-alert>
{:/nomarkdown}

## Wiring

Diagram {::nomarkdown}<a href="mailto:wolf.arthur@gmail.com">coming soon</a>{:/nomarkdown}.

## Configuration

Now that you have located which MOSFET you are going to use for Spindle control, and what GPIO pin it corresponds to, you need to add a spindle control section to your configuration file.

We will be doing this using the [Switch](switch) module.

Add this to your configuration file:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```gcode
# Spindle control Switch module
switch.spindle.enable                            true             #
switch.spindle.input_on_command                  M3               #
switch.spindle.input_off_command                 M5               #
switch.spindle.output_pin                        2.7              # Here we are using the first big MOSFET
switch.spindle.output_type                       pwm              # pwm output settable with S parameter in the input_on_command
switch.spindle.max_pwm                           255              # set max pwm for the pin default is 255
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

See the [Switch module](/switch) for the configuration format and supported output types. Use the pin for the output on your board revision. The pin and PWM values in the other example are for V1.

The older wiki gave this V2 example. It has not been checked against the current V2 firmware, so compare the pin and the setting names with the [Switch module](/switch) page before you use it.

```ini
# Spindle control Switch module
[switch]
spindle.enable = true                #
spindle.input_on_command = M3        #
spindle.input_off_command = M5       #
spindle.output_pin = 2.7             # Here we are using the first big MOSFET
spindle.output_type = pwm            # pwm output settable with S parameter in the input_on_command
spindle.max_pwm = 255                # set max pwm for the pin default is 255
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Controlling the Spindle

Now that everything is configured, you can use G-codes to control the Spindle.

You can do this either manually by sending G-codes directly to the board via serial or your host software, or add those G-codes to the beginning/end of your files.

You can choose the exact G-codes in the configuration.

Here we used the standard {::nomarkdown}<mcode>M3</mcode>{:/nomarkdown} to turn the Spindle ON, and {::nomarkdown}<mcode>M5</mcode>{:/nomarkdown} to turn the Spindle OFF.

If you need to choose the power (speed) of your Spindle, you can do so because the output is configured as PWM.

Simply do:

```gcode
M3 S128
```

To set the spindle to half power/speed: in the example above, this gives about half duty cycle. It does not set the spindle to half its rated RPM.

With the V1 example, PWM values go from 0 to 255.

0 means no power to the spindle, and 255 means full power to the spindle.

## Diode

Because the spindle can feed power back into the MOSFET and damage the MOSFET, you also need to wire a diode of sufficient size across the output.

See notes in the first section above.

## PID Loopback Spindle Control

The V1 CNC build can use a feedback sensor to control spindle RPM. See the [PWM spindle module](/spindle-module#pwm-spindle) for setup.

This can be optical or a hall effect sensor, which senses the rotation of the spindle.

Smoothie then measures the real RPM of the spindle and adjusts the PWM value accordingly.

### Hardware Requirements

To use this module, you need to connect your spindle to pins with proper hardware support:

- PWM output pin: any of {::nomarkdown}<pin>1.18</pin>{:/nomarkdown}, {::nomarkdown}<pin>1.20</pin>{:/nomarkdown}, {::nomarkdown}<pin>1.21</pin>{:/nomarkdown}, {::nomarkdown}<pin>1.23</pin>{:/nomarkdown}, {::nomarkdown}<pin>1.24</pin>{:/nomarkdown}, {::nomarkdown}<pin>1.26</pin>{:/nomarkdown}, {::nomarkdown}<pin>2.0</pin>{:/nomarkdown} - {::nomarkdown}<pin>2.5</pin>{:/nomarkdown}, {::nomarkdown}<pin>2.26</pin>{:/nomarkdown}, {::nomarkdown}<pin>3.25</pin>{:/nomarkdown}
- Feedback sensor pin: must be in port 0 or port 2; {::nomarkdown}<pin>2.6</pin>{:/nomarkdown} and {::nomarkdown}<pin>2.7</pin>{:/nomarkdown} are available on smoothieboard

### PID Configuration Options

{% include modules/spindle/spindle-options-for-include.md %}

### G-code Commands

Available G-code commands for PID spindle control:

- {::nomarkdown}<mcode>M3</mcode>{:/nomarkdown} - Start the spindle. {::nomarkdown}<mcode>M3</mcode>{:/nomarkdown} S5000 will start the spindle and set speed to 5000 RPM.
- {::nomarkdown}<mcode>M5</mcode>{:/nomarkdown} - Stop the spindle. Last set RPM is remembered and used for next {::nomarkdown}<mcode>M3</mcode>{:/nomarkdown} command if S argument is not given.
- {::nomarkdown}<mcode>M957</mcode>{:/nomarkdown} - Report the current spindle speed and PWM value.
- {::nomarkdown}<mcode>M958</mcode>{:/nomarkdown} - Report the current PID parameters. {::nomarkdown}<mcode>M958</mcode>{:/nomarkdown} Px.xxx Ix.xxx Dx.xxx will set them (to save the new values, you need to edit config file manually).

## Tuning the PID parameters

There is no PID autotuning for spindle parameters currently.

You can use the following process to manually tune the PID:

1. Set dummy values with {::nomarkdown}<mcode>M958</mcode>{:/nomarkdown} P0.0001 I0 D0
2. Stop the spindle with {::nomarkdown}<mcode>M5</mcode>{:/nomarkdown} and make sure spindle is ready to run on next {::nomarkdown}<mcode>M3</mcode>{:/nomarkdown} command (i.e. power supply is on).
3. Run {::nomarkdown}<mcode>M3</mcode>{:/nomarkdown} S100000, which should start the spindle at maximum speed.
4. Measure the time **T** it takes for the spindle to reach full speed (using your ears and a stopwatch).
5. Check the maximum RPM **R** the spindle reaches by running {::nomarkdown}<mcode>M957</mcode>{:/nomarkdown}

Now set the parameters to:

* P = **1/R** (e.g. for 10,000 RPM, set P = 0.0001)
* I = **2/(R*T)** (e.g. if it took 1 second to speed up to 10,000 RPM, set I = 0.0002)
* D = **T / R / 10** (e.g. D = 0.00001)

Some manual tuning may be needed after this.

Test speed changes using the {::nomarkdown}<mcode>M3</mcode>{:/nomarkdown} command and try loading the spindle to see if it reacts fast enough to load changes.
