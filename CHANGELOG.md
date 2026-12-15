# Changelog

Notable user-visible documentation changes. No earlier changelog or release tags were present; the initial history below is backfilled from relevant repository commits.

History: see CHANGELOG.archive.md.

## [Unreleased]

### Added
- Add an opt-in Meta (Facebook) advertising cookie banner and a privacy page at /privacy.
- Add a numbered board tour to the Smoothieboard V2 Prime page: point at or tap a number on the board drawing to see what each part is.
- Add a printer fan wiring guide for V1 and Prime. Explain fan output protection, thermistor wiring, and how to add up heater loads on a shared supply.
- The PT100 guide now compares the Smoothieware V1 settings and wiring for PT100 and PT1000 probes and explains the firmware support on V2.
- New ROS page at /robot-operating-system: the micro-ROS firmware for Smoothieboard V2 Prime (flashing, configuration, connecting, use, interfaces). /ros redirects to it; the previous USB and G-code ROS guide is now a chapter of it. The micro-ROS Prime firmware binary is available for download from it.

### Changed

- Redraw the older wiring diagrams and schematics (power, stepper motors, endstops, thermistors, buttons, MOSFET outputs, fans, solid state relays, external drivers, K40 wiring, VFD, pull resistors, breadboard series and others) in the current dark style, with separate Smoothieboard v1 and v2 versions where the wiring is documented for both. Pages that already use the newer V1 SVG diagrams keep them.

- Perma-proto breadboard guide rewritten for board v18 (100 x 60 mm): local images, board-specific chaining figure, project drawings redone, troubleshooting table, calculations appendix.
- LED breakout guide rewritten for board v19 (30 x 25 mm), switch-module configuration checked against the firmware, local directory thumbnails.
- SPI hub guide rewritten for board v15 (58 x 34 mm), chip-select order matching the SPI sensor boards, configuration checked against the firmware.
- Power supply connector board guide rewritten (v25): installation steps, supply-aligned wiring figure, chaining and solder-link map, output examples, troubleshooting.
- Simple PT100 amplifier guide rewritten for board v23 (40 x 30 mm), configuration through the thermistor module checked against the firmware, calibration and PT500 warnings.
- CAN bus adapter guide rewritten for board v23 (48 x 38 mm), with an honest note that Smoothieware has no CAN support yet.
- SPI thermocouple breakout guide rewritten for board v17 (30 x 34 mm, MAX31855K, four boards chainable), new wiring figures and configuration checked against the firmware.
- Link Smoothieboard V2 Prime and Core to their product listings and put technical specifications at the top of the board selection section.

- Link to the extension board catalog from the V2 buying guide, simplify the homepage purchase banner, and put Prime and Core last in the board quick reference.

- Compare Smoothieboard V2 Prime and Core in the buying guide, link directly to RoboSprout’s products, and point the homepage and machine landing pages to the relevant board choices. Replace the old Prime price and delivery estimate with the retailer listing.

- Update Smoothieboard V1 board art, pin diagrams, wiring figures and status LED illustrations across the documentation.

- Review the documentation page by page, improve links between guides, and replace whole-article embeds with local instructions where useful. Update the wiki editing guide for generated titles, headings and contents navigation.
- Bring ten extension-board guides into alignment with shared mounting, wiring and configuration examples.
- Refresh ten extension-board guides with verified drawings, renders and downloads, and add the Basic H-bridge guide.
- Small MOSFET advanced output v31: 60 x 60 mm (was 60 x 87), 5 mm terminals with 2.54 mm rows and XT30, rated 3.5 A (pin rows 2.2 A), seven firmware-checked examples; lamp row not on the edge, one A0 schematic sheet.
- Single-channel AC relay v21: mains clearance 9.81 mm (was 8.84), population boards with own libraries and parity 0/0/0, figures scroll sideways on narrow screens, guide with six firmware-checked examples; lights not in one row and one hole off the corner (mains block).
- Large MOSFET output v19: 70 x 60 mm (was 74 x 76), 15 A fuse with either connector, 5 mm terminal alternative to XT30, rated power paths at least 12.5 A (calculated), guide revised; no 2.54 mm pin row on purpose (cannot carry the current).
- Seven-channel AC relay v19: blue channel LEDs plus red 5 V and yellow 12 V power lights with cut links, four more cable-tie holes, links moved to the back, datasheet links and appendix added to the guide; compact outline, corner holes and single LED row remain unmet (mains spacing).
- RS-485 spindle control breakout v22: 50 x 50 mm, outward 5 mm terminal with 2.54 mm row, RJ11 jack with swap links, five lights, corner holes; guide rewritten with honest firmware wording (SmoothieV2 has no Modbus, V1 supports Huanyang only).
- Laser PSU adapter board v29: rule set restored (field-wiring clearance enforced), 5 mm terminals with 2.54 mm rows, firmware configuration re-verified, guide updated with safety-switch wiring section and new flow-switch drawing; styled schematic not yet redrawn for v29.
- Differential SPI signal extender v19 (host and remote): design finished (v18 had 19 and 24 unrouted connections), 12 V protection block with lights, 5 mm terminals with 2.54 mm rows, guide rewritten with thermocouple example; cable length calculated at 25 m for 1 MHz, not measured.
- Input protector v18: Gadgeteer input and chaining on one pin, isolated 9-36 V industrial input and isolated 3.3/5 V logic input with sensor supply, 5 mm terminals with 2.54 mm rows, guide rewritten with seven real-life isolation examples; cable-tie holes unmet, functional isolation only.
- Inductive proximity sensor adapter v23: Gadgeteer socket and chaining, 4-way sensor terminal and 2.54 mm rows, six lights, 6-36 V NPN/PNP input stage with protected 3.3 V output, guide rewritten with seven configuration examples.
- Differential signal extender v16 (transmitter and receiver): design finished (v15 receiver had 27 unrouted connections), outward 5 mm terminal with 2.54 mm row, guide rewritten with five real-world wiring examples.
- Advanced endstop and probe input board v26: 130 x 35 mm (33 % smaller), 5 mm screw terminals with a 2.54 mm row behind each, guide rewritten with five real-world wiring examples; cable-tie holes and one A0 schematic sheet remain unmet.
- Screw terminals face out past the board edge on the small MOSFET output board (v30, load terminal pin numbers swapped) and the differential STEP/DIR/EN remote board (v32, pin numbers reversed); the differential extender guide now warns that the remote board design is unfinished.
- Mechanical relay boards: the 12 V coil supply screw terminal now faces out past the board edge (seven-channel AC v18, seven-channel DC v25, single-channel AC v20, single-channel DC v21); its contact numbers are swapped (1 = 0 V, 2 = +12 V) and a not-fitted 2.54 mm pin pair sits behind it.
- Screw terminals now face out past the board edge (guides updated): three-channel A5984 stepper driver v14, Leadshine-like external stepper driver v23 (motor terminal contact numbers reversed), Pololu driver breakout v40 (input terminal contact numbers swapped).
- Basic H-bridge board guide updated for revision 5: screw terminals now face out past the board edges.
- HX711 load cell amplifier guide rewritten for revision 18: wiring, terminal labels, mounting, chaining, datasheets.
- Hall endstop breakout guide rewritten for revision 20: wiring, magnet mounting, configuration examples, datasheets.
- FSR breakout board guide rewritten for revision 21: wiring, bed mounting, configuration examples, datasheets.
- Hall effect sensor board guide updated for revision 2: wiring, magnet placement, chaining, datasheets.
- Filament progress sensor guide updated for revision 31: wiring, holder drawing, solder links, datasheets.
- Filament encoder guide updated for revision 16: wiring, assembly drawing, configuration examples, datasheets.
- Extension catalog: the spindle board comparison page is no longer listed as a board; it is linked from the introduction.
- Basic endstop inputs guide rewritten for revision 5 with real-artwork sensor wiring figures and configuration examples.
- BLTouch-like probe guide rewritten: pin warnings, full wiring diagrams, configuration examples, BLTouch comparison and chip datasheet appendices.
- Carvera wireless-probe page: top warning that the board is not designed, with a contact address. Servo-control guide: real-artwork wiring figure and verified configuration for board v27.
- Nine-axis IMU guide updated to the 40 x 30 mm revision 3: lights, links, real-artwork wiring and chaining figures.
- Three-axis accelerometer guide updated to revision 2: lights, rear links, real-artwork wiring and chaining figures.
- ACS712 current sensor guide updated to the 50 x 40 mm revision 3: real-artwork wiring and chaining figures, configuration examples.
- Three-channel A5984 stepper driver guide updated to revision 13: corrected XT30 polarity, 60 x 90 mm board, new control pin order, redrawn diagrams.

- Position feedback guide updated to revision 37: new board drawing, tour, lights and links, wiring diagram, mounting drawing, Prime header G_E; removes the wrong G_F header appendix.


### Fixed

- Repair broken internal links and missing images, preserve old addresses and anchors, and fix Markdown rendering in the compilation guides.
- Three-channel A5984 board drawing now shows the INPUT Y socket, the electrolytic capacitors and the screw terminals as the real parts.
- Allegro stepper driver breakout guide shows revision 21, which corrects the reversed XT30 power connector.

- Pololu driver breakout guide updated to revision 39: corrected stepping mode (1/16 step as drawn, not full step) and steps-per-millimetre examples, XT30 contact polarity, new board drawing, tour, link table, cooling and mounting drawings.


### Fixed

- Added reversed-polarity warnings for the XT30 power input on the Allegro stepper driver breakout and the three-channel A5984 stepper driver board.


