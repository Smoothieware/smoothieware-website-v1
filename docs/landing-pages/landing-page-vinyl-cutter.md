---
permalink: /landing-page-vinyl-cutter
title: "Retrofitting a vinyl cutter"
---

{::nomarkdown}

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

{:/nomarkdown}

{::nomarkdown}

<p class="lp-lead">A vinyl cutter with a dead or locked down controller often still has very good mechanics. Give it a board that you control.</p>

{:/nomarkdown}

{::nomarkdown}

<div class="lp-buy"><a href="https://www.robosprout.com/product-category/smoothieboards/">Get a Smoothieboard v2</a><a href="/community">Ask the community</a></div>

{:/nomarkdown}

{::nomarkdown}

<figure class="lp-f"><img src="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" alt="Smoothieboard v2 Prime seen from above" loading="lazy"><figcaption>Smoothieboard v2 Prime.</figcaption></figure>

{:/nomarkdown}

## Save a good machine from the skip

Rollers, rails, carriage and motors can last for decades. The controller, the drivers on the old computer and the cutting software that came with it often don't. A new board, and the machine works again.

## What Smoothie brings

* Standard G-code over USB or Ethernet, no proprietary driver to hunt for
* Jobs on the SD card
* Speed, acceleration and cornering set in a text file, to suit your blade and material
* Open firmware and hardware, so this controller will not be abandoned on you

## Motors

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/smoothieboard-v2-stepper-wiring.png" alt="Stepper motor wired to a v2 Prime" loading="lazy"><figcaption>Plug a motor in, and the on-board driver does the rest.</figcaption></figure>

{:/nomarkdown}

If your cutter uses stepper motors, the Prime's own drivers will most probably run them. For servo motors with their own step and direction drives, use the v2 Core.

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/smoothieboard-v2-core-6-axis-breakout-cutout.webp" alt="A v2 Core connected to the 6 axis breakout with ribbon cables" loading="lazy"><figcaption>A v2 Core and the 6 axis breakout, for six external drivers.</figcaption></figure>

{:/nomarkdown}

## The blade

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/smoothieboard-v2-mosfet-map.png" alt="The power outputs of a v2 Prime" loading="lazy"><figcaption>The power outputs of a v2 Prime, for blades, solenoids, fans, heaters and so on.</figcaption></figure>

{:/nomarkdown}

Solenoid, servo or a small Z motor : drive it from a power output, a PWM signal or a motor driver, and map it to G-codes with the [Switch module](/switch).

Smoothie does not do drag knife offset compensation by itself, so look for it in the software that makes your G-code, and test on a small shape first.

## Make it do more

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/recovered/20161206_smoothie_wiring.jpg" alt="Crimping tool and connectors" loading="lazy"><figcaption>Retrofitting is mostly this, and it is pretty relaxing.</figcaption></figure>
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/16-g54-work-offset.svg" alt="G54 work coordinate system" loading="lazy"><figcaption>Put a work origin on each of your fixtures, and switch between them with one G-code.</figcaption></figure>
</div>

{:/nomarkdown}

Once it moves, it is a plotter too. Put a pen in the holder, draw with it, make a jig for labels. Nine expansion headers are there for the camera light, the buttons or the sensor you will want later.

## Is your cutter a good candidate ?

It most probably is if the rollers still grip, the carriage slides freely, and you can find out what kind of motors it has. Stepper motors are the easy case. Plain DC motors with encoders need drives that accept step and direction signals, or new motors.

## Registration and jigs

Work origins let you put a sheet in a jig and start from the same corner each time. Jog to a printed mark with your host software, set the origin there, and cut around your print.

## Standalone in the shop

Drop the file on the SD card over the network, walk to the cutter, load the vinyl and start.

## What it costs to try

One board, a few connectors and an evening or two. If you later turn the frame into a small laser engraver or a plotter, the same board does that too.

## Where your G-code comes from

Cutting software made for vinyl often only talks to its own controller. With Smoothie you want a program that writes G-code from vector drawings, and there are several routes through CAM software and drawing tool plugins. Pick one, and set the commands it uses for blade up and blade down to match your configuration.

## Tune the feel

Blade work is about speed in corners, acceleration and how fast the blade drops. Each of these is a value you can change and try again, until small letters come out crisp.

## Machines like yours

Plotters, drawing robots, foam cutters and pen machines are all close cousins. Smoothie has driven stranger things.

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
Useful pages : [stepper motors](/stepper-motors), [endstops](/guide-endstops) and the [Switch module](/switch).

Not sure it fits your machine ? [Ask the community](/community), and bring the details of your motors, drivers and power supplies.

<!-- ext-boards -->

## Extension boards : more than 150 of them

A solenoid or a servo for the blade, external drivers for a big gantry : here are boards which help.

We have **more than 150 extension boards**, each with its own page which tells you what it does and how it connects. Some are new designs which haven't been built or tested yet, and some are older ones : read the board's page before you order or build it.

{::nomarkdown}
<figure class="lp-f lp-wired"><a href="/extensions/external-step-dir-signal-breakout"><img src="/images/landing-pages/ext-wired-stepdir.webp" alt="Wiring drawing : a v2 Prime connected to the external step and direction breakout with one cable" loading="lazy"></a><figcaption>The external step/direction breakout on a v2 Prime : one cable, and you have three axes for your big external drivers.</figcaption></figure>
<div class="lp-cards">
<a class="lp-card" href="/extensions/general-purpose-output-servo-board"><img src="https://assets.smoothieware.org/images/extensions/general-purpose-output-servo-board/directory-top-3d371596.webp" alt="Additional general purpose outputs breakout / Servo board, top view drawing" loading="lazy"><strong>Additional general purpose outputs breakout / Servo board</strong><span>Seven UCC27524A-driven output channels present Ground/Power/Signal connectors for compatible external logic loads or servos.</span></a>
<a class="lp-card" href="/extensions/single-channel-small-mosfet-advanced-output"><img src="https://assets.smoothieware.org/images/extensions/single-channel-small-mosfet-advanced-output/directory-top-938368aa.webp" alt="Single-Channel Small MOSFET advanced output, top view drawing" loading="lazy"><strong>Single-Channel Small MOSFET advanced output</strong><span>A low-side DC load switch.</span></a>
<a class="lp-card" href="/extensions/endstop-inputs-basic"><img src="https://assets.smoothieware.org/images/extensions/endstop-inputs-basic/directory-top-7741ae4d.webp" alt="Endstop inputs (basic), top view drawing" loading="lazy"><strong>Endstop inputs (basic)</strong><span>Connects seven switches to one controller cable, each with its own light and filter.</span></a>
<a class="lp-card" href="/extensions/hall-endstop-breakout"><img src="https://assets.smoothieware.org/images/extensions/hall-endstop-breakout/directory-top-239582b2.webp" alt="Hall endstop breakout, top view drawing" loading="lazy"><strong>Hall endstop breakout</strong><span>A magnetic endstop using a DRV5033AJ omnipolar Hall sensor and transistor interface for a host-biased digital output.</span></a>
<a class="lp-card" href="/extensions/rotary-encoder-handwheel-interface"><img src="https://assets.smoothieware.org/images/extensions/rotary-encoder-handwheel-interface/directory-top-643cbac8.webp" alt="Handwheel encoder interface, top view drawing" loading="lazy"><strong>Handwheel encoder interface</strong><span>Connects a 5 V jogging handwheel or encoder to the controller.</span></a>
</div>
<p class="lp-buy"><a href="/extension-boards">See the full list of extension boards</a></p>
{:/nomarkdown}
