---
permalink: /landing-page-grbl-alternative
title: "Switching from GRBL to Smoothie"
---

<span id="32-bit-motion-control-everything-grbl-does-plus-what-it-cant"></span>
<span id="youve-pushed-grbl-as-far-as-it-can-go"></span>
<span id="youre-hitting-these-walls"></span>
<span id="everything-grbl-does-without-the-limitations"></span>
<span id="technical-comparison"></span>
<span id="what-this-means-in-practice"></span>
<span id="easy-transition-for-grbl-users"></span>
<span id="you-already-know-most-of-this"></span>
<span id="whats-different-better"></span>
<span id="migration-time"></span>
<span id="grbl-to-smoothie-config-translator"></span>
<span id="need-more-than-3-axes-smoothies-got-you"></span>
<span id="native-6-axis-support"></span>
<span id="use-cases"></span>
<span id="in-grbl-world"></span>
<span id="in-smoothie-world"></span>
<span id="use-your-existing-cnc-software"></span>
<span id="works-with-popular-grbl-senders"></span>
<span id="cam-software-integration"></span>
<span id="you-dont-need-to-change-your-workflow"></span>
<span id="still-open-source-just-more-powerful"></span>
<span id="oshwa-certified-open-hardware"></span>
<span id="unlike-closed-source-alternatives"></span>
<span id="for-grbl-users-who-value-open-source"></span>
<span id="common-questions-from-grbl-users"></span>
<span id="ready-to-leave-grbls-limits-behind"></span>
<span id="smoothieboard-v2-prime---200"></span>
<span id="what-you-get"></span>
<span id="resources-for-grbl-migrants"></span>
<span id="where-to-buy"></span>
<span id="upgrade-from-grbl-to-professional-32-bit-control"></span>

Before you change controllers, make a copy of the GRBL settings and note the steps per millimeter, travel, homing direction, and speed limits for each axis. Use [migrating from GRBL](/from-grbl) to translate them into a Smoothie configuration file.

## Keep the sender and firmware in agreement

Use [GRBL mode](/grbl-mode) if the sender expects GRBL commands or status replies. Check [G28](/g28) before running an old job. Depending on the mode, it can home the axes or move to a stored point. Test the sender before relying on its hold or resume controls.

## Check the hardware

If you need extra axes, compare the motors and drives with the drivers and connectors on the [board you are considering](/smoothieboards). Use the [CNC mill guide](/cnc-mill-guide) for motor direction, endstop wiring, and spindle checks.
