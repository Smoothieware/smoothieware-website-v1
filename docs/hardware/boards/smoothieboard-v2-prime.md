---
title: "Smoothieboard v2 prime"
permalink: /smoothieboard-v2-prime
---

{::nomarkdown}
<span id="smoothieboard-v2-prime-technical-specifications"></span>
{:/nomarkdown}

Smoothieboard v2 Prime is the board covered by this guide. It has four on-board stepper drivers, an STM32H745, and nine Gadgeteer headers for adding things like drivers and sensors.

If you're wiring a machine, start with the [3D printer guide](/3d-printer-guide), the [CNC mill guide](/cnc-mill-guide), or the [laser cutter guide](/laser-cutter-guide). Check which driver variant you have before setting the motor current.

## Quick Specs

| Feature              | Value                                           |
| -------------------- | ----------------------------------------------- |
| **Processor**        | STM32H745 dual-core (M7 @ 480MHz + M4 @ 240MHz) |
| **Memory**           | 2MB Flash, 1MB RAM                              |
| **Stepper Drivers**  | 4× TMC2660 or TMC2590 (1/256 microstepping)     |
| **Expansion**        | 9× 10-pin Gadgeteer headers (GA–GI)             |
| **SD Card**          | SDIO interface    |
| **Power Regulation** | On-board 3A @ 5V regulator                      |
| **Networking**       | Ethernet (HTTP, Telnet, auto-update)            |
| **OSHWA Cert**       | FR000021                                        |

## What's Better Than v1

Prime uses SDIO for the SD card, has 5 V regulation on the board, and gives you more ways to add I/O. It has four on-board motor drivers. If you already have a v1 5X, that board has a fifth driver on it. See [the v1 and v2 comparison](/smoothieboard-v2-differences) for the differences in wiring and configuration.

## Processor

The STM32H745 has two cores. Smoothie's main firmware runs on the Cortex-M7.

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

### Performance Characteristics

The Cortex-M7 has hardware floating point, and the chip has more RAM than the LPC1769 on v1. The clock rates in the table are chip specifications. How fast a particular machine can move also depends on its drivers, motor settings and mechanics.

## Stepper Drivers

Two variants available with different current ratings:

### TMC2660 Variant (Lower Current)

This is the lower-current Prime. The project lists 1.2–2.2 A for this variant. Check the current rating of your motor before configuring it. The motor's frame size alone won't tell you.

### TMC2590 Variant (Higher Current)

This variant uses external power transistors and is set up for higher-current motors. The project lists 2.5–4.6 A for this variant. Check the board revision and motor rating before setting current. If the motor needs a separate driver, see [stepper motor wiring](/stepper-motors).

### TMC Features (Both Variants)