### Changed

- Leadshine-like external stepper driver guide and board-list pictures updated to board revision v22.
- Leadshine-like external stepper driver guide: wiring drawing of a real installation (Prime G_E ribbon, fused motor supply, XT30 option, motor), four firmware-checked configuration examples with the unsupported cases, a flat connector table, a TMC2590 and AO4611 datasheet appendix, and a mounting-drawing label fix.

### Added
- New Bounce Stop debouncer guide (successor to the 2016 BounceStop page) with wiring figures and configuration examples.

- Added a guide and catalog entry for the redesigned multi-motor single-axis splitter, with wiring, configuration and mounting dimensions; the original board page links to it.

### Changed

- Updated the Leadshine-like external servo driver guide for the 102.5 x 77 mm board with screw-terminal or XT30 power entry and a seven-light row: new drawing, pinouts, wiring, mounting dimensions, Smoothieware V2 step/direction examples and chip datasheets.
- Added a contact callout at the top of 47 extension-board configuration sections where firmware support is missing or incomplete.

- Rewrite all the landing pages as Smoothieboard v2 sales pages, with board photos and renders, prices, shop buttons and the reasons to pick Smoothie for each use.
- Cut the table background out of the board photos on the landing pages, with see-through mounting holes and a soft shadow.
- Add an extension boards section to every landing page, with a link to the full list, relevant boards and a wiring drawing to a Smoothieboard v2.

### Added

- The extension-boards index now shows each board as a flat top view and a 3D view side by side, followed by its link and description.

- Document the TM1638 spindle panel, including Prime wiring, leadscrew setup, expansion connector mapping and enclosure dimensions.

- Document the external STEP/DIR breakout with indicators, including its contact map, shared-enable behaviour, three-drive setup and mounting drawing.

- Update the wiki editing guide for generated contents navigation, short replacements for article embeds, and board compatibility links.
- Clarify getting started, H-Bot and CoreXY, wiring, and joystick setup.
- Clarify usage notes for G10, G17, G20, RepRap G28, G30, G54, G90 and G91.
- Clarify the extruder configuration formats and the experimental Forth guide’s scope.
- Clarify the wireless master’s connector and link-loss checks.
- Clarify the wireless extender’s supply links and unloaded checks.
- Clarify the Nunchuck adapter’s mounting and first read.
- Clarify the water flow adapter’s supply and pulse checks.
- Clarify mounting and bus identification on the vl53l1x distance sensor.
- Clarify mounting and the tap test on the vibration sensor board.
- Clarify USB power and the first serial console test.
- Clarify the power jumper and ribbon checks on the universal panel adapter.
- Clarify module wiring and echo timing on the ultrasonic distance sensor.
- Clarify the UART breakout adapter wiring and console test.
- Clarify the three-channel A5984 startup and first move.
- Clarify the accelerometer orientation and device identification.
- Clarify Teensy module orientation and cable setup.
- Clarify the Trinamic driver’s split harness and unloaded test.
- Clarify the Allegro driver’s current and power-up checks.
- Clarify how to choose a spindle control breakout.
- Clarify the MAX31856 board identification and bench setup.
- Clarify four-wire RTD wiring and driver requirements.
- Clarify the SPI I/O expander’s first pin test.
- Clarify the SPI hub clock links and first socket test.
- Clarify the first measurements for the spectral analysis board.
- Clarify startup and reading validity for the carbon dioxide sensor board.
- Clarify the keypad mount and row-by-row scan.
- Clarify the unloaded control test on the single-channel solid-state relay.
- Clarify the basic MOSFET board’s command and load wiring.
- Clarify the bench wiring for the single-channel small MOSFET.
- Clarify the bench wiring for the single-channel large MOSFET.
- Clarify the unloaded test on the single-channel DC relay.
- Clarify the unloaded test on the single-channel AC relay.
- Clarify the four-wire PT100 connection and bench reference check.
- Clarify the unloaded bench test for the seven-channel DC relay board.
- Clarify the unloaded bench test for the seven-channel AC relay board.
- Clarify setup prerequisites for the servo controller board.
- Clarify the Wi-Fi bridge UARTs and first console test.
- Clarify the SD card breakout hookup and supply check.
- Clarify the SD audio player card and connector setup.
- Clarify the disconnected wiring checks for the RS-485 spindle adapter.
- Clarify the bench setup for the rotary potentiometer board.
- Clarify the bench setup for the rotary encoder handwheel interface.
- Clarify the bench setup for the rgb led board.
- Clarify the RFID module setup and first tag test.
- Clarify the bench button test on the raw pins screw terminal breakout.
- Clarify the bench button test on the raw pins breakout.
- Clarify the Pi Zero breakout header and serial setup.
- Clarify the Raspberry Pi HAT header and power checks.
- Clarify the Qwiic adapter supply and bus checks.
- Clarify the pressure sensor bench readings and pickup check.
- Clarify the power supply connector board’s mains-off checks and enclosed startup.
- Clarify the position feedback board’s encoder and driver requirements.
- Clarify the Pololu driver wiring and module current limit.
- Clarify the Perma-Proto button bench checks.
- Clarify the parallel-port breakout’s disconnected bench checks.
- Clarify the Papilio adapter bench switch test.
- Clarify the isolated-side meter test.
- Clarify the nine-axis IMU mounting and first chip ID check.
- Clarify the stationary input test for the mechanical endstop breakout.
- Clarify the first-channel test for the long-distance extender.
- Clarify the bench setup for the linear potentiometer board.
- Clarify the bench setup for the led matrix 8x8.
- Clarify the LED breakout wiring and active-low lamp test.
- Clarify the LED bar power-up and the first lamp test.
- Clarify the split Prime harness and driver startup checks.
- Clarify the setup prerequisites and unloaded servo-drive test.
- Clarify the bench-test isolation instructions for the laser supply adapter.
- Clarify the Class 2 emitter mounting and interlock test.
- Clarify laser enclosure requirements and the difference between bare diodes and driven modules.
- Clarify the laser barrier warning and stationary beam check.
- Clarify the joystick breakout bench checks and available chain contacts.
- Clarify the Edison carrier supply selector and UART test.
- Clarify the bench and first homing checks for the Input Protector.
- Clarify the bench test for the infrared remote receiver.
- Clarify the bench test for the infrared remote emitter.
- Clarify the solder-link setup and stationary test for the inductive sensor adapter.
- Clarify the load-cell checks and filament-scale calibration on the HX711 board.
- Clarify the probe hookup and monitoring configuration on the historical thermocouple interface.
- Clarify the level conversion and bench test for ThermistorTrigger.
- Clarify the two-wire probe hookup for the historical SPI PT100 board.
- Clarify the separate supplies and inverted signals on the historical SPI opto-isolator.
- Clarify the shared bus and individual chip selects on the historical SPI hub.
- Correct the gate-drive check for the historical Small MOSFET kicad layout.
- Correct the gate-drive check for the historical Small MOSFET eagle layout.
- Clarify the buffered A-min bench test on the historical six-axis breakout.
- Clarify the signal and current path on the historical seven-LED breakout.
- Clarify the receive voltage and cable checks for the historical RS-232 adapter.
- Clarify the power and serial-console hookup for the historical Pi Zero interface.
- Clarify the power and serial-console hookup for the historical Pi Zero Ethernet carrier.
- Clarify the shared bus and wiring checks for the historical Qwiic hub.
- Clarify the bench inputs and outputs on the historical PWM I/O board.
- Clarify the 5 V button signal and supply checks on PiPower.
- Clarify the shared supply and stationary input check for OptoIsoStop.
- Clarify the drive input checks for the historical single-axis splitter.
- Clarify the mechanical endstop input check and onboard pull-up.
- Clarify the supply limit and unloaded test for the historical high-current level shifter.
- Clarify the one-LED test on the historical LEDSimple board.
- Correct the gate-drive check for the KiCad Large MOSFET board.
- Correct the gate-drive check for the original Large MOSFET board.
- Clarify the USB-powered JaUART console hookup and test.
- Clarify the shared rails and pin mapping on the historical five-port adapter.
- Clarify the bench checks for the historical toolhead harness without motor wiring.
- Clarify the bench checks for the historical extruder harness with motor wiring.
- Clarify the ExtraEndstops voltage selector and add a stationary switch check.
- Clarify the external stepper breakout test and logic-level checks.
- Clarify the wiper order check on the historical dual digital potentiometer board.
- Clarify the DIP switch board pull-up jumpers and stationary input test.
- Clarify the 3.3 V supply and RJ45 cable restrictions for the historical SPI extender.
- Clarify the power and serial-console wiring for the historical C.H.I.P. computer carrier.
- Clarify the reversed terminal order and stationary button test on BreakoutTerm.
- Clarify the firmware halt button example for the historical header breakout.
- Clarify the BounceStop adapter wiring and add a stationary switch check.
- Clarify cooling, enable polarity and motor wiring for the historical A5984 stepper driver.
- Clarify the bench contact test and wiring on the historical 3.3 V to 5 V level shifter.
- Clarify how to check both Hall endstop states before trying to home the machine.
- Add the basic H-bridge draft page and list it next to the advanced encoder board.

- Publish the RS232 BREAKOUT (bouni) v01 board drawing, connector tour, mounting dimensions, and schematic.

- Added the Bouni RS-232 spindle control wiring guide and listed the design on the homepage, in the extension-board directory and on the spindle family page.

