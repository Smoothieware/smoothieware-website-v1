---
permalink: /landing-page-cnc-milling
title: "CNC milling with Smoothie"
---

<span id="affordable-cnc-mill-retrofit-with-professional-features"></span>
<span id="upgrading-or-building-a-cnc-mill-common-problems"></span>
<span id="controller-limitations"></span>
<span id="for-production-quality-results"></span>
<span id="professional-cnc-mill-control-at-hobbyist-price"></span>
<span id="technical-capabilities"></span>
<span id="proven-in-these-cnc-mill-conversions"></span>
<span id="desktop-mills"></span>
<span id="benchtop-mills"></span>
<span id="industrial-conversions"></span>
<span id="specialty"></span>
<span id="works-with-professional-cam-software"></span>
<span id="fusion-360--hsmworks"></span>
<span id="vectric-vcarve-aspire"></span>
<span id="other-cam"></span>
<span id="g-code-senders"></span>
<span id="expand-to-4-axis-and-5-axis-milling"></span>
<span id="4-axis-rotary-milling"></span>
<span id="5-axis-milling"></span>
<span id="reliable-enough-for-production-work"></span>
<span id="for-small-shops--job-shops"></span>
<span id="advanced-features-for-precision-work"></span>
<span id="touch-probe-support"></span>
<span id="tool-change"></span>
<span id="work-coordinate-systems"></span>
<span id="bridgeport-conversion-before--after"></span>
<span id="example-bridgeport-series-1-retrofit"></span>
<span id="performance-comparison"></span>
<span id="real-cnc-mill-conversions-with-smoothieboard"></span>
<span id="photo-gallery"></span>
<span id="testimonials"></span>
<span id="cnc-mill-controller-questions"></span>
<span id="upgrade-your-cnc-mill-today"></span>
<span id="smoothieboard-v2-prime---200"></span>
<span id="milling-resources-free"></span>
<span id="where-to-buy"></span>
<span id="additional-notes"></span>
<span id="control-your-cnc-mill-with-professional-32-bit-power"></span>

See [Smoothie on a CNC mill](/landing-page-cnc-mill) to plan a conversion and the [CNC mill guide](/cnc-mill-guide) to wire the controller. Check motor directions, homing, and the spindle separately before you run all three together.

**Convert your manual mill to CNC or upgrade your existing controller** with Smoothieboard v2. A 32-bit controller handles complex 3D toolpaths, multi-axis operations and production work. It is used in everything from desktop mills to Bridgeport conversions. The board costs $200, against $1000 and more for commercial controllers.

