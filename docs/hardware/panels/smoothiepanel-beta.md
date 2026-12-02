---
title: "SmoothiePanel beta"
permalink: /smoothiepanel-beta
---

{::nomarkdown}
<span id="smoothiepanel-beta"></span>
{:/nomarkdown}

This is the Beta prototype of [SmoothiePanel](/smoothiepanel), an [Open Source Hardware](http://en.wikipedia.org/wiki/Open-source_hardware) integrated PanelMax. If you have one of the Beta boards, see the [Beta errata](/smoothiepanel-beta-errata).

The idea was to bring a 20x4 Character Display with RGB Backlight, RGB illuminated click-encoder, and illuminated Play and Back buttons down to a single I2C port.

The basic interface panel supports an illuminated pause button, an illuminated back button, an RGB Click Encoder, a Wii Nunchuck, and lots of extra I/O.

The panel was meant to control a [Smoothieboard](/smoothieboards) ([GPL](http://en.wikipedia.org/wiki/Gpl) too) over I2C, though it could easily be connected to any system with available I2C.

The [original plan to use an ARM Cortex-M0 MCU](/smoothiepanelalpha) was put on hold until the open source tool-chain was ready. A new beta version was then prototyped based on I2C port expanders from NXP.

## Preview

The original Beta preview image is missing.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="image"></sl-icon>
  <strong>Image Missing:</strong> The preview image for this board is currently unavailable.
</sl-alert>
{:/nomarkdown}

## Status

The current status of the board at the time was prototyping, on the beta version of the board. It was fully functional and basic code had been merged into the edge branch of Smoothieboard. Going with a system that didn't require its own firmware really sped things along. Smoothiepanel lives! Cable noise later led to a return to a microcontroller in the [Gamma design](/smoothiepanel-gamma).

## Getting one

There were a couple of prototypes of the beta Smoothiepanel still available, and there are a LOT of options in building one. If you would like one of the prototypes, [email me (reprap at logxen dot com)](mailto:reprap@logxen.com) and if there are still any proto PCBs left I will send you a price list back for configuring your kit. Or you can simply make yourself known by [emailing here](mailto:reprap@logxen.com) and you'll be added to the list of interested people. No strings attached, it's just to help us plan.

The original notes offered a few prototypes. For questions about the Beta boards, [email Logxen](mailto:reprap@logxen.com). For displays you can set up on a Smoothieboard, see the [panel guide](/panel).
