---
permalink: /landing-page-cnc-mill
title: "Smoothie on a CNC mill"
---

<span id="cnc-mill-controller-that-handles-your-complex-cam-files"></span>
<span id="upgrading-or-building-a-cnc-mill"></span>
<span id="common-controller-problems"></span>
<span id="professional-cnc-mill-control-at-hobbyist-price"></span>
<span id="technical-capabilities"></span>
<span id="proven-retrofit-applications"></span>
<span id="desktop-mills"></span>
<span id="benchtop-mills"></span>
<span id="industrial-conversions"></span>
<span id="specialty-applications"></span>
<span id="cam-software-integration"></span>
<span id="multi-axis-milling-capability"></span>
<span id="4-axis-rotary-milling"></span>
<span id="5-axis-milling"></span>
<span id="production-features-for-small-shops"></span>
<span id="vs-commercial-controllers"></span>
<span id="touch-probing--tool-management"></span>
<span id="frequently-asked-questions"></span>
<span id="ready-to-upgrade-your-mill"></span>
<span id="smoothieboard-v2-prime---200"></span>

If you are converting a mill, keep the manuals for its drives and spindle nearby. Before you select a board, check which motors and drives you can reuse and how they were wired. The [CNC mill guide](/cnc-mill-guide) takes you through the setup.

**Convert your manual mill to CNC or upgrade your existing controller** with Smoothieboard v2. A 32-bit controller handles complex 3D toolpaths, multi-axis operations and production work. It is used in everything from desktop mills to Bridgeport conversions. The board costs $200, against $1000 and more for commercial controllers.

