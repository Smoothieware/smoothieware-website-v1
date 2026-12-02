---
title: "SmoothieDriver"
permalink: /smoothiedriver
---

{::nomarkdown}
<span id="smoothiedriver"></span>
{:/nomarkdown}

Smoothiedriver was a project to make motor driver boards for a Smoothieboard without on-board drivers: a series of motor driver PCBs designed to connect to the "no-driver" series of Smoothieboard (the project was still in development when this was written, and the no-driver board was "coming soon"). This page records the prototype and the proposed interface. For a machine you're wiring now, see [external driver wiring](/stepper-motors). For questions about the original project, [email Arthur](mailto:wolf.arthur@gmail.com).

At the core of the system is the 3 pin parallel stepper system used on modern repraps: Enable, Direction, Step.

All Smoothiedrivers support at least this basic interface which is compatible with older AVR based motion controllers such as RAMPS.

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/recovered/smoothiedriver-gamma-no-connectors-small.jpg">
    <img src="https://assets.smoothieware.org/images/recovered/smoothiedriver-gamma-no-connectors-small.jpg" alt="Smoothiedriver gamma board" style="width: 80%; max-width: 640px; height: auto;"/>
  </a>
</div>
{:/nomarkdown}

The first Smoothiedriver is a DC motor controller with encoder feedback, implemented as a full H-bridge driven by an ARM Cortex-M0 microcontroller.

The project described a three-channel prototype rated at 3.5 A per channel.

The other designs proposed at the time included stepper drivers above 2 A with 64× microstepping and brushless DC motor controllers.

## Board Layout

This image shows the board layout of the Smoothiedriver interface:

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/recovered/smoothie-driver-port.png">
    <img src="https://assets.smoothieware.org/images/recovered/smoothie-driver-port.png" alt="SmoothieDriver Port Layout" style="width: 80%; max-width: 640px; height: auto;"/>
  </a>
</div>
{:/nomarkdown}

You can download the Eagle files for that image to check sizing here (the original page listed these filenames; the files themselves are not available on the website):

- `SmoothieDriverPort.sch`
- `SmoothieDriverPort.brd`

## Smoothiedriver Levels of Compliance

### Smoothie-compatible motor controllers

- Class X2. Electrically Compatible
  - En-Dir-Step electrical interface

- Class X1. Hardware Compatible
  - All requirements of Class X2
  - East edge pinout compatibility w/ Smoothieboard no-driver

The Pololu A4988 breakout boards commonly used in RAMPS boards and the CW4050 are examples of Class X2 Smoothie-compatible drivers as are most external stepper drivers that support parallel interface.

### Smoothiedriver motor controllers

- Class 2. Basic Smoothiedriver
  - All requirements of Class X1
  - En-Dir-Step pins become En-Sda-Scl when En is disabled to receive basic config
  - North-South hardware I2C bus is passed through

- Class 1. Standard Smoothiedriver
  - All requirements of Class 2
  - Hardware I2C bus fully supports the Smoothie Accessory Protocol

The plan was for Smoothiedriver DC to start at Class 2. Class 1 would also need firmware support for the [Smoothie Accessory Protocol](/smoothie-accessory-protocol).

## Status

The first DC-2 prototype had firmware for its original microcontroller. The follow-up design called for a different microcontroller and a firmware rewrite. On the bright side, [mbed](https://www.mbed.org) had just gone open source, so the same libraries could be used for both [Smoothieware](/) and [Smoothieware Mini](/accessory).
