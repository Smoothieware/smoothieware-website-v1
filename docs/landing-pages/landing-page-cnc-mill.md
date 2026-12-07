---
permalink: /landing-page-cnc-mill
title: "Smoothie on a CNC mill"
---

{::nomarkdown}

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

{:/nomarkdown}

{::nomarkdown}

<p class="lp-lead">That old mill with the dead controller, or the new router you are building : give it a modern brain, keep the iron.</p>

{:/nomarkdown}

{::nomarkdown}

<div class="lp-buy"><a href="https://www.robosprout.com/product-category/smoothieboards/">Get a Smoothieboard v2</a><a href="/community">Ask the community</a></div>

{:/nomarkdown}

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/smoothieboard-v2-core-6-axis-breakout-cutout.webp" alt="A v2 Core connected to the 6 axis breakout with ribbon cables" loading="lazy"><figcaption>A v2 Core and the 6 axis breakout, for six external drivers.</figcaption></figure>

{:/nomarkdown}

## Keep what is good

Although not as common as the Smoothiefied 3D printer, the CNC mill is fairly simple to Smoothiefy.

Lead screws, ball screws, a heavy frame, a good spindle : those age very well. The electronics usually don't. Replace them, and keep your motors and drives when they are still healthy.

## One board, tidy cabinet

{::nomarkdown}

<figure class="lp-f"><img src="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" alt="Smoothieboard v2 Prime seen from above" loading="lazy"><figcaption>Smoothieboard v2 Prime.</figcaption></figure>

{:/nomarkdown}

With a v2 Prime the motor drivers, the power outputs, the endstop inputs, the 5 V supply and the network port are all on one small board. That means fewer little modules, and fewer wires that can come loose.

With a v2 Core, you keep your big external drivers and get the same brain in front of them.

## Setup you can understand

Steps per millimeter, travel, speeds, accelerations, which pin does what : it's all in the configuration file, in words. Six months from now you will still be able to read it.

Invert an axis by changing one line. Move your coolant output to another pin by changing another.

## Work like a machinist

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/16-g54-work-offset.svg" alt="G54 work coordinate system" loading="lazy"><figcaption>Put a work origin on each of your fixtures, and switch between them with one G-code.</figcaption></figure>
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/15-g30-probe-cycle.svg" alt="Probe cycle" loading="lazy"><figcaption>Let the machine find the surface for you.</figcaption></figure>
</div>

{:/nomarkdown}

Home the machine, touch off your stock, store it in G54, and put a second vise in G55. Probe for the surface instead of squinting at a piece of paper.

## From PCBs to plywood

{::nomarkdown}

<figure class="lp-f"><img src="https://assets.smoothieware.org/images/software-screenshots/bCNC.png" alt="bCNC showing a PCB toolpath" loading="lazy"><figcaption>bCNC, with a PCB loaded</figcaption></figure>

{:/nomarkdown}

Engrave and route PCBs with height probing, cut wood and aluminium on a router, or drill a row of holes with canned cycles. Same board, different configuration file.

## And a lathe ?

Smoothie v2 has [spindle synchronized threading](/lathe) and an [electronic leadscrew](/els) in the works. They are still young, so try them with care, but they are fun.


{::nomarkdown}

<sl-alert variant="danger" open><sl-icon slot="icon" name="exclamation-octagon"></sl-icon>A spinning cutter does not care about your fingers. Wire an emergency stop that cuts power in hardware, keep it within reach, and wear eye protection.</sl-alert>

{:/nomarkdown}

## Bring your old motors

Steppers that are small enough run straight from the Prime. Big steppers and closed loop drives take step, direction and enable signals, so there is a good chance the expensive parts of your old cabinet can stay.

## Home it properly

Min and max inputs for X, Y and Z are on the board. Home every morning, store your fixture positions, save them with M500, and they come back after a power cut and a new homing.

## Squaring a gantry

