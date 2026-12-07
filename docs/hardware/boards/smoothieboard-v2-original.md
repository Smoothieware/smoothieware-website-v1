---
title: "Smoothieboard v2 original"
permalink: /smoothieboard-v2-original
---

{::nomarkdown}
<span id="smoothieboard-v2-original-lpc4330---cancelled-design"></span>
<span id="current-status"></span>
<span id="frequently-asked-questions"></span>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>This board was never manufactured</strong><br><br>
  This page documents the <strong>original</strong> Smoothieboard v2 design, based on the NXP LPC4330 microcontroller. The chip became unavailable worldwide because of the COVID-19 chip shortage, just weeks before the final production prototype was ready.<br><br>
  <strong>Zero units were shipped to customers.</strong> The design was cancelled and replaced with the <a href="/smoothieboard-v2-prime">Smoothieboard v2 Prime (STM32H745)</a>, which is more powerful than the LPC4330 would have been.
</sl-alert>
{:/nomarkdown}

The first Smoothieboard v2 prototypes used an NXP LPC4330. We never made production boards with that chip. If you have a v2 Prime and want to wire it up or update its firmware, use the [Smoothieboard v2 Prime guide](/smoothieboard-v2-prime). That's the board we shipped, and it uses an STM32H745.

The short story: a global pandemic caused a chip shortage, the LPC4330 went out of stock worldwide, and we redesigned the board around the STM32H745. It arrived about three years late, but with better hardware. The long story is more interesting.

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

### Timeline

**Early development (2015-2019)**

- 2015: early v2 concept work begins.
- 2015-2018: initial work with the LPC4337 (similar to the LPC4330).
- 2018-2019: design work on the LPC4330-based v2.
- 2019: TMC2260 drivers tested on prototypes.
- Mid-2019: TMC2260 supply issues, we plan to switch to the TMC2590.

**The Kickstarter (2019)**

- September 2019: the Kickstarter campaign launches (LPC4330 design) and is successfully funded.
- v2 Prime pledges are at $155.
- Planned delivery: April 2020.

**The shortage (2020)**

- April 2020: the planned delivery date comes and goes, not met.
- 2020: the COVID-19 pandemic disrupts global supply chains. The automotive industry panic-buys chips, and consumer electronics demand surges with work-from-home.
- The LPC4330 goes out of stock worldwide. We find out **weeks before the final prototype**.

**The pivot (2020-2021)**

- 2020: we decide to redesign around the STM32H745.
- 2021: STM32H745 supply is secured.
- 2021: the firmware developer (wolfmanjm) prefers the STM32 platform anyway.
- 2021-2022: the chip shortage continues and affects other components too.
- 2022: the TMC2590 is delayed and the TMC2660 is back in stock, so we decide to make both variants.

**The delivery (2023-2025)**

- 2022-2023: prototyping and testing of the STM32H745 boards.
- Early 2023: production begins.
- May 2023: first shipments to Kickstarter backers (v2 Prime, STM32H745).
- Late 2023: Kickstarter fulfillment completes.
- February 2025: retail availability announced.

Total delay: about 3 years, from the planned April 2020 delivery to the actual May 2023 delivery.

### Why the LPC4330 was cancelled

The COVID-19 pandemic caused unprecedented disruption to semiconductor manufacturing and supply chains. The automotive industry, expecting reduced demand, cancelled chip orders. When demand rebounded faster than expected, they panic-bought everything available. Consumer electronics demand surged with work-from-home adoption. The result was a chip shortage that lasted years.

For the Smoothieboard this meant:

- The LPC4330 was sold out globally.
- NXP had no new production scheduled.
- Grey market prices hit $500 per chip, if you could find them at all.
- There wasn't enough supply even for a small production run, so Kickstarter deliveries were impossible.

We found out weeks before the final production prototype was scheduled. The design was nearly complete and functional prototypes had been tested. But with no chips available and no date for when there would be any, continuing with the LPC4330 meant indefinite delays, potentially years.

