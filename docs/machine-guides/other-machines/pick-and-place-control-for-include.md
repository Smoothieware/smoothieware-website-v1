
{::nomarkdown}
<span id="pick-and-place-tool-control"></span>
{:/nomarkdown}

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/temporary/pick-place-machine-generic.jpg">
  <img src="https://assets.smoothieware.org/images/temporary/pick-place-machine-generic.jpg" alt="A pick and place nozzle" style="width: 350px; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

The Pick and Place machine's main effectors are the vacuum nozzles that pick up components and place them on PCBs. A vacuum nozzle holds the part while the head moves. The valve controls suction, and a sensor can tell you whether the part is still there.

Unlike a CNC mill with a spindle, a Pick and Place machine uses:

- Vacuum systems to grip components
- Servos or stepper motors to control nozzle height (Z axis)
- Multiple nozzles for different component sizes

This section covers how to configure and control these systems with Smoothieboard.

## Vacuum system {#vacuum-system-overview}

Pick and Place machines use vacuum to pick up and hold components during placement. The vacuum system typically consists of:

- A vacuum pump or venturi system
- Solenoid valves to control vacuum to each nozzle
- Vacuum sensors to detect when a component is picked up or lost

You need a pump or venturi, a valve for each nozzle you want to switch separately, and a sensor if you want to measure suction.

## Vacuum Sensor Configuration

Many Pick and Place machines use vacuum sensors to detect whether a component has been successfully picked up. These sensors read vacuum pressure through ADCs (Analog to Digital Converters) on the Smoothieboard.

On V1, you can use the [Temperature Control](/temperaturecontrol) module, configured to read ADC values directly and bypass the thermistor math, to read a voltage from an analog vacuum sensor. Use a build that includes that module: the Temperature Control module is not included by default in the CNC build. See the firmware compilation section earlier in this guide for instructions on how to include it. The AD8495 reader reports the result on its temperature scale, so take readings with the nozzle open and with a part held before choosing a cutoff.

On V2 Prime, the [pressure sensor extension board](/extensions/pressure-sensor) can supply an analog vacuum signal in the input's voltage range. It still needs firmware to read the input and decide whether the part was picked up.

### Example Configuration

Here is a V1 example for two nozzles. Pick unused report codes if your machine already uses these. The older wiki example used `get_m_code` 104 and 105, which return the temperature, and also had an `rt_curve` line (`20.0,220,120,6000,220,120000`) for each sensor. That curve is a thermistor setting that the AD8495 sensor does not use, and it has not been checked against current firmware.

```plaintext
# VACUUM SENSING

# LEFT Nozzle Vacuum configuration

temperature_control.vac_n1.enable                 true             # Whether to activate this ( "hotend" ) module at all.
temperature_control.vac_n1.sensor                 ad8495           #
temperature_control.vac_n1.ad8495_pin             0.23             # Pin for the thermistor to read
temperature_control.vac_n1.ad8495_offset          0                #
temperature_control.vac_n1.heater_pin             nc               # Pin to controls the heater, nc if a read only thermistor.
temperature_control.vac_n1.readings_per_second    500              # How many times per second to read temperature from the sensor.
temperature_control.vac_n1.get_m_code             740              # Report the left sensor.
temperature_control.vac_n1.designator             VAC              # Designator letter for this module

# RIGHT Nozzle Vacuum configuration

temperature_control.vac_n2.enable                 true             # Whether to activate this ( "hotend" ) module at all.
temperature_control.vac_n2.sensor                 ad8495           #
temperature_control.vac_n2.ad8495_pin             0.24             # Pin for the thermistor to read
temperature_control.vac_n2.ad8495_offset          0                #
temperature_control.vac_n2.heater_pin             nc               # Pin to controls the heater, nc if a read only thermistor.
temperature_control.vac_n2.readings_per_second    500              # How many times per second to read temperature from the sensor.
temperature_control.vac_n2.get_m_code             741              # Report the right sensor.
temperature_control.vac_n2.designator             VAC              # Designator letter for this module
```

### Wiring Vacuum Sensors

Connect your vacuum sensor to one of the thermistor inputs on the Smoothieboard (T0-T3). Check the sensor supply and the ADC voltage limit first. If you reuse a thermistor input, account for its pull-up when you check the sensor reading.

In the example above:
- Left nozzle sensor connects to T0 (pin {::nomarkdown}<pin>0.23</pin>{:/nomarkdown})
- Right nozzle sensor connects to T1 (pin {::nomarkdown}<pin>0.24</pin>{:/nomarkdown})

You can then read the vacuum level using the configured M-codes ({::nomarkdown}<mcode>M740</mcode>{:/nomarkdown} for left nozzle, {::nomarkdown}<mcode>M741</mcode>{:/nomarkdown} for right nozzle in this example).

