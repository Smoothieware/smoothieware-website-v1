---
permalink: /landing-page-grbl-alternative
title: "Switching from GRBL to Smoothie"
---

{::nomarkdown}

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

{:/nomarkdown}

{::nomarkdown}

<p class="lp-lead">GRBL is a fine firmware. When your machine outgrows it, Smoothie gives you the room, and lets you keep your sender.</p>

{:/nomarkdown}

{::nomarkdown}

<div class="lp-buy"><a href="https://www.robosprout.com/product-category/smoothieboards/">Get a Smoothieboard v2</a><a href="/community">Ask the community</a></div>

{:/nomarkdown}

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/smoothieboard-v2-prime-6-axis-breakout-cutout.webp" alt="A v2 Prime connected to the 6 axis breakout with ribbon cables" loading="lazy"><figcaption>A v2 Prime with the 6 axis breakout plugged into its expansion headers.</figcaption></figure>

{:/nomarkdown}

## Signs you have outgrown your board

* You change a feature and have to recompile and flash
* You want one more motor, output or input, and there is no pin left
* You want the machine on the network
* You would like to run a job without the computer
* Your motors want more current than your shield gives

## What changes

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/prime-2660-labeled.png" alt="Labeled top view of a Smoothieboard v2 Prime" loading="lazy"><figcaption>Everything on a v2 Prime ( TMC2660 version ). Go through your machine, and find a connector for each part of it.</figcaption></figure>

{:/nomarkdown}

Smoothieboard v2 brings a 480 MHz 32 bit processor, four on-board drivers down to 1/256 microstepping, Ethernet, an SD card the board can run jobs from, six endstop inputs, a probe input, power outputs, and nine expansion headers.

The configuration is a readable text file with names, instead of numbered settings baked into the controller and options baked into the build.

## What stays

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/software-screenshots/ugs-platform-1-of-7.png" alt="Universal G-code Sender" loading="lazy"><figcaption>Universal G-code Sender</figcaption></figure>
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/software-screenshots/candle.png" alt="Candle sender" loading="lazy"><figcaption>Candle</figcaption></figure>
</div>

{:/nomarkdown}

{::nomarkdown}

<figure class="lp-f"><img src="https://assets.smoothieware.org/images/software-screenshots/bCNC.png" alt="bCNC showing a PCB toolpath" loading="lazy"><figcaption>bCNC, with a PCB loaded</figcaption></figure>

{:/nomarkdown}

In [GRBL mode](/grbl-mode), Smoothie reads G-code the way GRBL does and answers GRBL style commands, so bCNC, Candle and Universal G-code Sender should carry on. G54 to G59, arcs, probing and the real-time [feed hold](/feed-hold) are there.

## Moving over is a short list

Write down your GRBL settings, copy steps per millimeter, speeds, accelerations and travel into the configuration file, wire, and test. [Migrating from GRBL](/from-grbl) shows where each setting goes. Careful with [G28](/g28) in old jobs, it depends on the mode.

## Beyond routers

The same board drives a laser, a 3D printer with heaters and extruders, a pick and place machine or a delta robot. If your workshop has several machines, you learn one system.

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/49-laser-control.svg" alt="Laser power during a move" loading="lazy"><figcaption>The laser fires during cutting moves, with the power you ask for.</figcaption></figure>
<figure class="lp-f"><img src="/images/landing-pages/delta-geometry.png" alt="Delta printer geometry" loading="lazy"><figcaption>Linear deltas are built in.</figcaption></figure>
</div>

{:/nomarkdown}

## Settings you can read

Instead of remembering what a numbered setting does, you read a line with a name on it, and write a comment next to it about why you chose that value.

## Add things without running out

A [handwheel](/mpg), a [button box](/button-box), coolant, dust extraction, a probe and a tool setter can live on the same board. Two motors on one axis can align themselves.

## The network

Open a network shell to your machine, or drop files on it with FTP. A machine in a dusty shed doesn't need a computer next to it any more.

## Go back if you like

Nothing locks you in. Your G-code is still G-code.

## What Smoothie can do that you may be missing

* Run linear deltas, rotary deltas, SCARA and CoreXY, chosen in the configuration
* Control heaters with PID, if your machine ever grows an extruder or a heated chamber
* Probe grids to follow an uneven surface
* Run canned drilling cycles
* Tie any spare output to a G-code of your choice

## One evening to find out

Keep your old board in a drawer. Wire the Smoothieboard, copy your numbers across, home the machine and run an air cut of a job you know well.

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
Start with [migrating from GRBL](/from-grbl).

Not sure it fits your machine ? [Ask the community](/community), and bring the details of your motors, drivers and power supplies.

<!-- ext-boards -->

## Extension boards : more than 150 of them

When your machine outgrows its first controller, you add a board instead of starting over.

We have **more than 150 extension boards**, each with its own page which tells you what it does and how it connects. Some are new designs which haven't been built or tested yet, and some are older ones : read the board's page before you order or build it.

{::nomarkdown}
<figure class="lp-f lp-wired"><a href="/extensions/external-step-dir-signal-breakout"><img src="/images/landing-pages/ext-wired-stepdir.webp" alt="Wiring drawing : a v2 Prime connected to the external step and direction breakout with one cable" loading="lazy"></a><figcaption>The external step/direction breakout on a v2 Prime : one cable, and you have three axes for your big external drivers.</figcaption></figure>
<div class="lp-cards">
<a class="lp-card" href="/extensions/laser-psu-adapter-board"><img src="https://assets.smoothieware.org/images/extensions/laser-psu-adapter-board/directory-top-3a707211.webp" alt="Laser PSU adapter board, top view drawing" loading="lazy"><strong>Laser PSU adapter board</strong><span>This control adapter combines a CO2 laser PSU PWM/TTL interface with four separately observable protection-loop inputs.</span></a>
<a class="lp-card" href="/extensions/analog-spindle-control-breakout"><img src="https://assets.smoothieware.org/images/extensions/analog-spindle-control-breakout/directory-top-47012d31.webp" alt="Analog spindle control breakout (Bouni), top view drawing" loading="lazy"><strong>Analog spindle control breakout (Bouni)</strong><span>Converts a controller PWM signal into an analog speed command and provides separate run control.</span></a>
<a class="lp-card" href="/extensions/single-channel-large-mosfet-output"><img src="https://assets.smoothieware.org/images/extensions/single-channel-large-mosfet-output/directory-top-4b64cf35.webp" alt="Single-Channel Large Mosfet output, top view drawing" loading="lazy"><strong>Single-Channel Large Mosfet output</strong><span>A low-side DC switch that drives one separately powered load such as a heater or fan bank.</span></a>
<a class="lp-card" href="/extensions/endstop-inputs-basic"><img src="https://assets.smoothieware.org/images/extensions/endstop-inputs-basic/directory-top-7741ae4d.webp" alt="Endstop inputs (basic), top view drawing" loading="lazy"><strong>Endstop inputs (basic)</strong><span>Connects seven switches to one controller cable, each with its own light and filter.</span></a>
<a class="lp-card" href="/extensions/rotary-encoder-handwheel-interface"><img src="https://assets.smoothieware.org/images/extensions/rotary-encoder-handwheel-interface/directory-top-643cbac8.webp" alt="Handwheel encoder interface, top view drawing" loading="lazy"><strong>Handwheel encoder interface</strong><span>Connects a 5 V jogging handwheel or encoder to the controller.</span></a>
</div>
<p class="lp-buy"><a href="/extension-boards">See the full list of extension boards</a></p>
{:/nomarkdown}
