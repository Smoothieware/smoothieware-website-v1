---
title: "Smoothieboard v1 specifications"
permalink: /smoothieboard-v1-specifications
---

{::nomarkdown}
<span id="smoothieboard-v1-technical-specifications"></span>
{:/nomarkdown}


Smoothieboard V1 runs Smoothieware on an LPC1769. Check the revision printed on your board, then count the motor drivers and MOSFETs so you know which connectors you can use. See the [V1 board guide](/smoothieboard-v1) for the wiring drawings.

## Board Variants

Smoothieboard v1 comes in three variants based on the number of stepper drivers:

| Variant | Stepper Drivers | Small MOSFETs | Large MOSFETs | Typical Use                        |
| ------- | --------------- | ------------- | ------------- | ---------------------------------- |
| **3X**  | 3               | 2             | 0             | Basic 3D printers, simple CNC      |
| **4X**  | 4               | 2             | 2             | Dual-extruder printers, 4-axis CNC |
| **5X**  | 5               | 3             | 3             | Multi-extruder, 5-axis machines    |

All variants share the same microcontroller, connectivity options, and 4 thermistor inputs. The main differences are driver count and MOSFET outputs.

## Processor and Memory

| Component             | Specification                        |
| --------------------- | ------------------------------------ |
| **Microcontroller**   | NXP LPC1769                          |
| **Architecture**      | ARM Cortex-M3 (32-bit)               |
| **Clock Speed**       | 120 MHz                              |
| **Flash Memory**      | 512 kB                               |
| **RAM**               | 64 kB                                |
| **Floating Point**    | Software emulation (no hardware FPU) |
| **Package Type**      | LQFP                                 |
| **Operating Voltage** | 3.3V (logic)                         |


### Performance

Smoothie looks ahead at the moves in the planner queue to work out where it must slow down. Hardware timers handle step generation. See [how Smoothie runs moves](/howitworks) and [motion control](/motion-control) for the settings that affect your machine.

## Stepper Motor Drivers

| Specification           | Value                                         |
| ----------------------- | --------------------------------------------- |
| **Driver IC**           | Allegro A5984                                 |
| **Driver Type**         | Bipolar stepper motor driver                  |
| **Maximum Current**     | Up to 2 A at the driver IC, subject to cooling                      |
| **Maximum Voltage**     | 35V                                           |
| **Microstepping**       | 1/1, 1/2, 1/4, 1/8, 1/16, 1/32                |
| **Current Control**     | Digital (set in config file)                  |
| **Thermal Performance** | Depends on cooling and load        |
| **Protection**          | Over-current, over-temperature, short-circuit |

### Current Setting


Set the current in the [configuration file](/configuring-smoothie). The values are in amps:

```text
alpha_current   1.5
beta_current    1.5
gamma_current   1.5
delta_current   1.5
```

These are example values. Check the motor's rating and the driver and cooling limits before picking a current. See [Current Control](/currentcontrol) for the settings and [Stepper Motors](/stepper-motors) for wiring.

### Microstepping


The A5984 uses hardware mode inputs to select microstepping. Check the [board schematic](/smoothieboard-schematic) for your revision, or the switches on your external driver. More microsteps mean Smoothie must send more steps for the same move. Set steps per millimetre to match the driver and your machine.

### External Drivers

