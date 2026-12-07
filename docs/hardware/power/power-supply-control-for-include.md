{::nomarkdown}
<span id="power-supply-control"></span>
{:/nomarkdown}

This page describes how to control your power supply's ON/OFF signal from Smoothie using the [Switch module](/switch). This allows your board to automatically turn the power supply on or off when needed, such as at the start or end of a job. The controller needs power of its own to send the on command.

## Method 1: Direct Connection to ATX PS_ON

An ATX supply turns on when its PS_ON signal is pulled low. Here is how to control an ATX power supply's ON/OFF signal from a bare pin connected to the PS_ON signal. Check the supply's signal voltage and your board's pin rating before connecting the two.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
switch.psu.enable                            true             # turn atx on/off
switch.psu.input_on_command                  M80              # command to turn on
switch.psu.input_off_command                 M81              # command to turn off
switch.psu.output_pin                        0.25o!           # open drain, inverted
switch.psu.output_type                       digital          # on/off only
switch.psu.failsafe_set_to                   1                # so the ATX turns off on a system crash
switch.psu.halt_set_to                       false            # turn the output off on a firmware halt
#switch.psu.ignore_on_halt                    true             # so the ATX does not turn off on a HALT condition (like limit trigger)
                                                               # However leave commented or set to false if you want the ATX to turn off for an over heat fault condition
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

If your V2 Prime has G_F free and you use a 24-pin ATX supply, see the [ATX connector board](/extensions/atx-connector-board#config-request). It pulls PS_ON low through its own transistor. The board guide shows the Switch setting and how to power the controller separately.

The general V2 configuration for a bare pin connected to PS_ON is:

```ini
[switch]
psu.enable = true             # turn atx on/off
psu.input_on_command = M80    # command to turn on
psu.input_off_command = M81   # command to turn off
psu.output_pin = 0.25o!       # open drain, inverted (use the pin you have wired)
psu.output_type = digital     # on/off only
#psu.ignore_on_halt = true    # so the ATX does not turn off on a HALT condition (like limit trigger)
                              # However leave commented or set to false if you want the ATX to turn off for an over heat fault condition
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Note:</strong> This uses the PSON pin on the power supply, which should be open-drain, thus the <code>o</code> in <code>0.25o!</code>.
</sl-alert>
{:/nomarkdown}

## Method 2: Using a MOSFET or SSR

Here is how to control an ATX power supply's ON/OFF signal from a small MOSFET connected to the PS_ON signal, or to an SSR which powers a non-ATX PSU. Use a suitable MOSFET for the ATX start line, or a relay rated for the supply you need to switch.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
switch.psu.enable                            true             # turn atx on/off
switch.psu.input_on_command                  M80              # command to turn on
switch.psu.input_off_command                 M81              # command to turn off
switch.psu.output_pin                        2.4              # small mosfet (NB not inverted)
switch.psu.output_type                       digital          # on/off only
#switch.psu.ignore_on_halt                    true             # so the PSU does not turn off on a HALT condition (like limit trigger)
                                                               # However leave commented or set to false if you want the PSU to turn off for an over heat fault condition
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Use this [Switch module](/switch) digital output example with the pin you have wired to the MOSFET or relay input:

```ini
[switch]
psu.enable = true             # turn atx on/off
psu.input_on_command = M80    # command to turn on
psu.input_off_command = M81   # command to turn off
psu.output_pin = 2.4          # small mosfet (NB not inverted)
psu.output_type = digital     # on/off only
#psu.ignore_on_halt = true    # so the PSU does not turn off on a HALT condition (like limit trigger)
                              # However leave commented or set to false if you want the PSU to turn off for an over heat fault condition
```

 Check the [pin assignments](/stm32h7-pin-usage) for your controller. If you are switching a 12–24 V DC supply on V2 Prime, see the [power supply connector board](/extensions/power-supply-connector-board#configuration) for its wiring, limits and safety requirements.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="lightbulb"></sl-icon>
  <strong>Tip:</strong> When using a MOSFET, note that the pin is NOT inverted (no <code>!</code> after the pin number), unlike the direct connection method.
</sl-alert>
{:/nomarkdown}

## G-code Commands

Once configured, you can control your power supply with these commands:

| Command | Function |
| ------- | -------- |
| {::nomarkdown}<mcode>M80</mcode>{:/nomarkdown} | Turn power supply ON |
| {::nomarkdown}<mcode>M81</mcode>{:/nomarkdown} | Turn power supply OFF |

## Safety Considerations

### Failsafe Behavior

On V1, the `failsafe_set_to` parameter ensures that if Smoothie crashes, the power supply will turn off automatically. This is a critical safety feature.

For a digital Switch output, `halt_set_to` chooses the logical state when the firmware handles a halt, unless you set `ignore_on_halt`. Check the inactive state on your own circuit. Use a separate [emergency-stop circuit](/emergencystop) to cut power if the controller cannot respond.

### Halt Behavior

The `ignore_on_halt` parameter determines whether the power supply should turn off when Smoothie enters a HALT condition (such as when a limit switch is triggered).

- Commented out or set to false: the power supply turns off on HALT conditions, including overheat faults (recommended for safety).
- Set to true: the power supply stays on during HALT conditions from limit switches, but this may prevent automatic shutdown during dangerous conditions.

Leave `ignore_on_halt` off if you want the Switch module to act on a halt. Set `halt_set_to` to the state that turns your supply off on your circuit. With `ignore_on_halt` on, the module leaves the output alone during a halt.

## Further Reading

- [Switch module documentation](/switch)
- [M80 and M81 G-codes](/supported-g-codes)
- [Pinout information](/pinout)
- [Configuration guide](/configuring-smoothie)
