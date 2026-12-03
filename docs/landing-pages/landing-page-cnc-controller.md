---
permalink: /landing-page-cnc-controller
title: "Choosing a CNC controller"
---

<span id="cnc-board-failed-again-upgrade-to-reliable-32-bit-control"></span>
<span id="frustrated-with-your-current-cnc-controller"></span>
<span id="common-controller-limitations"></span>
<span id="with-smoothieboard-v2"></span>
<span id="32-bit-power-under-the-hood"></span>
<span id="built-by-makers-for-makers"></span>
<span id="how-smoothieboard-stacks-up"></span>
<span id="never-feel-stuck"></span>
<span id="ready-to-upgrade"></span>
<span id="smoothieboard-v2-prime---200"></span>
<span id="oshwa-certified-open-hardware"></span>
<span id="frequently-asked-questions"></span>

Tired of cheap controllers failing mid-project? Smoothieboard v2 is a 32-bit controller backed by 15 years of community support. One board handles CNC milling, laser cutting and 3D printing. It is OSHWA certified open hardware, and the maker count we quote is 350+ makers worldwide (unverified figure).

Smoothieboard v2 Prime costs $200 at [Robosprout](https://www.robosprout.com/product-category/smoothieboards). They list it as in stock and shipping in 2-3 days (check the shop for the current state). The older page also said "In stock - ships today", "15 years proven" and "used by 350+ makers" next to the shop button.

## Frustrated with your current CNC controller

### Common controller limitations

- **8-bit processing limits**: GRBL's 2KB RAM limits the motion planning buffer, and users report "out of program storage space" with complex toolpaths
- **Configuration complexity**: GRBL and Marlin require firmware recompilation (5-30 min) for many configuration changes
- **Limited multi-axis support**: budget 8-bit controllers are designed for 3 axes, adding 4th/5th/6th axes requires custom builds
- **Spotty documentation**: cheap controllers often have minimal or poorly translated documentation
- **No network control**: most budget controllers are USB-only, and cable disconnections can interrupt jobs
- **Limited expandability**: 8-bit Arduino boards have limited GPIO for adding features

### With Smoothieboard v2

- **32-bit dual-core power**: STM32H745 @ 400MHz with 1MB RAM (500x more than GRBL's 2KB)
- **Handles complex toolpaths**: a deep motion planning buffer handles large CAM files from Fusion 360, VCarve, etc.
- **Text-file configuration**: edit `config.txt`, save, reboot (30 seconds), no firmware recompilation needed
- **Drag-and-drop firmware updates**: copy `firmware.bin` to the SD card, it flashes automatically, no compilation tools needed
- **Native 6-axis support**: X, Y, Z, A, B, C built in, no custom builds or pin remapping required
- **Network control**: built-in Ethernet with HTTP web interface, Telnet console, Simple FTP
- **GRBL compatibility mode**: can parse GRBL-style G-code for easy migration (see [GRBL mode](/grbl-mode))
- **250+ pages of documentation**: organized and community-supported
- **63 GPIO expansion**: 8 Gadgeteer headers for adding rotary axes, probes, sensors and custom features

## 32-bit power under the hood

### Technical specifications

**Processor**

- STM32H745 dual-core (Cortex-M7 400MHz + M4 240MHz)
- 1MB Flash, 1MB RAM
- Handles calculations 8-bit boards can't

**Stepper drivers**

- TMC2660 (1.2-2.2A) or TMC2590 (2.5-4.6A) options
- SPI-controlled, quiet operation
- Microstepping up to 256

**Connectivity**

- Ethernet (HTTP, Telnet, Simple FTP)
- USB host + device
- SDIO for fast SD card access
- 8 expansion headers (63 GPIO total)

**Applications**

- CNC mills (3-5 axis)
- Laser cutters (CO2, diode, fiber)
- 3D printers (Cartesian, Delta, CoreXY)
- Pick-and-place machines
- Custom automation

## Built by makers, for makers

Smoothieboard has been the controller of choice for the maker community for over 15 years. Open-source hardware and firmware means you own it, you can fix it, you can improve it.

What users say (anonymous quotes, not verified):

> "Upgraded from GRBL to Smoothieboard - night and day difference. Actually handles my 3D surfacing toolpaths now."
> r/hobbycnc community member

> "Been running Smoothie on my laser cutter for 3 years. Rock solid, never fails. Best upgrade I ever made."
> MakerForums user

## How Smoothieboard stacks up

| Feature | 8-Bit GRBL Controllers | Smoothieboard v2 |
|---------|------------------------|------------------|
| **Processor** | ATmega328 @ 16MHz | STM32H745 dual-core @ 400MHz |
| **RAM** | 2KB (documented limit) | 1MB (500x more) |
| **Flash Storage** | 32KB | 1MB |
| **Configuration** | Recompile for many changes | Text-file config (30 sec) |
| **Firmware Updates** | Compile + flash (5-10 min) | Drag-and-drop .bin (1 min) |
| **Multi-Axis** | 3-axis (4+ requires mods) | Native 6-axis (X,Y,Z,A,B,C) |
| **Networking** | USB only | Ethernet + USB + Web Interface |
| **Console** | Limited $$ commands | Full Telnet/USB console |
| **GRBL Mode** | N/A (native) | Compatibility mode available |
| **Applications** | CNC primarily | CNC + Laser + 3D Print |
| **Expansion** | Limited Arduino GPIO | 63 GPIO via 8 Gadgeteer headers |
| **Stepper Drivers** | A4988/DRV8825 (basic) | TMC2660/TMC2590 (silent) |
| **Documentation** | Wiki, scattered | 250+ pages organized |
| **Open Source** | Firmware only | OSHWA certified HW+FW (FR000021) |

## Never feel stuck

- Comprehensive documentation, 250+ pages: [browse the full documentation](/)
- Step-by-step guides: [3D printer guide](/3d-printer-guide), [laser cutter guide](/laser-cutter-guide), [CNC mill guide](/cnc-mill-guide)
- Active community forums, with an average response time of 24 hours (unverified figure)
- Configuration examples for every common machine type
- Regular firmware updates, 15 years of continuous development

Key resources: [full documentation](/), [configuration guide](/configuring-smoothie), [supported G-codes](/supported-g-codes), [GitHub repository](https://github.com/Smoothieware/Smoothieware).

## Ready to upgrade

### Smoothieboard v2 Prime, $200

What is included:

- Smoothieboard v2 Prime board
- Choice of TMC2660 or TMC2590 stepper drivers
- Pre-flashed with the latest firmware
- Quick start guide
- Access to the full documentation

Where to buy: [Robosprout (USA)](https://www.robosprout.com/product-category/smoothieboards), official reseller, in stock, ships internationally (stock and price as of the older page).

![OSHWA certified](/images/oshw-logo.png) OSHWA FR000021

## OSHWA certified open hardware

Smoothieboard v2 is certified by the Open Source Hardware Association (OSHWA) under certification FR000021. This means:

- You own it: no vendor lock-in
- You can fix it: design files available
- You can modify it: improve it for your needs
- You can build it: make your own if you want
- Community-driven: 15 years of collaborative development

This is more than open-source firmware running on proprietary hardware. Smoothieboard v2 is fully open: hardware, firmware and documentation.

## Frequently asked questions

**Will this work with my existing CNC/laser/3D printer?**
If your machine currently uses a motion controller (GRBL, Marlin, etc.), Smoothieboard can replace it. Wiring is straightforward: connect stepper motors, endstops, and any heaters or laser controls.

**Is it difficult to set up?**
If you built or wired your current machine, you can handle Smoothieboard. Configuration is done via a text file (no firmware compilation needed). The documentation walks you through every step.

**What software can I use with Smoothieboard?**
Any software that sends G-code works. For CNC: bCNC, CNCjs, Universal G-Code Sender. For lasers: LightBurn, LaserGRBL, LaserWeb. For 3D printing: OctoPrint, Pronterface, Repetier-Host.

**Can I add more features later?**
Yes. With 63 GPIO pins available via expansion headers, you can add rotary axes, tool changers, probes, sensors, and more.

**How is this different from GRBL?**
Smoothieboard is a complete hardware and firmware solution with a 32-bit processor (against GRBL's 8-bit). Key differences: 1MB RAM against 32KB, text-file configuration against recompiling firmware, built-in Ethernet, native 6-axis support, and extensive documentation. See the [GRBL alternative](/landing-page-grbl-alternative) page.

**Do you offer support?**
There is extensive documentation (250+ pages), active community forums and IRC channels. Average response time is under 24 hours (unverified figure). For commercial support inquiries, [contact us](/contact).

## Guides for your machine

Building or upgrading a machine? See the guides for your application:

- [3D printer installation guide](/3d-printer-guide)
- [Laser cutter installation guide](/laser-cutter-guide)
- [CNC mill installation guide](/cnc-mill-guide)
- [K40 laser upgrade guide](/landing-page-k40-laser-upgrade)

## Choosing a board for a mill or router

If you are choosing a board for a mill or router, start with the motors and drives you have. Count the axes, check the signals the drives accept, and write down what the spindle, switches, probe, and accessories need. See the [V2 Prime board guide](/smoothieboard-v2-prime) for the available connections.

## Check the drive inputs

Use the [stepper wiring guide](/stepper-motors) to check step, direction, and enable signals on external drives. See [spindle setup](/spindle-module) for a drive that takes a run contact and a speed command. The [analog spindle breakout](/extensions/analog-spindle-control-breakout) is an option if the drive takes a 0–10 V speed input. Check the drive manual for the command input and the run circuit before you connect it.

## Set up the machine

The [CNC mill guide](/cnc-mill-guide) walks through power, motor direction, homing, spindle control, and testing. If you are moving from GRBL, see [migrating from GRBL](/from-grbl) before you reuse a sender or a job.
