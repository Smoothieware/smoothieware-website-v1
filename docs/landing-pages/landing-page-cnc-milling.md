---
permalink: /landing-page-cnc-milling
title: "CNC milling with Smoothie"
---

<span id="affordable-cnc-mill-retrofit-with-professional-features"></span>
<span id="upgrading-or-building-a-cnc-mill-common-problems"></span>
<span id="controller-limitations"></span>
<span id="for-production-quality-results"></span>
<span id="professional-cnc-mill-control-at-hobbyist-price"></span>
<span id="technical-capabilities"></span>
<span id="proven-in-these-cnc-mill-conversions"></span>
<span id="desktop-mills"></span>
<span id="benchtop-mills"></span>
<span id="industrial-conversions"></span>
<span id="specialty"></span>
<span id="works-with-professional-cam-software"></span>
<span id="fusion-360--hsmworks"></span>
<span id="vectric-vcarve-aspire"></span>
<span id="other-cam"></span>
<span id="g-code-senders"></span>
<span id="expand-to-4-axis-and-5-axis-milling"></span>
<span id="4-axis-rotary-milling"></span>
<span id="5-axis-milling"></span>
<span id="reliable-enough-for-production-work"></span>
<span id="for-small-shops--job-shops"></span>
<span id="advanced-features-for-precision-work"></span>
<span id="touch-probe-support"></span>
<span id="tool-change"></span>
<span id="work-coordinate-systems"></span>
<span id="bridgeport-conversion-before--after"></span>
<span id="example-bridgeport-series-1-retrofit"></span>
<span id="performance-comparison"></span>
<span id="real-cnc-mill-conversions-with-smoothieboard"></span>
<span id="photo-gallery"></span>
<span id="testimonials"></span>
<span id="cnc-mill-controller-questions"></span>
<span id="upgrade-your-cnc-mill-today"></span>
<span id="smoothieboard-v2-prime---200"></span>
<span id="milling-resources-free"></span>
<span id="where-to-buy"></span>
<span id="additional-notes"></span>
<span id="control-your-cnc-mill-with-professional-32-bit-power"></span>

See [Smoothie on a CNC mill](/landing-page-cnc-mill) to plan a conversion and the [CNC mill guide](/cnc-mill-guide) to wire the controller. Check motor directions, homing, and the spindle separately before you run all three together.

## From the CAM program to the mill

The CAM program generates G-code for the machine. Check that the post-processor uses the same units, arcs, and canned cycles as your Smoothie setup. If you use Fusion 360, see the [Fusion 360 notes](/fusion360). Use [work coordinate systems](/g54) to set the origin for the job.

## Check the first toolpath

Verify the work origin and the tool clearance with the spindle off. Use the [Z probe reference](/zprobe) if the job starts with probing. When switching from an existing controller, make sure your sender and the board agree on [GRBL mode](/grbl-mode).
