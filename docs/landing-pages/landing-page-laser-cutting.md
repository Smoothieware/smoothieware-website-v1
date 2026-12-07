---
permalink: /landing-page-laser-cutting
title: "Laser cutting with Smoothie"
---

{::nomarkdown}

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

{:/nomarkdown}

{::nomarkdown}

<p class="lp-lead">Cut and engrave with a machine you understand from end to end, and can change whenever you have a new idea.</p>

{:/nomarkdown}

{::nomarkdown}

<div class="lp-buy"><a href="https://www.robosprout.com/product-category/smoothieboards/">Get a Smoothieboard v2</a><a href="/community">Ask the community</a></div>

{:/nomarkdown}

{::nomarkdown}

<figure class="lp-f"><img src="https://assets.smoothieware.org/images/recovered/firebrick-laser-tube.jpg" alt="A laser tube firing in a lab" loading="lazy"><figcaption>A laser tube. Treat it with respect.</figcaption></figure>

{:/nomarkdown}

## From drawing to part

* Draw it
* Set speed and power per layer in your laser software
* Send it, or drop the file on the SD card
* Watch it cut ( really, watch it )

## Clean corners

{::nomarkdown}

<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/49-laser-control.svg" alt="Laser power during a move" loading="lazy"><figcaption>The laser fires during cutting moves, with the power you ask for.</figcaption></figure>

{:/nomarkdown}

The laser power follows the actual speed of the head. Where the machine has to slow down, the beam backs off, and thin material thanks you for it.

## Quick engraving needs a quick board
Engraving files are huge piles of tiny moves with changing power. A 480 MHz processor and an SD card on a fast interface are good things to have under that.

## Your software

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/software-screenshots/laserweb.png" alt="LaserWeb" loading="lazy"><figcaption>LaserWeb</figcaption></figure>
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/software-screenshots/visicut.png" alt="VisiCut" loading="lazy"><figcaption>VisiCut</figcaption></figure>
</div>

{:/nomarkdown}

Use [LightBurn](https://docs.lightburnsoftware.com/2.0/Explainers/LaserTypes/), [LaserWeb](/laserweb), VisiCut or your own scripts. It's G-code, you can even read it.

## Material after material

Keep your power and speed notes with your jobs. Add a rotary for glasses and mugs, a motorized Z table for thick stock, or [work origins](/g54) for a jig that holds twenty keychains.

{::nomarkdown}

<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/16-g54-work-offset.svg" alt="G54 work coordinate system" loading="lazy"><figcaption>Put a work origin on each of your fixtures, and switch between them with one G-code.</figcaption></figure>

{:/nomarkdown}

{::nomarkdown}

<figure class="lp-f"><img src="/images/laser-danger.png" alt="Laser danger" loading="lazy"><figcaption>Lasers will make you blind.</figcaption></figure>

{:/nomarkdown}

{::nomarkdown}

<sl-alert variant="danger" open><sl-icon slot="icon" name="exclamation-octagon"></sl-icon>Fire can start in seconds. Never leave a cutting laser alone, keep an extinguisher next to it, and vent the fumes somewhere nobody breathes them.</sl-alert>

{:/nomarkdown}

## Find focus without a test file

Fire the laser from the console at a low power for a short moment, move the bed, and repeat until the dot is small. The same trick helps when you align your mirrors. Wear the right glasses.

## When a job goes sideways

Scale the power while the job runs if it is cutting too deep or not deep enough. Pause with [feed hold](/feed-hold), which also gives you a moment to look at the part, and resume.

## The accessories

Turn air assist on with a G-code at the start of a cut, start the exhaust fan with the job, light up the bed, and have a temperature switch watch your coolant.

## Batches

Make a jig, store its position as a work origin, and run the same file on it all afternoon.

## What people make

Boxes with finger joints, front panels with engraved labels, stencils, gears for a clock, signs for the workshop, a hundred coasters for a wedding. A laser is the tool that gets used every week once it works well.

## Test grids

Every new material wants a test. Cut a small grid of squares at different speeds and powers, write the winning pair on the offcut, and keep it on a shelf. You will thank yourself later.

## Several heads of work

Cut the outline, engrave the label and score the fold line in one job, each with its own speed and power, straight from your software layers.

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
First time ? The [laser cutter guide](/laser-cutter-guide) goes from wiring to the first cut.

Not sure it fits your machine ? [Ask the community](/community), and bring the details of your motors, drivers and power supplies.

<!-- ext-boards -->

## Extension boards : more than 150 of them

From diode lasers to the interlocks around a CO2 tube, there are boards for your laser cutter.

We have **more than 150 extension boards**, each with its own page which tells you what it does and how it connects. Some are new designs which haven't been built or tested yet, and some are older ones : read the board's page before you order or build it.

{::nomarkdown}
<figure class="lp-f lp-wired"><a href="/extensions/laser-diode-driver-breakout"><img src="/images/landing-pages/ext-wired-diode.webp" alt="Wiring drawing : a v2 Prime, the laser diode driver board, a laser head, a door switch and a 12 V supply" loading="lazy"></a><figcaption>The laser diode driver board wired to a v2 Prime : one ribbon cable, 12 V, the diode and a door switch.</figcaption></figure>
<div class="lp-cards">
<a class="lp-card" href="/extensions/laser-psu-adapter-board"><img src="https://assets.smoothieware.org/images/extensions/laser-psu-adapter-board/directory-top-3a707211.webp" alt="Laser PSU adapter board, top view drawing" loading="lazy"><strong>Laser PSU adapter board</strong><span>This control adapter combines a CO2 laser PSU PWM/TTL interface with four separately observable protection-loop inputs.</span></a>
<a class="lp-card" href="/extensions/laser-barrier-board"><img src="https://assets.smoothieware.org/images/extensions/laser-barrier-board/directory-top-9c9f75ea.webp" alt="Laser barrier board, top view drawing" loading="lazy"><strong>Laser barrier board</strong><span>An infrared emitter and receiver pair that reports whether a modulated 38 kHz beam is unbroken, for tool-presence checks. It is not a light curtain.</span></a>
<a class="lp-card" href="/extensions/laser-emitter-board"><img src="https://assets.smoothieware.org/images/extensions/laser-emitter-board/directory-top-47124bb8.webp" alt="Laser light emitter, top view drawing" loading="lazy"><strong>Laser light emitter</strong><span>Switches a small laser pointer module from one controller output.</span></a>
<a class="lp-card" href="/extensions/water-flow-sensor-adapter"><img src="https://assets.smoothieware.org/images/extensions/water-flow-sensor-adapter/directory-top-3ef6affc.webp" alt="Water flow sensor adapter, top view drawing" loading="lazy"><strong>Water flow sensor adapter</strong><span>Conditions a three-wire pulse-output flow sensor and provides both pulse telemetry and a no-flow indication.</span></a>
<a class="lp-card" href="/extensions/single-channel-solid-state-relay-output"><img src="https://assets.smoothieware.org/images/extensions/single-channel-solid-state-relay-output/directory-top-bd337e23.webp" alt="Single-channel solid state relay output, top view drawing" loading="lazy"><strong>Single-channel solid state relay output</strong><span>One optically isolated mains switch with a triac, controlled by a 4.5–6 V signal.</span></a>
</div>
<p class="lp-buy"><a href="/extension-boards">See the full list of extension boards</a></p>
{:/nomarkdown}
