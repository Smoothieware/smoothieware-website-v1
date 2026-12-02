
{::nomarkdown}
<span id="unboxing"></span>
{:/nomarkdown}

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Your Smoothieboard comes with a micro [SD card](/sd-card) in the microSD slot. The boards come pre-flashed with the latest firmware. With a basic configuration file installed on the SD card, no preparation is needed before you can connect Smoothieboard to your computer and start interacting with it.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Your Smoothieboard V2 Prime comes with an SD card (2-8 GB) in the SDIO slot, pre-loaded with firmware and a default configuration. The boards come pre-flashed with the latest firmware. With a default configuration file already installed on the SD card, you can connect your board immediately. The V2 also includes an onboard Ethernet port for network connectivity, which is the recommended communication method.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Leave the SD card in the board. The first thing you might want to do before you start connecting your board is to look at our list of [Software](/software), and install a "host" program to talk to the board.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Own a non-Smoothieboard board?</strong><br><br>
  If you don't have a Smoothieboard but have or consider purchasing an MKS board, please make sure you read <a href="/troubleshooting#8-before-asking-the-community-for-help">What's wrong with MKS</a>
</sl-alert>
{:/nomarkdown}

## Connecting via USB

{::nomarkdown}
<a href="/images/files-on-sd.png">
  <img src="/images/files-on-sd.png" alt="SD card - Files on your Smoothieboard's SD card" style="width: 320px; height: auto; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

A good first step is to connect your board to your computer to familiarize yourself with it.

{::nomarkdown}
<versioned>
<v1>
{:/nomarkdown}