Step, direction, and enable signals on the headers let you connect [external drivers](/stepper-motors#external-stepper-driver) for motors that need a separate drive. The headers do not add more motion axes by themselves. This is common for large CNC machines with big NEMA 23 or NEMA 34 motors that need 4A or more, or for multi-extruder 3D printers.

The external driver interface is standard step/direction, compatible with most external driver boards including Gecko drives, TB6600, DM542, and similar.

## Power MOSFETs

### Small MOSFETs

| Specification      | Value                         |
| ------------------ | ----------------------------- |
| **Type**           | ZXMN4A06 (SMT)                |
| **Current Rating** | 3 A per output (see the MOSFET table)                 |
| **Voltage Rating** | 24V maximum                   |
| **Typical Use**    | Hotends (40-50W), fans (2-5W) |

The 3X has 2 small MOSFETs, the 4X has 2, and the 5X has 3.

### Large MOSFETs

| Specification      | Value                  |
| ------------------ | ---------------------- |
| **Type**           | AOT240L (through-hole) |
| **Current Rating** | 12 A per output (see the MOSFET table)         |
| **Voltage Rating** | 24V maximum            |
| **Typical Use**    | Heated beds (100-300W) |

The 3X has no large MOSFETs, the 4X has 2, and the 5X has 3.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Power Input Required:</strong> MOSFET power is separate from motor power. Each MOSFET group (small and large) requires its own 12-24V power input. See the <a href="/mosfets">MOSFET documentation</a> for wiring details.
</sl-alert>
{:/nomarkdown}

### MOSFET Control and Protection


Smoothie can switch the outputs on and off or use PWM. Match the switching method to the load. See the [MOSFET guide](/mosfets) for wiring and [Temperature Control](/temperaturecontrol) for heater setup and limits.

## Temperature Sensing

There are four thermistor inputs. Use the [V1 pinout](/pinout) to find the input for your heater, and pick a sensor from the [thermistor guide](/temperaturecontrol-thermistor-choice). Set its type or coefficients in [Temperature Control](/temperaturecontrol). The useful temperature range depends on the sensor.

## Endstops and Limit Switches

All variants have 6 endstop inputs:

| Input | Label | Typical Use              |
| ----- | ----- | ------------------------ |
| 1     | X min | X-axis homing            |
| 2     | X max | X-axis limit (optional)  |
| 3     | Y min | Y-axis homing            |
| 4     | Y max | Y-axis limit (optional)  |
| 5     | Z min | Z-axis homing or Z-probe |
| 6     | Z max | Z-axis limit (optional)  |

Use [Endstops](/endstops) to set homing and travel limits. A mechanical switch is a good place to start. For a powered sensor, check the signal voltage and pin assignments before wiring it. See [choosing a sensor](/sensor-types) for the differences between switches, optical sensors and Hall sensors.

### Supported Endstop Types

Mechanical switches can be wired normally open or normally closed. Optical and magnetic sensors need a power supply and may need an interface between the sensor and the board. See [endstop wiring](/endstops) for your setup.

### Z-Probes

If the switch is for measuring the bed, see [Z Probe](/zprobe). Pick the input, set up the probe, then choose a leveling strategy for the machine. Check that the probe triggers at the same height before relying on it.

## Connectivity

### USB

| Specification | Value                             |
| ------------- | --------------------------------- |
| **Standard**  | USB 2.0                           |
| **Type**      | Composite Device                  |
| **Functions** | MSD (Mass Storage) + CDC (Serial) |
| **Connector** | USB Type B                        |
| **Cable**     | Standard USB A-to-B cable         |

Use [USB serial](/usb) for commands, or mount the card over USB to copy files. Eject the drive when you finish. See the [SD card warning](/sd-card#important-warning-about-sd-card-access) before running a job.

### Ethernet

If your board has the Ethernet parts fitted, use the [network setup guide](/network) to set DHCP or a static address and check which services your firmware supports. The web interface can serve its files from the SD card. For software that sends commands directly, check the guide's Telnet instructions.

### SD Card

| Specification        | Value                                    |
| -------------------- | ---------------------------------------- |
| **Interface**        | SPI (Serial Peripheral Interface)        |
| **Slot Type**        | MicroSD (some variants use full-size SD) |
| **Card Included**    | 2GB MicroSD typical                      |
| **Maximum Capacity** | 32GB (SDHC) recommended                  |
| **File System**      | FAT32                                    |
| **Read Speed**       | Depends on the card and access method           |


- `config` or `config.txt` holds the settings. Keep only one of these two names in the card root.
- `firmware.bin` is the [update file](/flashing-smoothie-firmware). The V1 bootloader normally renames it to `FIRMWARE.CUR` after flashing.
- You can [run G-code files directly from the card](/printing-from-sd-card). If you run the web interface, its files may also be on the card.

See [SD card setup](/sd-card) for card format and safe access over USB.

## Power Requirements


### Motor Power (Main Input)

The motor input takes 12 to 24 V DC. Use a supply and connector that can carry the load of your machine. Check the [main power input guide](/main-power-input) before wiring it.

### MOSFET Power

The MOSFET groups have their own supply inputs. Check the voltage on each group against the devices on it. Use the [MOSFET output table](/mosfets-table) to identify the power group and output connector on your board.

### Logic Power (5V)

See [logic power](/logic-power) for powering the board over USB, from an external 5 V supply, or with the optional regulator fitted to the board. Check your revision before adding a regulator or connecting more than one supply.

### Power Budget Example

A 40 W hot end on a 24 V supply draws about 1.7 A while on. A 200 W bed at 24 V draws about 8.3 A. Add the lamps, fans and other loads on the same supply. For the motors, use the driver's supply-side load. The current you set for a motor winding is different from what the driver draws from the supply. Check each output, connector and wire as well as the supply rating.

## Physical Specifications

Use the [V1 mounting hole template](https://github.com/Smoothieware/Smoothieboard/blob/master/mounting_hole_template.pdf) if you are designing a case. Compare it to your board before drilling, and leave room for the plugs and wires. See the [pinout](/pinout) for the connectors.

### Environmental Specs

Leave room for air to move around the drivers, especially in a closed box. Keep the board dry and out of condensation.

## Firmware

**Smoothieware V1:**
- Open-source (GPL license)
- [Source code on GitHub](https://github.com/Smoothieware/Smoothieware)
- Written in C++
- Built with GCC ARM toolchain
- Bare-metal (no RTOS) for deterministic real-time performance

### Firmware Features

Use [motion control](/motion-control) to set speeds and acceleration. See the [G-code reference](/supported-g-codes) for commands your build supports, including differences in GRBL mode. Modules handle jobs such as [extrusion](/extruder), [heater control](/temperaturecontrol), [probing](/zprobe) and [playing files](/player).

### Configuration

Put your settings in `config` or `config.txt` at the root of the SD card. Use one name. Edit the file and reset the board to load the changes. See [Configuring Smoothie](/configuring-smoothie) for examples.

### Firmware Updates

Use the [V1 firmware update instructions](/flashing-smoothie-firmware). With the SD bootloader installed, put the correct binary at the root of the card as `firmware.bin` and reset the board. The bootloader normally renames the file to `FIRMWARE.CUR`. Check the running version after the board starts.

### Host Software Compatibility

Start with [Pronterface](/pronterface) if you want to send commands and jog the machine. For other hosts, see [Software](/software) and check which protocol the host uses. A program that can open a serial port may still expect commands or replies that Smoothie handles differently.

## Supported Machine Types

### 3D Printers

Start with the [3D printer guide](/3d-printer-guide). Pick the [arm solution](/arm-solutions) for your machine and count the drivers for the axes and [extruders](/extruder). For a [linear delta](/delta), use the delta setup and calibration steps.

### Laser Cutters and Engravers

Start with the [laser cutter guide](/laser-cutter-guide). If you are converting a K40, see the [K40 guide](/blue-box-guide). Check how the laser power supply takes its control signal before you wire it.

### CNC Mills and Routers

Follow the [CNC mill guide](/cnc-mill-guide) for motion and homing. Use the [spindle guide](/spindle-module) to find the control method for your drive.

### Pick-and-Place Machines

See [pick and place](/pick-and-place) for axis setup and vacuum control.

### Other Applications

For plotters, vinyl cutters and other machines, start with the [machine guides](/getting-started) and pick the modules that match the outputs you need.

## GPIO and Expansion

**Broken Out Pins:**
- Step/Direction/Enable for all stepper drivers (lets you add external drivers)
- MOSFET control pins (add external MOSFET boards for more outputs)
- Limited general-purpose GPIO on expansion headers
- SPI, I2C, UART buses available for peripherals

**Voltage Levels:**
GPIO pins are 3.3V logic. Some pins are 5V tolerant (check the pinout diagram) but don't assume - check first.

**Expansion Use Cases:**
- External stepper drivers (beyond the on-board count)
- [LCD displays](panel) - many types supported (RepRap Discount Full Graphic, GLCD, character LCDs, OLED, etc.)
- Rotary encoders for manual control
- Additional sensors (accelerometers, temperature, whatever you need)
- Custom I/O modules for special applications

See the [GPIO documentation](/pinout) for pinouts and details.

## Open Source Hardware

### OSHWA Certification

| Item                     | Value                                                                                          |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| **Certification Number** | FR000001                                                                                       |
| **Date**                 | 2016                                                                                           |
| **Significance**         | First French OSHWA certification                                                               |
| **Verify**               | [https://certification.oshwa.org/fr000001.html](https://certification.oshwa.org/fr000001.html) |

### Licensing

See the [hardware licence](/smoothieboard-schematic#license) for the board and the [firmware repository](https://github.com/Smoothieware/Smoothieware) for the GPL terms.

### Design Files

The [schematic reference](/smoothieboard-schematic) links to the PDF, Eagle schematic, layout and parts lists.

## Pricing and Availability


### Current Status

See [Getting a Smoothieboard](/getting-smoothieboard) for availability.

### Where to Buy

Use the vendor links on the board page. Check which variant the listing is for.

### Pricing (Approximate, USD)

Check the price with the vendor. The figures in the [early beta page](/smoothieboard-beta#price) date from the first batch.

### What's Included

Check whether the vendor includes the SD card, screw terminals or USB cable. You will need a supply, motors and the parts for your machine. See [Getting Started](/getting-started) for the setup.

## Support and Community

### Official Documentation

Start with [Getting Started](/getting-started). If you are wiring the board, keep the [pinout](/pinout) and the guide for your machine open.

### Community Support

See the [community page](/community) for places to ask for help.

### Getting Help

Give the board revision and firmware version. Include your configuration and say what you tried, what you expected and what actually happened. See [Troubleshooting](/troubleshooting) for the checks to run before posting.

## Comparison to Other Boards

### vs. 8-Bit Boards (RAMPS, etc.)

Check the stepper driver count, wiring, firmware support and connections you need for your machine. Some V1 boards have Ethernet, and changes to firmware settings normally go in the SD card config file.

## Known Limitations

The SD card uses SPI. Read speed depends on the card and how you access it. The LPC1769 uses software floating point. The A5984 does not provide sensorless homing, and V1 does not have the Prime expansion headers. Check the [pinout](/pinout) for the connections you can use. See [logic power](#logic-power-5v) for powering the board without USB.

### Things That Aren't Really Limitations

Match the supply voltage to the heaters, fans and motor drivers you actually have. For a heated bed that exceeds the onboard output or connector rating, see the [MOSFET wiring guide](/mosfets).

## Board Revisions

### Known Revisions

Compare the revision on the PCB with the [schematic and board files](/smoothieboard-schematic). If you are moving a config between boards, check driver count, pins and connectors before applying power. The [archived V1 page](/smoothieboard-v1-old) has connector notes for early boards.

## Safety and Compliance

### Electrical Safety

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Electrical Safety Warnings:</strong><br><br>
  • The board handles up to 24V and 30A+ total current - this can kill you<br>
  • Heated components reach 200-300°C - these will burn you badly<br>
  • Always disconnect ALL power before working on wiring<br>
  • Use proper wire gauge for current loads (undersized wire causes fires)<br>
  • Use properly rated power supplies with proper safety certifications<br>
  • Follow your local electrical codes and regulations<br><br>
  If you don't know what you're doing with mains voltage wiring, hire an electrician or learn first. House fires are bad.
</sl-alert>
{:/nomarkdown}

**Recommended Safety Practices:**

**Wiring:**
- Use ferrules on stranded wire ends for screw terminals (prevents stray strands)
- Use proper strain relief on all cables
- Fuse all power inputs (protects against short circuits)
- Use wire rated for the current (14 AWG for 15A, 12 AWG for 20A, etc.)

**Machine Safety:**
- Emergency stop button (E-stop) on the machine that cuts all power
- Thermal runaway protection enabled in firmware (should be default)
- Smoke detector in your workspace
- Fire extinguisher nearby (Class C for electrical fires)
- Never leave the machine unattended during operation

**Testing:**
- Test all wiring before applying power
- Check for shorts with a multimeter
- Start with low current settings and work up
- Monitor temperatures during first runs

### Laser Safety

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Laser Safety Warnings:</strong><br><br>
  • Class 4 lasers (>500mW) can cause instant permanent blindness<br>
  • Laser-appropriate safety goggles are REQUIRED (not optional, required)<br>
  • Requires proper enclosure with interlocks<br>
  • Follow all local laser safety regulations<br>
  • Never bypass safety interlocks<br>
  • Know your laser's wavelength and get the right goggles for it<br><br>
  Lasers are not toys. Treat them with respect. See the <a href="/laser-warning">laser safety documentation</a> for details.
</sl-alert>
{:/nomarkdown}

The firmware has laser safety features:
- Laser interlocks (can require homing before laser enables)
- Emergency laser shutoff
- Laser enable pin (hardware safety)

But firmware safety is secondary to physical safety (enclosure, interlocks, goggles).

### Regulatory Compliance

Ask your board supplier for the documents that apply to your revision. Keep those with the documentation for your finished machine.

## Warranty and Support


### Warranty

Check the warranty with the vendor who sold you the board. If you ask for a replacement, give them the board revision and explain what you have checked.

### Support

See the [community page](/community) for help with a setup or the [firmware issue tracker](https://github.com/Smoothieware/Smoothieware/issues) for a reproducible firmware problem.

## Appendix: Quick Reference

### Pin Labels

**Stepper Drivers (4-pin):**
- 1A, 1B, 2A, 2B (these are the motor coil connections)
- Connect motor coil pairs to 1A/1B and 2A/2B
- If motor goes the wrong direction, swap one coil pair

**Endstops (3-pin):**
- S (Signal), + (VCC), - (Ground)
- Labeled: X min, X max, Y min, Y max, Z min, Z max
- Can connect normally-open or normally-closed switches

**Thermistors (3-pin):**
- S (Signal), + (VCC), - (Ground)
- Labeled: TH0, TH1, TH2, TH3
- Connect thermistor between S and ground, polarity doesn't matter

**MOSFETs (2-pin):**
- + (Positive), - (Negative)
- Mind your polarity (+ to +, - to -)
- Labels vary by board variant

### Common Config Values

**Stepper Current:**
```
alpha_current   1.5    # X motor (Amps)
beta_current    1.5    # Y motor
gamma_current   1.5    # Z motor
delta_current   1.5    # E (extruder) motor
epsilon_current 1.5    # E1 (second extruder)
```


For microstepping, see [the driver section](#microstepping) above. For heaters, use the [Temperature Control guide](/temperaturecontrol) and check the sensor input and heater output against your [board pinout](/pinout). Use the [configuration documentation](/configuring-smoothie) for the rest of the settings.

## Troubleshooting Quick Reference

- If the board stays dark, check the [5 V supply](/logic-power) and try another USB cable. Turn off power before disconnecting peripherals to isolate a fault.
- If a motor stays still, check the [coil pairs and wiring](/stepper-motors), current setting and whether the driver is enabled. Check the configured speed and acceleration before trying a short move with room to travel.
- If a heater stays cold or reads the wrong temperature, check the [Temperature Control guide](/temperaturecontrol) for the sensor type, pins and output supply. Check the temperature reading at room temperature before turning on the heater.
- If the card is missing, reseat it with the board off. Back up the files before formatting it as FAT32. See [SD card setup](/sd-card).
- If Ethernet fails, check the [network setup](/network), cable and address before trying a host program.

For the next checks, see [Troubleshooting](/troubleshooting).

## Related Documentation

**Getting Started:**
- [Smoothieboard Main Page](smoothieboard-v1)
- [Getting a Smoothieboard](getting-smoothieboard)
- [Getting Started Guide](getting-started)
- [Configuring Smoothie](configuring-smoothie)

**Application Guides:**
- [3D Printer Setup](3d-printer-guide)
- [Laser Cutter Setup](laser)
- [CNC Mill Setup](cnc-mill-guide)
- [Pick and Place](/pick-and-place-guide)

**Module Documentation:**
- [Temperature Control](temperaturecontrol)
- [Endstops](endstops)
- [Network Module](network)
- [Panel (LCD) Module](panel)

**Hardware:**
- [Smoothieboard v2 Prime](smoothieboard-v2-prime)
- [Power Input](main-power-input)
- [MOSFET Outputs](mosfets)

**Community:**
- [Getting Help](getting-help-community)
- [Contributing](contribution-guidlines)

*Page last updated: 2025-10-21*
