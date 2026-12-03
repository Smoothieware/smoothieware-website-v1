---
permalink: /landing-page-grbl-alternative
title: "Switching from GRBL to Smoothie"
---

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

Smoothieboard v2 is a 32-bit board with 1MB of RAM, six axes and a text-file configuration. If you are hitting GRBL's limits on memory, axes or processing power, it keeps the open-source values and drops the 8-bit limitations. It is used by CNC operators who outgrew GRBL (older page claim, not counted).

Smoothieboard v2 Prime costs $200 (price as listed by the reseller, check the shop for the current one). It is sold by [Robosprout](https://www.robosprout.com), who ship worldwide.

- 1MB RAM, against the limited memory of an 8-bit board
- Native 6-axis support, against GRBL's focus on 3 axes
- Text-file configuration, no firmware recompilation
- Open-source firmware and OSHWA certified hardware

## You've pushed GRBL as far as it can go

### You're hitting these walls

- Out of memory: you can't load large G-code files from your CAM software
- Processor maxed out: complex curves cause stuttering or faceting
- 3-axis limit: you need a rotary or 5-axis machine and GRBL wasn't designed for it
- Firmware recompile: every configuration change needs a recompile and a reflash
- Arc tolerance issues: circles look like octagons
- No expansion: the Arduino is out of pins and you can't add features

**Sound familiar?** You have probably tried splitting G-code files manually, lowering the CAM resolution to fit in memory, hacking multi-axis support into GRBL, or living with sub-optimal results. There's a better way.

## Everything GRBL does, without the limitations

### Technical comparison

| Capability | GRBL (8-bit) | Smoothieboard v2 (32-bit) |
|------------|--------------|---------------------------|
| **Processor** | ATmega328 @ 16MHz | STM32H745 dual-core @ 400MHz |
| **Memory** | Limited 8-bit memory (2KB-32KB range) | 1MB Flash + 1MB RAM |
| **File Size** | ~1MB G-code max | 30MB+ G-code files |
| **Axes** | 3-axis (X,Y,Z) native | 6-axis (X,Y,Z,A,B,C) native |
| **Arc Quality** | Tolerance issues | Smooth, accurate arcs |
| **Configuration** | Recompile firmware | Text-file editing |
| **Connectivity** | USB only | Ethernet + USB |
| **Expansion GPIO** | Few pins left | 63 GPIO via 8 headers |
| **Lookahead** | Limited | Advanced planning |
| **Open Source** | Firmware only | OSHWA HW+FW (FR000021) |

### What this means in practice

- Run complex 3D surfacing that chokes GRBL
- Load huge CAM files without splitting
- Add 4th/5th rotary axes natively
- Change the configuration in seconds, not hours
- Network your machine, no USB cable limits
- Expand with sensors and tools using the abundant GPIO

## Easy transition for GRBL users

### You already know most of this

- Same G-code: standard RS274/NGC G-code
- Familiar commands: {::nomarkdown}<gcode>G0</gcode>{:/nomarkdown}, {::nomarkdown}<gcode>G1</gcode>{:/nomarkdown}, {::nomarkdown}<gcode>G2</gcode>{:/nomarkdown}, {::nomarkdown}<gcode>G3</gcode>{:/nomarkdown}, {::nomarkdown}<mcode>M3</mcode>{:/nomarkdown}, {::nomarkdown}<mcode>M5</mcode>{:/nomarkdown} and so on all work
- Compatible software: bCNC, CNCjs, Universal G-Code Sender
- Similar workflow: the same CAM, controller, machine process

### What's different

- Configuration is in a text file: open `config.txt`, edit, save, reboot. No compiling.
- More options: more axes, more features, more expansion
- Networking: you can use Ethernet (optional, USB still works)
- Better documentation: 250+ pages, against the GRBL wiki

### Migration time

- Wiring: 2-4 hours (similar to GRBL Arduino wiring)
- Configuration: 30-60 minutes (guided by the documentation)
- Learning curve: minimal if you know GRBL

### GRBL to Smoothie config translator

We provide a tool/guide to convert your GRBL `$$` settings to Smoothie config. [Migrating from GRBL](/from-grbl) shows which Smoothie setting corresponds to each GRBL `$$` setting.

## Need more than 3 axes

### Native 6-axis support

- X, Y, Z: the primary linear axes (like GRBL)
- **A**: rotary around X (4th axis)
- **B**: rotary around Y (5th axis)
- **C**: rotary around Z (6th axis)

### Use cases

- 4-axis rotary engraving
- 5-axis milling
- Custom kinematics (6DOF robots, etc.)
- Dual Y or dual Z setups (easy to configure)

### In GRBL world

Adding a 4th axis requires custom firmware builds, hacking existing pins, has limited support and a wonky configuration.

### In Smoothie world

Adding a 4th axis is two lines of configuration (see [6 axis](/6axis)):

```
delta_steps_per_mm     50      # Add A axis config
delta_max_rate         30000   # Set A axis speed
```

Done. Seriously.

## Use your existing CNC software

### Works with popular GRBL senders

- **bCNC**: full support, popular choice
- **CNCjs**: web-based control
- **Universal G-Code Sender (UGS)**: Java-based sender
- **Easel**: limited (web-based, GRBL-focused)
- **Any G-code sender**: standard G-code over USB or network
- **Smoopi**: a Raspberry Pi based touch interface created specifically for Smoothieboard ([GitHub](https://github.com/wolfmanjm/kivy-smoothie-host))

### CAM software integration

- **Fusion 360**: post-processor available
- **Vectric (VCarve, Aspire)**: standard G-code output works
- **Estlcam**: compatible
- **FreeCAD Path**: works great
- **FlatCAM**: PCB milling support

### You don't need to change your workflow

Same CAM, same sender, better controller.

## Still open-source, just more powerful

### OSHWA certified open hardware

- Certification: FR000021
- License: GPLv3 (firmware) and CERN-OHL (hardware)
- Design files: all on GitHub
- You can build it, modify it, sell it and fix it
- Community: 15 years of development, active contributors

### Unlike closed-source alternatives

- No vendor lock-in
- No proprietary formats
- No license fees
- Community-driven development
- Repairable hardware

### For GRBL users who value open-source

You get the same open ethos, with hardware that matches the ambition of your projects.

## Common questions from GRBL users

**Is Smoothie compatible with GRBL G-code?**
Yes. Standard G-code (RS274/NGC) works on both. If your CAM outputs GRBL G-code, it will work on Smoothie.

**Will my GRBL sender (bCNC, UGS) work with Smoothie?**
Yes. Most GRBL senders work fine with Smoothie. Some GRBL-specific features won't work, but the core functionality is there. See [GRBL mode](/grbl-mode).

**Can I use Fusion 360 / VCarve / etc. with Smoothie?**
Absolutely. Any CAM that outputs G-code works. Fusion 360 even has Smoothie post-processors.

**Do I need to relearn everything?**
No. If you know GRBL, you know most of Smoothie (the older page said 90%). The main difference is the text-file configuration instead of `$$` commands.

**What about `$$` settings from GRBL?**
Smoothie uses `config.txt` instead. [Migrating from GRBL](/from-grbl) shows the GRBL `$$` settings and their Smoothie equivalents.

**Is Smoothie harder to set up than GRBL?**
No. Wiring is similar. Configuration is arguably easier (a text file instead of recompiling). The documentation is more extensive.

**Why not just use GRBL-32?**
GRBL-32 exists but is less mature and less supported. Smoothie has 15 years of development, a larger community and more documentation.

**Can I go back to GRBL if I don't like it?**
Technically yes, since the wiring is similar, but the older page claimed that GRBL users who switch to Smoothie don't go back, because you won't want to give up the extra power.

## Ready to leave GRBL's limits behind

### Smoothieboard v2 Prime, $200

#### What you get

- STM32H745 dual-core 32-bit controller
- 1MB Flash + 1MB RAM (30x more than GRBL)
- Native 6-axis support
- Ethernet + USB connectivity
- 63 GPIO for expansion
- Pre-flashed firmware
- Comprehensive documentation

#### Resources for GRBL migrants

- [Migrating from GRBL](/from-grbl): GRBL `$$` settings and their Smoothie equivalents
- [bCNC setup](/bcnc)
- Universal G-Code Sender (UGS) setup guide (not written yet, as on the older page; senders in general are covered in [connecting to Smoothie](/connecting-smoothie))
- [6 axis](/6axis): multi-axis configuration examples
- Forum support for ex-GRBL users

#### Where to buy

- [Robosprout (USA)](https://www.robosprout.com), ships worldwide

### Summary

- OSHWA certified open hardware (FR000021)
- 1MB RAM against the limited memory of an 8-bit board
- Native 6-axis support
- Text-file configuration
- Auto-updates over the Internet (can be disabled)

Smoothieboard v2 is OSHWA certified open hardware (FR000021). 15 years of proven performance. The logical upgrade path for GRBL users who need more power, axes and flexibility.

Found an error on this page? [Contact us](mailto:wolf.arthur@gmail.com), we'd appreciate it.

## Before you change controllers

Before you change controllers, make a copy of the GRBL settings and note the steps per millimeter, travel, homing direction, and speed limits for each axis. Use [migrating from GRBL](/from-grbl) to translate them into a Smoothie configuration file.

## Keep the sender and firmware in agreement

Use [GRBL mode](/grbl-mode) if the sender expects GRBL commands or status replies. Check [G28](/g28) before running an old job. Depending on the mode, it can home the axes or move to a stored point. Test the sender before relying on its hold or resume controls.

## Check the hardware

If you need extra axes, compare the motors and drives with the drivers and connectors on the [board you are considering](/smoothieboards). Use the [CNC mill guide](/cnc-mill-guide) for motor direction, endstop wiring, and spindle checks.