- Troubleshooting page: the "Prepare your config" step now shows, in two columns with screenshots, how to share a config file with Pastebin or GitHub Gist.
- Every page now has one large title made from its address, and a table of contents beside the text.
- Troubleshooting page: shorter problem headings, the full symptom is now the first line under each. Old links still work.
- Long tables of contents (over 20 entries) now leave out the deepest headings, main chapters always stay.

### Changed

- Show both mounting holes in the External STEP/DIR signal breakout guide and catalog drawing. Add a three-drive application with buffered inputs and separate motor power.

- Update the analog spindle breakout guide, catalog and spindle chooser with the compact board drawing, connector options, two bench examples, mounting dimensions and matching downloads.

- Clarify the Hall-effect sensor’s analog inputs and how to calibrate a magnet for distance.

- Clarify the graphic LCD panel halt test and what firmware the screen needs.

- Clarify the servo board’s supply and signal selectors and how to check the first channel without a servo.

- Clarify logic gate startup and the voltage check before connecting an output to Smoothie.

- Clarify how to set and check the force-sensor breakout before probing.

- Clarify the optical filament sensor’s driver requirement and link the pulse-output encoder for SmoothieV2.

- Clarify filament encoder calibration and link the Hall sensor pairing back to its configuration example.

- Update the Basic H-bridge guide to v04 with wiring and mounting drawings, matching downloads, selectable fan power and three worked uses.

- Clarify the ESP32 expansion host’s boot pins and how to seat the DevKit before testing a buzzer.

- Clarify the first switch test and normally closed input behavior in the basic endstop board guide.

- Clarify the input test and firmware halt example in the advanced endstop and probe board guide.

- Clarify link wiring and drive timing in the differential step, direction and enable extender guide.

- Clarify the differential SPI extender’s separate power wiring and clock limit.

- Clarify what the differential signal extender can drive and how to check the receiver before hookup.

- Clarify device addresses, drivers and the untested remote count for the differential I2C extender.

- Clarify how to match the debug probe firmware to the board and use its recovery header.

- Clarify the DC solid-state relay limits and the need for independent heater protection.

- Clarify the D-sub output adapter bench test and link the companion input adapter.

- Clarify the D-sub input adapter button test and link the matching output adapter and independent stop circuit.

- Clarify programmer compatibility and the unloaded output checks in the CPLD adapter guide.

- Clarify power selection and the serial console check in the C.H.I.P. breakout guide.

- Clarify UART module orientation and the serial console test on the adapter breakout.

- Explain how to avoid address conflicts when adding a keypad or another I2C device beside the character LCD.

- Identify the Carvera probe interface pinout and receiver behavior as proposals.

- Clarify where to fit CAN bus terminators and what the adapter’s silent input does.

- Clarify how to check the camera remote socket and test focus and shutter before connecting the camera.

- Clarify buzzer supply selection and how to avoid a command conflict in the bench test.

- Clarify the button board examples and how to share a button with the next board.

- Clarify the breadboard button examples and link the independent stop circuit.

- Clarify which steps can be tested on the bench in the BLTouch-style probe guide.

- Clarify signal direction, power precautions and the bench test in the level-shifting board guide.

- Clarify how to wire and test the BeagleBone UART breakout with the machine outputs disabled.

- Clarify the Basic H-bridge speed controls and the supply voltage check when stopping a motor.

- Clarify the ATX supply start-up and halt behavior and the limits of the power-good bench check.

- Clarify which Arduino expansion shield revision is shown and when the Due can connect to the modules.

- Identify the Arduino adapter revision covered by the guide and clarify the Qwiic setup and shield driver requirements.

- Clarify firmware support in the Advanced H-bridge guide and explain the analog spindle breakout bench test and stop requirements.

- Clarify the control-side limits in the AC solid-state relay guide and put the analog voltage checks before hookup in the ACS712 guide.

- Clarify the firmware halt test and the independent stop circuit in the Emergency Stop guide.

- Update the Advanced H-bridge guide to v46 with the keyed host-pin map, eight-sheet schematic, interactive connector tour, linked hookup figure and ventilation examples.

- Clarify UART startup speeds and wiring. Update the English and French Unboxing steps for USB and Ethernet, and document how to open and eject the SD card over USB.
- Fix the force-sensing resistor guide’s probe configuration and show how to check the probe before moving the nozzle.
- Fix the motor current example in the utility modules guide and link the hardware emergency-stop instructions.
- Replace the dead V1 documentation hostname with links to the V1 guides and documentation source.
- Fix the console command and board power guidance in the Voltage Monitor guide.
- Clarify V1 regulator selection and make the installation illustration fit narrow screens.
- Correct the wiring warning about shorts and 5 V signal limits.
- Update the Welcome page with first steps for V1 and Prime and links to the board, machine and support guides.
- Update the Wi-Fi guide with the current ESP3D setup link and explain when an Ethernet bridge can be used.
- Clarify when Windows uses its own USB serial driver and make the legacy driver screenshots fit narrow screens. The system information guide now links back to the driver checks.
- Fix the Prime probe pin and travel examples and link the force-sensing and retractable probe guides. Correct the probe options table for Cartesian grid probing.
- Fix the shared MOSFET schematic link and point the board guides to the extension-board catalog.
- Clarify the homepage guide links and correct laser G-code examples and troubleshooting in the SmoothK40 build log. Link the Blue Box retrofit guide to the maintained laser test procedure.
- Correct the Prime endstop example in the CNC mill guide and clarify which commands belong in the startup file.
- Show the linear delta arm settings in each firmware’s configuration format.
- Clarify how to contribute to the wiki and when to use each documentation tag.

- Update the Advanced H-bridge guide with the v41 board drawings, schematic sheet links and parts list.

- Clarify Advanced H-bridge commissioning and troubleshooting for either motor power and output connector.

- Update the three-channel A5984 stepper driver guide and downloads for the input protection, braking circuit, current adjustment and mounting holes.

- Clarify which boards the V2 comparison covers, remove unverified speed and price comparisons, and link migration and module setup.
- Correct V1 specifications for motor current, SD updates and external drivers, and point readers to vendor-specific purchasing and warranty information.
- Label the early Smoothieboard page as historical and link the V1 guide and driver setup.
- Keep the V1 board diagrams and replace stock pictures with links to the relevant wiring and setup guides.
- Link the V1 schematic PDF and Eagle files directly, and point other revisions to their own references.
- Replace the generic PCB placeholders with links to board design files and schematics.
- Point the beta setup guide to its connector drawings, SD card access warning and Pronterface setup.
- Date the beta Smoothieboard pricing and availability, link its setup guide, and fit its photos on narrow screens.
- Fit the historical breadboard guide’s photos on narrow screens and link the board and USB guides.
- Clarify the accessory protocol notes and link the wiring and serial guides.
- Rewrite the Smoothieware introduction and link the board specifications, machine setup, and firmware issue trackers.
- Fit Smoopi screenshots on narrow screens and link the machine, connection, and accessory guides.
- Date the Simplify3D compatibility notes and link the host and SD card playback guides.
- Link sensor selection to homing and probe setup and put its shared headings under the endstop chapter.
- Point the old search page to the working search in the site menu.
- Correct the SD card firmware filenames and link the board-specific update and playback instructions.
- Correct the safety thermistor shutdown example and explain its limits.
- Keep the V1 display adapter wiring and SD card instructions, remove the incompatible V2 examples, and fit the images on narrow screens.
- Explain the V1 Cartesian rotation and how to rotate a job before sending it to V2.
- Rewrite the rotary delta guide around the available firmware code and the measurements needed to set it up.
- Rewrite the start of the ROS guide and link USB, extruder, Pronterface, and board configuration instructions.
- Explain what grid leveling does and link probe setup and the machine guides.
- Label the queue refactor as a V1 proposal and link the architecture and module guides.
- Identify the PWM pin table as Smoothieboard V1 and fit its wiring diagram on narrow screens.
- Link Pronterface to USB and Ethernet setup, command references, and the guide to printing from an SD card.
- Explain which spindle control method fits each drive and link the V2 Prime analog breakout.
- Clarify that the E3D PT100 amplifier setup uses Smoothie V1 firmware.
- Clarify endstop and probe choices, including the input limits for the Prime probe breakout.
- Explain heater voltage and PWM limits, and clarify how to test changes to temperature overshoot settings.
- Show the correct PID autotuning and abort commands for each firmware version.
- Rewrite PID setup and troubleshooting, and correct the PWM frequency advice.
- Clarify thermistor setup and fix misplaced coefficients in the built-in sensor table.
- Clarify when a temperature switch acts, how to arm it, and which options apply to each firmware version.
- Correct Morgan SCARA configuration and explain how to check the arm geometry and reachable area.
- Correct the Prime MOSFET wiring steps and explain how to check relay compatibility.
- Fix the V1 MOSFET output table and remove the V1 pin numbers from the V2 heater example.
- Fix the V2 tool speed example and link the motion-control guide to the relevant machine setups.
- Correct actuator acceleration keys and the Z junction-deviation defaults in the motion settings table.
- Clarify MPG interrupt pins and link the V2 Prime handwheel interface.
- Update the multiple-extruder guide for both firmware versions and link the Prime driver breakout.
- Clarify Ethernet setup by board and firmware, and remove stray Markdown above the network settings table.
- Link the feature announcements to the OctoPrint and Delta setup guides.
- Clarify OctoPrint connections and how to diagnose firmware errors.
- Show startup G-code setup for both firmware versions and correct the disable instructions.
- Correct the configuration override filename and explain how to test changes with the override disabled.
- Clarify which LCD panel controls work on V2 Prime and link the V1 and V2 wiring guides.
- Replace repeated panel overviews in the machine guides with short setup chapters that link to the panel and wiring guides.
- Remove two unsupported V2 mappings from the V1 panel settings reference.
- Correct the PCB milling examples for motion, two-corner probing and spindle setup.
- Correct the pick-and-place CNC build instructions and link vacuum sensor and OpenPnP setup.
- Fix V2 pin, actuator and endstop examples in the GRBL migration guide.
- Clarify the pin modifiers, identify repeater mode as V1 only and link the V2 Prime pin map.
- Keep the V1 wiring diagrams on the pinout page, fit them to narrow screens, and link the V2 board drawings.
- Explain how to abort an SD job and warn that M26 can restart playback on V2.
- Add Player settings to both firmware references so startup, suspend and resume tooltips show their defaults.
- Explain what the play LED indicates and correct the V2 auxiliary LED setting.
- Identify the old V1 portability proposal and link the current development and build guides.
- Link the ATX and DC supply boards from the power control guide and clarify halt behavior.
- Update the SD playback instructions and link to them from the wiring appendixes.
- Redirect the old donation include address to the main donation page.
- Add valve-output wiring and testing guidance to the pick-and-place tool controls.

