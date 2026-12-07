---
title: "SmoothiePanel alpha"
permalink: /smoothiepanelalpha
---

{::nomarkdown}
<span id="smoothiepanel-alpha-legacy-documentation"></span>
{:/nomarkdown}

Alpha was the first [SmoothiePanel](/smoothiepanel) prototype, from 2013. If you're setting up a display for a machine, start with the [panel guide](/panel).

## Overview

Alpha used an LPC1114 Cortex-M0. The idea was to connect a 20×4 character display with RGB backlight, UART, SPI, ADC and GPIO to a [Smoothieboard](/smoothieboards) over a single I2C port.

### Planned Features

The interface panel was meant to have lit pause and back buttons, a click encoder with an RGB light, and extra I/O for adding controls.

## Preview

The original Alpha preview images are missing.

## Status (Historical)

The first prototypes were assembled by hand. The Alpha firmware wasn't finished, and work moved on to the [Beta prototype](/smoothiepanel-beta), which used I2C port expanders.

## What Was It Intended For?

The interface panel was supposed to be replaceable. The LCD backpack could also have been reused in other projects with different firmware or a different way of talking to the controller.

## Current Panel Options

### RepRapDiscount Smart Controller

See the [RepRapDiscount display options](/panel-guide) for the character and graphic models and how to connect them.

### Viki2

See the [Viki2 wiring notes](/panel#viki2-from-panucattcom) if you have this panel.

### Universal Panel Adapter

If you're wiring a supported RepRap display to a V1 Smoothieboard, see the [Universal Panel Adapter wiring and configuration](/extensions/universal-panel-adapter#config-v1). Check the board and display connector before plugging it in.

## Related Documentation

- [Panel setup](/panel)
- [SmoothiePanel prototypes](/smoothiepanel)
- [Smoopi touchscreen host](/smoopi)
