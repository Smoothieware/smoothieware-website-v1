---
permalink: /smoothieboard-v2-schematic
title: Smoothieboard V2 Prime Schematic Reference
---

{::nomarkdown}
<span id="smoothieboard-v2-prime-schematic-reference"></span>
{:/nomarkdown}

These drawings are from the 13-sheet `smoothiev2-prime-2660.pdf` schematic (KiCad 5.1.9, TMC2660 board ID 1). Check the revision printed on your PCB before using a connector number, component value or jumper from this page. The [Smoothieboard2 design files](https://github.com/Smoothieware/Smoothieboard2) have the schematics for other revisions. For setup and wiring, start with the [Prime guide](/smoothieboard-v2-prime).

## Schematic Page Overview

Click on any schematic image to view full size.

### Main Sheet (Page 1)

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-01.png">
  <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-01.png" alt="V2 Prime Main Schematic" style="max-width: 100%; border: 1px solid #444; margin: 1rem 0;"/>
</a>
{:/nomarkdown}

The main sheet contains the STM32H745 microcontroller and top-level connections to all hierarchical blocks.

### Ethernet (Page 2)

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-02.png">
  <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-02.png" alt="Ethernet Schematic" style="max-width: 100%; border: 1px solid #444; margin: 1rem 0;"/>
</a>
{:/nomarkdown}

Ethernet PHY and RJ45 connector with auto-MDIX support.

### MOSFETs (Page 3)

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-03.png">
  <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-03.png" alt="MOSFET Outputs Schematic" style="max-width: 100%; border: 1px solid #444; margin: 1rem 0;"/>
</a>
{:/nomarkdown}

All MOSFET outputs: bed, hotends, fans, and SSR outputs.

### Inputs (Page 4)

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-04.png">
  <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-04.png" alt="Inputs Schematic" style="max-width: 100%; border: 1px solid #444; margin: 1rem 0;"/>
</a>
{:/nomarkdown}

Thermistor inputs, endstops, and probe input with protection circuitry.

### Expansion Headers (Page 5)

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-05.png">
  <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-05.png" alt="Expansion Headers Schematic" style="max-width: 100%; border: 1px solid #444; margin: 1rem 0;"/>
</a>
{:/nomarkdown}

Gadgeteer expansion headers GA through GI.

### Power Supply (Page 6)

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-06.png">
  <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-06.png" alt="Power Supply Schematic" style="max-width: 100%; border: 1px solid #444; margin: 1rem 0;"/>
</a>
{:/nomarkdown}

Main power system: DC-DC converters, voltage regulators, and current limiters.

### Ideal Diode Circuits (Pages 7-9)

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-07.png">
  <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-07.png" alt="Ideal Diode Schematic 1" style="max-width: 32%; border: 1px solid #444; display: inline-block;"/>
</a>
<a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-08.png">
  <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-08.png" alt="Ideal Diode Schematic 2" style="max-width: 32%; border: 1px solid #444; display: inline-block;"/>
</a>
<a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-09.png">
  <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-09.png" alt="Ideal Diode Schematic 3" style="max-width: 32%; border: 1px solid #444; display: inline-block;"/>
</a>
{:/nomarkdown}

Three identical ideal diode circuits for automatic power source selection.

### Motor Drivers (Pages 10-13)

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-10.png">
  <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-10.png" alt="Motor Driver A Schematic" style="max-width: 24%; border: 1px solid #444; display: inline-block;"/>
</a>
<a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-11.png">
  <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-11.png" alt="Motor Driver B Schematic" style="max-width: 24%; border: 1px solid #444; display: inline-block;"/>
</a>
<a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-12.png">
  <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-12.png" alt="Motor Driver C Schematic" style="max-width: 24%; border: 1px solid #444; display: inline-block;"/>
</a>
<a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-13.png">
  <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-13.png" alt="Motor Driver D Schematic" style="max-width: 24%; border: 1px solid #444; display: inline-block;"/>
</a>
{:/nomarkdown}

Four identical TMC2660 stepper motor driver circuits (Alpha, Beta, Gamma, Delta).

## 1. Schematic Sheet Structure

| Sheet | File | Description |
|-------|------|-------------|
| 1/13 | `smoothiev2-prime-2660.sch` | Main sheet - MCU, top-level connections |
| 2/13 | `ethernet.sch` | Ethernet PHY and RJ45 connector |
| 3/13 | `mosfets.sch` | MOSFET outputs for heaters/fans |
| 4/13 | `inputs.sch` | Thermistors, endstops, probe inputs |
| 5/13 | `expansion.sch` | Gadgeteer expansion headers GA-GI |
| 6/13 | `power.sch` | Power supply, DC-DC converters |
| 7/13 | `IdealDiode.sch` | Ideal diode circuit (5V regulator) |
| 8/13 | `IdealDiode.sch` | Ideal diode circuit (USB) |
| 9/13 | `IdealDiode.sch` | Ideal diode circuit (external 5V) |
| 10/13 | `driver-2660.sch` | Motor driver A (TMC2660) |
| 11/13 | `driver-2660.sch` | Motor driver B (TMC2660) |
| 12/13 | `driver-2660.sch` | Motor driver C (TMC2660) |
| 13/13 | `driver-2660.sch` | Motor driver D (TMC2660) |

## 2. Microcontroller (STM32H745XIHx)

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>STM32H745 MCU</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/mcu-stm32h745.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/mcu-stm32h745.png" alt="STM32H745 MCU" style="max-width:100%;height:auto;"/>
  </a><br/>
  Full STM32H745XIHx BGA265 pinout
</figure>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="cpu"></sl-icon>
  <strong>Part:</strong> STM32H745XIHx (Reference Designator: U2)<br>
  <strong>Package:</strong> 265-pin BGA<br>
  <strong>Cores:</strong> Dual-core Cortex-M7 (480MHz) + Cortex-M4 (240MHz)<br>
  <strong>Note:</strong> M4 core currently unused/disabled in firmware
</sl-alert>
{:/nomarkdown}

### 2.1 Key Pin Assignments

These motor pins are from the P11 schematic. Use the [Prime pin reference](/stm32h7-pin-usage) for firmware pin names.

**Motor Driver SPI Bus:**

| Signal | MCU Pin | Function |
|--------|---------|----------|
| MOTSPI_COPI | {::nomarkdown}<pin>PE6</pin>{:/nomarkdown} | SPI MOSI to all drivers |
| MOTSPI_CIPO | {::nomarkdown}<pin>PE5</pin>{:/nomarkdown} | SPI MISO from all drivers |
| MOTSPI_SCK | {::nomarkdown}<pin>PE12</pin>{:/nomarkdown} | SPI clock to all drivers |

**Motor Chip Selects:**

| Driver | MCU Pin | Signal |
|--------|---------|--------|
| Alpha (A) | {::nomarkdown}<pin>PJ13</pin>{:/nomarkdown} | CS_A |
| Beta (B) | {::nomarkdown}<pin>PG8</pin>{:/nomarkdown} | CS_B |
| Gamma (C) | {::nomarkdown}<pin>PG7</pin>{:/nomarkdown} | CS_C |
| Delta (D) | {::nomarkdown}<pin>PG6</pin>{:/nomarkdown} | CS_D |

**Motor Step/Direction:**

| Driver | Step Pin | Dir Pin |
|--------|----------|---------|
| Alpha (A) | {::nomarkdown}<pin>PD3</pin>{:/nomarkdown} | {::nomarkdown}<pin>PD4</pin>{:/nomarkdown} |
| Beta (B) | {::nomarkdown}<pin>PK2</pin>{:/nomarkdown} | {::nomarkdown}<pin>PG2</pin>{:/nomarkdown} |
| Gamma (C) | {::nomarkdown}<pin>PG3</pin>{:/nomarkdown} | {::nomarkdown}<pin>PG4</pin>{:/nomarkdown} |
| Delta (D) | {::nomarkdown}<pin>PC6</pin>{:/nomarkdown} | {::nomarkdown}<pin>PG5</pin>{:/nomarkdown} |

**Motor Enable (Shared):**

| Signal | MCU Pin | Function |
|--------|---------|----------|
| MOT_EN | {::nomarkdown}<pin>PH13</pin>{:/nomarkdown} | Shared enable (active low) |

### 2.2 Crystal Oscillators

**High-Speed External (HSE) - 25MHz:**
- Pins: {::nomarkdown}<pin>PH0</pin>{:/nomarkdown} (XTAL_HSE_IN), {::nomarkdown}<pin>PH1</pin>{:/nomarkdown} (XTAL_HSE_OUT)
- Component: Y2 (Crystal)
- Load Capacitors: C65, C66 (5.6pF each)
- Purpose: Main system clock source

**Low-Speed External (LSE) - 32.768kHz:**
- Pins: {::nomarkdown}<pin>PC14</pin>{:/nomarkdown} (XTAL_LSE_IN), {::nomarkdown}<pin>PC15</pin>{:/nomarkdown} (XTAL_LSE_OUT)
- Component: Y3 (Crystal_GND24)
- Purpose: RTC clock source

### 2.3 Debug Interface

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>SWD/JTAG Connector</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/swd-jtag.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/swd-jtag.png" alt="SWD/JTAG Connector" style="max-width:100%;height:auto;"/>
  </a><br/>
  Standard ARM debug connector (J41)
</figure>
{:/nomarkdown}

| Signal | MCU Pin | Function |
|--------|---------|----------|
| SWDIO | {::nomarkdown}<pin>PA13</pin>{:/nomarkdown} | Debug data |
| SWCLK | {::nomarkdown}<pin>PA14</pin>{:/nomarkdown} | Debug clock |
| SWO | {::nomarkdown}<pin>PB3</pin>{:/nomarkdown} | Trace output |
| TDI | {::nomarkdown}<pin>PA15</pin>{:/nomarkdown} | JTAG data in |

### 2.4 Debug UART

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Debug UART (J30)</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/debug-uart.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/debug-uart.png" alt="Debug UART (J30)" style="max-width:100%;height:auto;"/>
  </a><br/>
  3-pin serial debug header
</figure>
{:/nomarkdown}

| Pin | Signal | MCU Pin |
|-----|--------|---------|
| 1 | GND | Ground |
| 2 | RX | {::nomarkdown}<pin>PD6</pin>{:/nomarkdown} |
| 3 | TX | {::nomarkdown}<pin>PD5</pin>{:/nomarkdown} |

Baud rate: 115200 8N1

### 2.5 QSPI Flash

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>QSPI Flash (AT25SF081)</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/qspi-flash.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/qspi-flash.png" alt="QSPI Flash (AT25SF081)" style="max-width:100%;height:auto;"/>
  </a><br/>
  8Mbit Quad-SPI flash for firmware storage
</figure>
{:/nomarkdown}

| Signal | MCU Pin | Function |
|--------|---------|----------|
| QSPI_IO0 | {::nomarkdown}<pin>PD11</pin>{:/nomarkdown} | Data 0 |
| QSPI_IO1 | {::nomarkdown}<pin>PF9</pin>{:/nomarkdown} | Data 1 |
| QSPI_IO2 | {::nomarkdown}<pin>PE2</pin>{:/nomarkdown} | Data 2 |
| QSPI_IO3 | {::nomarkdown}<pin>PD13</pin>{:/nomarkdown} | Data 3 |
| QSPI_SCK | {::nomarkdown}<pin>PB2</pin>{:/nomarkdown} | Clock |
| QSPI_CS | {::nomarkdown}<pin>PB6</pin>{:/nomarkdown} | Chip select |

### 2.6 MicroSD and Board Detection

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>MicroSD + Board Detection</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/microsd-board-detect.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/microsd-board-detect.png" alt="MicroSD + Board Detection" style="max-width:100%;height:auto;"/>
  </a><br/>
  SDIO interface and 4-bit board ID detection
</figure>
{:/nomarkdown}

**MicroSD (SDIO):** High-speed 4-bit interface (10-25 MB/s) vs V1's SPI (~0.5 MB/s).

**Board Detection:** 4-bit ID via <pin>PF3</pin>, <pin>PF5</pin>, <pin>PF7</pin>, <pin>PE10</pin> determines driver variant (TMC2590 vs TMC2660).

## 3. Power System

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>5V DC-DC Converter (TPS5430)</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/power-5v-dcdc.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/power-5v-dcdc.png" alt="5V DC-DC Converter (TPS5430)" style="max-width:100%;height:auto;"/>
  </a><br/>
  VMOT to 5V @ 3A buck converter
</figure>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="lightning-charge"></sl-icon>
  <strong>Dual Power Architecture:</strong> The V2 Prime has separate power inputs for motors (Vmot) and MOSFETs (VFET), plus three possible sources for 5V logic power with automatic source selection via ideal diode circuits.
</sl-alert>
{:/nomarkdown}

### 3.1 Power Architecture Overview

```
VMOT (12-24V) ──────┬──► TPS5430 DC-DC ──► 5V (3A) ──┬──► Ideal Diode
                    │                                 │
                    └──► Motor Drivers               └──► MT3410L DC-DC ──► 3.3V (1.2A)

USB 5V ─────────────┬──► MT9700 Current Limit ──► Ideal Diode ──┐
                    │                                            │
                    └──► USB Functions                           ├──► 5V Rail
                                                                 │
External 5V ────────────► MT9700 Current Limit ──► Ideal Diode ──┘
```

### 3.2 Main 5V DC-DC Converter (TPS5430DDA)

| Specification | Value |
|--------------|-------|
| **Reference** | U21 |
| **Input rail** | VMOT |
| **Output** | 5V @ 3A continuous |
| **Type** | Buck converter with external diode |
| **Output Inductor** | L3 (22µH) |
| **Output Capacitors** | C112, C119 (22µF each) |

The input is VMOT (12-24V, 36V maximum).

**Disable jumper:** JP16 (near the OSHW logo, top side) is cut to disable the onboard 5V regulator.

See the [TPS5430 datasheet](https://www.ti.com/product/TPS5430) for regulator specifications and [logic power](/logic-power) before changing how you power the board.

### 3.3 3.3V DC-DC Converter (MT3410L)

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>3.3V DC-DC (MT3410L)</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/power-3v3-dcdc-limiter.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/power-3v3-dcdc-limiter.png" alt="3.3V DC-DC (MT3410L)" style="max-width:100%;height:auto;"/>
  </a><br/>
  5V to 3.3V @ 1.2A buck converter
</figure>
{:/nomarkdown}

| Specification | Value |
|--------------|-------|
| **Reference** | U22 |
| **Input** | 5V |
| **Output** | 3.3V @ 1.2A |
| **Output Inductor** | L4 (2.2µH) |

### 3.4 Current-Limited Outputs

| Output | Component | Current Limit | Purpose |
|--------|-----------|--------------|---------|
| 5V_LIM | U19 (MT9700) | 0.32A | Endstops, expansion |
| 3V3_LIM | U20 (MT9700) | 0.32A | Endstops, expansion |

### 3.5 Ideal Diode Circuits

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Ideal Diode Circuit</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/ideal-diode.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/ideal-diode.png" alt="Ideal Diode Circuit" style="max-width:100%;height:auto;"/>
  </a><br/>
  MOSFET-based power source selection
</figure>
{:/nomarkdown}

Three identical ideal diode circuits (pages 7-9) enable automatic selection between power sources:
- 5V Regulator Output → 5V rail
- USB 5V → 5V rail (current limited)
- External 5V → 5V rail (current limited)

Uses SQ3493EV dual N-channel MOSFETs with MBT3906DW1 transistor control.

### 3.6 VMOT Undervoltage Lockout

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>VMOT Undervoltage Detect</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/power-vmot-uvlo.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/power-vmot-uvlo.png" alt="VMOT Undervoltage Detect" style="max-width:100%;height:auto;"/>
  </a><br/>
  BD4722G voltage detector for motor power monitoring
</figure>
{:/nomarkdown}

The VMOT detection circuit uses U25 (BD4722G) to report a drop in motor supply voltage to the MCU. It signals the MCU when VMOT falls below the safe operating threshold, which protects the motor drivers during brownout conditions.

### 3.7 External 5V and USB Power

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>External 5V + USB Current Limiting</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/power-ext-5v-usb.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/power-ext-5v-usb.png" alt="External 5V + USB Current Limiting" style="max-width:100%;height:auto;"/>
  </a><br/>
  MT9700 current limiters protect external inputs
</figure>
{:/nomarkdown}

Both USB 5V and external 5V inputs are protected by MT9700 current limiting switches:
- USB 5V (U18): Limited to 1.44A (R63=4.7k)
- External 5V (J10): Limited to 0.32A (R65=21.5k)

### 3.8 RTC Backup Battery

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>RTC Backup Battery</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/power-rtc-backup.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/power-rtc-backup.png" alt="RTC Backup Battery" style="max-width:100%;height:auto;"/>
  </a><br/>
  CR2032 battery holder for RTC timekeeping
</figure>
{:/nomarkdown}

The coin cell supplies the real-time clock when main power is off. The battery itself (BT1) is marked DNP (not populated) in this schematic, and D22 (B5817WS) is the diode in its supply path.

### 3.9 Power Connectors

| Connector | Type | Pins | Function |
|-----------|------|------|----------|
| J5 | Screw Terminal | 4 | VMOT input |
| J6 | Screw Terminal | 4 | VFET input 1 |
| J7 | Screw Terminal | 4 | VFET input 2 |
| J8 | Screw Terminal | 4 | VMOT input (alternate) |
| J10 | Conn_01x02 | 2 | External 5V input |

### 3.10 Complete Power System

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Full Power System Schematic</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/power-full.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/power-full.png" alt="Full Power System Schematic" style="max-width:100%;height:auto;"/>
  </a><br/>
  Complete power supply schematic showing all regulators, current limiters, and power distribution
</figure>
{:/nomarkdown}

## 4. Motor Drivers (TMC2660)

Use the [stepper motor wiring guide](/stepper-motors) to identify coil pairs and connect a motor. The drawings below show the driver circuitry.

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Motor Driver Blocks (Main Sheet)</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/motor-drivers-sheet.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/motor-drivers-sheet.png" alt="Motor Driver Blocks (Main Sheet)" style="max-width:100%;height:auto;"/>
  </a><br/>
  Hierarchical block showing drivers A/B with shared SPI bus
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Motor Driver Blocks C/D</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/motor-drivers-sheet-2.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/motor-drivers-sheet-2.png" alt="Motor Driver Blocks C/D" style="max-width:100%;height:auto;"/>
  </a><br/>
  Hierarchical block showing drivers C/D (Gamma/Delta)
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>TMC2660 Driver Circuit</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/motor-driver-tmc2660.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/motor-driver-tmc2660.png" alt="TMC2660 Driver Circuit" style="max-width:100%;height:auto;"/>
  </a><br/>
  Each of the 4 motor drivers uses this circuit
</figure>
{:/nomarkdown}

### 4.1 Driver Overview

| Driver | Reference | Sheet | Axis |
|--------|-----------|-------|------|
| A | U3 | 10/13 | Alpha (X) |
| B | U5 | 11/13 | Beta (Y) |
| C | U6 | 12/13 | Gamma (Z) |
| D | U7 | 13/13 | Delta (E) |

### 4.2 TMC2660 Specifications

| Specification | Value |
|--------------|-------|
| **Package** | 44-pin QFP |
| **Microstepping** | Up to 1/256 |
| **Motor current** | Up to 2.8A peak (1.2-2.2A ideal) |
| **Motor voltage** | Up to 30V |
| **Interface** | SPI for configuration |

The [TMC2660 datasheet](https://www.analog.com/en/products/tmc2660.html) covers SpreadCycle current control, StallGuard2 load detection, and CoolStep. For the motor current range used on the board, see the [Prime driver variants](/smoothieboard-v2-prime#stepper-drivers).

### 4.3 Current Sense Resistors

| Driver | Resistors | Notes |
|--------|-----------|-------|
| A | R17, R18 | Set at assembly |
| B | R21, R22 | Set at assembly |
| C | R25, R26 | Set at assembly |
| D | R29, R30 | Set at assembly |

The populated sense resistors and the driver settings together determine the coil current. For the TMC2660 the peak current is the full-scale sense voltage divided by R_sense, where the full-scale voltage is 0.165V with the low sense range selected (see the datasheet for the other range and the current scaling). For example, 0.165V / 0.1Ω = 1.65A, and 0.165V / 0.05Ω = 3.3A. Use the range for your board variant when setting motor current.

### 4.4 StallGuard Outputs

| Driver | MCU Pin | Signal |
|--------|---------|--------|
| A | {::nomarkdown}<pin>PK0</pin>{:/nomarkdown} | SG_TST_A |
| B | {::nomarkdown}<pin>PK1</pin>{:/nomarkdown} | SG_TST_B |
| C | {::nomarkdown}<pin>PK2</pin>{:/nomarkdown} | SG_TST_C |
| D | {::nomarkdown}<pin>PK3</pin>{:/nomarkdown} | SG_TST_D |

## 5. MOSFET Outputs

For the supply and connector for each load, see the [MOSFET output table](/mosfets-table).

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>MOSFETs Block (Main Sheet)</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/mosfets-sheet.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/mosfets-sheet.png" alt="MOSFETs Block (Main Sheet)" style="max-width:100%;height:auto;"/>
  </a><br/>
  Hierarchical block showing all MOSFET output signals
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>MOSFET Gate Driver (74HCT541)</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/mosfet-buffer-ssr.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/mosfet-buffer-ssr.png" alt="MOSFET Gate Driver (74HCT541)" style="max-width:100%;height:auto;"/>
  </a><br/>
  Buffer IC with master output enable control
</figure>
{:/nomarkdown}

### 5.1 Output Summary

| Output | MOSFET | Current | LED | MCU Signal |
|--------|--------|---------|-----|------------|
| Bed | 2x WSD30L40DN (parallel) | ~10-12A | D25 | BED_FET ({::nomarkdown}<pin>PE3</pin>{:/nomarkdown}) |
| Hotend A | WSD3066DN | ~5A | D26 | HOTEND_A_FET ({::nomarkdown}<pin>PE0</pin>{:/nomarkdown}) |
| Hotend B | WSD3066DN | ~5A | D27 | HOTEND_B_FET ({::nomarkdown}<pin>PB8</pin>{:/nomarkdown}) |
| Fan 1 | WSD3066DN | ~5A | D28 | FANA_FET ({::nomarkdown}<pin>PE1</pin>{:/nomarkdown}) |
| Fan 2 | WSD3066DN | ~5A | D29, D30 | FANB_FET ({::nomarkdown}<pin>PI11</pin>{:/nomarkdown}) |
| SSR1 | CJ2301 S1 | Signal | D24 | SSR1 ({::nomarkdown}<pin>PI4</pin>{:/nomarkdown}) |
| SSR2 | CJ2301 S1 | Signal | - | SSR2 ({::nomarkdown}<pin>PB7</pin>{:/nomarkdown}) |
| ExtraFET | Via buffer | - | - | EXTRAFET ({::nomarkdown}<pin>PD7</pin>{:/nomarkdown}) |

### 5.2 Safety System

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Safety Cutoff Circuit</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/mosfet-outputs.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/mosfet-outputs.png" alt="Safety Cutoff Circuit" style="max-width:100%;height:auto;"/>
  </a><br/>
  High-side PFET cutoff for hotends and fans
</figure>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="success" open>
  <sl-icon slot="icon" name="shield-check"></sl-icon>
  <strong>High-Side PFET Cutoff:</strong> Q26 switches the common supply to the four hotend and fan outputs. The bed has a separate circuit and is outside this cutoff. This is intentional: a thermal runaway on a hotend should not also kill the bed.
</sl-alert>
{:/nomarkdown}

**74HCT541 Buffer (U9):**
- Buffers MCU signals to MOSFET gates
- OUTPUTENABLE signal provides master control ({::nomarkdown}<pin>PF14</pin>{:/nomarkdown})

### 5.3 VFET Voltage Monitoring

| Signal | Components | Divider Ratio |
|--------|------------|---------------|
| FETSENSE | R69 (100k), R70 (1k), R71 (10k) | 11:1 |

### 5.4 Complete MOSFET Schematic

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Full MOSFET Output Schematic</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/mosfets-full.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/mosfets-full.png" alt="Full MOSFET Output Schematic" style="max-width:100%;height:auto;"/>
  </a><br/>
  Complete MOSFET output schematic showing bed, hotends, fans, SSR outputs, and safety cutoff
</figure>
{:/nomarkdown}

## 6. Inputs

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Inputs Block (Main Sheet)</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/inputs-sheet.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/inputs-sheet.png" alt="Inputs Block (Main Sheet)" style="max-width:100%;height:auto;"/>
  </a><br/>
  Hierarchical block showing all input signals
</figure>
{:/nomarkdown}

### 6.1 Thermistor Inputs

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Thermistor Buffer Circuit</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/inputs-full.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/inputs-full.png" alt="Thermistor Buffer Circuit" style="max-width:100%;height:auto;"/>
  </a><br/>
  Thermistor input circuit, 4 buffered thermistor inputs via an LMV324 op-amp
</figure>
{:/nomarkdown}

The board has inputs for external thermistors and a thermistor on the PCB. The inputs are buffered through U12, an LMV324 quad op-amp used as voltage followers, which gives better noise immunity and ESD protection than V1. The external thermistor connectors are J24, J25 and J26. The MCU pin names on the drawing are hardware names. For the names to put in the configuration, check the [firmware pin map](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/pins.md) for your build and see [temperature control](/temperaturecontrol).

### 6.2 Endstop Inputs

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Endstop Input Circuit</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/inputs-full.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/inputs-full.png" alt="Endstop Input Circuit" style="max-width:100%;height:auto;"/>
  </a><br/>
  6 endstops with ESD protection and pull configuration
</figure>
{:/nomarkdown}

The schematic shows six endstop inputs. Use the [firmware pin map](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/pins.md) to match the schematic nets to the pin names for your board, then follow the [endstop guide](/endstops) to check the switch state before homing.

### 6.3 Probe Input

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Probe Input Circuit</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/inputs-full.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/inputs-full.png" alt="Probe Input Circuit" style="max-width:100%;height:auto;"/>
  </a><br/>
  Probe comparator and JP7 on this schematic
</figure>
{:/nomarkdown}

The drawing shows the comparator input and JP7 on this schematic. Check the probe wiring, the probe's output voltage, and the schematic that matches your board before connecting it or modifying a jumper. See [Z probe wiring](/zprobe) for the different sensor types.

If you're wiring a positive-output sensor to a Prime expansion header, the [Advanced Endstop and Probe Inputs board](/extensions/endstop-and-probe-inputs-advanced#sensors) has one input rated up to 45 V. That rating is for the extension board's probe input.

| Signal | Value |
|--------|-------|
| Input circuit | Comparator |

## 7. Expansion Headers (Gadgeteer)

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Expansion Headers Schematic</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/expansion-headers.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/expansion-headers.png" alt="Expansion Headers Schematic" style="max-width:100%;height:auto;"/>
  </a><br/>
  9 Gadgeteer-style 10-pin expansion headers
</figure>
{:/nomarkdown}

### 7.1 Header Overview

| Header | Pins 3-9 Functions | Special Features |
|--------|-------------------|------------------|
| GA | GPIO | Motor SPI, encoder |
| GB | GPIO | General GPIO |
| GC | GPIO | General GPIO |
| GD | UART4 (PD0 RX, PD1 TX), GPIO | Serial communication |
| GE | TIM15 PWM (PE5 CH1, PE6 CH2), GPIO | PWM outputs |
| GF | GPIO | General GPIO |
| GG | I2C4 (PF14 SCL, PF15 SDA), GPIO | I2C bus |
| GH | ADC capable, GPIO | Analog inputs |
| GI | GPIO | General GPIO |

### 7.2 Standard Pinout (All Headers)

| Pin | Function |
|-----|----------|
| 1-7 | GPIO (varies by header) |
| 8 | 5V |
| 9 | 3.3V |
| 10 | GND |

### 7.3 MCU-Side Connections

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Expansion Headers MCU Side</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/expansion-headers-mcu.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/expansion-headers-mcu.png" alt="Expansion Headers MCU Side" style="max-width:100%;height:auto;"/>
  </a><br/>
  MCU pin assignments for all expansion headers
</figure>
{:/nomarkdown}

The expansion headers connect to dedicated GPIO banks on the MCU, with some headers providing special peripheral functions:
- GD: UART4 for serial communication
- GE: TIM15 for PWM output
- GG: I2C4 for sensor/display buses
- GH: ADC channels for analog input

## 8. USB

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>USB Host + Device Circuit</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/usb-host-device.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/usb-host-device.png" alt="USB Host + Device Circuit" style="max-width:100%;height:auto;"/>
  </a><br/>
  USB-B device and SD card interface
</figure>
{:/nomarkdown}

### 8.1 USB Device

| Signal | MCU Pin |
|--------|---------|
| USB_DEV_D- | {::nomarkdown}<pin>PA11</pin>{:/nomarkdown} |
| USB_DEV_D+ | {::nomarkdown}<pin>PA12</pin>{:/nomarkdown} |

### 8.2 USB Host (Hardware Present)

| Signal | MCU Pin |
|--------|---------|
| USB_HOST_D- | {::nomarkdown}<pin>PB14</pin>{:/nomarkdown} |
| USB_HOST_D+ | {::nomarkdown}<pin>PB15</pin>{:/nomarkdown} |
| USB_PWR_ON | {::nomarkdown}<pin>PB13</pin>{:/nomarkdown} |

## 9. Ethernet

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Ethernet Block (Main Sheet)</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/ethernet-sheet.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/ethernet-sheet.png" alt="Ethernet Block (Main Sheet)" style="max-width:100%;height:auto;"/>
  </a><br/>
  Hierarchical block showing Ethernet signals
</figure>
{:/nomarkdown}

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Ethernet PHY (LAN8720A)</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/ethernet-phy.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/ethernet-phy.png" alt="Ethernet PHY (LAN8720A)" style="max-width:100%;height:auto;"/>
  </a><br/>
  Complete Ethernet interface with integrated magnetics RJ45
</figure>
{:/nomarkdown}

### 9.1 LAN8720A PHY

| Specification | Value |
|--------------|-------|
| **Part** | LAN8720A |
| **Interface** | RMII (Reduced MII) |
| **Speed** | 10/100 Mbps |
| **Features** | Auto-MDIX, Auto-negotiation |

### 9.2 RMII Signals

| Signal | MCU Pin | Function |
|--------|---------|----------|
| ETH_TXD0 | {::nomarkdown}<pin>PG13</pin>{:/nomarkdown} | Transmit data 0 |
| ETH_TXD1 | {::nomarkdown}<pin>PG12</pin>{:/nomarkdown} | Transmit data 1 |
| ETH_TXEN | {::nomarkdown}<pin>PG11</pin>{:/nomarkdown} | Transmit enable |
| ETH_RXD0 | {::nomarkdown}<pin>PC4</pin>{:/nomarkdown} | Receive data 0 |
| ETH_RXD1 | {::nomarkdown}<pin>PC5</pin>{:/nomarkdown} | Receive data 1 |
| ETH_CRSDV | {::nomarkdown}<pin>PA7</pin>{:/nomarkdown} | Carrier sense/data valid |
| ETH_MDIO | {::nomarkdown}<pin>PA2</pin>{:/nomarkdown} | Management data I/O |
| ETH_MDC | {::nomarkdown}<pin>PC1</pin>{:/nomarkdown} | Management data clock |
| ETH_REFCLK | {::nomarkdown}<pin>PA1</pin>{:/nomarkdown} | 50MHz reference clock |

### 9.3 RJ45 Connector

The board uses an RJ45 connector with integrated magnetics (HR911105A), including link and activity LEDs.

## 10. Board Detection

See the [Prime pin reference](/stm32h7-pin-usage#board-detection) for the firmware board ID pins. For the detection circuit, follow the board ID nets on the main schematic sheet. The board ID selects the driver variant: ID 0 is the TMC2590 board and ID 1 is the TMC2660 board.

{::nomarkdown}
<span id="10-led-indicators"></span>
{:/nomarkdown}

## 11. LED Indicators

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>Debug LED Circuit</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/leds.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/leds.png" alt="Debug LED Circuit" style="max-width:100%;height:auto;"/>
  </a><br/>
  4 debug LEDs showing boot progress
</figure>
{:/nomarkdown}

### 10.1 Debug LEDs

| LED | MCU Pin | Phase |
|-----|---------|-------|
| ILED1 | {::nomarkdown}<pin>PH9</pin>{:/nomarkdown} | Phase 4 |
| ILED2 | {::nomarkdown}<pin>PH10</pin>{:/nomarkdown} | Phase 3 |
| ILED3 | {::nomarkdown}<pin>PH11</pin>{:/nomarkdown} | Phase 2 |
| ILED4 | {::nomarkdown}<pin>PH12</pin>{:/nomarkdown} | Phase 1 |

**Boot Sequence:**
1. LED 4: HAL, UART, RTC, board ID
2. LED 3: Tickers creation
3. LED 2: Module configuration
4. LED 1: Ticker startup, ADC
5. All on: Boot complete

### 10.2 Other LEDs

| LED | Function |
|-----|----------|
| MSD LED | Mass storage mode |
| Vmot LED | Motor power present |
| Vfet LED | MOSFET power present |
| 3.3V LED | Logic power present |
| Per-MOSFET LEDs | Output state |

## 12. Mounting Holes

{::nomarkdown}
<figure style='width:420px;max-width:100%;margin:1rem 0'>
  <figcaption><strong>PCB Mounting Holes</strong></figcaption>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/mounting-holes.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/mounting-holes.png" alt="PCB Mounting Holes" style="max-width:100%;height:auto;"/>
  </a><br/>
  4 mounting holes (H1-H4) with grounding pads
</figure>
{:/nomarkdown}

The board includes four M3 mounting holes at standard locations. Holes H3 and H4 include grounding pads for chassis connection.

## Appendix: Earlier version of this page

This chapter keeps text and tables from the previous version of this page that the chapters above replaced or reworded. It has not been checked against the current firmware or schematic. Where it disagrees with the chapters above (pin names, package, driver features), trust the chapters above and the [Prime pin reference](/stm32h7-pin-usage), and treat this chapter as an unverified older record.

**Source and related pages (older header):** the page was extracted from `smoothiev2-prime-2660.pdf` (KiCad 5.1.9), TMC2660 variant (board ID 1), 13 sheets. Related: [V2 Prime Specifications](/smoothieboard-v2-prime), [STM32H7 Pin Usage](/stm32h7-pin-usage), [V1 vs V2 Differences](/smoothieboard-v2-differences).

### 5V regulator (U21), older description

| Specification | Older value |
|--------------|-------|
| **Input** | VMOT (12-24V, max 36V) |
| **Type** | Synchronous buck converter |
| **Efficiency** | ~90% |

The TPS5430 uses an external catch diode, so "synchronous" is probably wrong. The efficiency figure is not from the datasheet or from a measurement.

### Undervoltage lockout (U25)

The UVLO circuit (U25 BD4722G) monitors VMOT and signals the MCU when voltage drops below safe operating threshold. This prevents motor driver damage during brownout conditions.

### Coin cell (RTC)

A CR2032 coin cell (B5817WS holder) maintains RTC time when main power is off. The schematic marks the battery BT1 as not populated.

### Older TMC2660 driver description

| Specification | Older value |
|--------------|-------|
| **Package** | 44-pin QFN |

The schematic and datasheet call this package QFP. The older page also listed these features:

- StealthChop2 (silent operation)
- SpreadCycle (high performance)
- StallGuard4 (sensorless homing)
- CoolStep (dynamic current)

The TMC2660 has SpreadCycle, StallGuard2 and CoolStep. StealthChop2 and StallGuard4 belong to newer Trinamic drivers (for example the TMC2209 and TMC2240) and are not features of the TMC2660.

**Current calculation:**
- Peak current = 0.165V / R_sense
- For 0.1Ω: I_peak = 1.65A
- For 0.05Ω: I_peak = 3.3A

### Older pin tables

These pin names were in the previous version of the page. They do not match the pin names used in the chapters above. One of the two sets was copied wrongly; the older set is kept here until someone checks it against the schematic sheet.

| Signal | Older MCU pin |
|--------|---------|
| MOTSPI_COPI | PD14 |
| MOTSPI_CIPO | PE4 |
| MOTSPI_SCK | PI10 |
| CS_A / CS_B / CS_C / CS_D | PJ2 / PB12 / PJ3 / PJ4 |
| Step / Dir, Alpha | PG0 / PG1 |
| Step / Dir, Beta | PF12 / PF11 |
| Step / Dir, Gamma | PE14 / PE15 |
| Step / Dir, Delta | PE10 / PE12 |
| QSPI_IO1 | PD12 |
| USB_HOST_D- / USB_HOST_D+ | PB15 / PB14 |
| BDET_PF3, BDET_PF5, BDET_PF7, BDET_PE10 | PF3, PF5, PF7, PE10 (board detect bits 0 to 3) |
| ILED1 / ILED2 / ILED3 / ILED4 | PJ14 / PJ13 / PJ12 / PJ15 |
| MSD LED | PI0 |
| OUTPUTENABLE | PJ5 |

| Output | Older MCU signal |
|--------|------------|
| Bed | BED_G |
| Hotend A | HEA_G (PJ6) |
| Hotend B | HEB_G (PJ7) |
| Fan 1 | FAN1_G (PJ8) |
| Fan 2 | FAN2_G (PJ9) |
| SSR1 | PC0 |
| SSR2 | PJ11 |
| ExtraFET | PH2 |

### Older thermistor table

The thermistor inputs are buffered through an LMV324 quad op-amp configured as voltage followers, providing better noise immunity and ESD protection than V1.

| Channel | Op-Amp | Connector | MCU Pin | ADC |
|---------|--------|-----------|---------|-----|
| T1 | U12A | J25 | PA0_C | ADC1_INP16 |
| T2 | U12B | J24 | PA1_C | ADC1_INP17 |
| T3 | U12C | J26 | PC2_C | ADC3_INP0 |
| T4 | U12D | J27-J29 | PC3_C | ADC3_INP1 |

The `_C` suffix pins are STM32 hardware names for dedicated analog inputs. In config files, use ADC format: `ADC1_0`, `ADC1_1`, `ADC1_2`, `ADC1_3`.

### Older endstop table

All endstops are buffered and ESD protected.

| Endstop | Older MCU pin |
|---------|---------|
| X Min | PG10 |
| X Max | PG9 |
| Y Min | PG11 |
| Y Max | PG12 |
| Z Min | PG13 |
| Z Max | PG14 |

### Probe input and JP7 (older text)

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>JP7 voltage range (older text, unverified):</strong> The older page said the probe input voltage range is controlled by jumper JP7 on the bottom side near the probe input.
  <ul>
    <li><strong>JP7 intact (default):</strong> for probes under 5V (BLTouch, mechanical switches)</li>
    <li><strong>JP7 cut:</strong> required for probes over 5V (inductive, capacitive, up to 45V)</li>
  </ul>
  <strong>The older page warned that using a probe over 5V without cutting JP7 damages the board.</strong>
</sl-alert>
{:/nomarkdown}

The schematic shows JP7 linking E5V through a diode, so the claim above that JP7 selects a 3-45V probe range is not confirmed by the schematic. Do not cut JP7 on the strength of this text. Check your probe's output voltage and the schematic for your board revision first.

| Specification | Older value |
|--------------|-------|
| **MCU Pin** | PB0 |
| **Input Type** | Comparator-based |
| **Voltage Range** | 3-45V (configurable via JP7) |
| **Protection** | ESD + buffering + comparator |

### Board detection (older table)

The board detects its type via 4 board ID pins (pin names in the older pin table above). Board ID 0 is the TMC2590 drivers, board ID 1 the TMC2660 drivers.

### Safety cutoff (older wording)

A P-channel MOSFET (Q26) can instantly cut power to all 4 low-current FETs (hotends and fans). The bed output is intentionally independent: a thermal runaway on the hotend shouldn't kill the bed.

## Related Pages

- [Smoothieboard V2 Prime](/smoothieboard-v2-prime) - Technical specifications
- [STM32H7 Pin Usage](/stm32h7-pin-usage) - Complete pin assignments
- [Smoothieboard V2 Differences](/smoothieboard-v2-differences) - V1 vs V2 comparison
- [Pin Configuration](/pin-configuration) - How to configure pins

*Last updated: November 2025*
