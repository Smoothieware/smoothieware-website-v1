---
title: "Using FSRs"
permalink: /using-fsrs
---

{::nomarkdown}
<span id="using-fsrs-with-smoothieboard"></span>
{:/nomarkdown}

<!-- learning-diagram:29-fsr-stack -->
{::nomarkdown}
<figure id="learning-diagram-29-fsr-stack" style="clear: both; max-width: 960px; margin: 2rem auto; scroll-margin-top: 16vh;">
  <a href="https://assets.smoothieware.org/images/learning-diagrams/29-fsr-stack.svg">
    <img src="https://assets.smoothieware.org/images/learning-diagrams/29-fsr-stack.svg" alt="An FSR controller turns bed force into a switch input: Smoothieware receives the controller output as a probe signal." loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; border-radius: 0.1rem;"/>
  </a>
  <figcaption style="margin-top: 0.6rem; font-size: 0.92rem; opacity: 0.82; text-align: center;">An FSR controller turns bed force into a switch input <a href="#learning-diagram-29-fsr-stack" aria-label="Permanent link to An FSR controller turns bed force into a switch input" style="margin-left: 0.35rem; text-decoration: none;">#</a></figcaption>
</figure>
{:/nomarkdown}

An FSR (force-sensing resistor) under the bed can tell Smoothie when the nozzle touches the bed.

## Overview

Connect the FSRs to an FSR controller. The controller turns the change in resistance into a switch signal that Smoothie can read on a [Z-probe input](/zprobe#hardware-requirements). Check the controller's supply and output voltage against your [board pinout](/pinout) before connecting it.

## Available FSR Controller Boards

### JohnSL FSR Endstop Board

See the [JohnSL board files and wiring](https://github.com/JohnSL/FSR_Endstop) and [John's write-up](http://trains.socha.com/2014/05/auto-adjust-fsr-end-stop-detector.html). The board can get power from an endstop connector if the supply and pin order match. See the [AndOrNot FSR pad design](http://www.andornot.co.uk/fsr-leveling/) for a delta printer mounting example.

The original suppliers included [AndOrNot](http://www.andornot.co.uk/product/fsr-controller), [TriD Printing](http://www.tridprinting.com/Electronics/#3D-Printer-FSR), and [UltiBots](http://www.ultibots.com/fsr-leveling).

### Toucher - 4-Point FSR Controller

For a square bed on a Cartesian printer, see the four-input [Toucher controller](https://github.com/random-builder/toucher) and [its FSR mounts](https://www.thingiverse.com/thing:2461845).

## Community Discussion and Resources

Search the [Deltabot group](https://groups.google.com/forum/#!searchin/deltabot/fsr) for mounting examples and other controllers, including the Arduino Mini and WingWong's Trinket-based design.

## Configuration

Set up the input as a [Z probe](/zprobe#configuration). These examples use 5 mm/s for probing and start 5 mm above the bed. Set the pin to the one you actually wired and set the speeds and height for your machine. The `^` turns on the pull-up and `!` inverts the input. Check the trigger state before moving the nozzle.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```text
zprobe.enable            true
zprobe.probe_pin         1.28!^
zprobe.slow_feedrate     5
zprobe.fast_feedrate     100
zprobe.return_feedrate   50
zprobe.probe_height      5
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[zprobe]
enable = true
probe_pin = PB10^
slow_feedrate = 5
fast_feedrate = 100
return_feedrate = 50
probe_height = 5
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

For a Cartesian printer, see [three-point leveling](/three-point-strategy-options) or [grid leveling](/rectangular-grid-calibration-options). Pick probe points the nozzle can reach inside the bed. For a delta printer, see [delta calibration](/zprobe#delta-calibration).

## Troubleshooting

### Common Issues

- If the input never changes, check the wiring and measure the controller output while pressing and releasing the bed. Check the configured pin against the connector. If it reads backwards, change the `!`.
- If it triggers on its own, check that the bed doesn't rock and that each sensor takes some load. If your controller lets you set the threshold, try making it take more force to trigger. For electrical noise, route the probe wire away from motor wires and check `debounce_ms` in the [probe options](/zprobe-options).
- If it only works sometimes, check the plugs, mounts and sensing pads. Heat from the bed can change the reading. Test it with the bed at the temperature you actually print at, keeping your hand off hot surfaces.

### Testing Your Setup

With the nozzle clear of the bed, send {::nomarkdown}<mcode>M119</mcode>{:/nomarkdown}. Press the bed and send it again. Look for the **probe** state to go from 0 to 1, then back to 0 when you let go. Do this at each probe point before letting Smoothie lower the nozzle.

## FSRs vs BLTouch

With FSRs, the nozzle touches the bed directly, so the bed needs mounts that pass that force to the sensors. A [BLTouch-style probe](/extensions/bltouch-like-probe) mounts on the print head and touches the bed with its own pin. Set its offset from the nozzle when you configure it.

## Related Documentation

See the [3D printer guide](/3d-printer-guide) for machine setup and [Endstops](/endstops) for the switches used in homing.
