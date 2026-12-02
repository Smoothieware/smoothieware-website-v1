---
title: "Smoothie"
permalink: /smoothie
---

{::nomarkdown}
<span id="smoothie"></span>
{:/nomarkdown}

## What is Smoothieware?

Smoothieware is free, open-source firmware for controlling machines. You send it [G-code](/supported-g-codes), and it works out how to move the motors and control things like heaters, spindles and fans. You can use it with a [3D printer](/3d-printer-guide), a [laser cutter](/laser-cutter-guide), a [CNC mill](/cnc-mill-guide), or a [pick-and-place machine](/pick-and-place). It is a high-performance G-code interpreter and CNC control system for ARM microcontrollers, so it can plan precise motion with acceleration for all of these.

The project consists of:
- Firmware: the real-time control software, running on dedicated hardware
- Controller board: the Smoothieboard, a PCB with motor drivers and expansion capabilities
- Community: developers and users providing support and extensions

## Hardware Platform

Smoothieboard is the controller that runs the firmware. Check which board you have before you pick a firmware file or copy a wiring diagram. There are two main versions in use.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

### Smoothieware V1 - LPC1769 Platform

The [V1 boards](/smoothieboard-v1-specifications) use an LPC1769. There are versions with three, four or five stepper drivers. See the board guide for the outputs and connectors on yours. You can connect over USB or Ethernet, or [run a job from the SD card](/printing-from-sd-card).

**Processor:**
- Microcontroller: NXP LPC1769 (ARM Cortex-M3), single-core 32-bit
- Clock speed: 120 MHz (the chip is rated to 100-120 MHz)
- Flash: 512 KB
- RAM: 64 KB (32 KB local SRAM + 32 KB AHB SRAM)
- No hardware floating-point unit (FPU)

**Smoothieboard V1 features:**
- 3, 4 or 5 stepper motor drivers depending on the model (3X, 4X, 5X), bipolar capable
- Temperature control for several heaters (hotend, heated bed, etc.)
- Endstop inputs for 3 axes, with support for homing
- PWM outputs for spindle, fans, and heaters
- SD card for storing G-code files
- Ethernet (100 Mbps) and USB serial
- Expansion through connectors

**Best for:**
- 3D printers (RepRap and custom designs)
- Laser cutters and engravers
- Desktop CNC mills
- Small pick-and-place machines
- Educational robotics projects

**Performance:**
- Suitable for standard motion control applications
- Step rates up to about 40 kHz typically
- Real-time motion planning with acceleration management
- Adequate for hobby and semi-professional use

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

### Smoothieware V2 - STM32H745 Platform

[V2 Prime](/smoothieboard-v2-prime) uses an STM32H745, with four stepper drivers and nine expansion headers. See its guide before picking an [extension board](/extension-boards). The [original V2 board](/smoothieboard-v2-original) uses a different processor and has its own wiring and firmware.

**Processor:**
- Microcontroller: STM32H745 (dual-core ARM)
  - M7 core: 480 MHz (primary, the one used by the firmware)
  - M4 core: 240 MHz (optional co-processor, currently disabled)
- Flash: 2 MB (4 times V1)
- RAM: 1 MB total (16 times V1)
  - DTCM: 128 KB (data tightly-coupled)
  - ITCM: 128 KB (instruction tightly-coupled)
  - AXI SRAM: 512 KB (high-speed)
  - Additional SRAM: 352 KB
- Dual-core with dedicated caches
- Hardware floating-point units on both cores

**Smoothieboard V2 Prime features:**
- 4 TMC2660/TMC2590 stepper drivers
- 9 Gadgeteer expansion headers (10 pins each, 90 pins in total)
- Temperature control, endstop and sensor inputs
- PWM and digital I/O for actuators
- SD card on SDIO
- Fast Ethernet (10/100 Mbps)
- Dual USB (device and host)
- Protection and monitoring circuitry
- OSHWA certified (FR000021)

