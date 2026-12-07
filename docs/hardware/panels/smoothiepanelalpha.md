---
title: "SmoothiePanel alpha"
permalink: /smoothiepanelalpha
---

{::nomarkdown}
<span id="smoothiepanel-alpha-legacy-documentation"></span>
{:/nomarkdown}

Alpha was the first [SmoothiePanel](/smoothiepanel) prototype, from 2013. This project was never released to the public and remains an abandoned prototype. If you're setting up a display for a machine, start with the [panel guide](/panel).

## Overview

SmoothiePanel was an [Open Source Hardware](http://en.wikipedia.org/wiki/Open-source_hardware) integrated panel design using the [LPC 1114](http://www.nxp.com/products/microcontrollers/cortex_m0/lpc1100_x_l/LPC1114FBD48.html) ARM Cortex-M0 chip. The idea was to connect a 20×4 character display with RGB backlight, UART, SPI, ADC and GPIO to a [Smoothieboard](/smoothieboards) over a single I2C port (20x4 RGB character display, UART, SPI, 4-bit ADC and 16-bit GPIO). It was intended to control a Smoothieboard, though it could easily be connected to any system with available I2C.

### Planned Features

The basic interface panel was to support:

- Illuminated pause button: visual indicator for pause state
- Illuminated back button: navigation control with LED
- RGB click encoder: rotary encoder with push button and RGB LED
- Lots of extra I/O: additional GPIO for expansion

## Preview

The original prototype images are no longer available.

## Status (Historical)

The status of this board as of 2013 was prototyping: design was done, and the first prototypes had arrived and were being assembled by hand. The Alpha firmware wasn't finished, and work moved on to the [Beta prototype](/smoothiepanel-beta), which used I2C port expanders.

## What Was It Intended For?

The Smoothiepanel firmware was designed for maximum usefulness in mind, allowing replaceable and extendable user interface panels. Since it was all [Open Source Hardware](http://en.wikipedia.org/wiki/Open-source_hardware), the design could have been reworked to support communication styles other than I2C, or custom firmware could have been written to use a Smoothiepanel LCD Backpack as the core of other projects.

## Current Panel Options

Since the SmoothiePanel project was never completed, consider these alternatives. See the [Panel documentation](/panel) for complete information on supported panels, wiring, and configuration.

### RepRapDiscount Smart Controller

The most popular panel option for Smoothieboard. It has a graphical LCD with SD card slot and rotary encoder. See the [RepRapDiscount display options](/panel-guide) for the character and graphic models and how to connect them.

### Viki2

An advanced panel with a larger screen and more features. See the [Viki2 wiring notes](/panel#viki2-from-panucattcom) if you have this panel.

### Universal Panel Adapter

The Universal Panel Adapter allows connection of various standard RepRap panels to Smoothieboard. If you're wiring a supported RepRap display to a V1 Smoothieboard, see the [Universal Panel Adapter wiring and configuration](/extensions/universal-panel-adapter#config-v1). Check the board and display connector before plugging it in.

## Related Documentation

- [Panel setup](/panel)
- [SmoothiePanel prototypes](/smoothiepanel)
- [Smoothieboard](/smoothieboards): main board documentation
- [Smoopi touchscreen host](/smoopi): modern touchscreen control option using a Raspberry Pi
