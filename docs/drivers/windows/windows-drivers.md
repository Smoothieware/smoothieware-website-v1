---
title: "Windows drivers"
permalink: /windows-drivers
---

{::nomarkdown}
<span id="smoothie-drivers-for-windows"></span>
{:/nomarkdown}

If you run Windows, you may need a driver for the virtual serial port over USB. Both Smoothieware V1 and V2 use a standard virtual serial port (CDC/ACM) over USB, so the same driver compatibility applies to both. Whether you need to install anything depends on your Windows version.

## Windows 10 and Later

There is no need to install drivers on Windows 10 (released in 2015) or later. USB serial drivers are built into the operating system and it should all work out of the box. Windows 10 and later also recognize the composite USB device of V2 without additional drivers.

Installing the drivers on Windows 10 or later may even cause trouble. Only install drivers if you are using Windows 8.1 or earlier.

Plug Smoothieboard into your computer. Windows should [load its own USB serial driver](https://learn.microsoft.com/en-us/windows-hardware/drivers/usbcon/usb-driver-installation-based-on-compatible-ids). Open Device Manager and look under **Ports (COM & LPT)** for the port. Use that port in your [host program](/software).

If the port doesn't appear, make sure your cable carries data and try another USB port. See the [USB guide](/usb) for more checks. The downloads below are for Windows 8.1 and earlier, and are for V1 boards.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

## Installers Windows 2000 through Windows 8

For Windows 2000, Vista, 7 or 8 (32-bit or 64-bit), download [smoothieware-usb-driver-v1.1.exe](/images/windows-drivers/smoothieware-usb-driver-v1.1.exe). Windows 8.1 is known to not like this newer driver. For Windows 8.1, use the v1.0 driver ZIP below and install it by hand.

These drivers are for Smoothieware V1 hardware only.

## Using the Installers

Download the installer and run it. After that, Smoothieboard's USB serial should be recognized automatically.

### What's New in v1.1

- Support for second USB serial port (not compatible with having USB mass storage disabled)
- Removed the "!" from the Smoothie DFU device in Windows Device Manager

## Driver Files

For manual installation:

- Windows 2000/Vista/7/8 (64bit/32bit): [smoothieware-windows-signeddriver-v1.1.zip](/images/windows-drivers/smoothieware-windows-signeddriver-v1.1.zip)
- Windows 8.1: [smoothieware-windows-signeddriver-v1.0.zip](/images/windows-drivers/smoothieware-windows-signeddriver-v1.0.zip)

## How to Install the Driver Files Manually

This is just in case the installer doesn't work, or one is running Vista. The installer is new and has not received much testing.

If it didn't work for you, please [contact us](mailto:wolf.arthur@gmail.com).

### Step 1: Download and Extract

Download the driver files zip and unzip it somewhere. You can use whatever you like so long as you remember it later.

The Smoothie SD card might be a convenient place in case you end up needing the driver in the future.

### Step 2: Open Device Manager

Click the "start" button and pull up the control panel. From there, we want to open the device manager.

### Step 3: Locate the Device

Now we need to locate the device to install. If you are using an old firmware, you may find an unknown "CDCMSC DEVICE".

If you are using a recent version of Smoothieware, you may find up to two "Smoothie Serial" devices.

Here is an example of what you might see on recent firmware:

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/windows-drivers/cp.jpg">
  <img src="https://assets.smoothieware.org/images/windows-drivers/cp.jpg" alt="Control Panel" style="width: 640px; max-width: 100%; height: auto; display: block; margin: 2rem auto;"/>
</a>
{:/nomarkdown}

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/windows-drivers/dm.jpg">
  <img src="https://assets.smoothieware.org/images/windows-drivers/dm.jpg" alt="Device Manager" style="width: 640px; max-width: 100%; height: auto; display: block; margin: 2rem auto;"/>
</a>
{:/nomarkdown}

### Step 4: Update Driver Software

Right-click the first one and select "Update Driver Software"

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/windows-drivers/uds.jpg">
  <img src="https://assets.smoothieware.org/images/windows-drivers/uds.jpg" alt="Update Driver Software" style="width: 640px; max-width: 100%; height: auto; display: block; margin: 2rem auto;"/>
</a>
{:/nomarkdown}

### Step 5: Locate the Driver

Find where you unzipped the driver to

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/windows-drivers/findthedriver.jpg">
  <img src="https://assets.smoothieware.org/images/windows-drivers/findthedriver.jpg" alt="Find the Driver" style="width: 640px; max-width: 100%; height: auto; display: block; margin: 2rem auto;"/>
</a>
{:/nomarkdown}

### Step 6: Verify Installation

You should now have a recognized "Smoothie Virtual Serial Port".

You might have two of them if that option is enabled in the config. **Note that your COM ports might be different numbers** (mine are 9 and 10).

The port numbering can be changed through the advanced port properties, but you shouldn't really need to do that.

Also, note that "smoothie DFU" is still unrecognized. This is fine. You can ignore that.

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/windows-drivers/done.jpg">
  <img src="https://assets.smoothieware.org/images/windows-drivers/done.jpg" alt="Driver Installed" style="width: 640px; max-width: 100%; height: auto; display: block; margin: 2rem auto;"/>
</a>
{:/nomarkdown}

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

V2 normally uses the Windows built-in USB drivers. On older Windows versions, the legacy V1 driver packages are not guaranteed to work with V2.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Does None of This Work for You?

There are some Windows machines that do not seem to like any of these drivers. These problems do not seem tied to a specific version of Windows.

In order to find the cause, we would appreciate submissions of hardware information from affected machines.

If you have a machine that does not like these drivers, or the port still fails to show up, please complete the steps found on the page below, follow [How to submit Windows system information](/windows-systeminfo) so we can see what Windows detected.

Hopefully, this will help us identify a pattern to the problem which could help us come up with a solution.