[Smoothieboard v2 Prime at Robosprout - $200](https://www.robosprout.com)

- Handles complex 3D toolpaths from Fusion 360
- Native 4-axis and 5-axis milling support, with no hacks or firmware mods
- Production reliable: runs 8-hour aluminum jobs
- $200 vs $1000+ commercial controllers

## Upgrading or building a CNC mill, common problems

### Controller limitations

- **Memory constraints**: can't load large CAM files from Fusion 360/HSMWorks
- **Limited axes**: stuck at 3 axes, need a 4th for indexing
- **Expensive options**: commercial controllers cost $1000-3000
- **Unreliable cheap options**: $50 Chinese boards fail during long cuts
- **Complex setup**: parallel port cards, driver boxes, complicated wiring

### For production-quality results

You need a balance of:

- Sufficient processing power (complex toolpaths)
- Reliability (can't crash mid-cut)
- Expandability (probes, tool changers, multi-axis)
- Affordability (hobby and small shop budgets)

## Milling features

- G-code interpreter: full RS274/NGC support
- Work coordinate systems: {::nomarkdown}<gcode>G54</gcode>-<gcode>G59</gcode>{:/nomarkdown} (multiple setups)
- Tool length offsets: G43/G49 support
- Canned cycles: G81-G89 drilling/boring cycles
- Probing: touch probe support (G38.x)
- Spindle control: PWM or relay for VFD
- Coolant control: M7/M8/M9 support
- Processing power: 32-bit STM32H745 dual-core @ 400MHz, 1MB RAM, so it loads massive CAM files
- Motion quality: advanced lookahead and trajectory planning, smooth acceleration profiles, jerk control, smooth cornering, minimal tool marks, consistent surface finish

## CNC mill conversions

Smoothie is used on these mills. The full list is on [Smoothie on a CNC mill](/landing-page-cnc-mill).

- Desktop mills: Sherline (5400 series), Taig micro mills, Sieg X1/X2/X3, Proxxon MF70, custom desktop builds
- Benchtop mills: Grizzly G0704, Sieg X2/SX2, Harbor Freight 44991, Bolton Tools mills, PM-25 / PM-30
- Industrial conversions: Bridgeport Series 1, Lagun mills, Webb mills, generic knee mills, custom industrial retrofits
- Specialty: PCB milling machines, engraving machines, jewelry mills, dental mills

## CAM software

**Fusion 360 / HSMWorks:**

- Smoothie post-processor available
- Adaptive clearing toolpaths work perfectly
- 3D contour and surfacing supported
- Multi-axis toolpaths (4-axis, 5-axis)

**Vectric (VCarve, Aspire):**

- Standard G-code output compatible
- 3D carving toolpaths
- V-carving for signs
- Rotary (4-axis) support

**Other CAM:**

- SolidCAM, Mastercam (G-code export)
- FreeCAD Path
- PyCAM
- EstlCAM
- FlatCAM (PCB milling)

**G-code senders:**

- bCNC (popular choice for mills)
- CNCjs (web-based)
- Universal G-Code Sender (UGS)
- LinuxCNC UI (via network)

## 4-axis and 5-axis milling

### 4-axis (rotary) milling

**Applications:**

- Indexing operations (drill holes around a cylinder)
- Wrapped engraving (text around a part)
- Cam machining
- Rotary fixtures

**Setup with Smoothie:** see [6-axis setup](/6axis).

```
# Add 4th axis (A-axis) config
delta_steps_per_mm     50      # Rotary steps/degree
delta_max_rate         30000   # Rotary speed
```

### 5-axis milling

**Applications:**

- Complex sculpted surfaces
- Undercuts and overhangs
- Single-setup parts (no repositioning)
- Impeller machining
- Aerospace/medical parts

**Smoothie supports:**

- A+B axis (tilt+rotate)
- A+C axis (rotate+swivel)
- Native 5-axis kinematics
- Works with 5-axis CAM output

## Production work in small shops and job shops

**Reliability:**

- Run 8-10 hour roughing operations
- No crashes during deep aluminum cuts
- Proven in production environments
- Repairable if needed (open hardware)

**Efficiency:**

- Network control: queue jobs remotely
- Automatic tool length sensing
- Work coordinate systems: multiple setups
- Repeat jobs easily

**Quality:**

- Smooth motion = better surface finish
- Consistent feedrates
- Advanced acceleration control
- Minimal tool marks

**Workflow:**

- CAM, then Smoothie, then part
- Standard G-code (no proprietary format)
- Works with existing toolchains
- Easy operator training

## Touch probe, tool change and work coordinates

### Touch probe support

- {::nomarkdown}<gcode>G38.2</gcode>{:/nomarkdown}/{::nomarkdown}<gcode>G38.3</gcode>{:/nomarkdown} probing G-codes
- Part alignment and zero-finding
- Surface mapping
- Tool length measurement

### Tool change

- Manual tool change prompts (M6)
- Automatic tool changer support (via GPIO)
- Tool length offset tables
- Tool wear compensation

### Work coordinate systems

- {::nomarkdown}<gcode>G54</gcode>-<gcode>G59</gcode>{:/nomarkdown} (6 work offsets)
- {::nomarkdown}<gcode>G92</gcode>{:/nomarkdown} temporary offsets
- Multiple part setups
- Fixture offsets

## Bridgeport conversion, before and after

### Example: Bridgeport Series 1 retrofit

**Before (parallel port LinuxCNC):**

- Expensive PC requirement
- Parallel port breakout boards
- Complex wiring
- Setup/configuration difficult
- Total cost: $800-1200

**After (Smoothieboard):**

- Standalone controller
- Simplified wiring
- Text-file configuration
- Network or USB connection
- Total cost: about $300 (board + drivers if needed)

### Performance comparison

| Metric | Parallel Port | Smoothieboard |
|--------|---------------|---------------|
| Reliability | Driver issues, latency | Rock solid |
| Setup Time | 20+ hours | 4-8 hours |
| Configuration | Compiled HAL files | Text file editing |
| Expandability | Limited PC ports | 63 GPIO |
| Cost | $800+ | $300 |

## Real CNC mill conversions with Smoothieboard

### Photo gallery

- Grizzly G0704 conversions
- Bridgeport conversions
- Desktop mill builds
- 4-axis rotary setups
- 5-axis trunnion tables

### User comments

> "Converted my G0704 with Smoothie. Runs Fusion 360 adaptive toolpaths like a champ. Best $200 I've spent on the mill."
> (small shop owner)

> "Bridgeport retrofit with Smoothie. Way easier than LinuxCNC parallel port setup, and just as capable."
> (retired machinist)

## CNC mill controller questions

**Can Smoothie handle rigid tapping?**

Not natively. Smoothie is best for general milling, not rigid tapping. Use floating tap holders.

**What's the maximum feedrate?**

It depends on the mechanical limits, but Smoothie can command very high speeds. It is typically limited by your mill, not the controller.

**Can I use Mach3/Mach4 with this?**

No. Mach3/4 require specific motion controllers. Use bCNC, CNCjs or another G-code sender instead.

**Will it work with my VFD spindle?**

Yes. A PWM or relay output can control a VFD via an analog or digital input.

**Can I add a tool height sensor?**

Yes. Use a touch probe or tool length sensor on the probe input.

**Is it powerful enough for aluminum milling?**

Yes. The processor is powerful and motion is smooth. It is used in aluminum production work, and is also powerful enough for steel milling and any other material.

**Can I use this for lathe support?**

Lathe support is currently being added, so this is something you will be able to re-use the board for later on.

**What about gang tooling or turrets?**

Manual tool change (M6) is straightforward. An ATC is possible with GPIO programming.

## Smoothieboard v2 Prime - $200

**Milling resources (free):**

- CNC mill wiring diagrams
- Configuration examples (3/4/5-axis)
- Fusion 360 post-processor
- bCNC setup guide
- Probing configuration

**Where to buy:** [Robosprout (USA)](https://www.robosprout.com), ships worldwide.

**Additional notes:**

- External stepper driver support is available for larger machines (see the [wiring guide](/general-appendixes)).
- The board can be re-used for lasers, 3D printers, vinyl cutters, pick and place machines, gluing machines, etc.
- Smoothieboard v2 is OSHWA certified open hardware (FR000021). Smoothie has 15 years of use in CNC milling applications, by thousands of machinists and hobbyists worldwide.

Found an error on this page? [Contact us](mailto:wolf.arthur@gmail.com), we'd appreciate it.

## From the CAM program to the mill

The CAM program generates G-code for the machine. Check that the post-processor uses the same units, arcs, and canned cycles as your Smoothie setup. If you use Fusion 360, see the [Fusion 360 notes](/fusion360). Use [work coordinate systems](/g54) to set the origin for the job.

## Check the first toolpath

Verify the work origin and the tool clearance with the spindle off. Use the [Z probe reference](/zprobe) if the job starts with probing. When switching from an existing controller, make sure your sender and the board agree on [GRBL mode](/grbl-mode).
