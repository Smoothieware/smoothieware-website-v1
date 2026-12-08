---
title: "Printer fans"
permalink: /printer-fans
---

Look at where the air goes. The fan blowing through the metal fins above the heater block keeps filament from softening too far up the hotend. The fan with a duct aimed just below the nozzle cools the plastic you've laid down. Your slicer controls this second fan, and may deliberately leave it off for the first layer.

## Connect the two fans

Unplug the printer supply and USB. Read the voltage on each fan. A 12 V fan needs a 12 V feed, even on a printer with a 24 V bed. Check the polarity markings on the fan before fitting the plug.

| Fan | Where the two leads go | When it should run |
| --- | --- | --- |
| Hotend heatsink | For always-on cooling, connect to fused DC of the fan's rated voltage, positive to positive and negative to return. | Whenever the printer supply is on, including while the hotend cools after a print. |
| Part cooling | Connect both leads to one switched output. The positive lead goes to the output's positive terminal and the negative lead goes to its switched return. | When the slicer requests cooling. Smoothie uses `M106` for speed and `M107` for off. |

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

The stock printer config uses **X8** (pin 2.6) for the part fan. Supply the small MOSFET group at **X6**. Both the fan voltage and the polarity must match that feed. In the existing `switch.fan` settings, enable the switch and check its assignments:

```text
switch.fan.enable             true
switch.fan.output_pin         2.6
switch.fan.output_type        pwm
switch.fan.input_on_command   M106
switch.fan.input_off_command  M107
```

The drawing shows the **alternative X7** (pin 2.4) on the same pair. Use that socket only if it is free and change the fan pin to 2.4. Some printers already use X7 for a heater. Check [diode protection](#fan-output-protection) before applying power.

[![Fan wired to X7, with the small output group fed at X6 and an external diode across the fan](/images/smoothieboard-v1/smoothieboard-v1-fan-wiring.svg)](/images/smoothieboard-v1/smoothieboard-v1-fan-wiring.svg)

If you already use jumper **JP28** to feed this group from motor power, X6 is at motor-supply voltage. An always-on fan of that voltage can take power there. Count all the loads on the jumper against its 2 A rating. Leave out the jumper when using an independent supply at X6. [MOSFET power and jumper limits](/mosfets)

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

On Prime, use **FAN_A** (Fan 1, pin PE1) for the part fan. VFET supplies this output. In the printer sample, check the following entries under the existing switch section:

```ini
[switch]
fan.enable = true
fan.output_pin = PE1
fan.output_type = sigmadeltapwm
fan.input_on_command = M106
fan.input_off_command = M107
```

{::nomarkdown}
<figure style="max-width: 720px; margin: 1.5rem auto">
  <a href="/images/smoothieboard/smoothieboard-v2-prime-fan-wiring.svg"><img src="/images/smoothieboard/smoothieboard-v2-prime-fan-wiring.svg" width="1200" height="880" loading="lazy" style="width: 100%; height: auto" alt="Prime wiring showing the supply at VFET IN and the part fan across FAN_A"></a>
  <figcaption>VFET supplies the fan. Both fan wires go to FAN_A so the board can switch it off.</figcaption>
</figure>
{:/nomarkdown}

With the heatsink fan on its own supply feed, **FAN_B** remains free. Use it if you want the hotend temperature to control that fan. [Prime output wiring](/mosfets#wiring-mosfet-outputs)

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Temperature-controlled heatsink fan

If your hotend needs continuous airflow, use the always-on connection above. Otherwise choose a threshold within the hotend maker's cooling requirements. The [temperature-switch example](/temperatureswitch#configuration-examples) pairs the hotend reading with a second fan output. On Prime the printer sample already pairs the hotend with `fan2` on **FAN_B** (Fan 2, pin PI11). Leave the part fan on FAN_A.

Start with the hotend cold and the part fan off. With the heater and sensor already checked, watch the heatsink fan while warming the hotend through the configured threshold. It should start after the next temperature check. Turn the heater off. The fan should keep running until the hotend cools below the threshold and Smoothie checks again. If it stays still as the hotend warms, switch the heater off and check the fan before printing.

## Fan output protection

An inductive load can put a voltage spike across an output when it switches off. Check the protection at the particular output you use.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

On a 1.0 board, fit a flyback diode across the small output used for a fan. Revision 1.1 added **D7 at X7**, **D8 at X8**, and **D9 at X9** on boards populated with that third small output. Check that the component is fitted. [Board revision history](https://github.com/Smoothieware/Smoothieboard/blob/master/changelog.txt) · [Board layout](https://github.com/Smoothieware/Smoothieboard/blob/master/smoothieboard-5driver.brd)

Where an external diode is needed, disconnect power and put the **banded end on the positive terminal** and the other end on the switched negative terminal, as in the fan drawing above. Reversing it shorts the supply when the output switches on. The original examples are 1N5819 and SS14 for small fans. Check the part’s voltage and current ratings for your load.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Use the FAN_A and FAN_B connectors for your two-wire DC fans. If you repurpose another output or fit an external switching board, check that circuit’s protection for inductive loads. [Prime output schematic](/smoothieboard-v2-schematic)

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Check the part fan

After saving the config and resetting, leave the heaters off and send `M106 S255`. Air should come out of the duct aimed at the print. Send `M107` and it should stop. If that command stops the fan on the metal heatsink, correct the fan connections or output assignment before heating the nozzle.
