---
permalink: /landing-page-laser-cutting
title: "Laser cutting with Smoothie"
---

<span id="professional-laser-control-with-full-lightburn-support"></span>
<span id="is-your-laser-controller-holding-you-back"></span>
<span id="common-frustrations"></span>
<span id="for-professional-work-you-need-better"></span>
<span id="professional-grade-laser-control"></span>
<span id="what-changes-with-smoothieboard"></span>
<span id="works-perfectly-with-lightburn"></span>
<span id="why-lightburn-matters"></span>
<span id="smoothie--lightburn-features"></span>
<span id="also-works-with"></span>
<span id="universal-laser-compatibility"></span>
<span id="co2-lasers"></span>
<span id="diode-lasers"></span>
<span id="fiber-lasers"></span>
<span id="power-levels"></span>
<span id="bed-sizes"></span>
<span id="see-the-difference-in-engraving-quality"></span>
<span id="stock-controller-raster"></span>
<span id="smoothieboard-raster"></span>
<span id="stock-controller-vector"></span>
<span id="smoothieboard-vector"></span>
<span id="add-rotary-engraving-to-your-laser"></span>
<span id="why-rotary-matters"></span>
<span id="smoothie-makes-rotary-easy"></span>
<span id="popular-rotary-setups"></span>
<span id="reliable-enough-for-production-work"></span>
<span id="for-small-businesses--etsy-sellers"></span>
<span id="proven-in-real-laser-cutting-machines"></span>
<span id="gallery-of-laser-upgrades"></span>
<span id="real-community-feedback"></span>
<span id="laser-controller-questions-answered"></span>
<span id="upgrade-your-laser-cutter-today"></span>
<span id="smoothieboard-v2-prime---200"></span>
<span id="choose-your-version"></span>
<span id="laser-specific-resources-free"></span>
<span id="where-to-buy"></span>
<span id="upgrade-your-laser-cutter-to-professional-control"></span>

If you are wiring a laser for the first time, start with the [laser cutter guide](/laser-cutter-guide). If you are replacing the controller in an existing machine, use the [controller checklist](/landing-page-laser-controller) to identify its connections before you disconnect anything.

