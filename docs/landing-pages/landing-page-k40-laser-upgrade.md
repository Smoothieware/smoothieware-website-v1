---
permalink: /landing-page-k40-laser-upgrade
title: K40 Laser Controller Upgrade with Smoothieboard
description: "Replace the stock K40 controller with a Smoothieboard v2 : standard G-code, real power control, network and SD card jobs."
---

{::nomarkdown}

<span id="upgrade-a-k40-laser-cutter-controller-with-smoothieboard"></span>

{:/nomarkdown}

{::nomarkdown}

<p class="lp-lead">The K40 is a lot of laser for the money, held back by its controller. Swap the board, and use it like a real machine.</p>

{:/nomarkdown}

{::nomarkdown}

<div class="lp-buy"><a href="https://www.robosprout.com/product-category/smoothieboards/">Get a Smoothieboard v2</a><a href="/community">Ask the community</a></div>

{:/nomarkdown}

{::nomarkdown}

<figure class="lp-f"><img src="/images/SmoothK40.png" alt="A blue K40 laser cutter" loading="lazy"><figcaption>The usual blue K40.</figcaption></figure>

{:/nomarkdown}

## What the stock board costs you

Many K40s come with an M2 Nano board, which speaks its own language and ties you to a short list of software. LightBurn, for one, [says it does not support it](https://lightburnsoftware.com/pages/which-version-do-i-need).

## What you get with Smoothie

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/software-screenshots/laserweb.png" alt="LaserWeb" loading="lazy"><figcaption>LaserWeb</figcaption></figure>
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/software-screenshots/visicut.png" alt="VisiCut" loading="lazy"><figcaption>VisiCut</figcaption></figure>
</div>

{:/nomarkdown}

* Standard G-code, so you choose your software. [LightBurn lists Smoothieware](https://docs.lightburnsoftware.com/2.0/Explainers/LaserTypes/) among its supported firmware
* Real power control with PWM : engrave in shades, and set power per job from the software instead of only from the knob
* Power that drops in the corners, so they don't burn
* Jobs that run from the SD card
* Ethernet, so the laser can live in the garage and you don't have to

## Room for the upgrades that follow

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/prime-2660-labeled.png" alt="Labeled top view of a Smoothieboard v2 Prime" loading="lazy"><figcaption>Everything on a v2 Prime ( TMC2660 version ). Go through your machine, and find a connector for each part of it.</figcaption></figure>

{:/nomarkdown}

K40 owners rarely stop at the board. Air assist, an exhaust fan, lights, a motorized Z table, a rotary : the Prime has outputs and a spare motor driver or two waiting for them, and nine expansion headers after that.

{::nomarkdown}

<figure class="lp-f"><img src="https://assets.smoothieware.org/images/recovered/20161206_smoothie_wiring.jpg" alt="Crimping tool and connectors" loading="lazy"><figcaption>Retrofitting is mostly this, and it is pretty relaxing.</figcaption></figure>

{:/nomarkdown}

## An honest word about the swap

It is a popular modification, but K40 and blue box machines come with different controller and power supply revisions, so there is no single plug and play recipe. Expect to read your power supply's labels, make a few connectors, and spend a weekend on it. The [blue box guide](/bluebox-guide) shows one machine in detail, with an earlier board, so check each connection against your v2.

A new controller won't fix a bad tube or a missing water flow switch. It makes a working K40 much nicer.

{::nomarkdown}

<sl-alert variant="danger" open><sl-icon slot="icon" name="exclamation-octagon"></sl-icon>The tube side of a laser power supply carries tens of thousands of volts. If you are not qualified to handle that, ask someone who is.</sl-alert>

{:/nomarkdown}

## Jobs you could not really do before

Photo engraving on wood, because power can change along the line. Long jobs from the SD card, with your laptop back in the house. A rotary for glasses. A test grid of speeds and powers for each new material, as a simple G-code file.

## Keep it after the K40

Most people's second laser is bigger. Take the board with you, write the new travel and speeds in the configuration file, and use a v2 Core if the new motors need external drivers.

## What you need

* A Smoothieboard v2 ( the Prime has the drivers for the motors on board )
* A power supply for the board, sized for your motors and accessories
* The manual or the labels of your laser power supply
* Connectors, wire and a crimping tool
* Software on your computer

## What you will have afterwards

The same blue box on the outside, and a machine you can configure, repair and extend on the inside. When the stock features stop being enough, you have a motor output, power outputs and nine expansion headers waiting.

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
<figure class="lp-f"><img src="/images/landing-pages/smoothieboard-v2-core-6-axis-breakout-cutout.webp" alt="A v2 Core connected to the 6 axis breakout with ribbon cables" loading="lazy"><figcaption>A v2 Core and the 6 axis breakout, for six external drivers.</figcaption></figure>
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
Planning the swap ? Read the [laser cutter guide](/laser-cutter-guide) and the [blue box guide](/bluebox-guide) first.

Not sure it fits your machine ? [Ask the community](/community), and bring the details of your motors, drivers and power supplies.

<!-- ext-boards -->

## Extension boards : more than 150 of them

The laser PSU adapter board is the one to look at for your K40 : it helps with wiring to the laser power supply, and puts the lid and water switches in charge of whether it may fire.

We have **more than 150 extension boards**, each with its own page which tells you what it does and how it connects. Some are new designs which haven't been built or tested yet, and some are older ones : read the board's page before you order or build it.

{::nomarkdown}
<figure class="lp-f lp-wired"><a href="/extensions/laser-psu-adapter-board"><img src="/images/landing-pages/ext-wired-psu.webp" alt="Wiring drawing : a v2 Prime, the laser PSU adapter board and a CO2 laser power supply" loading="lazy"></a><figcaption>The laser PSU adapter board between a v2 Prime and a CO2 laser power supply. It needs a harness which moves pin 7 to pin 3, a straight ribbon cable won't do. This design hasn't been tested on hardware yet.</figcaption></figure>
<div class="lp-cards">
<a class="lp-card" href="/extensions/laser-psu-adapter-board"><img src="https://assets.smoothieware.org/images/extensions/laser-psu-adapter-board/directory-top-3a707211.webp" alt="Laser PSU adapter board, top view drawing" loading="lazy"><strong>Laser PSU adapter board</strong><span>This control adapter combines a CO2 laser PSU PWM/TTL interface with four separately observable protection-loop inputs.</span></a>
<a class="lp-card" href="/extensions/water-flow-sensor-adapter"><img src="https://assets.smoothieware.org/images/extensions/water-flow-sensor-adapter/directory-top-3ef6affc.webp" alt="Water flow sensor adapter, top view drawing" loading="lazy"><strong>Water flow sensor adapter</strong><span>Conditions a three-wire pulse-output flow sensor and provides both pulse telemetry and a no-flow indication.</span></a>
<a class="lp-card" href="/extensions/laser-barrier-board"><img src="https://assets.smoothieware.org/images/extensions/laser-barrier-board/directory-top-9c9f75ea.webp" alt="Laser barrier board, top view drawing" loading="lazy"><strong>Laser barrier board</strong><span>An infrared emitter and receiver pair that reports whether a modulated 38 kHz beam is unbroken, for tool-presence checks. It is not a light curtain.</span></a>
<a class="lp-card" href="/extensions/laser-emitter-board"><img src="https://assets.smoothieware.org/images/extensions/laser-emitter-board/directory-top-47124bb8.webp" alt="Laser light emitter, top view drawing" loading="lazy"><strong>Laser light emitter</strong><span>Switches a small laser pointer module from one controller output.</span></a>
<a class="lp-card" href="/extensions/endstop-inputs-basic"><img src="https://assets.smoothieware.org/images/extensions/endstop-inputs-basic/directory-top-7741ae4d.webp" alt="Endstop inputs (basic), top view drawing" loading="lazy"><strong>Endstop inputs (basic)</strong><span>Connects seven switches to one controller cable, each with its own light and filter.</span></a>
<a class="lp-card" href="/extensions/single-channel-solid-state-relay-output"><img src="https://assets.smoothieware.org/images/extensions/single-channel-solid-state-relay-output/directory-top-bd337e23.webp" alt="Single-channel solid state relay output, top view drawing" loading="lazy"><strong>Single-channel solid state relay output</strong><span>One optically isolated mains switch with a triac, controlled by a 4.5–6 V signal.</span></a>
</div>
<p class="lp-buy"><a href="/extension-boards">See the full list of extension boards</a></p>
{:/nomarkdown}
