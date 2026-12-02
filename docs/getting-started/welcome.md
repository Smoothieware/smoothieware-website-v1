---
permalink: /welcome
layout: default
title: Welcome to Smoothieware
---

{::nomarkdown}
<span id="welcome-to-smoothieware"></span>
{:/nomarkdown}

Smoothieware runs on the controller in your machine. It reads G-code and tells the motors, heaters and other parts when to move or switch on. You can send commands from your computer or [run a file off the SD card](/player).

Smoothieware is an open-source G-code interpreter and CNC control system that turns your computer (or SBC) into a motion controller for 3D printers, laser cutters, CNC mills, pick-and-place machines, and other automated equipment.

This documentation covers both **Smoothieware V1** (stable, feature-complete) and **Smoothieware V2** (a redesign with an improved architecture).

## Quick Start

Select your version to get tailored guidance. Pick your firmware version in the menu at the top of the page (the version selector in the navigation bar switches between the V1 and V2 documentation, and this site shows version-specific content based on your selection). If you've just opened the box, start with [Unboxing](/unboxing). A new Smoothieboard comes with firmware installed. If you need a different build or want to update it, see [Flashing Smoothie firmware](/flashing-smoothie-firmware).

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

### Smoothieware V1
{: #youre-using-smoothieware-v1}

See the [V1 board guide](/smoothieboard-v1) if you have a Smoothieboard with the LPC1769 chip. Use the V1 steps in [Configuring Smoothie](/configuring-smoothie) for the settings on your SD card.

V1 is a mature, stable firmware for the LPC1769-based Smoothieboard. It has been refined over years and runs thousands of machines.

Start here:

1. [Installing Firmware](/flashing-smoothie-firmware) - flash V1 firmware to your board.
2. [Configuring Smoothie](/configuring-smoothie) - set up your machine configuration.
3. [Getting Help](/getting-help-community) - join the IRC channel or the forum.

Key resources:

- [Configuration Options](/configuration-options) - complete settings reference.
- [G-code Reference](/supported-g-codes) - supported G-codes and M-codes.
- [Hardware Documentation](/smoothieboards) - board specifications and pinouts.
- [Machine-Specific Guides](/guides) - 3D printer, laser, CNC setup.

Communication:

- [IRC](/irc) (recommended) - real-time chat on #smoothie @ irc.freenode.net.
- [Forum](https://forum.makerforums.info/) - threaded discussions.
- [Mailing Lists](http://groups.google.com/group/smoothieware-support) - email-based support.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

### Smoothieware V2
{: #youre-using-smoothieware-v2}

If you have [Smoothieboard V2 Prime](/smoothieboard-v2-prime), start with a `config.ini` example for your machine from [Configuring Smoothie](/configuring-smoothie). If you are moving a machine from V1, follow the [migration guide](/migrating) for settings and wiring. To build the firmware from source, see [Compiling Smoothie V2](/compiling-v2-dev).

V2 is a redesign with an improved architecture, better hardware abstraction and new features, and it is actively developed. It runs on newer microcontrollers than V1 (the Smoothieboard V2 Prime uses an STM32H745). The older wiki also named the LPC1778, LPC1847 and STM32F4xx as hardware platforms V2 runs on. That list has not been checked against the current firmware.

Start here:

1. [Installing Firmware](/flashing-smoothie-firmware) - flash V2 firmware to your board.
2. [Configuration Guide](/configuring-smoothie) - learn V2's INI-style configuration.
3. [Getting Help](/getting-help-community) - join the Maker Forums or Discord.

Key differences from V1:

- Newer hardware platforms.
- Improved motion control and kinematics.
- Better networking and connectivity.
- Active development with new features.
- The configuration file has to be migrated if you are upgrading from V1.

Key resources:

- [V1 to V2 Migration](/migrating) - upgrading from V1.
- [Architecture Overview](/howitworks) - how Smoothie works internally.
- [Configuration Options](/configuration-options) - all configuration settings.
- [V2 Development](/compiling-v2-dev) - building from source.

Communication:

- [Maker Forums](https://forum.makerforums.info/) - the most active V2 community.
- [Discord](https://discord.gg/Ne3B8Fd) - real-time community chat.
- [Mailing Lists](http://groups.google.com/group/smoothie-dev) - development discussions.
- [IRC](/irc) - `#smoothiedev` @ irc.freenode.net, less active.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## About This Documentation

This documentation site covers:

- Getting Started - installation, configuration, first steps.
- Configuration - all settings and options for your version.
- Hardware - board specifications, pinouts, wiring.
- Firmware - flashing and updating your firmware.
- Modules - specialized functionality (temperature control, leveling, etc.).
- G-code Reference - supported commands and syntax.
- Troubleshooting - common issues and solutions.
- Developer Guides - architecture, development, contributing.

Pick a [machine guide](/guides) and work through it as you wire and set up the machine. Along the way, you may need the [board pinout](/pinout), the list of [configuration options](/configuration-options), or the [G-code reference](/supported-g-codes).

## Need Help?

Try [Troubleshooting](/troubleshooting) first. If you're still stuck, see [Getting help](/getting-help-community) for where to ask and what to include with your question.

{::nomarkdown}
<versioned>
<v1>
{:/nomarkdown}

- Quick questions? Join [IRC](/irc) for real-time help.
- Detailed discussions? Post on the [Forum](https://forum.makerforums.info/).
- Email support? [Support Mailing List](http://groups.google.com/group/smoothieware-support).

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

- Community help? [Maker Forums](https://forum.makerforums.info/) (the most active).
- Real-time chat? [Discord](https://discord.gg/Ne3B8Fd) (community-run).
- Email support? [Support Mailing List](http://groups.google.com/group/smoothieware-support).

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Contributing

If you find something wrong on a page, you can fix it. See [Editing the wiki](/editing-the-wiki) for how to make a change and send it back to the project. This documentation is community-maintained. If you find errors or have suggestions:

1. See [Editing the Wiki](/editing-the-wiki) for the contribution guidelines.
2. Fork the [GitHub repository](https://github.com/Smoothieware/smoothieware-website-v1).
3. Submit a pull request with your improvements.

Even small contributions make a huge difference for new users.

## Learn More

- [How Smoothie works](/howitworks) - project architecture and philosophy
- [Community](/community) - join the Smoothie community
- [GitHub Repositories](https://github.com/Smoothieware) - source code
- [License](https://www.gnu.org/licenses/gpl-3.0.html) - GNU GPL v3
