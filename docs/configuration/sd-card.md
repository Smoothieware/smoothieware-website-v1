---
permalink: /sd-card
layout: default
title: SD Card
---

{::nomarkdown}
<span id="sd-card"></span>
{:/nomarkdown}

The SD card holds your configuration, firmware updates and G-code files. You can [run a file from the card](/printing-from-sd-card) without the computer sending each move. With a supported [panel](/panel), you can also choose and start a file at the machine.

When the Smoothieboard is connected to a computer by USB, the SD card presents as a removable drive on boards and builds that support it. See [USB](/usb) for connection options. G-code files stored on the card can be played without a host computer; a display [panel](/panel) is useful for fully host-free operation.

## Important Warning About SD Card Access

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  It is not recommended to let the card auto mount, and it is highly recommended to keep it unmounted at all times except when files need to be copied. This is especially true on Macs, which like to randomly read and write the card; if that happens during a print it causes pauses and other printing problems. Eject the card on the computer when you finish copying files. On Smoothieboard V1, reset the board after ejecting so it can reread the filesystem. Keep the card unmounted on the computer while a job is running. Background reads and writes can interrupt playback, and letting both the computer and Smoothie write the card can corrupt it.
</sl-alert>
{:/nomarkdown}

If macOS keeps mounting the drive when you plug in Smoothie, see [how to disable automatic mounting](https://wolfpaulus.com/jounal/mac/noautomount/).

## Files That May Be Found on the SD Card

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

| File | Description |
| ---- | ----------- |
| **FIRMWARE.CUR** | Copy of firmware file currently flashed onto the Smoothieboard |
| **config** or **config.txt** | One or the other, not both. Defines Smoothieware configuration options needed for the attached device |
| **config-override** | Created when the G-code <mcode>M500</mcode> is played. See [supported G-codes](supported-g-codes) |
| **on_boot.gcode** | Played on startup of Smoothieboard. Can be used to initialize the Smoothie driven device. See [commands to run at startup](/on-boot-gcode). |
| **firmware.bin** | Firmware update file. If present, is flashed onto the Smoothieboard and renamed to FIRMWARE.CUR after the update completes |

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

| File | Description |
| ---- | ----------- |
| **FIRMWARE.CUR** | Not created by V2 (see the firmware update files below). |
| **config.ini** | Main configuration file. Defines Smoothieware configuration options needed for the attached device (V2 uses INI format with sections). |
| **config-override.ini** | Settings saved with <mcode>M500</mcode>. See [supported G-codes](/supported-g-codes). |
| **on_boot.gcode** | Played on startup of Smoothieboard. Can be used to initialize the Smoothie driven device. See [commands to run at startup](/on-boot-gcode). |
| **flashme.bin** | Firmware update for Smoothieboard V2 Prime. |
| **flashme.old** | The update file after flashing on Prime. Keep a separate copy of your previous firmware if you may need it again. |

{::nomarkdown}
</v2>
</versioned>

{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Tip:</strong> The <code>on_boot.gcode</code> file is particularly useful for running initialization commands every time your machine starts. See <a href="/on-boot-gcode">on_boot.gcode documentation</a> for more details.
</sl-alert>
{:/nomarkdown}

## Setting Up a New SD Card

New SD cards are normally formatted as FAT32/VFAT so you can simply copy the firmware file and the config file to the SD card.

### Reformatting an SD Card

If you need to reformat an SD card:

**Windows/Mac:** Search for 'format SD card FAT32' and use your operating system's disk utility.

**Linux:** You can use GUI interfaces or on the command line:

- Use `cfdisk` (partition type 0C) for partitioning
- Use `mkfs.vfat` for formatting

### Getting the Firmware

Get the binary for your board from [Getting Smoothie](/getting-smoothie). Use the [firmware update instructions](/flashing-smoothie-firmware) for your board. The V1 bootloader looks for `firmware.bin`. On V2 Prime, the running firmware looks for `flashme.bin`.

### Getting the Config File

Use your existing machine config, or start with an example for your board from [Configuring Smoothie](/configuring-smoothie). Put it in the root of the card. V1 reads `config` or `config.txt`. V2 reads `config.ini`.

## SD Card Requirements

{::nomarkdown}
<span id="sd-card-requirements-1"></span>
{:/nomarkdown}

Use a FAT32 card. If you are replacing a card, start with one up to 32 GB. Transfer speed varies with the card, board and how you access it. The Smoothieboard only needs the config file on the card to work. The full specifications are in the [appendix](#appendix-sd-card-details).

## Troubleshooting

1. Power down the board, ensure the card is properly seated in the slot, reseat it if it is not, and check that the card is not write-protected (its write-protect switch, if you use a full-size adapter) if you use a full-size adapter.
2. Check the config filename in the root of the card, including its extension.
3. If the card still gives errors, save its files on your computer before reformatting it as FAT32. Try a different card if the problem comes back.
4. Check that the config filename is exactly as the firmware expects, including case, as some systems are case sensitive.

## Further Reading

- [Getting Smoothie firmware](getting-smoothie)
- [Configuring Smoothie](configuring-smoothie)
- [on_boot.gcode](/on-boot-gcode)
- [Supported G-codes](supported-g-codes)
- [Player module](/player)
- [Printing from the SD card](/printing-from-sd-card)

## Appendix: SD card details

{::nomarkdown}
<span id="appendix-sd-card-details"></span>
{:/nomarkdown}

### Card specifications

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

- Interface: SPI (Serial Peripheral Interface), about 400-500 KB/s.
- Format: FAT32/VFAT.
- Recommended size: 2 GB to 32 GB.
- Class 4 or higher is recommended for good performance.
- Avoid cards larger than 32 GB, as they may have compatibility issues.
- The SPI interface is slow, which can cause delays when loading large G-code files.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

- Interface: SDIO (SD Input/Output, the SDMMC peripheral of the processor), about 10-25 MB/s, so 20 to 50 times faster than V1.
- Format: FAT32/VFAT. The filesystem code in the V2 firmware is also built with exFAT support, but FAT32 is what the documentation and the examples use.
- Recommended size: 2 GB to 32 GB.
- Class 4 or higher is recommended for good performance.
- Avoid cards larger than 32 GB, as they may have compatibility issues.
- The fast SDIO interface means that large G-code files load quickly.

{::nomarkdown}
</v2>
</versioned>

{:/nomarkdown}

### Firmware update files

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Copy the firmware binary to the card as `firmware.bin`. On boot, the Smoothieboard flashes itself and renames the file to `FIRMWARE.CUR`, which stays on the card as a copy of the firmware currently flashed.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Copy the firmware binary to the card as `flashme.bin`, then reset the board (or use the `flash` console command). The firmware flashes itself and renames the file to `flashme.old`. V2 does not create a `FIRMWARE.CUR` file, and does not look for `firmware.bin`.

{::nomarkdown}
</v2>
</versioned>

{:/nomarkdown}
