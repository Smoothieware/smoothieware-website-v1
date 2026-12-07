---
title: "Automatic tool changer"
permalink: /atc
---

{::nomarkdown}
<span id="automated-tool-change"></span>
{:/nomarkdown}

{::nomarkdown}
<a href="/images/glove.png">
  <img src="/images/glove.png" alt="Tools" width="300" height="300" style="float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

An automated tool changer is a system allowing a CNC machine to automatically change tools/effectors. It lets your machine put one tool back and pick up another during a job.

This is commonly seen in high-end CNC routers/machining centers where the [spindle](/spindle-module) has the ability to use a set of different "collets", grabbed and released using compressed air.

But more recently we've also seen the Reprap community show different implementations for 3D printers, where different [extruders](/extruder) can be grabbed and released independently.

This page documents how to set up ATC with a Smoothieboard.

## Status

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="rocket-takeoff"></sl-icon>
  This feature is currently in beta/actively being implemented. We need your help with testing and with the actually coding, please don't hesitate if you feel like you can give the project some of your time.
</sl-alert>
{:/nomarkdown}

## Methods

There are two different possible methods to implement ATC, depending on which part of the CAM toolchain actually implements the tool change. The tool change commands can come from the CAM program that writes the G-code, or from the controller that runs it.

- ATC in the post-processor: The post-processor adds to the program at the right moments the right G-codes to do the tool change.

- ATC in the controller: Smoothieboard receives commands like T1, T2 etc, and converts those into the right G-codes to do the tool change.

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Status:</strong> Right now, we are concentrating on implementing ATC with a post-processor for Fusion360. This is because it's faster/easier to figure things out that way. However, once that method is mature it'll be trivial to do the implementation within Smoothie (which was mostly done already in the "recursive" branch on github).
</sl-alert>
{:/nomarkdown}

### Smoothie ATC Method

*To be implemented*

### Fusion360 Post-Processor Method

This method requires you use a custom post-processor for Fusion360.

Whenever a tool change has to occur, the post-processor inserts the right sequence of commands into the G-code file to release the previous tool and grab the new one.

**Steps to set up:**

1. First get the Post-Processor at [Smoothie-Fusion360-PostProcessor](https://github.com/arthurwolf/Smoothie-Fusion360-PostProcessor)

2. In the "Post-Process" window in Fusion360, specify you want to use this post-processor instead of the default Smoothie one.

3. In the post-processor options, configure your tool rack's position and design.

4. Generate the G-code and check it before you run the tool change.

## DC motor carousels

If your tool changer uses a carousel with a DC motor and an encoder, like many large ATC tool changers do, you can use Smoothie's [motor branch](https://github.com/Smoothieware/Smoothieware/tree/feature/motor) to control it. This just requires using the separate `feature/motor` firmware branch.

## Physical setup example

*To be added*

## Example Gcode sequences

### Example tool grab

```gcode
; Grabbing tool 1 in preparation for section 0
M1001
M1007
G53 G0 Z200 F500
G53 G0 X96 F2000
G53 G0 Y968 F1500
G53 G0 Z115 F500
M1003
M1006
G4 S5.
G53 G0 Z91 F500
M1004
M1005
G4 S5.
M1008
M1002
G53 G0 Y938 F1500
G53 G0 Z200 F500
; Tool 1 was grabbed
```

### Example tool release

```gcode
; Releasing tool 1 after it was used in section 3
M1001
M1007
G53 G0 Z200 F500
G53 G0 X96 F2000
G53 G0 Y938 F1500
G53 G0 Z92 F500
G53 G0 Y968 F1500
M1003
M1006
G4 S5.
; Start tool up procedure
G91 G2 Z0.5 J0.025 G90
G91 G2 Z0.5 J0.075 G90
G91 G2 Z0.5 J0.125 G90
G91 G2 Z0.5 J0.175 G90
G91 G2 Z0.5 J0.225 G90
G91 G2 Z0.5 J0.275 G90
G91 G2 Z0.5 J0.325 G90
G91 G2 Z0.5 J0.375 G90
G91 G2 Z0.5 J0.425 G90
G91 G2 Z0.5 J0.475 G90
G91 G2 Z0.5 J0.525 G90
G91 G2 Z0.5 J0.575 G90
G91 G2 Z0.5 J0.625 G90
G91 G2 Z0.5 J0.675 G90
G91 G2 Z0.5 J0.725 G90
G91 G2 Z0.5 J0.775 G90
G91 G2 Z0.5 J0.825 G90
G91 G2 Z0.5 J0.875 G90
G91 G2 Z0.5 J0.925 G90
G91 G2 Z0.5 J0.975 G90
G53 G0 Z200 F500
; Stop tool up procedure
M1004
M1005
G4 S5.
M1008
M1002
; Tool 1 was released
```
