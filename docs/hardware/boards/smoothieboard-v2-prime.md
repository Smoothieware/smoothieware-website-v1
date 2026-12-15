---
title: "Smoothieboard v2 prime"
permalink: /smoothieboard-v2-prime
---

{::nomarkdown}
<span id="smoothieboard-v2-prime-technical-specifications"></span>
{:/nomarkdown}

Smoothieboard v2 Prime is the board covered by this guide. It has four on-board stepper drivers, an STM32H745, and nine Gadgeteer headers for adding things like drivers and sensors.

It is the current production version of the Smoothie controller board, a complete redesign from v1: a dual-core STM32H745 microcontroller, TMC2660 or TMC2590 stepper drivers, expansion through Gadgeteer headers, and much faster SD card access.

Smoothieboard v2 Prime is in production and available for retail purchase since February 2025, from [RoboSprout](https://www.robosprout.com/product/smoothieboard-v2-prime-2/). It took three years longer than planned because of the chip shortage.

The v2 was originally designed around an LPC4330 processor. That chip went out of stock worldwide in 2020 (Covid), weeks before the final prototype. The board was redesigned around the STM32H745, which turned out to be a better chip anyway. See [Smoothieboard v2 Original](/smoothieboard-v2-original) for the full story.

If you're wiring a machine, start with the [3D printer guide](/3d-printer-guide), the [CNC mill guide](/cnc-mill-guide), or the [laser cutter guide](/laser-cutter-guide). Check which driver variant you have before setting the motor current.

## Quick Specs

| Feature              | Value                                           |
| -------------------- | ----------------------------------------------- |
| **Processor**        | STM32H745 dual-core (M7 @ 480MHz + M4 @ 240MHz) |
| **Memory**           | 2MB Flash, 1MB RAM                              |
| **Stepper Drivers**  | 4× TMC2660 or TMC2590 (1/256 microstepping)     |
| **Expansion**        | 9× 10-pin Gadgeteer headers (GA–GI)             |
| **SD Card**          | SDIO interface (20-50× faster than v1's SPI)    |
| **Power Regulation** | On-board 3A @ 5V regulator                      |
| **Networking**       | Ethernet (HTTP, Telnet, auto-update)            |
| **OSHWA Cert**       | FR000021                                        |
| **Retail Price**     | [See current price at RoboSprout](https://www.robosprout.com/product/smoothieboard-v2-prime-2/) |

## Board tour {#tour}

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view">
    <div class="xb-tour-stage">
      <img src="/images/smoothieboard-v2-prime/prime-2660-tour.png" alt="Top view of Smoothieboard v2 Prime with numbered markers explained in the list.">
      <a class="xb-mk xb-pb xb-pr" href="#tour-1" style="left:90.6%;top:42.7%" aria-label="1: Motor power input (VMOT)">1<span class="xb-pop"><b>Motor power input (VMOT)</b> — 12 to 24 V on an XT30 connector. It also feeds the on-board 3 A regulator, so one supply can run the motors and the logic.</span></a>
      <a class="xb-mk" href="#tour-2" style="left:42.9%;top:86.8%" aria-label="2: Load power input (VFET IN)">2<span class="xb-pop"><b>Load power input (VFET IN)</b> — two XT30 connectors, 15 A each, for the heaters and fans, separate from the motor supply.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-3" style="left:87.7%;top:17.1%" aria-label="3: Motor connectors (MOTOR 1 to 4)">3<span class="xb-pop"><b>Motor connectors (MOTOR 1 to 4)</b> — four stepper motors plug straight in, one connector each.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:71.8%;top:33.2%" aria-label="4: Stepper drivers">4<span class="xb-pop"><b>Stepper drivers</b> — four Trinamic drivers : TMC2660 ( 1.2 to 2.2 A ) or TMC2590 for bigger motors ( 2.5 to 4.6 A ). Up to 1/256 microstepping, SpreadCycle current control, and StallGuard2 load detection and CoolStep current reduction once configured.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:34.3%;top:6.9%" aria-label="5: Endstop inputs">5<span class="xb-pop"><b>Endstop inputs</b> — six inputs with ESD protection, filtering and a buffer between your switch and the processor. Each connector powers its sensor with 3.3 V or 5 V, current limited.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:62.5%;top:5.4%" aria-label="6: Probe input (PROBE)">6<span class="xb-pop"><b>Probe input (PROBE)</b> — its own comparator circuit takes probe signals up to 26 V, so 12 V and 24 V probes connect directly. The connector can power the probe too.</span></a>
      <a class="xb-mk xb-pl" href="#tour-7" style="left:6.9%;top:81.4%" aria-label="7: Thermistor inputs (T1 to T3)">7<span class="xb-pop"><b>Thermistor inputs (T1 to T3)</b> — three ESD protected, filtered and buffered inputs, for stable temperature readings.</span></a>
      <a class="xb-mk xb-pl" href="#tour-8" style="left:23.7%;top:92.1%" aria-label="8: Fan and hotend outputs">8<span class="xb-pop"><b>Fan and hotend outputs</b> — four PWM MOSFET outputs, about 5 A each, with flyback diodes and a light on each. A safety switch lets the firmware cut the power to all four at once.</span></a>
      <a class="xb-mk" href="#tour-9" style="left:56.1%;top:88.2%" aria-label="9: Bed output (BED OUT)">9<span class="xb-pop"><b>Bed output (BED OUT)</b> — up to 15 A, with two MOSFETs in parallel, an XT30 connector, a flyback diode and its own light.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:27.2%;top:78.9%" aria-label="10: SSR outputs (SSR1 and SSR2)">10<span class="xb-pop"><b>SSR outputs (SSR1 and SSR2)</b> — two 5 V switched outputs, ready to drive solid-state relays for mains heaters, spindles or pumps.</span></a>
      <a class="xb-mk xb-pl" href="#tour-11" style="left:16.9%;top:67.5%" aria-label="11: 5 V input and output">11<span class="xb-pop"><b>5 V input and output</b> — the on-board 3 A regulator can power your accessories from 5V OUT, or you can bring your own supply to 5V IN. Ideal diodes pick the source and limit backfeeding.</span></a>
      <a class="xb-mk xb-pl" href="#tour-12" style="left:5.9%;top:67.3%" aria-label="12: Reset button (RESET)">12<span class="xb-pop"><b>Reset button (RESET)</b> — restarts the board without unplugging anything.</span></a>
      <a class="xb-mk" href="#tour-13" style="left:37.5%;top:66.6%" aria-label="13: MSC button">13<span class="xb-pop"><b>MSC button</b> — press it and the SD card appears as a USB drive, to edit the configuration or update the firmware. It never mounts by surprise in the middle of a job.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-14" style="left:10.1%;top:25.1%" aria-label="14: USB device socket">14<span class="xb-pop"><b>USB device socket</b> — serial port for your host software, and access to the SD card.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-15" style="left:11.1%;top:14.3%" aria-label="15: USB host socket">15<span class="xb-pop"><b>USB host socket</b> — the hardware for USB devices is on the board, firmware support is not written yet.</span></a>
      <a class="xb-mk xb-pl" href="#tour-16" style="left:11.8%;top:54.4%" aria-label="16: Ethernet socket">16<span class="xb-pop"><b>Ethernet socket</b> — 10/100 Mbit network with a web server, a network shell, FTP and firmware updates over the network.</span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-17" style="left:10.0%;top:39.6%" aria-label="17: microSD card slot">17<span class="xb-pop"><b>microSD card slot</b> — fast SDIO interface, 10 to 25 MB/s, 20 to 50 times faster than on v1. Configuration, firmware and G-code all live here.</span></a>
      <a class="xb-mk xb-pb" href="#tour-18" style="left:47.7%;top:47.1%" aria-label="18: Gadgeteer headers (G_A to G_I)">18<span class="xb-pop"><b>Gadgeteer headers (G_A to G_I)</b> — nine expansion connectors with SPI, I2C, UART, PWM, analog and digital signals, and current limited power, for plug-in extension boards.</span></a>
      <a class="xb-mk xb-pb" href="#tour-19" style="left:34.1%;top:31.9%" aria-label="19: Processor">19<span class="xb-pop"><b>Processor</b> — STM32H745 : 480 MHz Cortex-M7 plus a second 240 MHz core, 2 MB of flash, 1 MB of RAM and hardware floating point.</span></a>
      <a class="xb-mk xb-pr" href="#tour-20" style="left:80.3%;top:91.0%" aria-label="20: Status lights">20<span class="xb-pop"><b>Status lights</b> — see at a glance that VFET, VMOT and 3.3 V are present, plus four lights the firmware controls.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list" start="1">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Motor power input (VMOT)</b> — 12 to 24 V on an XT30 connector. It also feeds the on-board 3 A regulator, so one supply can run the motors and the logic.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Load power input (VFET IN)</b> — two XT30 connectors, 15 A each, for the heaters and fans, separate from the motor supply.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Motor connectors (MOTOR 1 to 4)</b> — four stepper motors plug straight in, one connector each.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Stepper drivers</b> — four Trinamic drivers : TMC2660 ( 1.2 to 2.2 A ) or TMC2590 for bigger motors ( 2.5 to 4.6 A ). Up to 1/256 microstepping, SpreadCycle current control, and StallGuard2 load detection and CoolStep current reduction once configured.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Endstop inputs</b> — six inputs with ESD protection, filtering and a buffer between your switch and the processor. Each connector powers its sensor with 3.3 V or 5 V, current limited.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Probe input (PROBE)</b> — its own comparator circuit takes probe signals up to 26 V, so 12 V and 24 V probes connect directly. The connector can power the probe too.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Thermistor inputs (T1 to T3)</b> — three ESD protected, filtered and buffered inputs, for stable temperature readings.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Fan and hotend outputs</b> — four PWM MOSFET outputs, about 5 A each, with flyback diodes and a light on each. A safety switch lets the firmware cut the power to all four at once.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Bed output (BED OUT)</b> — up to 15 A, with two MOSFETs in parallel, an XT30 connector, a flyback diode and its own light.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>SSR outputs (SSR1 and SSR2)</b> — two 5 V switched outputs, ready to drive solid-state relays for mains heaters, spindles or pumps.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>5 V input and output</b> — the on-board 3 A regulator can power your accessories from 5V OUT, or you can bring your own supply to 5V IN. Ideal diodes pick the source and limit backfeeding.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>Reset button (RESET)</b> — restarts the board without unplugging anything.</div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>MSC button</b> — press it and the SD card appears as a USB drive, to edit the configuration or update the firmware. It never mounts by surprise in the middle of a job.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>USB device socket</b> — serial port for your host software, and access to the SD card.</div></li>
    <li id="tour-15"><span class="xb-n">15</span><div><b>USB host socket</b> — the hardware for USB devices is on the board, firmware support is not written yet.</div></li>
    <li id="tour-16"><span class="xb-n">16</span><div><b>Ethernet socket</b> — 10/100 Mbit network with a web server, a network shell, FTP and firmware updates over the network.</div></li>
    <li id="tour-17"><span class="xb-n">17</span><div><b>microSD card slot</b> — fast SDIO interface, 10 to 25 MB/s, 20 to 50 times faster than on v1. Configuration, firmware and G-code all live here.</div></li>
    <li id="tour-18"><span class="xb-n">18</span><div><b>Gadgeteer headers (G_A to G_I)</b> — nine expansion connectors with SPI, I2C, UART, PWM, analog and digital signals, and current limited power, for <a href="/extension-boards">plug-in extension boards</a>.</div></li>
    <li id="tour-19"><span class="xb-n">19</span><div><b>Processor</b> — STM32H745 : 480 MHz Cortex-M7 plus a second 240 MHz core, 2 MB of flash, 1 MB of RAM and hardware floating point.</div></li>
    <li id="tour-20"><span class="xb-n">20</span><div><b>Status lights</b> — see at a glance that VFET, VMOT and 3.3 V are present, plus four lights the firmware controls.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is. This is a drawing of the TMC2660 variant.</figcaption>
</figure>
{:/nomarkdown}

## Processor

The STM32H745 is a big step up from v1's LPC1769 (the older page called it a beast compared to the LPC1769). It has two cores. Smoothie's main firmware runs on the Cortex-M7.

| Spec         | Value                                                       |
| ------------ | ----------------------------------------------------------- |
| **Chip**     | STMicroelectronics STM32H745                                |
| **Cores**    | 2× (M7 primary + M4 secondary)                              |
| **M7 Speed** | Up to 480MHz                                                |
| **M4 Speed** | Up to 240MHz                                                |
| **Flash**    | 2MB                                                         |
| **RAM**      | 1MB total (distributed across SRAM1/2/3/4)                  |
| **FPU**      | Yes (both cores - M7 double precision, M4 single precision) |
| **Package**  | 265-pin BGA                                                 |

The M7 core runs the main firmware: motion planning, step generation, temperature control, networking, everything. The M4 core is currently unused, but available for future features or advanced user development.

The FreeRTOS operating system (unlike v1's bare-metal approach) allows better multitasking. Separate tasks handle motion, networking, and I/O without blocking each other.

### Performance Characteristics

The Cortex-M7 has hardware floating point, and the chip has more RAM than the LPC1769 on v1. The clock rates in the table are chip specifications. How fast a particular machine can move also depends on its drivers, motor settings and mechanics.

**vs Smoothieboard v1:**
- CPU Speed: 4× faster (480 MHz M7 vs 120 MHz M3)
- Cores: Dual-core vs single-core
- Flash: 4× more (2 MB vs 512 kB)
- RAM: 16× more (1 MB vs 64 kB)
- FPU: Double precision (M7) vs none (M3 used software emulation)

**Real-World Impact:**
- Smoother motion planning with more look-ahead
- More complex features possible without running out of memory
- Faster G-code parsing
- Better multitasking capability (networking doesn't slow down motion)
- Room for future firmware expansion

The 32 kB L1 cache on the M7 (instruction + data) helps with performance for frequently-executed code paths like motion planning loops.

## Stepper Drivers

Two variants available with different current ratings:

### TMC2660 Variant (Lower Current)

Best for 3D printers and machines with NEMA 17 motors:

| Specification           | Value                                            |
| ----------------------- | ------------------------------------------------ |
| **Driver IC**           | Trinamic TMC2660                                 |
| **Number**              | 4                                                |
| **Ideal Current Range** | 1.2-2.2A per driver                              |
| **Absolute Maximum**    | 2.8A peak (not recommended continuous)           |
| **Microstepping**       | 1, 1/2, 1/4, 1/8, 1/16, 1/32, 1/64, 1/128, 1/256 |
| **Logic Voltage**       | 3.3V                                             |
| **Motor Voltage**       | 4.75V-24V                                        |

Perfect for typical 1.5-1.8A NEMA 17 motors. Lower heat generation than TMC2590. The project lists 1.2–2.2 A for this variant. Check the current rating of your motor before configuring it. The motor's frame size alone won't tell you.

### TMC2590 Variant (Higher Current)

Best for CNC machines with NEMA 23/24 motors:

| Specification           | Value                                            |
| ----------------------- | ------------------------------------------------ |
| **Driver IC**           | Trinamic TMC2590                                 |
| **Number**              | 4                                                |
| **Ideal Current Range** | 2.5-4.6A per driver                              |
| **Absolute Maximum**    | 5.0A peak                                        |
| **Microstepping**       | 1, 1/2, 1/4, 1/8, 1/16, 1/32, 1/64, 1/128, 1/256 |
| **Logic Voltage**       | 3.3V                                             |
| **Motor Voltage**       | 4.75V-24V                                        |

Handles big motors for CNC milling and routing. Generates more heat - fan recommended. This variant uses external power transistors and is set up for higher-current motors. Check the board revision and motor rating before setting current. If the motor needs a separate driver, see [stepper motor wiring](/stepper-motors).

### TMC Features (Both Variants)

According to the [TMC2660](https://www.analog.com/en/products/tmc2660.html) and [TMC2590](https://www.analog.com/en/products/tmc2590.html) manufacturer documentation, both driver types provide SpreadCycle, StallGuard2 and CoolStep. They do not provide StealthChop2 or StallGuard4.

**SpreadCycle:** Current-control chopping for stepper motors. The reviewed [TMC26X driver](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/Firmware/src/robot/drivers/TMC26X.cpp) and [TMC2590 driver](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/Firmware/src/robot/drivers/TMC2590.cpp) select SpreadCycle by default. Acoustic behavior depends on the motor, current, speed and chopper configuration; this is not a near-silent-operation guarantee.

**StallGuard2:** Sensorless motor-load detection. Firmware provides StallGuard configuration and diagnostic building blocks, but a sensorless-homing setup requires configuration, tuning and validation for the exact firmware, motor and machine. Chip capability alone does not establish a working homing arrangement.

**CoolStep:** Both chips support load-dependent current reduction, which can save energy and reduce heat. CoolStep is disabled by default in the reviewed SmoothieV2 drivers; using it requires explicit configuration and tuning for the motor and machine.

**1/256 Microstepping:** Smoothest possible motion. Much better than v1's 1/32 maximum. Higher microstepping increases the input pulse rate needed for a given speed; it does not establish an acoustic-noise guarantee.

### Driver Configuration

Motor current is set by sense resistors on the PCB (factory configured for each variant). It is not user-adjustable without SMD soldering skills. The sense resistors set the current range the board was built for. You set the motor current and microstepping in the [configuration file](/configuring-smoothie). Start with the config for your board and see [stepper motor wiring](/stepper-motors) for how to identify the coil pairs.

Microstepping and advanced features are configured in the firmware config file, no hardware changes needed. Typical settings: 1/16 or 1/32 for a balance of smoothness and performance.

The two variants use identical PCB layouts, just different TMC chips populated. They're drop-in compatible from a firmware and connectivity standpoint: same pinout, same connectors, same everything except the current rating.

## Power MOSFETs

### Low-Current Outputs (Hotends, Fans)

- 4× outputs (hotend1, hotend2, fan1, fan2)
- ~5A per output (verify with specific board revision)
- Up to 24V
- PWM capable for temperature control
- Individual LED on each output

There are four low-current outputs for hotends and fans. A high-side switch can cut their common supply. Check the [MOSFET output table](/mosfets-table) for the connector and rating of the output you plan to use.

**Safety Feature:** All 4 share a common +VFET power rail controlled by a high-side P-channel MOSFET. This acts as a watchdog: firmware can kill all outputs instantly. If a low-side FET fails shorted (stuck on), the high-side can still disconnect power. It's thermal runaway protection taken seriously. This is better than v1 where a failed MOSFET could keep a heater on even if firmware tried to shut it off.

### Heated Bed Output

- 2× MOSFETs in parallel for higher current
- Up to 15A
- Independent of high-side watchdog (deliberate design choice)
- Handles typical heated bed loads (200-300W)

The bed output has its own circuit, so do not count on the low-current cutoff to switch the bed off. This is deliberate: you don't want a thermal runaway detection on hotend1 to also kill power to the bed, which might be heating for a different print. Each output is controlled independently by firmware. Check the bed current against the rating of the bed output before connecting it.

### Additional Outputs (SSRs)

SSR1 and SSR2 outputs are signal-level (low current, typically milliamps). Use these to drive solid-state relay coils for high-power loads like spindles or large heated chambers. They are not meant for directly driving high-current loads. Check that the input of your solid-state relay is compatible with the output. The heater or other load connects to the load side of the relay.

### Power Input (VFET)

Two XT30 connectors provide power to all MOSFET outputs:
- 15A per connector
- 30A total combined capacity

VFET supplies the MOSFET outputs. The [board schematic](/smoothieboard-v2-schematic) shows the separate VFET and motor power circuits. Adding another supply connector does not raise the rating of an individual output. Check the output as well as the connectors, wiring and supply.

Why 2× XT30 instead of 1× XT60? Lower vertical profile (XT60 is taller, interferes with enclosures) and better support for 12V systems. A 250W heated bed at 12V draws 21A, so you need both connectors. At 24V it's only 10A: one connector works, but use both for reliability.

**Power Distribution Examples:**

**Example 1: 24V System**
- Heated bed: 250W @ 24V = 10.4A
- 2× Hotends: 80W @ 24V = 3.3A
- 2× Fans: 10W @ 24V = 0.4A
- Total: ~14A → Single XT30 sufficient (but use both for reliability)

**Example 2: 12V System**
- Heated bed: 250W @ 12V = 20.8A
- 2× Hotends: 80W @ 12V = 6.7A
- 2× Fans: 10W @ 12V = 0.8A
- Total: ~28A → **MUST use both XT30 connectors**

This is why the dual XT30 design was chosen. 12V systems need the combined capacity.

## Temperature Sensing

Prime has three buffered analog inputs for thermistors, additional analog inputs on the expansion headers, and a thermistor on the PCB. For a hotend or bed, use one of the thermistor inputs and select the sensor type in the configuration. See [choosing a thermistor](/temperaturecontrol-thermistor-choice) and [temperature control](/temperaturecontrol) for wiring and setup. Check that the temperature reading makes sense before turning on a heater.

**3× Buffered ADC Inputs:**
- ESD protected + buffered for stability
- 16-bit resolution (via oversampling on 12-bit ADC)
- 0-3.3V range (via voltage divider)
- 100K NTC thermistors typical (configurable in firmware)
- Better noise immunity than v1's unbuffered inputs

The buffering on the main 3 inputs is a nice improvement. v1 occasionally had noise issues with thermistor readings. v2 addresses this with dedicated input conditioning circuitry.

**6× Unbuffered ADC Inputs:**
- Available on Gadgeteer headers
- For auxiliary sensors
- Standard GPIO protection only
- 16-bit resolution (via oversampling)

**1× On-Board Thermistor:**
- Monitors board temperature
- Thermal shutdown if board overheats
- Useful for enclosed builds (can detect insufficient cooling)
- Accessible via firmware (can be logged or monitored)

If your board temperature hits 50-60°C, you probably need better ventilation in your enclosure. The firmware can warn you or even shut down before damage occurs.

**Total ADC Resources:**

| Type                 | Count | Use                                   |
| -------------------- | ----- | ------------------------------------- |
| Buffered + Protected | 3     | Primary thermistors (hotends, bed)    |
| Unbuffered           | 6     | Auxiliary sensors, voltage monitoring |
| On-Board             | 1     | Board temperature                     |
| **Total**            | 10    | Extensive sensing capability          |

## Endstops and Probe

**6× Endstop Inputs:**

- X/Y/Z min and max
- All buffered + ESD protected (major improvement over v1)
- Noise immunity in electrically noisy CNC environments
- 3.3V logic (some pins 5V tolerant)
- Configurable pull-ups/pull-downs in firmware

The buffering and ESD protection is a significant reliability improvement. v1 would occasionally get false triggers in noisy environments (CNC routers with big spindles, plasma cutters, etc.). v2 addresses this with proper input conditioning.

**Dedicated Probe Input:**
- Comparator-based for fast, clean switching
- Supports up to 24V active probes (via voltage divider + protection)
- Simple mechanical switches work too (0V/3.3V)
- BLTouch, inductive sensors, capacitive sensors all supported
- Fast response time (comparator-based, not just GPIO)

There's a planned daughterboard for 40V+ inductive probes (future expansion). The comparator-based approach gives cleaner switching than GPIO-based probing, which is important for precision bed leveling.

For a probe, check the output type and voltage before connecting it. Start with [Z probe wiring](/zprobe) and check the probe circuit on the [schematic for your Prime revision](/smoothieboard-v2-schematic) before changing any jumper.

If you need to bring more switches or a higher-voltage probe into an expansion header, the [Advanced Endstop and Probe Inputs board](/extensions/endstop-and-probe-inputs-advanced#sensors) has six inputs for switches or signals up to 5 V and a separate input for positive probe signals up to 45 V.

## Gadgeteer Expansion Headers

This is one of the biggest features of v2:

**9× Headers (GA through GI, J32 through J40):**
- 10 numbered contacts each
- Pins 3–9 carry header-specific signals; some share on-board functions and are not freely available GPIO
- Pin 1 is 3.3V, pin 2 is 5V, and pin 10 is GND
- Numbering and nets below are qualified to the [P11 Prime2660 expansion schematic](https://github.com/Smoothieware/Smoothieboard2/blob/7dc4f9a972ad3e3587952171e63b278ee9997f10/V2_P11_Prime2660/expansion.kicad_sch) and [P12 Prime2590 expansion schematic](https://github.com/Smoothieware/Smoothieboard2/blob/7dc4f9a972ad3e3587952171e63b278ee9997f10/V2_P12_Prime2590/expansion.kicad_sch) at the linked hardware revision. These are numbered-contact assignments, not a connector viewing-orientation diagram.

**Numbered Pin Assignment (Reviewed P11/P12 Revisions):**
```
Pin 1:  3.3V (G_3V3)
Pin 2:  5V (G_5V)
Pins 3–9: Header-specific signals; consult the exact header net map
Pin 10: GND
```

Each header has a mix of capabilities:
- SPI: High-speed data (multiple devices can share bus with different CS pins)
- I2C: Multiple devices on 2 wires (sensors, displays, I/O expanders)
- ADC: 6 unbuffered analog inputs across headers
- GPIO: Header-specific digital signals, subject to shared board functions
- PWM: Pulse width modulation (on some pins)
- UART: Serial communication (on some headers)

For physical wiring, use the P11/P12 expansion schematics linked above. The [revision-qualified firmware pin map](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/pins.md) documents software aliases and peripheral names for GA through GI; reconcile these with the exact hardware revision before assigning a signal.

**Use Cases:**
- LCD displays and touchscreens (SPI or I2C interfaces)
- Raspberry Pi connection for OctoPrint/Klipper (UART + power)
- Additional stepper drivers (step/dir/enable signals)
- Sensors (distance, position, environmental via I2C/ADC)
- Camera/vision interfaces (future, requires firmware development)
- GPIO expanders for even more I/O
- Custom modules designed by the community

**Power Delivery on Headers:**

The 5V on headers is sourced from the on-board regulator (3A total). Be careful with the power budget:

**5V Budget Example:**
- Board logic: ~300-500mA
- Raspberry Pi 3: ~500-1500mA (idle to active)
- 7" touchscreen: ~400-700mA
- Total: ~1.2-2.7A (within 3A capacity)
- Remaining: 300-800mA for other peripherals

The 3.3V on headers is sourced from the main 3.3V regulator (board logic power). Limited current is available: a typical budget is 100-500mA total across all headers. Use it for low-power sensors and logic, not power-hungry devices.

See the [extension board list](/extension-boards) for boards that use these headers. Check the header, signals and power requirements in the guide for the board you're connecting. The on-board 5 V regulator also powers the controller, so the full regulator rating isn't available to your accessories. Check the [logic power guide](/logic-power) before powering a host computer or a display from the board.

## Connectivity

### USB

USB 2.0 composite device with two functions:

**Mass Storage Device (MSD):** Press the MSD button on the board and the SD card appears as a USB drive. Drag and drop files, edit the config, update firmware. When you eject, the board resets and reloads everything. An LED shows that MSD mode is active. The button prevents accidental MSD mount during operation (which was a problem on v1, where it would auto-mount and interrupt prints). Finish writing files and eject the drive from the computer before disconnecting.

**Serial (CDC):** Virtual COM port for sending G-code commands from host software. Standard baud rate 115200 (configurable in firmware).

See the [SD card guide](/sd-card) and [firmware update instructions](/flashing-smoothie-firmware).

### USB Host

The board has a dedicated USB-A host connector (J2) for connecting USB devices. The hardware is ready (pins broken out) but firmware support isn't implemented yet. Future potential for:
- USB flash drives (G-code storage)
- USB keyboards (direct input)
- USB webcams (time-lapse, monitoring)
- USB Wi-Fi adapters

This requires firmware development, but the hardware capability is there. The USB host connector is separate from the USB device port. Check the [firmware documentation](/getting-smoothie) for the build you have before relying on support for a particular USB device.

### Ethernet

10/100 Mbps Ethernet with on-board PHY and auto-negotiation:

**HTTP and WebSocket (Port 80):** Static web files are served from `/sd/www`. WebSocket endpoints at `/command` and `/upload` provide command and file-upload channels for a compatible web interface.

**Network shell (Port 23):** Send G-code and console commands over a raw terminal connection. The implementation accepts up to three clients.

**FTP (Port 21):** Upload and download SD-card files with a standard FTP client. This V2 service is unencrypted and differs from the V1 Simple File Transfer Protocol on port 115.

**Auto-Update Feature:** Send the `update` command via network. The board checks for firmware on the SD card, verifies its integrity (checksum), flashes the new firmware and reboots automatically. No manual intervention is needed for firmware updates over the network, which is convenient for headless setups.

Network configuration, including DHCP or a static address, DNS, service switches, NTP, and the firmware update URL, is in the config file. See [V2 network services](/network#v2-network-services) for the current settings and security limits.

### SD Card

Prime uses an SDIO interface:

- v1: SPI interface (~400-500 kB/s)
- v2: SDIO interface (10-25 MB/s)
- 20-50× faster

Large G-code files load quickly, the web interface is responsive, and raster laser images that would take minutes to load on v1 now load in seconds. This addresses the #1 complaint about v1.

Maximum 32GB SDHC, FAT32 format. It comes with firmware, config and documentation pre-loaded.

**SD Card Contents:**

- `config.ini` - Main configuration file, in the root of the card
- `firmware.bin` - Firmware binary (auto-flashes on boot if newer)
- G-code files (`.gcode`, `.nc`, `.ngc`)
- Web interface files (HTML, CSS, JavaScript in `www/`)
- Documentation (optional `docs/`)
- Log files (if logging enabled)

See the [SD card guide](/sd-card) for card preparation and [firmware updates](/flashing-smoothie-firmware) for the update filename and procedure.

## Power System

### Motor Power (Vmot)

- XT30 connector
- 12-24V DC (24V recommended)
- Powers stepper drivers + on-board 5V regulator
- Typical draw: 5-20A depending on motors

24V is better than 12V for motors: higher top speeds, motors run cooler at the same power (lower current), and less voltage drop in wiring.

Vmot supplies the stepper drivers and the on-board 5 V regulator. Check the input rating and connector on your board revision before wiring its supply.

### On-Board 5V Regulator

v1 lacked this as standard.

- 3A continuous output
- Switching regulator (high efficiency, ~85-90% typical)
- Powers board logic + peripherals
- Input from Vmot (12-24V)

The regulator takes power from Vmot and supplies logic and accessories. It is sufficient for the board + a Raspberry Pi 3 + a 7" touchscreen, so no external 5V supply is needed in most cases. Include the controller itself in your 5 V budget. If you're adding a display or a host computer, check what it draws under load before deciding whether to power it from the board.

### 5V Input Options

**Option 1: On-Board Regulator (Preferred)**

- Powered by Vmot (motor power input)
- 3A capacity
- Single power supply for the entire system

**Option 2: USB Power**

| Specification     | Value                                               |
| ----------------- | --------------------------------------------------- |
| **Source**        | USB port (from computer)                            |
| **Current Limit** | ~500mA (USB spec limit)                             |
| **Jumpers**       | Physical jumpers can be cut to disable USB 5V input |
| **Use Case**      | Testing, low-power operation without Vmot           |

**USB Jumper Feature:**

Cut the jumpers to hardware-disable the USB 5V input. This prevents a Raspberry Pi from attempting to power the board via USB. It is useful when an RPi is connected to the board via USB but both are powered separately.

**Option 3: External 5V Input**

| Specification        | Value                                          |
| -------------------- | ---------------------------------------------- |
| **Connector**        | 5V input header (screw terminal or pin header) |
| **Current Capacity** | Depends on external supply (2-5A recommended)  |
| **Use Case**         | Alternative to on-board regulator              |

Prime can also get logic power through USB or its external 5 V input. See [logic power](/logic-power) for wiring and the [board schematic](/smoothieboard-v2-schematic) for your revision's USB power jumpers. USB logic power alone doesn't power the stepper motors or heaters.

### Ideal Diode Protection

| Feature              | Value                                               |
| -------------------- | --------------------------------------------------- |
| **Protection Type**  | Ideal diode ORing                                   |
| **Protected Inputs** | All 3× 5V sources (regulator, USB, external input)  |
| **Function**         | Automatic source selection, backflow prevention     |
| **Voltage Drop**     | Minimal (~tens of mV, vs ~600mV for standard diode) |

The 5 V paths have circuitry to limit backfeeding between sources. The board automatically selects the best 5V source from whatever is available, with no manual switching, and protects against incorrect wiring.

**Priority (Typical):**

1. On-board regulator (if Vmot present)
2. External 5V input
3. USB power (if jumpers intact)

This means you can plug in multiple 5V sources without damaging anything: the board chooses the best source. Follow the input ratings and wiring for your revision.

### VFET Power (MOSFET Outputs)

2× XT30, 12-24V, powers all heaters/fans/bed. See [Power Input (VFET)](#power-input-vfet) for what this power input supplies and how to check the load.

### Power LED Indicators

| LED          | Indicates                      |
| ------------ | ------------------------------ |
| **Vmot LED** | Motor power present (12-24V)   |
| **Vfet LED** | MOSFET power present (12-24V)  |
| **3.3V LED** | Logic power present (board on) |

**MOSFET Output LEDs:**

- Individual LED for each MOSFET output
- Hotend1, Hotend2, Bed, Fan1, Fan2, SSR1, SSR2
- Visual confirmation of output state
- Super useful for troubleshooting (is the firmware trying to heat?)

**MSD LED:**

- Indicates Mass Storage Device mode active
- Flashes when SD card mounted to computer
- Helps you remember to eject the drive before disconnecting

**Debug LEDs:**

- 4× MCU debug LEDs
- Programmable from firmware
- Used for status indication, error codes
- Can be customized for different purposes

### Power Budget Examples

Work out the current for each supply separately. For a DC heater or fan rated in watts, divide the rated power by its rated voltage. A 40 W hotend at 24 V takes about 1.7 A. Add the loads that can run at the same time and check each output as well as the total.

The current set for a stepper motor coil isn't its draw from the DC supply. Use the motor and driver information to size that supply. Include anything powered from the board's 5 V regulator in the power budget.

**Typical 3D Printer (24V System):**

- 4× stepper motors @ 1.5A: 6A @ 24V = 144W
- Hotend heater: 40W @ 24V = 1.7A
- Heated bed: 250W @ 24V = 10.4A
- Fans: 10W @ 24V = 0.4A
- Board logic + peripherals (5V regulator from 24V): ~50W equivalent @ 24V
- Total: ~18-20A @ 24V = 450-480W
- Recommended PSU: 24V, 25-30A (600-720W) for headroom

**Typical CNC Router (24V System):**

- 4× stepper motors @ 3A: 12A @ 24V = 288W
- Spindle (via SSR, separate PSU): not powered from the board
- Board logic: ~50W equivalent @ 24V
- Total: ~15A @ 24V = 360W (motors + board)
- Recommended PSU: 24V, 20A (480W) (plus separate spindle PSU)

The CNC example shows why you might want external drivers for high-current motors: 3A is pushing the limit even for TMC2590. For big NEMA 34 motors drawing 6A+, definitely use external drivers.

## Physical Specifications

### Board Dimensions

Use the PCB files for your revision in the [Smoothieboard2 hardware repository](https://github.com/Smoothieware/Smoothieboard2) to lay out your mounting holes. Leave room for the cables to come off the connectors.

Official dimensions are not published on this page. These are estimates based on component layout and photos:

| Specification              | Estimated Value                      |
| -------------------------- | ------------------------------------ |
| **Length**                 | ~140-150 mm (larger than v1's 129mm) |
| **Width**                  | ~120-130 mm (larger than v1's 105mm) |
| **PCB Thickness**          | Standard (1.6mm typical)             |
| **Mounting Holes**         | 4 corners (standard spacing)         |
| **Mounting Hole Diameter** | 3-3.2mm (M3 screws)                  |

For exact dimensions:
- Check the CAD files on GitHub: [https://github.com/Smoothieware/Smoothieboard2](https://github.com/Smoothieware/Smoothieboard2)
- The KiCAD or Gerber files contain precise measurements
- Contact RoboSprout for official mechanical drawings

**Size Comparison to v1:**
The footprint is larger because of:
- 9× Gadgeteer headers (significant board space)
- Additional connectors (2× XT30 for VFET vs simpler v1 power)
- More complex PCB layout (more layers, more routing)
- Additional protection circuitry

### Component Layout

**Major Components:**
- STM32H745 BGA (center of board)
- 4× TMC2660 or TMC2590 drivers (near motor connectors for short traces)
- Ethernet PHY (near RJ45 connector)
- Power circuitry (near power inputs)
- 9× Gadgeteer headers (GA through GI)
- USB, Ethernet connectors (one edge)
- XT30 power connectors (edges for easy access)

The layout is designed to minimize noise - power circuitry separated from sensitive analog inputs, short high-current traces, proper grounding planes.

### Connectors Summary

| Connector Type         | Count    | Purpose                                           |
| ---------------------- | -------- | ------------------------------------------------- |
| **XT30**               | 3        | Vmot (motors), 2× VFET (MOSFETs)                  |
| **Motor (4-pin)**      | 4        | Stepper motor connections                         |
| **Endstop (3-pin)**    | 6        | X/Y/Z min/max endstops                            |
| **Thermistor (3-pin)** | 3        | Buffered ADC temperature inputs                   |
| **Gadgeteer (10-pin)** | 9        | GA–GI / J32–J40 on the reviewed P11/P12 revisions  |
| **MOSFET Output**      | Variable | Screw terminals or headers for bed, hotends, fans |
| **USB Device (Type B)**| 1        | USB-B connector for serial/mass storage (J1)      |
| **USB Host (Type A)**  | 1        | USB-A connector for peripherals (J2)              |
| **Ethernet (RJ45)**    | 1        | Network connection                                |
| **MicroSD Slot**       | 1        | SD card storage                                   |
| **Probe Input**        | 1        | Dedicated probe connector                         |
| **5V Input**           | 1        | External 5V input (optional)                      |

### Environmental Specifications

| Specification             | Value                                                              |
| ------------------------- | ------------------------------------------------------------------ |
| **Operating Temperature** | 0°C to +50°C (ambient, with adequate cooling)                      |
| **Storage Temperature**   | -20°C to +70°C                                                     |
| **Humidity**              | 20-80% RH (non-condensing)                                         |
| **Cooling**               | Passive (heatsinks on drivers) + optional active (fan recommended) |

Leave space for air to move around the drivers, especially in an enclosure or when running higher-current motors. Check the cooling requirements of the driver variant you have.

**Cooling Recommendations:**
- TMC2660 Variant: Passive cooling is usually sufficient in open air. A fan is recommended in enclosures or warm environments.
- TMC2590 Variant: Active cooling (fan) is recommended, especially at high currents (>3A). A 40-60mm fan blowing across the stepper drivers works well.
- Enclosed Builds: Always add a fan for enclosed electronics boxes. Temperature can build up quickly.
- On-Board Thermistor: Monitor board temperature via firmware. If it hits >50-60°C, add more cooling.

## Firmware

Prime runs [Smoothieware V2](https://github.com/Smoothieware/SmoothieV2):
- Target: STM32H745
- OS: FreeRTOS (better multitasking than v1's bare-metal)
- License: GPL
- Language: C++
- Build System: CMake + ARM GCC toolchain

### Firmware Architecture

The main firmware runs on the Cortex-M7 and uses FreeRTOS. You set up the modules you need for the machine in the [configuration file](/configuring-smoothie).

**Dual-Core Usage:**
- M7 Core: Main firmware, motion control, real-time tasks
- M4 Core: Currently unused/disabled (available for future features)

**FreeRTOS Benefits:**
- Better multitasking than v1's bare-metal approach
- Separate tasks for motion, networking, I/O
- Priority-based scheduling (motion gets highest priority)
- More responsive system (networking doesn't block motion)

**Modules (Modular Architecture):**
- Motion planner
- Stepper control (TMC driver interface)
- Temperature control (PID, bang-bang)
- Endstop handling
- Probe/Z-probe
- Laser control
- Extruder control
- Network stack (HTTP/WebSocket, network shell, FTP, and NTP)
- SD card file system
- Configuration parser
- G-code interpreter

Same modular approach as v1: each module can be enabled/disabled in the config.

### Key Features

**Text-File Configuration:** Same philosophy as v1. The config is `config.ini` on the SD card, human-readable, with no firmware recompile needed for routine changes. Example configs are available for different machine types. Start from the example for your machine and check the pins and settings against your wiring before trying to move or heat anything. See the [G-code reference](/supported-g-codes) for commands, and the machine guides below for setup.

**G-Code Support:**
- Standard G-code (NIST RS274)
- RepRap dialect (3D printer specific M-codes)
- GRBL mode (CNC compatibility)
- Laser extensions (power control, raster mode)
- Custom M-codes for Smoothie-specific features

**Advanced Motion Control:**
- Look-ahead planner (analyzes upcoming moves for smooth acceleration)
- Smooth acceleration/deceleration curves
- Jerk control (limits speed change rate to minimize vibration)
- Per-axis acceleration and speed limits

**Dual-Motor Axis Support (New in V2):**
Configure 2 motors to act as a single axis (e.g. dual Y motors on a gantry), with independent control of each motor.

**Auto-Alignment Feature:** Probe across the axis to measure misalignment, and automatically compensate during homing. Example: a Y axis with 2 motors/ballscrews. Probe the X axis endpoints to detect Y axis misalignment, and correct it in software. This maintains mechanical precision over time as the machine settles.

**Temperature Control:** PID for hotends (tunable), bang-bang or PID for beds, thermal runaway protection (mandatory), pre-heat sequences.

### Firmware Updates

Three methods:

1. Drag-and-Drop: Enter MSD mode, drag `firmware.bin` to the SD card, eject, the board auto-flashes.
2. Auto-Update: Send the `update` command via network, the board handles everything automatically.
3. SD Card Direct: Remove the card, copy `firmware.bin`, re-insert, reboot.

No programmer or special tools are needed. The auto-update feature is particularly useful for headless setups where you can't easily access the SD card.

Follow the [Prime update procedure](/flashing-smoothie-firmware). It covers updating from a running board and recovering a board that can't start. Save your existing configuration before updating.

### Host Software

Works with:
- OctoPrint, Pronterface, Repetier-Host (3D printing)
- Smoothie Web Interface (built-in, served from SD card)
- LightBurn, LaserGRBL (lasers)
- bCNC, Universal G-Code Sender (CNC)
- Klipper (potentially, via an external host like a Raspberry Pi - experimental)

Connection is via USB serial, Telnet, HTTP API, or standalone from the SD card.

See [host software](/software) for programs that can send G-code to Smoothie. Use [network services](/network#v2-network-services) to set up a network connection.

## Supported Machines

### 3D Printers

Start with the [3D printer guide](/3d-printer-guide). See [extruder setup](/extruder-guide) for motor and calibration settings and [temperature control](/temperaturecontrol) for the hotend and bed. Count the drivers you need for both motion and extrusion before assigning pins. If you're building a delta, see the [delta guide](/delta).

**Cartesian (X/Y/Z):**
- Prusa i3 style printers
- CoreXY kinematics (X and Y motors work together)
- H-Bot kinematics
- IDEX (independent dual extruder) - requires an external 5th driver

**Delta:**
- Linear delta printers (Kossel, Rostock style)
- Delta kinematics built into the firmware (handles the trigonometry automatically)
- Auto-calibration support (probe the bed to calculate delta radius and offsets)

**Extruders:**
- Single extruder (Bowden or direct drive)
- Dual extruder (needs an external 5th driver, or use one on-board driver for the 2nd extruder)
- Multi-material (MMU) support via external drivers/multiplexer

**Hotends:**
- E3D, Volcano, other standard hotends
- PID temperature control with auto-tuning
- Multiple heater/thermistor pairs supported

### Laser Cutters and Engravers

Start with the [laser cutter guide](/laser-cutter-guide) for wiring and configuration.

**CO2 Lasers:**
- 30W-100W+ CO2 tubes
- K40 laser cutter upgrades (very popular, replaces the stock controller)
- Larger industrial CO2 lasers
- PWM laser power control (configurable frequency)

**Diode Lasers:**
- 5W-40W diode laser modules
- Raster and vector engraving modes
- Grayscale engraving (PWM modulation for shading)

**Laser-Specific Features:**
- Laser clustering (high-speed raster mode with LightBurn)
- Laser test fire button (low power, manual control for alignment)
- Laser safety interlocks (can require homing before the laser enables)
- Configurable laser PWM frequency (5-20 kHz typical, some power supplies are picky)
- Air assist control (via MOSFET output to an air pump)

### CNC Mills and Routers

Use the [CNC mill guide](/cnc-mill-guide) to set up the axes, spindle, and probe. If you need external motor drivers, see [stepper motor wiring](/stepper-motors).

**Machine Types:**
- 3-axis CNC routers (X/Y/Z)
- 4-axis CNC (X/Y/Z + rotary axis, use the 4th on-board driver or an external driver)
- Small CNC mills
- Large-format routers
- PCB mills (excellent precision with v2's smooth motion)

**Spindle Control:**
- PWM spindle speed control (via MOSFET output or SSR)
- On/off spindle control (simple relay)
- Spindle speed override (real-time adjustment during cutting)
- VFD control (via Modbus, requires an expansion module or custom firmware)

**CNC Features:**
- GRBL-mode compatibility (toggle in config for CNC-focused G-code)
- Work coordinate systems ({::nomarkdown}<gcode>G54</gcode>{:/nomarkdown}-{::nomarkdown}<gcode>G59</gcode>{:/nomarkdown})
- Tool length offsets
- Tool change support (manual or ATC)
- Probing (tool length, work surface, work offsets)
- Arc support (G2/G3 for circular interpolation)

### Pick-and-Place Machines

See [pick and place](/pick-and-place) for the setup and control options.

**Applications:**
- SMT pick-and-place (surface mount components)
- 4-axis control (X, Y, Z, rotation for component orientation)
- Vacuum control (via MOSFET outputs to a vacuum pump solenoid)
- Vision system integration (via Gadgeteer expansion, requires custom firmware)
- Custom G-code sequences for P&P operations

### Other Applications

If you're starting with a plotter or another machine built around a few stepper motors, start with [Getting started](/getting-started/).

- Pen Plotters: XY motion with a Z-axis servo for pen up/down
- Foam Cutters: Hot-wire foam cutting (XY table + wire temperature via MOSFET)
- Vinyl Cutters: XY motion with blade pressure control
- 3D Scanning: Turntable + laser line scanner (via Gadgeteer expansion)
- Automated Testing: Custom motion profiles, sensor integration, data logging
- Art Installations: Creative motion control projects, LED control

The configurable firmware means you can adapt it to unusual applications.

## Development History

The first prototypes used an LPC4330. By the time we needed chips for the last prototype run, we couldn't get them, so the board was redesigned around the STM32H745. See [the original Smoothieboard v2](/smoothieboard-v2-original) for what happened and which boards shipped.

**The Short Version:**
The board was originally designed around the NXP LPC4330 processor. Kickstarter was in September 2019, with delivery planned for April 2020. The LPC4330 went out of stock worldwide in late 2020 (weeks before the final prototype), and the board was completely redesigned around the STM32H745. First shipments were in May 2023, and retail availability started in February 2025. That is a 3-year delay, but the STM32H745 is actually better than the LPC4330 would have been.

**Chip Shortage Impact:**
The LPC4330 sold out globally during the COVID pandemic. Grey market prices hit $500/chip. Even after switching to the STM32H745, chip costs increased (~$25/chip vs typically $5-10 for older MCUs). This affects board pricing but was unavoidable.

Kickstarter backers paid for an LPC4330 board ($155) and got an STM32H745 board (same price): a free upgrade, but a long wait.

See [smoothieboard-v2-original](/smoothieboard-v2-original) for the full story with a detailed timeline and comparison tables showing why the STM32H745 is better.

## Open Source Hardware

OSHWA certification FR000021. Full design files on GitHub:
- Hardware: [github.com/Smoothieware/Smoothieboard2](https://github.com/Smoothieware/Smoothieboard2)
- Firmware: [github.com/Smoothieware/SmoothieV2](https://github.com/Smoothieware/SmoothieV2)

KiCAD schematics, PCB layouts, BOM (bill of materials), Gerber files all available. True open hardware - anyone can manufacture, modify, sell it. Community can design expansion boards and derivative designs.

## Pricing and Availability

[Buy Smoothieboard v2 Prime at RoboSprout](https://www.robosprout.com/product/smoothieboard-v2-prime-2/). Select TMC2660 or TMC2590 on the product page and check the current price, stock and delivery estimate.

Before ordering, confirm the box contents with RoboSprout. Plan for your own motors, power supply, wiring and any machine-specific parts.

If you already have external drivers, [compare Prime and Core](/getting-smoothieboard#choose-a-v2-board). The [buying guide](/getting-smoothieboard#europe-and-rest-of-the-world) also explains what to check when ordering internationally.

## What's Better Than v1

Prime uses SDIO for the SD card, has 5 V regulation on the board, and gives you more ways to add I/O. It has four on-board motor drivers. If you already have a v1 5X, that board has a fifth driver on it. See [the v1 and v2 comparison](/smoothieboard-v2-differences) for the differences in wiring and configuration.

The improvements are substantial, some of them:

**Processing Power:**
- 4× faster core (480MHz M7 vs 120MHz M3)
- 4× more Flash (2MB vs 512kB)
- 16× more RAM (1MB vs 64kB)
- Actual floating-point hardware (v1 used software emulation)
- Dual-core vs single-core

**SD Card Speed:**
- v1 used SPI interface (~400-500 kB/s)
- v2 uses SDIO interface (10-25 MB/s)
- This was the #1 user complaint about v1 - finally fixed

**Drivers:**
- Modern TMC drivers vs old A5984
- Configurable SpreadCycle current control
- Up to 1/256 microstepping vs 1/32
- StallGuard2 motor-load detection; sensorless homing requires configuration and validation
- Higher currents available (TMC2590 up to 4.6A vs 2A on v1)

**Expansion:**
- Nine Gadgeteer headers with header-specific signals; some share on-board functions
- Standardized Gadgeteer headers
- Can add displays, sensors, external drivers easily

**Power:**
- On-board 3A 5V regulator (v1 required external 5V or soldering optional regulator)

**What v1 Has That v2 Doesn't:**
- More on-board drivers (v1 5X has 5 drivers, v2 has 4)
- See the [buying guide](/getting-smoothieboard) for board choices and retailer links.

If you need 5 on-board drivers, `v1 5X` is your only option right now. Otherwise `v2` is better in almost every way. Also note it's very easy to wire external drivers, `v2` is designed to be very modular and extendable.

## Known Limitations

**Only 4 On-Board Drivers:**
Prime has four on-board drivers. Dual extrusion or 5-axis CNC needs an external 5th driver. v1 5X has 5 drivers if you need that. If your wiring calls for more than four independently controlled motors, plan for external drivers before you assign expansion pins. See [stepper motor wiring](/stepper-motors).

**USB Host Not Implemented:**
The hardware is ready (pins broken out), the firmware isn't done yet. You can't use USB flash drives or webcams directly (yet).

**M4 Core Unused:**
It is a dual-core MCU but only the M7 runs firmware currently. The M4 is available for future features or advanced development. Communication and synchronization between the cores is a significant challenge that is being worked on.

## Support

**Official Documentation:** [smoothieware.org](http://smoothieware.org/) - comprehensive guides, config examples, module documentation, troubleshooting.

**Community:**
- [Maker Forums](https://forum.makerforums.info/) - active Smoothie community
- [GitHub Issues](https://github.com/Smoothieware/SmoothieV2/issues) - bug reports, feature requests
- Discord (community-run, check forums for link)

**Vendor Support:** RoboSprout for warranty and purchase questions.

## Troubleshooting Quick Reference

### Board Won't Power On

**Check:**
- [ ] Vmot power connected (12-24V to the XT30 motor power input)
- [ ] USB or 5V external power connected
- [ ] 3.3V LED lit (if not, board not powered)
- [ ] No short circuits (check with multimeter)
- [ ] Power supply adequate (check voltage under load)

### Steppers Won't Move

**Check:**
- [ ] Motor current set for the driver in the configuration file (alpha_current, beta_current, etc.)
- [ ] Motors wired correctly (coil pairs: 1A-1B, 2A-2B)
- [ ] Enable pin not stuck disabled (check config)
- [ ] Send simple G-code command (e.g., {::nomarkdown}<gcode>G0</gcode>{:/nomarkdown} X10)
- [ ] Driver not overheated (thermal shutdown - let it cool)
- [ ] Vmot power present (check LED)

### Heater Won't Heat

**Check:**
- [ ] VFET power connected (12-24V to the 2× XT30) and within the rating for your board
- [ ] Heater element not shorted or open (check resistance with multimeter)
- [ ] Correct heater pin in config (HOTEND1, HOTEND2, BED, etc.)
- [ ] Temperature reading correct (send {::nomarkdown}<mcode>M105</mcode>{:/nomarkdown} command)
- [ ] Heater channel and sensor settings match your wiring
- [ ] PID values set (temperature_control.hotend.p_factor, etc.)
- [ ] MOSFET output LED lit when heating commanded

### SD Card Not Detected

**Check:**
- [ ] Card formatted FAT32 (not exFAT, not NTFS)
- [ ] Card capacity ≤32GB (SDHC supported, SDXC may not work)
- [ ] Card inserted fully, seated correctly (should click)
- [ ] Try different SD card (card may be corrupted)
- [ ] Reformat card with SD Formatter tool (backup data first)

### Network Not Working

**Check:**
- [ ] Ethernet cable connected (check link LED on RJ45 connector)
- [ ] Network enabled in config (network.enable true, see [network settings](/network#v2-network-services))
- [ ] IP address assigned (DHCP or static configured correctly)
- [ ] Firewall not blocking (try from same subnet first)
- [ ] Ping smoothieboard (or IP address) from computer
- [ ] Try Telnet (port 23) or HTTP (port 80) individually to isolate issue

### Temperature Reading Incorrect

**Check:**
- [ ] Correct thermistor type in config (EPCOS100K, Semitec, etc.)
- [ ] Thermistor wiring not shorted or open (check continuity)
- [ ] Thermistor connected to correct input (ADC0, ADC1, ADC2)
- [ ] Temperature reading stable (wild fluctuation indicates noise issues)
- [ ] Room temperature reading ~20-25°C initially (sanity check)

### Firmware Update Failed

**Check:**
- [ ] File name matches the [V2 firmware update procedure](/flashing-smoothie-firmware) (normally `firmware.bin`, case-sensitive on some systems)
- [ ] Firmware file in root directory of SD card (not in subfolder)
- [ ] Firmware file correct architecture (STM32H745, not LPC1769 from v1)
- [ ] SD card not corrupted
- [ ] Try different SD card
- [ ] Power cycle after copying the firmware (triggers the auto-flash on boot)
- [ ] Use the documented update or recovery procedure for the board’s current state

For detailed troubleshooting beyond these quick checks, see the [full troubleshooting guide](troubleshooting).

## Appendix: Pin Reference

### Gadgeteer Header Pinout

**Numbered Pin Assignment (Reviewed P11/P12 Revisions):**
```
Pin 1:  3.3V (G_3V3)
Pin 2:  5V (G_5V)
Pins 3–9: Header-specific signals; consult the exact header net map
Pin 10: GND
```

**Specific Functions per Header:**
- Use the [P11/P12 expansion schematic references](#gadgeteer-expansion-headers) for physical wiring. The [reviewed firmware pin map](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/pins.md) documents software aliases; reconcile them with the hardware design.
- GA through GI carry header-specific signals, including SPI, I2C, ADC, PWM, UART and digital I/O.
- Some signals share on-board functions; verify the exact header and hardware revision before use.
- Numbered pins do not imply a physical connector viewing orientation.

### Motor Connector Pinout

Check the motor connector in the [schematic for your board revision](/smoothieboard-v2-schematic). With power disconnected, identify the two coil pairs before wiring them to the driver's two outputs. The [stepper motor guide](/stepper-motors) shows how to identify the pairs.

**4-Pin Motor Connector:**
```
Pin 1: Coil A - Phase 1 (1A)
Pin 2: Coil A - Phase 2 (1B)
Pin 3: Coil B - Phase 1 (2A)
Pin 4: Coil B - Phase 2 (2B)
```

**Wiring a Bipolar Stepper:**
- Identify the coil pairs with a multimeter (continuity test between wires)
- Coil A → Pins 1, 2
- Coil B → Pins 3, 4
- If the motor runs backwards, swap one coil pair (e.g. swap pins 1 and 2)

### Endstop Connector Pinout

Check the signal, supply and ground contacts in the [schematic](/smoothieboard-v2-schematic) before connecting an endstop. A switch may be normally open or normally closed. Use the [endstop guide](/endstops) to check the switch state and set the input polarity before homing.

**3-Pin Endstop Header:**
```
Pin 1: Signal (to MCU)
Pin 2: VCC (3.3V or 5V, configurable in firmware)
Pin 3: GND
```

**Switch Wiring:**
- Normally Open (NO): the switch connects Signal to GND when triggered
- Normally Closed (NC): the switch disconnects Signal from GND when triggered
- Configure in firmware: `endstop_type normally_open` or `normally_closed`
- Pull-ups can be enabled in firmware if needed

## Related Pages

- [Smoothieboard v1 Specifications](smoothieboard-v1-specifications) - Comparison and v1 details
- [Smoothieboard v2 Original (LPC4330)](smoothieboard-v2-original) - The cancelled design story
- [Smoothieboards Main Page](smoothieboards) - All board variants
- [Configuring Smoothie](configuring-smoothie) - Configuration guide
- [Getting a Smoothieboard](getting-smoothieboard) - Where to buy

*OSHWA Certification: FR000021*

*Last updated: 2025-10-21*