We had built flexibility into the PCB layout, an "escape hatch" that allowed swapping the MCU if supply issues occurred. It seemed paranoid at the time, and it saved the project.

### Why the STM32H745 was chosen

Options considered:

1. Wait for LPC4330 supply to resume. This could take years, which was not acceptable.
2. Find another NXP chip. The whole NXP line had similar supply issues.
3. Redesign for a different MCU. This is what we did.

Reasons for the STM32H745:

- STMicroelectronics had better inventory management than NXP, so supply was available when NXP chips weren't.
- It is more powerful than the LPC4330, so it's an upgrade, not a downgrade (see the comparison below).
- The firmware developer (wolfmanjm) actually preferred the STM32 platform.
- It has an active development ecosystem.

The chip shortage forced an upgrade, not a compromise.

### Why the 3 year delay

Redesigning around a different MCU is not a simple swap, it was effectively designing a new board.

- **PCB redesign:** different pin count and package, different peripheral interfaces, different power requirements, different oscillator and support circuitry, and multiple board spins to get it right.
- **Firmware rewrite:** STM32 HAL instead of the NXP one (completely different APIs), different register maps, different peripheral drivers, different debugging tools, and extensive testing.
- **Component sourcing:** the shortage affected many components, not just MCUs. TMC driver supply was also a problem (multiple revisions), power components were delayed, and there were multiple redesigns as components became unavailable.
- **Prototyping and testing:** multiple prototype rounds, field testing with beta users, bug fixes and refinements, and validation of all features.

Roughly:

- 2020-2021: shortage discovered, redesign decision, initial PCB work.
- 2021-2022: PCB redesign, firmware development, component sourcing.
- 2022-2023: prototyping, testing, production setup.
- May 2023: first shipments.

Each phase took longer than expected because of the ongoing supply problems and the size of the redesign.

## The LPC4330 design

{::nomarkdown}
<span id="planned-specifications-lpc4330-design"></span>
<span id="why-lpc4330-made-sense-at-the-time"></span>
{:/nomarkdown}

Most specifications were not finalized before the cancellation. What follows is the design intent, from the Kickstarter descriptions, prototype testing and early development work.

### Why the LPC4330 made sense at the time

When design work began (2015-2019), choosing the LPC4330 was logical:

- Smoothieboard v1 uses the NXP LPC1769, so we had years of experience with NXP's LPC series, its development tools and its programming models.
- The LPC4330 was a natural progression from the LPC1769: same vendor, good documentation and tools, an active user community, and a dual-core architecture, which is a big upgrade from v1's single core.
- The M4 + M0 split was attractive for separating real-time tasks (M4) from auxiliary tasks (M0), which would have improved responsiveness over v1.
- Between 2015 and 2019 chip availability wasn't a concern. The LPC4330 was readily available from several distributors, and nobody predicted a pandemic would cause years of shortages.

The choice made complete sense given the information available at the time. The chip shortage was unprecedented and unpredictable.

### Microcontroller

The LPC4330 had a Cortex-M4 and a Cortex-M0. Like the LPC1769 on [Smoothieboard v1](/smoothieboard-v1), it was from NXP's LPC family, but the LPC4330 needed an external flash chip. The STM32H745 on the production Prime has a Cortex-M7 and a Cortex-M4, more RAM, and flash on the chip itself.

| Component        | Specification                                     |
| ---------------- | ------------------------------------------------- |
| **MCU**          | NXP LPC4330                                       |
| **Architecture** | Dual-core ARM Cortex-M4 + M0                      |
| **M4 Clock**     | Up to 204 MHz                                     |
| **M0 Clock**     | Up to 204 MHz                                     |
| **Flash**        | External SPI/QSPI (LPC4330 has no internal flash) |
| **RAM**          | 264 kB SRAM                                       |
| **FPU**          | Single precision (M4 core only)                   |
| **Package**      | BGA (exact type not finalized)                    |

