---
permalink: /landing-page-laser-controller
title: "Choosing a laser cutter controller"
---

{::nomarkdown}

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

{:/nomarkdown}

{::nomarkdown}

<p class="lp-lead">A laser controller that talks standard G-code, works with the laser software you like, and lets you change anything about your machine in a text file.</p>

{:/nomarkdown}

{::nomarkdown}

<div class="lp-buy"><a href="https://www.robosprout.com/product-category/smoothieboards/">Get a Smoothieboard v2</a><a href="/community">Ask the community</a></div>

{:/nomarkdown}

{::nomarkdown}

<figure class="lp-f"><img src="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" alt="Smoothieboard v2 Prime seen from above" loading="lazy"><figcaption>Smoothieboard v2 Prime.</figcaption></figure>

{:/nomarkdown}

## Made for lasers too

A Laser Cutter is pretty much a CNC router with a weird and very very thin tool. As far as installing a Smoothieboard goes, they are probably the simplest machine to set up.

## Power that follows the motion

{::nomarkdown}

<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/49-laser-control.svg" alt="Laser power during a move" loading="lazy"><figcaption>The laser fires during cutting moves, with the power you ask for.</figcaption></figure>

{:/nomarkdown}

When the head slows down for a corner, Smoothie lowers the laser power to match, so your corners don't come out burnt. You set the speed with F and the power with S, cap the maximum power to protect your tube, and scale it during a job if the first pass looks wrong.

Need to find your focus or align mirrors ? A console command fires the laser at a chosen power for a short time.

## No locked in software

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/software-screenshots/laserweb.png" alt="LaserWeb" loading="lazy"><figcaption>LaserWeb</figcaption></figure>
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/software-screenshots/visicut.png" alt="VisiCut" loading="lazy"><figcaption>VisiCut</figcaption></figure>
</div>

{:/nomarkdown}

