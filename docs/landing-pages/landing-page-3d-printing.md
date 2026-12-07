---
permalink: /landing-page-3d-printing
title: "3D printing with Smoothie"
---

{::nomarkdown}

<span id="32-bit-3d-printing-fast-prints-smooth-motion"></span>
<span id="is-your-8-bit-board-holding-your-printer-back"></span>
<span id="32-bit-power-with-reprap-simplicity"></span>
<span id="what-changes"></span>
<span id="works-with-hundreds-of-3d-printer-models"></span>
<span id="cartesian-prusa-style---100-models-compatible"></span>
<span id="corexy---50-models-compatible"></span>
<span id="delta---30-models-compatible"></span>
<span id="scara-and-other-kinematics---20-models-compatible"></span>
<span id="legacy-and-discontinued-models-refurbishment-target"></span>
<span id="smoothie-vs-marlin-whats-different"></span>
<span id="example-changing-stepsmm"></span>
<span id="not-klipper-not-marlin---just-smoothie"></span>
<span id="vs-klipper"></span>
<span id="when-to-choose-smoothie-over-klipper"></span>
<span id="when-to-choose-klipper"></span>
<span id="expand-your-printers-capabilities"></span>
<span id="multi-material-printing"></span>
<span id="chamber-control"></span>
<span id="filament-management"></span>
<span id="advanced-sensors"></span>
<span id="see-how-easy-configuration-really-is"></span>
<span id="smoothie-configtxt-example"></span>
<span id="proven-in-the-reprap-community"></span>
<span id="community-builds"></span>
<span id="testimonials"></span>
<span id="works-with-your-favorite-slicer"></span>
<span id="fully-compatible"></span>
<span id="host-software"></span>
<span id="3d-printer-upgrade-questions"></span>
<span id="upgrade-your-3d-printer-to-32-bit"></span>
<span id="smoothieboard-v2-prime---200"></span>
<span id="3d-printing-resources-free"></span>
<span id="where-to-buy"></span>
<span id="upgrade-your-3d-printer-to-32-bit-1"></span>

{:/nomarkdown}

{::nomarkdown}

<p class="lp-lead">Smoothieboard v2 runs your printer from one open board, and you set it up in a text file.</p>

{:/nomarkdown}

{::nomarkdown}

<div class="lp-buy"><a href="https://www.robosprout.com/product-category/smoothieboards/">Get a Smoothieboard v2</a><a href="/community">Ask the community</a></div>

{:/nomarkdown}

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/prime-2590.png" alt="Top view of the TMC2590 version of the v2 Prime" loading="lazy"><figcaption>The TMC2590 version, with screw terminals for the motors.</figcaption></figure>

{:/nomarkdown}

## From idea to object

On a typical printer with a Smoothieboard, a print goes like this :

* Slice your model with the slicer you already like
* Put the file on the board, over the network, USB or on the SD card
* Start it
* Watch your machine print, and be happy

## Smooth motion
Curved models turn into thousands of tiny moves. The 480 MHz processor reads ahead through them and plans speed through the corners, and the drivers can microstep down to 1/256, so your motors move in very fine increments.

Acceleration, maximum speeds and how hard to take corners are all in your configuration, and many of them can be changed with a G-code while you experiment. Print too fast ? Slow the whole job down on the fly with a speed override.

## A first layer that sticks

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/32-delta-grid.svg" alt="Delta bed grid probing" loading="lazy"><figcaption>Grid leveling on a delta : probe the bed, and Smoothie follows its shape.</figcaption></figure>
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/15-g30-probe-cycle.svg" alt="Probe cycle" loading="lazy"><figcaption>Let the machine find the surface for you.</figcaption></figure>
</div>

{:/nomarkdown}

Probe the bed before a print, and let Smoothie adjust Z as the head moves. It saves a lot of paper-under-the-nozzle sessions.

## Stable temperatures

{::nomarkdown}

<figure class="lp-f"><img src="/images/landing-pages/smoothieboard-v2-thermistor-inputs.png" alt="Thermistors on a v2 Prime" loading="lazy"><figcaption>Thermistors plug into their own inputs.</figcaption></figure>

{:/nomarkdown}

Run PID autotune once for your hotend and bed, at the temperature you print at. Many common thermistors are already known to the firmware, you just name yours.


{::nomarkdown}

<sl-alert variant="danger" open><sl-icon slot="icon" name="exclamation-octagon"></sl-icon>Heaters can start fires, and fires will kill you. Never leave a new setup heating unattended.</sl-alert>

{:/nomarkdown}

## Experiment

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/46-extruder-path.svg" alt="Filament path of an extruder" loading="lazy"><figcaption>From the spool to the nozzle.</figcaption></figure>
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/learning-diagrams/48-extruder-options.svg" alt="Extruder arrangements" loading="lazy"><figcaption>Direct, Bowden, one or several : Smoothie drives them.</figcaption></figure>
</div>

{:/nomarkdown}

Pellet extruder, two colors, a printer arm of your own design ? People do this sort of thing with Smoothie. Wiring a new output is a few lines in a text file, and custom behaviour can be as simple as a G-code macro on a button.

## Your files, your machine

There is no account to create and no cloud to depend on. The machine works the same on the day your internet doesn't.

## When something goes wrong

Prints fail. What matters is how much it costs you. Suspend a print to clear a blob, then resume. Abort it cleanly. Put a [kill button](/killbutton) on the frame, and let a [filament detector](/filament-detector) keep an eye on the spool.

