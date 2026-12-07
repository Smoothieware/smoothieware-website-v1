---
title: "Pick and place"
permalink: /pick-and-place
redirect_from:
  - /pick-and-place-guide
  - /pick-and-place-guide.html
---

{::nomarkdown}
<span id="your-guide-to-installing-smoothieboard-in-a-pick-and-place-machine"></span>
{:/nomarkdown}

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/temporary/pick-place-machine-generic.jpg">
  <img src="https://assets.smoothieware.org/images/temporary/pick-place-machine-generic.jpg" alt="Pick and place icon" style="width: 100px; height: 100px; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

Pick and Place machines are specialized CNC machines that automate the placement of electronic components onto printed circuit boards (PCBs). A Pick and Place machine is essentially a very fast and precise CNC machine without a spindle, but with vacuum nozzles to pick up and place components. A pick-and-place machine moves a vacuum nozzle over a circuit board and sets components down where they go.

This is a step-by-step guide to connecting your board to the various components of the Pick and Place machine, configuring everything, from the beginning to actually placing components. This guide takes you from connecting your Smoothieboard to picking up and placing your first part.

This guide is a [community](/irc) effort, and this page is a Wiki. Please don't hesitate to [edit it](#_editpage) to fix mistakes and add information, any help is very welcome.

{::nomarkdown}
<a href="/images/smoothieboard-v1/smoothieboard-v1.svg">
  <img src="/images/smoothieboard-v1/smoothieboard-v1.svg" alt="Smoothieboard V1.0a component-side view" style="width: 500px; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

## Installation overview

On a typical Pick and Place machine setup, installing a Smoothieboard will mean you do the following things:

- Read all of the guide before you start, best way to avoid mistakes

- Install some [Software](software) to talk to your board

- Install the [Windows drivers](windows-drivers) if using that OS

- Connect your board via [USB](usb) and practice talking to it

- Take a look at the [configuration](configuring-smoothie)

- Upgrade your [firmware](flashing-smoothie-firmware) to the latest version if you feel like it

- Wire your power supply and provide it with power

- Wire the power supply to [Smoothieboard](smoothieboard)'s motor input

- Connect motors to the stepper motor driver outputs (X, Y, Z, and rotation axes)

- Edit your configuration to match your motors

- Test the motors, and admire your accomplishment for hours

- Connect [Endstops](endstops) to the endstop inputs

- Edit your configuration to match your endstops

- Test your endstops by homing the machine

- Connect your vacuum system (pump, solenoids, sensors)

- Configure and test vacuum sensing for component detection

- Configure and test vacuum control solenoids

- Connect and configure nozzle servos or Z-axis steppers

- Test pick and place operations with sample components

- Connect, configure and test any probes or cameras you may have

- Configure your OpenPNP software and calibrate the machine

- Run test pick and place jobs with low-value components

- Watch as the machine places components using your new Smoothieboard system

- Be happy

This guide will walk through everything you need to accomplish to successfully perform these steps.

At the end of this guide, you should have a fully working machine.

{% include _includes/chapter.md file="getting-started/unboxing-for-include.md" title="Unboxing" anchor="unboxing" %}

{% include _includes/chapter.md file="migration/migrating-for-include.md" title="Migrating to Smoothie" anchor="migrating-to-smoothie" %}

## Safety warnings

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Make sure you read this. Seriously. Not kidding. Do it. It's important.</strong>
  <ul>
    <li>Check the polarity of every power input, and check it again. Reversed polarity can damage or destroy all or part of your board. The 3.5mm and 5mm power connectors are inverted, so rely on the diagrams.</li>
    <li>Never connect or disconnect stepper motors while the board is powered.</li>
    <li>Keep anything metallic away from the board, a short will destroy it.</li>
    <li>Never put 12V or 24V into a 5V, endstop or thermistor input.</li>
    <li>If your machine has heaters, set up <a href="/temperaturecontrol#safety">the heater safety measures</a>. Fires will kill you if you don't.</li>
  </ul>
  Before you wire anything, read <a href="/warning">all the wiring safety warnings</a>.
