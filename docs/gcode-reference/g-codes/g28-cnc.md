---
title: "G28 (CNC mode)"
permalink: /g28-cnc
---

{::nomarkdown}
<span id="-g-code"></span>
{:/nomarkdown}

<!-- learning-diagram:13-g28-cnc-intermediate -->
{::nomarkdown}
<figure id="learning-diagram-13-g28-cnc-intermediate" style="clear: both; max-width: 960px; margin: 2rem auto; scroll-margin-top: 16vh;">
  <a href="https://assets.smoothieware.org/images/learning-diagrams/13-g28-cnc-intermediate.svg">
    <img src="https://assets.smoothieware.org/images/learning-diagrams/13-g28-cnc-intermediate.svg" alt="CNC G28 goes to the recorded origin: An axis value makes an intermediate move before the final machine position." loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; border-radius: 0.1rem;"/>
  </a>
  <figcaption style="margin-top: 0.6rem; font-size: 0.92rem; opacity: 0.82; text-align: center;">CNC G28 goes to the recorded origin <a href="#learning-diagram-13-g28-cnc-intermediate" aria-label="Permanent link to CNC G28 goes to the recorded origin" style="margin-left: 0.35rem; text-decoration: none;">#</a></figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/temporary/cnc-spindle-generic.jpg">
  <img src="https://assets.smoothieware.org/images/temporary/cnc-spindle-generic.jpg" alt="Returning To Origin" style="width: 200px; height: 200px; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

On a CNC mill, {::nomarkdown}<gcode>G28</gcode>{:/nomarkdown} means "go to the recorded origin point in the machine coordinates workspace".

The machine coordinates are the position of the machine relative to the point at which the [endstops](endstops) are hit.

This is by opposition to the workspace coordinates, which are the coordinates you use to position a job you want to do.

The origin point is a recorded position, it is arbitrary and you choose it, but it is generally the point you want the tool to be at when it is not doing anything.

It is not necessarily the `0,0,0` point of the workspace coordinates, but it can be if you want it to.

## Format

The command is used as such:

```
G28
```

Which means: go to the origin position.

Note: This G-code currently only works for the X and Y axes, but ignores the Z axis. This might change in the future, if you are not sure, just try it out manually on your machine.

## Parameters

No parameters.

## Friend Gcodes

The {::nomarkdown}<gcode>G28.1</gcode>{:/nomarkdown} Gcode is used to set the origin position for the machine.

## Configuration

Set up the [endstops](/endstops) before homing. See the [G28 command reference](/g28) to check how the move behaves in your firmware and mode.

## Speeds

The speed at which the movement to the origin point will occur is the "seek" speed, which is the speed of the last {::nomarkdown}<gcode>G0</gcode>{:/nomarkdown} command issued, or if none was ever issued, the value of the {::nomarkdown}<setting v1="default_seek_rate" v2="motion control.default_seek_rate"></setting>{:/nomarkdown} configuration [option](configuring-smoothie).

## Endstop seeking

If you are looking for a way to "home" to the endstops, the same way {::nomarkdown}<gcode>G28</gcode>{:/nomarkdown} does on 3D printers, use the `$H` command to trigger this behavior, and configure it using the [Endstop](endstops) module.

## Further reading

These resources are used as references for Gcode:
* [LinuxCNC Gcode list](http://linuxcnc.org/docs/html/gcode.html)
* [Reprap Gcode list](http://reprap.org/wiki/G-code)