The plan for the two cores:

- M4 core: main firmware, motion control, real-time tasks.
- M0 core: networking, file I/O, auxiliary tasks, UI.
- Better multitasking than v1's single core.

The lack of internal flash was a design consideration: an external flash chip would have to be added to the PCB, adding cost and complexity.

### Stepper drivers

The driver situation changed during development.

**Original plan: TMC2260**

- Tested on the LPC4330 prototypes, and confirmed working over SPI/UART.
- About 2A per driver.
- 4 drivers.
- 1/256 microstepping.
- StealthChop, SpreadCycle, StallGuard and CoolStep all supported.

**Revised plan: TMC2590**

- Changed mid-development because of TMC2260 supply issues, even before the LPC4330 shortage.
- About 4.5A per driver, for higher current applications.
- Same advanced features.
- Never tested on LPC4330 hardware before the cancellation.

The TMC2260 testing on the LPC4330 prototypes was still valuable: it proved the driver interface worked, and that knowledge carried over to the STM32H745 redesign.

There's a note about running drivers on an actual machine in the [Kickstarter updates](https://www.kickstarter.com/projects/arthurwolf/smoothieboard-v2/updates). The move to the TMC2590 and then to two driver options (TMC2590 and TMC2660) was part of the redesign. See the [Prime guide](/smoothieboard-v2-prime) for the driver options on the boards that shipped.

### Expansion and storage

{::nomarkdown}
<span id="other-planned-features"></span>
{:/nomarkdown}

The redesign kept the Gadgeteer expansion idea. The original board also had a Raspberry Pi connector, which gave us trouble on the prototypes. We dropped it and planned to connect the Pi through an expansion board instead. For what's available on the production board, see the [expansion board list](/extension-boards) and [Smoothieboard v2 schematic](/smoothieboard-v2-schematic).

The other planned features of the LPC4330 design were:

**Gadgeteer expansion**

- Multiple 10-pin headers (likely 8-9, not finalized).
- 7 GPIO per header, about 50+ GPIO in total.
- SPI, I2C, ADC and UART on different headers.
- 3.3V, 5V and GND on each header.
- This design carried forward to the v2 Prime.

**SD card**

- SDIO interface, a major upgrade from v1's SPI.
- v1's SPI SD card was slow (about 400-500 kB/s), SDIO would give 10-25 MB/s. That was the number one user complaint about v1.
- This improvement was carried forward to the v2 Prime.

**Ethernet**

- 10/100 Mbps with an on-board PHY.
- HTTP, Telnet, and the V1-style Simple File Transfer Protocol planned on port 115.

**USB**

- USB device (MSD + CDC) definitely planned.
- USB host possibly planned (the LPC4330 supports it).

**Power**

- XT30 connectors instead of v1's screw terminals.
- An on-board 5V regulator possibly standard (not confirmed).
- Similar 12-24V input as v1.

**MOSFETs**

- 4-6 outputs (exact count not finalized).
- Small MOSFETs for hotends and fans (about 5A), large MOSFETs for beds (about 12A+).
- PWM control.
- Improved thermal management over v1.

**Thermistors**

- 4+ buffered ADC inputs.
- Better noise immunity than v1.
- 12-bit with oversampling (the LPC4330 has a 10-bit ADC).

**Endstops**

- 6+ inputs (X/Y/Z min/max).
- Improved ESD protection and better noise filtering.
- A dedicated probe input likely.

The exact details of the protection circuits, MOSFET configuration and power architecture were not finalized before the project was cancelled.

## Prototypes

The old firmware was far enough along to run a 3D printer and a laser on LPC4330 prototypes. That's the hardware shown in the early updates. The production board uses a different chip, so use the [current firmware instructions](/getting-smoothie) for the board you actually have.

What was built:

