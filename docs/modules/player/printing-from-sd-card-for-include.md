
{::nomarkdown}
<span id="printing-milling-or-cutting-from-the-sd-card"></span>
{:/nomarkdown}

Printing, milling or cutting from the SD card on Smoothieboard is easy.

Copy your G-code file to the [SD card](/sd-card) first. You can do this by moving the SD card to your computer and copying the files to it, or simply copy the files to the card when it mounts on your desktop (or when your board shows the card as a USB drive). Eject the drive when the copy is done. If it isn't mounting automatically, you are probably running Linux and have automount disabled. You can change that or manually mount it.

The other option is to use the built-in [Web Server](/network) if you have installed the RJ45 connector and an ethernet connection to the board. You can upload files to the SD card with this convenient web interface.

## Running files from the SD card

Now, with your G-code files on the SD card, there are a few options to run them from there. Check that the machine is ready to move before you start the file.

### Serial terminal

Connect to the board over [USB](/usb) with a serial terminal such as [CoolTerm](http://freeware.the-meiers.org) (OSX, Windows, Linux) or [CuteCom](https://help.ubuntu.com/community/Cutecom) (OSX and Linux). Once connected, send `help` for the [console commands](/console-commands), or send `play` with the full filename:

```text
play /sd/job.gcode
```

If you use [Pronterface](/pronterface) with your 3D printer, you can use its built-in serial terminal feature: prefix serial commands with an `@`. For example, once connected send `@help` and it will list all of the available commands, or `@play /sd/job.gcode`. You can also use the `M24` G-code to play files from the SD card (see [Supported G-codes](/supported-g-codes)): select a file with `M23 job.gcode` and start it with `M24`. See [Player](/player) for checking progress, pausing and ending the job.

### Web interface

If you have the Ethernet connection set up, you can transfer files and control playback over it. Follow the [network setup for your board](/network) to choose the right web interface or file transfer method. On Smoothieboard V1, do not reload the web page while a file is running.

### Panel

If you have a [panel](/panel) (like the [RepRapDiscount GLCD](http://reprap.org/wiki/RepRapDiscount_Full_Graphic_Smart_Controller)) on Smoothie V1, you can choose and start a file with the panel menus. Pause or stop it there if your panel has those controls.