On a router with two motors on one axis, each side can find its own switch, which squares the gantry for you instead of you pushing it against two blocks of wood.

## A pendant in your hand

Setting up a part is a hands on job. A [handwheel](/mpg) lets you creep up on an edge while looking at the tool, not at a screen.

## A weekend plan

A typical conversion goes like this :

* Take photos of the old cabinet, and label every wire
* Mount the board, and wire power
* Connect one motor, test it, then the others
* Add endstops and home the machine
* Add the spindle, coolant and probe, one at a time
* Cut something in foam or wood
* Be happy

## Share what you did

When it works, your configuration file describes the whole conversion. Post it, and the next person with the same mill saves a few evenings.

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
The [CNC mill guide](/cnc-mill-guide) walks you through power, motors, endstops, spindle and testing.

Not sure it fits your machine ? [Ask the community](/community), and bring the details of your motors, drivers and power supplies.

<!-- ext-boards -->

## Extension boards : more than 150 of them

Your mill has a spindle, switches, drivers and pumps. There are boards for each of them.

We have **more than 150 extension boards**, each with its own page which tells you what it does and how it connects. Some are new designs which haven't been built or tested yet, and some are older ones : read the board's page before you order or build it.

{::nomarkdown}
<figure class="lp-f lp-wired"><a href="/extensions/analog-spindle-control-breakout"><img src="/images/landing-pages/ext-wired-spindle.webp" alt="Wiring drawing : a v2 Prime and the analog spindle breakout on the bench with a supply and a voltmeter" loading="lazy"></a><figcaption>The analog spindle breakout wired to a v2 Prime for a bench test, before you connect your VFD.</figcaption></figure>
<div class="lp-cards">
<a class="lp-card" href="/extensions/external-step-dir-signal-breakout"><img src="https://assets.smoothieware.org/images/extensions/external-step-dir-signal-breakout/directory-top-4449b172.webp" alt="External STEP/DIR breakout with indicators, top view drawing" loading="lazy"><strong>External STEP/DIR breakout with indicators</strong><span>Routes three sets of external drive signals and shows both host supplies and the shared enable level.</span></a>
<a class="lp-card" href="/extensions/endstop-inputs-basic"><img src="https://assets.smoothieware.org/images/extensions/endstop-inputs-basic/directory-top-7741ae4d.webp" alt="Endstop inputs (basic), top view drawing" loading="lazy"><strong>Endstop inputs (basic)</strong><span>Connects seven switches to one controller cable, each with its own light and filter.</span></a>
<a class="lp-card" href="/extensions/rotary-encoder-handwheel-interface"><img src="https://assets.smoothieware.org/images/extensions/rotary-encoder-handwheel-interface/directory-top-643cbac8.webp" alt="Handwheel encoder interface, top view drawing" loading="lazy"><strong>Handwheel encoder interface</strong><span>Connects a 5 V jogging handwheel or encoder to the controller.</span></a>
<a class="lp-card" href="/extensions/tm1638-spindle-panel"><img src="https://assets.smoothieware.org/images/extensions/tm1638-spindle-panel/directory-top-67d720c4.webp" alt="TM1638 spindle panel, top view drawing" loading="lazy"><strong>TM1638 spindle panel</strong><span>An eight-digit display and eight-key Gadgeteer operator panel for the Smoothieware V2 electronic leadscrew.</span></a>
<a class="lp-card" href="/extensions/seven-channel-ac-mechanical-relay"><img src="https://assets.smoothieware.org/images/extensions/seven-channel-ac-mechanical-relay/directory-top-6ac4d38e.webp" alt="Seven-channel AC mechanical relay, top view drawing" loading="lazy"><strong>Seven-channel AC mechanical relay</strong><span>Seven SPDT relay channels with optocoupler inputs and a shared coil driver.</span></a>
</div>
<p class="lp-buy"><a href="/extension-boards">See the full list of extension boards</a></p>
{:/nomarkdown}
