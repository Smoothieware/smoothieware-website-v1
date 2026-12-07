---
layout: default
title: "Extension boards and historical designs"
permalink: /extension-boards
---

{::nomarkdown}
<span id="extension-boards-and-historical-designs"></span>
{:/nomarkdown}

## Find a board

Start with what you need to connect. If you are wiring limit switches or a probe, see [Endstops](/endstops) or [Z Probe](/zprobe) for the firmware setup. For a mill spindle, start with [Spindle Control](/spindle-module). To choose between the three Bouni spindle control boards, see the [spindle board comparison](/extensions/spindle-control-breakouts).

[Return to the documentation homepage](/#extension-boards)

<a id="historical-and-related-source-records"></a>

The table also has older designs. Check the connector, pinout and voltages on the board’s page before using an older board in place of another. Each guide links to the original design files.

<div class="extension-board-directory">
<table aria-label="Extension boards by function">
<colgroup><col class="extension-board-preview"><col class="extension-board-preview"><col></colgroup>
<thead><tr><th scope="col">Top view</th><th scope="col">3D view</th><th scope="col">Board</th></tr></thead>
<tbody aria-labelledby="motor-and-motion-control">
  <tr class="extension-board-category"><th id="motor-and-motion-control" colspan="3" scope="rowgroup">Motor and motion control</th></tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/three-channel-a5984-stepper-driver" aria-label="Open the Three-channel A5984 stepper driver board guide (top view)"><img src="/images/extensions/three-channel-a5984-stepper-driver/directory-top-703d0298.webp" alt="Three-channel A5984 stepper driver, top view" width="347" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/three-channel-a5984-stepper-driver" aria-label="Open the Three-channel A5984 stepper driver board guide (3D view)"><img src="/images/extensions/three-channel-a5984-stepper-driver/directory-3d-09da5d5a.webp" alt="Three-channel A5984 stepper driver, 3D view" width="532" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/three-channel-a5984-stepper-driver">Three-channel A5984 stepper driver board</a></p><p>Drives three bipolar stepper motors from STEP and DIR, with individual current adjustment and a separate DC motor supply.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/advanced-h-bridge-encoder-board" aria-label="Open the Advanced H-bridge encoder board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/advanced-h-bridge-encoder-board/directory-top-5fbd4fc9.webp" alt="Advanced H-bridge encoder board, top view" width="640" height="458" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/advanced-h-bridge-encoder-board" aria-label="Open the Advanced H-bridge encoder board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/advanced-h-bridge-encoder-board/directory-3d-dedd53a8.webp" alt="Advanced H-bridge encoder board, 3D view" width="640" height="475" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/advanced-h-bridge-encoder-board">Advanced H-bridge encoder board</a></p><p>A brushed DC motor controller combining a VNH5019A-E H-bridge, quadrature encoder inputs and current monitoring.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/basic-h-bridge-board" aria-label="Open the Basic H-bridge board guide (top view)"><img src="/images/extensions/basic-h-bridge-board/directory-top-0bbdc610.webp" alt="Basic H-bridge board, top view" width="542" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/basic-h-bridge-board" aria-label="Open the Basic H-bridge board guide (3D view)"><img src="/images/extensions/basic-h-bridge-board/directory-3d-2c457544.webp" alt="Basic H-bridge board, 3D view" width="640" height="514" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/basic-h-bridge-board">Basic H-bridge board</a></p><p>CAD-checked prototype for one small brushed DC motor, with speed and direction control, isolated chain links and selectable fan power.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/analog-spindle-control-breakout" aria-label="Open the Analog spindle control breakout (Bouni) guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/analog-spindle-control-breakout/directory-top-47012d31.webp" alt="Analog spindle control breakout (Bouni), top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/analog-spindle-control-breakout" aria-label="Open the Analog spindle control breakout (Bouni) guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/analog-spindle-control-breakout/directory-3d-d09d369b.webp" alt="Analog spindle control breakout (Bouni), 3D view" width="599" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/analog-spindle-control-breakout">Analog spindle control breakout (Bouni)</a></p><p>Converts a controller PWM signal into an analog speed command and provides separate run control.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/external-step-dir-signal-breakout" aria-label="Open the External STEP/DIR breakout with indicators guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/external-step-dir-signal-breakout/directory-top-4449b172.webp" alt="External STEP/DIR breakout with indicators, top view" width="640" height="367" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/external-step-dir-signal-breakout" aria-label="Open the External STEP/DIR breakout with indicators guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/external-step-dir-signal-breakout/directory-3d-1223ae33.webp" alt="External STEP/DIR breakout with indicators, 3D view" width="640" height="440" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/external-step-dir-signal-breakout">External STEP/DIR breakout with indicators</a></p><p>Routes three sets of external drive signals and shows both host supplies and the shared enable level.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-external-stepper-signal-breakout" aria-label="Open the External STEP/DIR signal breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-external-stepper-signal-breakout/directory-top-0d34417c.webp" alt="External STEP/DIR signal breakout, top view" width="640" height="243" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-external-stepper-signal-breakout" aria-label="Open the External STEP/DIR signal breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-external-stepper-signal-breakout/directory-3d-d7cce57a.webp" alt="External STEP/DIR signal breakout, 3D view" width="640" height="478" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-external-stepper-signal-breakout">External STEP/DIR signal breakout</a></p><p>This passive board redistributes one V2 control header into three external-drive command connectors.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/leadshine-like-external-servo-drivers" aria-label="Open the Leadshine-like external servo drivers guide (top view)"><img src="/images/extensions/leadshine-like-external-servo-drivers/servo-foc-diagram.png" alt="Leadshine-like external servo drivers, top view" width="600" height="400" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/leadshine-like-external-servo-drivers" aria-label="Open the Leadshine-like external servo drivers guide (3D view)"><img src="/images/extensions/leadshine-like-external-servo-drivers/populated-isometric.png" alt="Leadshine-like external servo drivers, 3D view" width="640" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/leadshine-like-external-servo-drivers">Leadshine-like external servo drivers</a></p><p>A complete three-phase servo drive, rather than a simple adapter for a commercial Leadshine drive.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/leadshine-like-external-stepper-drivers" aria-label="Open the Leadshine-like external stepper drivers guide (top view)"><img src="/images/extensions/leadshine-like-external-stepper-drivers/directory-top-d6db4ce6.webp" alt="Leadshine-like external stepper drivers, top view" width="549" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/leadshine-like-external-stepper-drivers" aria-label="Open the Leadshine-like external stepper drivers guide (3D view)"><img src="/images/extensions/leadshine-like-external-stepper-drivers/directory-3d-2b044b74.webp" alt="Leadshine-like external stepper drivers, 3D view" width="640" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/leadshine-like-external-stepper-drivers">Leadshine-like external stepper drivers</a></p><p>An external TMC2590 stepper power stage with isolated command and configuration signals.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/multi-motor-single-axis-splitter" aria-label="Open the Multi-motor single-axis splitter guide (top view)"><img src="/images/extensions/multi-motor-single-axis-splitter/directory-top-ed211bfd.webp" alt="Multi-motor single-axis splitter, top view" width="430" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/multi-motor-single-axis-splitter" aria-label="Open the Multi-motor single-axis splitter guide (3D view)"><img src="/images/extensions/multi-motor-single-axis-splitter/directory-3d-15159ca3.webp" alt="Multi-motor single-axis splitter, 3D view" width="580" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/multi-motor-single-axis-splitter">Multi-motor single-axis splitter</a></p><p>Drives up to four external stepper drives from one axis, with a separate step enable for each motor. Not yet built or tested.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-multi-motor-single-axis-splitter" aria-label="Open the Multi-motor single-axis command splitter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-multi-motor-single-axis-splitter/directory-top-c0ecb068.webp" alt="Multi-motor single-axis command splitter, top view" width="463" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-multi-motor-single-axis-splitter" aria-label="Open the Multi-motor single-axis command splitter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-multi-motor-single-axis-splitter/directory-3d-0b0c582c.webp" alt="Multi-motor single-axis command splitter, 3D view" width="596" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-multi-motor-single-axis-splitter">Multi-motor single-axis command splitter</a></p><p>This logic board gates one shared STEP stream separately to four motor-driver channels while sharing buffered DIR and ENABLE.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/pololu-driver-breakout-board" aria-label="Open the Pololu driver breakout board guide (top view)"><img src="/images/extensions/pololu-driver-breakout-board/directory-top-65b938d4.webp" alt="Pololu driver breakout board, top view" width="640" height="292" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/pololu-driver-breakout-board" aria-label="Open the Pololu driver breakout board guide (3D view)"><img src="/images/extensions/pololu-driver-breakout-board/directory-3d-c00c6dc2.webp" alt="Pololu driver breakout board, 3D view" width="640" height="403" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/pololu-driver-breakout-board">Pololu driver breakout board</a></p><p>This carrier board accepts three genuine Pololu 2128 A4988 Black Edition stepper modules, each with STEP/DIR and one shared active-low ENABLE.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/position-feedback-board" aria-label="Open the Position feedback board guide (top view)"><img src="/images/extensions/position-feedback-board/directory-top-81a88faa.webp" alt="Position feedback board, top view" width="640" height="401" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/position-feedback-board" aria-label="Open the Position feedback board guide (3D view)"><img src="/images/extensions/position-feedback-board/directory-3d-bdb74f8f.webp" alt="Position feedback board, 3D view" width="640" height="452" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/position-feedback-board">Position feedback board</a></p><p>Counts a differential incremental ABZ encoder with an AM26LV32 receiver and LS7366R SPI counter.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/servo-control" aria-label="Open the Servo control guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/servo-control/directory-top-ce1719a2.webp" alt="Servo control, top view" width="582" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/servo-control" aria-label="Open the Servo control guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/servo-control/directory-3d-80342ef7.webp" alt="Servo control, 3D view" width="640" height="504" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/servo-control">Servo control</a></p><p>A TMC4671 field-oriented motor-control interface for a separate external power stage and motor feedback loop.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-six-axis-breakout" aria-label="Open the Historical six-axis interface board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-six-axis-breakout/directory-top-30fb6d40.webp" alt="Historical six-axis interface board, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-six-axis-breakout" aria-label="Open the Historical six-axis interface board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-six-axis-breakout/directory-3d-493bbe27.webp" alt="Historical six-axis interface board, 3D view" width="628" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-six-axis-breakout">Historical six-axis interface board</a></p><p>This large V2 interface combines six external STEP/DIR channels, shared enable, ABC min/max endstops, four small-FET PWM outputs, UART0, an ordinary E-stop input and a 40-contact harness connector.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/stepper-driver-breakout-allegro" aria-label="Open the Stepper motor driver breakout board (Allegro A5984) guide (top view)"><img src="/images/extensions/stepper-driver-breakout-allegro/directory-top-8c12f8a0.webp" alt="Allegro stepper driver breakout, top view" width="483" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/stepper-driver-breakout-allegro" aria-label="Open the Stepper motor driver breakout board (Allegro A5984) guide (3D view)"><img src="/images/extensions/stepper-driver-breakout-allegro/directory-3d-e5ae6acb.webp" alt="Allegro stepper driver breakout, 3D view" width="609" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/stepper-driver-breakout-allegro">Stepper motor driver breakout board (Allegro A5984)</a></p><p>Adds one A5984 bipolar stepper-driver channel.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/stepper-driver-breakout-trinamic" aria-label="Open the Stepper motor driver breakout board (Trinamic TMC2660) guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/stepper-driver-breakout-trinamic/directory-top-dd3a1af2.webp" alt="Stepper motor driver breakout board (Trinamic TMC2660), top view" width="462" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/stepper-driver-breakout-trinamic" aria-label="Open the Stepper motor driver breakout board (Trinamic TMC2660) guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/stepper-driver-breakout-trinamic/directory-3d-7cf22651.webp" alt="Stepper motor driver breakout board (Trinamic TMC2660), 3D view" width="599" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/stepper-driver-breakout-trinamic">Stepper motor driver breakout board (Trinamic TMC2660)</a></p><p>Adds one bipolar TMC2660 stepper channel controlled by STEP/DIR and SPI.</p></td>
  </tr>
  </tbody>
<tbody aria-labelledby="sensors-and-inputs">
  <tr class="extension-board-category"><th id="sensors-and-inputs" colspan="3" scope="rowgroup">Sensors and inputs</th></tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/three-axis-accelerometer" aria-label="Open the 3-axis accelerometer guide (top view)"><img src="/images/extensions/three-axis-accelerometer/directory-top-53ed09b2.webp" alt="Three-axis accelerometer, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/three-axis-accelerometer" aria-label="Open the 3-axis accelerometer guide (3D view)"><img src="/images/extensions/three-axis-accelerometer/directory-3d-88c25b77.webp" alt="Three-axis accelerometer, 3D view" width="599" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/three-axis-accelerometer">3-axis accelerometer</a></p><p>Measures tilt, taps and vibration over I2C.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/nine-axis-imu" aria-label="Open the 9-axis IMU guide (top view)"><img src="/images/extensions/nine-axis-imu/directory-top-103f0be8.webp" alt="Nine-axis IMU, top view" width="640" height="481" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/nine-axis-imu" aria-label="Open the 9-axis IMU guide (3D view)"><img src="/images/extensions/nine-axis-imu/directory-3d-e8a488e2.webp" alt="Nine-axis IMU, 3D view" width="640" height="508" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/nine-axis-imu">9-axis IMU</a></p><p>Reports orientation from an accelerometer, gyroscope and magnetometer over I2C.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/acs712-current-sensor" aria-label="Open the ACS712 current sensor guide (top view)"><img src="/images/extensions/acs712-current-sensor/directory-top-4305b934.webp" alt="ACS712 current sensor, top view" width="640" height="513" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/acs712-current-sensor" aria-label="Open the ACS712 current sensor guide (3D view)"><img src="/images/extensions/acs712-current-sensor/directory-3d-8ef2e96c.webp" alt="ACS712 current sensor, 3D view" width="640" height="492" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/acs712-current-sensor">ACS712 current sensor</a></p><p>Measures current in a low-voltage DC wire, isolated from the controller.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/bltouch-like-probe" aria-label="Open the BLtouch-like probe guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/bltouch-like-probe/directory-top-0388df3a.webp" alt="BLtouch-like probe, top view" width="640" height="474" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/bltouch-like-probe" aria-label="Open the BLtouch-like probe guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/bltouch-like-probe/directory-3d-b8616646.webp" alt="BLtouch-like probe, 3D view" width="640" height="485" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/bltouch-like-probe">BLtouch-like probe</a></p><p>A deployable probe that uses a local microcontroller and solenoid to provide BLTouch-like control and trigger behavior.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/bounce-stop-debouncer" aria-label="Open the Bounce Stop debouncer guide (top view)"><img src="/images/extensions/bounce-stop-debouncer/directory-top-de624667.webp" alt="Bounce Stop debouncer, top view" width="820" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/bounce-stop-debouncer" aria-label="Open the Bounce Stop debouncer guide (3D view)"><img src="/images/extensions/bounce-stop-debouncer/directory-3d-5fb10815.webp" alt="Bounce Stop debouncer, 3D view" width="672" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/bounce-stop-debouncer">Bounce Stop debouncer</a></p><p>Debounces eight switch, button or 5 to 24&nbsp;V sensor inputs in hardware, with a light per input. Not yet built or tested.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-bounce-stop" aria-label="Open the BounceStop hardware debounce guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-bounce-stop/directory-top-e1984543.webp" alt="BounceStop hardware debounce, top view" width="593" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-bounce-stop" aria-label="Open the BounceStop hardware debounce guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-bounce-stop/directory-3d-39ec59b7.webp" alt="BounceStop hardware debounce, 3D view" width="634" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-bounce-stop">BounceStop hardware debounce</a></p><p>A MAX6818EAP+ conditions eight noisy switch inputs in hardware.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture extension-board-none">Not designed yet</td>
    <td class="extension-board-picture extension-board-none">Not designed yet</td>
    <td><p class="extension-board-name"><a href="/extensions/carvera-wireless-probe-interface">Carvera wireless-probe interface</a></p><p>Interface between a Makera Carvera wireless Z probe receiver and Smoothieboard V2. Do not wire it to a machine.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/endstop-inputs-basic" aria-label="Open the Endstop inputs (basic) guide (top view)"><img src="/images/extensions/endstop-inputs-basic/directory-top-d4947c20.webp" alt="Endstop inputs (basic), top view" width="640" height="309" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/endstop-inputs-basic" aria-label="Open the Endstop inputs (basic) guide (3D view)"><img src="/images/extensions/endstop-inputs-basic/directory-3d-e853503f.webp" alt="Endstop inputs (basic), 3D view" width="640" height="498" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/endstop-inputs-basic">Endstop inputs (basic)</a></p><p>Connects seven switches to one controller cable, each with its own light and filter.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/endstop-and-probe-inputs-advanced" aria-label="Open the Endstop and probe inputs (advanced) guide (top view)"><img src="/images/extensions/endstop-and-probe-inputs-advanced/directory-top-ecb5967c.webp" alt="Endstop and probe inputs (advanced), top view" width="640" height="174" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/endstop-and-probe-inputs-advanced" aria-label="Open the Endstop and probe inputs (advanced) guide (3D view)"><img src="/images/extensions/endstop-and-probe-inputs-advanced/directory-3d-c373b4e0.webp" alt="Endstop and probe inputs (advanced), 3D view" width="640" height="347" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/endstop-and-probe-inputs-advanced">Endstop and probe inputs (advanced)</a></p><p>This board brings six ordinary endstop inputs and a separate positive-voltage probe input to one Gadgeteer connector.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/filament-encoder-board" aria-label="Open the Filament encoder board guide (top view)"><img src="/images/extensions/filament-encoder-board/directory-top-9306fdf9.webp" alt="Filament encoder board, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/filament-encoder-board" aria-label="Open the Filament encoder board guide (3D view)"><img src="/images/extensions/filament-encoder-board/directory-3d-9dfe6c2b.webp" alt="Filament encoder board, 3D view" width="610" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/filament-encoder-board">Filament encoder board</a></p><p>A magnetic-encoder interface for monitoring filament motion.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/filament-progress-sensor" aria-label="Open the Filament progress sensor guide (top view)"><img src="/images/extensions/filament-progress-sensor/directory-top-6367e68e.webp" alt="Filament progress sensor, top view" width="596" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/filament-progress-sensor" aria-label="Open the Filament progress sensor guide (3D view)"><img src="/images/extensions/filament-progress-sensor/directory-3d-95c86341.webp" alt="Filament progress sensor, 3D view" width="601" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/filament-progress-sensor">Filament progress sensor</a></p><p>An optical filament-motion sensor observes the surface of moving filament without a contact encoder wheel.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/fsr-breakout-board" aria-label="Open the FSR breakout board guide (top view)"><img src="/images/extensions/fsr-breakout-board/directory-top-4944aa45.webp" alt="FSR breakout board, top view" width="640" height="513" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/fsr-breakout-board" aria-label="Open the FSR breakout board guide (3D view)"><img src="/images/extensions/fsr-breakout-board/directory-3d-242641e1.webp" alt="FSR breakout board, 3D view" width="640" height="493" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/fsr-breakout-board">FSR breakout board</a></p><p>This board turns three force-sensitive resistors into one digital contact/probe indication.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/hall-effect-sensor-board" aria-label="Open the Hall effect sensor board guide (top view)"><img src="/images/extensions/hall-effect-sensor-board/directory-top-6f877393.webp" alt="Hall effect sensor board, top view" width="640" height="497" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/hall-effect-sensor-board" aria-label="Open the Hall effect sensor board guide (3D view)"><img src="/images/extensions/hall-effect-sensor-board/directory-3d-8cfb470a.webp" alt="Hall effect sensor board, 3D view" width="623" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/hall-effect-sensor-board">Hall effect sensor board</a></p><p>Turns the field of a nearby magnet into an analog voltage.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/hall-endstop-breakout" aria-label="Open the Hall endstop breakout guide (top view)"><img src="/images/extensions/hall-endstop-breakout/directory-top-bd0b6d12.webp" alt="Hall endstop breakout, top view" width="569" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/hall-endstop-breakout" aria-label="Open the Hall endstop breakout guide (3D view)"><img src="/images/extensions/hall-endstop-breakout/directory-3d-b647b6d1.webp" alt="Hall endstop breakout, 3D view" width="622" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/hall-endstop-breakout">Hall endstop breakout</a></p><p>A magnetic endstop using a DRV5033AJ omnipolar Hall sensor and transistor interface for a host-biased digital output.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/hx711-load-cell-amplifier" aria-label="Open the HX711 load-cell amplifier guide (top view)"><img src="/images/extensions/hx711-load-cell-amplifier/directory-top-ca333025.webp" alt="HX711 load cell amplifier, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/hx711-load-cell-amplifier" aria-label="Open the HX711 load-cell amplifier guide (3D view)"><img src="/images/extensions/hx711-load-cell-amplifier/directory-3d-45209d66.webp" alt="HX711 load cell amplifier, 3D view" width="601" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/hx711-load-cell-amplifier">HX711 load-cell amplifier</a></p><p>An AVIA HX711 measures a resistive Wheatstone-bridge load cell and reports signed 24-bit conversions over a dedicated data/clock interface.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/inductive-proximity-sensor-adapter" aria-label="Open the Inductive Proximity Sensor Adapter (level shifter) guide (top view)"><img src="/images/extensions/inductive-proximity-sensor-adapter/directory-top-ba9b39f3.webp" alt="Inductive Proximity Sensor Adapter (level shifter), top view" width="735" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/inductive-proximity-sensor-adapter" aria-label="Open the Inductive Proximity Sensor Adapter (level shifter) guide (3D view)"><img src="/images/extensions/inductive-proximity-sensor-adapter/directory-3d-d20a6bc7.webp" alt="Inductive Proximity Sensor Adapter (level shifter), 3D view" width="709" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/inductive-proximity-sensor-adapter">Inductive Proximity Sensor Adapter (level shifter)</a></p><p>Connects a 6 to 36 V inductive proximity sensor (NPN, PNP, two-wire or four-wire) to an endstop or probe input through optocouplers; Gadgeteer socket with chaining, 3-pin header for Smoothieboard V1.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/input-protector" aria-label="Open the Input protector guide (top view)"><img src="/images/extensions/input-protector/directory-top-e5640412.webp" alt="Input protector, top view" width="609" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/input-protector" aria-label="Open the Input protector guide (3D view)"><img src="/images/extensions/input-protector/directory-3d-34cea42a.webp" alt="Input protector, 3D view" width="640" height="502" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/input-protector">Input protector</a></p><p>An isolated input for endstop, probe and kill signals: a 9 to 36&nbsp;V industrial input and an isolated socket that powers and isolates the other sensor boards, with one open-collector signal to the controller and a chain socket for more boards.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/infrared-remote-receiver" aria-label="Open the IR remote receiver guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/infrared-remote-receiver/directory-top-a791e554.webp" alt="IR remote receiver, top view" width="577" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/infrared-remote-receiver" aria-label="Open the IR remote receiver guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/infrared-remote-receiver/directory-3d-19be72bf.webp" alt="IR remote receiver, 3D view" width="640" height="514" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/infrared-remote-receiver">IR remote receiver</a></p><p>Receives signals from an infrared remote control.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/laser-barrier-board" aria-label="Open the Laser barrier board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/laser-barrier-board/directory-top-9c9f75ea.webp" alt="Laser barrier board, top view" width="640" height="507" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/laser-barrier-board" aria-label="Open the Laser barrier board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/laser-barrier-board/directory-3d-f34ffea6.webp" alt="Laser barrier board, 3D view" width="640" height="449" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/laser-barrier-board">Laser barrier board</a></p><p>An infrared emitter and receiver pair that reports whether a modulated 38 kHz beam is unbroken, for tool-presence checks. It is not a light curtain.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-mechanical-endstop" aria-label="Open the Mechanical endstop guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-mechanical-endstop/directory-top-67234b1f.webp" alt="Mechanical endstop, top view" width="640" height="259" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-mechanical-endstop" aria-label="Open the Mechanical endstop guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-mechanical-endstop/directory-3d-97bebf32.webp" alt="Mechanical endstop, 3D view" width="640" height="397" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-mechanical-endstop">Mechanical endstop</a></p><p>This is a powered three-wire mechanical limit-switch module with an indicator and signal filtering.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/mechanical-endstop-breakout" aria-label="Open the Mechanical endstop breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/mechanical-endstop-breakout/directory-top-3148cc84.webp" alt="Mechanical endstop breakout, top view" width="546" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/mechanical-endstop-breakout" aria-label="Open the Mechanical endstop breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/mechanical-endstop-breakout/directory-3d-4baa4632.webp" alt="Mechanical endstop breakout, 3D view" width="640" height="512" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/mechanical-endstop-breakout">Mechanical endstop breakout</a></p><p>This module selects either an onboard Omron-style microswitch or an external normally-closed contact, filters its state and buffers it toward a 3.3 V host input.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture extension-board-none">No board layout in the source</td>
    <td class="extension-board-picture extension-board-none">No board layout in the source</td>
    <td><p class="extension-board-name"><a href="/extensions/historical-opto-isolated-endstop-adapter">OptoIsoStop isolated endstop interface</a></p><p>An H11L1SM optoisolator conditions an endstop-style field signal.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/pressure-sensor" aria-label="Open the Pressure sensor guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/pressure-sensor/directory-top-2ed481d1.webp" alt="Pressure sensor, top view" width="592" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/pressure-sensor" aria-label="Open the Pressure sensor guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/pressure-sensor/directory-3d-c67754c7.webp" alt="Pressure sensor, 3D view" width="622" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/pressure-sensor">Pressure sensor</a></p><p>Measures vacuum and pressure for pickup monitoring.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/rfid-reader" aria-label="Open the RFID reader guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/rfid-reader/directory-top-0a9a184a.webp" alt="RFID reader, top view" width="567" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/rfid-reader" aria-label="Open the RFID reader guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/rfid-reader/directory-3d-6a0558c0.webp" alt="RFID reader, 3D view" width="640" height="516" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/rfid-reader">RFID reader</a></p><p>Reads 13.56 MHz tags with a plug-in RC522 module.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/simple-pt100-amplifier-board" aria-label="Open the Simple PT100 amplifier board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/simple-pt100-amplifier-board/directory-top-3fbbb191.webp" alt="Simple PT100 amplifier board, top view" width="584" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/simple-pt100-amplifier-board" aria-label="Open the Simple PT100 amplifier board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/simple-pt100-amplifier-board/directory-3d-a2ce9783.webp" alt="Simple PT100 amplifier board, 3D view" width="637" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/simple-pt100-amplifier-board">Simple PT100 amplifier board</a></p><p>This analogue front end converts a PT100 resistance into an analogue voltage for a controller ADC.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/smoke-detector" aria-label="Open the SCD41 environmental sensor (smoke-detector family) guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/smoke-detector/directory-top-1fd7714b.webp" alt="SCD41 environmental sensor (smoke-detector family), top view" width="533" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/smoke-detector" aria-label="Open the SCD41 environmental sensor (smoke-detector family) guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/smoke-detector/directory-3d-1f0fec0c.webp" alt="SCD41 environmental sensor (smoke-detector family), 3D view" width="604" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/smoke-detector">SCD41 environmental sensor (smoke-detector family)</a></p><p>Despite its family name, this board measures CO2, temperature and relative humidity using an SCD41 sensor.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/spectral-analysis-board" aria-label="Open the Spectral analysis guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/spectral-analysis-board/directory-top-4f40f8b1.webp" alt="Spectral analysis, top view" width="640" height="458" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/spectral-analysis-board" aria-label="Open the Spectral analysis guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/spectral-analysis-board/directory-3d-f5c10720.webp" alt="Spectral analysis, 3D view" width="640" height="472" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/spectral-analysis-board">Spectral analysis</a></p><p>Reads 18 channels from one AS72651/52/53 spectral sensor cluster for controlled reflectance experiments.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-spi-pt100" aria-label="Open the SPI PT100 interface guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-spi-pt100/directory-top-b3411d9b.webp" alt="SPI PT100 interface, top view" width="640" height="386" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-spi-pt100" aria-label="Open the SPI PT100 interface guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-spi-pt100/directory-3d-f9a537d2.webp" alt="SPI PT100 interface, 3D view" width="640" height="447" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-spi-pt100">SPI PT100 interface</a></p><p>The MAX31865_SSOP20 converts a platinum resistance sensor into a digital SPI measurement.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/spi-pt100-amplifier-board" aria-label="Open the SPI PT100 amplifier board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/spi-pt100-amplifier-board/directory-top-d22212ae.webp" alt="SPI PT100 amplifier board, top view" width="623" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/spi-pt100-amplifier-board" aria-label="Open the SPI PT100 amplifier board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/spi-pt100-amplifier-board/directory-3d-9cf7a281.webp" alt="SPI PT100 amplifier board, 3D view" width="640" height="501" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/spi-pt100-amplifier-board">SPI PT100 amplifier board</a></p><p>This board reads one PT100 resistance with a MAX31865 SPI converter.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/spi-thermocouple-breakout" aria-label="Open the SPI Thermocouple breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/spi-thermocouple-breakout/directory-top-5fcc936e.webp" alt="SPI Thermocouple breakout, top view" width="640" height="481" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/spi-thermocouple-breakout" aria-label="Open the SPI Thermocouple breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/spi-thermocouple-breakout/directory-3d-45e0ed60.webp" alt="SPI Thermocouple breakout, 3D view" width="640" height="499" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/spi-thermocouple-breakout">SPI Thermocouple breakout</a></p><p>Connects a thermocouple to a MAX31856 converter.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-thermistortrigger" aria-label="Open the ThermistorTrigger — Dual thermistor hardware setpoint trigger guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-thermistortrigger/directory-top-ec9fad35.webp" alt="ThermistorTrigger — Dual thermistor hardware setpoint trigger, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-thermistortrigger" aria-label="Open the ThermistorTrigger — Dual thermistor hardware setpoint trigger guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-thermistortrigger/directory-3d-d959b346.webp" alt="ThermistorTrigger — Dual thermistor hardware setpoint trigger, 3D view" width="617" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-thermistortrigger">ThermistorTrigger — Dual thermistor hardware setpoint trigger</a></p><p>ThermistorTrigger buffers two thermistor signals and compares them against hardware-adjusted thresholds.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-thermocouple-interface" aria-label="Open the K-type thermocouple interface guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-thermocouple-interface/directory-top-00af6b52.webp" alt="K-type thermocouple interface, top view" width="550" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-thermocouple-interface" aria-label="Open the K-type thermocouple interface guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-thermocouple-interface/directory-3d-d3eebc5e.webp" alt="K-type thermocouple interface, 3D view" width="616" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-thermocouple-interface">K-type thermocouple interface</a></p><p>A MAX31855KASA reads a K-type thermocouple and exposes temperature/fault data over a read-only SPI-style interface.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/ultrasonic-distance-sensor" aria-label="Open the Ultrasonic distance sensor guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/ultrasonic-distance-sensor/directory-top-613a4cc0.webp" alt="Ultrasonic distance sensor, top view" width="623" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/ultrasonic-distance-sensor" aria-label="Open the Ultrasonic distance sensor guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/ultrasonic-distance-sensor/directory-3d-dc1a19a3.webp" alt="Ultrasonic distance sensor, 3D view" width="640" height="498" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/ultrasonic-distance-sensor">Ultrasonic distance sensor</a></p><p>Connects an HC-SR04 distance module to a controller socket.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/vl53l1x-distance-sensor" aria-label="Open the VL53L1X distance sensor guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/vl53l1x-distance-sensor/directory-top-e6497f91.webp" alt="VL53L1X distance sensor, top view" width="391" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/vl53l1x-distance-sensor" aria-label="Open the VL53L1X distance sensor guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/vl53l1x-distance-sensor/directory-3d-4258774a.webp" alt="VL53L1X distance sensor, 3D view" width="558" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/vl53l1x-distance-sensor">VL53L1X distance sensor</a></p><p>Measures distance with infrared light over I2C.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/vibration-sensor-board" aria-label="Open the Vibration sensor board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/vibration-sensor-board/directory-top-2d169c0d.webp" alt="Vibration sensor board, top view" width="473" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/vibration-sensor-board" aria-label="Open the Vibration sensor board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/vibration-sensor-board/directory-3d-e520192e.webp" alt="Vibration sensor board, 3D view" width="603" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/vibration-sensor-board">Vibration sensor board</a></p><p>Signals knocks and vibration on a digital input.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/water-flow-sensor-adapter" aria-label="Open the Water flow sensor adapter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/water-flow-sensor-adapter/directory-top-3ef6affc.webp" alt="Water flow sensor adapter, top view" width="465" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/water-flow-sensor-adapter" aria-label="Open the Water flow sensor adapter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/water-flow-sensor-adapter/directory-3d-3d6e50ba.webp" alt="Water flow sensor adapter, 3D view" width="567" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/water-flow-sensor-adapter">Water flow sensor adapter</a></p><p>Conditions a three-wire pulse-output flow sensor and provides both pulse telemetry and a no-flow indication.</p></td>
  </tr>
</tbody>
<tbody aria-labelledby="power-relays-and-outputs">
  <tr class="extension-board-category"><th id="power-relays-and-outputs" colspan="3" scope="rowgroup">Power, relays and outputs</th></tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/ac-ssr-board" aria-label="Open the AC SSR board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/ac-ssr-board/directory-top-08fab905.webp" alt="AC SSR board, top view" width="640" height="350" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/ac-ssr-board" aria-label="Open the AC SSR board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/ac-ssr-board/directory-3d-1a1276d7.webp" alt="AC SSR board, 3D view" width="640" height="427" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/ac-ssr-board">AC SSR board</a></p><p>A solid-state relay for one AC mains load, enabled from a Gadgeteer output, with a thermostat input.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/atx-connector-board" aria-label="Open the ATX connector board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/atx-connector-board/directory-top-3198a039.webp" alt="ATX connector board, top view" width="640" height="429" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/atx-connector-board" aria-label="Open the ATX connector board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/atx-connector-board/directory-3d-f814108f.webp" alt="ATX connector board, 3D view" width="640" height="460" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/atx-connector-board">ATX connector board</a></p><p>Starts and stops a standard 24-pin ATX supply from one controller pin and reports power good as a 3.3 V signal. It brings out 12 V (XT60), 5 V and 5 V standby on connectors, with no fuses on the board.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/dc-ssr-board" aria-label="Open the DC SSR board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/dc-ssr-board/directory-top-a74b0aea.webp" alt="DC SSR board, top view" width="640" height="493" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/dc-ssr-board" aria-label="Open the DC SSR board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/dc-ssr-board/directory-3d-a5734a7d.webp" alt="DC SSR board, 3D view" width="640" height="483" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/dc-ssr-board">DC SSR board</a></p><p>A solid-state relay for one DC load, enabled from a Gadgeteer output, with two back-to-back MOSFETs.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-extruder-toolhead-harness-with-motor" aria-label="Open the Extruder toolhead harness with motor provision guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-extruder-toolhead-harness-with-motor/directory-top-bfb9d4c0.webp" alt="Extruder toolhead harness with motor provision, top view" width="454" height="454" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-extruder-toolhead-harness-with-motor" aria-label="Open the Extruder toolhead harness with motor provision guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-extruder-toolhead-harness-with-motor/directory-3d-108b3bf2.webp" alt="Extruder toolhead harness with motor provision, 3D view" width="625" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-extruder-toolhead-harness-with-motor">Extruder toolhead harness with motor provision</a></p><p>A passive toolhead wiring-distribution board consolidates heater, fans, thermistor, probe, servo and auxiliary5 V into one harness.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-extruder-toolhead-harness-without-motor" aria-label="Open the Extruder toolhead harness without motor guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-extruder-toolhead-harness-without-motor/directory-top-0864abdb.webp" alt="Extruder toolhead harness without motor, top view" width="501" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-extruder-toolhead-harness-without-motor" aria-label="Open the Extruder toolhead harness without motor guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-extruder-toolhead-harness-without-motor/directory-3d-62a19d3e.webp" alt="Extruder toolhead harness without motor, 3D view" width="612" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-extruder-toolhead-harness-without-motor">Extruder toolhead harness without motor</a></p><p>A passive toolhead harness that joins heater and fan positive supply while leaving separate low-side switched returns.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-flambegate" aria-label="Open the Flambegate — High-side heater shutoff guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-flambegate/directory-top-326dea13.webp" alt="Flambegate — High-side heater shutoff, top view" width="640" height="304" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-flambegate" aria-label="Open the Flambegate — High-side heater shutoff guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-flambegate/directory-3d-8d92797d.webp" alt="Flambegate — High-side heater shutoff, 3D view" width="640" height="413" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-flambegate">Flambegate — High-side heater shutoff</a></p><p>This board adds a separately controlled high-side FET to a DC heater power path.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-flambehub" aria-label="Open the Flambehub — Hardware trigger and power-disconnect hub guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-flambehub/directory-top-d3be0da6.webp" alt="Flambehub — Hardware trigger and power-disconnect hub, top view" width="480" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-flambehub" aria-label="Open the Flambehub — Hardware trigger and power-disconnect hub guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-flambehub/directory-3d-3adb01d0.webp" alt="Flambehub — Hardware trigger and power-disconnect hub, 3D view" width="608" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-flambehub">Flambehub — Hardware trigger and power-disconnect hub</a></p><p>Flambehub combines eight hardware trigger inputs with an MCU input and a relay power-disconnect circuit.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-pwm-io-board" aria-label="Open the Four-PWM/two-input/probe interface guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-pwm-io-board/directory-top-87517ab5.webp" alt="Four-PWM/two-input/probe interface, top view" width="417" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-pwm-io-board" aria-label="Open the Four-PWM/two-input/probe interface guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-pwm-io-board/directory-3d-37cf5e22.webp" alt="Four-PWM/two-input/probe interface, 3D view" width="575" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-pwm-io-board">Four-PWM/two-input/probe interface</a></p><p>A V2 PWM accessory combining four MOSFET-buffered PWM outputs, two passively debounced switch inputs and an LMV331 comparator probe input.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/gate-boards" aria-label="Open the Gate boards guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/gate-boards/directory-top-0d6d44e1.webp" alt="Gate boards, top view" width="623" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/gate-boards" aria-label="Open the Gate boards guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/gate-boards/directory-3d-3132731a.webp" alt="Gate boards, 3D view" width="640" height="501" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/gate-boards">Gate boards</a></p><p>A two-input AND logic board with a switched 5 V output (about 200 mA, printed on the board); an unconnected input counts as high. It is not a safety device.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/general-purpose-output-servo-board" aria-label="Open the Additional general purpose outputs breakout / Servo board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/general-purpose-output-servo-board/directory-top-3d371596.webp" alt="Additional general purpose outputs breakout / Servo board, top view" width="594" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/general-purpose-output-servo-board" aria-label="Open the Additional general purpose outputs breakout / Servo board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/general-purpose-output-servo-board/directory-3d-109a81ef.webp" alt="Additional general purpose outputs breakout / Servo board, 3D view" width="640" height="505" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/general-purpose-output-servo-board">Additional general purpose outputs breakout / Servo board</a></p><p>Seven UCC27524A-driven output channels present Ground/Power/Signal connectors for compatible external logic loads or servos.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/infrared-remote-emitter" aria-label="Open the IR remote emitter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/infrared-remote-emitter/directory-top-9ebd37f2.webp" alt="IR remote emitter, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/infrared-remote-emitter" aria-label="Open the IR remote emitter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/infrared-remote-emitter/directory-3d-70e5db5f.webp" alt="IR remote emitter, 3D view" width="624" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/infrared-remote-emitter">IR remote emitter</a></p><p>Sends infrared light from a modulated controller output.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-large-mosfet-eagle" aria-label="Open the Large MOSFET — original Eagle layout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-large-mosfet-eagle/directory-top-4c40e05c.webp" alt="Large MOSFET — original Eagle layout, top view" width="602" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-large-mosfet-eagle" aria-label="Open the Large MOSFET — original Eagle layout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-large-mosfet-eagle/directory-3d-47ba311f.webp" alt="Large MOSFET — original Eagle layout, 3D view" width="640" height="510" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-large-mosfet-eagle">Large MOSFET — original Eagle layout</a></p><p>This original Eagle board is a single low-side MOSFET load switch.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-large-mosfet-kicad" aria-label="Open the Large MOSFET — KiCad layout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-large-mosfet-kicad/directory-top-9cbf2164.webp" alt="Large MOSFET — KiCad layout, top view" width="603" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-large-mosfet-kicad" aria-label="Open the Large MOSFET — KiCad layout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-large-mosfet-kicad/directory-3d-639049c1.webp" alt="Large MOSFET — KiCad layout, 3D view" width="640" height="510" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-large-mosfet-kicad">Large MOSFET — KiCad layout</a></p><p>A low-side power switch whose bill of materials specifies an IGBT that needs a suitable gate-driver installation.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/laser-diode-driver-breakout" aria-label="Open the Laser diode driver breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/laser-diode-driver-breakout/directory-top-c70e9319.webp" alt="Laser diode driver breakout, top view" width="606" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/laser-diode-driver-breakout" aria-label="Open the Laser diode driver breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/laser-diode-driver-breakout/directory-3d-1c530ce3.webp" alt="Laser diode driver breakout, 3D view" width="640" height="503" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/laser-diode-driver-breakout">Laser diode driver breakout</a></p><p>Drives a bare laser diode at 0.25 to 1 A from the controller’s PWM signal, with arming, safety loop and temperature cut-out in hardware.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/laser-emitter-board" aria-label="Open the Laser light emitter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/laser-emitter-board/directory-top-47124bb8.webp" alt="Laser light emitter, top view" width="567" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/laser-emitter-board" aria-label="Open the Laser light emitter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/laser-emitter-board/directory-3d-dad7f811.webp" alt="Laser light emitter, 3D view" width="640" height="516" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/laser-emitter-board">Laser light emitter</a></p><p>Switches a small laser pointer module from one controller output.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/laser-psu-adapter-board" aria-label="Open the Laser PSU adapter board guide (top view)"><img src="/images/extensions/laser-psu-adapter-board/directory-top-d8cb12c5.webp" alt="Laser PSU adapter board, top view" width="640" height="460" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/laser-psu-adapter-board" aria-label="Open the Laser PSU adapter board guide (3D view)"><img src="/images/extensions/laser-psu-adapter-board/directory-3d-241ffa92.webp" alt="Laser PSU adapter board, 3D view" width="640" height="473" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/laser-psu-adapter-board">Laser PSU adapter board</a></p><p>This control adapter combines a CO2 laser PSU PWM/TTL interface with four separately observable protection-loop inputs.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-pipower" aria-label="Open the PiPower — Pi power, UART and button shield guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-pipower/directory-top-9e6da4bb.webp" alt="PiPower — Pi power, UART and button shield, top view" width="424" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-pipower" aria-label="Open the PiPower — Pi power, UART and button shield guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-pipower/directory-3d-ca22fa58.webp" alt="PiPower — Pi power, UART and button shield, 3D view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-pipower">PiPower — Pi power, UART and button shield</a></p><p>PiPower is a small Raspberry Pi header shield that distributes 5 V, exposes serial TX/RX and provides a button interface for computer startup/shutdown behavior.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/power-supply-connector-board" aria-label="Open the Power supply connector board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/power-supply-connector-board/directory-top-0f9af3bb.webp" alt="Power supply connector board, top view" width="640" height="471" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/power-supply-connector-board" aria-label="Open the Power supply connector board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/power-supply-connector-board/directory-3d-47e7a235.webp" alt="Power supply connector board, 3D view" width="640" height="468" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/power-supply-connector-board">Power supply connector board</a></p><p>Protected power interfaces for main and always-on control power.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/seven-channel-ac-mechanical-relay" aria-label="Open the Seven-channel AC mechanical relay guide (top view)"><img src="/images/extensions/seven-channel-ac-mechanical-relay/directory-top-b008ccc5.webp" alt="Seven-channel AC mechanical relay, top view" width="640" height="292" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/seven-channel-ac-mechanical-relay" aria-label="Open the Seven-channel AC mechanical relay guide (3D view)"><img src="/images/extensions/seven-channel-ac-mechanical-relay/directory-3d-f1049f16.webp" alt="Seven-channel AC mechanical relay, 3D view" width="640" height="409" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/seven-channel-ac-mechanical-relay">Seven-channel AC mechanical relay</a></p><p>Seven SPDT relay channels with optocoupler inputs and a shared coil driver.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/seven-channel-dc-mechanical-relay" aria-label="Open the Seven-channel DC mechanical relay guide (top view)"><img src="/images/extensions/seven-channel-dc-mechanical-relay/directory-top-c35a4ae8.webp" alt="Seven-channel DC mechanical relay, top view" width="640" height="292" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/seven-channel-dc-mechanical-relay" aria-label="Open the Seven-channel DC mechanical relay guide (3D view)"><img src="/images/extensions/seven-channel-dc-mechanical-relay/directory-3d-7709f904.webp" alt="Seven-channel DC mechanical relay, 3D view" width="640" height="407" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/seven-channel-dc-mechanical-relay">Seven-channel DC mechanical relay</a></p><p>Seven soldered SPDT relays with optocoupler inputs and one driver chip, switched from seven controller pins.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/single-channel-ac-mechanical-relay" aria-label="Open the Single-channel AC mechanical relay guide (top view)"><img src="/images/extensions/single-channel-ac-mechanical-relay/directory-top-61571910.webp" alt="Single-channel AC mechanical relay, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/single-channel-ac-mechanical-relay" aria-label="Open the Single-channel AC mechanical relay guide (3D view)"><img src="/images/extensions/single-channel-ac-mechanical-relay/directory-3d-dd4c1549.webp" alt="Single-channel AC mechanical relay, 3D view" width="627" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/single-channel-ac-mechanical-relay">Single-channel AC mechanical relay</a></p><p>One soldered SPDT relay with an optocoupler input, switched from a single controller pin.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/single-channel-dc-mechanical-relay" aria-label="Open the Single-channel DC mechanical relay guide (top view)"><img src="/images/extensions/single-channel-dc-mechanical-relay/directory-top-b44e50ea.webp" alt="Single-channel DC mechanical relay, top view" width="465" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/single-channel-dc-mechanical-relay" aria-label="Open the Single-channel DC mechanical relay guide (3D view)"><img src="/images/extensions/single-channel-dc-mechanical-relay/directory-3d-9b06a5de.webp" alt="Single-channel DC mechanical relay, 3D view" width="603" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/single-channel-dc-mechanical-relay">Single-channel DC mechanical relay</a></p><p>One soldered SPDT relay with an optocoupler input, switching a DC load from a single controller pin.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/single-channel-large-mosfet-output" aria-label="Open the Single-Channel Large Mosfet output guide (top view)"><img src="/images/extensions/single-channel-large-mosfet-output/directory-top-8c770f4c.webp" alt="Single-Channel Large Mosfet output, top view" width="606" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/single-channel-large-mosfet-output" aria-label="Open the Single-Channel Large Mosfet output guide (3D view)"><img src="/images/extensions/single-channel-large-mosfet-output/directory-3d-cba170e5.webp" alt="Single-Channel Large Mosfet output, 3D view" width="640" height="503" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/single-channel-large-mosfet-output">Single-Channel Large Mosfet output</a></p><p>A low-side DC switch that drives one separately powered load such as a heater or fan bank.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/single-channel-small-mosfet-advanced-output" aria-label="Open the Single-Channel Small MOSFET advanced output guide (top view)"><img src="/images/extensions/single-channel-small-mosfet-advanced-output/directory-top-836bc436.webp" alt="Single-Channel Small MOSFET advanced output, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/single-channel-small-mosfet-advanced-output" aria-label="Open the Single-Channel Small MOSFET advanced output guide (3D view)"><img src="/images/extensions/single-channel-small-mosfet-advanced-output/directory-3d-0f59d35b.webp" alt="Single-Channel Small MOSFET advanced output, 3D view" width="626" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/single-channel-small-mosfet-advanced-output">Single-Channel Small MOSFET advanced output</a></p><p>A low-side DC load switch.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/single-channel-solid-state-relay-output" aria-label="Open the Single-channel solid state relay output guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/single-channel-solid-state-relay-output/directory-top-bd337e23.webp" alt="Single-channel solid state relay output, top view" width="640" height="493" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/single-channel-solid-state-relay-output" aria-label="Open the Single-channel solid state relay output guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/single-channel-solid-state-relay-output/directory-3d-eeac3f7e.webp" alt="Single-channel solid state relay output, 3D view" width="640" height="491" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/single-channel-solid-state-relay-output">Single-channel solid state relay output</a></p><p>One optically isolated mains switch with a triac, controlled by a 4.5–6 V signal.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-small-mosfet-eagle" aria-label="Open the Small MOSFET — original Eagle layout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-small-mosfet-eagle/directory-top-24f5897f.webp" alt="Small MOSFET — original Eagle layout, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-small-mosfet-eagle" aria-label="Open the Small MOSFET — original Eagle layout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-small-mosfet-eagle/directory-3d-94e8aeb6.webp" alt="Small MOSFET — original Eagle layout, 3D view" width="615" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-small-mosfet-eagle">Small MOSFET — original Eagle layout</a></p><p>This Eagle board switches a DC load’s negative return using an IRLR024-labelled MOSFET.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-small-mosfet-kicad" aria-label="Open the Small MOSFET — KiCad layout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-small-mosfet-kicad/directory-top-54d2524d.webp" alt="Small MOSFET — KiCad layout, top view" width="582" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-small-mosfet-kicad" aria-label="Open the Small MOSFET — KiCad layout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-small-mosfet-kicad/directory-3d-28364ca8.webp" alt="Small MOSFET — KiCad layout, 3D view" width="615" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-small-mosfet-kicad">Small MOSFET — KiCad layout</a></p><p>This is the KiCad small low-side DC power switch.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/single-channel-small-mosfet-basic-output" aria-label="Open the Single-channel small MOSFET basic output guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/single-channel-small-mosfet-basic-output/directory-top-dea48840.webp" alt="Single-channel small MOSFET basic output, top view" width="640" height="500" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/single-channel-small-mosfet-basic-output" aria-label="Open the Single-channel small MOSFET basic output guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/single-channel-small-mosfet-basic-output/directory-3d-9702295d.webp" alt="Single-channel small MOSFET basic output, 3D view" width="640" height="514" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/single-channel-small-mosfet-basic-output">Single-channel small MOSFET basic output</a></p><p>A single low-side DC load switch with a small MOSFET, in its basic version.</p></td>
  </tr>
</tbody>
<tbody aria-labelledby="communication-and-signal-interfaces">
  <tr class="extension-board-category"><th id="communication-and-signal-interfaces" colspan="3" scope="rowgroup">Communication and signal interfaces</th></tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/spi-io-expander" aria-label="Open the 64-pin SPI I/O expander guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/spi-io-expander/directory-top-894bbafa.webp" alt="64-pin SPI I/O expander, top view" width="640" height="513" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/spi-io-expander" aria-label="Open the 64-pin SPI I/O expander guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/spi-io-expander/directory-3d-8bfb8ca7.webp" alt="64-pin SPI I/O expander, 3D view" width="640" height="487" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/spi-io-expander">64-pin SPI I/O expander</a></p><p>Adds 64 inputs or outputs at 3.3 V on one SPI port.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/bidirectional-level-shifting-board" aria-label="Open the Bidirectional level shifting board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/bidirectional-level-shifting-board/directory-top-d925b4eb.webp" alt="Bidirectional level shifting board, top view" width="640" height="483" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/bidirectional-level-shifting-board" aria-label="Open the Bidirectional level shifting board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/bidirectional-level-shifting-board/directory-3d-bfef0001.webp" alt="Bidirectional level shifting board, 3D view" width="640" height="482" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/bidirectional-level-shifting-board">Bidirectional level shifting board</a></p><p>A seven-channel digital level interface between a 3.3 V host domain and a separate peripheral domain.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/rs232-breakout" aria-label="Open the RS232 BREAKOUT (bouni) guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/rs232-breakout/directory-top-4239be8e.webp" alt="RS232 BREAKOUT (bouni), top view" width="615" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/rs232-breakout" aria-label="Open the RS232 BREAKOUT (bouni) guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/rs232-breakout/directory-3d-9e3e4657.webp" alt="RS232 BREAKOUT (bouni), 3D view" width="640" height="482" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/rs232-breakout">RS232 BREAKOUT (bouni)</a></p><p>Isolated three-wire serial link with a nine-pin D-sub and screw terminals.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/rs485-spindle-control-breakout" aria-label="Open the RS485/SPINDLE CONTROL BREAKOUT (bouni) guide (top view)"><img src="/images/extensions/rs485-spindle-control-breakout/directory-top-8bcf2f80.webp" alt="RS485/SPINDLE CONTROL BREAKOUT (bouni), top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/rs485-spindle-control-breakout" aria-label="Open the RS485/SPINDLE CONTROL BREAKOUT (bouni) guide (3D view)"><img src="/images/extensions/rs485-spindle-control-breakout/directory-3d-23f4bce8.webp" alt="RS485/SPINDLE CONTROL BREAKOUT (bouni), 3D view" width="624" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/rs485-spindle-control-breakout">RS485/SPINDLE CONTROL BREAKOUT (bouni)</a></p><p>Provides an isolated RS-485 connection between a controller and a compatible drive.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/cheap-uart-adapter-breakout" aria-label="Open the Cheap UART adapter breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/cheap-uart-adapter-breakout/directory-top-4a2cc615.webp" alt="Cheap UART adapter breakout, top view" width="604" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/cheap-uart-adapter-breakout" aria-label="Open the Cheap UART adapter breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/cheap-uart-adapter-breakout/directory-3d-05e8c2d5.webp" alt="Cheap UART adapter breakout, 3D view" width="640" height="511" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/cheap-uart-adapter-breakout">Cheap UART adapter breakout</a></p><p>Joins a low-cost six-pin USB serial module to a controller UART through two level translators.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/differential-i2c-signal-extender" aria-label="Open the Differential I2C signal extender guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/differential-i2c-signal-extender/directory-top-134066df.webp" alt="Differential I2C signal extender, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/differential-i2c-signal-extender" aria-label="Open the Differential I2C signal extender guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/differential-i2c-signal-extender/directory-3d-94c9f491.webp" alt="Differential I2C signal extender, 3D view" width="626" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/differential-i2c-signal-extender">Differential I2C signal extender</a></p><p>A host board, chainable remote boards and a terminator carrying an I2C bus over two differential pairs of Cat5e cable, with a separate 12 V feed.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/differential-signal-extender" aria-label="Open the Differential signal extender guide (top view)"><img src="/images/extensions/differential-signal-extender/directory-top-13e6c28a.webp" alt="Differential signal extender, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/differential-signal-extender" aria-label="Open the Differential signal extender guide (3D view)"><img src="/images/extensions/differential-signal-extender/directory-3d-d23d8744.webp" alt="Differential signal extender, 3D view" width="604" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/differential-signal-extender">Differential signal extender</a></p><p>A transmitter and one or more receivers carrying one logic signal and 5 V over a Cat5e cable, with a chain socket and a 5 V screw-terminal output.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-differential-spi-lvds-extender" aria-label="Open the Differential SPI LVDS extender guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-differential-spi-lvds-extender/directory-top-a413d52c.webp" alt="Differential SPI LVDS extender, top view" width="397" height="262" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-differential-spi-lvds-extender" aria-label="Open the Differential SPI LVDS extender guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-differential-spi-lvds-extender/directory-3d-0bae7039.webp" alt="Differential SPI LVDS extender, 3D view" width="640" height="461" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-differential-spi-lvds-extender">Differential SPI LVDS extender</a></p><p>A paired circuit that translates SPI MOSI, clock and chip select into LVDS toward a peripheral and translates MISO in the reverse direction.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/differential-spi-signal-extender" aria-label="Open the Differential SPI signal extender guide (top view)"><img src="/images/extensions/differential-spi-signal-extender/directory-top-810840c3.webp" alt="Differential SPI signal extender, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/differential-spi-signal-extender" aria-label="Open the Differential SPI signal extender guide (3D view)"><img src="/images/extensions/differential-spi-signal-extender/directory-3d-e07c4608.webp" alt="Differential SPI signal extender, 3D view" width="604" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/differential-spi-signal-extender">Differential SPI signal extender</a></p><p>A host and remote board carrying one SPI device over the four pairs of a Cat5e cable, up to 25 m at 1 MHz (calculated), with a separate protected 12 V feed and a chain socket on the host.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/differential-step-dir-en-extender" aria-label="Open the Differential step/dir/en extender guide (top view)"><img src="/images/extensions/differential-step-dir-en-extender/directory-top-5608bc0d.webp" alt="Differential step/dir/en extender, top view" width="640" height="446" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/differential-step-dir-en-extender" aria-label="Open the Differential step/dir/en extender guide (3D view)"><img src="/images/extensions/differential-step-dir-en-extender/directory-3d-c5a89199.webp" alt="Differential step/dir/en extender, 3D view" width="621" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/differential-step-dir-en-extender">Differential step/dir/en extender</a></p><p>A host and remote board carrying STEP, DIR and ENABLE to a Leadshine DM556E.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-3v3-5v-level-shifter" aria-label="Open the Fourteen-channel 3.3/5 V level shifter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-3v3-5v-level-shifter/directory-top-d6da6a11.webp" alt="Fourteen-channel 3.3/5 V level shifter, top view" width="468" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-3v3-5v-level-shifter" aria-label="Open the Fourteen-channel 3.3/5 V level shifter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-3v3-5v-level-shifter/directory-3d-44e62bd5.webp" alt="Fourteen-channel 3.3/5 V level shifter, 3D view" width="601" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-3v3-5v-level-shifter">Fourteen-channel 3.3/5 V level shifter</a></p><p>Fourteen bidirectional translation channels interface two seven-signal Gadgeteer groups to 5 V-side pin rows.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-qwiic-hub" aria-label="Open the Qwiic hub guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-qwiic-hub/directory-top-561b675b.webp" alt="Qwiic hub, top view" width="372" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-qwiic-hub" aria-label="Open the Qwiic hub guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-qwiic-hub/directory-3d-ef3173c9.webp" alt="Qwiic hub, 3D view" width="547" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-qwiic-hub">Qwiic hub</a></p><p>This passive adapter exposes the Gadgeteer I2C pair through four Qwiic-style four-contact connectors while retaining a second ten-contact header.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-rs232-level-adapter" aria-label="Open the RS-232 level adapter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-rs232-level-adapter/directory-top-2db56631.webp" alt="RS-232 level adapter, top view" width="594" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-rs232-level-adapter" aria-label="Open the RS-232 level adapter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-rs232-level-adapter/directory-3d-2e37f62a.webp" alt="RS-232 level adapter, 3D view" width="621" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-rs232-level-adapter">RS-232 level adapter</a></p><p>A MAX3232 converts host UART/control signals into bipolar RS-232 electrical levels.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/can-bus-adapter" aria-label="Open the CAN bus adapter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/can-bus-adapter/directory-top-3545f3cd.webp" alt="CAN bus adapter, top view" width="640" height="413" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/can-bus-adapter" aria-label="Open the CAN bus adapter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/can-bus-adapter/directory-3d-391a1bb9.webp" alt="CAN bus adapter, 3D view" width="640" height="455" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/can-bus-adapter">CAN bus adapter</a></p><p>An isolated CAN transceiver between a controller CAN transmit and receive pair and a three-way CAN bus terminal.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-jauart-usb-uart-adapter" aria-label="Open the jaUART CP2104 USB-UART adapter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-jauart-usb-uart-adapter/directory-top-a5e3d8ee.webp" alt="jaUART CP2104 USB-UART adapter, top view" width="309" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-jauart-usb-uart-adapter" aria-label="Open the jaUART CP2104 USB-UART adapter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-jauart-usb-uart-adapter/directory-3d-80f81a93.webp" alt="jaUART CP2104 USB-UART adapter, 3D view" width="470" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-jauart-usb-uart-adapter">jaUART CP2104 USB-UART adapter</a></p><p>USB-to-logic-UART bridge for the Prime serial console; separate handshake and GPIO headers.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-legacy-level-shifter-high-current" aria-label="Open the Legacy high-current level shifter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-legacy-level-shifter-high-current/directory-top-9050744e.webp" alt="Legacy high-current level shifter, top view" width="640" height="297" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-legacy-level-shifter-high-current" aria-label="Open the Legacy high-current level shifter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-legacy-level-shifter-high-current/directory-3d-908d0422.webp" alt="Legacy high-current level shifter, 3D view" width="640" height="409" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-legacy-level-shifter-high-current">Legacy high-current level shifter</a></p><p>This board converts seven host GPIO outputs to a higher-voltage, buffered output bank.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/long-distance-extender" aria-label="Open the Long distance extender (custom RJ45 differential) guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/long-distance-extender/directory-top-b9da0fc0.webp" alt="Long distance extender (custom RJ45 differential), top view" width="605" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/long-distance-extender" aria-label="Open the Long distance extender (custom RJ45 differential) guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/long-distance-extender/directory-3d-71d7929e.webp" alt="Long distance extender (custom RJ45 differential), 3D view" width="638" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/long-distance-extender">Long distance extender (custom RJ45 differential)</a></p><p>An emitter and receiver carrying three logic signals and 5 V over a dedicated cable.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/opto-isolation-pass-through-board" aria-label="Open the Opto-Isolation pass-through board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/opto-isolation-pass-through-board/directory-top-c1e185c7.webp" alt="Opto-Isolation pass-through board, top view" width="547" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/opto-isolation-pass-through-board" aria-label="Open the Opto-Isolation pass-through board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/opto-isolation-pass-through-board/directory-3d-48a29ff4.webp" alt="Opto-Isolation pass-through board, 3D view" width="633" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/opto-isolation-pass-through-board">Opto-Isolation pass-through board</a></p><p>Isolated SPI and control signals between a controller and a separately grounded peripheral.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/qwiic-expansion-adapter" aria-label="Open the Qwiic expansion adapter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/qwiic-expansion-adapter/directory-top-dfae223b.webp" alt="Qwiic expansion adapter, top view" width="556" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/qwiic-expansion-adapter" aria-label="Open the Qwiic expansion adapter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/qwiic-expansion-adapter/directory-3d-ef81a2f1.webp" alt="Qwiic expansion adapter, 3D view" width="636" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/qwiic-expansion-adapter">Qwiic expansion adapter</a></p><p>A passive adapter from a ten-contact Gadgeteer I²C socket to two 3.3 V Qwiic ports, with a chain socket.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/serial-to-wifi-board" aria-label="Open the Serial to WiFi Board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/serial-to-wifi-board/directory-top-3a58e186.webp" alt="Serial to WiFi Board, top view" width="411" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/serial-to-wifi-board" aria-label="Open the Serial to WiFi Board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/serial-to-wifi-board/directory-3d-0b1ad08a.webp" alt="Serial to WiFi Board, 3D view" width="584" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/serial-to-wifi-board">Serial to WiFi Board</a></p><p>An ESP32-C3 module on a Gadgeteer UART socket, for building a network serial bridge to the controller.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/spi-hub" aria-label="Open the SPI Hub guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/spi-hub/directory-top-0285d2f5.webp" alt="SPI Hub, top view" width="640" height="379" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/spi-hub" aria-label="Open the SPI Hub guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/spi-hub/directory-3d-71846ac0.webp" alt="SPI Hub, 3D view" width="640" height="439" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/spi-hub">SPI Hub</a></p><p>One SPI bus shared by four sockets, each with its own chip select and bus switch.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-spi-hub" aria-label="Open the SPI hub guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-spi-hub/directory-top-51d72774.webp" alt="SPI hub, top view" width="640" height="380" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-spi-hub" aria-label="Open the SPI hub guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-spi-hub/directory-3d-4b12e294.webp" alt="SPI hub, 3D view" width="640" height="445" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-spi-hub">SPI hub</a></p><p>This passive hub shares one SPI clock/data bus among four peripherals and gives each peripheral its own chip-select wire.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-spi-opto-isolator" aria-label="Open the SPI opto-isolator guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-spi-opto-isolator/directory-top-3d7676c3.webp" alt="SPI opto-isolator, top view" width="331" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-spi-opto-isolator" aria-label="Open the SPI opto-isolator guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-spi-opto-isolator/directory-3d-df87edb6.webp" alt="SPI opto-isolator, 3D view" width="533" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-spi-opto-isolator">SPI opto-isolator</a></p><p>Seven 6N137 optocouplers transport six host-to-peripheral signals and one return signal across separate power domains.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/uart-breakout" aria-label="Open the UART breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/uart-breakout/directory-top-e4423470.webp" alt="UART breakout, top view" width="599" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/uart-breakout" aria-label="Open the UART breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/uart-breakout/directory-3d-03b86199.webp" alt="UART breakout, 3D view" width="624" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/uart-breakout">UART breakout</a></p><p>A controller UART on a six-contact FTDI-style 3.3 V serial header, with activity lights and a chain socket.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/usb-serial-breakout" aria-label="Open the USB/Serial breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/usb-serial-breakout/directory-top-8e191481.webp" alt="USB/Serial breakout, top view" width="640" height="507" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/usb-serial-breakout" aria-label="Open the USB/Serial breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/usb-serial-breakout/directory-3d-f3591a28.webp" alt="USB/Serial breakout, 3D view" width="640" height="491" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/usb-serial-breakout">USB/Serial breakout</a></p><p>A USB-B to 3.3 V UART interface on a Gadgeteer U connector, with an FT231XS bridge, activity lights and a chain socket.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/wireless-expansion-extender" aria-label="Open the Wireless expansion extender guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/wireless-expansion-extender/directory-top-51a2274a.webp" alt="Wireless expansion extender, top view" width="463" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/wireless-expansion-extender" aria-label="Open the Wireless expansion extender guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/wireless-expansion-extender/directory-3d-2601f02b.webp" alt="Wireless expansion extender, 3D view" width="593" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/wireless-expansion-extender">Wireless expansion extender</a></p><p>One board per end of a radio link carrying seven digital channels, based on the MDBT42Q nRF52832 module, for use with your own firmware.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/wireless-series-master" aria-label="Open the Wireless series — Smoothieboard-side “Master guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/wireless-series-master/directory-top-c188ef1f.webp" alt="Wireless series — Smoothieboard-side “Master, top view" width="640" height="394" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/wireless-series-master" aria-label="Open the Wireless series — Smoothieboard-side “Master guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/wireless-series-master/directory-3d-d25cabcb.webp" alt="Wireless series — Smoothieboard-side “Master, 3D view" width="640" height="464" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/wireless-series-master">Wireless series — Smoothieboard-side “Master</a></p><p>A radio controller board with an ATSAMD21 microcontroller and nRF24L01+ module on a Gadgeteer socket, for remote input and output with your own firmware.</p></td>
  </tr>
</tbody>
<tbody aria-labelledby="displays-controls-and-accessories">
  <tr class="extension-board-category"><th id="displays-controls-and-accessories" colspan="3" scope="rowgroup">Displays, controls and accessories</th></tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/sixteen-key-keypad" aria-label="Open the 16-key keypad guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/sixteen-key-keypad/directory-top-22204312.webp" alt="16-key keypad, top view" width="390" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/sixteen-key-keypad" aria-label="Open the 16-key keypad guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/sixteen-key-keypad/directory-3d-5be5f028.webp" alt="16-key keypad, 3D view" width="568" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/sixteen-key-keypad">16-key keypad</a></p><p>A four by four keypad read over I2C.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/led-matrix-8x8" aria-label="Open the 8x8 LED matrix guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/led-matrix-8x8/directory-top-ab417da5.webp" alt="8x8 LED matrix, top view" width="455" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/led-matrix-8x8" aria-label="Open the 8x8 LED matrix guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/led-matrix-8x8/directory-3d-001fc815.webp" alt="8x8 LED matrix, 3D view" width="597" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/led-matrix-8x8">8x8 LED matrix</a></p><p>Shows small pictures on 64 red LEDs.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/button-boards" aria-label="Open the Button boards guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/button-boards/directory-top-aa461525.webp" alt="Button boards, top view" width="414" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/button-boards" aria-label="Open the Button boards guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/button-boards/directory-3d-cedcdf07.webp" alt="Button boards, 3D view" width="553" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/button-boards">Button boards</a></p><p>Presents seven mechanical momentary buttons to a Gadgeteer host socket.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/buzzer-breakout" aria-label="Open the Buzzer breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/buzzer-breakout/directory-top-aa6f168b.webp" alt="Buzzer breakout, top view" width="532" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/buzzer-breakout" aria-label="Open the Buzzer breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/buzzer-breakout/directory-3d-79ffe5f5.webp" alt="Buzzer breakout, 3D view" width="627" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/buzzer-breakout">Buzzer breakout</a></p><p>A 5 V active buzzer with a MOSFET driver, a Gadgeteer input and chain socket, and an alternative three-pin input.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/camera-trigger-board" aria-label="Open the Camera trigger board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/camera-trigger-board/directory-top-34dd95d6.webp" alt="Camera trigger board, top view" width="640" height="439" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/camera-trigger-board" aria-label="Open the Camera trigger board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/camera-trigger-board/directory-3d-882c9bfc.webp" alt="Camera trigger board, 3D view" width="640" height="473" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/camera-trigger-board">Camera trigger board</a></p><p>Isolated focus and shutter contacts for a compatible camera remote input.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/character-lcd-display" aria-label="Open the Character LCD display guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/character-lcd-display/directory-top-d35f9f51.webp" alt="Character LCD display, top view" width="640" height="408" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/character-lcd-display" aria-label="Open the Character LCD display guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/character-lcd-display/directory-3d-c55a8716.webp" alt="Character LCD display, 3D view" width="640" height="450" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/character-lcd-display">Character LCD display</a></p><p>A two-line text display driven over I2C.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/debug-probe" aria-label="Open the Debug Probe (Black Magic Probe clone) guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/debug-probe/directory-top-8c08776c.webp" alt="Debug Probe (Black Magic Probe clone), top view" width="640" height="344" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/debug-probe" aria-label="Open the Debug Probe (Black Magic Probe clone) guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/debug-probe/directory-3d-43b790da.webp" alt="Debug Probe (Black Magic Probe clone), 3D view" width="640" height="430" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/debug-probe">Debug Probe (Black Magic Probe clone)</a></p><p>A USB debug probe that connects a development computer to the controller’s SWD/JTAG interface.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-dip-switch-board" aria-label="Open the DIP-switch and debounced-input board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-dip-switch-board/directory-top-065f0e5a.webp" alt="DIP-switch and debounced-input board, top view" width="593" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-dip-switch-board" aria-label="Open the DIP-switch and debounced-input board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-dip-switch-board/directory-3d-83241e61.webp" alt="DIP-switch and debounced-input board, 3D view" width="639" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-dip-switch-board">DIP-switch and debounced-input board</a></p><p>Four onboard DIP switches and three conditioned external inputs provide seven digital states for V2.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/rotary-encoder-handwheel-interface" aria-label="Open the Handwheel encoder interface guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/rotary-encoder-handwheel-interface/directory-top-643cbac8.webp" alt="Handwheel encoder interface, top view" width="640" height="504" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/rotary-encoder-handwheel-interface" aria-label="Open the Handwheel encoder interface guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/rotary-encoder-handwheel-interface/directory-3d-024fb4d9.webp" alt="Handwheel encoder interface, 3D view" width="640" height="487" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/rotary-encoder-handwheel-interface">Handwheel encoder interface</a></p><p>Connects a 5 V jogging handwheel or encoder to the controller.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-seven-led-breakout" aria-label="Open the Seven-LED GPIO board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-seven-led-breakout/directory-top-40249f5e.webp" alt="Seven-LED GPIO board, top view" width="640" height="159" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-seven-led-breakout" aria-label="Open the Seven-LED GPIO board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-seven-led-breakout/directory-3d-85df120a.webp" alt="Seven-LED GPIO board, 3D view" width="640" height="347" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-seven-led-breakout">Seven-LED GPIO board</a></p><p>Seven indicators connect host GPIOs through1 kΩ resistors to LED anodes, with cathodes at ground.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/glcd-breakout" aria-label="Open the GLCD breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/glcd-breakout/directory-top-1c258422.webp" alt="GLCD breakout, top view" width="640" height="507" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/glcd-breakout" aria-label="Open the GLCD breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/glcd-breakout/directory-3d-859c46c3.webp" alt="GLCD breakout, 3D view" width="640" height="491" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/glcd-breakout">GLCD breakout</a></p><p>This adapter interfaces a RepRapDiscount-style ST7920 graphic panel, encoder, buttons, buzzer and SD connection.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/led-bar-8" aria-label="Open the LED bar, 8 lamps guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/led-bar-8/directory-top-432d0740.webp" alt="LED bar, 8 lamps, top view" width="640" height="385" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/led-bar-8" aria-label="Open the LED bar, 8 lamps guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/led-bar-8/directory-3d-ab1df33f.webp" alt="LED bar, 8 lamps, 3D view" width="640" height="442" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/led-bar-8">LED bar, 8 lamps</a></p><p>Eight indicator LEDs switched by controller pins.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/led-breakout" aria-label="Open the LED breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/led-breakout/directory-top-c9e74003.webp" alt="LED breakout, top view" width="640" height="459" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/led-breakout" aria-label="Open the LED breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/led-breakout/directory-3d-20895a5c.webp" alt="LED breakout, 3D view" width="640" height="496" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/led-breakout">LED breakout</a></p><p>Seven low-current indicators make GPIO activity visible for bench debugging.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-ledsimple" aria-label="Open the LedSimple guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-ledsimple/directory-top-c167c163.webp" alt="LedSimple, top view" width="640" height="177" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-ledsimple" aria-label="Open the LedSimple guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-ledsimple/directory-3d-69af54ca.webp" alt="LedSimple, 3D view" width="640" height="348" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-ledsimple">LedSimple</a></p><p>This is a seven-channel GPIO indicator board: each host signal lights its corresponding LED through a resistor.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/linear-potentiometer-board" aria-label="Open the Linear potentiometer board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/linear-potentiometer-board/directory-top-2b0660df.webp" alt="Linear potentiometer board, top view" width="640" height="286" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/linear-potentiometer-board" aria-label="Open the Linear potentiometer board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/linear-potentiometer-board/directory-3d-d77be15e.webp" alt="Linear potentiometer board, 3D view" width="640" height="401" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/linear-potentiometer-board">Linear potentiometer board</a></p><p>A slider read on an analog input.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/rgb-led-board" aria-label="Open the RGB LED board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/rgb-led-board/directory-top-3ec20165.webp" alt="RGB LED board, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/rgb-led-board" aria-label="Open the RGB LED board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/rgb-led-board/directory-3d-412e8647.webp" alt="RGB LED board, 3D view" width="628" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/rgb-led-board">RGB LED board</a></p><p>Four colour LEDs mixed by three PWM outputs.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/rotary-potentiometer-board" aria-label="Open the Rotary potentiometer board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/rotary-potentiometer-board/directory-top-29b7dcd3.webp" alt="Rotary potentiometer board, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/rotary-potentiometer-board" aria-label="Open the Rotary potentiometer board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/rotary-potentiometer-board/directory-3d-1c16f349.webp" alt="Rotary potentiometer board, 3D view" width="624" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/rotary-potentiometer-board">Rotary potentiometer board</a></p><p>A knob read on an analog input.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/sd-audio-player" aria-label="Open the SD audio player guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/sd-audio-player/directory-top-49ea0ca0.webp" alt="SD audio player, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/sd-audio-player" aria-label="Open the SD audio player guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/sd-audio-player/directory-3d-7ba88b31.webp" alt="SD audio player, 3D view" width="627" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/sd-audio-player">SD audio player</a></p><p>Plays sound files from a microSD card.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/sd-card-breakout" aria-label="Open the SD card breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/sd-card-breakout/directory-top-f9d355bd.webp" alt="SD card breakout, top view" width="565" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/sd-card-breakout" aria-label="Open the SD card breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/sd-card-breakout/directory-3d-beb1cac5.webp" alt="SD card breakout, 3D view" width="637" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/sd-card-breakout">SD card breakout</a></p><p>A microSD socket on a Gadgeteer SPI connector, with card detect, an output buffer and a configurable chain socket.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/joystick-breakout" aria-label="Open the Thumb joystick breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/joystick-breakout/directory-top-cf0c5598.webp" alt="Thumb joystick breakout, top view" width="640" height="513" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/joystick-breakout" aria-label="Open the Thumb joystick breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/joystick-breakout/directory-3d-12d59c80.webp" alt="Thumb joystick breakout, 3D view" width="640" height="493" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/joystick-breakout">Thumb joystick breakout</a></p><p>A two-axis thumb stick with a push button.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/universal-panel-adapter" aria-label="Open the Universal panel adapter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/universal-panel-adapter/directory-top-26eb10d9.webp" alt="Universal panel adapter, top view" width="640" height="414" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/universal-panel-adapter" aria-label="Open the Universal panel adapter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/universal-panel-adapter/directory-3d-1a79f98a.webp" alt="Universal panel adapter, 3D view" width="640" height="453" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/universal-panel-adapter">Universal panel adapter</a></p><p>Connects legacy LCD and encoder panels through a local ATmega328P.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/wii-nunchuck-adapter" aria-label="Open the Wii Nunchuck adapter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/wii-nunchuck-adapter/directory-top-a4496d5f.webp" alt="Wii Nunchuck adapter, top view" width="417" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/wii-nunchuck-adapter" aria-label="Open the Wii Nunchuck adapter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/wii-nunchuck-adapter/directory-3d-6d83a86a.webp" alt="Wii Nunchuck adapter, 3D view" width="576" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/wii-nunchuck-adapter">Wii Nunchuck adapter</a></p><p>Plugs a Nunchuk controller into an I2C socket.</p></td>
  </tr>
</tbody>
<tbody aria-labelledby="host-adapters-and-prototyping">
  <tr class="extension-board-category"><th id="host-adapters-and-prototyping" colspan="3" scope="rowgroup">Host adapters and prototyping</th></tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/arduino-adapter" aria-label="Open the Arduino adapter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/arduino-adapter/directory-top-51a3c786.webp" alt="Arduino adapter, top view" width="640" height="310" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/arduino-adapter" aria-label="Open the Arduino adapter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/arduino-adapter/directory-3d-ab06f8dd.webp" alt="Arduino adapter, 3D view" width="640" height="411" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/arduino-adapter">Arduino adapter</a></p><p>A carrier that connects an Arduino Uno-format shield to five Gadgeteer sockets of a controller, with software-configured signal direction and two Qwiic ports.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/arduino-expansion-shield" aria-label="Open the Arduino expansion shield guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/arduino-expansion-shield/directory-top-03895a9a.webp" alt="Arduino expansion shield, top view" width="640" height="337" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/arduino-expansion-shield" aria-label="Open the Arduino expansion shield guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/arduino-expansion-shield/directory-3d-9f1985e4.webp" alt="Arduino expansion shield, 3D view" width="640" height="422" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/arduino-expansion-shield">Arduino expansion shield</a></p><p>A shield that gives an Arduino Due six Gadgeteer sockets and a Qwiic port, with switched signals and current-limited supply rails.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/beaglebone-breakout" aria-label="Open the BeagleBone breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/beaglebone-breakout/directory-top-8e8bc793.webp" alt="BeagleBone breakout, top view" width="477" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/beaglebone-breakout" aria-label="Open the BeagleBone breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/beaglebone-breakout/directory-3d-2909be46.webp" alt="BeagleBone breakout, 3D view" width="554" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/beaglebone-breakout">BeagleBone breakout</a></p><p>A buffered 3.3 V UART interface between a Gadgeteer U socket and the BeagleBone Black P9 header.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/breadboard-board" aria-label="Open the Breadboard board guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/breadboard-board/directory-top-bcddf2a4.webp" alt="Breadboard board, top view" width="459" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/breadboard-board" aria-label="Open the Breadboard board guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/breadboard-board/directory-3d-b45addbe.webp" alt="Breadboard board, 3D view" width="591" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/breadboard-board">Breadboard board</a></p><p>This board exposes seven Gadgeteer GPIO contacts and protected supply rails on a breadboard-friendly eleven-contact header.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-breakoutpins" aria-label="Open the BreakoutPins guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-breakoutpins/directory-top-30211a18.webp" alt="BreakoutPins, top view" width="640" height="468" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-breakoutpins" aria-label="Open the BreakoutPins guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-breakoutpins/directory-3d-2563b204.webp" alt="BreakoutPins, 3D view" width="640" height="479" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-breakoutpins">BreakoutPins</a></p><p>This is a passive one-to-one ten-contact breakout and daisy-chain board.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-breakoutterm" aria-label="Open the BreakoutTerm guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-breakoutterm/directory-top-bc73c5de.webp" alt="BreakoutTerm, top view" width="640" height="495" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-breakoutterm" aria-label="Open the BreakoutTerm guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-breakoutterm/directory-3d-c4028ab3.webp" alt="BreakoutTerm, 3D view" width="640" height="477" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-breakoutterm">BreakoutTerm</a></p><p>This passive breakout moves a ten-contact host interface to a screw-terminal row and repeats it on another host connector.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/chip-breakout-board" aria-label="Open the Chip Breakout Board (C.H.I.P) guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/chip-breakout-board/directory-top-35cce750.webp" alt="Chip Breakout Board (C.H.I.P), top view" width="640" height="407" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/chip-breakout-board" aria-label="Open the Chip Breakout Board (C.H.I.P) guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/chip-breakout-board/directory-3d-436bfc7a.webp" alt="Chip Breakout Board (C.H.I.P), 3D view" width="640" height="460" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/chip-breakout-board">Chip Breakout Board (C.H.I.P)</a></p><p>Connects a C.H.I.P. single-board computer to Smoothieboard over UART and provides a power path.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-chip-dip-computer-carrier" aria-label="Open the C.H.I.P. DIP computer carrier guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-chip-dip-computer-carrier/directory-top-7027d9ad.webp" alt="C.H.I.P. DIP computer carrier, top view" width="283" height="428" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-chip-dip-computer-carrier" aria-label="Open the C.H.I.P. DIP computer carrier guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-chip-dip-computer-carrier/directory-3d-63f5e78e.webp" alt="C.H.I.P. DIP computer carrier, 3D view" width="531" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-chip-dip-computer-carrier">C.H.I.P. DIP computer carrier</a></p><p>Companion-computer carrier for a C.H.I.P. Linux computer and the older Smoothieboard2 interface, with a regulator, serial indicators and two grounded pushbuttons.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/cpld-adapter" aria-label="Open the CPLD adapter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/cpld-adapter/directory-top-2c1b9594.webp" alt="CPLD adapter, top view" width="640" height="391" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/cpld-adapter" aria-label="Open the CPLD adapter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/cpld-adapter/directory-3d-72f1a657.webp" alt="CPLD adapter, 3D view" width="640" height="447" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/cpld-adapter">CPLD adapter</a></p><p>A MachXO2 CPLD between controller STEP/DIR/ENABLE signals and a 5 V logic receiver.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/d-sub-input-adapter" aria-label="Open the D-sub input adapter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/d-sub-input-adapter/directory-top-19942d8a.webp" alt="D-sub input adapter, top view" width="419" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/d-sub-input-adapter" aria-label="Open the D-sub input adapter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/d-sub-input-adapter/directory-3d-802a7167.webp" alt="D-sub input adapter, 3D view" width="512" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/d-sub-input-adapter">D-sub input adapter</a></p><p>The controller end of a DE-9 extension for a Gadgeteer socket: seven signals, 5 V and ground onto a DE-9 cable.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/d-sub-output-adapter" aria-label="Open the D-sub output adapter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/d-sub-output-adapter/directory-top-445b00aa.webp" alt="D-sub output adapter, top view" width="486" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/d-sub-output-adapter" aria-label="Open the D-sub output adapter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/d-sub-output-adapter/directory-3d-d108e390.webp" alt="D-sub output adapter, 3D view" width="522" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/d-sub-output-adapter">D-sub output adapter</a></p><p>The remote end of a DE-9 extension for a Gadgeteer socket: seven signals and 5 V in, a socket and a locally made 3.3 V out.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-dual-digital-potentiometer" aria-label="Open the Dual-device I2C digital potentiometer guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-dual-digital-potentiometer/directory-top-12898e2c.webp" alt="Dual-device I2C digital potentiometer, top view" width="520" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-dual-digital-potentiometer" aria-label="Open the Dual-device I2C digital potentiometer guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-dual-digital-potentiometer/directory-3d-c2cb4744.webp" alt="Dual-device I2C digital potentiometer, 3D view" width="624" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-dual-digital-potentiometer">Dual-device I2C digital potentiometer</a></p><p>Two MCP44X1-family devices expose four wiper outputs each.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/esp32-devkit-expansion-host" aria-label="Open the ESP32 DevKit expansion host guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/esp32-devkit-expansion-host/directory-top-6c7af415.webp" alt="ESP32 DevKit expansion host, top view" width="487" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/esp32-devkit-expansion-host" aria-label="Open the ESP32 DevKit expansion host guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/esp32-devkit-expansion-host/directory-3d-7e3b173c.webp" alt="ESP32 DevKit expansion host, 3D view" width="610" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/esp32-devkit-expansion-host">ESP32 DevKit expansion host</a></p><p>A carrier that gives an ESP32-DevKitC-32E five Gadgeteer sockets and an I²C connector, with series resistors and ESD protection.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-five-port-header-adapter" aria-label="Open the Five-port expansion header adapter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-five-port-header-adapter/directory-top-70ef2f4b.webp" alt="Five-port expansion header adapter, top view" width="321" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-five-port-header-adapter" aria-label="Open the Five-port expansion header adapter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-five-port-header-adapter/directory-3d-0fec0216.webp" alt="Five-port expansion header adapter, 3D view" width="500" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-five-port-header-adapter">Five-port expansion header adapter</a></p><p>This passive carrier converts five ten-contact Gadgeteer ports into seven-signal2.54 mm socket rows and shared power breakouts.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/intel-edison-breakout" aria-label="Open the Intel Edison breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/intel-edison-breakout/directory-top-95022bcd.webp" alt="Intel Edison breakout, top view" width="581" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/intel-edison-breakout" aria-label="Open the Intel Edison breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/intel-edison-breakout/directory-3d-b4feaf99.webp" alt="Intel Edison breakout, 3D view" width="640" height="517" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/intel-edison-breakout">Intel Edison breakout</a></p><p>A carrier for the Intel Edison module with its own regulator, a translated serial link to a controller and a USB Micro-B port.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/papilio-adapter" aria-label="Open the Papilio adapter guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/papilio-adapter/directory-top-f221a4a8.webp" alt="Papilio adapter, top view" width="507" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/papilio-adapter" aria-label="Open the Papilio adapter guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/papilio-adapter/directory-3d-f40f09b4.webp" alt="Papilio adapter, 3D view" width="609" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/papilio-adapter">Papilio adapter</a></p><p>A passive adapter from a Gadgeteer socket to the eight-signal Papilio FPGA wing header, with 470 ohm series resistors.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/parallel-port-breakout" aria-label="Open the Parallel-port bench test jig guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/parallel-port-breakout/directory-top-fc90bbf2.webp" alt="Parallel-port bench test jig, top view" width="446" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/parallel-port-breakout" aria-label="Open the Parallel-port bench test jig guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/parallel-port-breakout/directory-3d-3597755f.webp" alt="Parallel-port bench test jig, 3D view" width="597" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/parallel-port-breakout">Parallel-port bench test jig</a></p><p>A bench fixture with digital isolators for exercising twelve parallel-port outputs and five inputs against a dummy DB25.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/perma-proto-breadboard" aria-label="Open the Perma-proto breadboard guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/perma-proto-breadboard/directory-top-c281d4a1.webp" alt="Perma-proto breadboard, top view" width="640" height="350" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/perma-proto-breadboard" aria-label="Open the Perma-proto breadboard guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/perma-proto-breadboard/directory-3d-8cc8a4e0.webp" alt="Perma-proto breadboard, 3D view" width="640" height="450" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/perma-proto-breadboard">Perma-proto breadboard</a></p><p>Use this passive board to solder a low-voltage prototype on existing Smoothieboard pins, with power lamps and a second connector you wire yourself.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/tm1638-spindle-panel" aria-label="Open the TM1638 spindle panel guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/tm1638-spindle-panel/directory-top-67d720c4.webp" alt="TM1638 spindle panel, top view" width="640" height="260" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/tm1638-spindle-panel" aria-label="Open the TM1638 spindle panel guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/tm1638-spindle-panel/directory-3d-09fd94a5.webp" alt="TM1638 spindle panel, 3D view" width="640" height="389" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/tm1638-spindle-panel">TM1638 spindle panel</a></p><p>An eight-digit display and eight-key Gadgeteer operator panel for the Smoothieware V2 electronic leadscrew.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/raspberry-pi-expansion-hat" aria-label="Open the Raspberry Pi 40-pin expansion HAT guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/raspberry-pi-expansion-hat/directory-top-c40941f9.webp" alt="Raspberry Pi 40-pin expansion HAT, top view" width="603" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/raspberry-pi-expansion-hat" aria-label="Open the Raspberry Pi 40-pin expansion HAT guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/raspberry-pi-expansion-hat/directory-3d-bd46cc08.webp" alt="Raspberry Pi 40-pin expansion HAT, 3D view" width="640" height="503" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/raspberry-pi-expansion-hat">Raspberry Pi 40-pin expansion HAT</a></p><p>A Raspberry Pi 40-pin HAT with five Gadgeteer sockets and a Qwiic port, with series resistors and ESD protection on every GPIO.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/raspberry-pi-zero-breakout" aria-label="Open the Raspberry Pi Zero breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/raspberry-pi-zero-breakout/directory-top-ddf7034c.webp" alt="Raspberry Pi Zero breakout, top view" width="439" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/raspberry-pi-zero-breakout" aria-label="Open the Raspberry Pi Zero breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/raspberry-pi-zero-breakout/directory-3d-42dff5b8.webp" alt="Raspberry Pi Zero breakout, 3D view" width="587" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/raspberry-pi-zero-breakout">Raspberry Pi Zero breakout</a></p><p>A Raspberry Pi Zero carrier with a buffered serial link to a controller, a power input and a supply selector.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-raspberry-pi-zero-ethernet" aria-label="Open the Raspberry Pi Zero carrier with Ethernet guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-raspberry-pi-zero-ethernet/directory-top-41d794c0.webp" alt="Raspberry Pi Zero carrier with Ethernet, top view" width="640" height="492" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-raspberry-pi-zero-ethernet" aria-label="Open the Raspberry Pi Zero carrier with Ethernet guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-raspberry-pi-zero-ethernet/directory-3d-c6d4d768.webp" alt="Raspberry Pi Zero carrier with Ethernet, 3D view" width="640" height="479" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-raspberry-pi-zero-ethernet">Raspberry Pi Zero carrier with Ethernet</a></p><p>This companion-computer carrier adds an ENC28J60-I/ML SPI Ethernet controller to a Raspberry Pi Zero interface.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/historical-raspberry-pi-zero-interface" aria-label="Open the Raspberry Pi Zero carrier interface guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/historical-raspberry-pi-zero-interface/directory-top-a76bf4e3.webp" alt="Raspberry Pi Zero carrier interface, top view" width="640" height="294" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/historical-raspberry-pi-zero-interface" aria-label="Open the Raspberry Pi Zero carrier interface guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/historical-raspberry-pi-zero-interface/directory-3d-de4f33fb.webp" alt="Raspberry Pi Zero carrier interface, 3D view" width="640" height="403" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/historical-raspberry-pi-zero-interface">Raspberry Pi Zero carrier interface</a></p><p>This carrier connects a Pi Zero’s GPIO/UART to an earlier Smoothieboard2 host connector and provides a regulator and serial indicator circuitry.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/raw-pins-breakout" aria-label="Open the Raw pins breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/raw-pins-breakout/directory-top-e5c0b035.webp" alt="Raw pins breakout, top view" width="462" height="520" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/raw-pins-breakout" aria-label="Open the Raw pins breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/raw-pins-breakout/directory-3d-f55d426f.webp" alt="Raw pins breakout, 3D view" width="590" height="520" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/raw-pins-breakout">Raw pins breakout</a></p><p>Passive ten-contact Gadgeteer breakout for compatible low-voltage signals.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/raw-pins-screw-terminal-breakout" aria-label="Open the Raw pins screw terminal breakout guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/raw-pins-screw-terminal-breakout/directory-top-ccaca2bc.webp" alt="Raw pins screw terminal breakout, top view" width="640" height="447" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/raw-pins-screw-terminal-breakout" aria-label="Open the Raw pins screw terminal breakout guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/raw-pins-screw-terminal-breakout/directory-3d-4d4201fa.webp" alt="Raw pins screw terminal breakout, 3D view" width="640" height="479" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/raw-pins-screw-terminal-breakout">Raw pins screw terminal breakout</a></p><p>Exposes low-voltage signal, rail and ground contacts at screw terminals, with a downstream chain port.</p></td>
  </tr>
  <tr>
    <td class="extension-board-picture"><a href="/extensions/teensy-expansion-host" aria-label="Open the Teensy 4.1 expansion host guide (top view)"><img src="https://assets.smoothieware.org/images/extensions/teensy-expansion-host/directory-top-1331d804.webp" alt="Teensy 4.1 expansion host, top view" width="640" height="472" loading="lazy" decoding="async"></a></td>
    <td class="extension-board-picture"><a href="/extensions/teensy-expansion-host" aria-label="Open the Teensy 4.1 expansion host guide (3D view)"><img src="https://assets.smoothieware.org/images/extensions/teensy-expansion-host/directory-3d-7b8dec45.webp" alt="Teensy 4.1 expansion host, 3D view" width="640" height="476" loading="lazy" decoding="async"></a></td>
    <td><p class="extension-board-name"><a href="/extensions/teensy-expansion-host">Teensy 4.1 expansion host</a></p><p>A carrier that gives a Teensy 4.1 six Gadgeteer sockets and an I²C connector, with series resistors and ESD protection.</p></td>
  </tr>
</tbody>
</table>
</div>
