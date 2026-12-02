
{::nomarkdown}
<span id="printing-milling-or-cutting-from-the-sd-card"></span>
{:/nomarkdown}

Copy your G-code file to the [SD card](/sd-card) first. Use a card reader, or copy it to the drive if your board shows the card as a USB drive. Eject the drive when the copy is done.

## Running files from the SD card

Check that the machine is ready to move before you start the file.

### Serial terminal

Connect to the board over [USB](/usb) with a serial terminal such as [CoolTerm](http://freeware.the-meiers.org) or [CuteCom](https://help.ubuntu.com/community/Cutecom). Send `help` for the [console commands](/console-commands), or send `play` with the full filename:

```text
play /sd/job.gcode
```

In [Pronterface](/pronterface), add an `@` before a console command. For example, send `@help` or `@play /sd/job.gcode`. You can also select a file with `M23 job.gcode` and start it with `M24`. See [Player](/player) for checking progress, pausing and ending the job.

### Web interface

If you have the Ethernet connection set up, you can transfer files and control playback over it. Follow the [network setup for your board](/network) to choose the right web interface or file transfer method. On Smoothieboard V1, do not reload the web page while a file is running.

### Panel

On Smoothie V1 with a [supported panel](/panel), you can choose and start a file with the panel menus. Pause or stop it there if your panel has those controls.
