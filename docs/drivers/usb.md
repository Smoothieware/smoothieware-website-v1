---
title: "Usb"
permalink: /usb
---

{::nomarkdown}
<span id="usb-port"></span>
{:/nomarkdown}

Plug Smoothieboard into your computer if you want to send commands with a [host program](/software), or work on files on the SD card.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Use the square USB-B socket. You'll see a serial port for commands and a removable drive for the [SD card](/sd-card). There is also a DFU interface for developers. For a normal firmware update, use the [flashing guide](/flashing-smoothie-firmware).

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

On Prime, use the USB-C device socket. The USB-A socket is a host port. Use the serial port for commands and switch to mass storage when you need to open the SD card on your computer.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Best Practices

If USB drops out when the machine is running, try a short, shielded data cable. Start with one under 50 cm if the computer is close enough. A cable with ferrites can help. Keep it away from motors, mains wiring and other sources of electrical noise. Try powering the controller and computer from the same power strip.

If the board resets or loses power, check how the board gets its [logic power](/logic-power). On Prime, check the USB power jumper for your board revision before changing the power wiring.

## Drivers

{::nomarkdown}
<span id="linux-and-mac-1"></span>
{:/nomarkdown}

### Linux and Mac

Linux and macOS have drivers for the serial and storage interfaces.

{::nomarkdown}
<span id="windows-1"></span>
{:/nomarkdown}

### Windows

On Windows 10 and later, use the drivers built into Windows. If you have an older version of Windows and a V1 board, see [Windows drivers](/windows-drivers).

## Usage

Open the serial port with a program like [Pronterface](/pronterface) to send G-code and read the replies.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Open the removable drive to see the files on the SD card. Eject the drive before unplugging the cable or resetting the board.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

On firmware with the `msc` console command, stop the job and turn off the heaters before switching to mass storage. Send `msc` from the console, or press the MSC button if it is configured to run that command. Wait for the removable drive to appear. The MSC LED flashes while the drive is available. If mass storage is disabled, check `msc_enable` in the `[system]` section of `config.ini`.

Eject the drive from your computer when you're finished. On firmware with the `msc` command, the board reboots after a successful eject and the serial port comes back.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}
