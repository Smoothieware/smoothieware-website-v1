---
permalink: /smoothiepanel-gamma
layout: default
title: SmoothiePanel Gamma
---

{::nomarkdown}
<span id="smoothiepanel-gamma"></span>
{:/nomarkdown}

Gamma was the third [SmoothiePanel](/smoothiepanel) prototype. It added a graphic LCD and a replaceable interface panel to a [Smoothieboard](/smoothieboards).

## About SmoothiePanel

The [Beta design](/smoothiepanel-beta) used I2C port expanders, and noise on the cable could make the controller pause. For Gamma we went back to the [Alpha idea](/smoothiepanelalpha) of putting a microcontroller on the panel, this time with USB.

It still had the Nunchuck port, and we brought back the replaceable interface panel from the earlier design.

## Preview

The original Gamma assembly preview is missing.

## Current Status

### Development Progress

When these notes were written, the third prototype PCB had been tested and its interface panel was working. The custom graphic LCDs were on order. Work on the controller and panel firmware was still in progress.

## Getting One

{::nomarkdown}
<span id="gamma-version-current"></span>
<span id="beta-version-previous"></span>
<span id="interest-list"></span>
{:/nomarkdown}

The original notes offered spare Gamma and Beta prototype PCBs. If you have a Beta board, read the [Beta errata](/smoothiepanel-beta-errata) before wiring it. For displays you can set up on a Smoothieboard, see the [panel guide](/panel).

## Technical Features

### Gamma Version Features

- Cortex-M0 microcontroller with USB support
- Graphic LCD with RGB backlight
- Replaceable interface panel
- SPI, UART or USB options
- Wii Nunchuck port

### Improvements Over Beta

Gamma moved the interface off the Beta's I2C port expanders. This let the panel handle the interface itself and gave us the option of using USB.

## Related Documentation

- [SmoothiePanel Alpha](/smoothiepanelalpha)
- [SmoothiePanel Beta](/smoothiepanel-beta)
- [SmoothiePanel overview and later prototypes](/smoothiepanel)

## Contact

For questions about a prototype, [email Logxen](mailto:reprap@logxen.com).

## Contributing

If you've built or modified one, the project can still use the details of what you did and what worked.
