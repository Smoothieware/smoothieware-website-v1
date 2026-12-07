---
title: "Uart"
permalink: /uart
---

{::nomarkdown}
<span id="uart-ports"></span>
{:/nomarkdown}

Smoothieboard has hardware [UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver/transmitter) serial ports independent from USB serial. This is a hardware "serial" port independent from the main "USB" serial port. The debug UART sends boot messages, errors, and warnings, which can be useful when you are running into trouble. Smoothieware V2 also lets you select one of two auxiliary UART channels as a command console or a serial-output target. To read boot messages, errors, and warnings, plug in a USB-to-UART adapter such as a 3.3 V FTDI TTL cable. Connect TX to RX, RX to TX, and ground to ground.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  The Smoothieboard communicates with 3.3V TTL logic and can only handle a maximum of 5V on the inputs. Use 3.3 V TTL signals. Use a level converter for RS-232 equipment. Never connect an RS-232 port directly to the UART pins.
</sl-alert>
{:/nomarkdown}

## Read startup messages

Set your terminal to 8 data bits, no parity, 1 stop bit, and no flow control.

- On V1, start at 9600 baud. After the configuration loads, use the rate set by <setting v1="uart0.baud_rate"></setting> in your [configuration file](/configuring-smoothie).
- On V2, use 115200 baud for the debug port. On Prime, see the [debug UART pinout](/stm32h7-pin-usage#debug-uart-j30).

If the output on Linux appears to run off the right side of the terminal, tell Picocom to turn line feeds into carriage returns and line feeds. For example, for the V2 debug port:

```sh
picocom -b 115200 /dev/ttyUSB0 --imap lfcrlf
```

## Send commands

You can send commands and G-code to the V1 serial port or to a V2 auxiliary UART configured as a console. There is no flow control. Send one line of G-code and wait for its `ok` before sending the next line.

{::nomarkdown}
<versioned orientation="vertical">
<v1>The auxiliary command-console and serial-output modes described here are not available in V1.</v1>
<v2>
{:/nomarkdown}

## Auxiliary UART configuration

```ini
[uart console]
enable = true
console = true
channel = 0
baudrate = 115200
bits = 8
stop_bits = 1
parity = none
```

`console = true` enables command input and output. Set it to `false` when an external device should receive only messages sent through `echo -1`.

Set the rate for that port with <setting v2="uart console.baudrate"></setting>. On Prime, see [which header carries each channel](/stm32h7-pin-usage#uartusart).

If your device uses three-wire RS-232, the [RS232 breakout](/extensions/rs232-breakout#host-in-and-chain) is a prototype for compatible U or K sockets with serial on contacts 4 and 5. Check the socket and cable pinouts first. You'll still need something that speaks your device's protocol.

## Send text to a connected device

{% include modules/network/echo-uart-for-include.md %}

This lets Smoothie act as a simple serial-output controller: a command, GPIO input, or button can send a short command to a connected feeder, Arduino, PLC, or other serial device. For input-triggered examples, see [Switch](/switch) and [Button Box](/button-box).

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Terminal software

The following software will give you a basic terminal interface to communicate with the Smoothieboard over UART:

- [Putty](http://www.putty.org/) and [RealTerm](https://sourceforge.net/projects/realterm/) for Windows
- [Cutecom](http://cutecom.sourceforge.net/) and [Picocom](https://linux.die.net/man/8/picocom) for Linux and MacOS
