---
permalink: /landing-page-3d-printer
title: "Smoothie on a 3D printer"
---

{::nomarkdown}

<span id="done-with-marlin-recompilation-switch-to-smoothieboard"></span>
<span id="8-bit-board-holding-your-printer-back"></span>
<span id="common-frustrations-with-8-bit-boards"></span>
<span id="32-bit-power-with-reprap-simplicity"></span>
<span id="what-changes-with-smoothieboard"></span>
<span id="printer-architecture-support"></span>
<span id="smoothie-vs-marlin-the-comparison"></span>
<span id="not-klipper-not-marlin---just-smoothie"></span>
<span id="multi-material--advanced-features"></span>
<span id="configuration-example-see-how-easy-it-is"></span>
<span id="software-compatibility"></span>
<span id="works-with-your-favorite-tools"></span>
<span id="frequently-asked-questions"></span>
<span id="ready-to-upgrade-your-3d-printer"></span>
<span id="smoothieboard-v2-prime---200"></span>

{:/nomarkdown}

{::nomarkdown}

<p class="lp-lead">Smoothieboard v2 is a 3D printer board you can keep through all of your future ideas : new kinematics, bigger motors, more extruders, a bigger bed. You change a text file, and carry on printing.</p>

{:/nomarkdown}

{::nomarkdown}

<div class="lp-buy"><a href="https://www.robosprout.com/product-category/smoothieboards/">Get a Smoothieboard v2</a><a href="/community">Ask the community</a></div>

{:/nomarkdown}

{::nomarkdown}

<figure class="lp-f"><img src="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" alt="Smoothieboard v2 Prime seen from above" loading="lazy"><figcaption>Smoothieboard v2 Prime.</figcaption></figure>

{:/nomarkdown}

## Tune without recompiling

Probably the machine for which Smoothie is most used, due to Smoothie's roots in the RepRap project, 3D printers are fairly simple to Smoothiefy.

Tuning a new printer means changing the same few values over and over. With Smoothie you edit the value on the SD card and reset, which makes for a much nicer evening.

## Any shape of printer

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="/images/landing-pages/delta-geometry.png" alt="Delta printer geometry" loading="lazy"><figcaption>Linear deltas are built in.</figcaption></figure>
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/32-delta-grid.svg" alt="Delta bed grid probing" loading="lazy"><figcaption>Grid leveling on a delta : probe the bed, and Smoothie follows its shape.</figcaption></figure>
</div>

{:/nomarkdown}

Cartesian, CoreXY and H-Bot, CoreXZ, linear delta, rotary delta and SCARA are all built into the firmware. Pick one in your configuration file, give it your dimensions, and the board does the math.

Warped bed ? Delta that is not quite perfect ? Add a probe, and use grid leveling, three point leveling or delta calibration.

## Motors

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/smoothieboard-v2-stepper-wiring.png" alt="Stepper motor wired to a v2 Prime" loading="lazy"><figcaption>Plug a motor in, and the on-board driver does the rest.</figcaption></figure>

{:/nomarkdown}

The Prime's four drivers go down to 1/256 microstepping, and you set the motor current in the configuration, no tiny potentiometer to turn with a tiny screwdriver.

The TMC2590 version feeds big motors straight from the board, which is a nice thing to have on a large format printer. Need more motors ? Use the expansion headers and external drivers.

## Heaters and temperatures

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/smoothieboard-v2-heating-example.png" alt="Heated bed and hot end wired to a v2 Prime" loading="lazy"><figcaption>A heated bed and a hot end, straight into the board.</figcaption></figure>

{:/nomarkdown}

The bed gets its own doubled power output, there are separate outputs for hotends and fans, and the thermistor inputs are buffered. PID autotune finds your heater settings for you. Running hotter ? MAX31855 thermocouples are supported, and SSR outputs can drive a mains bed through a solid state relay.

## More than one extruder

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/46-extruder-path.svg" alt="Filament path of an extruder" loading="lazy"><figcaption>From the spool to the nozzle.</figcaption></figure>
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/48-extruder-options.svg" alt="Extruder arrangements" loading="lazy"><figcaption>Direct, Bowden, one or several : Smoothie drives them.</figcaption></figure>
</div>

{:/nomarkdown}

Define your extruders and temperature controllers in the configuration, and switch tools from your G-code. A [filament detector](/filament-detector) can catch a spool that jams or runs out.

## Use the software you like
Your slicer makes G-code, Smoothie reads G-code. Print from the SD card, or drive the printer from a host. Pronterface and [OctoPrint](/octoprint) should work.

## Pause, change, resume