## Vacuum Solenoid Control

Use one [Switch](/switch) output for each valve. This V1 example uses a separate pair of commands for each nozzle. Use pins and commands that are free on your machine.

```plaintext
# Left nozzle vacuum solenoid
switch.vacuum_left.enable                        true             #
switch.vacuum_left.input_on_command              M42              # Open the valve (M42 with an S parameter also works)
switch.vacuum_left.input_off_command             M43              # Close the valve (or use M42 S0)
switch.vacuum_left.output_pin                    2.4              # Small mosfet output pin
switch.vacuum_left.output_type                   digital          # Digital on/off control

# Right nozzle vacuum solenoid
switch.vacuum_right.enable                       true             #
switch.vacuum_right.input_on_command             M44              #
switch.vacuum_right.input_off_command            M45              #
switch.vacuum_right.output_pin                   2.5              # Check the MOSFET rating for your board
switch.vacuum_right.output_type                  digital          #
```

Use a [MOSFET output](/mosfets-table) that can handle the voltage and current of your valve. Use flyback protection appropriate for the valve and observe polarity if it has a built-in diode.

If you need an extra output on a V2 Prime for a 5–24 V DC solenoid, the [small MOSFET output board](/extensions/single-channel-small-mosfet-advanced-output#config-load) can switch up to 4 A and has a flyback diode. Use a separate load supply and check the valve current and polarity before connecting it.

## Nozzle Height Control with Servos

On some Pick and Place machines, the nozzle head (Z axis) is controlled by a hobby servo motor rather than a stepper motor.

By default in Smoothie, hobby servos are controlled via the [Switch](/switch) module using M-codes such as `M280`.

This works, but that's not how you usually address a Z axis.

### Using Servos as Axes

If you want extra convenience by being able to talk to your hobby servo as if it was a Z axis (which means you will also be able to use it in places like homing or probing the way you typically use a Z axis), then you can use this special branch of Smoothie that implements this feature:

* [Slave Switch](https://github.com/Smoothieware/Smoothieware/tree/feature/slaveswitch)

Once you compile this branch, you will be able to use your hobby servo as a Z axis (and other such switch <-> axis associations).

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Note:</strong> This feature is not documented extensively yet, but the configuration is straightforward to extract from the source code. If you have trouble figuring it out, the community can help you easily—just ask!
</sl-alert>
{:/nomarkdown}

### Standard Servo Control

Here is a V1 example for a servo with a 20 ms period. Pick a hardware PWM pin that is free and power the servo from a supply rated for it. If you also use the example above, move one of the outputs off pin 2.5.

```plaintext
# Servo control for nozzle Z axis
switch.servo_z.enable                            true             #
switch.servo_z.input_on_command                  M280             # Standard servo control command
switch.servo_z.output_pin                        2.5              # Servo signal pin
switch.servo_z.output_type                       hwpwm            # Hardware PWM for servo
switch.servo_z.pwm_period_ms                     20               # 20ms period for standard servos
```

Here the `S` value is the PWM duty cycle in percent. Start with the pulse widths specified for your servo. For example, `M280 S7.5` gives a 1.5 ms pulse with a 20 ms period. Check travel before you connect the servo to the nozzle mechanism.

The older wiki page said to use `M280 S90` to set the servo to 90 degrees. That has not been checked against the current firmware. With the PWM configuration above, the `S` value is a duty cycle, as described in the previous paragraph.

## Multiple Nozzles

If your Pick and Place machine has multiple nozzles, you'll need to configure multiple vacuum sensors (one per nozzle), multiple vacuum solenoids (one per nozzle), and possibly multiple Z axes or a nozzle changer mechanism. The Switch module can create multiple named instances, so each nozzle is controlled independently. Give each nozzle its own valve and Switch commands. If you measure suction for each nozzle, give each sensor its own report command, too. Your machine may also need another Z axis or a nozzle changer.

## Testing Your Pick and Place Tools

Once configured, test your vacuum system:

1. Read each vacuum sensor with the nozzle open, then again with a part held. Check that the host can tell the difference.
2. Open and close each valve by hand using its commands. Check that it operates the nozzle you intended.
3. Move servos through their full range of motion. Check servo travel before attaching the nozzle mechanism.
4. Attempt to pick up a component and verify the vacuum sensor detects it, then place it and verify the vacuum releases properly. Pick up and release a cheap part before you run a job. Check that the vacuum reading follows the part and that it lets go where you expect.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Safety Note:</strong> Pick and Place machines move quickly and with precision. Always ensure your machine is properly calibrated and tested before running production jobs. A misconfigured machine can damage expensive components or the PCB.
</sl-alert>
{:/nomarkdown}
