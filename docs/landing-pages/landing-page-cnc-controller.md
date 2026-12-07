---
permalink: /landing-page-cnc-controller
title: "Choosing a CNC controller"
---

{::nomarkdown}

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

{:/nomarkdown}

{::nomarkdown}

<p class="lp-lead">A CNC controller with drivers, network and standalone operation on one board, or a bare brain for your big external drives. No parallel port, no old PC in the corner of the workshop.</p>

{:/nomarkdown}

{::nomarkdown}

<div class="lp-buy"><a href="https://www.robosprout.com/product-category/smoothieboards/">Get a Smoothieboard v2</a><a href="/community">Ask the community</a></div>

{:/nomarkdown}

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/smoothieboard-v2-prime-6-axis-breakout-cutout.webp" alt="A v2 Prime connected to the 6 axis breakout with ribbon cables" loading="lazy"><figcaption>A v2 Prime with the 6 axis breakout plugged into its expansion headers.</figcaption></figure>

{:/nomarkdown}

## Retire the parallel port PC

Smoothieboard reads G-code and generates the step pulses itself. Your computer is only there to send the job, over USB or Ethernet, or not at all. Run the job from the SD card, and a Windows update will not ruin your part halfway through.

## Small machine or big iron

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/smoothieboard-v2-core-6-axis-breakout-cutout.webp" alt="A v2 Core connected to the 6 axis breakout with ribbon cables" loading="lazy"><figcaption>A v2 Core and the 6 axis breakout, for six external drivers.</figcaption></figure>

{:/nomarkdown}

For a desktop mill or a small router, plug your motors straight into the v2 Prime.

For a big machine, take the v2 Core and the 6 axis breakout, and drive the external drivers or servo drives your motors need, with step, direction and enable signals.

## Built for a noisy workshop

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/prime-2660-labeled.png" alt="Labeled top view of a Smoothieboard v2 Prime" loading="lazy"><figcaption>Everything on a v2 Prime ( TMC2660 version ). Go through your machine, and find a connector for each part of it.</figcaption></figure>

{:/nomarkdown}

Six endstop inputs, buffered and protected against static. A separate probe input with a comparator, which takes probe voltages from 3 to 45 V. An e-stop and kill button support. Spindles and VFDs make a lot of electrical noise, and these inputs were designed with that in mind.

## Real machinist habits

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/16-g54-work-offset.svg" alt="G54 work coordinate system" loading="lazy"><figcaption>Put a work origin on each of your fixtures, and switch between them with one G-code.</figcaption></figure>
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/15-g30-probe-cycle.svg" alt="Probe cycle" loading="lazy"><figcaption>Let the machine find the surface for you.</figcaption></figure>
</div>

{:/nomarkdown}

Work coordinate systems G54 to G59, probing, arcs, inch and metric, canned drilling cycles, speed override. Your spindle starts and stops with M3 and M5 through a configurable switch output, with PWM if your setup takes it ( a 0-10 V input needs a small extra circuit ).

## Hands on the machine

Add a [handwheel](/mpg) to jog the axes, and a [button box](/button-box) with your own macros : go to tool change position, probe the stock, whatever you do fifty times a day. Pause a cut with [feed hold](/feed-hold), and resume it.

## Wide gantry ?

Run [two motors on one axis](/actuator-slaving) from the Prime's own drivers, and let them align each against its own switch.

## One controller, several kinds of axes

Rotary axis on the table ? Dust shoe that moves on its own motor ? Smoothie handles more than three axes, and each one gets its own steps per millimeter, speed and acceleration.

## Outputs for the whole machine

Coolant pump, mist valve, dust collector, work light, tool setter air blast : give each an output and a G-code with the [Switch module](/switch), and let your CAM post processor call them. Decide per output what it should do when the machine halts.

## A configuration you can hand over

If you build machines for other people, this matters a lot. The whole setup of a machine is one file. You can keep one per customer, send a fix by email, and ask them to read you a line of it over the phone.

## No license to buy

There is no seat, no key and no paid tier. Build one machine or fifty, with the same open firmware.

## Probing, set up your way

