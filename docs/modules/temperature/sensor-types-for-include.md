
{::nomarkdown}
<span id="sensor-types"></span>
{:/nomarkdown}

If you're picking [endstops](/endstops), start with a mechanical switch. They're cheap, they repeat well, and they're easy to wire. Picking a [Z probe](/zprobe) is a little different. You may need to reach a glass bed, or get the probe out of the way after measuring.

| Type | Where to use it | Things to watch for |
| ---- | --------------- | ------------------- |
| Mechanical switch | Endstop or retractable Z probe | A cheap, repeatable choice if the switch can touch what you're measuring. |
| Optical switch | Endstop or retractable Z probe | Works without a click. Keep dust out of the light path. |
| Hall effect | Endstop or bed probe | Needs a magnet, which can pick up metal dust. Check repeatability on your machine. |
| Inductive | Endstop or bed probe | Senses metal without touching it. Check the supply voltage and output before wiring. |
| Capacitive | Endstop or bed probe, including over glass | Senses without touching. Check the supply voltage and output before wiring, and test repeatability on your bed. |
| Force-sensitive resistor (FSR) | Probe under the bed, including a glass bed | The nozzle pushes on the bed itself. See [setting up FSRs](/using-fsrs) for the adapter and mounting. |
| Infrared | Z probe or bed probe | Can measure without touching. Check how reliably it triggers on your surface, and whether the output needs an interface. |
| BLTouch | Retractable Z probe | Works much like a switch that you can lower for probing and retract out of the way. It needs a control signal as well as a probe input. |

## Recommendations

Before connecting a powered sensor, check what it puts out when it triggers. Some inductive and capacitive probes run from a higher voltage than the endstop input can take. On Smoothieboard V2 Prime, the [Endstop and Probe Inputs (Advanced) board](/extensions/endstop-and-probe-inputs-advanced#sensors) has one input for positive probe signals up to 45 V. Its six other inputs take switches or signals up to 5 V.

## Additional Resources

The [RepRap probe page](https://reprap.org/wiki/Z_probe) has more examples of probes and where to mount them.
