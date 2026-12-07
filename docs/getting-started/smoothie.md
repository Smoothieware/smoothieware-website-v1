---
title: "Smoothie"
permalink: /smoothie
---

{::nomarkdown}
<span id="smoothie"></span>
{:/nomarkdown}

## What is Smoothieware?

Smoothieware is free, open-source firmware for controlling machines. You send it [G-code](/supported-g-codes), and it works out how to move the motors and control things like heaters, spindles and fans. You can use it with a [3D printer](/3d-printer-guide), a [laser cutter](/laser-cutter-guide), a [CNC mill](/cnc-mill-guide), or a [pick-and-place machine](/pick-and-place).

## Hardware Platform

Smoothieboard is the controller that runs the firmware. Check which board you have before you pick a firmware file or copy a wiring diagram.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

### Smoothieware V1 - LPC1769 Platform

The [V1 boards](/smoothieboard-v1-specifications) use an LPC1769. There are versions with three, four or five stepper drivers. See the board guide for the outputs and connectors on yours. You can connect over USB or Ethernet, or [run a job from the SD card](/printing-from-sd-card).

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

### Smoothieware V2 - STM32H745 Platform

[V2 Prime](/smoothieboard-v2-prime) uses an STM32H745, with four stepper drivers and nine expansion headers. See its guide before picking an [extension board](/extension-boards). The [original V2 board](/smoothieboard-v2-original) uses a different processor and has its own wiring and firmware.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Getting Started

Start with [Getting Started](/getting-started), then follow the wiring and setup guide for your machine. Use [Configuring Smoothie](/configuring-smoothie) for the settings file. If you are moving a machine from a V1 board to V2, see [Migrating to V2](/migrating).

## Communication & Support

If you get stuck, see [Troubleshooting](/troubleshooting) first. The [community page](/community) lists places to ask for help. For a firmware bug, report it in the [V1 issue tracker](https://github.com/Smoothieware/Smoothieware/issues) or the [V2 issue tracker](https://github.com/Smoothieware/SmoothieV2/issues), depending on the firmware you run.

## Contributing

If you find a mistake in the wiki, you can fix it. See [Editing the Wiki](/editing-the-wiki) for how. If you want to send a firmware change or help in another way, see [Contributing](/contributing). You can also [email Arthur](mailto:wolf.arthur@gmail.com).

## Learn More

See [configuration options](/configuration-options) when looking up a setting, or the [developer guide](/developers-guide) if you want to work on the code.