The probe input takes the touch plate you made from a scrap of PCB as well as a proper powered probe. Probe down to find the surface of your stock, store the result as a work offset, and start cutting from a known height.

## When you want to stop

A halt puts the machine in a known stopped state : moves stop, and outputs go to the state you chose for them. An emergency stop that cuts power still belongs in your wiring, and the firmware gives you a kill button and fault inputs on top of that.

## Pick your board

### v2 Prime, $230

Four motor drivers on the board, power outputs for heaters and fans, and expansion headers for everything you will think of later. This is the one most people want.

It comes in two versions : TMC2660 for motors from about 1.2 to 2.2 A, and TMC2590 for bigger motors, up to about 4.6 A ( those drivers may want a heatsink or a fan ).

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" alt="Smoothieboard v2 Prime seen from above" loading="lazy"><figcaption>Smoothieboard v2 Prime.</figcaption></figure>
<figure class="lp-f"><img src="/images/landing-pages/prime-2590.png" alt="Top view of the TMC2590 version of the v2 Prime" loading="lazy"><figcaption>The TMC2590 version, with screw terminals for the motors.</figcaption></figure>
</div>

{:/nomarkdown}

{::nomarkdown}

<div class="lp-buy"><a href="https://www.robosprout.com/product/smoothieboard-v2-prime-2/">Buy the v2 Prime ( $230 )</a><a href="/community">Ask the community</a></div>

{:/nomarkdown}

### v2 Core, $180

The same processor, network, SD card and inputs as the Prime, without on-board motor drivers. If your machine has big external drivers or servos anyway, why pay for drivers you will not use ?

Add the 6 axis breakout ( $50 ) and you have tidy connectors for six external drivers.

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="/images/landing-pages/smoothieboard-v2-core-cutout.webp" alt="Photo of a Smoothieboard v2 Core" loading="lazy"><figcaption>Smoothieboard v2 Core : the same brain, for people who bring their own motor drivers.</figcaption></figure>

</div>

{:/nomarkdown}

{::nomarkdown}

<div class="lp-buy"><a href="https://www.robosprout.com/product/smoothieboard-v2-core-2/">Buy the v2 Core ( $180 )</a><a href="/community">Ask the community</a></div>

{:/nomarkdown}