- Correct SD-card and spindle command behavior, V2 pin and migration examples, and shared power-supply checks. Preserve existing links to those sections.

- Add setup and reference links to Basics, the bCNC instructions and the archived blog.
- Cross-link the SmoothK40 build log and Blue Box retrofit guide, and clarify Bluetooth serial setup.
- Mark old firmware build listings as archives and point the empty Edge page to firmware downloads and source builds.
- Clarify Button Box wiring and Cartesian motion setup and calibration.
- Correct the CNC mill guide endstop example and link the V2 Prime endstop and probe board.
- Link firmware development and communication references, and fit the coding standards video to narrow screens.
- Simplify the community channel list and replace the repeated help article with a link from the forum guidelines.
- Clarify which compilation instructions apply to current firmware and to the historical Bambino board.
- Clarify the configuration reference headings and link console configuration commands.
- Tighten the USB, Ethernet and serial setup guide and link the transport and position command references.
- Connect the console reference and contact page to the relevant setup and support pages.
- Clarify how to contribute docs, test changes and open a firmware pull request.
- Correct CoreXZ motor direction troubleshooting using the firmware transform.
- Label the historical coronavirus notice and correct the current-control save command and units.
- Enable endstops in the delta homing example and link the machine and calibration settings guides.
- Correct the V2 developer configuration examples and clarify the DokuWiki and project contribution links.
- Put drilling cycle settings beside their commands and link the V2 toolchain from the historical Eclipse guide.
- Document where to add setup and extension board links and how to keep old anchors working.
- Clarify the electronic leadscrew, embroidery project and emergency stop guides.
- Link the endstop reference and the compatible V2 Prime breakout, and simplify the old endstop landing page.
- Clarify how to find firmware error messages and redirect the legacy extension board visuals URL.
- Link the extension board index to the firmware setup for endstops, probes and spindles.
- Make the unqualified AC solid-state relay study restriction consistent with the guide.
- Clarify how to read and calibrate the current sensor for the published board revision.
- Explain when to use the advanced H-bridge and analog spindle breakout and link their firmware references.
- Distinguish the Uno shield adapter from the Gadgeteer expansion shield for the Due.
- Explain when an ATX supply suits the machine and link the main power input guide.
- Link H-bridge, serial, level shifting and probe guides to the relevant setup references.
- Clarify firmware halt and power wiring, link the V2 Prime power control example, and update the machine guides that share the hardware chapters.
- Replace duplicate extruder, firmware, forum and fuse sections with links to their full instructions and preserve the old routes and anchors.

- Link the experimental backlash notes to the build, homing and probing guides.

- Clarify arm setup, tool changer and Azteeg X5 Mini instructions and link to their related guides.

- Clarify the firmware versions in the SPI motor driver guide and link the V2 Prime Trinamic breakout.

- Link the slaved-axis setup to the endstop guide.

- Point readers of the old accessory overview to the current extension-board list.

- Link the historical acceleration notes to current setup guides and explain the relationship between step frequency, driver settings and travel speed.

- Clarify the six-axis build steps and link to each firmware’s build guide.

- Link the 3D printer guide to extruder and filament detection setup and explain when the startup homing example applies.

- Link from the homepage features to the machine guides, motion control, USB and arm solutions.

- Update the A5984, position feedback, current sensor, filament encoder, Hall endstop, load-cell amplifier, laser PSU, SPI expander, Pololu driver breakout and advanced H-bridge encoder guides for their revised boards. Add the first basic H-bridge renders and installation details.

- Update the SPI I/O expander and position feedback pages to their checked board revisions, including perimeter header pinouts, mounting dimensions and matching renders.

- Update the filament encoder page for the two-socket v15 board, including its mounting dimensions, chain selectors and matching schematic, parts list and renders.

- Serve extension-board media, datasheets, downloads, and other large documentation assets from assets.smoothieware.org.

- Describe the compact Pololu draft's mounting pattern, alternate connectors, indicator row, and airflow openings.

- Document the compact position-feedback draft, four-hole pattern, and rear indicator links.
- Describe the filament encoder draft with opposing sockets, four mounting holes, and selectable downstream signals.
- Describe the SPI expander draft perimeter headers and activity light, and identify the retained hardware covered by its guide.
- Clarify the current sensor's controller ADC channel names and document the draft divider, chain, and connector changes.
- Document the HX711 load-cell draft connector options and shifted chain, and add a filament-scale calibration example.
- Identify the retained Hall endstop hardware on its guide and describe the draft four-hole revision, connector options and shifted GPIO chain.
- Add six-axis setup guidance to the three-channel A5984 stepper driver page and explain the firmware limit for four independent extruders. Describe the compact layout, STEP and DIR indicators, rear fan supply selector and updated current-limit simulation.
- Clarify how to interpret the laser power-supply adapter's loop indicators and identify the connector layout covered by the wiring guide.

- Archived unused backup images and production originals with a Git restore manifest. Consolidated identical local PDF downloads while retaining their paths.
- Repaired 60 host-adapter artwork provenance records and restored the exact legacy wiring image referenced by one record.

- Rename 22 extension-board guides and retain redirects from their previous addresses. Expand the RS232 BREAKOUT (bouni) wiring and reference guide.

- The "Migrating to Smoothie" illustration is now a photo of birds flying at sunset.
- Chapters use consistent heading levels. Machine guides and module pages show shorter versions of other pages with "Learn more" links where the full text isn't needed.
- The todo page now links to the issues on GitHub. "Coming soon" notes link to a contact address.

### Removed

- Duplicate pages were merged (old addresses still work), and internal notes and backup files were taken off the site.
- Broken links, missing images and text that showed raw markup are fixed.

### Fixed

- Extension-board 3D renders (Leadshine-like servo driver, laser diode driver, Intel Edison, power supply connector) have transparent backgrounds and no purple stand-in shapes.
- Restore the Smoothieboard V2 Prime image in the TM1638 spindle panel wiring diagram.

- Correct the Advanced H-bridge XT30 input polarity and host socket pin orientation. Refresh its drawings, catalog thumbnail and downloads to match the checked design.

- Correct the three-channel A5984 guide’s full-travel current calculation to include reference-input leakage. The upper divider corner exceeds the driver’s absolute maximum.

- Correct connector options, fan mounting and default microstepping settings for the three-channel A5984 stepper driver. Explain shared motor enable and add Smoothieware V1 extruder wiring and configuration. Align the quick-start wiring with the board connectors. Show all eight power and control indicators separately. Document each forwarded pin on the chain socket. Map the motor outputs for six-axis and extruder setups. Document indicator and fan power when using a Smoothieware V1 harness. State the hardware checks required before fabrication or power-up. Show individual motors in the quick-start figure and illustrate the additional axis and extruder connections.

- Use the generated page title and contents list on extension-board guides, with existing title spellings and anchors preserved.

- Show one title on the Basic H-bridge board guide and keep its existing heading link working.

- Repair the wiki edit anchors in the machine guides and the links in shared chapters. Remove missing icons from the old firmware build lists.

- SPI I/O expander guide: clarify the shared interrupt's open-drain requirement and remove an unsupported safety assurance about its resistors.
- Clarify the Pololu breakout's unqualified motor-power, cooling and controller connection.

- Qualify the laser adapter's untested power-loss and interlock behavior instead of treating simulated assumptions as a safety guarantee.

- Clarify the position-feedback board's unqualified hardware and host connection.

- Clarify the advanced H-bridge board's unqualified braking, supply-transient and thermal behavior.

- Clarify that the A5984 three-driver board's high-current design and cooling are not physically qualified.

- Clarify the HX711 load-cell board's unqualified host connection and excitation target.

- Remove the unsupported claim that a generic-diode simulation qualifies the SPI expander for a 5 V signal fault.

- Qualify the filament encoder's intended controller connection pending host and cable checks.

- Correct the Smoothieboard V2 Prime expansion-header power pins and peripheral overview against the TMC2660 board source.
- Correct the Hall endstop signal polarity and identify its outstanding indicator and machine-limit qualification.

- Update the ACS712 current sensor drawing, schematic, parts list, analog scaling and chain pinout to match the revised board. Document the controller power-sequencing check.

