---
layout: default
title: "Extension boards and historical designs"
permalink: /extension-boards
---

{::nomarkdown}
<span id="extension-boards-and-historical-designs"></span>
{:/nomarkdown}

Find a board by function, then follow the connection instructions on its page. Each guide links to the original design files.

[Return to the documentation homepage](/#extension-boards)

<a id="historical-and-related-source-records"></a>

Historical entries appear alongside related modern boards. A similar name does not establish electrical or mechanical compatibility.

<div class="extension-board-directory">
<table aria-label="Extension boards by function">
<colgroup><col class="extension-board-preview"><col></colgroup>
<tbody aria-labelledby="motor-and-motion-control">
  <tr class="extension-board-category"><th id="motor-and-motion-control" colspan="2" scope="rowgroup">Motor and motion control</th></tr>
  <tr>
    <td><a href="/extensions/three-channel-a5984-stepper-driver" aria-label="Open the Three-channel A5984 stepper driver board guide"><img src="/images/extensions/three-channel-a5984-stepper-driver/owner-assembly-thumbnail.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/three-channel-a5984-stepper-driver">Three-channel A5984 stepper driver board</a></p><p>Drives three bipolar stepper motors from STEP and DIR, with 8 to 36 V motor power.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/advanced-h-bridge-encoder-board" aria-label="Open the Advanced H-bridge encoder board guide"><img src="/images/extensions/advanced-h-bridge-encoder-board/owner-assembly-thumbnail.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/advanced-h-bridge-encoder-board">Advanced H-bridge encoder board</a></p><p>A brushed DC motor controller combining a VNH5019A-E H-bridge, quadrature encoder inputs and current monitoring.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/basic-h-bridge-board" aria-label="Open the Basic H-bridge board guide"><img src="/images/extensions/basic-h-bridge-board/owner-assembly-thumbnail.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/basic-h-bridge-board">Basic H-bridge board</a></p><p>Prototype for one small brushed DC motor, with speed and direction inputs and Gadgeteer chaining.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/analog-spindle-control-breakout" aria-label="Open the ANALOG SPINDLE CONTROL BREAKOUT (bouni) guide"><img src="https://assets.smoothieware.org/images/extensions/analog-spindle-control-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/analog-spindle-control-breakout">ANALOG SPINDLE CONTROL BREAKOUT (bouni)</a></p><p>Converts a controller PWM signal into an analog speed command and provides separate run control.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-external-stepper-signal-breakout" aria-label="Open the External STEP/DIR signal breakout guide"><img src="https://assets.smoothieware.org/images/extensions/historical-external-stepper-signal-breakout/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-external-stepper-signal-breakout">External STEP/DIR signal breakout</a></p><p>This passive board redistributes one V2 control header into three external-drive command connectors.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/leadshine-like-external-servo-drivers" aria-label="Open the Leadshine-like external servo drivers guide"><img src="https://assets.smoothieware.org/images/extensions/leadshine-like-external-servo-drivers/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/leadshine-like-external-servo-drivers">Leadshine-like external servo drivers</a></p><p>A complete three-phase servo drive, rather than a simple adapter for a commercial Leadshine drive.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/leadshine-like-external-stepper-drivers" aria-label="Open the Leadshine-like external stepper drivers guide"><img src="https://assets.smoothieware.org/images/extensions/leadshine-like-external-stepper-drivers/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/leadshine-like-external-stepper-drivers">Leadshine-like external stepper drivers</a></p><p>An external TMC2590 stepper power stage with isolated command and configuration signals.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-multi-motor-single-axis-splitter" aria-label="Open the Multi-motor single-axis command splitter guide"><img src="https://assets.smoothieware.org/images/extensions/historical-multi-motor-single-axis-splitter/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-multi-motor-single-axis-splitter">Multi-motor single-axis command splitter</a></p><p>This logic board gates one shared STEP stream separately to four motor-driver channels while sharing buffered DIR and ENABLE.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/pololu-driver-breakout-board" aria-label="Open the Pololu driver breakout board guide"><img src="/images/extensions/pololu-driver-breakout-board/owner-assembly-thumbnail.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/pololu-driver-breakout-board">Pololu driver breakout board</a></p><p>This carrier board accepts three genuine Pololu 2128 A4988 Black Edition stepper modules, each with STEP/DIR and one shared active-low ENABLE.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/position-feedback-board" aria-label="Open the Position feedback board guide"><img src="/images/extensions/position-feedback-board/owner-assembly-thumbnail.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/position-feedback-board">Position feedback board</a></p><p>Counts a differential incremental ABZ encoder with an AM26LV32 receiver and LS7366R SPI counter.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/servo-control" aria-label="Open the Servo control guide"><img src="https://assets.smoothieware.org/images/extensions/servo-control/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/servo-control">Servo control</a></p><p>A TMC4671 field-oriented motor-control interface for a separate external power stage and motor feedback loop.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-six-axis-breakout" aria-label="Open the Historical six-axis interface board guide"><img src="https://assets.smoothieware.org/images/extensions/historical-six-axis-breakout/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-six-axis-breakout">Historical six-axis interface board</a></p><p>This large V2 interface combines six external STEP/DIR channels, shared enable, ABC min/max endstops, four small-FET PWM outputs, UART0, an ordinary E-stop input and a 40-contact harness connector.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/stepper-driver-breakout-allegro" aria-label="Open the Stepper motor driver breakout board (Allegro A5984) guide"><img src="https://assets.smoothieware.org/images/extensions/stepper-driver-breakout-allegro/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/stepper-driver-breakout-allegro">Stepper motor driver breakout board (Allegro A5984)</a></p><p>Adds one A5984 bipolar stepper-driver channel.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/stepper-driver-breakout-trinamic" aria-label="Open the Stepper motor driver breakout board (Trinamic TMC2660) guide"><img src="https://assets.smoothieware.org/images/extensions/stepper-driver-breakout-trinamic/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/stepper-driver-breakout-trinamic">Stepper motor driver breakout board (Trinamic TMC2660)</a></p><p>Adds one bipolar TMC2660 stepper channel controlled by STEP/DIR and SPI.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/spindle-control-breakouts" aria-label="Open the SPINDLE CONTROL BREAKOUTS (bouni) guide"><img src="https://assets.smoothieware.org/images/extensions/analog-spindle-control-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/spindle-control-breakouts">SPINDLE CONTROL BREAKOUTS (bouni)</a></p><p>Compare the analog, RS-232 and RS-485 spindle control boards.</p></td>
  </tr>
</tbody>
<tbody aria-labelledby="sensors-and-inputs">
  <tr class="extension-board-category"><th id="sensors-and-inputs" colspan="2" scope="rowgroup">Sensors and inputs</th></tr>
  <tr>
    <td><a href="/extensions/three-axis-accelerometer" aria-label="Open the 3-axis accelerometer guide"><img src="https://assets.smoothieware.org/images/extensions/three-axis-accelerometer/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/three-axis-accelerometer">3-axis accelerometer</a></p><p>Measures tilt, taps and vibration over I2C.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/nine-axis-imu" aria-label="Open the 9-axis IMU guide"><img src="https://assets.smoothieware.org/images/extensions/nine-axis-imu/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/nine-axis-imu">9-axis IMU</a></p><p>Reports orientation from an accelerometer, gyroscope and magnetometer over I2C.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/acs712-current-sensor" aria-label="Open the ACS712 current sensor guide"><img src="/images/extensions/acs712-current-sensor/owner-assembly-thumbnail.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/acs712-current-sensor">ACS712 current sensor</a></p><p>Measures current in a low-voltage DC wire, isolated from the controller.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/bltouch-like-probe" aria-label="Open the BLtouch-like probe guide"><img src="https://assets.smoothieware.org/images/extensions/bltouch-like-probe/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/bltouch-like-probe">BLtouch-like probe</a></p><p>A deployable probe that uses a local microcontroller and solenoid to provide BLTouch-like control and trigger behavior.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-bounce-stop" aria-label="Open the BounceStop hardware debounce guide"><img src="https://assets.smoothieware.org/images/extensions/historical-bounce-stop/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-bounce-stop">BounceStop hardware debounce</a></p><p>A MAX6818EAP+ conditions eight noisy switch inputs in hardware.</p></td>
  </tr>
  <tr>
    <td></td>
    <td><p class="extension-board-name"><a href="/extensions/carvera-wireless-probe-interface">Carvera wireless-probe interface</a></p><p>Interface between a Makera Carvera wireless Z probe receiver and Smoothieboard V2. Do not wire it to a machine.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/endstop-inputs-basic" aria-label="Open the Endstop inputs (basic) guide"><img src="https://assets.smoothieware.org/images/extensions/endstop-inputs-basic/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/endstop-inputs-basic">Endstop inputs (basic)</a></p><p>Connects seven switches to one controller cable, each with its own light and filter.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/endstop-and-probe-inputs-advanced" aria-label="Open the Endstop and probe inputs (advanced) guide"><img src="https://assets.smoothieware.org/images/extensions/endstop-and-probe-inputs-advanced/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/endstop-and-probe-inputs-advanced">Endstop and probe inputs (advanced)</a></p><p>This board brings six ordinary endstop inputs and a separate positive-voltage probe input to one Gadgeteer connector.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/filament-encoder-board" aria-label="Open the Filament encoder board guide"><img src="/images/extensions/filament-encoder-board/owner-assembly-thumbnail.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/filament-encoder-board">Filament encoder board</a></p><p>A magnetic-encoder interface for monitoring filament motion.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/filament-progress-sensor" aria-label="Open the Filament progress sensor guide"><img src="https://assets.smoothieware.org/images/extensions/filament-progress-sensor/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/filament-progress-sensor">Filament progress sensor</a></p><p>An optical filament-motion sensor observes the surface of moving filament without a contact encoder wheel.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/fsr-breakout-board" aria-label="Open the FSR breakout board guide"><img src="https://assets.smoothieware.org/images/extensions/fsr-breakout-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/fsr-breakout-board">FSR breakout board</a></p><p>This board turns three force-sensitive resistors into one digital contact/probe indication.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/hall-effect-sensor-board" aria-label="Open the Hall effect sensor board guide"><img src="https://assets.smoothieware.org/images/extensions/hall-effect-sensor-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/hall-effect-sensor-board">Hall effect sensor board</a></p><p>Turns the field of a nearby magnet into an analog voltage.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/hall-endstop-breakout" aria-label="Open the Hall endstop breakout guide"><img src="/images/extensions/hall-endstop-breakout/owner-assembly-thumbnail.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/hall-endstop-breakout">Hall endstop breakout</a></p><p>A magnetic endstop using a DRV5033AJ omnipolar Hall sensor and transistor interface for a host-biased digital output.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/hx711-load-cell-amplifier" aria-label="Open the HX711 load-cell amplifier guide"><img src="/images/extensions/hx711-load-cell-amplifier/owner-assembly-thumbnail.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/hx711-load-cell-amplifier">HX711 load-cell amplifier</a></p><p>An AVIA HX711 measures a resistive Wheatstone-bridge load cell and reports signed 24-bit conversions over a dedicated data/clock interface.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/inductive-proximity-sensor-adapter" aria-label="Open the Inductive Proximity Sensor Adapter (level shifter) guide"><img src="https://assets.smoothieware.org/images/extensions/inductive-proximity-sensor-adapter/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/inductive-proximity-sensor-adapter">Inductive Proximity Sensor Adapter (level shifter)</a></p><p>This adapter conditions a three-wire 12–24 V inductive proximity sensor for a low-voltage Smoothie input.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/input-protector" aria-label="Open the Input protector guide"><img src="https://assets.smoothieware.org/images/extensions/input-protector/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/input-protector">Input protector</a></p><p>An isolated digital input for endstop-style signals: an ISO1211D receiver separates the sensor from the controller and gives an inverting open-collector output.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/infrared-remote-receiver" aria-label="Open the IR remote receiver guide"><img src="https://assets.smoothieware.org/images/extensions/infrared-remote-receiver/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/infrared-remote-receiver">IR remote receiver</a></p><p>Receives signals from an infrared remote control.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/laser-barrier-board" aria-label="Open the Laser barrier board guide"><img src="https://assets.smoothieware.org/images/extensions/laser-barrier-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/laser-barrier-board">Laser barrier board</a></p><p>An infrared emitter and receiver pair that reports whether a modulated 38 kHz beam is unbroken, for tool-presence checks. It is not a light curtain.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-mechanical-endstop" aria-label="Open the Mechanical endstop guide"><img src="https://assets.smoothieware.org/images/extensions/historical-mechanical-endstop/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-mechanical-endstop">Mechanical endstop</a></p><p>This is a powered three-wire mechanical limit-switch module with an indicator and signal filtering.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/mechanical-endstop-breakout" aria-label="Open the Mechanical endstop breakout guide"><img src="https://assets.smoothieware.org/images/extensions/mechanical-endstop-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/mechanical-endstop-breakout">Mechanical endstop breakout</a></p><p>This module selects either an onboard Omron-style microswitch or an external normally-closed contact, filters its state and buffers it toward a 3.3 V host input.</p></td>
  </tr>
  <tr>
    <td></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-opto-isolated-endstop-adapter">OptoIsoStop isolated endstop interface</a></p><p>An H11L1SM optoisolator conditions an endstop-style field signal.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/pressure-sensor" aria-label="Open the Pressure sensor guide"><img src="https://assets.smoothieware.org/images/extensions/pressure-sensor/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/pressure-sensor">Pressure sensor</a></p><p>Measures vacuum and pressure for pickup monitoring.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/rfid-reader" aria-label="Open the RFID reader guide"><img src="https://assets.smoothieware.org/images/extensions/rfid-reader/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/rfid-reader">RFID reader</a></p><p>Reads 13.56 MHz tags with a plug-in RC522 module.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/simple-pt100-amplifier-board" aria-label="Open the Simple PT100 amplifier board guide"><img src="https://assets.smoothieware.org/images/extensions/simple-pt100-amplifier-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/simple-pt100-amplifier-board">Simple PT100 amplifier board</a></p><p>This analogue front end converts a PT100 resistance into an analogue voltage for a controller ADC.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/smoke-detector" aria-label="Open the SCD41 environmental sensor (smoke-detector family) guide"><img src="https://assets.smoothieware.org/images/extensions/smoke-detector/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/smoke-detector">SCD41 environmental sensor (smoke-detector family)</a></p><p>Despite its family name, this board measures CO2, temperature and relative humidity using an SCD41 sensor.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/spectral-analysis-board" aria-label="Open the Spectral analysis guide"><img src="https://assets.smoothieware.org/images/extensions/spectral-analysis-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/spectral-analysis-board">Spectral analysis</a></p><p>Reads 18 channels from one AS72651/52/53 spectral sensor cluster for controlled reflectance experiments.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-spi-pt100" aria-label="Open the SPI PT100 interface guide"><img src="https://assets.smoothieware.org/images/extensions/historical-spi-pt100/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-spi-pt100">SPI PT100 interface</a></p><p>The MAX31865_SSOP20 converts a platinum resistance sensor into a digital SPI measurement.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/spi-pt100-amplifier-board" aria-label="Open the SPI PT100 amplifier board guide"><img src="https://assets.smoothieware.org/images/extensions/spi-pt100-amplifier-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/spi-pt100-amplifier-board">SPI PT100 amplifier board</a></p><p>This board reads one PT100 resistance with a MAX31865 SPI converter.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/spi-thermocouple-breakout" aria-label="Open the SPI Thermocouple breakout guide"><img src="https://assets.smoothieware.org/images/extensions/spi-thermocouple-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/spi-thermocouple-breakout">SPI Thermocouple breakout</a></p><p>Connects a thermocouple to a MAX31856 converter.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-thermistortrigger" aria-label="Open the ThermistorTrigger — Dual thermistor hardware setpoint trigger guide"><img src="https://assets.smoothieware.org/images/extensions/historical-thermistortrigger/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-thermistortrigger">ThermistorTrigger — Dual thermistor hardware setpoint trigger</a></p><p>ThermistorTrigger buffers two thermistor signals and compares them against hardware-adjusted thresholds.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-thermocouple-interface" aria-label="Open the K-type thermocouple interface guide"><img src="https://assets.smoothieware.org/images/extensions/historical-thermocouple-interface/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-thermocouple-interface">K-type thermocouple interface</a></p><p>A MAX31855KASA reads a K-type thermocouple and exposes temperature/fault data over a read-only SPI-style interface.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/ultrasonic-distance-sensor" aria-label="Open the Ultrasonic distance sensor guide"><img src="https://assets.smoothieware.org/images/extensions/ultrasonic-distance-sensor/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/ultrasonic-distance-sensor">Ultrasonic distance sensor</a></p><p>Connects an HC-SR04 distance module to a controller socket.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/vl53l1x-distance-sensor" aria-label="Open the VL53L1X distance sensor guide"><img src="https://assets.smoothieware.org/images/extensions/vl53l1x-distance-sensor/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/vl53l1x-distance-sensor">VL53L1X distance sensor</a></p><p>Measures distance with infrared light over I2C.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/vibration-sensor-board" aria-label="Open the Vibration sensor board guide"><img src="https://assets.smoothieware.org/images/extensions/vibration-sensor-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/vibration-sensor-board">Vibration sensor board</a></p><p>Signals knocks and vibration on a digital input.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/water-flow-sensor-adapter" aria-label="Open the Water flow sensor adapter guide"><img src="https://assets.smoothieware.org/images/extensions/water-flow-sensor-adapter/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/water-flow-sensor-adapter">Water flow sensor adapter</a></p><p>Conditions a three-wire pulse-output flow sensor and provides both pulse telemetry and a no-flow indication.</p></td>
  </tr>
</tbody>
<tbody aria-labelledby="power-relays-and-outputs">
  <tr class="extension-board-category"><th id="power-relays-and-outputs" colspan="2" scope="rowgroup">Power, relays and outputs</th></tr>
  <tr>
    <td><a href="/extensions/ac-ssr-board" aria-label="Open the AC SSR board guide"><img src="https://assets.smoothieware.org/images/extensions/ac-ssr-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/ac-ssr-board">AC SSR board</a></p><p>A solid-state relay for one AC mains load, enabled from a Gadgeteer output, with a thermostat input.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/atx-connector-board" aria-label="Open the ATX connector board guide"><img src="https://assets.smoothieware.org/images/extensions/atx-connector-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/atx-connector-board">ATX connector board</a></p><p>Starts and stops a standard 24-pin ATX supply from one controller pin and reports power good as a 3.3 V signal. It brings out 12 V (XT60), 5 V and 5 V standby on connectors, with no fuses on the board.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/dc-ssr-board" aria-label="Open the DC SSR board guide"><img src="https://assets.smoothieware.org/images/extensions/dc-ssr-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/dc-ssr-board">DC SSR board</a></p><p>A solid-state relay for one DC load, enabled from a Gadgeteer output, with two back-to-back MOSFETs.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-extruder-toolhead-harness-with-motor" aria-label="Open the Extruder toolhead harness with motor provision guide"><img src="https://assets.smoothieware.org/images/extensions/historical-extruder-toolhead-harness-with-motor/directory-preview.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-extruder-toolhead-harness-with-motor">Extruder toolhead harness with motor provision</a></p><p>A passive toolhead wiring-distribution board consolidates heater, fans, thermistor, probe, servo and auxiliary5 V into one harness.</p></td>
  </tr>
  <tr>
    <td></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-extruder-toolhead-harness-without-motor">Extruder toolhead harness without motor</a></p><p>A passive toolhead harness that joins heater and fan positive supply while leaving separate low-side switched returns.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-flambegate" aria-label="Open the Flambegate — High-side heater shutoff guide"><img src="https://assets.smoothieware.org/images/extensions/historical-flambegate/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-flambegate">Flambegate — High-side heater shutoff</a></p><p>This board adds a separately controlled high-side FET to a DC heater power path.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-flambehub" aria-label="Open the Flambehub — Hardware trigger and power-disconnect hub guide"><img src="https://assets.smoothieware.org/images/extensions/historical-flambehub/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-flambehub">Flambehub — Hardware trigger and power-disconnect hub</a></p><p>Flambehub combines eight hardware trigger inputs with an MCU input and a relay power-disconnect circuit.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-pwm-io-board" aria-label="Open the Four-PWM/two-input/probe interface guide"><img src="https://assets.smoothieware.org/images/extensions/historical-pwm-io-board/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-pwm-io-board">Four-PWM/two-input/probe interface</a></p><p>A V2 PWM accessory combining four MOSFET-buffered PWM outputs, two passively debounced switch inputs and an LMV331 comparator probe input.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/gate-boards" aria-label="Open the Gate boards guide"><img src="https://assets.smoothieware.org/images/extensions/gate-boards/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/gate-boards">Gate boards</a></p><p>A two-input AND logic board with a switched 5 V output (about 200 mA, printed on the board); an unconnected input counts as high. It is not a safety device.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/general-purpose-output-servo-board" aria-label="Open the Additional general purpose outputs breakout / Servo board guide"><img src="https://assets.smoothieware.org/images/extensions/general-purpose-output-servo-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/general-purpose-output-servo-board">Additional general purpose outputs breakout / Servo board</a></p><p>Seven UCC27524A-driven output channels present Ground/Power/Signal connectors for compatible external logic loads or servos.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/infrared-remote-emitter" aria-label="Open the IR remote emitter guide"><img src="https://assets.smoothieware.org/images/extensions/infrared-remote-emitter/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/infrared-remote-emitter">IR remote emitter</a></p><p>Sends infrared light from a modulated controller output.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-large-mosfet-eagle" aria-label="Open the Large MOSFET — original Eagle layout guide"><img src="https://assets.smoothieware.org/images/extensions/historical-large-mosfet-eagle/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-large-mosfet-eagle">Large MOSFET — original Eagle layout</a></p><p>This original Eagle board is a single low-side MOSFET load switch.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-large-mosfet-kicad" aria-label="Open the Large MOSFET — KiCad layout guide"><img src="https://assets.smoothieware.org/images/extensions/historical-large-mosfet-kicad/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-large-mosfet-kicad">Large MOSFET — KiCad layout</a></p><p>A low-side power switch whose bill of materials specifies an IGBT that needs a suitable gate-driver installation.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/laser-diode-driver-breakout" aria-label="Open the Laser diode driver breakout guide"><img src="https://assets.smoothieware.org/images/extensions/laser-diode-driver-breakout/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/laser-diode-driver-breakout">Laser diode driver breakout</a></p><p>Drives a bare laser diode at 0.25 to 1 A from the controller’s PWM signal, with arming, safety loop and temperature cut-out in hardware.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/laser-emitter-board" aria-label="Open the Laser light emitter guide"><img src="https://assets.smoothieware.org/images/extensions/laser-emitter-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/laser-emitter-board">Laser light emitter</a></p><p>Switches a small laser pointer module from one controller output.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/laser-psu-adapter-board" aria-label="Open the Laser PSU adapter board guide"><img src="/images/extensions/laser-psu-adapter-board/owner-assembly-thumbnail.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/laser-psu-adapter-board">Laser PSU adapter board</a></p><p>This control adapter combines a CO2 laser PSU PWM/TTL interface with four separately observable protection-loop inputs.</p></td>
  </tr>
  <tr>
    <td></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-pipower">PiPower — Pi power, UART and button shield</a></p><p>PiPower is a small Raspberry Pi header shield that distributes 5 V, exposes serial TX/RX and provides a button interface for computer startup/shutdown behavior.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/power-supply-connector-board" aria-label="Open the Power supply connector board guide"><img src="https://assets.smoothieware.org/images/extensions/power-supply-connector-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/power-supply-connector-board">Power supply connector board</a></p><p>Protected power interfaces for main and always-on control power.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/seven-channel-ac-mechanical-relay" aria-label="Open the Seven-channel AC mechanical relay guide"><img src="https://assets.smoothieware.org/images/extensions/seven-channel-ac-mechanical-relay/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/seven-channel-ac-mechanical-relay">Seven-channel AC mechanical relay</a></p><p>Seven SPDT relay channels with optocoupler inputs and a shared coil driver.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/seven-channel-dc-mechanical-relay" aria-label="Open the Seven-channel DC mechanical relay guide"><img src="https://assets.smoothieware.org/images/extensions/seven-channel-dc-mechanical-relay/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/seven-channel-dc-mechanical-relay">Seven-channel DC mechanical relay</a></p><p>Seven soldered SPDT relays with optocoupler inputs and one driver chip, switched from seven controller pins.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/single-channel-ac-mechanical-relay" aria-label="Open the Single-channel AC mechanical relay guide"><img src="https://assets.smoothieware.org/images/extensions/single-channel-ac-mechanical-relay/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/single-channel-ac-mechanical-relay">Single-channel AC mechanical relay</a></p><p>One soldered SPDT relay with an optocoupler input, switched from a single controller pin.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/single-channel-dc-mechanical-relay" aria-label="Open the Single-channel DC mechanical relay guide"><img src="https://assets.smoothieware.org/images/extensions/single-channel-dc-mechanical-relay/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/single-channel-dc-mechanical-relay">Single-channel DC mechanical relay</a></p><p>One soldered SPDT relay with an optocoupler input, switching a DC load from a single controller pin.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/single-channel-large-mosfet-output" aria-label="Open the Single-Channel Large Mosfet output guide"><img src="https://assets.smoothieware.org/images/extensions/single-channel-large-mosfet-output/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/single-channel-large-mosfet-output">Single-Channel Large Mosfet output</a></p><p>A low-side DC switch that drives one separately powered load such as a heater or fan bank.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/single-channel-small-mosfet-advanced-output" aria-label="Open the Single-Channel Small MOSFET advanced output guide"><img src="https://assets.smoothieware.org/images/extensions/single-channel-small-mosfet-advanced-output/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/single-channel-small-mosfet-advanced-output">Single-Channel Small MOSFET advanced output</a></p><p>A low-side DC load switch.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/single-channel-solid-state-relay-output" aria-label="Open the Single-channel solid state relay output guide"><img src="https://assets.smoothieware.org/images/extensions/single-channel-solid-state-relay-output/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/single-channel-solid-state-relay-output">Single-channel solid state relay output</a></p><p>One optically isolated mains switch with a triac, controlled by a 4.5–6 V signal.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-small-mosfet-eagle" aria-label="Open the Small MOSFET — original Eagle layout guide"><img src="https://assets.smoothieware.org/images/extensions/historical-small-mosfet-eagle/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-small-mosfet-eagle">Small MOSFET — original Eagle layout</a></p><p>This Eagle board switches a DC load’s negative return using an IRLR024-labelled MOSFET.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-small-mosfet-kicad" aria-label="Open the Small MOSFET — KiCad layout guide"><img src="https://assets.smoothieware.org/images/extensions/historical-small-mosfet-kicad/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-small-mosfet-kicad">Small MOSFET — KiCad layout</a></p><p>This is the KiCad small low-side DC power switch.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/single-channel-small-mosfet-basic-output" aria-label="Open the Single-channel small MOSFET basic output guide"><img src="https://assets.smoothieware.org/images/extensions/single-channel-small-mosfet-basic-output/small-mosfet-basic-diagram.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/single-channel-small-mosfet-basic-output">Single-channel small MOSFET basic output</a></p><p>A single low-side DC load switch with a small MOSFET, in its basic version.</p></td>
  </tr>
</tbody>
<tbody aria-labelledby="communication-and-signal-interfaces">
  <tr class="extension-board-category"><th id="communication-and-signal-interfaces" colspan="2" scope="rowgroup">Communication and signal interfaces</th></tr>
  <tr>
    <td><a href="/extensions/spi-io-expander" aria-label="Open the 64-pin SPI I/O expander guide"><img src="/images/extensions/spi-io-expander/owner-assembly-thumbnail.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/spi-io-expander">64-pin SPI I/O expander</a></p><p>Adds 64 inputs or outputs at 3.3 V on one SPI port.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/bidirectional-level-shifting-board" aria-label="Open the Bidirectional level shifting board guide"><img src="https://assets.smoothieware.org/images/extensions/bidirectional-level-shifting-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/bidirectional-level-shifting-board">Bidirectional level shifting board</a></p><p>A seven-channel digital level interface between a 3.3 V host domain and a separate peripheral domain.</p></td>
  </tr>
  <tr>
    <td>DE-9 and screw terminals</td>
    <td><p class="extension-board-name"><a href="/extensions/rs232-breakout">RS232 BREAKOUT (bouni)</a></p><p>Isolated three-wire serial link with a nine-pin D-sub and screw terminals.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/rs485-spindle-control-breakout" aria-label="Open the RS485/SPINDLE CONTROL BREAKOUT (bouni) guide"><img src="https://assets.smoothieware.org/images/extensions/rs485-spindle-control-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/rs485-spindle-control-breakout">RS485/SPINDLE CONTROL BREAKOUT (bouni)</a></p><p>Provides an isolated RS-485 connection between a controller and a compatible drive.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/cheap-uart-adapter-breakout" aria-label="Open the Cheap UART adapter breakout guide"><img src="https://assets.smoothieware.org/images/extensions/cheap-uart-adapter-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/cheap-uart-adapter-breakout">Cheap UART adapter breakout</a></p><p>Joins a low-cost six-pin USB serial module to a controller UART through two level translators.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/differential-i2c-signal-extender" aria-label="Open the Differential I2C signal extender guide"><img src="https://assets.smoothieware.org/images/extensions/differential-i2c-signal-extender/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/differential-i2c-signal-extender">Differential I2C signal extender</a></p><p>A host board, chainable remote boards and a terminator carrying an I2C bus over two differential pairs of Cat5e cable, with a separate 12 V feed.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/differential-signal-extender" aria-label="Open the Differential signal extender guide"><img src="https://assets.smoothieware.org/images/extensions/differential-signal-extender/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/differential-signal-extender">Differential signal extender</a></p><p>An emitter and receiver carrying one logic signal and 5 V power over a dedicated cable.</p></td>
  </tr>
  <tr>
    <td></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-differential-spi-lvds-extender">Differential SPI LVDS extender</a></p><p>A paired circuit that translates SPI MOSI, clock and chip select into LVDS toward a peripheral and translates MISO in the reverse direction.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/differential-spi-signal-extender" aria-label="Open the Differential SPI signal extender guide"><img src="https://assets.smoothieware.org/images/extensions/differential-spi-signal-extender/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/differential-spi-signal-extender">Differential SPI signal extender</a></p><p>A host and remote board carrying SPI over differential pairs, up to 500 kHz and 25 m, with a separate 12 V feed.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/differential-step-dir-en-extender" aria-label="Open the Differential step/dir/en extender guide"><img src="https://assets.smoothieware.org/images/extensions/differential-step-dir-en-extender/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/differential-step-dir-en-extender">Differential step/dir/en extender</a></p><p>A host and remote board carrying STEP, DIR and ENABLE to a Leadshine DM556E.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-3v3-5v-level-shifter" aria-label="Open the Fourteen-channel 3.3/5 V level shifter guide"><img src="https://assets.smoothieware.org/images/extensions/historical-3v3-5v-level-shifter/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-3v3-5v-level-shifter">Fourteen-channel 3.3/5 V level shifter</a></p><p>Fourteen bidirectional translation channels interface two seven-signal Gadgeteer groups to 5 V-side pin rows.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-qwiic-hub" aria-label="Open the Qwiic hub guide"><img src="https://assets.smoothieware.org/images/extensions/historical-qwiic-hub/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-qwiic-hub">Qwiic hub</a></p><p>This passive adapter exposes the Gadgeteer I2C pair through four Qwiic-style four-contact connectors while retaining a second ten-contact header.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-rs232-level-adapter" aria-label="Open the RS-232 level adapter guide"><img src="https://assets.smoothieware.org/images/extensions/historical-rs232-level-adapter/directory-preview.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-rs232-level-adapter">RS-232 level adapter</a></p><p>A MAX3232 converts host UART/control signals into bipolar RS-232 electrical levels.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/can-bus-adapter" aria-label="Open the CAN bus adapter guide"><img src="https://assets.smoothieware.org/images/extensions/can-bus-adapter/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/can-bus-adapter">CAN bus adapter</a></p><p>An isolated CAN transceiver between a controller CAN transmit and receive pair and a three-way CAN bus terminal.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-jauart-usb-uart-adapter" aria-label="Open the jaUART CP2104 USB-UART adapter guide"><img src="https://assets.smoothieware.org/images/extensions/historical-jauart-usb-uart-adapter/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-jauart-usb-uart-adapter">jaUART CP2104 USB-UART adapter</a></p><p>USB-to-logic-UART bridge for the Prime serial console; separate handshake and GPIO headers.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-legacy-level-shifter-high-current" aria-label="Open the Legacy high-current level shifter guide"><img src="https://assets.smoothieware.org/images/extensions/historical-legacy-level-shifter-high-current/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-legacy-level-shifter-high-current">Legacy high-current level shifter</a></p><p>This board converts seven host GPIO outputs to a higher-voltage, buffered output bank.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/long-distance-extender" aria-label="Open the Long distance extender (custom RJ45 differential) guide"><img src="https://assets.smoothieware.org/images/extensions/long-distance-extender/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/long-distance-extender">Long distance extender (custom RJ45 differential)</a></p><p>An emitter and receiver carrying three logic signals and 5 V over a dedicated cable.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/opto-isolation-pass-through-board" aria-label="Open the Opto-Isolation pass-through board guide"><img src="https://assets.smoothieware.org/images/extensions/opto-isolation-pass-through-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/opto-isolation-pass-through-board">Opto-Isolation pass-through board</a></p><p>Isolated SPI and control signals between a controller and a separately grounded peripheral.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/qwiic-expansion-adapter" aria-label="Open the Qwiic expansion adapter guide"><img src="https://assets.smoothieware.org/images/extensions/qwiic-expansion-adapter/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/qwiic-expansion-adapter">Qwiic expansion adapter</a></p><p>A passive adapter from a ten-contact Gadgeteer I²C socket to two 3.3 V Qwiic ports, with a chain socket.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/serial-to-wifi-board" aria-label="Open the Serial to WiFi Board guide"><img src="https://assets.smoothieware.org/images/extensions/serial-to-wifi-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/serial-to-wifi-board">Serial to WiFi Board</a></p><p>An ESP32-C3 module on a Gadgeteer UART socket, for building a network serial bridge to the controller.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/spi-hub" aria-label="Open the SPI Hub guide"><img src="https://assets.smoothieware.org/images/extensions/spi-hub/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/spi-hub">SPI Hub</a></p><p>One SPI bus shared by four sockets, each with its own chip select and bus switch.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-spi-hub" aria-label="Open the SPI hub guide"><img src="https://assets.smoothieware.org/images/extensions/historical-spi-hub/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-spi-hub">SPI hub</a></p><p>This passive hub shares one SPI clock/data bus among four peripherals and gives each peripheral its own chip-select wire.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-spi-opto-isolator" aria-label="Open the SPI opto-isolator guide"><img src="https://assets.smoothieware.org/images/extensions/historical-spi-opto-isolator/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-spi-opto-isolator">SPI opto-isolator</a></p><p>Seven 6N137 optocouplers transport six host-to-peripheral signals and one return signal across separate power domains.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/uart-breakout" aria-label="Open the UART breakout guide"><img src="https://assets.smoothieware.org/images/extensions/uart-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/uart-breakout">UART breakout</a></p><p>A controller UART on a six-contact FTDI-style 3.3 V serial header, with activity lights and a chain socket.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/usb-serial-breakout" aria-label="Open the USB/Serial breakout guide"><img src="https://assets.smoothieware.org/images/extensions/usb-serial-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/usb-serial-breakout">USB/Serial breakout</a></p><p>A USB-B to 3.3 V UART interface on a Gadgeteer U connector, with an FT231XS bridge, activity lights and a chain socket.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/wireless-expansion-extender" aria-label="Open the Wireless expansion extender guide"><img src="https://assets.smoothieware.org/images/extensions/wireless-expansion-extender/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/wireless-expansion-extender">Wireless expansion extender</a></p><p>One board per end of a radio link carrying seven digital channels, based on the MDBT42Q nRF52832 module, for use with your own firmware.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/wireless-series-master" aria-label="Open the Wireless series — Smoothieboard-side “Master guide"><img src="https://assets.smoothieware.org/images/extensions/wireless-series-master/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/wireless-series-master">Wireless series — Smoothieboard-side “Master</a></p><p>A radio controller board with an ATSAMD21 microcontroller and nRF24L01+ module on a Gadgeteer socket, for remote input and output with your own firmware.</p></td>
  </tr>
</tbody>
<tbody aria-labelledby="displays-controls-and-accessories">
  <tr class="extension-board-category"><th id="displays-controls-and-accessories" colspan="2" scope="rowgroup">Displays, controls and accessories</th></tr>
  <tr>
    <td><a href="/extensions/sixteen-key-keypad" aria-label="Open the 16-key keypad guide"><img src="https://assets.smoothieware.org/images/extensions/sixteen-key-keypad/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/sixteen-key-keypad">16-key keypad</a></p><p>A four by four keypad read over I2C.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/led-matrix-8x8" aria-label="Open the 8x8 LED matrix guide"><img src="https://assets.smoothieware.org/images/extensions/led-matrix-8x8/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/led-matrix-8x8">8x8 LED matrix</a></p><p>Shows small pictures on 64 red LEDs.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/button-boards" aria-label="Open the Button boards guide"><img src="https://assets.smoothieware.org/images/extensions/button-boards/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/button-boards">Button boards</a></p><p>Presents seven mechanical momentary buttons to a Gadgeteer host socket.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/buzzer-breakout" aria-label="Open the Buzzer breakout guide"><img src="https://assets.smoothieware.org/images/extensions/buzzer-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/buzzer-breakout">Buzzer breakout</a></p><p>A 5 V active buzzer with a MOSFET driver, a Gadgeteer input and chain socket, and an alternative three-pin input.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/camera-trigger-board" aria-label="Open the Camera trigger board guide"><img src="https://assets.smoothieware.org/images/extensions/camera-trigger-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/camera-trigger-board">Camera trigger board</a></p><p>Isolated focus and shutter contacts for a compatible camera remote input.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/character-lcd-display" aria-label="Open the Character LCD display guide"><img src="https://assets.smoothieware.org/images/extensions/character-lcd-display/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/character-lcd-display">Character LCD display</a></p><p>A two-line text display driven over I2C.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/debug-probe" aria-label="Open the Debug Probe (Black Magic Probe clone) guide"><img src="https://assets.smoothieware.org/images/extensions/debug-probe/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/debug-probe">Debug Probe (Black Magic Probe clone)</a></p><p>A USB debug probe that connects a development computer to the controller’s SWD/JTAG interface.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-dip-switch-board" aria-label="Open the DIP-switch and debounced-input board guide"><img src="https://assets.smoothieware.org/images/extensions/historical-dip-switch-board/directory-preview.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-dip-switch-board">DIP-switch and debounced-input board</a></p><p>Four onboard DIP switches and three conditioned external inputs provide seven digital states for V2.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/rotary-encoder-handwheel-interface" aria-label="Open the Handwheel encoder interface guide"><img src="https://assets.smoothieware.org/images/extensions/rotary-encoder-handwheel-interface/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/rotary-encoder-handwheel-interface">Handwheel encoder interface</a></p><p>Connects a 5 V jogging handwheel or encoder to the controller.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-seven-led-breakout" aria-label="Open the Seven-LED GPIO board guide"><img src="https://assets.smoothieware.org/images/extensions/historical-seven-led-breakout/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-seven-led-breakout">Seven-LED GPIO board</a></p><p>Seven indicators connect host GPIOs through1 kΩ resistors to LED anodes, with cathodes at ground.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/glcd-breakout" aria-label="Open the GLCD breakout guide"><img src="https://assets.smoothieware.org/images/extensions/glcd-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/glcd-breakout">GLCD breakout</a></p><p>This adapter interfaces a RepRapDiscount-style ST7920 graphic panel, encoder, buttons, buzzer and SD connection.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/led-bar-8" aria-label="Open the LED bar, 8 lamps guide"><img src="https://assets.smoothieware.org/images/extensions/led-bar-8/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/led-bar-8">LED bar, 8 lamps</a></p><p>Eight indicator LEDs switched by controller pins.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/led-breakout" aria-label="Open the LED breakout guide"><img src="https://assets.smoothieware.org/images/extensions/led-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/led-breakout">LED breakout</a></p><p>Seven low-current indicators make GPIO activity visible for bench debugging.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-ledsimple" aria-label="Open the LedSimple guide"><img src="https://assets.smoothieware.org/images/extensions/historical-ledsimple/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-ledsimple">LedSimple</a></p><p>This is a seven-channel GPIO indicator board: each host signal lights its corresponding LED through a resistor.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/linear-potentiometer-board" aria-label="Open the Linear potentiometer board guide"><img src="https://assets.smoothieware.org/images/extensions/linear-potentiometer-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/linear-potentiometer-board">Linear potentiometer board</a></p><p>A slider read on an analog input.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/rgb-led-board" aria-label="Open the RGB LED board guide"><img src="https://assets.smoothieware.org/images/extensions/rgb-led-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/rgb-led-board">RGB LED board</a></p><p>Four colour LEDs mixed by three PWM outputs.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/rotary-potentiometer-board" aria-label="Open the Rotary potentiometer board guide"><img src="https://assets.smoothieware.org/images/extensions/rotary-potentiometer-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/rotary-potentiometer-board">Rotary potentiometer board</a></p><p>A knob read on an analog input.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/sd-audio-player" aria-label="Open the SD audio player guide"><img src="https://assets.smoothieware.org/images/extensions/sd-audio-player/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/sd-audio-player">SD audio player</a></p><p>Plays sound files from a microSD card.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/sd-card-breakout" aria-label="Open the SD card breakout guide"><img src="https://assets.smoothieware.org/images/extensions/sd-card-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/sd-card-breakout">SD card breakout</a></p><p>A microSD socket on a Gadgeteer SPI connector, with card detect, an output buffer and a configurable chain socket.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/joystick-breakout" aria-label="Open the Thumb joystick breakout guide"><img src="https://assets.smoothieware.org/images/extensions/joystick-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/joystick-breakout">Thumb joystick breakout</a></p><p>A two-axis thumb stick with a push button.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/universal-panel-adapter" aria-label="Open the Universal panel adapter guide"><img src="https://assets.smoothieware.org/images/extensions/universal-panel-adapter/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/universal-panel-adapter">Universal panel adapter</a></p><p>Connects legacy LCD and encoder panels through a local ATmega328P.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/wii-nunchuck-adapter" aria-label="Open the Wii Nunchuck adapter guide"><img src="https://assets.smoothieware.org/images/extensions/wii-nunchuck-adapter/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/wii-nunchuck-adapter">Wii Nunchuck adapter</a></p><p>Plugs a Nunchuk controller into an I2C socket.</p></td>
  </tr>
</tbody>
<tbody aria-labelledby="host-adapters-and-prototyping">
  <tr class="extension-board-category"><th id="host-adapters-and-prototyping" colspan="2" scope="rowgroup">Host adapters and prototyping</th></tr>
  <tr>
    <td><a href="/extensions/arduino-adapter" aria-label="Open the Arduino adapter guide"><img src="https://assets.smoothieware.org/images/extensions/arduino-adapter/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/arduino-adapter">Arduino adapter</a></p><p>A carrier that connects an Arduino Uno-format shield to five Gadgeteer sockets of a controller, with software-configured signal direction and two Qwiic ports.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/arduino-expansion-shield" aria-label="Open the Arduino expansion shield guide"><img src="https://assets.smoothieware.org/images/extensions/arduino-expansion-shield/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/arduino-expansion-shield">Arduino expansion shield</a></p><p>A shield that gives an Arduino Due six Gadgeteer sockets and a Qwiic port, with switched signals and current-limited supply rails.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/beaglebone-breakout" aria-label="Open the BeagleBone breakout guide"><img src="https://assets.smoothieware.org/images/extensions/beaglebone-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/beaglebone-breakout">BeagleBone breakout</a></p><p>A buffered 3.3 V UART interface between a Gadgeteer U socket and the BeagleBone Black P9 header.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/breadboard-board" aria-label="Open the Breadboard board guide"><img src="https://assets.smoothieware.org/images/extensions/breadboard-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/breadboard-board">Breadboard board</a></p><p>This board exposes seven Gadgeteer GPIO contacts and protected supply rails on a breadboard-friendly eleven-contact header.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-breakoutpins" aria-label="Open the BreakoutPins guide"><img src="https://assets.smoothieware.org/images/extensions/historical-breakoutpins/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-breakoutpins">BreakoutPins</a></p><p>This is a passive one-to-one ten-contact breakout and daisy-chain board.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-breakoutterm" aria-label="Open the BreakoutTerm guide"><img src="https://assets.smoothieware.org/images/extensions/historical-breakoutterm/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-breakoutterm">BreakoutTerm</a></p><p>This passive breakout moves a ten-contact host interface to a screw-terminal row and repeats it on another host connector.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/chip-breakout-board" aria-label="Open the Chip Breakout Board (C.H.I.P) guide"><img src="https://assets.smoothieware.org/images/extensions/chip-breakout-board/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/chip-breakout-board">Chip Breakout Board (C.H.I.P)</a></p><p>Connects a C.H.I.P. single-board computer to Smoothieboard over UART and provides a power path.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-chip-dip-computer-carrier" aria-label="Open the C.H.I.P. DIP computer carrier guide"><img src="https://assets.smoothieware.org/images/extensions/historical-chip-dip-computer-carrier/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-chip-dip-computer-carrier">C.H.I.P. DIP computer carrier</a></p><p>Companion-computer carrier for a C.H.I.P. Linux computer and the older Smoothieboard2 interface, with a regulator, serial indicators and two grounded pushbuttons.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/cpld-adapter" aria-label="Open the CPLD adapter guide"><img src="https://assets.smoothieware.org/images/extensions/cpld-adapter/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/cpld-adapter">CPLD adapter</a></p><p>A MachXO2 CPLD between controller STEP/DIR/ENABLE signals and a 5 V logic receiver.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/d-sub-input-adapter" aria-label="Open the D-sub input adapter guide"><img src="https://assets.smoothieware.org/images/extensions/d-sub-input-adapter/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/d-sub-input-adapter">D-sub input adapter</a></p><p>The controller end of a DE-9 extension for a Gadgeteer socket: seven signals, 5 V and ground onto a DE-9 cable.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/d-sub-output-adapter" aria-label="Open the D-sub output adapter guide"><img src="https://assets.smoothieware.org/images/extensions/d-sub-output-adapter/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/d-sub-output-adapter">D-sub output adapter</a></p><p>The remote end of a DE-9 extension for a Gadgeteer socket: seven signals and 5 V in, a socket and a locally made 3.3 V out.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-dual-digital-potentiometer" aria-label="Open the Dual-device I2C digital potentiometer guide"><img src="https://assets.smoothieware.org/images/extensions/historical-dual-digital-potentiometer/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-dual-digital-potentiometer">Dual-device I2C digital potentiometer</a></p><p>Two MCP44X1-family devices expose four wiper outputs each.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/esp32-devkit-expansion-host" aria-label="Open the ESP32 DevKit expansion host guide"><img src="https://assets.smoothieware.org/images/extensions/esp32-devkit-expansion-host/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/esp32-devkit-expansion-host">ESP32 DevKit expansion host</a></p><p>A carrier that gives an ESP32-DevKitC-32E five Gadgeteer sockets and an I²C connector, with series resistors and ESD protection.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-five-port-header-adapter" aria-label="Open the Five-port expansion header adapter guide"><img src="https://assets.smoothieware.org/images/extensions/historical-five-port-header-adapter/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-five-port-header-adapter">Five-port expansion header adapter</a></p><p>This passive carrier converts five ten-contact Gadgeteer ports into seven-signal2.54 mm socket rows and shared power breakouts.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/intel-edison-breakout" aria-label="Open the Intel Edison breakout guide"><img src="https://assets.smoothieware.org/images/extensions/intel-edison-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/intel-edison-breakout">Intel Edison breakout</a></p><p>A carrier for the Intel Edison module with its own regulator, a translated serial link to a controller and a USB Micro-B port.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/papilio-adapter" aria-label="Open the Papilio adapter guide"><img src="https://assets.smoothieware.org/images/extensions/papilio-adapter/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/papilio-adapter">Papilio adapter</a></p><p>A passive adapter from a Gadgeteer socket to the eight-signal Papilio FPGA wing header, with 470 ohm series resistors.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/parallel-port-breakout" aria-label="Open the Parallel-port bench test jig guide"><img src="https://assets.smoothieware.org/images/extensions/parallel-port-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/parallel-port-breakout">Parallel-port bench test jig</a></p><p>A bench fixture with digital isolators for exercising twelve parallel-port outputs and five inputs against a dummy DB25.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/perma-proto-breadboard" aria-label="Open the Perma-proto breadboard guide"><img src="https://assets.smoothieware.org/images/extensions/perma-proto-breadboard/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/perma-proto-breadboard">Perma-proto breadboard</a></p><p>Use this passive board to solder a low-voltage prototype on existing Smoothieboard pins, with power lamps and a second connector you wire yourself.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/tm1638-spindle-panel" aria-label="Open the TM1638 spindle panel guide"><img src="/images/extensions/tm1638-spindle-panel/tm1638-spindle-panel-diagram.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/tm1638-spindle-panel">TM1638 spindle panel</a></p><p>An eight-digit display and eight-key Gadgeteer operator panel for the Smoothieware V2 electronic leadscrew.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/raspberry-pi-expansion-hat" aria-label="Open the Raspberry Pi 40-pin expansion HAT guide"><img src="https://assets.smoothieware.org/images/extensions/raspberry-pi-expansion-hat/guides/raspberry-pi-hat-abstract.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/raspberry-pi-expansion-hat">Raspberry Pi 40-pin expansion HAT</a></p><p>A Raspberry Pi 40-pin HAT with five Gadgeteer sockets and a Qwiic port, with series resistors and ESD protection on every GPIO.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/raspberry-pi-zero-breakout" aria-label="Open the Raspberry Pi Zero breakout guide"><img src="https://assets.smoothieware.org/images/extensions/raspberry-pi-zero-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/raspberry-pi-zero-breakout">Raspberry Pi Zero breakout</a></p><p>A Raspberry Pi Zero carrier with a buffered serial link to a controller, a power input and a supply selector.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-raspberry-pi-zero-ethernet" aria-label="Open the Raspberry Pi Zero carrier with Ethernet guide"><img src="https://assets.smoothieware.org/images/extensions/historical-raspberry-pi-zero-ethernet/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-raspberry-pi-zero-ethernet">Raspberry Pi Zero carrier with Ethernet</a></p><p>This companion-computer carrier adds an ENC28J60-I/ML SPI Ethernet controller to a Raspberry Pi Zero interface.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/historical-raspberry-pi-zero-interface" aria-label="Open the Raspberry Pi Zero carrier interface guide"><img src="https://assets.smoothieware.org/images/extensions/historical-raspberry-pi-zero-interface/directory-board-render.png" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-raspberry-pi-zero-interface">Raspberry Pi Zero carrier interface</a></p><p>This carrier connects a Pi Zero’s GPIO/UART to an earlier Smoothieboard2 host connector and provides a regulator and serial indicator circuitry.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/raw-pins-breakout" aria-label="Open the Raw pins breakout guide"><img src="https://assets.smoothieware.org/images/extensions/raw-pins-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/raw-pins-breakout">Raw pins breakout</a></p><p>Passive ten-contact Gadgeteer breakout for compatible low-voltage signals.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/raw-pins-screw-terminal-breakout" aria-label="Open the Raw pins screw terminal breakout guide"><img src="https://assets.smoothieware.org/images/extensions/raw-pins-screw-terminal-breakout/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/raw-pins-screw-terminal-breakout">Raw pins screw terminal breakout</a></p><p>Exposes low-voltage signal, rail and ground contacts at screw terminals, with a downstream chain port.</p></td>
  </tr>
  <tr>
    <td><a href="/extensions/teensy-expansion-host" aria-label="Open the Teensy 4.1 expansion host guide"><img src="https://assets.smoothieware.org/images/extensions/teensy-expansion-host/directory-board-render.webp" alt="" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/teensy-expansion-host">Teensy 4.1 expansion host</a></p><p>A carrier that gives a Teensy 4.1 six Gadgeteer sockets and an I²C connector, with series resistors and ESD protection.</p></td>
  </tr>
</tbody>
</table>
</div>
