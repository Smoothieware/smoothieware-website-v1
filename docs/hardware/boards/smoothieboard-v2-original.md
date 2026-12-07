---
title: "Smoothieboard v2 original"
permalink: /smoothieboard-v2-original
---

{::nomarkdown}
<span id="smoothieboard-v2-original-lpc4330---cancelled-design"></span>
<span id="current-status"></span>
<span id="frequently-asked-questions"></span>
{:/nomarkdown}

The first Smoothieboard v2 prototypes used an NXP LPC4330. We never made production boards with that chip. If you have a v2 Prime and want to wire it up or update its firmware, use the [Smoothieboard v2 Prime guide](/smoothieboard-v2-prime). That's the board we shipped, and it uses an STM32H745.

## What happened

{::nomarkdown}
<span id="the-timeline"></span>
<span id="why-lpc4330-was-cancelled"></span>
<span id="why-stm32h745-was-chosen"></span>
<span id="why-the-3-year-delay"></span>
<span id="lessons-learned"></span>
<span id="design-flexibility"></span>
<span id="supply-chain-risk"></span>
<span id="transparent-communication"></span>
<span id="crisis-as-opportunity"></span>
<span id="historical-significance"></span>
{:/nomarkdown}

We ran the Kickstarter in 2019 with the LPC4330 design. By the time we went to order chips for the last prototype run, we couldn't get any. Without those prototypes we couldn't check the last changes, and without more chips we couldn't make boards for the backers anyway.

Kliment helped redesign the board around the STM32H7. We could buy those chips at the time, and Jim Morris was able to port the firmware over and do CNC work with the new setup. There was still a new board to build and test, and we had to find parts for it. In particular, the TMC2590 drivers kept getting pushed back by suppliers, so we made a version with TMC2660 drivers as well.

Chris Cecil wrote up [the original prototype work](https://www.robosprout.com/smoothieboard-v2-prototyping-update-1/) and [the switch to the new design](https://www.robosprout.com/status-of-smoothieboard-v2-september-2021-update/) while all of this was going on.

## The LPC4330 design

{::nomarkdown}
<span id="planned-specifications-lpc4330-design"></span>
<span id="why-lpc4330-made-sense-at-the-time"></span>
{:/nomarkdown}

### Microcontroller

The LPC4330 had a Cortex-M4 and a Cortex-M0. Like the LPC1769 on [Smoothieboard v1](/smoothieboard-v1), it was from NXP's LPC family, but the LPC4330 needed an external flash chip. The STM32H745 on the production Prime has a Cortex-M7 and a Cortex-M4, more RAM, and flash on the chip itself.

### Stepper drivers

The original Prime prototypes used TMC2660 drivers. There's a note about running these on an actual machine in the [Kickstarter updates](https://www.kickstarter.com/projects/arthurwolf/smoothieboard-v2/updates). The move to the TMC2590 and then to two driver options was part of the redesign. See the [Prime guide](/smoothieboard-v2-prime) for the driver options on the boards that shipped.

### Expansion and storage

{::nomarkdown}
<span id="other-planned-features"></span>
{:/nomarkdown}

The redesign kept the Gadgeteer expansion idea. The original board also had a Raspberry Pi connector, which gave us trouble on the prototypes. We dropped it and planned to connect the Pi through an expansion board instead. For what's available on the production board, see the [expansion board list](/extension-boards) and [Smoothieboard v2 schematic](/smoothieboard-v2-schematic).

## Prototypes

The old firmware was far enough along to run a 3D printer and a laser on LPC4330 prototypes. That's the hardware shown in the early updates. The production board uses a different chip, so use the [current firmware instructions](/getting-smoothie) for the board you actually have.

## What Kickstarter backers received

{::nomarkdown}
<span id="kickstarter-campaign"></span>
<span id="the-comparison"></span>
{:/nomarkdown}

The campaign showed three designs, the Mini, Prime and Pro. The board that went into production was the redesigned Prime. Prime fulfillment started in May 2023 with the TMC2660 boards first. The [campaign updates](https://www.kickstarter.com/projects/arthurwolf/smoothieboard-v2/updates) have the details of the rollout.

## Related pages

- [Smoothieboard v2 Prime](/smoothieboard-v2-prime)
- [Differences between Smoothieboard v1 and v2](/smoothieboard-v2-differences)
- [Smoothieboards](/smoothieboards)
- [Getting a Smoothieboard](/getting-smoothieboard)
