---
permalink: /blue-box-guide
layout: default
title: SmoothK40 Guide
---

This is Stephane Buisson’s SmoothK40 build log. For a walkthrough starting with the original machine, see the [Blue Box retrofit guide](/bluebox-guide). (See also the [Smoothiebox guide](/bluebox-guide).)

## SmoothK40 Guide

{::nomarkdown}
<a href="https://omtechlaser.com/cdn/shop/files/1_d4b5e2f8-be9d-4ed7-91f8-c00245b09768.jpg?v=1722323278&width=500">
  <img src="https://omtechlaser.com/cdn/shop/files/1_d4b5e2f8-be9d-4ed7-91f8-c00245b09768.jpg?v=1722323278&width=500" alt="Laser Machine" style="width:100%; max-width: 640px; display: block; margin: 1rem auto;"/>
</a>
{:/nomarkdown}

You want to use proper software to drive your Laser machine, this is the best reason to change for a Smoothie board, and start to use your laser cutter as simply as an inkjet printer.

**Smoothie guide for K40**

by Stephane BUISSON (Oct/Nov 2015)

### Understanding Your Power Supply

Before you get started you should have a look into your laser power supply.

There are different models and types out there and the wiring would vary accordingly.

{::nomarkdown}
<a href="/images/psu.png">
  <img src="/images/psu.png" alt="PSU" style="width:100%; max-width: 640px; display: block; margin: 1rem auto;"/>
</a>
{:/nomarkdown}

I will look at 2 common cases:

Laser fire on L or on IN.

The best way to find out your case is to look at how your original wiring was in the factory state.

#### PSU Connection Requirements

To fire the PSU will need to satisfy several conditions, materialized by corresponding connections.

PSU could label them differently ex: (G,P,L,G,IN,5v ), (TH,TL,WP,G,IN.5V ), (K+,K-,etc…)

- Door switch
- Laserswitch
- Test switch (L, fire laser)
- IN (PWM or pot return)

Conditions for a recent PSU (not my case)

{::nomarkdown}
<a href="/images/k40-psu-control-table.png">
  <img src="/images/k40-psu-control-table.png" alt="Laser power supply control interface table" style="width:100%; max-width: 640px; display: block; margin: 1rem auto;"/>
</a>
{:/nomarkdown}

