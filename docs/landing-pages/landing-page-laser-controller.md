---
permalink: /landing-page-laser-controller
title: "Choosing a laser cutter controller"
---

<span id="professional-laser-control-with-full-lightburn-support"></span>
<span id="is-your-laser-controller-holding-you-back"></span>
<span id="common-frustrations-with-stock-controllers"></span>
<span id="professional-grade-laser-control"></span>
<span id="what-changes-with-smoothieboard"></span>
<span id="works-perfectly-with-lightburn"></span>
<span id="universal-laser-compatibility"></span>
<span id="supported-laser-types"></span>
<span id="rotary-axis-support"></span>
<span id="production-ready-features"></span>
<span id="for-small-businesses--etsy-sellers"></span>
<span id="before--after-engraving-quality"></span>
<span id="stock-controller-raster-engraving"></span>
<span id="smoothieboard-raster-engraving"></span>
<span id="laser-resources--guides"></span>
<span id="frequently-asked-questions"></span>
<span id="ready-to-upgrade-your-laser"></span>
<span id="smoothieboard-v2-prime---200"></span>

Before you change the controller, identify the motors, endstops, power supply, and laser driver in the machine. The [laser cutter guide](/laser-cutter-guide) explains how to wire and configure Smoothie once you know what you have. If you have a K40, start with the [K40 retrofit checklist](/landing-page-k40-laser-upgrade).