According to the [TMC2660](https://www.analog.com/en/products/tmc2660.html) and [TMC2590](https://www.analog.com/en/products/tmc2590.html) manufacturer documentation, both driver types provide SpreadCycle, StallGuard2 and CoolStep. They do not provide StealthChop2 or StallGuard4.

**SpreadCycle:** Current-control chopping for stepper motors. The reviewed [TMC26X driver](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/Firmware/src/robot/drivers/TMC26X.cpp) and [TMC2590 driver](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/Firmware/src/robot/drivers/TMC2590.cpp) select SpreadCycle by default. Acoustic behavior depends on the motor, current, speed and chopper configuration; this is not a near-silent-operation guarantee.

**StallGuard2:** Sensorless motor-load detection. Firmware provides StallGuard configuration and diagnostic building blocks, but a sensorless-homing setup requires configuration, tuning and validation for the exact firmware, motor and machine. Chip capability alone does not establish a working homing arrangement.

**CoolStep:** Both chips support load-dependent current reduction, which can save energy and reduce heat. CoolStep is disabled by default in the reviewed SmoothieV2 drivers; using it requires explicit configuration and tuning for the motor and machine.

**1/256 Microstepping:** Smoothest possible motion. Much better than v1's 1/32 maximum. Higher microstepping increases the input pulse rate needed for a given speed; it does not establish an acoustic-noise guarantee.

### Driver Configuration

The sense resistors set the current range the board was built for. You set the motor current and microstepping in the [configuration file](/configuring-smoothie). Start with the config for your board and see [stepper motor wiring](/stepper-motors) for how to identify the coil pairs.

## Power MOSFETs

### Low-Current Outputs (Hotends, Fans)

There are four low-current outputs for hotends and fans. A high-side switch can cut their common supply. Check the [MOSFET output table](/mosfets-table) for the connector and rating of the output you plan to use.

### Heated Bed Output

The bed output has two MOSFETs in parallel. It has its own circuit, so do not count on the low-current cutoff to switch the bed off. Check the bed current against the rating of the bed output before connecting it.

### Additional Outputs (SSRs)

SSR1 and SSR2 are control outputs. Check that the input of your solid-state relay is compatible with the output. The heater or other load connects to the load side of the relay.

### Power Input (VFET)

VFET supplies the MOSFET outputs. The [board schematic](/smoothieboard-v2-schematic) shows the separate VFET and motor power circuits. Adding another supply connector does not raise the rating of an individual output. For example, a 250 W bed takes about 10.4 A at 24 V, or 20.8 A at 12 V. Check the output as well as the connectors, wiring and supply.

## Temperature Sensing

Prime has three buffered analog inputs for thermistors, additional analog inputs on the expansion headers, and a thermistor on the PCB. For a hotend or bed, use one of the thermistor inputs and select the sensor type in the configuration. See [choosing a thermistor](/temperaturecontrol-thermistor-choice) and [temperature control](/temperaturecontrol) for wiring and setup. Check that the temperature reading makes sense before turning on a heater.

## Endstops and Probe

**6× Endstop Inputs:**

- X/Y/Z min and max
- All buffered + ESD protected (major improvement over v1)
- Noise immunity in electrically noisy CNC environments
- 3.3V logic (some pins 5V tolerant)
- Configurable pull-ups/pull-downs in firmware

The buffering and ESD protection is a significant reliability improvement. v1 would occasionally get false triggers in noisy environments (CNC routers with big spindles, plasma cutters, etc.). v2 addresses this with proper input conditioning.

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

See the [extension board list](/extension-boards) for boards that use these headers. Check the header, signals and power requirements in the guide for the board you're connecting. The on-board 5 V regulator also powers the controller, so the full regulator rating isn't available to your accessories. Check the [logic power guide](/logic-power) before powering a host computer or a display from the board.

## Connectivity

### USB

The USB device port can provide a serial connection for sending commands. You can also use mass storage mode to access the SD card from a computer. Finish writing files and eject the drive from the computer before disconnecting. See the [SD card guide](/sd-card) and [firmware update instructions](/flashing-smoothie-firmware).

### USB Host

The USB host connector is separate from the USB device port. Check the [firmware documentation](/getting-smoothie) for the build you have before relying on support for a particular USB device.

### Ethernet

10/100 Mbps Ethernet with on-board PHY and auto-negotiation:

**HTTP and WebSocket (Port 80):** Static web files are served from `/sd/www`. WebSocket endpoints at `/command` and `/upload` provide command and file-upload channels for a compatible web interface.

**Network shell (Port 23):** Send G-code and console commands over a raw terminal connection. The implementation accepts up to three clients.

**FTP (Port 21):** Upload and download SD-card files with a standard FTP client. This V2 service is unencrypted and differs from the V1 Simple File Transfer Protocol on port 115.

Network configuration, including DHCP or a static address, DNS, service switches, NTP, and the firmware update URL, is in the config file. See [V2 network services](/network#v2-network-services) for the current settings and security limits.

### SD Card

Prime uses an SDIO interface. Keep your machine's `config.ini` in the root of the card. G-code files can go on the card too. If you use the web interface, its files go under `www/`. See the [SD card guide](/sd-card) for card preparation and [firmware updates](/flashing-smoothie-firmware) for the update filename and procedure.

## Power System

### Motor Power (Vmot)

Vmot supplies the stepper drivers and the on-board 5 V regulator. Check the input rating and connector on your board revision before wiring its supply.

### On-Board 5V Regulator

The regulator takes power from Vmot and supplies logic and accessories. Include the controller itself in your 5 V budget. If you're adding a display or a host computer, check what it draws under load before deciding whether to power it from the board.

### 5V Input Options

Prime can also get logic power through USB or its external 5 V input. See [logic power](/logic-power) for wiring and the [board schematic](/smoothieboard-v2-schematic) for your revision's USB power jumpers. USB logic power alone doesn't power the stepper motors or heaters.

### Ideal Diode Protection

The 5 V paths have circuitry to limit backfeeding between sources. Follow the input ratings and wiring for your revision.

### VFET Power (MOSFET Outputs)

See [Power Input (VFET)](#power-input-vfet) for what this power input supplies and how to check the load.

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

## Physical Specifications

### Board Dimensions

Use the PCB files for your revision in the [Smoothieboard2 hardware repository](https://github.com/Smoothieware/Smoothieboard2) to lay out your mounting holes. Leave room for the cables to come off the connectors.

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

Leave space for air to move around the drivers, especially in an enclosure or when running higher-current motors. Check the cooling requirements of the driver variant you have.

## Firmware

Prime runs [Smoothieware V2](https://github.com/Smoothieware/SmoothieV2).

### Firmware Architecture

The main firmware runs on the Cortex-M7 and uses FreeRTOS. You set up the modules you need for the machine in the [configuration file](/configuring-smoothie).

### Key Features

Configuration is in `config.ini` on the SD card. Start from the example for your machine and check the pins and settings against your wiring before trying to move or heat anything. See the [G-code reference](/supported-g-codes) for commands, and the machine guides below for setup.

### Firmware Updates

Follow the [Prime update procedure](/flashing-smoothie-firmware). It covers updating from a running board and recovering a board that can't start. Save your existing configuration before updating.

### Host Software

See [host software](/software) for programs that can send G-code to Smoothie. Use [network services](/network#v2-network-services) to set up a network connection.

## Supported Machines

### 3D Printers

Start with the [3D printer guide](/3d-printer-guide). See [extruder setup](/extruder-guide) for motor and calibration settings and [temperature control](/temperaturecontrol) for the hotend and bed. Count the drivers you need for both motion and extrusion before assigning pins. If you're building a delta, see the [delta guide](/delta).

### Laser Cutters and Engravers

Start with the [laser cutter guide](/laser-cutter-guide) for wiring and configuration.

### CNC Mills and Routers

Use the [CNC mill guide](/cnc-mill-guide) to set up the axes, spindle, and probe. If you need external motor drivers, see [stepper motor wiring](/stepper-motors).

### Pick-and-Place Machines

See [pick and place](/pick-and-place) for the setup and control options.

### Other Applications

If you're starting with a plotter or another machine built around a few stepper motors, start with [Getting started](/getting-started/).

## Development History

The first prototypes used an LPC4330. By the time we needed chips for the last prototype run, we couldn't get them, so the board was redesigned around the STM32H745. See [the original Smoothieboard v2](/smoothieboard-v2-original) for what happened and which boards shipped.

## Open Source Hardware

OSHWA certification FR000021. Full design files on GitHub:
- Hardware: [github.com/Smoothieware/Smoothieboard2](https://github.com/Smoothieware/Smoothieboard2)
- Firmware: [github.com/Smoothieware/SmoothieV2](https://github.com/Smoothieware/SmoothieV2)

KiCAD schematics, PCB layouts, BOM (bill of materials), Gerber files all available. True open hardware - anyone can manufacture, modify, sell it. Community can design expansion boards and derivative designs.

## Pricing and Availability

See [Getting a Smoothieboard](/getting-smoothieboard) for where to get one and check [RoboSprout](https://www.robosprout.com/) for the current variants and what's included.

## Known Limitations

Prime has four on-board drivers. If your wiring calls for more than four independently controlled motors, plan for external drivers before you assign expansion pins. See [stepper motor wiring](/stepper-motors).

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
- [ ] Vmot power connected to the motor power input
- [ ] USB or 5V external power connected
- [ ] 3.3V LED lit (if not, board not powered)
- [ ] No short circuits (check with multimeter)
- [ ] Power supply adequate (check voltage under load)

### Steppers Won't Move

**Check:**
- [ ] Motor current set for the driver in the configuration file
- [ ] Motors wired correctly (coil pairs: 1A-1B, 2A-2B)
- [ ] Enable pin not stuck disabled (check config)
- [ ] Send simple G-code command (e.g., {::nomarkdown}<gcode>G0</gcode>{:/nomarkdown} X10)
- [ ] Driver not overheated (thermal shutdown - let it cool)
- [ ] Vmot power present (check LED)

### Heater Won't Heat

**Check:**
- [ ] VFET supply connected and within the rating for your board
- [ ] Heater element not shorted or open (check resistance with multimeter)
- [ ] Correct heater pin in config (HOTEND1, HOTEND2, BED, etc.)
- [ ] Temperature reading correct (send {::nomarkdown}<mcode>M105</mcode>{:/nomarkdown} command)
- [ ] Heater channel and sensor settings match your wiring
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
- [ ] Network enabled in config (see [network settings](/network#v2-network-services))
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
- [ ] File name matches the [V2 firmware update procedure](/flashing-smoothie-firmware)
- [ ] Firmware file in root directory of SD card (not in subfolder)
- [ ] Firmware file correct architecture (STM32H745, not LPC1769 from v1)
- [ ] SD card not corrupted
- [ ] Try different SD card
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

### Endstop Connector Pinout

Check the signal, supply and ground contacts in the [schematic](/smoothieboard-v2-schematic) before connecting an endstop. A switch may be normally open or normally closed. Use the [endstop guide](/endstops) to check the switch state and set the input polarity before homing.

## Related Pages

- [Smoothieboard v1 Specifications](smoothieboard-v1-specifications) - Comparison and v1 details
- [Smoothieboard v2 Original (LPC4330)](smoothieboard-v2-original) - The cancelled design story
- [Smoothieboards Main Page](smoothieboards) - All board variants
- [Configuring Smoothie](configuring-smoothie) - Configuration guide
- [Getting a Smoothieboard](getting-smoothieboard) - Where to buy

*OSHWA Certification: FR000021*