</sl-alert>
{:/nomarkdown}

## Pick and Place firmware

Smoothie firmware tries to create a single firmware for all types of machines (you then adapt the firmware to your machine type by changing the configuration). However, for Pick and Place machines, we recommend using the special "CNC" build of the firmware, which includes a special CNC version of the [Panel](/panel) screens and gives better support for the precise positioning and fast movements typical of Pick and Place operations. You will find information on flashing the firmware at [getting-smoothie](/getting-smoothie).

On either version, check the [GRBL mode](/grbl-mode) setting before you set up your host software.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```markdown
grbl_mode true
```

This setting is enabled by default in the CNC firmware build, which means Smoothie interprets G-code as CNC G-code rather than 3D-printing G-code.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[general]
grbl_mode = true
```

GRBL mode is off by default. Add this to your config if your host expects it.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Including Temperature Control for Vacuum Sensors

If you are using vacuum sensors to detect component pickup, those sensors require you to use the [Temperature Control](/temperaturecontrol) module, which is not enabled by default in the CNC build (it's more typical of 3D printer builds, so the flash space for it would be wasted). On V1, you need to include it in your CNC build, so you will need to build your own firmware, which is very easy if you follow [this simple guide](/compiling-smoothie). Make sure you compile the "CNC build" (`make CNC=1`), not the normal/default build, this is explained in the simple guide.

Once you have compiled your own CNC build, you need to make one small modification so the next time you compile, it will include the module. There are two ways to make it so compilation will include this module, both methods are valid, the first one (user file creation) is preferred. Use one of the methods below.

On V2 Prime, the [pressure sensor board](/extensions/pressure-sensor) can supply an analog vacuum signal in the input's voltage range. The stock firmware has no pickup detection for it.

#### User file method

Just create a file named `src/default_excludes.mk` (that is, it is in the `src/` folder in your copy of Smoothie's source).

Inside of it, add these lines:

```bash
export CNC=1
export EXCLUDE_MODULES = tools/filamentdetector tools/scaracal tools/temperatureswitch tools/extruder
```

By default, the version of the second line that is present in the CNC build makefile contains `tools/temperaturecontrol`, so here we are removing that item so it's no longer excluded when compiling.

Now every time you compile your firmware, it will use the CNC build, and include the temperature-control module!

Simply do:

```bash
make clean
make
```

Use the resulting `.bin` file, and you're good to go!

#### Command line option

This method does not require creating a file, but it also means you have to remember to add this option to your command line **every time** you compile the firmware, so this is probably not the best method if you are a forgetful person.

In itself, it's very easy though. Instead of compiling your CNC build of the firmware with:

```bash
make clean
make CNC=1
```

You instead use:

```bash
make clean
make CNC=1 INCLUDE_MODULE=tools/temperaturecontrol
```

That's it! Now your firmware will compile with the temperature-control module included, and the resulting `.bin` file can be flashed to give you a CNC build with temperature-control support so you can read vacuum sensors through your ADCs.

Just remember to use the right command instead of the default one next time you update your firmware!

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  Thanks to wolfmanjm for both methods!
</sl-alert>
{:/nomarkdown}

{% include _includes/chapter.md file="hardware/power/logic-power-for-include.md" title="Logic Power Inputs" anchor="logic-power-inputs" %}

{% include _includes/chapter.md file="hardware/power/main-power-input-for-include.md" title="Main Power Input" %}

{% include _includes/chapter.md file="hardware/wiring/stepper-motors-for-include.md" title="Stepper Motors" anchor="stepper-motors" %}

{% include _includes/chapter.md file="modules/endstops-probes/guide-endstops-for-include.md" title="Endstops" anchor="endstops" %}

{::nomarkdown}
<span id="pick-and-place-tool-control-1"></span>
{:/nomarkdown}

Pick and Place machines use vacuum nozzles instead of spindles or lasers to manipulate components. This section covers how to configure and control the vacuum system, sensors, and nozzles.

{% include _includes/chapter.md file="machine-guides/other-machines/pick-and-place-control-for-include.md" title="Pick and Place Tool Control" anchor="pick-and-place-tool-control" %}

{% include _includes/chapter.md file="modules/endstops-probes/z-probe-guide-for-include.md" title="Z-Probe Guide" anchor="z-probe-guide" %}

## Panel guide {#panel-guide}

{::nomarkdown}
<span id="what-can-you-do-with-a-panel"></span>
<span id="supported-panel-types"></span>
<span id="reprapdiscount-glcd"></span>
<span id="viki2"></span>
<span id="reprapdiscount-full-graphic-smart-controller"></span>
<span id="universal-panel-adapter"></span>
<span id="getting-started-1"></span>
<span id="next-steps"></span>
<span id="alternative-touchscreen-control"></span>
<span id="related-documentation-1"></span>
{:/nomarkdown}

If you use the panel screens from the pick-and-place firmware, wire and set up the panel before trying to jog the machine. See the [panel guide](/panel-guide) for the supported panels and [wiring and settings](/panel).


## Appendixes

The appendixes cover the practical wiring work you may need along the way : 

* [Wiring](/general-appendixes#wiring)
* [Crimping connectors](/general-appendixes#crimping-connectors)
* [Soldering connectors](/general-appendixes#soldering-connectors)
* [Using two steppers motor on a single driver](/general-appendixes#using-two-steppers-motor-on-a-single-driver)
* [Doubling stepper motor drivers](/general-appendixes#doubling-stepper-motor-drivers)
* [External Stepper Drivers](/general-appendixes#external-stepper-drivers)
* [Solid State Relays](/general-appendixes#solid-state-relays)
* [Swapping stepper motor drivers](/general-appendixes#swapping-stepper-motor-drivers)
* [Which pins are which](/general-appendixes#which-pins-are-which)
* [Protecting a power input with a fuse](/general-appendixes#protecting-a-power-input-with-a-fuse)

### Pick and Place Specific Notes

Pick and Place machines typically require:

- Fast acceleration: configure your acceleration values higher than typical CNC machines for quick pick and place operations
- Precise positioning: make sure your steps per millimeter are accurately calibrated
- Multiple axes: many Pick and Place machines have 4+ axes (X, Y, Z, and rotation)
- Vision systems: most modern machines integrate cameras for component and fiducial recognition

Check the [steps per mm and acceleration](/motion-control) for each axis before you calibrate the cameras. A common setup has X and Y for travel, Z to raise and lower the nozzle, and an axis to turn the part.

### OpenPNP Integration

OpenPNP (Open Source Pick and Place) is the most common software used to control Pick and Place machines with Smoothieboard. For detailed OpenPNP configuration, see the [OpenPNP documentation](https://github.com/openpnp/openpnp/wiki).

Key integration points:

- Use GcodeDriver in OpenPNP
- Configure your axes in both Smoothie and OpenPNP
- Set up your vacuum sensing through M-codes
- Calibrate your cameras and nozzle offsets

In [OpenPnP](https://github.com/openpnp/openpnp/wiki), set up the GcodeDriver and match the axes to your Smoothie config. Tell the driver which commands [switch the vacuum and read the sensor](#pick-and-place-tool-control), then calibrate the cameras and nozzle offsets.

### Troubleshooting

If you run into trouble, something doesn't work as it should, head over to the [Troubleshooting](/troubleshooting) page for a list of common problems and means of diagnosis.

You can also contact the [Community](/irc) for help if you can't find an answer in the documentation.

#### Pick and Place Specific Issues

**Components not picking up:**
- Check vacuum pressure with sensors
- Verify solenoid is activating
- Ensure nozzle size matches component
- Check for air leaks in vacuum lines

**Placement accuracy issues:**
- Recalibrate steps per millimeter
- Check for mechanical backlash
- Verify vision system alignment
- Ensure proper homing and endstop configuration

**Speed issues:**
- Increase acceleration values in config (check the [acceleration and speed limits](/motion-control) before raising them)
- Verify motors have sufficient current
- Check for mechanical binding
- Ensure proper motor cooling

## Software

See the comprehensive [Software Compatibility List](/software) for all software that works with Smoothieware.
