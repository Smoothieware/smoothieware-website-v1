{::nomarkdown}
<span id="z-probe-guide"></span>
{:/nomarkdown}

<!-- learning-diagram:27-zprobe-guide-offset -->
{::nomarkdown}
<figure id="learning-diagram-27-zprobe-guide-offset" style="clear: both; max-width: 960px; margin: 2rem auto; scroll-margin-top: 16vh;">
  <a href="https://assets.smoothieware.org/images/learning-diagrams/27-zprobe-guide-offset.svg">
    <img src="https://assets.smoothieware.org/images/learning-diagrams/27-zprobe-guide-offset.svg" alt="The probe and nozzle touch different points: The configured offset tells Smoothie where the nozzle is when the probe triggers." loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; border-radius: 0.1rem;"/>
  </a>
  <figcaption style="margin-top: 0.6rem; font-size: 0.92rem; opacity: 0.82; text-align: center;">The probe and nozzle touch different points <a href="#learning-diagram-27-zprobe-guide-offset" aria-label="Permanent link to The probe and nozzle touch different points" style="margin-left: 0.35rem; text-decoration: none;">#</a></figcaption>
</figure>
{:/nomarkdown}

Smoothie allows you to use a probe to do a variety of tasks that improve precision and automation in your CNC operations.

## What the probe does {#what-is-a-z-probe}

A Z-probe is a sensor that detects when the tool (or nozzle) makes contact with a surface. This allows the machine to automatically determine positions and heights without manual measurement. A probe is a switch, much like an endstop. Smoothie moves until the probe triggers and uses that position to find where a surface is. Some probes trigger just before they touch.

## Common uses

### Machine calibration

If you have a [delta printer](/delta), you can measure the bed at several points and use the readings to calibrate the machine geometry. This is particularly important for delta machines, where precise geometry is critical for accurate printing.

### Bed leveling

On a Cartesian printer, use [three points](/three-point-strategy-options) to measure the tilt of the bed, or use a [grid](/rectangular-grid-calibration-options) to probe multiple points across the surface and create a height map. Either way, the machine can level uneven or non-level surfaces automatically.

### Tool height detection

On a mill, you can find where the tool meets the workpiece. On a printer, use the probe to find the bed and check [the nozzle height](/gamma-max) for the first layer. This is essential for setting Z-zero accurately, compensating for different tool lengths, and ensuring a proper first layer height in 3D printing.

### Tool length detection

If you change cutters, probe a fixed reference to find the new tool's length before you run the next cut. The same applies when you use multiple tools: Smoothie can detect each tool's length when the tools are changed.

## Types of probes

Common probe types:

- Touch probes: physical contact sensors, triggering on contact.
- Inductive probes: detect metal surfaces without contact.
- Capacitive probes: can detect various materials.
- BLTouch/servo probes: deployable mechanical probes, which also need a control signal to extend and retract the pin.

## Getting started

Start with the [Z-probe configuration and wiring](/zprobe#configuration). Test the input with the tool clear of the bed before you run the first probing move. The ZProbe documentation covers the hardware connection and wiring, configuration options, calibration procedures, the G-code commands for probing, and troubleshooting tips.

If you have a V2 Prime and a probe that drives a positive signal between 3 and 45 V, the [advanced endstop and probe board](/extensions/endstop-and-probe-inputs-advanced#options) has a dedicated input for that signal. Check the probe's output and the board's pull-up link before you connect it.

## Related documentation

- [Z-probe commands and leveling strategies](/zprobe), the complete probe configuration guide
- [Endstops and homing](/endstops), related to homing operations
- [Delta](/delta), delta printer calibration using probes
- [Gamma Max](/gamma-max), setting Z-height with and without probes
