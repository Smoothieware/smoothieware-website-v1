{::nomarkdown}
<span id="power-supply-control"></span>
{:/nomarkdown}

Use the [Switch module](/switch) if you want to tell a power supply to turn on or off from G-code. The controller needs power of its own to send the on command.

## Method 1: Direct Connection to ATX PS_ON

An ATX supply turns on when its PS_ON signal is pulled low. Check the supply's signal voltage and your board's pin rating before connecting the two.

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
switch.psu.halt_set_to                       false            # turn the output off on a firmware halt
#switch.psu.ignore_on_halt                    true             # so the ATX does not turn off on a HALT condition (like limit trigger)
                                                               # However leave commented or set to false if you want the ATX to turn off for an over heat fault condition
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

If your V2 Prime has G_F free and you use a 24-pin ATX supply, see the [ATX connector board](/extensions/atx-connector-board#config-request). It pulls PS_ON low through its own transistor. The board guide shows the Switch setting and how to power the controller separately.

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

Use a suitable MOSFET for the ATX start line, or a relay rated for the supply you need to switch.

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

Use the [Switch module](/switch) digital output example with the pin you have wired to the MOSFET or relay input. Check the [pin assignments](/stm32h7-pin-usage) for your controller. If you are switching a 12–24 V DC supply on V2 Prime, see the [power supply connector board](/extensions/power-supply-connector-board#configuration) for its wiring, limits and safety requirements.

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

For a digital Switch output, `halt_set_to` chooses the logical state when the firmware handles a halt, unless you set `ignore_on_halt`. Check the inactive state on your own circuit. Use a separate [emergency-stop circuit](/emergencystop) to cut power if the controller cannot respond.

### Halt Behavior

Leave `ignore_on_halt` off if you want the Switch module to act on a halt. Set `halt_set_to` to the state that turns your supply off on your circuit. With `ignore_on_halt` on, the module leaves the output alone during a halt.

## Further Reading

- [Switch module documentation](/switch)
- [M80 and M81 G-codes](/supported-g-codes)
- [Pinout information](/pinout)
- [Configuration guide](/configuring-smoothie)