Smoothieboard V2 works with LightBurn, LaserGRBL and other common laser software. It gives smooth raster engraving, accurate power control and reliable operation, on CO2, diode and fiber lasers. In short: full LightBurn support, smooth raster engraving with grayscale control, any laser type, and a controller design that has been used on lasers for about 15 years. The price is $200 (as of 2025) from [Robosprout](https://www.robosprout.com).

The older version of this page said it is used by laser cutting professionals worldwide, and by thousands of them (not checked), and described the board as rock-solid for professional work.

## Check the first job

Keep laser power disabled while you check axis direction, homing and the job's coordinates. Verify the enclosure and hardware interlocks before enabling the laser. See the [laser warnings](/laser-warning) and the [Laser module](/laser) for setup.

## Send the job

Set the job's speed and power in your CAM software and check that its output matches your firmware. The [LaserWeb notes](/laserweb) cover one way to send jobs. If you are changing units or moving a job from a different controller, check those settings before you run it.

## Why replace the controller

Common problems with stock laser controllers:

- They do not work with LightBurn, so you are stuck with the vendor's software.
- Raster engraving looks pixelated and grayscale is poor.
- The controller fails during long jobs.
- You cannot add a rotary axis, a camera or other extras.
- Only the vendor's software works, there are no alternatives.
- The laser pauses or stutters on curves.

Smoothie is an open hardware controller, so it can be repaired, and replacement parts are available.

### Software

- Full LightBurn support, with all its features.
- LaserGRBL, a free G-code sender, works.
- Any software that outputs standard G-code works, you are not locked into vendor software.
- Jobs can be sent over Ethernet, so there are no USB cable issues.

### Reliability

- Smoothie has been used in laser cutting for about 15 years (battle-tested in laser cutting applications).
- It is open hardware, so it can be repaired and replacement parts are available.
- There is an active community forum and extensive documentation.

### Quality

- Smooth raster engraving: the 32-bit controller gives fine steps without banding.
- Grayscale through proper PWM power control.
- Accurate curves, through arc interpolation.
- Consistent laser power.

### Expandability

- Rotary axis (4th axis) for cylindrical engraving.
- Camera alignment and positioning.
- Multiple laser heads.
- Automated air assist based on the job, water cooling and exhaust fan control, through the [Switch module](/switch) (included in the firmware).
- Camera integration for alignment and positioning.
- Multi-head systems: control more than one laser head.
- 63 GPIO for custom sensors and additions.

## LightBurn

LightBurn is the most widely used software for laser cutting and engraving, and the standard if you do serious laser work. With Smoothie these LightBurn features work: camera, rotary, grayscale, job preview with time estimates, the material library (settings saved per material) and advanced toolpathing. Jobs can be sent over the network (wirelessly, through Ethernet). Smoothie handles complex toolpaths.

### Also works with

- Visicut, a full laser control application with a direct Smoothieware interface.
- LaserGRBL (free, open-source).
- LaserWeb.
- Inkscape with a G-code plugin.
- Smoopi, a Raspberry Pi based touch interface created specifically for Smoothieboard ([GitHub](https://github.com/wolfmanjm/kivy-smoothie-host)).
- Any G-code sender that outputs standard G-code.

## Laser compatibility

### CO2 lasers

- K40 (40W Chinese laser), see the [K40 upgrade guide](/landing-page-k40-laser-upgrade).
- Blue box and red box Chinese lasers.
- Full Spectrum.
- Epilog and Trotec (aftermarket upgrade).
- Custom builds, any wattage.

### Diode lasers

- Desktop engravers (Ortur, Atomstack, etc.).
- High-power blue lasers.
- Multi-diode arrays.
- Custom diode builds.

### Fiber lasers

- Marking machines.
- Metal engraving.
- Custom fiber setups.

### Power levels

- 5W to 150W and more.
- PWM or analog control.
- Configurable power ranges.

### Bed sizes

- Small (K40, 12" x 8").
- Medium (24" x 16").
- Large (48" x 36" and more).
- There is no size limit in the controller, the limits are in the machine.

Smoothieboard has been used to refurbish many laser cutters (the older page said thousands, which we have not counted), from small desktop K40s to large industrial Chinese CO2 lasers. If your laser cutter needs a controller upgrade, Smoothieboard is meant for that.

## Engraving quality

Compared with a typical stock controller:

- Raster: stock controllers show pixelation, visible banding and poor grayscale. Smoothieboard gives smooth gradients and keeps fine detail.
- Vector: stock controllers show stepped circles, faceted curves and inconsistent power. Smoothieboard gives round circles, smooth curves and consistent power.

## Rotary engraving

A rotary lets you engrave on:

- Tumblers, cups, mugs.
- Bottles (wine, beer).
- Pens, flashlights.
- Other cylindrical parts. Rotary engraving lets you expand your product offerings.

Smoothie has a native A axis (4th axis) and works with LightBurn's rotary mode. The configuration is simple and needs no hardware hacks. Chuck, roller and indexing rotaries all work, as do custom builds.

## Production use

For small businesses and Etsy sellers:

- Jobs of 8 to 10 hours run without failures, and network control prevents USB disconnects. Smoothie is used in production environments.
- LightBurn gives a complete workflow: material library for consistent results, job queuing and management, easy repeat jobs.
- Power delivery is consistent, so results are repeatable from batch to batch, with no variation between batches.
- You can add features as the business grows: multiple heads for faster throughput, automated material handling (through GPIO), a camera for precise alignment.

## Examples of laser upgrades

- K40 lasers with Smoothie, see the [K40 upgrade guide](/landing-page-k40-laser-upgrade).
- Blue box Chinese lasers.
- Full Spectrum laser upgrades.
- DIY CO2 laser builds.
- Diode laser upgrades.
- Professional production machines.

Community feedback from laser users who upgraded can be found on r/lasercutting, the LightBurn forum, laser cutting Facebook groups, YouTube tutorial comments and the MakerForums laser discussions.

See also the [laser guides](/laser-guides).

## Questions

**Will this work with my laser (of brand X)?**
If it is a CO2, diode or fiber laser controlled through G-code and PWM, yes. This includes K40, blue box, Full Spectrum and custom builds.

**How hard is the installation?**
It is like any controller replacement: wire the stepper motors, limit switches and laser PWM. Most laser owners report 2 to 4 hours with the guides.

**Do I need to modify my laser permanently?**
No, the installation is reversible, though you may not want to go back.

**Will LightBurn work?**
Yes, with full feature support including rotary, camera, grayscale and networking.

**What about air assist, water cooling and exhaust fan control?**
Smoothie can control all of these through the [Switch module](/switch), which is included in the firmware.

**Can I add a rotary axis later?**
Yes, native 4th axis support is built in.

**What if I run a production shop?**
Smoothie is used in production environments and is reliable enough for client work.

**Is $200 worth it compared to a $50 Chinese controller?**
That depends on how many controllers you have replaced and on what a failed job costs you. Better quality also means happier clients, which means more business, so the cost is recovered quickly.

## Smoothieboard V2 Prime

Smoothieboard V2 Prime costs $200 (as of 2025) and comes with one of two stepper driver versions:

- TMC2660 (1.2 to 2.2A): most lasers.
- TMC2590 (2.5 to 4.6A): high-power steppers.

Laser-specific resources (free): laser wiring diagrams, a LightBurn setup guide, power control configuration, a rotary axis setup guide, and community forum support.

Where to buy: [Robosprout (USA)](https://www.robosprout.com), ships worldwide.

Smoothieboard V2 is OSHWA certified open hardware (FR000021). It has about 15 years of proven performance in laser cutting applications.

Features in short: full LightBurn support, smooth raster engraving, works with any laser, rotary ready.

Found an error on this page? [Contact us](mailto:wolf.arthur@gmail.com), we would appreciate it.