Connect a [USB-B](http://en.wikipedia.org/wiki/USB#.22A.22_.26_.22B.22_connectors) cable to the USB connector on the board, and to your computer. A moment after connection, your computer will recognize the Smoothieboard as a [USB Mass Storage Device](http://en.wikipedia.org/wiki/USB_mass_storage_device_class) (like a USB disk-drive or an SD card reader), showing you the files present on the SD card. The SD card should show up as a removable drive.

Drivers are needed for Windows 7/8, while Linux and macOS directly support the device. See [Windows drivers](/windows-drivers) if you can't open the serial port.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Connect a USB-C cable that carries data to the USB connector on the board, and to your computer. A moment after connection, your computer will recognize the Smoothieboard V2 as a [USB Mass Storage Device](http://en.wikipedia.org/wiki/USB_mass_storage_device_class) (like a USB disk-drive or an SD card reader), showing you the files present on the SD card.

USB drivers are typically not needed on Linux, macOS, or modern Windows systems. The SDIO SD card interface provides much faster transfer rates (10-25 MB/s) than USB Mass Storage. If the SD card doesn't show up as a removable drive, check how to [enable USB mass storage](/usb) for your firmware.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

This allows you to add, copy, edit, or delete any file you'd like.

Already present on the SD card is a configuration file.

{::nomarkdown}
<versioned>
<v1>
{:/nomarkdown}

This file is named "config" and contains all of the configuration options for your board in a flat text format. The file is read when you start or reset your board.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

This file uses INI-style sections (for example `[actuator]`, `[motion control]`) with hierarchical settings. The file is read when you start or reset your board. V2 configuration is structured differently from V1, so refer to the [configuration guide](/configuring-smoothie) for proper formatting.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

When the drive appears, open the configuration file in a plain text editor (a [Text Editor](https://wiki.gnome.org/Apps/Gedit) is enough). See [Configuring Smoothie](/configuring-smoothie) for the filename and format for your board. Save the file, eject the drive, then reset the board to read the new settings. There is no need to recompile or flash the board.

{::nomarkdown}
<sl-alert variant="success" open>
  <sl-icon slot="icon" name="check-circle"></sl-icon>
  You can read more about configuring your Smoothieboard at <a href="/configuring-smoothie">Configuring Smoothie</a>
</sl-alert>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  The SD card can also be used to flash a more recent version of the firmware to your board. The pre-flashed firmware should work, but this is not always the case: see <a href="/getting-smoothie">where to get the binary file</a> and <a href="/flashing-smoothie-firmware">how to flash it via the SD card</a>.<br><br>It can also be used to store and play <a href="http://en.wikipedia.org/wiki/G-code">G-Code</a> files, see <a href="/player">Player</a>.
</sl-alert>
{:/nomarkdown}

USB Mass Storage is not the only thing you get when you connect the board. The board also exposes a [USB CDC](http://en.wikipedia.org/wiki/USB_communications_device_class) serial interface, allowing you to send G-code and receive answers. (There is also a DFU interface for flashing firmware, but that is mostly for developers.)

The CDC (serial) interface is the one host programs like [Pronterface](/pronterface) use to let you interact with your machine. If you are already familiar with it, you can try connecting right now and get an answer from the board. If not, it is all explained later in this guide.

## Connecting via the network

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/network-cables.png">
  <img src="https://assets.smoothieware.org/images/network-cables.png" alt="Network - Hope you have fewer cables than this" style="width: 320px; height: auto; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

The 4X and 5X can use Ethernet. If you have an early board, check whether you need to fit a magnetic RJ45 jack. The 3X has no Ethernet port.

Network connectivity is optional and disabled by default, but is easy to enable and configure if you have the appropriate hardware.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

On Prime, plug a network cable into the onboard Ethernet port (RJ45, with integrated PHY) on the board and into your router or switch, to connect directly to your local Ethernet network.

Network is disabled by default but is very easy to enable and configure. It is the recommended primary method of communicating with your V2 Smoothieboard.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Once you've enabled and configured the [network interface](/network), you can access a web interface the board serves and control the machine from your browser. You can also connect software that supports network connections (like [Pronterface](/pronterface) and [Visicut](https://visicut.org/)) to your Smoothieboard over the network.

You can find all the information you need about using the network interface here: [Network interface](/network).

## Updating your firmware

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/firmware-upgrade.png">
  <img src="https://assets.smoothieware.org/images/firmware-upgrade.png" alt="Updating the firmware" style="width: 320px; height: auto; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

Before starting, a very good idea is to ensure you have the latest firmware version. This is particularly useful if you ever need to ask for help, as people helping you will be assuming you have the latest version.

Before updating, save a copy of the configuration on your SD card.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

1. Download the latest `firmware.bin` file.
2. Copy it onto the SD card.
3. Reset the Smoothieboard (Reset button, or unplug and replug the power).

The new firmware will "flash" (you will see the LEDs on the board do a little "dance"), and you will then have the latest version.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

1. Download the latest firmware file (`flashme.bin`).
2. Copy it onto the SD card.
3. Reset the Smoothieboard V2.

The new firmware will "flash" (you will see the LEDs on the board do a little "dance"), and you will then have the latest version.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

You can find the file, and information on how to flash it, at [Flashing Smoothie Firmware](/flashing-smoothie-firmware). Use that guide to choose the right file and method for your board; it also shows how to check the running version after the update.

## Appendix: older wiki notes

This comes from the older wiki and has not been checked against the current firmware. Where the current firmware differs, the difference is stated.

The older wiki said of the Smoothieboard V1: "The Smoothieboard V1 can optionally be connected to an Ethernet network via USB-to-Ethernet adapter or external network expansion. This allows you to access a web interface the board can serve, and control the machine via your browser. It also allows you to connect software that supports it (like [Pronterface](/pronterface) and [Visicut](https://visicut.org/)) via the network." Which V1 boards have an Ethernet port is covered in the network section above; a USB-to-Ethernet adapter is not a supported way to get Ethernet on V1.

The older wiki described three V2 firmware update methods. Method 1 was the SD card (recommended for the first update): download the latest `firmware.bin`, copy it onto the SD card, reset the Smoothieboard V2. The current V2 firmware file is `flashme.bin`, as in the V2 steps above. Method 2 was a network update, once the network was configured, with a command:

```text
update http://example.com/firmware.bin
```

The current V2 firmware has no such `update` network command (V2 is updated from the SD card as above), so do not rely on it.
