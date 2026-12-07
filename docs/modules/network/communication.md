---
title: "Communication"
permalink: /communication
---

{::nomarkdown}
<span id="communication-modules"></span>
{:/nomarkdown}

Communication modules are the ways the Smoothieboard communicates with the rest of the world: USB serial, hardware UARTs and Ethernet services. Pick the connection that suits your machine:

- [USB](/usb) for a serial console or access to the SD card over USB.
- [UART](/uart) for a hardware serial connection, such as a [Bluetooth serial module](/bluetooth-serial). On V2 the UART page also covers auxiliary `echo -1` output targeting.
- [Network](/network) for Ethernet. Check the services listed for your firmware version: V2 has a shell, FTP, HTTP/WebSocket and NTP, and the page also documents the different V1 services.

The [homepage](/) links the rest of the communication documentation.

## Understanding the Protocol

Developers need to be aware that Smoothie uses the "standard" RepRap "ping-pong" protocol. Send one line of G-code and you **MUST** wait for `ok` before sending the next. If this is not strictly adhered to, odd things may happen.

## Important Details About `ok` Responses

Developers need to be aware that receipt of `ok` means the line was received but it **DOES NOT** mean the line has been executed or even planned.

In order to get decent planning, the planning buffer needs to be filled so it can plan ahead, so `ok` does not wait for each line to be actually executed.

For efficiency purposes, {::nomarkdown}<gcode>G1</gcode>{:/nomarkdown} commands send `ok` immediately on receipt before they are even put in the planning queue.

Whereas most other G-codes will only send `OK` when they have been entered into the buffer.

If the buffer is full, then `ok` will not be sent until there is room.

If you need to know when a G-code has actually been executed, then you would send a `M400` which does not send `ok` until the queue is empty and the last G-code had finished moving.

## Special Jog Command

In addition, if the planning queue is empty, a G-code will not be executed immediately as it will try to wait a short amount of time to allow the buffer to fill up before executing the G-codes.

However, there is a special jog command `$J` which bypasses this delay and executes its move immediately.

This is useful for pendants and manual control interfaces. Use this when writing a pendant or other manual control. See [Jogger](/jogger) for the commands.