- Differential I2C signal extender page: the network jacks now open over the board edge; the remote has separate IN and OUT jacks for chaining, and the new terminator board closes the end of the cable.
- Laser power-supply adapter page: simulation graphs redrawn in the site dark style (same data).
- Three older breakout board pages now have eight board-tour points; the Bouni spindle chooser page shows both boards.
- Extruder harness page: corrected board-tour popup placement.
- Gate boards page: added the bench-test wiring diagram to Get started.
- Extension board pages: more numbered board-tour points on six older boards, and mounting-dimension drawings on five older boards.
- Extension board pages: the board drawings now show lights in their real colours, solder links, test pads and the holes of parts soldered underneath; page text that called these "not drawn" is corrected.

### Changed
- One greyscale design for the whole site: 2 px corners, quieter callouts and buttons, and a single table style without vertical lines. Diagrams take half the page width; board tours show the drawing beside its numbered list.
- Laser PSU adapter board: schematic PDF now five A3 pages; a new first page explains for newcomers what the board is, where it sits in a machine and how to use it, the "how it works" page is laid out as numbered steps with a behaviour table, and the rails and mounting-hole sections are gone; the circuit is unchanged.
- Troubleshooting page: the comic is half as large and floats to the right of the text, the empty table of contents is gone, and the title, sections and problems use heading levels 1, 2 and 3.
- Troubleshooting page: the board LED section is more compact, in two columns, with smaller transparent animations.
- Laser diode driver page rewritten for the real-diode board: wiring diagrams, pinout, Smoothieware V2 configuration examples, troubleshooting and simulation results. The page comes with new laser head, door switch, key switch and Smoothieboard Prime drawings and hosted chip datasheets. Updated to board revision v46: regulator diode moved next to the regulator, alignment marks, a second ground test point, manufacturing notes and full part numbers, with new drawing, renders, schematic and parts list.
 Troubleshooting page: the board status LED pictures are back as new animations, shown separately for V1 and V2 boards, replacing unrelated placeholder photos.
- Troubleshooting page: the long config override article inside the steps is now a short warning box linking to the override pages, as its own numbered step.
- The 3D printer guide no longer repeats the whole troubleshooting page; it links to it.
- Endstop inputs (basic) board page: updated for the current hardware, with 3.3 V controller signals in both supply positions, a resettable sensor fuse, static-discharge protection, test pads, new voltage figures and `^` pin settings.
- Gadgeteer perma-proto page updated to board v17: visible cuttable copper links, chain connector moved to the left margin with labelled wiring holes, all example projects wired to off-board parts through screw terminals.

- Serve SVG-derived extension-board illustrations as lossless WebP where the verified export saves space. Migrated another 6,456 illustrations and updated their image links and source records.

### Added

- VL53L1X distance sensor board page: updated for the narrower 30 x 40 mm board.
- VL53L1X distance sensor board page, listed on the extension boards page and the homepage, linked with the ultrasonic distance sensor page.
- Pictures are at most three quarters of the page width and half the screen height, keeping their proportions.
- Full-screen image viewer for pictures and diagrams on every page: next and previous, wheel and pinch zoom, drag to pan, keyboard control.
- Quick page search (Ctrl+K or /), "On this page" contents on wide screens, reading progress, back-to-top and copy buttons on code blocks.
- Every page heading now has a "#" link that points to that section, for sharing and bookmarking.
- New page: Differential I2C signal extender (host board, chainable remote boards and a terminator board), with drawings, wiring examples, limits, schematics and parts lists.
- Gadgeteer perma-proto page: new example project that delays STEP and DIR signals by about 1, 10 or 20 µs, with a DIP switch to choose which signal, fixed-capacitor and trimmer-capacitor drawings, a capacitor table, a timing graph and two chip datasheets.
- A page for the Endstop inputs (basic) board: pinout, wiring, configuration, limits, mounting, electrical and simulation data, with a comparison against the Endstop and probe inputs (advanced) board on both pages.
- Perma-proto Gadgeteer board page rebuilt, with three example projects (touch plate switch, 555 solenoid tapper, stepper motor as handwheel), populated-board drawings and Smoothie V2 settings.
- The 22 newest extension board pages: 3D rendering downloads removed, simulation values and chart labels made readable, indicator lights listed one column per light, and the chain figure label kept inside its box.
- Full pages for 22 more extension boards (joystick, potentiometers, keypad, handwheel interface, sensors, LEDs, displays, audio, RFID, infrared, laser module switch and I/O expander), with annotated drawings, pinouts, wiring, configuration, electrical and simulation data, each listed in the extension board directory and on the home page.
- A page for the three-channel A5984 stepper driver board: pinout, wiring, current setting, configuration, electrical, mounting and simulation data. The board is also listed in the extension board directory and the stepper board comparison.

### Fixed

- Extension board pages: 34 older boards now show full component drawings (connectors, parts and silkscreen from their design files) instead of bare top views.
- Extension board pages: older boards gained "Get started" wiring drawings and step cards, and wrong contact labels and wire colours in some wiring drawings were corrected.
- Extension board pages that lacked them now show a wiring figure in "Get started" and a signal-path figure in "How it works".
- Bouni analog and RS-485 spindle control pages and the raw pins breakout page: old-style wiring pictures replaced with current wiring, signal-path and chaining figures; a 3D rendering removed from the gate boards page.
- Troubleshooting page heading levels now form a proper outline.
- The config override link on the on-boot G-code page now points to the right section.
- The extension boards list now links the new Endstop inputs (basic) page in place of the historical ExtraEndstops page, which is linked from an appendix on the new page.
- The extension boards list now links the new three-channel A5984 stepper driver board page in place of the historical one, which is linked from an appendix on the new page.
- Extension board drawings now show the solder pads of underside-mounted pin headers, plated test points and prototyping holes. The main drawing on ten board pages now includes these features.
- Extension board drawings on the board directory and board pages now show their mounting and cable-tie holes.

### Changed

- The two Bouni spindle control pages show their wiring figures and meter procedures again.
- All older extension board pages (the historical designs, the Bouni spindle control pages and the Carvera probe interface) rebuilt in the current page layout, with tech specs, pinout, configuration, troubleshooting, downloads and, where a board file exists, a numbered board tour and mounting drawing.
- Comparison tables added to the extender and serial adapter board pages.
- The extension board directory and the homepage list include the board pages they were missing (original designs replaced by a newer board stay linked from that board only).
- Mounting tables on the parallel port breakout page list only the board and D-sub fixing holes, not connector pads.
- Perma-proto Gadgeteer page, drawings and downloads updated for the new board: second chain connector with 2.54 mm wiring holes, six-hole strips with a DIP-width centre gap, rail lamps and solder jumpers, printed pin guide lines, four mounting holes; example projects re-laid out with no track cutting. Old guide drawings and version 15 downloads removed.
- The two endstop boards are now named "Endstop inputs (basic)" and "Endstop and probe inputs (advanced)" and listed together. The advanced board page moved to a new address, and the old one redirects.
- Extension board pages: rebuilt 20 more pages (Qwiic, SD card, wireless, USB and serial Wi-Fi, CAN, the Arduino, BeagleBone, Edison, Papilio, Raspberry Pi, ESP32 and Teensy host adapters, the parallel-port jig, both D-sub adapters and the buzzer module) to the current page layout, and updated their directory descriptions.
- Extension board pages: rebuilt the level shifting, opto-isolation pass-through, SPI Hub, UART breakout, cheap UART adapter, CPLD adapter, differential signal, differential SPI, differential STEP/DIR/EN and long-distance extender pages to the current page layout, with annotated drawings, wiring steps and chip datasheets.
- Use only transparent black board renders in the extension directory and leave rows without suitable artwork blank.

- Rewrote the extension board pages as finished product pages, without design-status or revision wording, and reduced the extension board directory to board (with a preview linking to its page) and purpose.

- Organize the extension board directory in a single table grouped by function, with thumbnails beside the board guide links and descriptions.

- Combine board names and previews in the extension board directory, link previews to their guides, and remove the Guide status column.

- Use transparent, board-only illustrations for historical extension directory thumbnails.

- Moved the homepage feature roundup below Communication as “What’s new” and marked standalone feature pages in the documentation tree with ². Version-specific tree entries follow the firmware selector. The roundup shows compact version labels and a short description for each feature.

- Serve extension-board diagram downloads and figures as optimized PNGs, with their editable SVG sources preserved in the diagram repository.

