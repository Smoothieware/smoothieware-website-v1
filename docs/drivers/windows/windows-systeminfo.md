---
permalink: /windows-systeminfo
layout: default
title: Submit Windows System Information
---

{::nomarkdown}
<span id="how-to-submit-windows-system-information"></span>
{:/nomarkdown}

If Windows still can't see the board after you've tried the [USB and driver checks](/windows-drivers), we may ask you for a System Information file from the computer that has the problem. The driver problems seem to only affect some computers, and do not seem specific to which version of Windows is being run. With reports from multiple affected machines, we hope to identify the specific cause of the problem. These steps apply to both Smoothieware V1 and V2, as both use the same USB driver and run into similar hardware-specific issues.

## Steps to Submit System Information

Please perform the following steps on the computer with the driver difficulties:

1. Plug the Smoothieboard into a USB port of the computer.
2. Press `Windows+R`, type `msinfo32`, and press Enter.
3. In the "System Information" application, press `Ctrl-S` or select "File", and "Save..." from the menu.
4. Save the `.nfo` file somewhere you can find it, with a filename that includes your name or alias, the computer's name, and the date of export. Review the system information before sharing it.
5. Email the file to [wolf.arthur@gmail.com](mailto:wolf.arthur@gmail.com). Say which Smoothieboard you have and what happens when you plug it in.

Thank you for your help!