Personally, I got a MYJG40W from [jnmydy.com](http://www.jnmydy.com) and I can't find any manual for it. (don't speak Chinese)

But I made it work with this schema:

{::nomarkdown}
<a href="/images/smoothieboard-v1-k40-wiring.png">
  <img src="/images/smoothieboard-v1-k40-wiring.png" alt="K40 Wiring" loading="lazy" style="display: block; width: 100%; max-width: 900px; height: auto; margin: 1rem auto;"/>
</a>
{:/nomarkdown}

### Connecting Endstops and Motors

From the factory, I identified 2 original wirings, very similar. See [Endstops](/endstops) and [Stepper motors](/stepper-motors) for the corresponding Smoothie settings.

Flat connector (CN3) or cables (CN21 CN22 CN4) doing the same thing.

{::nomarkdown}
<a href="/images/pasted.png">
  <img src="/images/pasted.png" alt="Pasted" style="width:100%; max-width: 640px; display: block; margin: 1rem auto;"/>
</a>
{:/nomarkdown}

You need to play with a controller to find out your wiring on the flat cable.

or

CN4 is your X motor (plug directly onto Smoothieboard 4XC alpha motor)

CN21 is your Y motor (plug directly onto Smoothieboard 4XC beta motor)

CN22 is your limit switches (X,Y, shared ground) extension cable to be made for connection onto Smoothieboard 4XC min end switches.

(Blue lines were 24V & Ground, Green lines were Fire laser & Ground)

This is simple and very straightforward.

No need to touch the front panel wiring (pot, switches, Vu meter).

#### Level shifter

Smoothie board Pin {::nomarkdown}<pin>2.5</pin>{:/nomarkdown} on JP 33 is 3.3V you will need a level shifter to 5V (2GBP on eBay),
see schema for wiring.

{::nomarkdown}
<a href="/images/smoothie-attempt.png">
  <img src="/images/smoothie-attempt.png" alt="Smoothie Attempt" style="width:100%; max-width: 640px; display: block; margin: 1rem auto;"/>
</a>
{:/nomarkdown}

#### LCD

Not compulsory, but handy to have to display your IP (dhcp), to home or jog the head, and print from SD.

Needs its own voltage regulator for readable contrast.

The limited 30 cm cables length for the display make it delicate to install the LCD on the front panel, but it's doable.

#### Motors

Identify your motors, and check their specs (max current).

Find the datasheet for your motors and their current max. (K40 is fitted with all sorts of motor ref.)

[Smoothmotor](http://www.smoothmotor.com/Standard-Models/Nema-Stepper-Motor.html)

{::nomarkdown}
<a href="/images/page8.png">
  <img src="/images/page8.png" alt="Page 8" style="width:100%; max-width: 640px; display: block; margin: 1rem auto;"/>
</a>
{:/nomarkdown}

X Motor (double-sided shaft) 17HA507H-22P3

{::nomarkdown}
<a href="/images/page9.png">
  <img src="/images/page9.png" alt="Page 9" style="width:100%; max-width: 640px; display: block; margin: 1rem auto;"/>
</a>
{:/nomarkdown}

Y Motor 17HA113Y-22A2 FH140513

And you are ready to implement the Smoothie config file.

### Config

The section you want to update are:

- Motors max current
- Laser fire on the right PIN (PWM, could be inverted with `!`)
- Activate laser on the right PIN (equivalent to laser switch, and if applicable to your PSU, digital not PWM)
- Steps per mm accordingly to your measurements (I suggest doing several straight lines, measure them with caliper and make average (for precision reading) for X &Y)
- Network following your specs.

#### Microstepping Capabilities

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Smoothie v1 boards support up to 1/32 microstepping on their stepper drivers. This provides good resolution for most laser cutting applications. The default microstepping setting is typically 1/16, which balances smoothness and performance.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Smoothie v2 boards with TMC2660 or TMC2590 drivers support up to 1/256 microstepping, providing significantly finer resolution than v1. This can result in smoother motion and more precise positioning, particularly useful for detailed engravings. The TMC drivers also offer features like StealthChop for quieter operation and SpreadCycle for better torque control.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

#### My Configuration Example

In my case:

Changes in config are:

- Alpha & beta steps per mm (157.575)
- Max stepper current (0.6 & 0.5)
- Laser (module enable true, pin2.5! inverted)
- LCD (true)
- Network (enable true, added line for network hostname SmoothK40)

```markdown
# Arm solution configuration: Cartesian robot. Translates mm positions into stepper positions
alpha_steps_per_mm                           157.575               # Steps per mm for alpha stepper (based on my measurements)
beta_steps_per_mm                            157.575               # Steps per mm for beta stepper
gamma_steps_per_mm                           1600                  # Steps per mm for gamma stepper
```

```markdown
# Stepper module pins (ports, and pin numbers, appending "!" to the number will invert a pin)
alpha_step_pin                               2.0                   # Pin for alpha stepper step signal
alpha_dir_pin                                0.5!                  # Pin for alpha stepper direction (inverted with `!`)
alpha_en_pin                                 0.4                   # Pin for alpha enable pin
alpha_current                                0.6                   # X stepper motor current
alpha_max_rate                               30000.0               # mm/min

beta_step_pin                                2.1                   # Pin for beta stepper step signal
beta_dir_pin                                 0.11                  # Pin for beta stepper direction
beta_en_pin                                  0.10                  # Pin for beta enable
beta_current                                 0.5                   # Y stepper motor current
beta_max_rate                                30000.0               # mm/min
```

...

```markdown
# Laser module configuration
laser_module_enable                          false                 # Whether to activate the laser module at all. All configuration is
                                                                  # ignored if false.
laser_module_pin                             2.5!                  # this pin (connect to PSU IN) PWM to control the laser. Only P2.0 - P2.5, P1.18, P1.20, P1.21, P1.23, P1.24, P1.26, P3.25, P3.26
                                                                  # can be used since laser requires hardware PWM
laser_module_maximum_power                   1.0                   # this is the maximum duty cycle that will be applied to the laser (Potentiometer like)
laser_module_tickle_power                    0.0                   # this duty cycle will be used for travel moves to keep the laser
                                                                  # active without actually burning
laser_module_pwm_period                      20                    # this sets the pwm frequency as the period in microseconds
```

```markdown
# Network settings
network.enable                               true                  # enable the ethernet network services
network.webserver.enable                     false                 # enable the webserver
network.telnet.enable                        false                 # enable the telnet server
network.ip_address                           auto                  # use dhcp to get ip address
network.hostname                             SmoothK40             # Some DHCP servers accept a hostname for the machine, allowing you to connect with hostname instead of IP
# uncomment the 3 below to manually setup ip address
#network.ip_address                           192.168.3.222         # the IP address
#network.ip_mask                              255.255.255.0         # the ip mask
#network.ip_gateway                           192.168.1.254         # the gateway address
#network.mac_override                         xx.xx.xx.xx.xx.xx     # override the mac address, only do this if you have a conflict
```

{::nomarkdown}
<a href="/images/welcome-to-smoothie.png">
  <img src="/images/welcome-to-smoothie.png" alt="Welcome to Smoothie" style="width:100%; max-width: 640px; display: block; margin: 1rem auto;"/>
</a>
{:/nomarkdown}

Command: tracing ({::nomarkdown}<gcode>G1</gcode>{:/nomarkdown}) a line from your actual position to (X100, Y100) full laser power (S1)

### Laser G-code Examples

Understanding basic laser-specific G-code commands will help you control your laser cutter effectively. Read the [laser safety checks](/laser-warning) before you run anything that can fire the tube. Run the file with the laser disabled first so you can check the path.

#### Laser Control Commands

Turn the laser on and off:

```gcode
M3 S0.5    ; Turn laser on at 50% power (S value 0.0 to 1.0)
M5         ; Turn laser off
```

Movement with the laser:

```gcode
G0 X10 Y10      ; Rapid move to position (laser automatically off during G0)
G1 X50 Y50 S0.8 ; Linear move with laser at 80% power
G1 X100 F3000   ; Linear move at 3000mm/min feed rate (laser power unchanged)
```

In the Smoothieware laser module, put the `S` value on a cutting move. The scale comes from the [laser settings](/laser). On this build the scale runs from 0 to 1. The laser module switches the beam off during rapid moves.

#### Practical Examples

Cut a 50mm square at 60% power:

```gcode
G28              ; Home all axes
G0 X10 Y10       ; Move to start position (laser off)
M3 S0.6          ; Set laser to 60% power
G1 X60 F1200     ; Cut right edge at 1200mm/min
G1 Y60           ; Cut top edge
G1 X10           ; Cut left edge
G1 Y10           ; Cut bottom edge
M5               ; Turn laser off
```

Engrave a line with variable power:

```gcode
G0 X0 Y0         ; Move to start
G1 X50 S0.3      ; Engrave at 30% power
G1 X100 S0.6     ; Continue at 60% power
M5               ; Turn laser off
```

This file traces two sections at different settings. The coordinates and feed rate are examples. Check the travel and choose settings for your machine and material before running a job.

```gcode
G0 X10 Y10
G1 X50 Y10 F1200 S0.3
G1 X100 Y10 S0.6
G0 X10 Y10
```

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Safety Note:</strong> Always ensure your laser's safety interlocks are functioning. Never bypass door switches or safety features. Use appropriate eye protection rated for your laser's wavelength.
</sl-alert>
{:/nomarkdown}

### Troubleshooting Common Issues

#### Laser Won't Fire

Start with the door and other interlocks. Keep them in circuit while you check them. With power off, check the signal wiring and the connections to the level shifter. See [the laser module settings](/laser) for enabling the module and choosing the PWM pin and polarity for your power supply.

Check the power supply connections:

- Verify all PSU connections are secure (G, P, L, IN, 5V)
- Ensure door switch and laser switch conditions are satisfied
- Test with the manual fire button if available
- Verify the level shifter is working (check the 5V output with a multimeter)

Check the Smoothie configuration:

- Confirm `laser_module_enable` is set to `true`
- Verify the correct PWM pin (<pin>2.5</pin> or another PWM-capable pin)
- Check if the pin needs inversion (`!` symbol): try toggling this
- Test with manual G-code: `M3 S1.0` then `M5`

Check the wiring:

- Verify the output voltage on pin <pin>2.5</pin> with a multimeter
- Ensure the level shifter is properly powered
- Check for loose connections at the PSU terminals

#### Inconsistent Laser Power

Check the `S` values on the moves the software sends. Check the configured maximum power and PWM period against your power supply requirements, and inspect the signal ground and level shifter wiring.

Symptoms: laser power varies unexpectedly or doesn't match the S values. Things to check:

- `laser_module_maximum_power` (should be 1.0 for the full range)
- `laser_module_pwm_period` is appropriate (20 microseconds typical)
- Your G-code includes S values in moves (<gcode>G1</gcode> X10 Y10 S0.5)
- The PSU potentiometer setting, if equipped
- A clean 5V signal from the level shifter

#### Positioning Errors

With the laser disabled, ask for a known move in X or Y and measure how far the machine goes. Multiply the old steps per mm by the distance you asked for and divide by the distance you measured. If steps are missing or a motor gets hot, check [motor current](/currentcontrol) against the motor rating.

Steps per mm calibration:

- Cut test lines (100mm in the X and Y directions)
- Measure the actual distance with calipers
- Calculate the new steps: `new_steps = current_steps * (desired_mm / actual_mm)`
- Example: if 100mm commanded gives 95mm actual: `157.575 * (100/95) = 165.868`

Motor current issues:

- If motors skip steps: increase the current (but stay below the motor rating)
- If motors run hot: decrease the current slightly
- Check the motor datasheet for the maximum current rating

#### Network Connection Issues

Check that the Ethernet cable is connected and that the board has an address. The router's list of DHCP leases or the LCD may show it. For a fixed address and more checks, see [network setup](/network). If the connection drops when the motors run, move the network cable away from motor wiring.

Can't connect to the board:

- Verify the network cable is connected
- Check if DHCP assigned an IP (view it on the LCD if installed)
- Try manual IP configuration in the config file
- Ping the hostname: `ping SmoothK40` (or whatever you set)
- Check your router's DHCP client list

Slow or dropped connections:

- Ensure the Ethernet cable is CAT5e or better
- Check for EMI interference (route the network cable away from stepper wires)
- Verify the router/switch supports the connection speed

#### Stepper Motor Problems

If a motor just buzzes, power off and check the coil pairs. If it won't move at all, check the enable pin and current setting. See [stepper wiring](/stepper-motors) for how to identify the coils and check the driver settings.

Motors won't move:

- Check the enable pins are set correctly
- Verify the motor current is not too low (minimum 0.3A for most motors)
- Test the motors individually with jog commands
- Check the wiring matches the motor coil pairs

Motors vibrate but don't turn:

- Incorrect wiring (swap one coil pair)
- Current too low or too high
- Microstepping configuration issue

#### Endstop Issues

Check the switch with a meter and compare the input pin with the setting. Use the [endstop guide](/endstops) to check pull-up and inversion, then verify the switch state before homing.

Endstops not triggering:

- Test endstop continuity with a multimeter
- Verify the correct pin configuration in the config
- Check if the endstop needs a pull-up resistor
- Try inverting the endstop pin with `!`

## Software

### VisiCut (Ethernet only with beta version 1.7.290 sept 2015)

Download the latest (Smoothie tab for dev. version) [Visicut Download](http://hci.rwth-aachen.de/visicut-download)

Select menu Option, manage laser cutter, choose smoothie, fill your settings in.

You are done ;-))

{::nomarkdown}
<a href="/images/visicut-settings.png">
  <img src="/images/visicut-settings.png" alt="Visicut Settings" style="width:100%; max-width: 640px; display: block; margin: 1rem auto;"/>
</a>
{:/nomarkdown}

### Fusion 360

Works with Smoothie in USB.

Free for non-professional use.

#### Community Resources

Join and comments on the G+ K40 User's community

[K40 User's Community](https://plus.google.com/u/0/communities/118113483589382049502)

Thank you for reading.
