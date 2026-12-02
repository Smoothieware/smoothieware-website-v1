---
title: "SmoothiePanel beta"
permalink: /smoothiepanel-beta
---

{::nomarkdown}
<span id="smoothiepanel-beta"></span>
{:/nomarkdown}

This is the Beta prototype of [SmoothiePanel](/smoothiepanel), an open hardware control panel based on PanelMax. If you have one of the Beta boards, see the [Beta errata](/smoothiepanel-beta-errata).

The idea was to bring a 20x4 Character Display with RGB Backlight, RGB illuminated click-encoder, and illuminated Play and Back buttons down to a single I2C port.

The basic interface panel supports an illuminated pause button, an illuminated back button, an RGB Click Encoder, a Wii Nunchuck, and lots of extra I/O.

The panel was meant to control a [Smoothieboard](/smoothieboards) over I2C.

The Beta boards used NXP I2C port expanders while work on the [original Cortex-M0 design](/smoothiepanelalpha) was on hold.

## Preview

The original Beta preview image is missing.

## Status

The prototype worked, and basic support was merged into the edge branch at the time. The port expanders let us bring the panel up without writing separate firmware. Cable noise later led to a return to a microcontroller in the [Gamma design](/smoothiepanel-gamma).

## Getting one

The original notes offered a few prototypes. For questions about the Beta boards, [email Logxen](mailto:reprap@logxen.com). For displays you can set up on a Smoothieboard, see the [panel guide](/panel).
