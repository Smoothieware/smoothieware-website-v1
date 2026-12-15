---
title: "Smoothieboards"
permalink: /smoothieboards
redirect_from:
  - /smoothieboard
---

{::nomarkdown}
<span id="smoothieboards"></span>
{:/nomarkdown}

The Smoothieboards are numerical fabrication controllers designed to run the Open-Source [Smoothieware](/smoothie) firmware, by a community of volunteers. They control the motors, heaters and other parts of your machine. If you already have a board, check what's printed on it before choosing the wiring guide or downloading firmware.

They come in a range of different versions, with different feature sets and advantages.

All Smoothieboards are designed to run on the most powerful hardware in their price range at the time of their conception, to be easy to expand for new and adventurous uses, to be easy to develop on, and to be simple to use for normal users.

## Available Boards Quick Reference

| Board | Status | Processor | On-board stepper drivers | Best for | Where to start |
|-------|--------|-----------|--------------------------|----------|----------------|
| v1 3X, 4X or 5X | In production | LPC1769 (120MHz) | 3, 4 or 5 A5984 | Budget builds, proven reliability | [Smoothieboard v1 guide](/smoothieboard-v1) |
| v2-mini | Postponed | LPC4330 | 4 Heroic | Budget v2 experience | see [below](#smoothieboard-v2-mini) |
| v2-pro | Never produced | LPC4330 + FPGA | 5 TMC drivers | High-end experimentation | see [below](#smoothieboard-v2-pro) |
| v2 Prime | In production | STM32H745 (480MHz) | 4 TMC2660 or 4 TMC2590 | High performance, configurable drivers | [Smoothieboard v2 Prime guide](/smoothieboard-v2-prime) |
| v2 Core | Retail listing | STM32H745 (480MHz) | None | Machines with external drivers | [Core buying advice](/getting-smoothieboard#choose-a-v2-board) |

For the differences between the boards that shipped, see [v1 and v2 differences](/smoothieboard-v2-differences).

## Detailed Specifications Comparison

This table compares the v1 models (3X, 4X and 5X) and v2 Prime. For v2 Core, see the [buying guide](/getting-smoothieboard#choose-a-v2-board). See the [v1 specifications](/smoothieboard-v1-specifications) and [Prime specifications](/smoothieboard-v2-prime) for the full details.

| Specification | **v1 (3X)** | **v1 (4X)** | **v1 (5X)** | **v2-prime** |
|---------------|-------------|-------------|-------------|--------------|
| **Status** | In production | In production | In production | In production |
| **Microcontroller** | LPC1769 (Cortex-M3) | LPC1769 (Cortex-M3) | LPC1769 (Cortex-M3) | STM32H745 (dual-core M7+M4) |
| **Clock Speed** | 120MHz | 120MHz | 120MHz | 480MHz (M7) + 240MHz (M4) |
| **Flash Memory** | 512kB | 512kB | 512kB | 2MB |
| **RAM** | 64kB | 64kB | 64kB | 1MB |
| **Stepper Drivers** | 3× A5984 | 4× A5984 | 5× A5984 | 4× TMC2660/2590 |
| **Max Microstepping** | 1/32 | 1/32 | 1/32 | 1/256 |
| **Motor Outputs** | 3 | 4 | 5 | 4 |
| **MOSFETs (small / large)** | 2 / 0 | 2 / 2 | 3 / 3 | see the [Prime guide](/smoothieboard-v2-prime) |
| **Ethernet** | Yes | Yes | Yes | Yes (Fast Ethernet) |
| **USB Ports** | 1× USB-B | 1× USB-B | 1× USB-B | 2× (USB-B + USB-A) |
| **SD Card** | Standard SPI | Standard SPI | Standard SPI | High-speed SDIO |
| **Expansion Ports** | Standard headers | Standard headers | Standard headers | 9× Gadgeteer (10-pin, reviewed P11/P12) |
| **Form Factor** | Full size | Full size | Full size | Optimized layout |
| **Best For** | 3-axis machines, deltabots | 3D printers, basic lasers | 5-axis machines, complex setups | High-end builds, expansion |

The older wiki listed the MOSFET outputs of these boards differently: v1 3X as 4 small MOSFETs (12.5A) and 2 large (30A), v1 4X and 5X as 6 small MOSFETs (12.5A) and no large ones, and v2-prime as multiple high-power MOSFETs. This has not been checked against the current board documentation, so use the table above and the [v1 specifications](/smoothieboard-v1-specifications) for the MOSFET numbers.

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Key Differences:</strong> The v2-prime offers significantly more processing power (4× faster), configurable TMC drivers, and more expansion options via Gadgeteer ports. The v1 boards remain excellent for budget-conscious builds and proven reliability, with the 3X/4X/5X variants offering different numbers of motor outputs to match your specific machine needs.
</sl-alert>
{:/nomarkdown}

## Smoothieboard v2 (v2-prime)

In production since 2023. The successor to the v1 board in the version 2 line of Smoothieboards. This is the current flagship board with significantly more power and advanced features.

[![Smoothieboard v2 Prime](https://assets.smoothieware.org/images/v2-prime.png)](https://assets.smoothieware.org/images/v2-prime.png)

### Features

{::nomarkdown}
<sl-alert variant="primary" open>
  <strong>Design Change:</strong> The v2 board was originally designed around an LPC4330 processor, but was redesigned with an STM32H745 due to chip shortages during COVID. See <a href="/smoothieboard-v2-original">Smoothieboard v2 Original (LPC4330)</a> for historical information about the cancelled design.
</sl-alert>
{:/nomarkdown}

- Dual-core STM32H745 (Cortex-M7 @ 480MHz + Cortex-M4 @ 240MHz) with 2MB flash and 1MB RAM
- 4× stepper drivers, [TMC2660](http://www.trinamic.com/products/integrated-circuits/details/tmc2660-pa/) or TMC2590, with 1/256 microstepping
- Driver features: SpreadCycle current control and StallGuard2 load detection; no StealthChop2. See the [revision-qualified Prime specifications](/smoothieboard-v2-prime#tmc-features-both-variants) for chip capabilities and firmware qualifications.
- MOSFETs to control heaters, fans, and high-current devices
- Dual USB: USB-B (computer connection) and USB-A (thumb drive)
- Fast Ethernet, with a built-in web interface, Telnet, and FTP
- Gadgeteer expansion: 9× 10-pin headers on the reviewed P11 Prime2660 and P12 Prime2590 revisions. Signals may share on-board functions; use the [numbered-header references](/smoothieboard-v2-prime#gadgeteer-expansion-headers).

Prime uses an STM32H745, an SDIO card interface and nine Gadgeteer headers. Check whether you have the TMC2660 or TMC2590 variant before choosing motor current. Both have four drivers, so count the motors you need to run independently before you start. For the pinout and what each header can do, see the [Prime expansion headers](/smoothieboard-v2-prime#gadgeteer-expansion-headers).

### Documentation & Purchase

Use the [Prime guide](/smoothieboard-v2-prime) to wire the board and find the firmware and configuration. [Buy v2 Prime from RoboSprout](https://www.robosprout.com/product/smoothieboard-v2-prime-2/), or [compare Prime and Core](/getting-smoothieboard#choose-a-v2-board) if you have external drivers.

## Smoothieboard v2-mini

[![Smoothieboard v2 Mini prototype](https://assets.smoothieware.org/images/v2-mini.png)](https://assets.smoothieware.org/images/v2-mini.png)

Development postponed.

### Planned Features

Because of COVID and tariffs, the development of v2-mini was postponed, and it was partially replaced by the main v2 board (v2-prime). The specifications below were based on the cancelled [LPC4330 design](/smoothieboard-v2-original).

A minimalistic version of the v2 board, designed to be as inexpensive as possible while still delivering the v2 experience. It's essentially just enough to run a 3D printer with no heated bed, a small laser cutter, or a CNC router. No extra goodies, and you have to solder the connectors yourself.

- 32-bit [Cortex-M4 LPC4330](http://www.nxp.com/products/microcontrollers-and-processors/arm-processors/lpc-cortex-m-mcus/lpc-cortex-m4/lpc4300-cortex-m4-m0/32-bit-arm-cortex-m4-m0-mcu-up-to-1-mb-flash-and-136-kb-sram-ethernet-two-high-speed-usb-lcd-emc:LPC4337FET256) with 8MB flash, 264kB RAM, and M0 co-processor
- 4× Heroic drivers with 1/128 microstepping
- USB-B (computer connection)
- SD card with fast access
- Standard expansion ports with a [series of plug-and-play boards](https://docs.google.com/document/d/1PKwoEB4zZQWxT4tJm48W-1_lBEOAGzk7noKMVmRszs4/edit?usp=sharing)
- Thermistors and MOSFETs to control heaters and fans
- No connectors pre-installed (DIY soldering required)

The old Mini design was meant to be a small board for a machine with just a few motors and outputs, for example a printer without a heated bed. The plan was to use the LPC4330, four drivers and expansion headers, with connectors you'd solder on yourself. The original Mini didn't go into production. The [archived project update](https://web.archive.org/web/2020/http://smoothieware.org/blog_15) has more about the plans for the Mini and Pro. Because v2 is being developed by awesome volunteers, we have no timetable or planned release date, so please stop asking.

[![Smoothieboard v2 Mini render](https://assets.smoothieware.org/images/recovered/smoothieboard-v2-mini.png)](https://assets.smoothieware.org/images/recovered/smoothieboard-v2-mini.png)

## Smoothieboard v2-pro

[![Smoothieboard v2 Pro design](/images/v2-pro.png)](/images/v2-pro.png)

Never produced.

### Planned Features

The specifications below were based on the cancelled [LPC4330 design](/smoothieboard-v2-original). An overpowered version of v2, designed for experimenting with intergalactic features and use on high-end machines.

- 32-bit [Cortex-M4 LPC4330](http://www.nxp.com/products/microcontrollers-and-processors/arm-processors/lpc-cortex-m-mcus/lpc-cortex-m4/lpc4300-cortex-m4-m0/32-bit-arm-cortex-m4-m0-mcu-up-to-1-mb-flash-and-136-kb-sram-ethernet-two-high-speed-usb-lcd-emc:LPC4337FET256) with 8MB flash, 264kB RAM, and M0 co-processor
- FPGA for step generation at very high rates and experimental features
- 5× high-power drivers: 3× [TMC262](http://15006.dcpserver.de/download.php?file=_articles/products/integrated-circuits/tmc262/_datasheet/TMC262_datasheet.pdf) (high power) + 2× [TMC2660](http://www.trinamic.com/products/integrated-circuits/details/tmc2660-pa/) with 1/256 microstepping
- Ethernet, USB-B (computer), and USB-A (thumb drive) connections
- SD card with fast access
- Many thermistors and MOSFETs to control heaters and fans
- Many standard expansion ports with a [series of plug-and-play boards](https://docs.google.com/document/d/1PKwoEB4zZQWxT4tJm48W-1_lBEOAGzk7noKMVmRszs4/edit?usp=sharing)

The old Pro design was meant to have five drivers and an FPGA for step generation. Like the Mini, the LPC4330 Pro didn't go into production. See [the original Smoothieboard v2](/smoothieboard-v2-original) for why the project changed chips and which board shipped.

## Smoothieboard v1

In production since 2013. Smoothieboard v1 was the first released Smoothieboard and has received several updates over the years. It has gone from an experimental project to a widely used system trusted by thousands of makers worldwide.

[![Smoothieboard v1](/images/smoothieboard-v1/smoothieboard-v1.svg)](/images/smoothieboard-v1/smoothieboard-v1.svg)

### Features

- 32-bit [Cortex-M3 LPC1769](http://www.nxp.com/products/microcontrollers-and-processors/arm-processors/lpc-cortex-m-mcus/lpc-cortex-m3/lpc1700-cortex-m3/512kb-flash-64kb-sram-ethernet-usb-lqfp100-package:LPC1769FBD100) @ 120MHz with 512kB flash and 64kB RAM
- 3 to 5 [A5984](http://www.allegromicro.com/en/Products/Motor-Driver-And-Interface-ICs/Bipolar-Stepper-Motor-Drivers/A5984.aspx) stepper drivers with 1/32 microstepping
- Ethernet and USB connections
- SD card to store configuration and G-code files
- Thermistors and MOSFETs to control heaters and fans
- Various inputs and outputs for extensibility
- Available in 3 versions: 3X, 4X, and 5X (different peripheral sets)

The v1 boards use an LPC1769 and come in three versions. The 3X, 4X and 5X have different numbers of motor drivers and different heater and fan outputs. See the [v1 variant table](/smoothieboard-v1-specifications#board-variants) before you choose a connector or plan your wiring.

### Documentation & Purchase

Start with the [Smoothieboard v1 guide](/smoothieboard-v1) for wiring and configuration, or see [Getting a Smoothieboard](/getting-smoothieboard) for purchase links, for example [RoboSprout](https://www.robosprout.com/). Technical details are in the [Smoothieboard v1 specifications](/smoothieboard-v1-specifications).

## Choosing a Board

Start by counting your motors. A three-axis printer with one [extruder](/extruder-guide) usually needs four drivers. If you have a second extruder or an extra axis with its own motor, check whether you need another driver. The [stepper motor guide](/stepper-motors) covers both on-board and external drivers.

Check your heaters and fans against the [MOSFET output table](/mosfets-table). If you're adding inputs or outputs on a Prime, see the [extension board list](/extension-boards) and check the requirements for the board you want to use.

**For most users**, we recommend:
- Budget-conscious or proven stability: [Smoothieboard v1](#smoothieboard-v1)
- High performance and expansion: [Smoothieboard v2-prime](#smoothieboard-v2-v2-prime)

Both boards are in active production and fully supported by the community.
