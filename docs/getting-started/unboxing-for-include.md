
{::nomarkdown}
<span id="unboxing"></span>
{:/nomarkdown}

Smoothieboards come with firmware already installed. Leave the [SD card](/sd-card) in the board. It should already have a configuration file you can edit when you're ready to set up the machine.

If you want to send commands from your computer, pick a [host program](/software) and install it first.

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

{::nomarkdown}
<versioned>
<v1>
{:/nomarkdown}

Connect the board to your computer with a USB-B cable. The SD card should show up as a removable drive. Linux and macOS have the drivers already. On Windows 7 or 8, see [Windows drivers](/windows-drivers) if you can't open the serial port.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Connect the board to your computer with a USB-C cable that carries data. The serial port uses the drivers that come with Linux, macOS and current versions of Windows. If the SD card doesn't show up as a removable drive, check how to [enable USB mass storage](/usb) for your firmware.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

When the drive appears, open the configuration file in a plain text editor. See [Configuring Smoothie](/configuring-smoothie) for the filename and format for your board. Save the file, eject the drive, then reset the board to read the new settings. You can also copy G-code files to the card and [run them from there](/player).

You'll see a serial port too. [Pronterface](/pronterface) and other host programs use it to send G-code and read the replies.

## Connecting via the network

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

The 4X and 5X can use Ethernet. If you have an early board, check whether you need to fit a magnetic RJ45 jack. The 3X has no Ethernet port.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

On Prime, plug a network cable into the RJ45 jack on the board and into your router or switch.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Once you've enabled and configured the [network interface](/network), you can open the web interface in your browser or connect from a host program that supports network connections.

## Updating your firmware

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/firmware-upgrade.png">
  <img src="https://assets.smoothieware.org/images/firmware-upgrade.png" alt="Updating the firmware" style="width: 320px; height: auto; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

Before updating, save a copy of the configuration on your SD card. Use the [firmware flashing guide](/flashing-smoothie-firmware) to choose the right file and method for your board. The guide also shows how to check the running version after the update.
