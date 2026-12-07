---
permalink: /welcome
layout: default
title: Welcome to Smoothieware
---

{::nomarkdown}
<span id="welcome-to-smoothieware"></span>
{:/nomarkdown}

Smoothieware runs on the controller in your machine. It reads G-code and tells the motors, heaters and other parts when to move or switch on. You can send commands from your computer or [run a file off the SD card](/player).

## Quick Start

Pick your firmware version in the menu at the top of the page. If you've just opened the box, start with [Unboxing](/unboxing). A new Smoothieboard comes with firmware installed. If you need a different build or want to update it, see [Flashing Smoothie firmware](/flashing-smoothie-firmware).

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

### Smoothieware V1
{: #youre-using-smoothieware-v1}

See the [V1 board guide](/smoothieboard-v1) if you have a Smoothieboard with the LPC1769 chip. Use the V1 steps in [Configuring Smoothie](/configuring-smoothie) for the settings on your SD card.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

### Smoothieware V2
{: #youre-using-smoothieware-v2}

If you have [Smoothieboard V2 Prime](/smoothieboard-v2-prime), start with a `config.ini` example for your machine from [Configuring Smoothie](/configuring-smoothie). If you are moving a machine from V1, follow the [migration guide](/migrating) for settings and wiring. To build the firmware from source, see [Compiling Smoothie V2](/compiling-v2-dev).

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## About This Documentation

Pick a [machine guide](/guides) and work through it as you wire and set up the machine. Along the way, you may need the [board pinout](/pinout), the list of [configuration options](/configuration-options), or the [G-code reference](/supported-g-codes).

## Need Help?

Try [Troubleshooting](/troubleshooting) first. If you're still stuck, see [Getting help](/getting-help-community) for where to ask and what to include with your question.

## Contributing

If you find something wrong on a page, you can fix it. See [Editing the wiki](/editing-the-wiki) for how to make a change and send it back to the project.

## Learn More

See [how Smoothie works](/howitworks), meet the [community](/community), or browse the [source code](https://github.com/Smoothieware). The project uses the [GNU GPL v3](https://www.gnu.org/licenses/gpl-3.0.html).
