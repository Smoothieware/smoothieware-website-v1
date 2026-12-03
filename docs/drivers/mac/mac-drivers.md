---
title: "Mac drivers"
permalink: /mac-drivers
---

{::nomarkdown}
<span id="mac-drivers-and-usb-communication"></span>
{:/nomarkdown}

Plug the board into your Mac with a USB data cable. macOS already has the driver for the board's USB serial port. Smoothieware works well on macOS without additional drivers: both V1 and V2 use standard USB CDC/ACM (a virtual serial port) and work out of the box.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

The Smoothieboard appears as both a USB mass storage device and a virtual serial port on macOS. While no drivers are required, there are some common SD card issues that Mac users should be aware of.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

V2 has better SD card access control through MSD mode (controlled by a pushbutton or a command). No additional drivers are required.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## SD card issues on macOS

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

### Slow to eject {#v1-slow-to-unmount-due-to-spotlight-indexing}

The SD card shows up as a removable disk. If Finder takes a very long time to eject it, Spotlight indexing may still have the disk open. This is especially noticeable when large STL files are on the card.

#### Solutions

**Solution 1: Disable Spotlight Indexing**

Add the Smoothie disk to Spotlight's privacy list. See [Apple's instructions for excluding a disk](https://support.apple.com/en-euro/guide/mac-help/mchl1bb43b84/27/mac/27).

You can also stop indexing from Terminal. Replace `Smoothie` with the name of the mounted disk. Type this command when the SD card is mounted; it disables Spotlight indexing for the Smoothie SD card volume, and needs to be re-run each time the SD card is mounted on a new Mac.

```bash
mdutil -i off "/Volumes/Smoothie"
```

Recommended where it works: place an empty file named `.metadata_never_index` at the volume root. It tells macOS not to index this volume, and it is persistent: it keeps working if you reformat the SD card and restore the marker file. On older versions of macOS, this is the method to try.

```bash
touch "/Volumes/Smoothie/.metadata_never_index"
```

Eject the disk in Finder before unplugging the board.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

### Accessing the SD card {#v2-improved-sd-card-handling}

The MSD (mass storage device) mode is controlled via a pushbutton or command, which prevents accidental USB mounting and Spotlight indexing issues. The Mac sees the SD card once USB mass storage is enabled. See [USB mass storage](/usb#usage) for the controls on your board. Eject the disk in Finder before switching mass storage off or disconnecting the board.

{::nomarkdown}
</v2>
</versioned>

{:/nomarkdown}

## Serial communication

Both V1 and V2 use standard USB CDC/ACM (virtual serial port) for communication. Look for `/dev/tty.usbmodem*` (the exact name may vary). If there is more than one device, unplug Smoothie and see which one disappears. Use that device in your serial program when you plug Smoothie back in.

For example, open it in Terminal with `screen /dev/tty.usbmodem1234 115200`. Use the name from your own Mac. You can connect using any serial terminal program, such as Screen (built into macOS), CoolTerm, Serial (Mac App Store), or [Pronterface](/pronterface) (recommended host software for 3D printing).

## Related documentation

- [Connecting over USB](/usb), general USB communication documentation
- [Setting up the SD card](/sd-card), SD card setup and usage
