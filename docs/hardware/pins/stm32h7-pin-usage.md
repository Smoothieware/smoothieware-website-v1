---
title: "STM32H7 pin usage"
permalink: /stm32h7-pin-usage
---

{::nomarkdown}
<span id="stm32h745-pin-usage-v2-prime"></span>
{:/nomarkdown}
{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

See [LPC1769 pin usage](/lpc1769-pin-usage) for Smoothieboard V1 pin assignments.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Use this reference with the [schematic for your Smoothieboard V2 Prime revision](/smoothieboard-v2-schematic) and the [firmware pin map](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/pins.md). Check both before assigning a pin from a Gadgeteer header. Some signals are shared with functions on the board.

## Pin List

Use the [firmware pin list](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/pins.md) for Prime built-in functions and Gadgeteer aliases. For the package balls and the routed connections, follow the [schematic](/smoothieboard-v2-schematic) for your revision. A processor pin can have several functions, but the board only routes it where the PCB connects it.

## MCU Overview

| Property | Value |
| -------- | ----- |
| <raw>Part Number</raw> | <raw>STM32H745XIHx</raw> |
| <raw>Package</raw> | <raw>265-pin BGA</raw> |
| <raw>Core</raw> | <raw>Dual-core: Cortex-M7 @ 480MHz + Cortex-M4 @ 240MHz</raw> |
| <raw>Flash</raw> | <raw>2 MB</raw> |
| <raw>RAM</raw> | <raw>1 MB total</raw> |
| <raw>FPU</raw> | <raw>Double-precision (M7), Single-precision (M4)</raw> |

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Note:</strong> The M4 core is currently unused/disabled in the V2 firmware. Only the M7 core runs Smoothieware.
</sl-alert>
{:/nomarkdown}

## Pin Naming Convention

V2 uses several pin naming formats depending on the function:

### GPIO Pins
- Format: <raw>P</raw> + <raw>Port Letter (A-K)</raw> + <raw>Pin Number (0-15)</raw>
- Example: {::nomarkdown}<pin>PG0</pin>{:/nomarkdown} = Port G, Pin 0

### ADC/Thermistor Pins
- Format: <raw>ADC</raw> + <raw>Peripheral (1 or 3)</raw> + <raw>_</raw> + <raw>Channel (0-6)</raw>
- Example: {::nomarkdown}<pin>ADC1_0</pin>{:/nomarkdown} = ADC1 channel 0 (board temp)
- Example: {::nomarkdown}<pin>ADC1_1</pin>{:/nomarkdown} = ADC1 channel 1 (thermistor 1)
- Use this format for thermistor_pin configuration

### PWM Pins
- Format: <raw>PWM</raw> + <raw>Timer (1 or 2)</raw> + <raw>_</raw> + <raw>Channel (1-4)</raw>
- Example: {::nomarkdown}<pin>PWM1_1</pin>{:/nomarkdown} = Timer 1, Channel 1

### Pin Modifiers

| Modifier | Function | Example |
| -------- | -------- | ------- |
| <raw>!</raw> | Invert signal | {::nomarkdown}<pin>PG0!</pin>{:/nomarkdown} |
| <raw>^</raw> | Enable pull-up | {::nomarkdown}<pin>PG10^</pin>{:/nomarkdown} |
| <raw>v</raw> | Enable pull-down | {::nomarkdown}<pin>PG10v</pin>{:/nomarkdown} |
| <raw>o</raw> | Open-drain mode | {::nomarkdown}<pin>PH13o</pin>{:/nomarkdown} |
| <raw>-</raw> | No pull (floating) | {::nomarkdown}<pin>PG10-</pin>{:/nomarkdown} |

## Motor Driver Pins

{::nomarkdown}
<div class='panel panel-default' style='width:420px;max-width:100%;margin:1rem 0'>
  <div class='panel-heading'><strong>TMC2660 Motor Driver Circuit</strong></div>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/motor-driver-tmc2660.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/motor-driver-tmc2660.png" style="max-width: 100%; height: auto;"/>
  </a><br/>
  Each of the 4 drivers uses this identical circuit
</div>
{:/nomarkdown}

The V2 Prime has 4 onboard TMC2660 stepper drivers. All drivers share an SPI bus and enable signal.

### Step and Direction Pins

| Axis | Step | Direction |
| ---- | ---- | --------- |
| X | {::nomarkdown}<pin>PD3</pin>{:/nomarkdown} | {::nomarkdown}<pin>PD4</pin>{:/nomarkdown} |
| Y | {::nomarkdown}<pin>PK2</pin>{:/nomarkdown} | {::nomarkdown}<pin>PG2</pin>{:/nomarkdown} |
| Z | {::nomarkdown}<pin>PG3</pin>{:/nomarkdown} | {::nomarkdown}<pin>PG4</pin>{:/nomarkdown} |
| Extruder | {::nomarkdown}<pin>PC6</pin>{:/nomarkdown} | {::nomarkdown}<pin>PG5</pin>{:/nomarkdown} |

These are the assignments in the linked Prime firmware pin map. See [stepper motor wiring](/stepper-motors) for connecting motors and [extruder setup](/extruder-guide) for the extruder.

### Shared Motor SPI Bus

The built-in drivers share an active-low enable on {::nomarkdown}<pin>PH13</pin>{:/nomarkdown}. See the [firmware pin map](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/pins.md) for the shared SPI signals and the board schematic for the driver connections.

| Function | Smoothie Pin | Description |
| -------- | ------------ | ----------- |
| <raw>MOSI</raw> | {::nomarkdown}<pin>PE6</pin>{:/nomarkdown} | SPI data to the drivers |
| <raw>MISO</raw> | {::nomarkdown}<pin>PE5</pin>{:/nomarkdown} | SPI data from the drivers |
| <raw>SCK</raw> | {::nomarkdown}<pin>PE12</pin>{:/nomarkdown} | SPI clock |
| <raw>Enable</raw> | {::nomarkdown}<pin>PH13</pin>{:/nomarkdown} | Shared enable for all drivers (active low) |

The same three SPI pins are also on [header GA](#header-ga-j32---motor-spi--encoder).

## Thermistor/ADC Pins

{::nomarkdown}
<div class='panel panel-default' style='width:420px;max-width:100%;margin:1rem 0'>
  <div class='panel-heading'><strong>Thermistor Input Circuit</strong></div>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/inputs-full.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/inputs-full.png" style="max-width: 100%; height: auto;"/>
  </a><br/>
  4 buffered thermistor inputs via LMV324 op-amp
</div>
{:/nomarkdown}

Prime has three external thermistor inputs and a sensor on the board. See [temperature control](/temperaturecontrol) for configuring the sensor and heater.

### Buffered Thermistor Inputs

| Input | Config Pin | STM32 Pin | Connector | Description |
| ----- | ---------- | --------- | --------- | ----------- |
| <raw>T1</raw> | {::nomarkdown}<pin>ADC1_1</pin>{:/nomarkdown} | <raw>PF11</raw> | <raw>J25</raw> | Thermistor 1 (Hotend) |
| <raw>T2</raw> | {::nomarkdown}<pin>ADC1_2</pin>{:/nomarkdown} | <raw>PF12</raw> | <raw>J24</raw> | Thermistor 2 (Bed) |
| <raw>T3</raw> | {::nomarkdown}<pin>ADC1_3</pin>{:/nomarkdown} | <raw>PB0</raw> | <raw>J26</raw> | Thermistor 3 |
| <raw>T4</raw> | {::nomarkdown}<pin>ADC1_0</pin>{:/nomarkdown} | <raw>PA0_C</raw> | On-board | Board temperature |

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Config Format:</strong> Use the ADC channel name (e.g., <code>ADC1_1</code>) in your config file, NOT the STM32 pin name. For example: <code>hotend.thermistor_pin = ADC1_1</code> under <code>[temperature control]</code>
</sl-alert>
{:/nomarkdown}

### Voltage Monitoring ADC Channels

| Supply | Firmware name | MCU pin |
| --- | --- | --- |
| Motor (VMOT) | {::nomarkdown}<pin>ADC3_5</pin>{:/nomarkdown} | {::nomarkdown}<pin>PH5</pin>{:/nomarkdown} |
| MOSFET (VFET) | {::nomarkdown}<pin>ADC3_2</pin>{:/nomarkdown} | {::nomarkdown}<pin>PF8</pin>{:/nomarkdown} |

Both supplies are read through an 11:1 voltage divider.

## Endstop Pins

{::nomarkdown}
<div class='panel panel-default' style='width:420px;max-width:100%;margin:1rem 0'>
  <div class='panel-heading'><strong>Endstop Input Circuit</strong></div>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/inputs-full.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/inputs-full.png" style="max-width: 100%; height: auto;"/>
  </a><br/>
  6 endstops with ESD protection and configurable pull resistors
</div>
{:/nomarkdown}

6 endstop inputs with ESD protection and configurable pull-up/pull-down via solder jumpers.

| Endstop | Firmware pin |
| ------- | ------------ |
| X Min | {::nomarkdown}<pin>PD0</pin>{:/nomarkdown} |
| X Max | {::nomarkdown}<pin>PI3</pin>{:/nomarkdown} |
| Y Min | {::nomarkdown}<pin>PI1</pin>{:/nomarkdown} |
| Y Max | {::nomarkdown}<pin>PA9</pin>{:/nomarkdown} |
| Z Min | {::nomarkdown}<pin>PI0</pin>{:/nomarkdown} |
| Z Max | {::nomarkdown}<pin>PH15</pin>{:/nomarkdown} |

### Endstop Pull Configuration Jumpers

Each endstop input has a 3-way solder jumper (JP1 to JP6) that selects the pull resistor:

- Position 1-2 (default): pull to 3.3V
- Position 2-3: pull to GND
- Center pad only: pull to 5V

Check the schematic for your board before changing solder links. See [endstop setup](/endstops) for testing switch polarity before homing.

## Probe Input

The probe input goes through a comparator, and the jumper JP7 (on the bottom side, near the probe input) sets the voltage range it accepts:

- JP7 intact (default): 0 to 5V only.
- JP7 cut: 2.9V to 26V, for 24V inductive probes.

Connecting a probe with an output above 5V while JP7 is intact will damage the board.

The firmware pin map lists {::nomarkdown}<pin>PB10</pin>{:/nomarkdown} for the probe. Check the probe connector and voltage limits against the schematic for your revision and [Z probe wiring](/zprobe) before connecting the sensor.

If you need to connect a higher-voltage positive-output probe to an expansion header, the [Advanced Endstop and Probe Inputs board](/extensions/endstop-and-probe-inputs-advanced#sensors) has one input rated up to 45 V on the breakout.

## MOSFET Output Pins

{::nomarkdown}
<div class='panel panel-default' style='width:420px;max-width:100%;margin:1rem 0'>
  <div class='panel-heading'><strong>MOSFET Output Circuit</strong></div>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/mosfet-outputs.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/mosfet-outputs.png" style="max-width: 100%; height: auto;"/>
  </a><br/>
  Hotend and fan MOSFET outputs with gate driver
</div>
{:/nomarkdown}

### Heater and Fan Outputs

| Output | Firmware pin |
| ------ | ------------ |
| Hotend 1 | {::nomarkdown}<pin>PE0</pin>{:/nomarkdown} |
| Hotend 2 | {::nomarkdown}<pin>PB8</pin>{:/nomarkdown} |
| Fan 1 | {::nomarkdown}<pin>PE1</pin>{:/nomarkdown} |
| Fan 2 | {::nomarkdown}<pin>PI11</pin>{:/nomarkdown} |
| Bed | {::nomarkdown}<pin>PE3</pin>{:/nomarkdown} |

See the [MOSFET output table](/mosfets-table) for the connector and its usable load. The bed has a separate circuit from the high-side cutoff for hotends and fans.

### SSR and Extra Outputs

The Prime firmware pin map lists {::nomarkdown}<pin>PI4</pin>{:/nomarkdown} for SSR1 and {::nomarkdown}<pin>PB7</pin>{:/nomarkdown} for SSR2. Check the drive input against the output circuit before wiring it.

### Output Enable

The Prime firmware pin map lists {::nomarkdown}<pin>PF14</pin>{:/nomarkdown} for FET enable (active low) and {::nomarkdown}<pin>PD7</pin>{:/nomarkdown} for FET power shutoff.

## PWM/Timer Pins

If you need hardware PWM on an expansion header, check these two groups of pins.

### Timer 1 Channels

See [header GD](#header-gd-j35---uart--pwm) for `PWM1_1` through `PWM1_4`.

### Timer 8 Channels

See [header GC](#header-gc-j34) for `PWM2_1` through `PWM2_4`.

## Communication Interfaces

{::nomarkdown}
<div class='panel panel-default' style='width:420px;max-width:100%;margin:1rem 0'>
  <div class='panel-heading'><strong>USB Host + Device Circuit</strong></div>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/usb-host-device.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/usb-host-device.png" style="max-width: 100%; height: auto;"/>
  </a><br/>
  USB-B device connector with SD card interface
</div>
{:/nomarkdown}

### USB Device

| Signal | MCU pin |
| --- | --- |
| D+ | {::nomarkdown}<pin>PA12</pin>{:/nomarkdown} |
| D− | {::nomarkdown}<pin>PA11</pin>{:/nomarkdown} |

### USB Host

| Signal | MCU pin |
| --- | --- |
| D+ | {::nomarkdown}<pin>PB15</pin>{:/nomarkdown} |
| D− | {::nomarkdown}<pin>PB14</pin>{:/nomarkdown} |
| VBUS | {::nomarkdown}<pin>PB13</pin>{:/nomarkdown} |

### Ethernet (RMII)

{::nomarkdown}
<div class='panel panel-default' style='width:420px;max-width:100%;margin:1rem 0'>
  <div class='panel-heading'><strong>Ethernet PHY Circuit</strong></div>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/ethernet-phy.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/ethernet-phy.png" style="max-width: 100%; height: auto;"/>
  </a><br/>
  LAN8720A PHY with RJ45 connector and magnetics
</div>
{:/nomarkdown}

| Signal | Smoothie Pin | Description |
| ------ | ------------ | ----------- |
| <raw>ETH_TXD0</raw> | {::nomarkdown}<pin>PG13</pin>{:/nomarkdown} | Transmit data 0 |
| <raw>ETH_TXD1</raw> | {::nomarkdown}<pin>PG12</pin>{:/nomarkdown} | Transmit data 1 |
| <raw>ETH_TXEN</raw> | {::nomarkdown}<pin>PG11</pin>{:/nomarkdown} | Transmit enable |
| <raw>ETH_RXD0</raw> | {::nomarkdown}<pin>PC4</pin>{:/nomarkdown} | Receive data 0 |
| <raw>ETH_RXD1</raw> | {::nomarkdown}<pin>PC5</pin>{:/nomarkdown} | Receive data 1 |
| <raw>ETH_CRSDV</raw> | {::nomarkdown}<pin>PA7</pin>{:/nomarkdown} | Carrier sense/data valid |
| <raw>ETH_MDIO</raw> | {::nomarkdown}<pin>PA2</pin>{:/nomarkdown} | Management data I/O |
| <raw>ETH_MDC</raw> | {::nomarkdown}<pin>PC1</pin>{:/nomarkdown} | Management data clock |
| <raw>ETH_REFCLK</raw> | {::nomarkdown}<pin>PA1</pin>{:/nomarkdown} | 50MHz reference clock |

### I2C Buses

| Firmware bus | SDA | SCL | Header |
| --- | --- | --- | --- |
| I2C0 | {::nomarkdown}<pin>PF0</pin>{:/nomarkdown} | {::nomarkdown}<pin>PF1</pin>{:/nomarkdown} | GG |
| I2C1 | {::nomarkdown}<pin>PH8</pin>{:/nomarkdown} | {::nomarkdown}<pin>PA8</pin>{:/nomarkdown} | GB |

### UART/USART

| Firmware port | TX | RX | Header |
| --- | --- | --- | --- |
| UART0 | {::nomarkdown}<pin>PD8</pin>{:/nomarkdown} | {::nomarkdown}<pin>PB11</pin>{:/nomarkdown} | GD |
| UART1 | {::nomarkdown}<pin>PB9</pin>{:/nomarkdown} | {::nomarkdown}<pin>PH14</pin>{:/nomarkdown} | GB |

### SPI Buses

See [header GA](#header-ga-j32---motor-spi--encoder) for the motor SPI bus and [header GE](#header-ge-j36---timer--pwm) for the other SPI bus.

## Storage

### MicroSD (SDIO Interface)

V2 uses the SDIO interface (10-25 MB/s) for the SD card, where V1 used SPI (about 0.5 MB/s), so it is roughly 20 to 50 times faster.

| Signal | Smoothie Pin | Description |
| ------ | ------------ | ----------- |
| <raw>SD_D0</raw> | {::nomarkdown}<pin>PC8</pin>{:/nomarkdown} | Data line 0 |
| <raw>SD_D1</raw> | {::nomarkdown}<pin>PC9</pin>{:/nomarkdown} | Data line 1 |
| <raw>SD_D2</raw> | {::nomarkdown}<pin>PC10</pin>{:/nomarkdown} | Data line 2 |
| <raw>SD_D3</raw> | {::nomarkdown}<pin>PC11</pin>{:/nomarkdown} | Data line 3 |
| <raw>SD_CMD</raw> | {::nomarkdown}<pin>PD2</pin>{:/nomarkdown} | Command |
| <raw>SD_CK</raw> | {::nomarkdown}<pin>PC12</pin>{:/nomarkdown} | Clock |
| <raw>CARD_DET</raw> | {::nomarkdown}<pin>PG10</pin>{:/nomarkdown} | Card detection |

### QSPI Flash

{::nomarkdown}
<div class='panel panel-default' style='width:420px;max-width:100%;margin:1rem 0'>
  <div class='panel-heading'><strong>QSPI Flash Circuit</strong></div>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/qspi-flash.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/qspi-flash.png" style="max-width: 100%; height: auto;"/>
  </a><br/>
  Quad-SPI flash for firmware storage
</div>
{:/nomarkdown}

| Signal | Smoothie Pin | Description |
| ------ | ------------ | ----------- |
| <raw>QSPI_IO0</raw> | {::nomarkdown}<pin>PD11</pin>{:/nomarkdown} | Data 0 |
| <raw>QSPI_IO1</raw> | {::nomarkdown}<pin>PF9</pin>{:/nomarkdown} | Data 1 |
| <raw>QSPI_IO2</raw> | {::nomarkdown}<pin>PE2</pin>{:/nomarkdown} | Data 2 |
| <raw>QSPI_IO3</raw> | {::nomarkdown}<pin>PD13</pin>{:/nomarkdown} | Data 3 |
| <raw>QSPI_SCK</raw> | {::nomarkdown}<pin>PB2</pin>{:/nomarkdown} | Clock |
| <raw>QSPI_CS</raw> | {::nomarkdown}<pin>PB6</pin>{:/nomarkdown} | Chip select |

## Debug Interface

{::nomarkdown}
<div class='panel panel-default' style='width:420px;max-width:100%;margin:1rem 0'>
  <div class='panel-heading'><strong>SWD/JTAG Debug Interface</strong></div>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/swd-jtag.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/swd-jtag.png" style="max-width: 100%; height: auto;"/>
  </a><br/>
  Standard ARM debug connector with UART
</div>
{:/nomarkdown}

### SWD/JTAG (J41)

| Pin | Signal | Smoothie Pin | Description |
| --- | ------ | ------------ | ----------- |
| <raw>1</raw> | <raw>VTref</raw> | <raw>3V3</raw> | Reference voltage |
| <raw>2</raw> | <raw>SWDIO</raw> | {::nomarkdown}<pin>PA13</pin>{:/nomarkdown} | Debug data |
| <raw>3</raw> | <raw>GND</raw> | <raw>GND</raw> | Ground |
| <raw>4</raw> | <raw>SWCLK</raw> | {::nomarkdown}<pin>PA14</pin>{:/nomarkdown} | Debug clock |
| <raw>5</raw> | <raw>GND</raw> | <raw>GND</raw> | Ground |
| <raw>6</raw> | <raw>SWO</raw> | {::nomarkdown}<pin>PB3</pin>{:/nomarkdown} | Trace output |
| <raw>8</raw> | <raw>TDI</raw> | {::nomarkdown}<pin>PA15</pin>{:/nomarkdown} | JTAG data in |
| <raw>10</raw> | <raw>RESET</raw> | <raw>NRST</raw> | System reset |

### Debug UART (J30)

| Pin | Signal | Smoothie Pin | Description |
| --- | ------ | ------------ | ----------- |
| <raw>1</raw> | <raw>GND</raw> | <raw>GND</raw> | Ground |
| <raw>2</raw> | <raw>RX</raw> | {::nomarkdown}<pin>PD6</pin>{:/nomarkdown} | MCU receive (connect to TX) |
| <raw>3</raw> | <raw>TX</raw> | {::nomarkdown}<pin>PD5</pin>{:/nomarkdown} | MCU transmit (connect to RX) |

Baud rate: <raw>115200 8N1</raw>

## System Pins

### Crystals

| Crystal | Frequency | Input Pin | Output Pin | Purpose |
| ------- | --------- | --------- | ---------- | ------- |
| <raw>HSE</raw> | <raw>25 MHz</raw> | {::nomarkdown}<pin>PH0</pin>{:/nomarkdown} | {::nomarkdown}<pin>PH1</pin>{:/nomarkdown} | Main system clock |
| <raw>LSE</raw> | <raw>32.768 kHz</raw> | {::nomarkdown}<pin>PC14</pin>{:/nomarkdown} | {::nomarkdown}<pin>PC15</pin>{:/nomarkdown} | RTC clock |

### Boot Configuration

| Signal | Smoothie Pin | BGA Pin | Description |
| ------ | ------------ | ------- | ----------- |
| <raw>BOOT0</raw> | {::nomarkdown}<pin>BOOT0</pin>{:/nomarkdown} | <raw>E8</raw> | Boot mode (LOW=flash, HIGH=DFU) |
| <raw>NRST</raw> | {::nomarkdown}<pin>NRST</pin>{:/nomarkdown} | <raw>K1</raw> | System reset (active low) |

### Board Detection

| Board ID bit | MCU pin |
| --- | --- |
| 0 | {::nomarkdown}<pin>PF7</pin>{:/nomarkdown} |
| 1 | {::nomarkdown}<pin>PF5</pin>{:/nomarkdown} |
| 2 | {::nomarkdown}<pin>PF3</pin>{:/nomarkdown} |
| 3 | {::nomarkdown}<pin>PE10</pin>{:/nomarkdown} |

The firmware reads the four bits (inverted) at boot to get the board ID:

- ID 0: Smoothieboard V2 Prime with TMC2590 drivers.
- ID 1: Smoothieboard V2 Prime with TMC2660 drivers.

## LED Indicators

{::nomarkdown}
<div class='panel panel-default' style='width:420px;max-width:100%;margin:1rem 0'>
  <div class='panel-heading'><strong>LED Indicator Circuit</strong></div>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/leds.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/leds.png" style="max-width: 100%; height: auto;"/>
  </a><br/>
  4 debug LEDs showing boot progress
</div>
{:/nomarkdown}

| LED | MCU pin |
| --- | --- |
| <raw>LED1</raw> | {::nomarkdown}<pin>PH9</pin>{:/nomarkdown} |
| <raw>LED2</raw> | {::nomarkdown}<pin>PH10</pin>{:/nomarkdown} |
| <raw>LED3</raw> | {::nomarkdown}<pin>PH11</pin>{:/nomarkdown} |
| <raw>LED4</raw> | {::nomarkdown}<pin>PH12</pin>{:/nomarkdown} |
| USB mass storage | {::nomarkdown}<pin>PF13</pin>{:/nomarkdown} |

## Gadgeteer Expansion Headers

{::nomarkdown}
<div class='panel panel-default' style='width:420px;max-width:100%;margin:1rem 0'>
  <div class='panel-heading'><strong>Expansion Headers Schematic</strong></div>
  <a href="https://assets.smoothieware.org/images/v2-schematic/parts/expansion-headers.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/parts/expansion-headers.png" style="max-width: 100%; height: auto;"/>
  </a><br/>
  9 Gadgeteer-style 10-pin expansion headers
</div>
{:/nomarkdown}

The tables below use GA through GI, as named in the Prime firmware pin map. Check the connector labels on your board revision before plugging anything in.

### Standard Header Pinout

All headers follow this pinout:

| Pin | Function |
| --- | -------- |
| <raw>1</raw> | <raw>3.3V</raw> |
| <raw>2</raw> | <raw>5V</raw> |
| <raw>3-9</raw> | <raw>GPIO (varies by header)</raw> |
| <raw>10</raw> | <raw>GND</raw> |

### Header Pin Assignments

#### Header GA (J32)
{: #header-ga-j32---motor-spi--encoder}

| Contact | MCU pin | Signal in the Prime pin map |
| --- | --- | --- |
| 3 | {::nomarkdown}<pin>PJ6</pin>{:/nomarkdown} | — |
| 4 | {::nomarkdown}<pin>PJ9</pin>{:/nomarkdown} | — |
| 5 | {::nomarkdown}<pin>PJ10</pin>{:/nomarkdown} | Encoder A |
| 6 | {::nomarkdown}<pin>PJ11</pin>{:/nomarkdown} | — |
| 7 | {::nomarkdown}<pin>PE5</pin>{:/nomarkdown} | Motor SPI MISO |
| 8 | {::nomarkdown}<pin>PE6</pin>{:/nomarkdown} | Motor SPI MOSI |
| 9 | {::nomarkdown}<pin>PE12</pin>{:/nomarkdown} | Motor SPI clock |

#### Header GB (J33)

| Contact | MCU pin | Signal in the Prime pin map |
| --- | --- | --- |
| 3 | {::nomarkdown}<pin>PD9</pin>{:/nomarkdown} | — |
| 4 | {::nomarkdown}<pin>PB9</pin>{:/nomarkdown} | UART1 TX |
| 5 | {::nomarkdown}<pin>PH14</pin>{:/nomarkdown} | UART1 RX |
| 6 | {::nomarkdown}<pin>PK0</pin>{:/nomarkdown} | — |
| 7 | {::nomarkdown}<pin>PK1</pin>{:/nomarkdown} | — |
| 8 | {::nomarkdown}<pin>PH8</pin>{:/nomarkdown} | I2C3_SDA |
| 9 | {::nomarkdown}<pin>PA8</pin>{:/nomarkdown} | I2C3_SCL |

#### Header GC (J34)

| Contact | MCU pin | Signal in the Prime pin map |
| --- | --- | --- |
| 3 | {::nomarkdown}<pin>PD14</pin>{:/nomarkdown} | — |
| 4 | {::nomarkdown}<pin>PD12</pin>{:/nomarkdown} | — |
| 5 | {::nomarkdown}<pin>PD10</pin>{:/nomarkdown} | — |
| 6 | {::nomarkdown}<pin>PI5</pin>{:/nomarkdown} | PWM2_1 |
| 7 | {::nomarkdown}<pin>PI6</pin>{:/nomarkdown} | PWM2_2 |
| 8 | {::nomarkdown}<pin>PI7</pin>{:/nomarkdown} | PWM2_3 |
| 9 | {::nomarkdown}<pin>PI2</pin>{:/nomarkdown} | PWM2_4 |

#### Header GD (J35)
{: #header-gd-j35---uart--pwm}

| Contact | MCU pin | Signal in the Prime pin map |
| --- | --- | --- |
| 3 | {::nomarkdown}<pin>PE7</pin>{:/nomarkdown} | — |
| 4 | {::nomarkdown}<pin>PD8</pin>{:/nomarkdown} | UART0 TX |
| 5 | {::nomarkdown}<pin>PB11</pin>{:/nomarkdown} | UART0 RX |
| 6 | {::nomarkdown}<pin>PE9</pin>{:/nomarkdown} | PWM1_1 |
| 7 | {::nomarkdown}<pin>PE11</pin>{:/nomarkdown} | PWM1_2 |
| 8 | {::nomarkdown}<pin>PE13</pin>{:/nomarkdown} | PWM1_3 |
| 9 | {::nomarkdown}<pin>PE14</pin>{:/nomarkdown} | PWM1_4 |

#### Header GE (J36)
{: #header-ge-j36---timer--pwm}

| Contact | MCU pin | Signal in the Prime pin map |
| --- | --- | --- |
| 3 | {::nomarkdown}<pin>PE8</pin>{:/nomarkdown} | — |
| 4 | {::nomarkdown}<pin>PJ7</pin>{:/nomarkdown} | — |
| 5 | {::nomarkdown}<pin>PJ8</pin>{:/nomarkdown} | Encoder B |
| 6 | {::nomarkdown}<pin>PD15</pin>{:/nomarkdown} | — |
| 7 | {::nomarkdown}<pin>PB5</pin>{:/nomarkdown} | SPI1_MOSI |
| 8 | {::nomarkdown}<pin>PA6</pin>{:/nomarkdown} | SPI1_MISO |
| 9 | {::nomarkdown}<pin>PA5</pin>{:/nomarkdown} | SPI1_SCK |

#### Header GF (J37)

| Contact | MCU pin | Signal in the Prime pin map |
| --- | --- | --- |
| 3 | {::nomarkdown}<pin>PB1</pin>{:/nomarkdown} | — |
| 4 | {::nomarkdown}<pin>PJ4</pin>{:/nomarkdown} | — |
| 5 | {::nomarkdown}<pin>PA4</pin>{:/nomarkdown} | — |
| 6 | {::nomarkdown}<pin>PG0</pin>{:/nomarkdown} | — |
| 7 | {::nomarkdown}<pin>PJ3</pin>{:/nomarkdown} | — |
| 8 | {::nomarkdown}<pin>PG1</pin>{:/nomarkdown} | — |
| 9 | {::nomarkdown}<pin>PJ2</pin>{:/nomarkdown} | — |

#### Header GG (J38)
{: #header-gg-j38---i2c}

| Contact | MCU pin | Signal in the Prime pin map |
| --- | --- | --- |
| 3 | {::nomarkdown}<pin>PH2</pin>{:/nomarkdown} | — |
| 4 | {::nomarkdown}<pin>PH4</pin>{:/nomarkdown} | — |
| 5 | {::nomarkdown}<pin>PC0</pin>{:/nomarkdown} | — |
| 6 | {::nomarkdown}<pin>PF15</pin>{:/nomarkdown} | — |
| 7 | {::nomarkdown}<pin>PH3</pin>{:/nomarkdown} | — |
| 8 | {::nomarkdown}<pin>PF0</pin>{:/nomarkdown} | I2C2_SDA |
| 9 | {::nomarkdown}<pin>PF1</pin>{:/nomarkdown} | I2C2_SCL |

#### Header GH (J39)
{: #header-gh-j39---adc}

| Contact | MCU pin | Signal in the Prime pin map |
| --- | --- | --- |
| 3 | {::nomarkdown}<pin>PC3</pin>{:/nomarkdown} | ADC1_5 |
| 4 | {::nomarkdown}<pin>PA3</pin>{:/nomarkdown} | ADC1_6 |
| 5 | {::nomarkdown}<pin>PC2</pin>{:/nomarkdown} | ADC1_4 |
| 6 | {::nomarkdown}<pin>PF2</pin>{:/nomarkdown} | — |
| 7 | {::nomarkdown}<pin>PI10</pin>{:/nomarkdown} | — |
| 8 | {::nomarkdown}<pin>PH7</pin>{:/nomarkdown} | — |
| 9 | {::nomarkdown}<pin>PB12</pin>{:/nomarkdown} | — |

#### Header GI (J40)

| Contact | MCU pin | Signal in the Prime pin map |
| --- | --- | --- |
| 3 | {::nomarkdown}<pin>PF10</pin>{:/nomarkdown} | ADC3_1 |
| 4 | {::nomarkdown}<pin>PF6</pin>{:/nomarkdown} | ADC3_3 |
| 5 | {::nomarkdown}<pin>PF4</pin>{:/nomarkdown} | ADC3_4 |
| 6 | {::nomarkdown}<pin>PI8</pin>{:/nomarkdown} | — |
| 7 | {::nomarkdown}<pin>PE4</pin>{:/nomarkdown} | — |
| 8 | {::nomarkdown}<pin>PI9</pin>{:/nomarkdown} | — |
| 9 | {::nomarkdown}<pin>PC13</pin>{:/nomarkdown} | — |

## Complete BGA Pin Reference

### ADC Channel Mapping (Thermistors)

See the [ADC table below](#stm32h7-adc-channels-summary) for firmware names and the [thermistor inputs](#thermistoradc-pins) for wiring.

### Power Pins Summary

For the MCU supply and ground balls, use the package pinout in the [STM32H745 datasheet](https://www.st.com/resource/en/datasheet/stm32h745xi.pdf) and check the MCU power sheet for your board revision.

## STM32H7 ADC Channels Summary

Use the firmware name in your config. If you are wiring an expansion board, follow the [header pin assignments](#header-pin-assignments).

| Firmware name | MCU pin | Prime connection |
| --- | --- | --- |
| {::nomarkdown}<pin>ADC1_0</pin>{:/nomarkdown} | `PA0_C` | Board thermistor (T4) |
| {::nomarkdown}<pin>ADC1_1</pin>{:/nomarkdown} | `PF11` | T1 |
| {::nomarkdown}<pin>ADC1_2</pin>{:/nomarkdown} | `PF12` | T2 |
| {::nomarkdown}<pin>ADC1_3</pin>{:/nomarkdown} | `PB0` | T3 |
| {::nomarkdown}<pin>ADC1_4</pin>{:/nomarkdown} | `PC2` | Expansion header |
| {::nomarkdown}<pin>ADC1_5</pin>{:/nomarkdown} | `PC3` | Expansion header |
| {::nomarkdown}<pin>ADC1_6</pin>{:/nomarkdown} | `PA3` | Expansion header |
| {::nomarkdown}<pin>ADC3_0</pin>{:/nomarkdown} | `PC0` | No connection |
| {::nomarkdown}<pin>ADC3_1</pin>{:/nomarkdown} | `PF10` | Expansion header |
| {::nomarkdown}<pin>ADC3_2</pin>{:/nomarkdown} | `PF8` | VFET |
| {::nomarkdown}<pin>ADC3_3</pin>{:/nomarkdown} | `PF6` | Expansion header |
| {::nomarkdown}<pin>ADC3_4</pin>{:/nomarkdown} | `PF4` | Expansion header |
| {::nomarkdown}<pin>ADC3_5</pin>{:/nomarkdown} | `PH5` | VMOT |

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Important:</strong> ADC pins are NOT 5V tolerant. Maximum input voltage is 3.3V. The buffered thermistor inputs (T1-T4) have protection circuitry; unbuffered ADC pins on expansion headers do not.
</sl-alert>
{:/nomarkdown}

## Hardcoded vs Configurable Pins

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Hardcoded Pins:</strong><br><br>
  The following pins are hardcoded in firmware and would need source code changes to modify:
  <ul>
    <li>USB Device: <pin>PA11</pin>, <pin>PA12</pin></li>
    <li>Debug: <pin>PA13</pin> (SWDIO), <pin>PA14</pin> (SWCLK)</li>
    <li>SD Card (SDIO): <pin>PC8</pin>-<pin>PC12</pin>, <pin>PD2</pin></li>
    <li>Crystals: <pin>PH0</pin>, <pin>PH1</pin>, <pin>PC14</pin>, <pin>PC15</pin></li>
    <li>Motor SPI: <pin>PE6</pin>, <pin>PE5</pin>, <pin>PE12</pin></li>
    <li>Board detect: <pin>PF3</pin>, <pin>PF5</pin>, <pin>PF7</pin>, <pin>PE10</pin></li>
  </ul>
  Check the firmware map and schematic for shared or reserved pins before assigning an output.
</sl-alert>
{:/nomarkdown}

## Configuration Jumpers Summary

Read the [board schematic](/smoothieboard-v2-schematic) for the revision on your PCB before changing a solder link. Use [logic power](/logic-power) for power-source wiring and [Z probe wiring](/zprobe) for the probe.

## V1 to V2 Pin Mapping Reference

Start from the configuration for your Prime revision. Match the function you're moving to the pin in that configuration. See the [migration guide](/migration-details) before reusing a V1 configuration.

## Related Documentation

- [V2 Schematic Reference](/smoothieboard-v2-schematic) - Complete schematic documentation
- [Smoothieboard V2](/smoothieboard-v2-differences) - Main V2 documentation
- [LPC1769 Pin Usage](/lpc1769-pin-usage) - V1 pin reference (for comparison)
- [Pin Configuration](/pin-configuration) - How to configure pins in config file

## V2 Prime Schematic Pages

The following images are extracted from the V2 Prime (TMC2660 variant) KiCad schematic PDF:

{::nomarkdown}

<figure class="schematic-figure">
  <a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-01.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-01.png" alt="Schematic Page 1">
  </a>
  <figcaption>Page 1: Main Sheet - MCU and Top-Level Connections</figcaption>
</figure>

<figure class="schematic-figure">
  <a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-02.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-02.png" alt="Schematic Page 2">
  </a>
  <figcaption>Page 2: Ethernet PHY (LAN8720A)</figcaption>
</figure>

<figure class="schematic-figure">
  <a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-03.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-03.png" alt="Schematic Page 3">
  </a>
  <figcaption>Page 3: MOSFET Outputs (Heaters, Fans, SSR)</figcaption>
</figure>

<figure class="schematic-figure">
  <a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-04.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-04.png" alt="Schematic Page 4">
  </a>
  <figcaption>Page 4: Inputs (Thermistors, Endstops, Probe)</figcaption>
</figure>

<figure class="schematic-figure">
  <a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-05.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-05.png" alt="Schematic Page 5">
  </a>
  <figcaption>Page 5: Expansion Headers (Gadgeteer GA-GI)</figcaption>
</figure>

<figure class="schematic-figure">
  <a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-06.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-06.png" alt="Schematic Page 6">
  </a>
  <figcaption>Page 6: Power Supply (5V, 3.3V regulators)</figcaption>
</figure>

<figure class="schematic-figure">
  <a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-07.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-07.png" alt="Schematic Page 7">
  </a>
  <figcaption>Page 7: Ideal Diode Circuit (5V Regulator)</figcaption>
</figure>

<figure class="schematic-figure">
  <a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-08.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-08.png" alt="Schematic Page 8">
  </a>
  <figcaption>Page 8: Ideal Diode Circuit (USB)</figcaption>
</figure>

<figure class="schematic-figure">
  <a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-09.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-09.png" alt="Schematic Page 9">
  </a>
  <figcaption>Page 9: Ideal Diode Circuit (External 5V)</figcaption>
</figure>

<figure class="schematic-figure">
  <a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-10.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-10.png" alt="Schematic Page 10">
  </a>
  <figcaption>Page 10: Motor Driver A (TMC2660)</figcaption>
</figure>

<figure class="schematic-figure">
  <a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-11.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-11.png" alt="Schematic Page 11">
  </a>
  <figcaption>Page 11: Motor Driver B (TMC2660)</figcaption>
</figure>

<figure class="schematic-figure">
  <a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-12.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-12.png" alt="Schematic Page 12">
  </a>
  <figcaption>Page 12: Motor Driver C (TMC2660)</figcaption>
</figure>

<figure class="schematic-figure">
  <a href="https://assets.smoothieware.org/images/v2-schematic/schematic-page-13.png">
    <img src="https://assets.smoothieware.org/images/v2-schematic/schematic-page-13.png" alt="Schematic Page 13">
  </a>
  <figcaption>Page 13: Motor Driver D (TMC2660)</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}
