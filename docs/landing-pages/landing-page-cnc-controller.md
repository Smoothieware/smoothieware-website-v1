---
permalink: /landing-page-cnc-controller
title: "Choosing a CNC controller"
---

<span id="cnc-board-failed-again-upgrade-to-reliable-32-bit-control"></span>
<span id="frustrated-with-your-current-cnc-controller"></span>
<span id="common-controller-limitations"></span>
<span id="with-smoothieboard-v2"></span>
<span id="32-bit-power-under-the-hood"></span>
<span id="built-by-makers-for-makers"></span>
<span id="how-smoothieboard-stacks-up"></span>
<span id="never-feel-stuck"></span>
<span id="ready-to-upgrade"></span>
<span id="smoothieboard-v2-prime---200"></span>
<span id="oshwa-certified-open-hardware"></span>
<span id="frequently-asked-questions"></span>

If you are choosing a board for a mill or router, start with the motors and drives you have. Count the axes, check the signals the drives accept, and write down what the spindle, switches, probe, and accessories need. See the [V2 Prime board guide](/smoothieboard-v2-prime) for the available connections.

## Check the drive inputs

Use the [stepper wiring guide](/stepper-motors) to check step, direction, and enable signals on external drives. See [spindle setup](/spindle-module) for a drive that takes a run contact and a speed command. The [analog spindle breakout](/extensions/analog-spindle-control-breakout) is an option if the drive takes a 0–10 V speed input. Check the drive manual for the command input and the run circuit before you connect it.

## Set up the machine

The [CNC mill guide](/cnc-mill-guide) walks through power, motor direction, homing, spindle control, and testing. If you are moving from GRBL, see [migrating from GRBL](/from-grbl) before you reuse a sender or a job.
