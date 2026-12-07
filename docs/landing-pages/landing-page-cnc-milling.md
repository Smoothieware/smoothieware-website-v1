---
permalink: /landing-page-cnc-milling
title: "CNC milling with Smoothie"
---

{::nomarkdown}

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

{:/nomarkdown}

{::nomarkdown}

<p class="lp-lead">CAM on your computer, chips on the floor, and a controller in between that just does its job.</p>

{:/nomarkdown}

{::nomarkdown}

<div class="lp-buy"><a href="https://www.robosprout.com/product-category/smoothieboards/">Get a Smoothieboard v2</a><a href="/community">Ask the community</a></div>

{:/nomarkdown}

{::nomarkdown}

<figure class="lp-f"><img src="https://assets.smoothieware.org/images/software-screenshots/bCNC.png" alt="bCNC showing a PCB toolpath" loading="lazy"><figcaption>bCNC, with a PCB loaded</figcaption></figure>

{:/nomarkdown}

## Your toolchain keeps working

Smoothie reads standard G-code. Use the CAM you know ( there are [notes for Fusion 360](/fusion360) ), and the sender you like. In [GRBL mode](/grbl-mode), senders made for GRBL, such as Candle, bCNC and Universal G-code Sender, should work with it.

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/software-screenshots/ugs-platform-1-of-7.png" alt="Universal G-code Sender" loading="lazy"><figcaption>Universal G-code Sender</figcaption></figure>
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/software-screenshots/candle.png" alt="Candle sender" loading="lazy"><figcaption>Candle</figcaption></figure>
</div>

{:/nomarkdown}

## Or no computer at all

Send the file to the SD card over Ethernet and let the board play it. Long 3D surfacing jobs don't care about your laptop going to sleep.

## Fast through short segments
3D toolpaths are made of many very short segments. Smoothie looks ahead through them, and slows down only as much as each change of direction asks for. You decide how aggressive that is with one setting.

## Stay in control of the cut

* Change the feed rate while cutting with the speed override
* [Feed hold](/feed-hold) to stop and look, cycle start to carry on
* Suspend a job from the SD card, and resume it
* Jog with a real [handwheel](/mpg)

## Zero in quickly

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/16-g54-work-offset.svg" alt="G54 work coordinate system" loading="lazy"><figcaption>Put a work origin on each of your fixtures, and switch between them with one G-code.</figcaption></figure>
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/15-g30-probe-cycle.svg" alt="Probe cycle" loading="lazy"><figcaption>Let the machine find the surface for you.</figcaption></figure>
</div>

{:/nomarkdown}

Keep several work origins, and let a probe or a touch plate find them.

## Repeat yourself less

Put your routines on a [button box](/button-box), or write [subroutines](/subroutines) in G-code ( a limited set for now ). Tool change positions, warm up moves and probing sequences become one button.

## Long jobs

A relief carving can run for many hours. Put the file on the SD card, start it, and check on its progress from the console. If a bit starts to sound wrong, suspend the job, change it, probe the new tool length and carry on.

## Drilling

Canned drilling cycles are part of the firmware, so a board full of holes is a short program, and pecking through thick stock doesn't need a thousand lines from your CAM.

## Inches, millimeters, arcs

Switch units with G20 and G21, cut true arcs with G2 and G3 in any of the three planes, and keep using the G-code habits you already have.

## Try things

Want to know whether your router can take a higher acceleration ? Change it with a G-code, run a test cut, and put the value you like in the configuration file afterwards.

## Wood, plastic, aluminium, copper

A router cutting signs wants speed. A small mill in aluminium wants steady, modest moves. A PCB wants height probing and a very light touch. All three are a matter of settings and CAM, on the same controller.

## Height maps for PCBs

Copper clad board is never quite flat. Probe a grid over it, and let Smoothie follow the surface while it engraves the traces, so you don't cut through on one side and miss on the other.

## Tool changes

Park the spindle at a position you like, swap the bit, touch off, and resume. Put the whole routine on a button or in a subroutine, and your hands learn it quickly.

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
New to setting up a mill ? Start with the [CNC mill guide](/cnc-mill-guide).

Not sure it fits your machine ? [Ask the community](/community), and bring the details of your motors, drivers and power supplies.

<!-- ext-boards -->

## Extension boards : more than 150 of them

Add a panel, a handwheel or better spindle control as your milling gets more serious.

We have **more than 150 extension boards**, each with its own page which tells you what it does and how it connects. Some are new designs which haven't been built or tested yet, and some are older ones : read the board's page before you order or build it.

{::nomarkdown}
<figure class="lp-f lp-wired"><a href="/extensions/tm1638-spindle-panel"><img src="/images/landing-pages/ext-wired-panel.webp" alt="Wiring drawing : a v2 Prime connected to the TM1638 spindle panel with one ribbon cable" loading="lazy"></a><figcaption>The TM1638 spindle panel, with its digits and eight keys, on a v2 Prime.</figcaption></figure>
<div class="lp-cards">
<a class="lp-card" href="/extensions/rs485-spindle-control-breakout"><img src="/images/extensions/rs485-spindle-control-breakout/directory-top-8bcf2f80.webp" alt="RS485/SPINDLE CONTROL BREAKOUT (bouni), top view drawing" loading="lazy"><strong>RS485/SPINDLE CONTROL BREAKOUT (bouni)</strong><span>Provides an isolated RS-485 connection between a controller and a compatible drive.</span></a>
<a class="lp-card" href="/extensions/analog-spindle-control-breakout"><img src="https://assets.smoothieware.org/images/extensions/analog-spindle-control-breakout/directory-top-47012d31.webp" alt="Analog spindle control breakout (Bouni), top view drawing" loading="lazy"><strong>Analog spindle control breakout (Bouni)</strong><span>Converts a controller PWM signal into an analog speed command and provides separate run control.</span></a>
<a class="lp-card" href="/extensions/endstop-and-probe-inputs-advanced"><img src="https://assets.smoothieware.org/images/extensions/endstop-and-probe-inputs-advanced/directory-top-de7669f4.webp" alt="Endstop and probe inputs (advanced), top view drawing" loading="lazy"><strong>Endstop and probe inputs (advanced)</strong><span>This board brings six ordinary endstop inputs and a separate positive-voltage probe input to one Gadgeteer connector.</span></a>
<a class="lp-card" href="/extensions/rotary-encoder-handwheel-interface"><img src="https://assets.smoothieware.org/images/extensions/rotary-encoder-handwheel-interface/directory-top-643cbac8.webp" alt="Handwheel encoder interface, top view drawing" loading="lazy"><strong>Handwheel encoder interface</strong><span>Connects a 5 V jogging handwheel or encoder to the controller.</span></a>
<a class="lp-card" href="/extensions/seven-channel-ac-mechanical-relay"><img src="https://assets.smoothieware.org/images/extensions/seven-channel-ac-mechanical-relay/directory-top-6ac4d38e.webp" alt="Seven-channel AC mechanical relay, top view drawing" loading="lazy"><strong>Seven-channel AC mechanical relay</strong><span>Seven SPDT relay channels with optocoupler inputs and a shared coil driver.</span></a>
</div>
<p class="lp-buy"><a href="/extension-boards">See the full list of extension boards</a></p>
{:/nomarkdown}
