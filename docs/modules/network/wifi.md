---
title: "Wifi"
permalink: /wifi
---

{::nomarkdown}
<span id="wifi"></span>
{:/nomarkdown}

## ESP3D

[ESP3D](https://github.com/luc-github/ESP3D) can talk to Smoothieware over a [serial port](/uart). Check the pins and signal levels for your board, then set the same baud rate at both ends. See the [ESP3D configuration guide](https://www.esp3d.io/esp3d/version-3x/installation/configuration/) for the serial and firmware settings.

There is also a [Smoothieware web interface port for ESP3D](https://github.com/luc-github/smoothieware-webui-for-ESP3D). If you try it, please [tell me how it went](mailto:wolf.arthur@gmail.com), whether it worked or not.

## Ethernet to Wifi

If your Smoothieboard has [Ethernet](/network), you can plug it into a Wi-Fi bridge. Set up the bridge to join your wireless network, then follow the Ethernet instructions for Smoothieboard as you would with a wired connection. Check the bridge manual for its setup steps. On V1, check whether your board has the [Ethernet jack](/network) before buying a bridge.
