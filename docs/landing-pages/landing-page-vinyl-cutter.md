---
permalink: /landing-page-vinyl-cutter
title: "Retrofitting a vinyl cutter"
---

<span id="vinyl-cutter-controller-failed-upgrade-to-modern-control"></span>
<span id="why-vinyl-cutters-become-useless"></span>
<span id="common-problems"></span>
<span id="with-smoothieboard-v2"></span>
<span id="works-with-virtually-every-vinyl-cutter"></span>
<span id="large-format-professional-cutters"></span>
<span id="chinese-import-cutters"></span>
<span id="desktop-and-hobby-cutters"></span>
<span id="industrial-and-specialty-cutters"></span>
<span id="modern-vinyl-cutting-capabilities"></span>
<span id="precision-control"></span>
<span id="software-integration"></span>
<span id="production-features"></span>
<span id="designed-for-large-format-cutting"></span>
<span id="big-cutter-advantages"></span>
<span id="large-format-applications"></span>
<span id="upgrade-vs-replace-the-smart-business-choice"></span>
<span id="cost-comparison"></span>
<span id="business-benefits"></span>
<span id="professional-installation-support"></span>
<span id="installation-options"></span>
<span id="whats-included"></span>
<span id="support-resources"></span>
<span id="sign-shops-and-graphics-professionals-using-smoothieboard"></span>
<span id="success-stories"></span>
<span id="application-examples"></span>
<span id="professional-controller-specifications"></span>
<span id="hardware"></span>
<span id="connectivity"></span>
<span id="power-options"></span>
<span id="ready-to-upgrade-your-vinyl-cutter"></span>
<span id="smoothieboard-v2-prime---200"></span>
<span id="choose-your-configuration"></span>
<span id="vinyl-cutter-upgrade-kit-includes"></span>
<span id="resources-free"></span>
<span id="where-to-buy"></span>
<span id="upgrade-your-vinyl-cutter-to-modern-control"></span>

Before you replace a vinyl cutter's controller, find out which motors and drives it uses and how the blade is raised and lowered. Keep a note of each connector and check the supply voltage. This lets you work out which parts you can reuse.

## Wire and test one part at a time

See [stepper motor wiring](/stepper-motors) for the motion axes and [endstop setup](/guide-endstops) for any home switches. Check what the blade actuator needs before selecting an output. If it can be driven by a digital output, the [Switch module](/switch) lets you assign an on and off command. Check the load against the [output ratings](/mosfets-table).

## Check your cutting software

Make sure your software can produce G-code for the machine. Check the units, blade commands and where the job starts. Try the movement with the blade raised before cutting a small test shape. See [connecting to Smoothie](/connecting-smoothie) for how to send the test file.


## Why replace the controller

Many vinyl cutters and plotters (thousands, according to the older version of this page) are thrown away when their controller fails and no replacement can be found. Other reasons to replace one are poor cutting of detailed designs, software that no longer works with the machine, inaccurate large format cutting, and missing features such as weeding lines and registration marks. A Smoothieboard V2 can drive the motors of most of these machines, and costs a lot less than a new cutter. The older version of this page said it works with virtually any vinyl cutter, from desktop units to large format plotters, and listed over 200 supported cutter models. That model count has not been checked, and the list of machine families below is the only list we have.

The board costs about $200 (as of the older version of this page), sold by Robosprout (see below).

Compared with the old controllers it replaces, the points that were listed are: it works with most cutters, the cutting quality is good, it works with current software, it controls large machines precisely, and it has advanced features and can be expanded with extra features.

The older page also listed these as headline points: professional cutting quality, a business-smart investment (a cost-effective upgrade solution compared with replacing equipment), and future-proof open hardware.

## Machines it can be used on

These are the families of machines people have asked about. The list is not a guarantee, what matters is that the motors and the blade actuator can be driven by the board (see the specifications below).

- Large format professional cutters: Roland (Camm-1, GX, CX), Graphtec (CE, FC), Mimaki (CG), Summa (D, S, F), US Cutter (LaserPoint, MH, Titan).
- Chinese import cutters: Refine, Redsail, Rabbit, and the 28", 34" and 48" cutters from various makers, plus large format imports from multiple manufacturers, and DIY and custom large format cutters.
- Desktop and hobby cutters: older Cricut models, Silhouette, older Brother ScanNCut, USCutter MH, Vinyl Express desktop models, all with the controller replaced.
- Industrial and specialty machines: textile cutters for fabric and garments, print-and-cut machines, sign plotters of any age, custom built cutting machines.