- The LPC4330 was successfully brought up.
- TMC2260 drivers were confirmed working, with SPI/UART communication verified.
- Basic firmware validation was completed, enough testing to validate the design direction.

What was not completed:

- The final production prototype.
- Complete firmware.
- Extensive field testing.
- Production tooling and manufacturing setup.

There are likely fewer than 10 prototype units. They're in the hands of the development team and were never sold. They are not compatible with the v2 Prime firmware (different MCU architecture).

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>For collectors:</strong> if someone claims to have an LPC4330 Smoothieboard v2, be extremely skeptical. Only a handful of development prototypes exist, and zero production boards were manufactured. Verify authenticity with RoboSprout.
</sl-alert>
{:/nomarkdown}

## What Kickstarter backers received

{::nomarkdown}
<span id="kickstarter-campaign"></span>
<span id="the-comparison"></span>
{:/nomarkdown}

The campaign showed three designs, the Mini, Prime and Pro. The board that went into production was the redesigned Prime. Prime fulfillment started in May 2023 with the TMC2660 boards first. The [campaign updates](https://www.kickstarter.com/projects/arthurwolf/smoothieboard-v2/updates) have the details of the rollout.

Campaign details:

- Launch: September 2019.
- Funding goal: met (exact amount not public).
- Planned delivery: April 2020.
- Actual delivery: May 2023, with the STM32H745 design.

Variants offered:

- **v2-mini:** a lower-cost entry-level variant with fewer features than the Prime. Details were not finalized, and it was never manufactured.
- **v2-prime:** the direct successor to v1, with the full feature set, at $155 USD (Kickstarter price). It was the focus of development, and shipped with the STM32H745.
- **v2-pro:** a high-end variant with an FPGA, for future expansion. Details were not finalized, and it was never manufactured.

Only the v2-prime shipped, and only with the STM32H745. The v2-mini and v2-pro were cancelled along with the LPC4330 design.

Backers paid for an LPC4330-based v2 Prime ($155) and received an STM32H745-based v2 Prime ($155). They got a free upgrade to significantly more powerful hardware, at the cost of the 3 year delay.

### The comparison

| Feature                 | LPC4330 (paid for)         | STM32H745 (received)                | Result                          |
| ----------------------- | -------------------------- | ----------------------------------- | ------------------------------- |
| **Cores**               | M4 + M0                    | M7 + M4                             | Better (both cores more capable) |
| **M4/M7 speed**         | 204 MHz                    | 480 MHz                             | 2.35x faster                    |
| **Secondary core**      | M0 (low-power)             | M4 with FPU                         | Much more capable               |
| **RAM**                 | 264 kB                     | 1 MB                                | 3.8x more                       |
| **Flash**               | External                   | 2 MB internal                       | Better (simpler, faster)        |
| **FPU**                 | Single precision (M4 only) | Double precision (M7) + single (M4) | Better                          |
| **Availability (2020)** | None                       | Available                           | Actually exists                 |
| **Price**               | $155                       | $155                                | Same                            |
| **Delivery date**       | April 2020 (planned)       | May 2023 (actual)                   | 3+ years late                   |

In short, backers got a free upgrade to significantly more powerful hardware. The STM32H745 is better in every technical measure. The downside was the 3 year delay.

Community reaction:

- Generally positive about the hardware upgrade.
- Frustration about the delays (understandable).
- Appreciation for transparent communication.
- Understanding of the unprecedented circumstances.

Our open communication about the challenges helped maintain community trust despite the significant delays.

## Lessons learned

- **Design flexibility.** The "escape hatch" in the PCB layout saved the project. We deliberately designed in the ability to swap MCUs, which looked like paranoid over-engineering at the time and was brilliant foresight in retrospect. Takeaway: build flexibility into designs, and don't assume your primary component will remain available.
- **Supply chain risk.** The 2020-2023 shortage affected everyone from hobbyists to Fortune 500 companies. Automotive manufacturers, with their huge purchasing power, couldn't get chips, and a small open source project with single-source dependencies had no chance. The risk is real and can last years, so have backup plans. Takeaway: supply chain risk is real.
- **Communication.** We explained the shortage, the redesign decision, the challenges and the timeline to backers as they happened. That honesty kept community trust despite the 3 year delay. Takeaway: transparent communication during a crisis maintains community support.
- **Constraints can improve things.** The forced redesign resulted in a better product, and the STM32H745 is objectively superior to the LPC4330. Without the shortage forcing the change, backers would have received less capable hardware. Takeaway: sometimes constraints force improvements that wouldn't have happened otherwise.

{::nomarkdown}
<span id="historical-significance-detail"></span>
{:/nomarkdown}

### Historical significance

This design is an interesting case study in open source hardware development during unprecedented supply chain disruption.

What it demonstrates:

- The impact of the chip shortage on small projects.
- How open source hardware can adapt under pressure.
- The value of design flexibility and "escape hatches".
- The importance of transparent communication.
- Sometimes crises force upgrades that improve final products.

For developers:

- Build flexibility into PCB layouts.
- Don't assume component availability will remain stable.
- Have contingency plans for component shortages.
- Maintain transparent communication during crises.
- Design constraints can drive innovation.

For historians:

- It documents the 2020-2023 chip shortage from a small project's perspective.
- It shows the real-world impact of global supply chain disruption.
- It is an example of successful adaptation to unforeseen circumstances.
- It demonstrates the resilience of open source hardware development.

## Current status

The LPC4330 design is permanently cancelled. There will be no LPC4330 firmware, no LPC4330 support, and no revival of this design. All current Smoothieboard v2 boards use the STM32H745. If you want a Smoothieboard v2, you want the [v2 Prime](/smoothieboard-v2-prime).

## Frequently asked questions

**Can I still buy the LPC4330 version?** No. It was never manufactured for customers. Only a handful of development prototypes exist.

**Is the LPC4330 version better than the STM32H745?** No. The STM32H745 is better in every measurable way: faster cores (480 MHz M7 against 204 MHz M4), more RAM (1 MB against 264 kB), internal flash (2 MB, against external), a better FPU (double against single precision), and a more capable secondary core (M4 against M0).

**Why did we choose the LPC4330 originally?** Experience with NXP from v1, a logical evolution from the LPC1769, good availability in 2015-2019, and an attractive dual-core architecture. It was a sensible choice given what we knew.

**Could we have predicted the chip shortage?** No. The pandemic and the multi-year shortage that followed was unprecedented, and even large corporations were caught off-guard. Design started years before the shortage (2015-2019).

**Why did it take 3 years?** See [why the 3 year delay](#why-the-3-year-delay) above: a complete PCB redesign, a firmware rewrite for a different architecture, component shortages affecting other parts, multiple prototyping rounds and testing.

**Will there ever be LPC4330 firmware support?** No. All development is on the STM32H745 version.

**What happened to the v2-mini and v2-pro?** They were cancelled along with the LPC4330 design. Only the v2-prime was manufactured, and only with the STM32H745.

## Related pages

- [Smoothieboard v2 Prime](/smoothieboard-v2-prime), the current production model (what actually shipped)
- [Smoothieboard v1](/smoothieboard-v1), the proven, lower-cost board in production since 2013
- [Differences between Smoothieboard v1 and v2](/smoothieboard-v2-differences)
- [Smoothieboards](/smoothieboards), all board variants
- [Getting a Smoothieboard](/getting-smoothieboard), where to buy

Looking for actual hardware? The [v2 Prime](/smoothieboard-v2-prime) is the current high-end board, and [v1](/smoothieboard-v1) is the lower-cost option that has been in production since 2013.

This page documents the cancelled LPC4330 design for historical purposes (last updated 2025-10-21).
