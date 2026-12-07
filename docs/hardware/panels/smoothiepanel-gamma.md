---
permalink: /smoothiepanel-gamma
layout: default
title: SmoothiePanel Gamma
---

{::nomarkdown}
<span id="smoothiepanel-gamma"></span>
{:/nomarkdown}

SmoothiePanel is an [Open Source Hardware](http://en.wikipedia.org/wiki/Open-source_hardware) control interface for industrial robotic machinery. It adds a screen and user interface to allow easy control of a Smoothieboard.

Gamma was the third [SmoothiePanel](/smoothiepanel) prototype. The current design brings a graphic LCD with RGB backlight and a changeable interface panel down to a port, optionally SPI, UART, or USB.

## About SmoothiePanel

It is intended to control a [Smoothieboard](/smoothieboards) ([GPL](http://en.wikipedia.org/wiki/Gpl) licensed), though it could easily be connected to almost any logic control system.

The [original plan to use an ARM Cortex-M0 MCU](/smoothiepanelalpha) has been brought back out and dusted off because the open source tool-chain is ready. Also, there were some periodic issues with the [Beta design](/smoothiepanel-beta) that used I2C port expanders: in the end it came down to line noise from using I2C over cables in a noisy environment.

The [Beta design](/smoothiepanel-beta) used I2C port expanders, and noise on the cable could make the controller pause. For Gamma we went back to the [Alpha idea](/smoothiepanelalpha) of putting a microcontroller on the panel, this time with a USB capable chip.

It still had the Nunchuck port, and we brought back the original idea of a customizable, replaceable interface panel.

## Preview

The preview image for the prototype assembly is currently unavailable.

## Current Status

The status of this board was prototyping: we were on the 3rd prototype of the board. Having completed the software side of the Beta board made it much easier to do both sides (coding both the master and slave sides).

### Development Progress

When these notes were written:

- Hardware: the Prototype 3 PCB was complete and tested
- Software: both master and slave side code were in development
- LCD screens: custom graphic LCD screens were on order
- Interface panel: the customizable/replaceable design was confirmed working

## Getting One

{::nomarkdown}
<span id="gamma-version-current"></span>
<span id="beta-version-previous"></span>
<span id="interest-list"></span>
{:/nomarkdown}

This is prototype hardware: expect potential issues and changes.

The original notes offered spare Gamma and Beta prototype PCBs. There were several PCBs of the newest SmoothiePanel Gamma available, but the custom graphic LCD screens were not available yet. A couple of Beta PCBs were also still available. They work, but the Smoothieboard firmware uses a blocking I2C library that can sometimes lock up for a moment with a bit of noise. At the time, anyone interested could email reprap@logxen.com about a kit or PCB, or to be added to the list of interested people (no strings attached, just to help plan). If you have a Beta board, read the [Beta errata](/smoothiepanel-beta-errata) before wiring it. For displays you can set up on a Smoothieboard, see the [panel guide](/panel).

## Technical Features

### Gamma Version Features

- Microcontroller: ARM Cortex-M0 with USB support
- Display: graphic LCD with RGB backlight
- Interface: customizable/replaceable interface panel
- Connectivity: SPI, UART, or USB options
- Controller port: Wii Nunchuck compatible
- License: Open Source Hardware

### Improvements Over Beta

Gamma moved the interface off the Beta's I2C port expanders. This let the panel handle the interface itself and gave us the option of using USB.

1. No more I2C issues: no more noise-related lockups
2. USB capability: direct USB connection option
3. More reliable: MCU-based design instead of port expanders
4. Flexible connectivity: multiple connection options

## Related Documentation

- [SmoothiePanel Alpha](/smoothiepanelalpha): original design concept
- [SmoothiePanel Beta](/smoothiepanel-beta): previous I2C-based version
- [Smoothieboard](/smoothieboards): the main controller board
- [Panel Module](/panel): firmware support for panels
- [SmoothiePanel overview and later prototypes](/smoothiepanel)

## Contact

For questions, interest in purchasing, or to discuss the project: [reprap@logxen.com](mailto:reprap@logxen.com).

## Contributing

This is an open source hardware project: contributions, feedback, and testing are welcome. If you've built or modified one, please share your experience with the community; the project can use the details of what you did and what worked.
