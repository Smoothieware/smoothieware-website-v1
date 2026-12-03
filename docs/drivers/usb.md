---
title: "Usb"
permalink: /usb
---

{::nomarkdown}
<span id="usb-port"></span>
{:/nomarkdown}

Smoothieboard has USB connectivity that provides multiple interfaces for communicating with and controlling your board. Plug it into your computer if you want to send commands with a [host program](/software), or work on files on the SD card.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Use the square USB-B socket. You can plug a USB cable into the Smoothieboard, and plug that cable into your computer to control your Smoothieboard using [Software](/software) on your computer. You'll see a serial port for commands and a removable drive for the [SD card](/sd-card). For a normal firmware update, use the [flashing guide](/flashing-smoothie-firmware).

Available USB interfaces:

- USB MSD (Mass Storage): access the SD card as a removable drive (like a USB thumb drive)
- USB ACM (Serial): send commands and G-codes, and receive responses; used by host programs
- USB DFU (Device Firmware Update): program firmware (Linux only, developers only)

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

On Prime, use the USB-C device socket. The USB-A socket is a host port. Use the serial port for commands and switch to mass storage when you need to open the SD card on your computer. V2 adds dual USB support and improved mass storage handling.

Available USB interfaces:

- USB Device (USB2)
  - USB ACM (Serial): virtual COM port for sending commands and G-codes
  - USB MSC (Mass Storage): access the SD card as a removable drive, with safer mounting (button or command controlled)
- USB Host (USB1): USB-A host connector (J2) for future device support (keyboards, WiFi adapters, etc.)

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Best Practices

To avoid USB disconnections and ensure stable communication, follow these guidelines. If USB drops out when the machine is running:

- Use a short cable: keep your USB cable as short as possible (ideally less than 50 cm / 2 feet), shielded, with ferrite beads if possible.
- Same power source: plug your machine and controlling computer into the same power strip.
- Clean power: make sure your electrical installation is stable and free from interference.
- Avoid interference: keep away from large motors, refrigerators, neon bulbs, mains wiring and other strong electrical noise sources.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

If all of those rules are applied, USB will work fine in the vast majority of cases.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Additionally for V2:

- MSC mount timing: when enabling mass storage mode, wait a moment before accessing the SD card to let the file system stabilize.
- External 5V power: if you experience power-related issues, consider providing external 5V power via the 5vin header instead of relying only on USB.
- Cable quality: cheap or damaged cables may cause intermittent disconnections.

If all guidelines are followed, USB will work reliably in nearly all cases.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

If the board resets or loses power, check how the board gets its [logic power](/logic-power). On Prime, check the USB power jumper for your board revision before changing the power wiring.

## Drivers

{::nomarkdown}
<span id="linux-and-mac-1"></span>
{:/nomarkdown}

### Linux and Mac

Linux and macOS have drivers for the serial and storage interfaces. Just plug the USB cable into the computer and the Smoothieboard, and everything should work right out of the box. No driver installation is required.

{::nomarkdown}
<span id="windows-1"></span>
{:/nomarkdown}

### Windows

On Windows 10 and later, use the drivers built into Windows. If you have an older version of Windows and a V1 board, you need to install a driver: see [Windows drivers](/windows-drivers).

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Windows 10 users with a V1 board:</strong> Do NOT install the driver if you are using Windows 10. Installing it could cause trouble. The driver is only required for older Windows versions.
</sl-alert>
{:/nomarkdown}

V2 uses standard USB CDC/ACM and MSC classes, so no proprietary drivers are needed on any platform. Modern Windows versions recognize V2's USB composite device automatically.

## Usage

Once the driver is installed (if one is needed), the Smoothieboard should be recognized as:

- Serial (COM) device: send commands and G-codes (for example with [Pronterface](/pronterface)). Open the serial port with such a program to send G-code and read the replies.
- Mass Storage device: access files on the SD card (like a USB thumb drive)

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Open the removable drive to see the files on the SD card. Eject the drive before unplugging the cable or resetting the board.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

On firmware with the `msc` console command, stop the job and turn off the heaters before switching to mass storage. Send `msc` from the console, or press the MSC button if it is configured to run that command. By default, V2 does not automatically mount the SD card over USB (this is safer). Wait for the removable drive to appear. The MSC LED flashes while the drive is available. If mass storage is disabled, check `msc_enable` in the `[system]` section of `config.ini`.

The older wiki described the same activation like this (not checked against the current firmware; the command is `msc` there):

- Via pushbutton: press the MSD button on the board (typically on the top edge) to toggle MSD mode
- Via command: use a G-code or serial command to enable MSD mode (check the firmware documentation)
- LED indicator: an LED shows when MSD mode is active

Eject the drive from your computer when you're finished. On firmware with the `msc` command, the board reboots after a successful eject and the serial port comes back.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}
