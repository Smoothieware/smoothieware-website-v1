---
permalink: /landing-page-3d-printing
title: "3D printing with Smoothie"
---

<span id="32-bit-3d-printing-fast-prints-smooth-motion"></span>
<span id="is-your-8-bit-board-holding-your-printer-back"></span>
<span id="32-bit-power-with-reprap-simplicity"></span>
<span id="what-changes"></span>
<span id="works-with-hundreds-of-3d-printer-models"></span>
<span id="cartesian-prusa-style---100-models-compatible"></span>
<span id="corexy---50-models-compatible"></span>
<span id="delta---30-models-compatible"></span>
<span id="scara-and-other-kinematics---20-models-compatible"></span>
<span id="legacy-and-discontinued-models-refurbishment-target"></span>
<span id="smoothie-vs-marlin-whats-different"></span>
<span id="example-changing-stepsmm"></span>
<span id="not-klipper-not-marlin---just-smoothie"></span>
<span id="vs-klipper"></span>
<span id="when-to-choose-smoothie-over-klipper"></span>
<span id="when-to-choose-klipper"></span>
<span id="expand-your-printers-capabilities"></span>
<span id="multi-material-printing"></span>
<span id="chamber-control"></span>
<span id="filament-management"></span>
<span id="advanced-sensors"></span>
<span id="see-how-easy-configuration-really-is"></span>
<span id="smoothie-configtxt-example"></span>
<span id="proven-in-the-reprap-community"></span>
<span id="community-builds"></span>
<span id="testimonials"></span>
<span id="works-with-your-favorite-slicer"></span>
<span id="fully-compatible"></span>
<span id="host-software"></span>
<span id="3d-printer-upgrade-questions"></span>
<span id="upgrade-your-3d-printer-to-32-bit"></span>
<span id="smoothieboard-v2-prime---200"></span>
<span id="3d-printing-resources-free"></span>
<span id="where-to-buy"></span>
<span id="upgrade-your-3d-printer-to-32-bit-1"></span>

