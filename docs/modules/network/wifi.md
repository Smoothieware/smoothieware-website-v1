---
title: "Wifi"
permalink: /wifi
---

{::nomarkdown}
<span id="wifi"></span>
{:/nomarkdown}

## ESP3D

[ESP3D](https://github.com/luc-github/ESP3D) can talk to Smoothieware over a [serial port](/uart). Check the pins and signal levels for your board, then set the same baud rate at both ends. For wiring, simply use the "Serial" port: see [Smoothieboard wiring for ESP3D](https://github.com/luc-github/ESP3D/wiki/Smoothieboard). See the [ESP3D configuration guide](https://www.esp3d.io/esp3d/version-3x/installation/configuration/) for the serial and firmware settings.

There is also a [Smoothieware web interface port for ESP3D](https://github.com/luc-github/smoothieware-webui-for-ESP3D). It should allow you to use ESP3D with Smoothie's web interfaces designed for Ethernet, which this way become wifi-compatible too. If you try it, please [tell me how it went](mailto:wolf.arthur@gmail.com), whether it worked or not.

## Ethernet to Wifi

Smoothieboard V1 does not have a native Wifi interface, but it is easy to make it Wifi-capable by connecting its [Ethernet](/network) interface to a simple Wifi/Ethernet bridge (a cheap wireless Ethernet bridge will do, for example a [cheap Wifi/Ethernet bridge](https://www.amazon.com/s?k=wireless+ethernet+bridge&qid=1744350096&rnid=386442011&ref=sr_nr_p_36_0_0&low-price=&high-price=30), which will easily make your Smoothieboard Wifi-compatible). For instructions, see the manual of the bridge you select. This also generally has the advantage of being much more reliable and efficient than the "on-board" Wifi found on a few other CNC controller boards. You can plug it into a Wi-Fi bridge. Set up the bridge to join your wireless network, then follow the Ethernet instructions for Smoothieboard as you would with a wired connection. Check the bridge manual for its setup steps. On V1, check whether your board has the [Ethernet jack](/network) before buying a bridge.