[LightBurn lists Smoothieware](https://docs.lightburnsoftware.com/2.0/Explainers/LaserTypes/) among the firmware it supports. LaserWeb and VisiCut are free, and anything that writes G-code can be made to work. No dongle, and no file format only one program can write.

## A cabinet's worth on one board

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/prime-2660-labeled.png" alt="Labeled top view of a Smoothieboard v2 Prime" loading="lazy"><figcaption>Everything on a v2 Prime ( TMC2660 version ). Go through your machine, and find a connector for each part of it.</figcaption></figure>

{:/nomarkdown}

Motor drivers for X, Y and a rotary or a Z table, endstop inputs, outputs for air assist, lights and exhaust, a PWM signal for your laser supply, SD card and Ethernet.

Air assist on with a G-code ? Exhaust that starts with the job ? Each is a few lines of configuration.

## A big laser

Wide bed, external drivers, closed loop motors : take the v2 Core with the 6 axis breakout.

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/smoothieboard-v2-core-6-axis-breakout-cutout.webp" alt="A v2 Core connected to the 6 axis breakout with ribbon cables" loading="lazy"><figcaption>A v2 Core and the 6 axis breakout, for six external drivers.</figcaption></figure>

{:/nomarkdown}

{::nomarkdown}

<sl-alert variant="danger" open><sl-icon slot="icon" name="exclamation-octagon"></sl-icon>Lasers will make you blind. In an instant. In the blink of an eye, quite literally. Read the <a href="/laser-warning">laser warnings</a>. Door, cooling and emergency stop circuits must work in hardware, whatever controller you use.</sl-alert>

{:/nomarkdown}

## Safety that you can wire in

A kill button input and halt states are part of the firmware, and the laser output is switched off when the machine halts. Add a lid switch, a water flow switch and an emergency stop in hardware, and sleep better.

## Shared with the rest of your workshop

The same board and the same configuration file work for your router or your printer. If somebody in your makerspace already knows one Smoothie machine, they pretty much know this one.

## Your tube will thank you

Set the maximum power in the configuration once, and a file with a wrong power value can't drive your tube past it. Set a minimum too, so thin lines still fire.

## Run it over the network

Lasers make fumes, and are often in the shed or the garage. With Ethernet on the board, you can send the job from the house. Do stay with the machine while it cuts though.

## Rotary, Z table, camera light

A fourth motor output can turn a glass or lift the bed. Spare outputs can run the light your camera needs, and the expansion headers can take whatever you invent next.

## Understand your machine

When something doesn't work, you can look at the configuration, ask the board for its position and switch states from the console, and read the firmware source if you are that curious.

## Pick your board

### v2 Prime, $230

Four motor drivers on the board, power outputs for heaters and fans, and expansion headers for everything you will think of later. This is the one most people want.

It comes in two versions : TMC2660 for motors from about 1.2 to 2.2 A, and TMC2590 for bigger motors, up to about 4.6 A ( those drivers may want a heatsink or a fan ).

{::nomarkdown}

<div class="lp-row">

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
Ready ? The [laser cutter guide](/laser-cutter-guide) explains the wiring and configuration.

Not sure it fits your machine ? [Ask the community](/community), and bring the details of your motors, drivers and power supplies.

<!-- ext-boards -->

## Extension boards : more than 150 of them

Wiring a laser power supply, interlocks, a beam detector or an air pump ? There are boards made for exactly that.

We have **more than 150 extension boards**, each with its own page which tells you what it does and how it connects. Some are new designs which haven't been built or tested yet, and some are older ones : read the board's page before you order or build it.

{::nomarkdown}
<figure class="lp-f lp-wired"><a href="/extensions/laser-psu-adapter-board"><img src="/images/landing-pages/ext-wired-psu.webp" alt="Wiring drawing : a v2 Prime, the laser PSU adapter board and a CO2 laser power supply" loading="lazy"></a><figcaption>The laser PSU adapter board between a v2 Prime and a CO2 laser power supply. It needs a harness which moves pin 7 to pin 3, a straight ribbon cable won't do. This design hasn't been tested on hardware yet.</figcaption></figure>
<div class="lp-cards">
<a class="lp-card" href="/extensions/laser-psu-adapter-board"><img src="https://assets.smoothieware.org/images/extensions/laser-psu-adapter-board/directory-top-3a707211.webp" alt="Laser PSU adapter board, top view drawing" loading="lazy"><strong>Laser PSU adapter board</strong><span>This control adapter combines a CO2 laser PSU PWM/TTL interface with four separately observable protection-loop inputs.</span></a>
<a class="lp-card" href="/extensions/laser-diode-driver-breakout"><img src="https://assets.smoothieware.org/images/extensions/laser-diode-driver-breakout/directory-top-c70e9319.webp" alt="Laser diode driver breakout, top view drawing" loading="lazy"><strong>Laser diode driver breakout</strong><span>Drives a bare laser diode at 0.25 to 1 A from the controller’s PWM signal, with arming, safety loop and temperature cut-out in hardware.</span></a>
<a class="lp-card" href="/extensions/laser-barrier-board"><img src="https://assets.smoothieware.org/images/extensions/laser-barrier-board/directory-top-9c9f75ea.webp" alt="Laser barrier board, top view drawing" loading="lazy"><strong>Laser barrier board</strong><span>An infrared emitter and receiver pair that reports whether a modulated 38 kHz beam is unbroken, for tool-presence checks. It is not a light curtain.</span></a>
<a class="lp-card" href="/extensions/laser-emitter-board"><img src="https://assets.smoothieware.org/images/extensions/laser-emitter-board/directory-top-47124bb8.webp" alt="Laser light emitter, top view drawing" loading="lazy"><strong>Laser light emitter</strong><span>Switches a small laser pointer module from one controller output.</span></a>
<a class="lp-card" href="/extensions/water-flow-sensor-adapter"><img src="https://assets.smoothieware.org/images/extensions/water-flow-sensor-adapter/directory-top-3ef6affc.webp" alt="Water flow sensor adapter, top view drawing" loading="lazy"><strong>Water flow sensor adapter</strong><span>Conditions a three-wire pulse-output flow sensor and provides both pulse telemetry and a no-flow indication.</span></a>
<a class="lp-card" href="/extensions/seven-channel-ac-mechanical-relay"><img src="https://assets.smoothieware.org/images/extensions/seven-channel-ac-mechanical-relay/directory-top-6ac4d38e.webp" alt="Seven-channel AC mechanical relay, top view drawing" loading="lazy"><strong>Seven-channel AC mechanical relay</strong><span>Seven SPDT relay channels with optocoupler inputs and a shared coil driver.</span></a>
</div>
<p class="lp-buy"><a href="/extension-boards">See the full list of extension boards</a></p>
{:/nomarkdown}