Smoothieboard V2 is a 32-bit controller that you configure by editing a text file, so changing a setting does not mean recompiling firmware. Fast prints, smooth motion and plenty of room to expand. It works with Cartesian, delta, CoreXY and other printers. The open source upgrade for your printer. Smoothieboard V2 Prime costs $200 at [Robosprout](https://www.robosprout.com).

- Used in RepRap builds for many years (the older page said thousands of builds, which we have not counted).
- Configuration in a text file, no firmware recompilation.
- 63 GPIO, enough for multiple materials and extra sensors.
- Works with your existing slicer and host software.

If you are building or rebuilding a printer, use the [3D printer guide](/3d-printer-guide) to get the board wired and moving. If you are choosing between controllers, see [Smoothie on a 3D printer](/landing-page-3d-printer) for the board and firmware checks.

## Set up the printer

Select the machine's kinematics, check [motor direction and wiring](/stepper-motors), and set up [homing](/guide-endstops) before you try a print. Calibrate the [extruder](/extruder-guide) and check that each sensor reads the right temperature before tuning the [hotend or bed](/temperaturecontrol).

## Run a print

Slice your model to G-code for the machine you configured. See [connecting to Smoothie](/connecting-smoothie) to send files from a computer. If you want more than one tool, see [multiple extruders](/multiple-extruders) before you plan the wiring.

## Limits of 8-bit boards

Common frustrations with 8-bit boards running Marlin:

- Recompiling Marlin for every change: change the PID values, recompile. New stepper driver, recompile. Different hotend, recompile.
- Memory limits: large, detailed models may not print.
- Speed: the board stutters above a certain speed.
- Pins: you want multi-material but ran out of pins.
- Motion quality: ringing and artifacts at high acceleration.
- Configuration: Marlin configuration files are cryptic.

If you have spent hours fighting PlatformIO errors, searching for the right Marlin configuration, recompiling firmware for tiny changes, or wondering why "just changing a number" requires compilation, there is another way.

## What Smoothie changes

### Configuration

- Text-file editing: open `config.txt`, edit, save, reboot.
- No compilation: change PID values, speeds and steps per millimeter directly.
- Easy experimentation: try settings and revert if needed.
- Well documented: 250+ pages of configuration documentation.

### Performance

- Fast prints: the 32-bit processor handles high speeds smoothly.
- Better motion: advanced trajectory planning.
- No stuttering: the 400MHz processor is not a bottleneck.
- Large files: 1MB of RAM loads detailed models.

### Expandability

- Multi-material: 5+ extruders possible (63 GPIO).
- Chamber heaters: multiple heater control.
- Filament sensors: runout and encoder-based monitoring.
- Chamber temperature: additional thermistor inputs.
- Custom features: the module system lets you add your own.

## Compatible printers

Smoothieboard can be used with virtually any 3D printer, from vintage RepRap models to the latest CoreXY designs. If your printer needs a controller upgrade, Smoothieboard is a candidate.

### Cartesian (Prusa-style): 100+ models

**Prusa i3 Family:**
- Prusa i3 MK2, MK2S, MK2.5, MK3, MK3S
- Prusa i3 clones (MakerFarm Pheobus, Wanhao Duplicator i3)
- Original Prusa i3, Prusa i3 steel
- Prusa i3 variants (bear upgrades, etc.)

**Creality Ender Series:**
- Ender 2, Ender 3, Ender 3 Pro, Ender 3 V2
- Ender 3 Max, Ender 5, Ender 5 Pro
- Ender 5 Plus, Ender 6 (CoreXY)
- CR-10, CR-10S, CR-10S4, CR-10S5
- CR-20, CR-20 Pro, CR-30 (3-in-1 out)
- CR-X, CR-X Pro (dual extruder)

**Anycubic Series:**
- Anycubic i3 Mega, i3 Mega S, i3 Mega X
- Anycubic i3 Mega Pro, Predator (Delta)
- Anycubic Chiron, Kossel, 4Max Pro
- Anycubic Kobra, Kobra Plus

**Other Popular Cartesian Models:**
- Artillery Sidewinder X1, X2
- Qidi X-Max, X-Carbon, X-Plus
- Tronxy X5SA, X5SA Pro, X5SA Pro 2
- TEVO Tornado, Black Widow, Tarantula
- Monoprice Select Mini, Mini Pro
- Wanhao Duplicator i3 Plus, i3 Mini
- JGAurora A5, A5S, A6
- Zonestar Z8, Z8S2, Z9
- Creality LD-002, LD-002H (Resin)
- Elegoo Mars, Mars 2, Mars 3 (Resin)
- Anycubic Photon, Photon S, Photon Mono (Resin)
- Tenlog D3, D3 Pro (dual extruder)

### CoreXY: 50+ models

**Voron Series:**
- Voron 2.1, 2.2, 2.3, 2.4, 2.4 R2
- Voron Switchwire, Legacy Mini
- Voron Trident, V0, V0.2, V0.2 R1
- Voron V1.8, V2.1 Legacy
- Custom Voron builds and variants

**RatRig Series:**
- RatRig V-Core 3, V-Core 3.1, V-Core 3.2
- RatRig V-Minion, V-Cast
- Custom RatRig builds

**Other CoreXY Models:**
- HevORT AB, AB+ (standard, large format)
- Jubilee (multi-tool)
- HyperCube, HyperCube Evolution
- D-bot, E-dbot (DIY designs)
- CoreXY 300, CoreXY 500 (custom sizes)
- Flying Bear Ghost, Ghost 5
- Micromake C1, C1 Pro
- FT-5 R2, FT-6
- Custom CoreXY printers

### Delta: 30+ models

**Rostock Series:**
- Rostock Max v2, v3
- Rostock v1, v2
- Mini Kossel, Kossel Clear, Kossel XL
- Kossel 250, 300, 800

**Other Delta Models:**
- Anycubic Predator, Kossel
- FLSUN Super FDM, QQ, delta
- FLSUN Q5, Speeder, T3
- Deltaprintr (various sizes)
- SeeMeCNC Rostock MAX v2, v3
- Delta Tower 3D (custom)
- Various open-source delta designs

### SCARA and other kinematics: 20+ models

**SCARA Printers:**
- Morgan SCARA
- Thor SCARA
- SCARA (various DIY designs)
- Arm-based printers

**Specialty Kinematics:**
- H-Bot (various implementations)
- Markforged-style kinematics
- Belt printers (fast printing)
- Polar printers (rare)
- Custom kinematics experiments

### Legacy and discontinued models (refurbishment target)

**RepRap Era:**
- Prusa Mendel (i1, i2)
- Prusa i3 (original versions)
- Huxley, Mendel Max
- RepRap Wallace, Wilson
- Rostock (original delta)

**Early Commercial:**
- Solidoodle 3, 4
- Type A Machines Series 1
- CubeX, Cube 3D printers
- 3D Systems Cube
- Leapfrog Creatr
- Bukobot, Bukito
- Portabee, 3D Touch

**Chinese Early Models:**
- Wanhao Duplicator 4, 4S, 5, 5S
- JGAurora A1, A2, A3
- Sunhokey Y-Frame
- Rostock mini (early versions)
- Printrbot Simple, Plus, Play
- Robo 3D R1, R1+

**Industrial and Professional:**
- Various industrial FDM printers
- Professional-grade machines needing controller upgrades
- Educational institution printers
- Small business production printers

**Total: 200+ 3D printer models**
Smoothieboard can be used with virtually any 3D printer, from vintage RepRap models to the latest CoreXY designs. If your 3D printer needs a controller upgrade, Smoothieboard is the solution.

**Kinematics handled by the firmware:**
- Linear delta math
- CoreXY transformations
- SCARA calculations
- Custom arm solutions

## Smoothie compared to Marlin

| Feature | Marlin (8-bit) | Smoothieboard V2 |
|---------|----------------|------------------|
| **Processor** | ATmega2560 @ 16MHz | STM32H745 @ 400MHz |
| **Memory** | 8-16KB RAM | 1MB RAM |
| **Configuration** | Recompile firmware | Edit text file |
| **Setup change time** | Requires significant time | 30 seconds |
| **PID tuning** | Recompile | Change 3 numbers |
| **Steps/mm change** | Recompile | Edit text file |
| **Speed limit** | ~150mm/s smooth | 300mm/s+ possible |
| **Expansion** | Few pins left | 63 GPIO |
| **Learning curve** | High (firmware dev) | Low (text editing) |
| **Open source** | Firmware only | OSHWA hardware and firmware |

### Example: changing steps/mm

**Marlin:**
1. Edit `Configuration.h`.
2. Install PlatformIO or the Arduino IDE.
3. Set up the build environment.
4. Compile the firmware (this takes significant time).
5. Upload it via USB.
6. Hope you did not break something.
7. Test.
8. Repeat if wrong.

Total time: significant time and effort.

**Smoothie:**
1. Open `config.txt`.
2. Change the `steps_per_mm` values.
3. Save the file.
4. Reboot the board.

This takes about 30 seconds.

## Compared to Klipper

Smoothie is a standalone controller, neither Klipper nor Marlin.

- No Raspberry Pi required: one device, not two.
- Simpler setup: no SD card images, SSH or separate configuration.
- Lower cost: no Pi needed ($35-75 saved).

### When to choose Smoothie

- You want simplicity (standalone).
- You do not want to manage a Pi.
- You value OSHWA open hardware.
- You do not need the newest features.

### When to choose Klipper

- You want specific Klipper-only features.
- You already have a Pi.
- You are comfortable with Linux.
- You want the absolute fastest speeds.

## Expand your printer

### Multi-material printing

- Support for 2-10 extruders.
- Independent heater control per extruder.
- Tool change scripting.
- Plenty of GPIO for solenoids, servos, etc.

### Chamber control

- Heated chamber support.
- Chamber temperature monitoring.
- Exhaust fan control based on temperature.
- Safety interlocks.

### Filament management

- Filament runout sensors.
- Encoder-based filament monitoring (detects jams).
- Auto-pause on runout.
- Resume after filament change.

### Advanced sensors

- Inductive and capacitive bed probing.
- BLTouch support.
- Strain gauge bed leveling.
- Custom sensor integration.

## Configuration example

A V1-style `config.txt` excerpt for a hotend and a heated bed:

```
# Extruder
extruder.hotend.enable              true
extruder.hotend.steps_per_mm        140
extruder.hotend.max_speed           50

# Hotend Temperature
temperature_control.hotend.enable   true
temperature_control.hotend.thermistor_pin  0.23
temperature_control.hotend.heater_pin      2.7
temperature_control.hotend.thermistor      EPCOS100K
temperature_control.hotend.set_m_code      104
temperature_control.hotend.set_and_wait_m_code  109

# Bed Temperature
temperature_control.bed.enable      true
temperature_control.bed.thermistor_pin  0.24
temperature_control.bed.heater_pin  2.5
temperature_control.bed.thermistor  Honeywell100K
temperature_control.bed.set_m_code  140
temperature_control.bed.set_and_wait_m_code  190
```

It is human-readable. To change the PID values, edit 3 numbers, save and reboot.

## In the RepRap community

### Community builds

- Prusa i3 upgrades
- Voron 2.4 builds
- Custom CoreXY builds
- Delta printers
- Multi-material systems (Prusa MMU alternative)

### Testimonials

> "Switched from Marlin on my Voron. Text-file config is SO much better than recompiling for every tweak."
> -- Voron builder

> "Built a triple-extruder mixing hotend printer. Smoothie's GPIO made it possible."
> -- Multi-material enthusiast

## Slicers and host software

### Slicers

- PrusaSlicer / SuperSlicer: standard G-code.
- Cura: works great.
- Simplify3D: full support.
- IdeaMaker: compatible.
- Slic3r: original and variants.

### Host software

- OctoPrint: popular choice (via Raspberry Pi).
- Pronterface: direct USB control.
- Repetier-Host: full support.
- Web interface: Smoothie's built-in HTTP server.

## Questions

**Q: Will this work with my Ender 3 / CR-10 / Prusa?**
A: Yes, if it is a standard 3D printer architecture. Wiring is similar to any control board swap.

**Q: Is it easier than Marlin to set up?**
A: Initial wiring is similar. Configuration is much easier (text file instead of firmware compilation).

**Q: Can I use OctoPrint?**
A: Yes. OctoPrint connects via USB or network (Smoothie has built-in Ethernet).

**Q: What about bed leveling (ABL)?**
A: Supported. BLTouch, inductive probes and capacitive probes all work.

**Q: Will my sliced G-code work?**
A: Yes. Standard G-code from PrusaSlicer, Cura, etc. works.

**Q: Can I add more extruders later?**
A: Yes. Add more extruder modules in the configuration and wire up the hardware.

**Q: Is it faster than my current 8-bit board?**
A: The processor is faster, and motion is smoother at high speeds. Whether you can print faster depends on your mechanical setup.

**Q: What advanced features does it have?**
A: Smoothie has advanced motion control, excellent print quality and a comprehensive feature set. Different firmware options emphasize different capabilities.

## Getting a board

Smoothieboard V2 Prime costs $200.

### 3D printing resources

- 3D printer wiring guide
- Sample configurations (Cartesian, delta, CoreXY)
- OctoPrint setup
- Slicer configuration
- Forum support for printer builders

### Where to buy

- [Robosprout (USA)](https://www.robosprout.com), ships worldwide.

Smoothieboard V2 is OSHWA certified open hardware (FR000021). Smoothie has been used in the RepRap community for about 15 years, by what the older page called thousands of 3D printing enthusiasts worldwide.

In short: no more Marlin recompilation, 32-bit performance, multi-material ready, text-file configuration.

**Found an error on this page? [Contact us](mailto:wolf.arthur@gmail.com), we would appreciate it.**