**Compared to V1:**
- CPU clock 4.8 times faster
- About 8.2 times more DMIPS
- 4 times the flash, 16 times the RAM
- Much higher step rates are possible
- The extra processing power allows more complex features and real-time algorithms

**Best for:**
- High-precision 3D printing with advanced features
- Professional laser cutting and engraving
- Industrial-grade CNC machining
- Complex multi-axis motion control
- Machines needing real-time closed-loop feedback
- Applications needing network connectivity and remote operation

**Status:**
- Production: available from RoboSprout and other distributors
- Price: about $230 USD (as of February 2025, check the seller for the current price)
- Firmware: actively developed
- Community: growing number of users and developers

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Getting Started

Choose your path based on which version of Smoothieware you use.

{::nomarkdown}
<versioned orientation="horizontal">
<v1>
{:/nomarkdown}

1. [Getting Started Guide](/start) - Quick setup instructions
2. [Smoothieboard Documentation](/smoothieboards) - Hardware details
3. [Configuring Smoothie](/configuring-smoothie) - Software setup
4. [FAQ](/troubleshooting) - Common questions answered

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

1. [Getting Started Guide](/start) - Quick setup instructions (V2-specific)
2. [Smoothieboard V2 Documentation](/smoothieboards) - Hardware details
3. [Configuring Smoothie](/configuring-smoothie) - Software setup (V2-specific)
4. [Migration Guide](/migrating) - Upgrading from V1 to V2

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Start with [Getting Started](/getting-started), then follow the wiring and setup guide for your machine. Use [Configuring Smoothie](/configuring-smoothie) for the settings file. If you are moving a machine from a V1 board to V2, see [Migrating to V2](/migrating).

## Communication & Support

If you get stuck, see [Troubleshooting](/troubleshooting) first. The [community page](/community) lists places to ask for help. For a firmware bug, report it in the [V1 issue tracker](https://github.com/Smoothieware/Smoothieware/issues) or the [V2 issue tracker](https://github.com/Smoothieware/SmoothieV2/issues), depending on the firmware you run.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

- [IRC](/irc) - Real-time chat (#smoothie on irc.freenode.net), the most active channel
- [Forum](https://forum.makerforums.info/) - Threaded discussions
- [Support mailing list](http://groups.google.com/group/smoothieware-support) - Email-based support
- [Dev mailing list](http://groups.google.com/group/smoothie-dev) - Development discussions
- [GitHub Issues](https://github.com/Smoothieware/Smoothieware/issues) - Bug reports and feature requests

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

- [Maker Forums](https://forum.makerforums.info/) - The most active V2 discussions
- [Discord](https://discord.gg/Ne3B8Fd) - Community chat
- [GitHub Discussions](https://github.com/Smoothieware/SmoothieV2/discussions) - Development discussions
- [Support mailing list](http://groups.google.com/group/smoothieware-support) - Email-based support
- [IRC](/irc) - #smoothiedev on irc.freenode.net (less active for V2)

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Contributing

The Smoothie project welcomes contributions from developers, users and enthusiasts. You can improve the documentation, report bugs and suggest features, develop new modules or features, create guides and tutorials, or help test firmware releases.

If you find a mistake in the wiki, you can fix it. See [Editing the Wiki](/editing-the-wiki) for how. If you want to send a firmware change or help in another way, see [Contributing](/contributing). You can also [email Arthur](mailto:wolf.arthur@gmail.com).

## Learn More

See [configuration options](/configuration-options) when looking up a setting, or the [developer guide](/developers-guide) if you want to work on the code.

For detailed information about specific topics:

- [Homepage](/) - Main documentation
- [Developer guide](/developers-guide) - Software architecture and development
- [Configuration options](/configuration-options) - All available settings
- [G-code reference](/supported-g-codes) - Supported G-codes and M-codes
- [Troubleshooting](/troubleshooting) - Common problems and solutions
- [Community resources](/community) - User projects and links
