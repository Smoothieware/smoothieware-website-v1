---
permalink: /landing-page-cnc-mill
title: "Smoothie on a CNC mill"
---

<span id="cnc-mill-controller-that-handles-your-complex-cam-files"></span>
<span id="upgrading-or-building-a-cnc-mill"></span>
<span id="common-controller-problems"></span>
<span id="professional-cnc-mill-control-at-hobbyist-price"></span>
<span id="technical-capabilities"></span>
<span id="proven-retrofit-applications"></span>
<span id="desktop-mills"></span>
<span id="benchtop-mills"></span>
<span id="industrial-conversions"></span>
<span id="specialty-applications"></span>
<span id="cam-software-integration"></span>
<span id="multi-axis-milling-capability"></span>
<span id="4-axis-rotary-milling"></span>
<span id="5-axis-milling"></span>
<span id="production-features-for-small-shops"></span>
<span id="vs-commercial-controllers"></span>
<span id="touch-probing--tool-management"></span>
<span id="frequently-asked-questions"></span>
<span id="ready-to-upgrade-your-mill"></span>
<span id="smoothieboard-v2-prime---200"></span>

If you are converting a mill, keep the manuals for its drives and spindle nearby. Before you select a board, check which motors and drives you can reuse and how they were wired. The [CNC mill guide](/cnc-mill-guide) takes you through the setup.

## Bring up one part at a time

Start with [motor wiring](/stepper-motors), then check [endstops and homing](/guide-endstops). Home the machine before setting a work origin with [G54 and the other work coordinate systems](/g54). If you are fitting a touch plate, see [Z probe setup](/zprobe) for wiring and limits. Check each extra axis against the available drivers and the firmware configuration before you buy hardware.

## Run a job from CAM

Use a post-processor that emits commands your firmware supports. Check [GRBL mode](/grbl-mode) if your sender expects it. Run the first path clear of the work and with the tool off. Then check [spindle setup](/spindle-module) and the machine's separate [emergency stop](/emergencystop) before cutting.