Filament ran out, or you want a color change halfway up ? Suspend the print, do your thing, and resume. You decide in the configuration which G-codes run around that pause, and whether the heaters stay on.

## Your own buttons and outputs

Case lights, a part cooling fan, an enclosure heater, a relay that turns the whole printer off : the [Switch module](/switch) ties an output to G-codes you choose. A temperature switch can start a fan by itself when something gets warm.

A [kill button](/killbutton) stops everything when the first layer goes very wrong.

## One board for the next printer too

Say you start with a small cartesian printer. Next year you build a big CoreXY, or a delta because deltas are mesmerizing. The board moves over, you write a new configuration file, and everything you learned still applies.

## A board for big printers

Large printers are where a good board shows. Long axes want motors with some torque, a large bed wants real power switching, and a print that lasts two days wants to run from the SD card, not from a laptop. A second Z motor can be slaved to the first, with each side aligned against its own switch.

## Watch it from your desk

Plug the printer into your network, and you can send files and commands to it from another room. A set of position displays, a button box next to the machine or a handwheel can be added later, when you decide you want them.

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
Ready to wire ? The [3D printer guide](/3d-printer-guide) takes you from a bare board to a first print.

Not sure it fits your machine ? [Ask the community](/community), and bring the details of your motors, drivers and power supplies.

<!-- ext-boards -->

## Extension boards : more than 150 of them

More extruders, a bigger bed, hotter hotends : plug in the board that does it.

We have **more than 150 extension boards**, each with its own page which tells you what it does and how it connects. Some are new designs which haven't been built or tested yet, and some are older ones : read the board's page before you order or build it.

{::nomarkdown}
<figure class="lp-f lp-wired"><a href="/extensions/three-channel-a5984-stepper-driver"><img src="/images/landing-pages/ext-wired-stepper.webp" alt="Wiring drawing : a v2 Prime connected to the three channel stepper driver board and three motors" loading="lazy"></a><figcaption>Three more motors on a v2 Prime, with the three channel stepper driver board and one ribbon cable.</figcaption></figure>
<div class="lp-cards">
<a class="lp-card" href="/extensions/single-channel-large-mosfet-output"><img src="https://assets.smoothieware.org/images/extensions/single-channel-large-mosfet-output/directory-top-4b64cf35.webp" alt="Single-Channel Large Mosfet output, top view drawing" loading="lazy"><strong>Single-Channel Large Mosfet output</strong><span>A low-side DC switch that drives one separately powered load such as a heater or fan bank.</span></a>
<a class="lp-card" href="/extensions/single-channel-small-mosfet-advanced-output"><img src="https://assets.smoothieware.org/images/extensions/single-channel-small-mosfet-advanced-output/directory-top-938368aa.webp" alt="Single-Channel Small MOSFET advanced output, top view drawing" loading="lazy"><strong>Single-Channel Small MOSFET advanced output</strong><span>A low-side DC load switch.</span></a>
<a class="lp-card" href="/extensions/spi-thermocouple-breakout"><img src="https://assets.smoothieware.org/images/extensions/spi-thermocouple-breakout/directory-top-5fcc936e.webp" alt="SPI Thermocouple breakout, top view drawing" loading="lazy"><strong>SPI Thermocouple breakout</strong><span>Connects a thermocouple to a MAX31856 converter.</span></a>
<a class="lp-card" href="/extensions/spi-pt100-amplifier-board"><img src="https://assets.smoothieware.org/images/extensions/spi-pt100-amplifier-board/directory-top-d22212ae.webp" alt="SPI PT100 amplifier board, top view drawing" loading="lazy"><strong>SPI PT100 amplifier board</strong><span>This board reads one PT100 resistance with a MAX31865 SPI converter.</span></a>
<a class="lp-card" href="/extensions/filament-encoder-board"><img src="https://assets.smoothieware.org/images/extensions/filament-encoder-board/directory-top-e7a474bf.webp" alt="Filament encoder board, top view drawing" loading="lazy"><strong>Filament encoder board</strong><span>A magnetic-encoder interface for monitoring filament motion.</span></a>
<a class="lp-card" href="/extensions/universal-panel-adapter"><img src="https://assets.smoothieware.org/images/extensions/universal-panel-adapter/directory-top-26eb10d9.webp" alt="Universal panel adapter, top view drawing" loading="lazy"><strong>Universal panel adapter</strong><span>Connects legacy LCD and encoder panels through a local ATmega328P.</span></a>
</div>
<p class="lp-buy"><a href="/extension-boards">See the full list of extension boards</a></p>
{:/nomarkdown}