- Share the diagram viewer stylesheet across pages to reduce page size and allow browser caching.
- Reduced the size of extension-board SVGs by sharing repeated drawing geometry and omitting unused hidden PCB layers from standalone images.
- Made the site header wrap on narrow screens, kept extension-guide titles visible, and contained wide contact tables within the page.
- Gave extension-board diagrams, guide images and downloads stable filenames and updated their references across the documentation.
- Added a stepper driver comparison table shared by the four stepper driver board pages.
- Additional general purpose outputs / servo board page rewritten at full level (v18): pinout, links, no-servo pulse check, mounting and electrical appendices.
- Servo control page rewritten at full level (v24): pinout of the five connectors, links, tour, firmware limits, mounting and electrical appendices.
- Leadshine-like external servo drivers page rewritten at full level (v27): pinout, links, tour, firmware limits, mounting and electrical appendices.
- Rewrote the Leadshine-like external stepper drivers page (revision v18) on the full extension-board template: not-ready-to-energize warning, 16-marker board tour with popovers, J1 pinout, supply and motor connectors, solder-link and test-point tables, a configuration table with the TMC2590 actuator and switch example, light table, downloads, mounting and electrical appendices; dropped the typo contact email line.
- Rewrote the Trinamic TMC2660 stepper driver breakout board page (revision v19) on the full extension-board template: not-ready-to-energize warning, 13-marker board tour with popovers, J1 pinout split into motion and SPI lines, power and motor connectors, solder-link table, a configuration table with the TMC2660 actuator and switch example and its current-scale rounding, light table, downloads, mounting and electrical appendices; dropped the typo contact email line.
- Rewrote the Allegro A5984 stepper driver breakout board page (revision v19) on the full extension-board template: not-built warning, 14-marker board tour with popovers, J1 pinout, power and motor connectors, solder-link table with delivered states, a current-setting section with the VREF relation, a configuration table with the external-driver and switch example, light table, downloads, mounting and electrical appendices; dropped the typo contact email line.
- Rewrote the Pololu driver breakout board page (revision v34) on the full extension-board template: not-built warning, 14-marker board tour with popovers, J1/J2 pinout with chain links, motor and power connectors, solder-link table, signal-path figure, light table, configuration table with the single-motor external-driver example, downloads, mounting and electrical appendices; dropped the typo contact email line.
- Rewrote the advanced H-bridge encoder board page (revision v38) on the full extension-board template: not-ready-to-energize warning, 14-marker board tour with popovers, pinouts for both sockets and the power, motor and encoder connectors, solder-link table with delivered states, signal-path figure, five-light table, downloads, mounting and electrical appendices; states that the checked firmware has no motor controller; dropped the typo contact email line.
- Added a temperature boards comparison table (simple PT100 amplifier, SPI PT100, SPI thermocouple), shown on each of the three pages.
- Rewrote the SPI Thermocouple Breakout page (revision v16) on the full extension-board template: not-ready-to-energize warning, 9-marker board tour with popovers, pinouts for both sockets and the thermocouple terminals, solder-link table with delivered states, signal-path figure, downloads, mounting and electrical appendices; states that the checked firmware has no MAX31856 driver; dropped the typo contact email lines.
- Rewrote the SPI PT100 amplifier board page (revision v17) on the full extension-board template: not-ready-to-energize warning, 8-marker board tour with popovers, pinouts for both sockets and the sensor terminal block, solder-link and test-point tables with delivered states, light table, signal-path figure, downloads, mounting and electrical appendices; states that the checked firmware has no MAX31865 driver; dropped the typo contact email lines.
- Rewrote the simple PT100 amplifier board page (revision v22) on the full extension-board template: not-ready-to-energize warning, 9-marker board tour with popovers, pinouts for both sockets and the sensor terminal block, link and test-point tables, signal-path figure, downloads, mounting and electrical appendices; states plainly that the checked firmware has no matching conversion; dropped the typo contact email line.
- Rewrote the debug probe page (revision v24) on the full extension-board template: not-ready-to-connect warning, 13-marker board tour with popovers, pinouts for the target debug connector, serial port and probe programming header, link and test-point tables, signal-path figure, light table, downloads, mounting and electrical appendices; dropped the typo contact email line.
- Rewrote the camera trigger board page (revision v17) on the full extension-board template: not-ready-to-energize and camera-compatibility warning, 10-marker board tour with popovers, pinouts for the host socket and the camera jack and header, link and test-point tables, meter-only switch configuration with its test sequence, signal-path figure, light table, downloads, mounting and electrical appendices; dropped the typo contact email line.
- Rewrote the spectral analysis page (revision v31) on the full extension-board template: not-ready-to-energize and 3.3 V-only warning, 8-marker board tour with popovers, pinouts for the host socket and I2C connector, programming-link note, signal-path figure, downloads, mounting and electrical appendices; no configuration is given because no spectral driver exists in the pinned firmware.
- Rewrote the SCD41 environmental sensor page (folder smoke-detector, revision v18) on the full extension-board template: not-a-smoke-or-fire-alarm warning, 11-marker board tour with popovers, pinouts for both sockets and the I2C connector, solder-link table, signal-path figure, light table, downloads, mounting and electrical appendices; no configuration is given because no SCD41 driver exists in the pinned firmware.
- Rewrote the water flow sensor adapter page (revision v20) on the full extension-board template: not-ready-to-energize warning with the 5 V-only sensor limit, 9-marker board tour with popovers, pinouts, link and test-point tables, observation-only configuration with a state table, signal-path figure, light table, downloads, mounting and electrical appendices; dropped the typo contact email line.
- Rewrote the pressure sensor page (revision v23) on the full extension-board template: design-candidate warning, 9-marker board tour with popovers, pinouts for the input and shifted chain sockets, link table, signal-path figure, downloads, mounting and electrical appendices; no configuration is given because no pressure driver exists in the pinned firmware.
- Rewrote the HX711 load-cell amplifier page (revision v16) on the full extension-board template: not-ready-to-energize and no-driver warning, 11-marker board tour with popovers, pinouts for the host socket and both load-cell terminals, chain-link and test-point tables, signal-path figure, downloads, mounting and electrical appendices; no configuration is given because none is supported.
- Rewrote the FSR breakout board page (revision v18) on the full extension-board template: not-ready-to-energize warning, 12-marker board tour with popovers, pinouts, solder-link and test-point table, signal-path figure, light table, observation-only configuration, downloads, mounting and electrical appendices.
- Rewrote the Position feedback board page (revision v33) on the full extension-board template: count-only and no-driver warning, 11-marker board tour with popovers, pinouts for the input socket and encoder connector, solder-link table, signal-path figure, light table, downloads, mounting and electrical appendices; no configuration is given because none is supported.
- Rewrote the Filament progress sensor page (revision v29) on the full extension-board template: no-driver and optics warning, 9-marker board tour with popovers, pinouts for both sockets with the chain-link table, test points, signal-path figure, downloads, mounting and electrical appendices; no configuration is given because none is supported.
- Rewrote the Filament encoder board page (revision v14) on the full extension-board template: mechanism and jam-alarm warning, 9-marker board tour with popovers, Gadgeteer pinout, test points, three-wire setup, filament-detector configuration with calibration steps, downloads, mounting and electrical appendices.
- Rewrote the Inductive proximity sensor adapter page (revision v22) on the full extension-board template: not-ready-to-energize warning, 11-marker board tour with popovers, pinouts for the three connectors, solder-link table, signal-path figure, light table, state-diagnostic configuration, downloads, mounting and electrical appendices.
- Rewrote the BLTouch-like probe page (revision v18) on the full extension-board template: experimental-design warning, 14-marker board tour with popovers, pinouts for all five connectors, solder-link table, block diagram, six-light table, observation-only configuration, downloads, mounting and electrical appendices. No deploy or probing procedure is given.
- Rewrote the Hall endstop breakout page (revision v18) on the full extension-board template: 9-marker board tour with popovers, pinout, signal-path figure, LED table, input-check and X-min homing examples, downloads, mounting and electrical appendices.
- Rewrote the Mechanical endstop breakout page (revision v18) on the full extension-board template: 12-marker board tour with popovers, pinouts, signal-path figure, LED table, input-check configuration, downloads, mounting and electrical appendices.
- Rewrote the Laser diode driver breakout page (revision v44) on the full extension-board template: do-not-fabricate and do-not-power warnings, 12-marker board tour with popovers, pinouts, permission-logic figure, fault-light table, downloads, mounting and electrical appendices. No firing procedure or configuration is given.
- Rewrote the Laser barrier board page (revision v20, emitter and receiver) on the full extension-board template: not-for-people-protection warning, two board tours with popovers, pinouts, wiring figure, Switch and Endstops configuration, light table, troubleshooting, downloads for both boards, mounting and electrical appendices.
- Rewrote the ATX connector board page (revision v20) on the full extension-board template: mains and no-hot-plug warnings, 13-marker board tour with popovers, J1/output/Gadgeteer pinouts, wiring figure, Switch and Endstops configuration, light table, troubleshooting, downloads, mounting and electrical appendices.
- Rewrote the Input protector page (revision v17) on the full extension-board template: surge and prototype warnings, numbered board tour with popovers, pinout including the two host-connector footprints, six-lead wiring, endstop read and homing examples, light table, troubleshooting, downloads for both connector builds, mounting and electrical appendices.
- Added a shared comparison table of the six switching boards (AC and DC mechanical relays, seven-channel DC relay, single-channel solid state relay output, AC SSR, DC SSR) to each of their pages, and aligned the controller header name to G_F (J37) on the solid state relay output page.
- Rewrote the Gate boards page (revision v18, the 2-input AND board) on the full extension-board template: not-safety-rated and prototype warnings, numbered board tour with popovers, pinout with the input/output contact-order warning, step-by-step bench test, configuration examples, LED table, troubleshooting, downloads for both connector builds, mounting and electrical appendices.
- Rewrote the DC SSR board page (revision v18) on the full extension-board template: danger and prototype warnings, numbered board tour with popovers, pinout, step-by-step start, configuration examples, wiring of the DC load, troubleshooting, downloads, mounting and electrical appendices. No load rating is claimed.
- Rewrote the AC SSR board page (revision v16) on the full extension-board template: danger and prototype warnings, numbered board tour with popovers, pinout, step-by-step start, configuration examples, wiring of the load, troubleshooting, downloads, mounting and electrical appendices. No load rating is claimed.
- Rewrote the Single-channel solid state relay output page (revision v15) on the full extension-board template: danger warning, numbered board tour with popovers, pinout, step-by-step start, configuration examples, wiring of the load, troubleshooting, downloads, mounting and electrical appendices. No load rating is claimed.
- Rewrote the Seven-channel DC mechanical relay page (revision v24) on the full extension-board template: numbered board tour with popovers, pinout, step-by-step start, configuration examples, wiring the DC loads, power options, chaining, troubleshooting, downloads and the mounting and electrical appendices. Ratings are marked as design targets.
- Rewrote the Single-channel DC mechanical relay page (revision v20) on the full extension-board template: numbered board tour with popovers, pinout, step-by-step start, configuration examples, wiring the DC load, power options, troubleshooting, downloads and the mounting and electrical appendices. Ratings are marked as design targets.
- Rewrote the Single-channel AC mechanical relay page (revision v19) on the full extension-board template: numbered board tour with popovers, pinout, step-by-step start, five configuration examples, wiring of the load, power options, troubleshooting, downloads, mounting dimensions and an electrical appendix. The board drawing is now exported from the design files.

