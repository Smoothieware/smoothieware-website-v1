---
permalink: /landing-page-vinyl-cutter
title: "Retrofitting a vinyl cutter"
---

<span id="vinyl-cutter-controller-failed-upgrade-to-modern-control"></span>
<span id="why-vinyl-cutters-become-useless"></span>
<span id="common-problems"></span>
<span id="with-smoothieboard-v2"></span>
<span id="works-with-virtually-every-vinyl-cutter"></span>
<span id="large-format-professional-cutters"></span>
<span id="chinese-import-cutters"></span>
<span id="desktop-and-hobby-cutters"></span>
<span id="industrial-and-specialty-cutters"></span>
<span id="modern-vinyl-cutting-capabilities"></span>
<span id="precision-control"></span>
<span id="software-integration"></span>
<span id="production-features"></span>
<span id="designed-for-large-format-cutting"></span>
<span id="big-cutter-advantages"></span>
<span id="large-format-applications"></span>
<span id="upgrade-vs-replace-the-smart-business-choice"></span>
<span id="cost-comparison"></span>
<span id="business-benefits"></span>
<span id="professional-installation-support"></span>
<span id="installation-options"></span>
<span id="whats-included"></span>
<span id="support-resources"></span>
<span id="sign-shops-and-graphics-professionals-using-smoothieboard"></span>
<span id="success-stories"></span>
<span id="application-examples"></span>
<span id="professional-controller-specifications"></span>
<span id="hardware"></span>
<span id="connectivity"></span>
<span id="power-options"></span>
<span id="ready-to-upgrade-your-vinyl-cutter"></span>
<span id="smoothieboard-v2-prime---200"></span>
<span id="choose-your-configuration"></span>
<span id="vinyl-cutter-upgrade-kit-includes"></span>
<span id="resources-free"></span>
<span id="where-to-buy"></span>
<span id="upgrade-your-vinyl-cutter-to-modern-control"></span>

Before you replace a vinyl cutter's controller, find out which motors and drives it uses and how the blade is raised and lowered. Keep a note of each connector and check the supply voltage. This lets you work out which parts you can reuse.

## Wire and test one part at a time

See [stepper motor wiring](/stepper-motors) for the motion axes and [endstop setup](/guide-endstops) for any home switches. Check what the blade actuator needs before selecting an output. If it can be driven by a digital output, the [Switch module](/switch) lets you assign an on and off command. Check the load against the [output ratings](/mosfets-table).

## Check your cutting software

Make sure your software can produce G-code for the machine. Check the units, blade commands and where the job starts. Try the movement with the blade raised before cutting a small test shape. See [connecting to Smoothie](/connecting-smoothie) for how to send the test file.
