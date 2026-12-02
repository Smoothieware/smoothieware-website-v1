---
title: "Mac drivers"
permalink: /mac-drivers
---

{::nomarkdown}
<span id="mac-drivers-and-usb-communication"></span>
{:/nomarkdown}

Plug the board into your Mac with a USB data cable. macOS already has the driver for the board's USB serial port.

## SD card issues on macOS

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

### Slow to eject {#v1-slow-to-unmount-due-to-spotlight-indexing}

The SD card shows up as a removable disk. If Finder takes a long time to eject it, Spotlight may still have the disk open.

#### Solutions

Add the Smoothie disk to Spotlight's privacy list. See [Apple's instructions for excluding a disk](https://support.apple.com/en-euro/guide/mac-help/mchl1bb43b84/27/mac/27).

The older wiki also gave these Terminal workarounds. Replace `Smoothie` with the name of the mounted disk.

```bash
mdutil -i off "/Volumes/Smoothie"
```

On older versions of macOS, you can also try putting this empty file on the card.

```bash
touch "/Volumes/Smoothie/.metadata_never_index"
```

Eject the disk in Finder before unplugging the board.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

### Accessing the SD card {#v2-improved-sd-card-handling}

The Mac sees the SD card once USB mass storage is enabled. See [USB mass storage](/usb#usage) for the controls on your board. Eject the disk in Finder before switching mass storage off or disconnecting the board.

{::nomarkdown}
</v2>
</versioned>

{:/nomarkdown}

## Serial communication

Look for `/dev/tty.usbmodem*`. If there is more than one device, unplug Smoothie and see which one disappears. Use that device in your serial program when you plug Smoothie back in.

For example, open it in Terminal with `screen /dev/tty.usbmodem1234 115200`. Use the name from your own Mac. You can also use CoolTerm, Serial, or [Pronterface](/pronterface).

## Related documentation

- [Connecting over USB](/usb)
- [Setting up the SD card](/sd-card)