- Updated the three MOSFET guides and their shared comparison for 3.3 V control and Gadgeteer chaining. The Small Advanced revision 29 and Large revision 18 guides show the new optically isolated inputs and revision-bound downloads.

- Updated the Small Basic MOSFET guide and drawing for revision 02, including the direct 3.3 V input and connector selection.

- Ordered the MOSFET comparison from Small Basic through Small Advanced to Large.

- Updated the laser PSU adapter guide and downloads for revision 27. The example wiring shows four straight connections between matching terminal positions.

- Renamed the two small MOSFET boards: the protected board is now "Single-channel small MOSFET advanced output" (`/extensions/single-channel-small-mosfet-advanced-output`) and the budget board "Single-channel small MOSFET basic output" (`/extensions/single-channel-small-mosfet-basic-output`). The old addresses redirect. Image, download and drawing files were renamed to match, and the comparison table puts the two small boards side by side.

### Added

- Added a temperature boards comparison table (simple PT100 amplifier, SPI PT100, SPI thermocouple) shown on each of the three pages.
- Documented the Advanced MOSFET Gadgeteer prototype and its seven-board chain in the guide and shared feature comparison.

- Added a flat top-view drawing and layout dimensions to the budget MOSFET guide.

- Added a shared feature comparison with links to both single-channel MOSFET board guides.

- Documented the budget MOSFET prototype and its planned Gadgeteer chain pinout. Listed it next to the protected small MOSFET board on the homepage.

- Added Chris Cecil’s historical boards to the homepage categories and linked SVG board previews in the extension-board directory. The homepage explains the historical marker at the bottom of the page.
- Split the Bouni analog and RS-485 spindle controls into separate guides with their own board diagrams and navigation entries. The homepage lists the RS-485 board under Communication and signal interfaces.

- Added Linux package installation commands for dfu-util to the firmware recovery guide.

- Rewrote the Seven-channel AC mechanical relay extension page as a reader guide: overview with status badge, tech specs, numbered board tour, colour-coded pinout, a quick start that ends in a relay clicking before any mains wiring, a complete seven-relay Switch configuration (`M64.1`–`M64.7` on, `M65.1`–`M65.7` off), load wiring, jumper options, troubleshooting table and downloadable v17 schematic and parts list. Adds the shared `_includes/extension-board-page.html` stylesheet for extension pages.
- Rewrote the Laser PSU adapter board extension page as a reader guide in the same form as the relay page: overview with status badge, tech specs, numbered board tour, pinout for the control connector (Smoothieboard V2 Prime header G_C), the four loop terminals and the laser supply connector, a quick start checked with LEDs and a multimeter before any laser supply is connected, laser and optional kill-button configuration, supply wiring, signal-path diagram, solder-link options, troubleshooting and downloads (v25 schematic and parts list now published beside the page images).
- Rewrote the Additional endstop inputs breakout and Single-channel large MOSFET output extension pages as reader guides in the same form as the relay and laser pages (overview, tech specs, board tour, pinout, quick start, verified configuration, wiring, how it works, options, troubleshooting, downloads, revisions). The endstop page gained a v25 board rendering, schematic and parts list; the MOSFET page a v17 parts list.
- Rewrote the Power supply connector board and Single-channel small MOSFET output extension pages as reader guides in the same form as the relay and laser pages (overview, tech specs, board tour, pinout, quick start, verified configuration, wiring, how it works, options, troubleshooting, downloads, revisions). Both now describe the newest design revision (power supply connector v25, small MOSFET v27, previously v23 and v26) and gained a board rendering, schematic and parts list for it. The small MOSFET page states plainly that the board is designed for a 5 V control signal and that a 3.3 V Smoothieboard V2 Prime pin is below it.
- Added Same Sky’s manufacturer product page beside the Buzzer Module’s direct datasheet link as a fallback for readers whose client cannot open the PDF; the board’s complete external-link audit remains open.
- Added a source-bound UART Breakout v17 Prime-to-jaUART electrical plan with individual leads, complete cable connections and unused-contact accounting; physical mating, peripheral routing and operating qualification remain open.
- Added a source-bound Servo Control v24 Prime host-cable plan and replaced its horizontally overflowing interface table with nine wrapping entries. Its index states that the pinned Smoothieware V2 snapshot has no named TMC4671 application/configuration; the interface region fits at 390 px, while complete motor/peripheral wiring, power-stage choice, physical mating and full-page reader checks remain open.
- Added the exact selected v17 Input Protector PCB and schematic SHA-256 values to its source notes, and updated the index with the current 35-diagram desktop/phone Fit readback and remaining open gates; electrical limits and operation remain unqualified.
- Updated the Large MOSFET v17 index entry with current desktop/phone Fit results across all 31 diagrams; five dense reference/contact sheets still need zoom, and powered-load limits remain open.
- Updated the Raw Pins v15 index after its source-bound phone label repair: the selected full-board reference, Prime installation overview, six contact sheets and termination keys read at Fit. A 68-view census plus two post-edit overview captures match the current local Jekyll page and assets with no overflow; fine native lettering and dense supplemental/historical sheets keep the full narrow-reader gate open.
- Updated the Power Supply Connector Board v23 index with its verified desktop/phone reading path and 69 live-matching instructional assets; the unfinished source still lacks the contracts needed for a powered wiring diagram.
- Updated the Single-channel DC Relay v20 guide and index with seven source-bound readable phone companions and current preview readback: all 42 SVG assets and the source archive match, and 84 desktop/phone viewer interactions completed. Whole-board phone Fit and qualified powered installation remain open.
- Updated the AC SSR v16 index with its source-bound three-lead phone overview and isolated viewer results, retaining original-board phone readability, powered/mains safety and source-license gaps.
- Updated the Seven-channel DC Relay v24 index with its source archive, interface/firmware source checks and exact limits of the stale-page viewer census; powered wiring and phone readability remain open.

### Changed

- The "Compare the MOSFET boards" table is now a three-board feature table with ticks and crosses, with a few specification rows at the top.
- Removed the in-development Gadgeteer revision section and its angled rendering from the small MOSFET page.

### Changed

- Six extension-board pages (small MOSFET, large MOSFET, endstop inputs, seven-channel relay, power supply connector, laser PSU adapter), after the owner's 2026-11-23 review: board pictures are transparent SVG drawings with no stand-in blocks; pointing at a board-tour number opens a popover with that part's description; Configuration gives one example per firmware module that can use the board; "What the LEDs tell you" is a table with one column per light; new appendices "Mounting dimensions" and "Electrical specifications"; the "Revisions and status" sections are removed.
- Power supply connector page: new figure aligning the board's nine contacts with the terminal strip of a typical power supply, X CHAIN pin table and chaining figure. Laser PSU adapter page: wiring figures use a drawing of a typical laser supply connector panel. MOSFET pages: "Several boards on one port" figure through the screw-terminal breakout, and load terminals drawn as one connector.
- New shared includes `docs/_includes/extension-breakout-fanout.html` and `docs/_includes/extension-chain-figure.html`; equipment drawings under `docs/images/extensions/equipment/`.
- Updated the laser PSU adapter guide for revision 26, including both PSU connector options, the remapped control input, and the revised board drawing.

- Grouped the homepage extension-board links into responsive columns, placed them before research, and moved reviews to the bottom.

- Added step-by-step USB DFU recovery, identified the BOOT0 button by its MSC board label, and restored the extension-board include path needed for website publishing.

- Restored prominent flashing warnings and SD-card troubleshooting clues, and linked the flashing guide to the dedicated connection instructions.

- Rewrote the firmware flashing guide with separate board-specific update and recovery steps, configuration preservation, verification and corrected rollback guidance.

- Updated the Additional Endstop v23 guide with the complete wiring view at the start and corrected the one-input `M119` example. Enlarged all five focused ribbon closeups and verified them in actual desktop and phone Fit viewers; their SVG bytes match the local Jekyll preview. Fine labels in the main board view, painted-wire visibility and physical/powered qualification remain open.

- Corrected the Qwiic-to-Gadgeteer v20 index to the latest shared-preview review: 28 assets match and 18 required figures passed 36 desktop/phone Fit views; source routing, complete installation, external engineering links and powered use remain open.

- Updated the Buzzer Module v14 index with the current 22-figure, 44-view desktop/phone review and pinned firmware example, while distinguishing source-paint checks from still-open strict route, clearance, mating, rail and powered-operation qualification.

- Updated the Trinamic TMC2660 v19 index with current source and reader evidence: all 39 figures pass desktop/phone viewer checks, while the motor/power path and host cable chain remain incomplete and route/paint/source gates remain open.

- Updated the Hall Endstop v18 guide and index after an independent desktop/phone review: the three-board proposal is readable but source paint is unverified, the annotated reference lacks per-pin detail, and the guide now describes the proposal without contradiction. Physical mating and powered operation remain open.


