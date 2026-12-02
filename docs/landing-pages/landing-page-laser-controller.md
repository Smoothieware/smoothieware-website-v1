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

## Check how the laser takes commands

Check the power supply or driver's manual for the enable signal, power command and voltage levels. See the [Laser module](/laser) for how Smoothie sends those commands. Keep the door, cooling and emergency-stop circuits working even when the controller has no power. Read the [laser warnings](/laser-warning) before you start.

## Check the sender

Use a sender and post-processor that support your firmware and connection. See [connecting to Smoothie](/connecting-smoothie) for the transports. If you are adding a rotary attachment, check what the sender expects and confirm how the motor and drive are configured before you copy a job.