## What it can do

- Precision: high step resolution for detailed cutting, smooth acceleration for clean curves, consistent pressure control, accurate tool positioning on large machines, and path planning for complex designs.
- Software: any software that produces G-code for the machine, including output from vector software such as Illustrator and CorelDRAW through a G-code export, and sign making software. The board can be controlled over the network. The older page also listed compatibility with modern design software and with production workflows.
- Production: several tool heads (cutting, plotting, perforating), registration mark systems for print-and-cut, weeding lines, and batch cutting. Most of these depend on your software and configuration, not on the board alone.
- The older page also listed production optimization features and a production workflow compatibility (not checked).

## Large machines

- High torque stepper drivers for heavy cutting heads, and external drivers for very large machines.
- Network connectivity, so the machine can be on the shop floor and the computer elsewhere.
- Real-time monitoring and status feedback, and an emergency stop and other safety features.

Typical uses are vehicle graphics and wraps, large signage, architectural graphics, textile pattern cutting, industrial pattern making and wallpaper production.

## Upgrade or replace

- A new large format cutter costs $5,000 to $20,000 or more. The Smoothieboard is about $200 plus the time to install it (check the seller for the current price).
- Downtime is the time of the upgrade (minimal), instead of weeks of waiting for new equipment.
- The cost of the upgrade is often earned back within the first few jobs (older page claim, not measured).
- You keep the mechanics and the investment you already made, and replace an aging controller with an open hardware one that you can maintain yourself.
- The new features extend the life of the equipment, and the documentation and support are there for long-term maintenance.
- Comprehensive documentation, video tutorials for common setups, a community forum for user-to-user help, email support for technical questions, and regular firmware updates.

## Installing it

You can do it yourself with the guides on this site, which are step by step for technical users. The older page also listed a network of qualified installers for a professional installation, and phone support from the seller during the installation (not verified, ask the seller). The community can help with troubleshooting: ask on the community forum, or by email for technical questions. Firmware updates are released regularly. The board is sold by [Robosprout](https://www.robosprout.com) in the USA, who ship worldwide. Pick the stepper driver for your machine:

- TMC2660 (1.2 to 2.2A): standard vinyl cutters.
- TMC2590 (2.5 to 4.6A): large format and heavy cutting.

Use the wiring pages linked above, the configuration pages, and the troubleshooting pages for the rest of the setup.

The older page described a vinyl cutter upgrade kit. As described there, the kit was:

- A Smoothieboard V2 Prime controller.
- Pre-configured firmware for vinyl cutting.
- An installation guide specific to your cutter type.
- Configuration files for popular cutter models.
- Wiring diagrams and pinouts, and software setup guides.
- Access to technical support and to the community forum.

Free resources: step-by-step installation guides, wiring diagrams for common cutters, software setup tutorials, troubleshooting guides, a video tutorial for common setups, and the community knowledge base. Whether a given seller ships the kit contents above has not been checked.

Examples of who uses cutters like these:

- Vehicle wrap shops: large format precision cutting.
- Sign making businesses: consistent quality production.
- Textile manufacturers: pattern cutting automation.
- Educational institutions: student project equipment (also graphics professionals using refurbished cutters).
- Print shops: in-house cutting.

## Board specifications

- Processor: STM32H745, dual core 32-bit, with 1MB of flash and 1MB of RAM (enough for complex designs).
- Stepper drivers: TMC2660 or TMC2590, several motor driver configurations, 63 GPIO for expansion.
- Connectivity: Ethernet, USB device and host, and other communication interfaces, with real-time status and network control.
- Power: input voltage 12V to 48V, several power input options, high current motor drivers, integrated power management, and external driver support for very large machines.

Smoothieboard V2 is certified open hardware by OSHWA (FR000021).

The older version of this page said the board has been used in thousands of vinyl cutting applications worldwide (this has not been checked), and that upgrading saves thousands compared with new equipment.

Found an error on this page? [Contact us](mailto:wolf.arthur@gmail.com), we would appreciate it.
