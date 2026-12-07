---
permalink: /start
layout: default
title: Smoothieware Home
---

{::nomarkdown}
<span id="smoothieware"></span>
{:/nomarkdown}

Looking for the [Smoothieware homepage](/)? Start there for the full list of guides. This page is kept for old links, and the homepage has the same content with better formatting.

Smoothieware has two major versions. Select your version using the version selector at the top of the page to see documentation and guides specific to your hardware. If you're setting up a board, [Getting started](/getting-started/) walks through the first checks and configuration.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

## Smoothieware V1

If your board has an LPC1769, use the [Smoothieboard v1 guide](/smoothieboard-v1). Start with the [unboxing guide](/unboxing) and keep the machine's `config` or `config.txt` when you update the firmware.

**Getting started:**
- Review the [unboxing guide](/unboxing) for hardware setup
- Follow the [configuration guide](/configuring-smoothie) to set up your machine
- Check [community support](/community): chat is on IRC (`#smoothieware`, Libera.Chat) and Discord
- See the [machine guides](#step-by-step-guides) for your specific machine type

**Key resources:**
- Configuration uses a simple key-value format in `config.txt`
- [Motion control](/motion-control) documentation for axis setup
- [Tool documentation](/tools) for extruders, lasers, and spindles

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

## Smoothieware V2

If you have a Prime with an STM32H745, start with the [Smoothieboard v2 Prime guide](/smoothieboard-v2-prime). Keep the machine's `config.ini` on the SD card. If you're moving a machine from v1, check the [migration guide](/migration-details) before reusing settings or pin assignments.

**Getting started:**
- Review the [unboxing guide](/unboxing) for hardware setup
- Follow the [configuration guide](/configuring-smoothie) to set up your machine
- Check [community support](/community): Maker Forums, Discord and IRC
- See the [machine guides](#step-by-step-guides) for your specific machine type

**Key differences from V1:**
- More powerful dual-core processor (STM32H745)
- 16× more RAM, 4× more flash storage
- Enhanced stepper drivers with advanced features
- INI-style configuration format
- Expanded I/O capabilities with Gadgeteer expansion headers

**Key resources:**
- Configuration uses an INI-style format with sections
- [Architecture overview](/howitworks) guide for technical details
- [Motion control](/motion-control) documentation adapted for V2
- [Configuration options](/configuration-options) for all supported settings

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Quick Links

### Step-by-Step Guides

- [3D Printer Guide](/3d-printer-guide) - Complete setup for 3D printers
- [Laser Cutter Guide](/laser-cutter-guide) - Setup for laser cutting
- [CNC Mill Guide](/cnc-mill-guide) - Setup for CNC milling
- [Pick and Place Guide](/pick-and-place) - Setup for pick and place machines

### Getting Started

- [Smoothieboard](/smoothieboards) - About the Smoothieboard controller
- [Getting Smoothieboard](/getting-smoothieboard) - Where to buy
- [Configuring Smoothie](/configuring-smoothie) - Configuration guide
- [Troubleshooting](/troubleshooting) - When things don't work

### Documentation

- [Basics](/basics) - Fundamental concepts
- [Communication](/communication) - Connecting to Smoothieboard
- [Motion Control](/motion-control) - Motion system configuration
- [Tools](/tools) - Extruders, lasers, spindles, and more
- [Using Smoothie](/configuring-smoothie) - Operating your machine

### Support

- [Community](/community) - Where to ask about your machine
- [Troubleshooting](/troubleshooting) - Common problems and solutions
- [Contributing](/contributing) - Help improve Smoothieware
- [Email Support](mailto:wolf.arthur@gmail.com) - Get help from the community

[View Full Documentation](/)