Smoothieboard V2 gives a laser cutter professional-grade control. It works with LightBurn, LaserGRBL and all major laser software. It gives smooth raster engraving, accurate power control and reliable operation, for CO2, diode and fiber lasers, and is used by laser cutting professionals. It costs $200 (as of 2025), see [where to buy](#smoothieboard-v2-prime). In short: full LightBurn support, smooth raster engraving, rotary ready.

## Check how the laser takes commands

Check the power supply or driver's manual for the enable signal, power command and voltage levels. See the [Laser module](/laser) for how Smoothie sends those commands. Keep the door, cooling and emergency-stop circuits working even when the controller has no power. Read the [laser warnings](/laser-warning) before you start.

## Check the sender

Use a sender and post-processor that support your firmware and connection. See [connecting to Smoothie](/connecting-smoothie) for the transports. If you are adding a rotary attachment, check what the sender expects and confirm how the motor and drive are configured before you copy a job.

## Problems with stock controllers

- K40 M2 Nano reliability: failures are documented after 3 to 6 months of use, and LightBurn lists it as "no support".
- Many stock controllers only work with proprietary software, and stock K40 controllers do not work with LightBurn.
- Raster engraving with a stock controller can be significantly slower than with an optimized one.
- Many controllers lack rotary axis support, network control and other advanced features.
- Long jobs over USB can fail because of disconnections or PC power management.

For professional work you need better control.

## What changes with Smoothieboard

**Software:**
- Full LightBurn support, all features and workflows.
- LaserGRBL, a free G-code sender, works.
- Any laser software works, you are not locked into vendor software.
- Network control: run jobs over Ethernet, with no USB cable issues.

**Quality:**
- Smooth raster engraving: 32-bit precision, no stepping or banding.
- LightBurn cluster mode is supported. It was tested at 3 times faster raster engraving (250 mm/s at 254 DPI).
- Grayscale through proper PWM power control, for photographic quality.
- Accurate curves, through arc interpolation, with smooth circles.
- Consistent laser tube power.

**Reliability:**
- Open hardware: it can be repaired, and replacement parts are available.
- Active forums and extensive documentation.
- Used in laser cutting applications for 15 years.

**Expandability:**
- Native 4th axis for rotary engraving (tumblers, bottles, pens).
- Camera alignment and positioning with the LightBurn camera.
- Web interface: an HTTP server for browser-based file upload and job monitoring.
- Firmware updates by copying firmware.bin to the SD card, it flashes automatically.
- Multiple laser heads at the same time.
- Air assist control, automated according to the job, through the [Switch module](/switch).
- 63 GPIO for any sensor or addition you need.

## LightBurn

LightBurn is the most widely used software for laser cutting and engraving, and the standard if you are serious about laser work. Smoothie with LightBurn is a proven combination. With Smoothie these features are supported:

- Camera alignment and positioning.
- Rotary mode for cylindrical objects.
- Grayscale and dithering modes.
- Job preview with time estimates.
- Material library (settings saved per material).
- Advanced toolpathing and optimization.
- Network or USB connection.

What users said (as quoted on the older page, unattributed beyond the description given):

> "LightBurn + Smoothieboard is THE combo for professional laser work. Stock controller never worked right with LightBurn, but Smoothie is flawless."
>
> Laser cutting professional, Etsy shop owner

> "The quality difference is night and day. My Etsy customers immediately noticed the improvement in engraving detail. Smoothie upgrade paid for itself in 2 weeks."
>
> Laser engraving business owner

Also works with:
- LaserGRBL (free, open-source).
- [LaserWeb](/laserweb) (web-based control).
- Visicut.
- Any G-code sender.

## Compatible lasers

**CO2 lasers:**
- K40 lasers, see the [K40 upgrade page](/landing-page-k40-laser-upgrade).
- Blue box and red box Chinese lasers.
- Full Spectrum lasers.
- Epilog and Trotec (aftermarket upgrade).
- Custom CO2 builds, any wattage from 40W to 150W and more.

**Diode lasers:**
- Desktop engravers (Ortur, Atomstack, xTool, etc.).
- High-power blue lasers.
- Multi-diode arrays.
- Custom diode builds.

**Fiber lasers:**
- Marking machines.
- Metal engraving systems.
- Custom fiber setups.

**Power levels:**
- 5W to 150W and more laser tubes.
- PWM or analog power control.
- Configurable power ranges.

## Rotary axis

A rotary lets you engrave cylindrical objects:
- Tumblers, cups, mugs.
- Wine and beer bottles.
- Pens, flashlights, vape pens.
- Baseball bats, rolling pins and other cylindrical parts.

Rotary engraving lets you expand your product offerings. Smoothie has a native 4th axis and works with LightBurn's rotary mode. The configuration is a few lines in config.txt, with no hardware hacks. Chuck, roller and indexing rotaries are all supported.

Popular setups: OMTech rotary attachments, LightBurn-compatible rotaries, DIY custom rotaries, and multi-roller systems for large diameters.

## Production use

For small businesses and Etsy sellers:

**Reliability:**
- 8 to 10 hour production jobs run without failures.
- Network control prevents USB disconnections.
- It has been used in production environments for years.
- Open hardware means you can repair it yourself.

**Workflow:**
- LightBurn integration.
- Material library for consistent results across batches.
- Job queuing and management.
- Repeat orders: save and reload jobs.

**Quality control:**
- Consistent power delivery from job to job.
- Repeatable results for production runs, with no variation from batch to batch.
- Professional quality for client work.

## Engraving quality

Stock controller, raster: visible banding and pixelation, poor grayscale, inconsistent power, stepped gradients.

Smoothieboard, raster: smooth gradients with no banding, photographic-quality grayscale reproduction, precise power control, professional results suitable for client work.

## Resources

**Installation guides:**
- [K40 laser upgrade guide](/landing-page-k40-laser-upgrade), for K40 owners.
- [General laser guides](/laser-guides): blue box, red box and custom lasers.
- Wiring diagrams for various laser types.
- Power control configuration examples.

**Software setup:**
- LightBurn configuration guide.
- LaserGRBL setup instructions.
- Camera alignment tutorials.
- Rotary axis configuration.

## Questions

**Will this work with my laser?**
If it is a CO2, diode or fiber laser controlled through G-code and PWM, yes. This includes K40, blue box, Full Spectrum, Epilog (aftermarket) and custom builds.

**How hard is the installation?**
It is like any controller replacement: wire the stepper motors, limit switches and laser PWM control. Most laser owners report 2 to 4 hours using the guides.

**Will LightBurn work?**
Yes, with full feature support including rotary, camera, grayscale and network control. This is the upgrade LightBurn users recommend.

**Can I add a rotary axis later?**
Yes, the 4th axis is built in, configure it when you are ready.

**What about air assist, water cooling and exhaust fan control?**
Smoothieboard can control all of these through the [Switch module](/switch), included in the firmware at no extra cost.

**Is $200 worth it for professional work?**
Consider what a failed client job caused by controller problems costs you, and what using LightBurn properly is worth. Most professional laser users say this upgrade pays for itself quickly (an unmeasured claim from the older page).

## Smoothieboard V2 Prime

Smoothieboard V2 Prime costs $200 (as of 2025). It comes with:
- The Smoothieboard V2 Prime board.
- Your choice of TMC2660 or TMC2590 stepper drivers.
- The latest firmware, already flashed.
- A quick start guide.

Free laser resources: laser wiring diagrams, LightBurn setup guide, power control configuration examples, rotary axis setup guide, community forum support.

Where to buy: [Robosprout (USA)](https://www.robosprout.com/product-category/smoothieboards), in stock (as of 2025), ships internationally.

Features: full LightBurn support, smooth raster engraving, any laser (CO2, diode, fiber), rotary axis, reliable for production.

Related pages:
- [K40 laser upgrade guide](/landing-page-k40-laser-upgrade)
- [Laser cutting guides](/laser-guides)
- [Laser module](/laser)