If a switch or a temperature misbehaves, you can ask the board what it sees from the console, which is a lot quicker than guessing.

## Settings that stay with the machine

Because steps per millimeter, acceleration, bed size and thermistor types live on the printer, your slicer only has to care about the plastic. Change computers, and the printer doesn't notice.

Keep a copy of your configuration file somewhere safe. If you ever break your setup, copy it back, reset, and you are where you were.

## Little comforts

Jog the head from your computer, or with a [handwheel](/mpg). Bind your filament change or bed leveling routine to a [button](/button-box). Turn the lights on with a G-code at the start of a print and off at the end.

## Materials

PLA on a cold afternoon, PETG on a warm bed, or something that wants a very hot nozzle : temperatures are set from your slicer, and the board holds them. Define the maximum temperature of each heater in the configuration, and Smoothie stops if it goes past it.

## Speed against quality

Slower for the model you will show people, faster for the bracket nobody will see. You can override the speed of a running print, change acceleration with a G-code, and find where your printer starts to ring. Then write down the numbers you like.

## Pick your board

### v2 Prime, $230

Four motor drivers on the board, power outputs for heaters and fans, and expansion headers for everything you will think of later. This is the one most people want.

It comes in two versions : TMC2660 for motors from about 1.2 to 2.2 A, and TMC2590 for bigger motors, up to about 4.6 A ( those drivers may want a heatsink or a fan ).

{::nomarkdown}

<div class="lp-row">
<figure class="lp-f"><img src="https://assets.smoothieware.org/images/extensions/equipment/smoothieboard-v2-prime-2660.webp" alt="Smoothieboard v2 Prime seen from above" loading="lazy"><figcaption>Smoothieboard v2 Prime.</figcaption></figure>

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
Already have the board on your bench ? The [3D printer guide](/3d-printer-guide) covers every step to a first print.

Not sure it fits your machine ? [Ask the community](/community), and bring the details of your motors, drivers and power supplies.

<!-- ext-boards -->

## Extension boards : more than 150 of them

Print hotter materials, watch your filament, switch your enclosure : there are boards for that.

We have **more than 150 extension boards**, each with its own page which tells you what it does and how it connects. Some are new designs which haven't been built or tested yet, and some are older ones : read the board's page before you order or build it.

{::nomarkdown}
<figure class="lp-f lp-wired"><a href="/extensions/spi-thermocouple-breakout"><img src="/images/landing-pages/ext-wired-thermocouple.webp" alt="Wiring drawing : a v2 Prime, the thermocouple board and a type K thermocouple, pin by pin" loading="lazy"></a><figcaption>The thermocouple board wired to a v2 Prime, pin by pin.</figcaption></figure>
<div class="lp-cards">
<a class="lp-card" href="/extensions/spi-pt100-amplifier-board"><img src="https://assets.smoothieware.org/images/extensions/spi-pt100-amplifier-board/directory-top-d22212ae.webp" alt="SPI PT100 amplifier board, top view drawing" loading="lazy"><strong>SPI PT100 amplifier board</strong><span>This board reads one PT100 resistance with a MAX31865 SPI converter.</span></a>
<a class="lp-card" href="/extensions/filament-encoder-board"><img src="https://assets.smoothieware.org/images/extensions/filament-encoder-board/directory-top-e7a474bf.webp" alt="Filament encoder board, top view drawing" loading="lazy"><strong>Filament encoder board</strong><span>A magnetic-encoder interface for monitoring filament motion.</span></a>
<a class="lp-card" href="/extensions/single-channel-large-mosfet-output"><img src="https://assets.smoothieware.org/images/extensions/single-channel-large-mosfet-output/directory-top-4b64cf35.webp" alt="Single-Channel Large Mosfet output, top view drawing" loading="lazy"><strong>Single-Channel Large Mosfet output</strong><span>A low-side DC switch that drives one separately powered load such as a heater or fan bank.</span></a>
<a class="lp-card" href="/extensions/single-channel-solid-state-relay-output"><img src="https://assets.smoothieware.org/images/extensions/single-channel-solid-state-relay-output/directory-top-bd337e23.webp" alt="Single-channel solid state relay output, top view drawing" loading="lazy"><strong>Single-channel solid state relay output</strong><span>One optically isolated mains switch with a triac, controlled by a 4.5–6 V signal.</span></a>
<a class="lp-card" href="/extensions/general-purpose-output-servo-board"><img src="https://assets.smoothieware.org/images/extensions/general-purpose-output-servo-board/directory-top-3d371596.webp" alt="Additional general purpose outputs breakout / Servo board, top view drawing" loading="lazy"><strong>Additional general purpose outputs breakout / Servo board</strong><span>Seven UCC27524A-driven output channels present Ground/Power/Signal connectors for compatible external logic loads or servos.</span></a>
<a class="lp-card" href="/extensions/three-channel-a5984-stepper-driver"><img src="https://assets.smoothieware.org/images/extensions/three-channel-a5984-stepper-driver/directory-top-06ebfe50.webp" alt="Three-channel A5984 stepper driver board, top view drawing" loading="lazy"><strong>Three-channel A5984 stepper driver board</strong><span>Drives three bipolar stepper motors from STEP and DIR, with individual current adjustment and a separate DC motor supply.</span></a>
</div>
<p class="lp-buy"><a href="/extension-boards">See the full list of extension boards</a></p>
{:/nomarkdown}