[Smoothieboard v2 Prime at Robosprout - $200](https://www.robosprout.com/product-category/smoothieboards)

- 4-axis and 5-axis ready
- Handles complex CAM files
- Production reliable
- $200 vs $1000+ commercial controllers
- Touch probe support

## Upgrading or building a CNC mill

### Common controller problems

- **GRBL memory constraints**: 2KB of RAM limits the motion planning buffer depth, and "out of program storage space" errors are documented with complex toolpaths.
- **Limited to 3 axes**: many budget controllers lack native 4-axis or 5-axis support.
- **Expensive commercial options**: LinuxCNC setups cost $800+ (PC plus cards), commercial controllers $1000-3000.
- **Parallel port complexity**: LinuxCNC requires a dedicated PC, HAL configuration files and driver troubleshooting.
- **Configuration difficulty**: GRBL requires firmware recompilation for many changes, and commercial controllers have proprietary interfaces.

### What a hobby or small shop mill needs

You need:

- Sufficient processing power (to handle complex toolpaths)
- Reliability (it can't crash mid-aluminum cut)
- Expandability (probes, tool changers, multi-axis)
- Affordability (not $1000+)

Smoothieboard v2 aims to deliver all of this at $200.

## Professional CNC mill control at hobbyist price

### Technical capabilities

**Processing power:**

- 32-bit STM32H745 dual-core @ 400MHz
- 1MB RAM: loads massive CAM files from Fusion 360, HSMWorks, etc.
- Advanced lookahead planning for smooth motion
- Smooth acceleration profiles
- Jerk control for clean surface finishes

**Multi-axis support:**

- 3-axis: X, Y, Z (standard milling)
- 4-axis: add an A-axis for rotary indexing or wrapped engraving
- 5-axis: A+B or A+C for full 5-axis simultaneous machining
- Native support, no firmware hacks or modifications needed

**CNC milling features:**

- Full RS274/NGC G-code interpreter
- [GRBL compatibility mode](/grbl-mode): can parse GRBL-style G-code, works with bCNC, UGS, Candle
- Work coordinate systems ({::nomarkdown}<gcode>G54</gcode>{:/nomarkdown}-{::nomarkdown}<gcode>G59</gcode>{:/nomarkdown} for multiple setups)
- Tool length offsets (G43/G49)
- Canned drilling cycles (G81-G89)
- Touch probe support (G38.x for part setup and tool measurement)
- Console commands: telnet/USB access for real-time control and debugging
- Web interface: HTTP server for file upload, job monitoring and control
- Spindle control (PWM or relay for VFD)
- Coolant control (M7/M8/{::nomarkdown}<mcode>M9</mcode>{:/nomarkdown})

**Motion quality:**

- Advanced trajectory planning
- Smooth cornering at speed
- Minimal tool marks
- Consistent surface finish across the entire job

## Proven retrofit applications

### Desktop mills

- Sherline mills (5400 series)
- Taig micro mills
- Sieg X1/X2/X3 mills
- Proxxon MF70
- Custom desktop builds

### Benchtop mills

- Grizzly G0704 (very popular conversion)
- Sieg X2/SX2
- Harbor Freight 44991
- Bolton Tools mills
- PM-25 / PM-30 mills

### Industrial conversions

- Bridgeport Series 1 (classic retrofit)
- Lagun mills
- Webb mills
- Generic knee mills
- Custom industrial retrofits

### Specialty applications

- PCB milling machines
- Engraving machines
- Jewelry mills
- Dental milling

## CAM software integration

**Fusion 360 / HSMWorks:**

- Smoothie post-processor available (or use generic G-code), see the [Fusion 360 notes](/fusion360)
- Adaptive clearing toolpaths work perfectly
- 3D contour and surfacing operations supported
- Multi-axis toolpaths (4-axis, 5-axis)
- Large, complex files load without issue

**Vectric (VCarve Pro, Aspire):**

- Standard G-code output fully compatible
- 3D carving toolpaths
- V-carving for signage
- Rotary (4-axis) operations

**Other CAM software:**

- SolidCAM, Mastercam (G-code export)
- FreeCAD Path workbench
- PyCAM
- EstlCAM
- FlatCAM (PCB milling)

**G-code senders:**

- **bCNC**: popular choice for mills, excellent Smoothie support
- **CNCjs**: modern web-based control
- **Universal G-Code Sender (UGS)**: Java-based, cross-platform
- Any standard G-code sender

## Multi-axis milling

### 4-axis rotary milling

**Applications:**

- Indexing operations (drill hole patterns around cylinders)
- Wrapped engraving (text/logos around parts)
- Cam lobe machining
- Rotary fixtures for complex parts

**Setup:** a simple addition to the config file, see [6-axis setup](/6axis):

```
delta_steps_per_mm     50      # A-axis steps per degree
delta_max_rate         30000   # A-axis rotary speed
```

### 5-axis milling

**Applications:**

- Complex sculpted surfaces (aerospace, medical)
- Undercuts and overhangs without repositioning
- Single-setup complete parts
- Impeller and turbine machining
- Die and mold work

**Smoothie supports:**

- A+B axis configuration (tilt+rotate kinematics)
- A+C axis configuration (rotate+swivel)
- Native 5-axis trajectory calculation
- Works with 5-axis CAM post-processors

## Production features for small shops

**Reliability:**

- Run 8-10 hour roughing operations on aluminum
- No crashes during deep cutting operations
- Proven in small production environments
- Repairable hardware (open-source, parts available)

**Workflow efficiency:**

- Network control: queue jobs remotely via Ethernet
- Automatic tool length sensing (with touch probe)
- Multiple work coordinate systems: handle multiple part setups
- Repeat jobs easily from saved G-code

**Quality consistency:**

- Smooth motion = better surface finish
- Consistent feedrates across the entire job
- Advanced acceleration control prevents jerking
- Minimal tool marks on finished parts

## Compared to other controllers

| Feature | Parallel Port (LinuxCNC) | GRBL Controllers | Commercial ($1000+) | Smoothieboard v2 |
|---------|--------------------------|------------------|---------------------|------------------|
| **Cost** | $800+ (PC + cards) | $50-150 | $1000-3000 | $200 |
| **Processor** | PC-based | 8-bit (16MHz, 2KB RAM) | Varies | 32-bit (400MHz, 1MB RAM) |
| **Complexity** | High (PC, drivers) | Low | Medium | Low (standalone) |
| **Setup Time** | 20+ hours | 2-4 hours | 10-15 hours | 4-8 hours |
| **Configuration** | HAL files (complex) | Recompile for changes | Varies | Text file (simple) |
| **Multi-Axis** | Yes (up to 9) | 3-axis (4 with mods) | Varies | 6-axis native |
| **GRBL Mode** | No | Yes (native) | Varies | Yes (compatibility) |
| **Network Control** | Depends on setup | No | Varies | Built-in Ethernet |
| **Expandability** | Limited by PC | Limited GPIO | Varies | 63 GPIO |
| **Documentation** | Scattered | Good | Vendor-specific | 250+ pages |
| **Open Source** | Yes (software) | Yes (firmware) | No | Yes (HW + FW) |

## Touch probing and tool management

**Touch probe support:**

- {::nomarkdown}<gcode>G38.2</gcode>{:/nomarkdown}/{::nomarkdown}<gcode>G38.3</gcode>{:/nomarkdown} probing G-codes for part alignment
- Part edge finding and zero-setting
- Surface mapping for uneven stock
- Tool length measurement

**Tool change:**

- Manual tool change prompts (M6 with pause)
- Automatic tool changer support (via GPIO and custom scripts)
- Tool length offset tables (store multiple tools)
- Tool wear compensation

**Work coordinate systems:**

- {::nomarkdown}<gcode>G54</gcode>{:/nomarkdown}-{::nomarkdown}<gcode>G59</gcode>{:/nomarkdown} (six work coordinate offsets)
- {::nomarkdown}<gcode>G92</gcode>{:/nomarkdown} temporary coordinate offsets
- Multiple part setups on one fixture
- Fixture offset management

## Frequently asked questions

**Can Smoothie handle rigid tapping?**

No, not natively. Smoothie is excellent for general milling but doesn't support synchronized rigid tapping. Use floating tap holders instead.

**Will it work with my VFD spindle?**

Yes. Smoothie provides PWM output or relay control that can interface with most VFDs via their analog or digital inputs.

**Is it powerful enough for aluminum milling?**

Yes. The 32-bit processor is more than capable. Motion is smooth and reliable, and it is used in aluminum production work by small shops.

**Can I add a 4th axis later?**

Yes. Just add the configuration for the A-axis when you're ready. No firmware recompilation needed.

**How does it compare to Mach3/Mach4?**

Smoothie is open-source and standalone (no PC needed). Mach3/4 require a Windows PC and specific motion controllers. For hobby and small shop use, Smoothie offers better value and simpler setup.

## Smoothieboard v2 Prime - $200

**What's included:**

- Smoothieboard v2 Prime board
- Choice of TMC2660 or TMC2590 stepper drivers
- Pre-flashed firmware
- Quick start guide

**Free CNC mill resources:**

- CNC mill wiring diagrams
- Configuration examples (3/4/5-axis)
- Fusion 360 post-processor
- bCNC setup guide
- Touch probe configuration examples

**Where to buy:** [Robosprout (USA)](https://www.robosprout.com/product-category/smoothieboards), in stock, ships internationally.

**Related pages:**

- [CNC mill installation guide](/cnc-mill-guide)
- [General CNC configuration](/configuring-smoothie)
- [Multi-axis setup (6-axis)](/6axis)

## Bring up one part at a time

Start with [motor wiring](/stepper-motors), then check [endstops and homing](/guide-endstops). Home the machine before setting a work origin with [G54 and the other work coordinate systems](/g54). If you are fitting a touch plate, see [Z probe setup](/zprobe) for wiring and limits. Check each extra axis against the available drivers and the firmware configuration before you buy hardware.

## Run a job from CAM

Use a post-processor that emits commands your firmware supports. Check [GRBL mode](/grbl-mode) if your sender expects it. Run the first path clear of the work and with the tool off. Then check [spindle setup](/spindle-module) and the machine's separate [emergency stop](/emergencystop) before cutting.
