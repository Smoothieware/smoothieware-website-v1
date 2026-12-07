---
title: "Smoopi"
permalink: /smoopi
---

{::nomarkdown}
<span id="smoopi"></span>
{:/nomarkdown}

## Overview

Smoopi is a feature-rich host written specifically for Smoothie. It provides a complete control interface for your Smoothie-powered machine, and is suitable for controlling both 3D printers and CNC and laser machines. Run it on a desktop computer or on a Raspberry Pi with a touchscreen at the machine. You can use it with a [3D printer](/3d-printer-guide), a [CNC mill](/cnc-mill-guide), or a [laser cutter](/laser-cutter-guide).

## Installation

Start with the project's [installation instructions](https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/INSTALL.md).

There is a convenient Raspberry Pi [image](https://web.archive.org/web/2020/http://smoothieware.org/_media/bin/smoopi.img) that can be copied to an SD card for a ready-to-go installation (this is an archived copy). Check the installation instructions for your Pi before using the old image.

### Linux serial-port permissions

If Smoopi cannot open the USB serial port and reports **permission denied**, check the port's owning group and your account's groups. For example, if the board appears as `/dev/ttyACM0`:

```shell
ls -l /dev/ttyACM0
id -nG
```

Use the actual device name shown on your computer. On systems using the `dialout` and `tty` groups, the upstream installer documents these commands; add only the groups required by your device permissions and distribution:

```shell
sudo usermod -a -G dialout "$USER"
sudo usermod -a -G tty "$USER"
```

Log out and back in, then reopen Smoopi so the new group membership takes effect. A reboot also applies it. Other distributions may use a different group, such as `uucp`.

Alternatively, follow the upstream [udev rules instructions](https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/INSTALL.md#L246) for rules under `/etc/udev/rules.d/`. Choose the approach appropriate to your system; group changes are not required if an applicable udev rule already grants access.

This is a Linux host permission issue and applies to both Smoothieware V1 and V2 USB serial connections. See [USB serial setup](/usb) if you cannot find the port.

## Hardware Support

It also works with a popular Mach3 USB-based pendant called the HB04 (only tested with the wired version, although the wireless may work).

All the buttons on the HB04 are configurable, and the LCD is fully operational.

This is a great tool for CNC machines. For a handwheel connected to the controller itself, see [manual pulse generators](/mpg).

## Screenshots

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/desktop-mode.png?raw=true">
    <img src="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/desktop-mode.png?raw=true" alt="Main screen in desktop mode" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
  <p><em>Main screen in desktop mode</em></p>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/config-editor.png?raw=true">
    <img src="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/config-editor.png?raw=true" alt="Here you can directly edit your configuration options" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
  <p><em>Here you can directly edit your configuration options</em></p>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/dro_mode.png?raw=true">
    <img src="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/dro_mode.png?raw=true" alt="DRO mode to move to where you want to be" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
  <p><em>DRO mode to move to where you want to be</em></p>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/gcode-help.png?raw=true">
    <img src="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/gcode-help.png?raw=true" alt="Gcode helper" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
  <p><em>Gcode helper: appears when you are entering gcode manually to save you time</em></p>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/macro-screen.png?raw=true">
    <img src="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/macro-screen.png?raw=true" alt="Macros" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
  <p><em>Macros, here you can use them and easily set up new ones</em></p>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/mpg-mode.png?raw=true">
    <img src="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/mpg-mode.png?raw=true" alt="MPG mode" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
  <p><em>MPG mode! Sweet</em></p>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/screen1.png?raw=true">
    <img src="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/screen1.png?raw=true" alt="Extruder control" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
  <p><em><a href="/extruder">Extruder</a> controls for a 3D printer</em></p>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/screen2.png?raw=true">
    <img src="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/screen2.png?raw=true" alt="Console" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
  <p><em>Console, for the hacker in your heart</em></p>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/screen3.png?raw=true">
    <img src="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/screen3.png?raw=true" alt="Jog screen" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
  <p><em>Jog screen, for fast and precise positioning</em></p>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/settings.png?raw=true">
    <img src="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/settings.png?raw=true" alt="Settings" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
  <p><em>Settings for the Smoopi application itself</em></p>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/temp-graph.png?raw=true">
    <img src="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/temp-graph.png?raw=true" alt="Temperature graph" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
  <p><em>Extruder control and temp graph</em></p>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/viewer-select.png?raw=true">
    <img src="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/viewer-select.png?raw=true" alt="Viewer with selection" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
  <p><em>Viewer with selection</em></p>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/viewerscreen.png?raw=true">
    <img src="https://github.com/wolfmanjm/kivy-smoothie-host/blob/master/pics/viewerscreen.png?raw=true" alt="Viewer screen" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
  <p><em>More viewer screen, you can click to go wherever you want here</em></p>
</div>
{:/nomarkdown}
