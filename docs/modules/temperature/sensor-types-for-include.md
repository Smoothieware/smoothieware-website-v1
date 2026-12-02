
{::nomarkdown}
<span id="sensor-types"></span>
{:/nomarkdown}

If you're picking [endstops](/endstops), start with a mechanical switch. They're cheap, they repeat well, and they're easy to wire. Picking a [Z probe](/zprobe) is a little different. You may need to reach a glass bed, or get the probe out of the way after measuring.

| Type | Uses | Pros | Cons | Our rating |
| ---- | ---- | ---- | ---- | ---------- |
| Mechanical switch | Endstops, retractable Z-probes | Cheap, very durable, very precise/repeatable | None | This is the simplest, and also by chance the best sensor. Don't use anything else unless you have a very good reason to. Just getting a fancier sensor because it feels cool to do so, is most likely going to bite you in the back quickly. |
| Optical switch | Endstops, retractable Z-probes | Cheap, durable, very precise/repeatable | Dust can block light path after some time | This can be used in place of mechanical switches in most situations, has similar advantages, and doesn't produce any sound. |
| Hall effect | Endstops, bed probe | Fairly cheap, non-contact, variable precision/repeatability | Requires magnets, which accumulates ambient metal dust, can lack repeatability | A fair non-contact option if contact is an issue in your setup. |
| Inductive | Endstops, bed probe | Non-contact | Expensive, difficult to wire, substandard repeatability, 24-36V requirement, endstop input protection (voltage divider) required | You probably shouldn't use these unless you have a very good reason. |
| Capacitive | Endstops, bed probe, can be used with glass bed | Non-contact | Expensive, difficult to wire, substandard repeatability, 24-36V requirement, endstop input protection (voltage divider) required | You probably shouldn't use these unless you have a very good reason. |
| Force sensitive resistor (FSR) | Bed probe, can be used under a glass bed | Non-contact (the nozzle pushes on the bed itself), can be very reliable if set up correctly | Difficult to set up correctly, finicky, expensive, analog meaning it requires an adapter, more complex to wire | You probably shouldn't use these unless you have a very good reason. See [setting up FSRs](/using-fsrs) for the adapter and mounting. |
| IR probes | Z probe, bed probe | Non-contact | Expensive, analog meaning it requires an adapter, terrible repeatability/accuracy, more complex to wire | You probably shouldn't use these unless you have a very good reason. |
| BLTouch | Retractable Z-probes | Cheap, very durable, very precise/repeatable, retractable (equivalent to a servo-mounted mechanical switch) | None, other than the added complexity of retracting (it needs a control signal as well as a probe input) | The mechanical switches are the best sensors by far, but this is very similar, essentially emulating a servo-mounted mechanical switch. |

**Our top recommendation:** mechanical switches are the simplest, cheapest, and most reliable option for endstops and probes. For retractable Z-probes, BLTouch sensors provide excellent performance and reliability. Avoid complex sensors unless you have a specific requirement that justifies the added complexity and cost.

Before connecting a powered sensor, check what it puts out when it triggers. Some inductive and capacitive probes run from a higher voltage than the endstop input can take. On Smoothieboard V2 Prime, the [Endstop and Probe Inputs (Advanced) board](/extensions/endstop-and-probe-inputs-advanced#sensors) has one input for positive probe signals up to 45 V. Its six other inputs take switches or signals up to 5 V.

## Additional Resources

The [RepRap probe page](https://reprap.org/wiki/Z_probe) has more examples of probes and where to mount them.
