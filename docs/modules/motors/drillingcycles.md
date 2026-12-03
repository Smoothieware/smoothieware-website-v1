---
permalink: /drillingcycles
layout: default
title: Drilling Cycles Module
---

{::nomarkdown}
<span id="drilling-cycles-module"></span>
{:/nomarkdown}

{::nomarkdown}
<a href="/images/glove.png">
  <img src="/images/glove.png" alt="Drilling Cycles" style="width: 150px; height: 150px; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

The canned drilling cycles module is a short G-Code produced by some serious CAM software to make holes. In addition to adding some features, this significantly reduces the number of instructions sent through the serial port.

A canned drilling cycle lets your CAM program describe a hole in a line of G-code. Smoothie expands that line into the moves for the cycle. This module handles G81, G82 and G83 in absolute mode ({::nomarkdown}<gcode>G90</gcode>{:/nomarkdown}). See the [CNC mill guide](/cnc-mill-guide#drilling-canned-cycles) if you need to expand the cycles in your CAM output instead.

For a complete list/description of G-Code, see [Tormach's G81-G89 Background](http://www.tormach.com/g81_g89_background).

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Incremental mode not implemented (L).
</sl-alert>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  In relative mode <gcode>G91</gcode>, drilling holes operations are ignored.
</sl-alert>
{:/nomarkdown}

## Configuration

| Option | Default Value | Description |
|--------|---------------|-------------|
| <setting v1="drillingcycles.enable"></setting> | {::nomarkdown}<raw>false</raw>{:/nomarkdown} | Enable drillingcycles module. |
| <setting v1="drillingcycles.dwell_units"></setting> | {::nomarkdown}<raw>`S`</raw>{:/nomarkdown} | Dwell units `S` = seconds, `P` = millis. |

## G-Code

### Retract Modes

- `G98` - Retract to initial Z
- `G99` - Retract to R plane

### Drilling Cycles

- `G81` - Simple drilling cycle.
- `G82` - Drilling cycle with a pause at final depth (Dwell).
- `G83` - Peck drilling cycle; incremental drilling with a retract, can be combined with dwell.

### End Cycle

- `G80` - Mark the end of cycle.
