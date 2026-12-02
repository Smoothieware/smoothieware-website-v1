---
title: "Octoprint"
permalink: /octoprint
---

{::nomarkdown}
<span id="octoprint-connection-guide"></span>
{:/nomarkdown}

{::nomarkdown}
<a href="/images/octoprint.png">
  <img src="/images/octoprint.png" alt="Octoprint Screenshot" style="width: 320px; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

[Octoprint](http://octoprint.org) is a popular web interface for 3D printers that provides remote control and monitoring capabilities.

There are 3 different ways to connect Octoprint to Smoothie: Ethernet (network connection via socat), USB (direct USB serial connection) and UART pins (serial connection via the UART pins).

[OctoPrint](https://octoprint.org) talks to Smoothie through a serial port. Start with [USB](/connecting-smoothie) if the printer and the OctoPrint host are next to each other. You can also use a [hardware serial connection](/uart) or make a serial port on the host that forwards to Smoothie over Ethernet.

## Connecting via Ethernet

Octoprint can't connect via network natively, so we use `socat` (a fork of the famous `netcat`) to create a local pipe that routes traffic to Smoothie. Use it to make a local serial device for OctoPrint. First set up [Ethernet](/network) and enable the V1 Telnet server or the V2 network shell. The examples below use port 23. Keep the board and OctoPrint host on your machine network.

### Step 1: Install socat

First install it (all the following examples are for [OctoPi](https://octopi.octoprint.org)):

```bash
sudo apt-get install socat
```

### Step 2: Test the socat connection

Now try this command (replace `SMOOTHIE_IP` with your Smoothieboard address, like `192.168.0.10`):

```bash
sudo socat pty,wait-slave,link=/dev/ttySmoothie,perm=0660,group=tty tcp:SMOOTHIE_IP:23
```

You'll see no output (that's ok). Leave this running while you try the connection in OctoPrint.

### Step 3: Configure Octoprint

Proceed to Octoprint [Web UI](http://octopi.local).

Go to **OctoPrint Settings** → **Serial Connection**:

1. Set **Additional serial ports** to `/dev/ttySmoothie`
2. Save, then reopen the same settings page
3. Set **Serial Port** to `/dev/ttySmoothie`
4. Set **Baudrate** to maximum: `250000`
5. Save and close

### Step 4: Test the connection

Connect to the printer from OctoPrint. If it works, you can have `socat` start with the host.

### Step 5: Make socat persistent

On an OctoPi installation that runs `/etc/rc.local` at boot, open that file:

```bash
sudo nano /etc/rc.local
```

Go down with the ↓ key until you reach the end of the file. The last line is usually `exit 0`.

**Before this line** add the following (replace `SMOOTHIE_IP` with Smoothie IP address):

```bash
socat pty,wait-slave,link=/dev/ttySmoothie,perm=0660,group=tty tcp:SMOOTHIE_IP:23 &
```

Save & exit: `Ctrl+O`, `Enter`, `Ctrl+X`.

After the next boot, check that OctoPrint can still connect.

### Performance Note: Ethernet Can Be Slow

Try to print (stream) a file from OctoPrint, not from Smoothie's SD card. You may notice that it streams G-code awkwardly slowly, even on a fast network connection. This is a known issue for some users, which means you should prefer a USB connection to Ethernet for best performance. It might be fine for you: if the speed is good via `socat`, please leave a note somewhere.

Still, you can upload to the SD card (slow too: 1 MB/min for some users) and use OctoPrint to start and stop jobs and control the printer status. Try this before using the setup for a long print, and if you see pauses or slow transfers, try USB or [start the file from the SD card](/printing-from-sd-card).

USB is generally faster and more reliable than Ethernet for OctoPrint.

## Connecting via USB / UART

Connect the USB cable and select the serial port that appears on the OctoPrint host. If you are wiring directly to a UART, check the board's [serial pinout and signal voltage](/uart) first. See the [OctoPrint Smoothie setup guide](https://github.com/foosel/OctoPrint/wiki/Setup-OctoPrint-with-Smoothie) for the OctoPrint screens.

### Important Setting

Set the **"Ignore any unhandled errors from the firmware"** setting in OctoPrint to ensure smooth operation with Smoothie. Otherwise OctoPrint may stop a job on an error message from the firmware; its full text is in OctoPrint's Terminal tab. See [Troubleshooting](/troubleshooting) for the messages.

## Additional Resources

- [OctoPrint](https://octoprint.org)
- [OctoPi Downloads](https://octopi.octoprint.org)
- [Smoothie Ethernet setup](/network)