Prices are the ones listed by [RoboSprout](https://www.robosprout.com/product-category/smoothieboards/) in December 2026, check the shop for today's price and stock.

## Why people like Smoothie

### Your whole machine is a text file

All of the configuration is in a file on the SD card. Open it in any text editor, change a number, save, and reset the board. No need to recompile or flash the board, no toolchain to install, no afternoon lost to a build error.

Your machine's setup is also very easy to back up, to compare with last week's, or to send to a friend who asks how you did it.

### A lot of processor for the job

Smoothieboard v2 runs on an STM32H745, a 32 bit ARM chip running at 480 MHz, with 1 MB of RAM and 2 MB of flash. The firmware looks ahead through your moves and keeps the speed up through corners, so long files made of tiny segments run smoothly.

### It runs your job by itself

Put your G-code file on the SD card and the board plays it. You can follow the progress, suspend, resume or abort. No computer needs to stay awake next to the machine.

### It is on your network

There is an Ethernet port on the board. Send commands to your machine over the network, and move files to the SD card with FTP. USB works too, as a serial port, or to see the SD card from your computer.

### Everything is open

Firmware and hardware are open source ( the board is certified Open Source Hardware, FR000021 ). The schematics are public, so you can repair your board, understand it, or build on it. Nobody can switch your machine off from far away, or stop selling you the right to use it.

### Made to be extended

Nine 10-pin expansion headers give you pins for SPI, I2C, UART, PWM and analog inputs. Add a handwheel, a button box, more drivers, a display of your positions, or something of your own. And if the firmware does not do what you want, you can write the module yourself, it is C++ and the community is happy to help.

## New in Smoothie v2

Smoothie v2 keeps getting new things. Recently :

* [Real-time feed hold and resume](/feed-hold), to pause a move in the middle
* [Two motors on one axis](/actuator-slaving), for wide gantries, with independent alignment
* [Handwheels ( MPG )](/mpg) to jog your axes
* [Button boxes](/button-box) that run your own G-code macros
* [Lathe threading](/lathe) with a spindle encoder ( still a work in progress )
* [Subroutines in G-code](/subroutines) ( a limited set for now )

See the [list of new features](/new-features).

## Get one

{::nomarkdown}

<p class="lp-lead">Get a board, wire it up, and edit one text file.</p>

{:/nomarkdown}

{::nomarkdown}

<div class="lp-buy"><a href="https://www.robosprout.com/product-category/smoothieboards/">Get a Smoothieboard v2</a><a href="/community">Ask the community</a></div>

{:/nomarkdown}
Converting a machine ? Read the [CNC mill guide](/cnc-mill-guide), or [migrating from GRBL](/from-grbl).

Not sure it fits your machine ? [Ask the community](/community), and bring the details of your motors, drivers and power supplies.

<!-- ext-boards -->

## Extension boards : more than 150 of them

Big drivers, a VFD, a handwheel, coolant : connect them with the board made for it.

We have **more than 150 extension boards**, each with its own page which tells you what it does and how it connects. Some are new designs which haven't been built or tested yet, and some are older ones : read the board's page before you order or build it.

{::nomarkdown}
<figure class="lp-f lp-wired"><a href="/extensions/external-step-dir-signal-breakout"><img src="/images/landing-pages/ext-wired-stepdir.webp" alt="Wiring drawing : a v2 Prime connected to the external step and direction breakout with one cable" loading="lazy"></a><figcaption>The external step/direction breakout on a v2 Prime : one cable, and you have three axes for your big external drivers.</figcaption></figure>
<div class="lp-cards">
<a class="lp-card" href="/extensions/analog-spindle-control-breakout"><img src="https://assets.smoothieware.org/images/extensions/analog-spindle-control-breakout/directory-top-47012d31.webp" alt="Analog spindle control breakout (Bouni), top view drawing" loading="lazy"><strong>Analog spindle control breakout (Bouni)</strong><span>Converts a controller PWM signal into an analog speed command and provides separate run control.</span></a>
<a class="lp-card" href="/extensions/rs485-spindle-control-breakout"><img src="/images/extensions/rs485-spindle-control-breakout/directory-top-8bcf2f80.webp" alt="RS485/SPINDLE CONTROL BREAKOUT (bouni), top view drawing" loading="lazy"><strong>RS485/SPINDLE CONTROL BREAKOUT (bouni)</strong><span>Provides an isolated RS-485 connection between a controller and a compatible drive.</span></a>
<a class="lp-card" href="/extensions/endstop-and-probe-inputs-advanced"><img src="https://assets.smoothieware.org/images/extensions/endstop-and-probe-inputs-advanced/directory-top-de7669f4.webp" alt="Endstop and probe inputs (advanced), top view drawing" loading="lazy"><strong>Endstop and probe inputs (advanced)</strong><span>This board brings six ordinary endstop inputs and a separate positive-voltage probe input to one Gadgeteer connector.</span></a>
<a class="lp-card" href="/extensions/rotary-encoder-handwheel-interface"><img src="https://assets.smoothieware.org/images/extensions/rotary-encoder-handwheel-interface/directory-top-643cbac8.webp" alt="Handwheel encoder interface, top view drawing" loading="lazy"><strong>Handwheel encoder interface</strong><span>Connects a 5 V jogging handwheel or encoder to the controller.</span></a>
<a class="lp-card" href="/extensions/seven-channel-ac-mechanical-relay"><img src="https://assets.smoothieware.org/images/extensions/seven-channel-ac-mechanical-relay/directory-top-6ac4d38e.webp" alt="Seven-channel AC mechanical relay, top view drawing" loading="lazy"><strong>Seven-channel AC mechanical relay</strong><span>Seven SPDT relay channels with optocoupler inputs and a shared coil driver.</span></a>
</div>
<p class="lp-buy"><a href="/extension-boards">See the full list of extension boards</a></p>
{:/nomarkdown}