- Reworked the Pressure Sensor v23 guide around source-scoped specifications, limits, pickup/leak examples and an explicit three-lead proposal; preserved all 65 prior figures and added a source-preserving contact reader. All 66 current SVGs match their reported bytes; four primary desktop/phone Fit views pass. Supplementary Fit, shared-preview readback, complete wiring, power, ADC calibration, firmware conversion, pneumatics, physical mating and route/paint acceptance remain open.


- Updated the Position Feedback v33 guide and index with source-backed signal direction and a pinned firmware-search result: no LS7366R driver/configuration was found, so the guide directs support requests to the supplied contact. All 26 diagrams passed asset readback and 52 Fit interactions; small wiring labels, incomplete-source installation and physical/runtime qualification remain open.


- Expanded the Raw Pins Screw Terminal v24 guide with a source-replayed power/direction/limits table, firmware button instructions, annotated contacts and an unpowered Prime-to-dry-button wiring proposal. The current table and 33 linked assets match Jekyll, and all 18 required figures pass desktop and phone Fit review; full route/paint replay, fitted cable/mating, ratings and powered operation remain open.

- Updated the Input Protector index to report the source-checked six-lead circuit and isolated desktop/phone Fit, while disclosing that the new diagram is not yet served by the shared preview and key electrical/physical gates remain open.

- Updated the Qwiic adapter index with a dated access check: the Qwiic specification responds, while all three linked extension-board source URLs return HTTP 404 anonymously; source availability remains open.

- Corrected the Raw Pins v15 narrow-reader status: 68 desktop/phone Fit captures loaded, but phone Fit does not make full-board pad and wiring details readable; the narrow label gate remains open pending a complete reader review.

- Put the full annotated Raw Pins v15 board reference before its compact locator so connector contacts and functions are the first board diagram readers see.
- Corrected the Raw Pins v15 index status to distinguish its source-bound Prime-to-button cable proposal from a qualified installation; full route/paint, reader, mating, continuity and installed-firmware checks remain open.
- Corrected the LED Breakout v18 guide and index to surface the schematic/footprint polarity conflict, distinguish candidate parts from verified assembly, and report incomplete guarded routing (2/24 route parts, no replacement diagram); firmware, paint, reader and powered-use checks remain open.
- Clarified Small MOSFET v26 intended uses, source identity, connector directions and return paths, indicator limits, firmware diagnostic scope and conditions required before powered use; the application remains electrically unqualified.
- Updated the Small MOSFET v26 index after the current page-bound reader review: all 36 figures match local/preview assets and passed 72 desktop/390 px Fit captures, including six repaired sheets. Reader gates now pass; annotated-reference completeness, full wiring, route/paint, electrical qualification and installed runtime remain open.
- Updated the Large MOSFET index with the independent source-replay and measured desktop/phone Fit results for five targeted figures; the remaining page, wiring and powered-use reviews stay open.
- Updated the Long-Distance Extender index to describe the ten-lead unpowered Prime, emitter, receiver and meter plan, while leaving powered installation and cable/rail/protection qualification open.
- Moved the Long-Distance Extender ten-lead unpowered continuity/layout plan out of the collapsed historical comparisons, labelled the seven-lead source view as an incomplete signal subset, and kept all power and distance qualifications open.
- Expanded the Large MOSFET v17 guide with the Prime J37 host-contact schedule and exact connector mapping, and updated its index row to state that only three host leads are documented while peripheral and powered-use connections remain unresolved.
- Reorganized the historical jaUART guide around its overview, connector direction and console use, added source-revision and dimensional details, and corrected the Prime mapping to P11 Prime2660. The canonical-art console proposal is source-bound; physical mating, voltage/backfeed and supplementary schematic phone readability remain open.
- Clarified the Proximity Adapter v22 eight-conductor example and added power-off assembly checks, distinguishing native host leads from the schematic terminal-bank sensor proposal. Native sensor termination, routing/paint and current preview readback remain open.

- Clarified the Small MOSFET v26 source-contract conditions for the isolated 12 V resistive-load study, including source capacitance/isolation, current limits, resistor verification and protected loaded-drive criteria; these remain qualification requirements rather than proven operating limits.

- Changed: Clarified that extension-board row summaries preserve source findings and open work; none of the 123 guides currently has every applicable gate verified against its current page revision.

- Fixed: Improved Teensy-to-Gadgeteer contact-10 GND label contrast in the v05 guide diagrams and clarified that the wiring map does not document a qualified physical installation.

- Changed: The Raspberry Pi Gadgeteer HAT v03 guide now binds its board abstract to the retained canonical SVG and source manifest in `smoothie-diagrams`.

- Changed: Expanded the ESP32 DevKitC Gadgeteer host adapter guide around its exact unrouted v03 source, with full connector schedules, an ESP32-to-Buzzer connection study, explicit single-source power restrictions and the remaining firmware, fit and operating limits. Prime wiring and Smoothieware settings are inapplicable to this independent host.

- Changed: Reconciled the extension-board index rows for the ESP32, Raspberry Pi HAT and Teensy Gadgeteer hosts with their source-derived guides, current local asset availability, reader-review gaps and the fact that Prime wiring and Smoothieware configuration do not apply to these independent hosts.

- Fixed: Replaced the Raw Pins v15 ten-core dry-button overview with a source-preserving exterior-lead rendering. The local Jekyll preview serves the exact replacement SVG; the desktop Fit view is readable, while narrow-viewer acceptance remains open.

- Changed: Reorganized the Input Protector v17 annotated board reference as a compact eight-group source map while preserving its native board art and detailed contact/circuit sheets.

- Fixed: Increased the Input Protector v17 reader-reference canvas to leave clear space below the final test-pad explanation while preserving board geometry and callouts.

- Fixed: Added clear space below the Raw Pins Screw Terminal v24 reference callouts in the board-fit viewer while preserving the abstract board and connector leaders.

- Clarified both Small MOSFET v26 input ranges and the common-ground requirement while retaining unqualified electrical limits; corrected the historical Small MOSFET overview description and reconciled its downloadable PCB/netlist against the pinned upstream snapshot.

- Changed: Expanded the extension-board directory to 84 modern/host-adapter guides and 39 historical/related guides, adding a source-only Carvera prototype record. Its required diagrams, verified wiring and Smoothieware support remain incomplete; the counts do not imply product availability.

- Changed: Updated the modern and historical thermocouple index rows after desktop and phone review of their selected wiring and contact-key viewers; retained driver, mating and electrical-qualification gaps.

- Changed: Updated the Small MOSFET v26 index status after desktop and phone review of its complete buffered candidate and cable-contact sheets; retained driver, protection and powered-use gaps.

- Clarified: Recorded that the historical MAX31855 page lacks a canonical abstract board reference; its rendered wiring views do not satisfy that missing diagram requirement.

- Clarified: Updated the Hall guide’s unresolved-work section to reflect the reviewed complete Prime-to-Hall harness while retaining connector-mating and powered-operation limits.

- Fixed: Enlarged the six remaining Button Boards overview revision, connector-reference and detail-navigation labels to meet phone Fit readability while preserving the native board and leader paths. Corrected the alternative Prime J37 contact-key heading and enlarged both alternative connector keys without changing pad geometry.

- Fixed: Corrected the Small MOSFET buffered-study enable and command descriptions and added its matching board-disconnected PI5 digital configuration, separate from the PB1 diagnostic.

- Fixed: Enlarged the Buzzer complete-board circuit labels and cable paths while preserving pin-one markers and native contacts; corrected its board-source metadata.

- Fixed: Enlarged the Water Flow complete-circuit labels and wire paths while preserving both pin-one markers and exact native copper contacts; corrected the drawing’s board-source metadata.

- Clarified: Separated the Small MOSFET complete buffered circuit study from its PB1-only diagnostic and firmware test so their pin assignments and disconnected-contact instructions cannot be mistaken for one circuit.

- Fixed: Enlarged eleven Button Boards contact and role-label sheets, moving annotations outside native board artwork and retaining exact contact identities and wiring.

- Fixed: Moved the Small MOSFET buffered-study ribbon contact numbers onto clear margins and enlarged both native connector keys for phone Fit, preserving source artwork and wire endpoints.

- Fixed: Enlarged seven Button Boards cable-path and board-detail annotation panels while preserving native artwork, cable paths and numbered continuations.

- Added: Complete four-board Small MOSFET buffered circuit study, native ribbon contact sheets and explicit unresolved driver, power and firmware qualifications.

- Fixed: Enlarged the Screw Terminal breakout complete-circuit wire paths and essential labels for phone and desktop Fit, preserving native artwork and contact positions.

- Added: Matching single-channel solid-state relay v15 CAD source-study download with local libraries, original revision notices and explicit fabrication/operation limits.

- Fixed: Made the Button Boards complete wiring overview readable at desktop and phone Fit, preserving native board/contact geometry and exposing native labels beside compact plug illustrations. Added source-specific board/host connector distinctions and cable-selection guidance, and updated the index to distinguish the verified overview from the remaining whole-guide review.

- Changed: Marked whole-view wire visibility as under review across the previously reviewed extension guides while preserving verified research, archives, contacts, firmware and link information.

- Added an explicit Servo wiring-illustration review note for projected plug paths crossing unused pin positions and wires too thin at Fit.

- Clarified Large MOSFET reader-review status while retaining assembly, operation and incomplete load-circuit limits.

- Added eight keyed Large MOSFET v17 source-reference sheets to its guide for the host, supply, load, protection, indicators, test pads and mounting; live reader verification is pending.

