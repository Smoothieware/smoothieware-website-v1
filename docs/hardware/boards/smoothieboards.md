---
title: "Smoothieboards"
permalink: /smoothieboards
redirect_from:
  - /smoothieboard
---

{::nomarkdown}
<span id="smoothieboards"></span>
{:/nomarkdown}

Smoothieboards run Smoothieware and control the motors, heaters and other parts of your machine. If you already have a board, check what's printed on it before choosing the wiring guide or downloading firmware.

## Available Boards Quick Reference

{::nomarkdown}
<span id="detailed-specifications-comparison"></span>
{:/nomarkdown}

| Board | On-board stepper drivers | Where to start |
|-------|--------------------------|----------------|
| v1 3X, 4X or 5X | 3, 4 or 5 A5984 | [Smoothieboard v1 guide](/smoothieboard-v1) |
| v2 Prime | 4 TMC2660 or 4 TMC2590 | [Smoothieboard v2 Prime guide](/smoothieboard-v2-prime) |

There are also drawings and photos of the old [v2 Mini](#smoothieboard-v2-mini) and [v2 Pro](#smoothieboard-v2-pro) designs. For the differences between the boards that shipped, see [v1 and v2 differences](/smoothieboard-v2-differences).

## Smoothieboard v2 (v2-prime)

[![Smoothieboard v2 Prime](https://assets.smoothieware.org/images/v2-prime.png)](https://assets.smoothieware.org/images/v2-prime.png)

### Features

Prime uses an STM32H745, an SDIO card interface and nine Gadgeteer headers. Check whether you have the TMC2660 or TMC2590 variant before choosing motor current. Both have four drivers, so count the motors you need to run independently before you start. For the pinout and what each header can do, see the [Prime expansion headers](/smoothieboard-v2-prime#gadgeteer-expansion-headers).

### Documentation & Purchase

Use the [Prime guide](/smoothieboard-v2-prime) to wire the board and find the firmware and configuration. See [Getting a Smoothieboard](/getting-smoothieboard) for where to get one.

## Smoothieboard v2-mini

[![Smoothieboard v2 Mini prototype](https://assets.smoothieware.org/images/v2-mini.png)](https://assets.smoothieware.org/images/v2-mini.png)

### Planned Features

The old Mini design was meant to be a small board for a machine with just a few motors and outputs, for example a printer without a heated bed. The plan was to use the LPC4330, four drivers and expansion headers, with connectors you'd solder on yourself. The original Mini didn't go into production. The [archived project update](https://web.archive.org/web/2020/http://smoothieware.org/blog_15) has more about the plans for the Mini and Pro.

[![Smoothieboard v2 Mini render](https://assets.smoothieware.org/images/recovered/smoothieboard-v2-mini.png)](https://assets.smoothieware.org/images/recovered/smoothieboard-v2-mini.png)

## Smoothieboard v2-pro

[![Smoothieboard v2 Pro design](/images/v2-pro.png)](/images/v2-pro.png)

### Planned Features

The old Pro design was meant to have five drivers and an FPGA for step generation. Like the Mini, the LPC4330 Pro didn't go into production. See [the original Smoothieboard v2](/smoothieboard-v2-original) for why the project changed chips and which board shipped.

## Smoothieboard v1

[![Smoothieboard v1](/images/smoothieboard-fritzing.png)](/images/smoothieboard-fritzing.png)

### Features

The v1 boards use an LPC1769 and come in three versions. The 3X, 4X and 5X have different numbers of motor drivers and different heater and fan outputs. See the [v1 variant table](/smoothieboard-v1-specifications#board-variants) before you choose a connector or plan your wiring.

### Documentation & Purchase

Start with the [Smoothieboard v1 guide](/smoothieboard-v1) for wiring and configuration, or see [Getting a Smoothieboard](/getting-smoothieboard) for purchase links.

## Choosing a Board

Start by counting your motors. A three-axis printer with one [extruder](/extruder-guide) usually needs four drivers. If you have a second extruder or an extra axis with its own motor, check whether you need another driver. The [stepper motor guide](/stepper-motors) covers both on-board and external drivers.

Check your heaters and fans against the [MOSFET output table](/mosfets-table). If you're adding inputs or outputs on a Prime, see the [extension board list](/extension-boards) and check the requirements for the board you want to use.
