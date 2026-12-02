---
title: "Morgan scara"
permalink: /morgan-scara
---

{::nomarkdown}
<span id="morgan-scara"></span>
{:/nomarkdown}

<!-- learning-diagram:40-morgan-scara -->
{::nomarkdown}
<figure id="learning-diagram-40-morgan-scara" style="clear: both; max-width: 960px; margin: 2rem auto; scroll-margin-top: 16vh;">
  <a href="https://assets.smoothieware.org/images/learning-diagrams/40-morgan-scara.svg">
    <img src="https://assets.smoothieware.org/images/learning-diagrams/40-morgan-scara.svg" alt="Morgan SCARA uses two rotary joints: The two arm lengths and joint angles place the tool in the XY plane." loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; border-radius: 0.1rem;"/>
  </a>
  <figcaption style="margin-top: 0.6rem; font-size: 0.92rem; opacity: 0.82; text-align: center;">Morgan SCARA uses two rotary joints <a href="#learning-diagram-40-morgan-scara" aria-label="Permanent link to Morgan SCARA uses two rotary joints" style="margin-left: 0.35rem; text-decoration: none;">#</a></figcaption>
</figure>
{:/nomarkdown}

## What is Morgan SCARA?

Morgan SCARA is an [arm solution](/arm-solutions) for a machine with two arms that swing across the bed. Smoothie works out where to turn each motor when your G-code asks for a move in X or Y. This arm solution is available on V1 and V2.

Morgan SCARA is an arm solution for SCARA (Selective Compliance Assembly Robot Arm, or Selective Compliance Articulated Robot Arm) type robots. SCARA robots use two parallel rotary joints, which gives compliance in a plane while keeping the arm rigid in the vertical direction. That makes them well suited to pick-and-place, assembly and other work where vertical rigidity matters and horizontal compliance helps.

### SCARA Characteristics

Alpha and beta turn the arms. Gamma moves Z on a straight axis. The first two motor positions are angles in degrees, even though their settings still say `steps_per_mm`.

- Two rotary joints: the Alpha (proximal) and Beta (distal) joints rotate in parallel planes.
- Linear Z axis: vertical movement comes from a linear actuator.
- Horizontal compliance: the arm can flex horizontally but stays rigid vertically.
- Fast operation: rotary joints allow quick movements in the horizontal plane.
- Compact workspace: semicircular or ring-shaped work envelope.
- High repeatability, which suits repetitive assembly tasks.

### SCARA Workspace

Measure where the tool can actually reach. The arm lengths set the outer reach, and the arms, joints and frame can all get in the way before you get there. Check the inside edge too, near the tower. The bed needs to fit inside the area you can reach at the heights you use.

The work area is typically semicircular or ring-shaped (annular) in the horizontal plane. The inner radius is the minimum reach, set by the arm lengths. The outer radius is the maximum reach, with both arms extended. The height is set by the Z axis travel.

## Morgan SCARA Variant

The "Morgan" variant is a SCARA implementation that was designed and contributed to the Smoothieware project, and it differs from a standard SCARA in its kinematics. Morgan's beta actuator uses the second arm's angle relative to the frame. An arm that measures the second joint relative to the first arm needs different kinematics.

## Configuration

Set the arm solution to `morgan`. Measure both lengths from hinge to hinge and put your own values in the config. The numbers here are just an example:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```text
arm_solution morgan
arm1_length 150.0
arm2_length 150.0
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[motion control]
arm_solution = morgan

[morgan scara]
arm1_length = 150.0
arm2_length = 150.0
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Configuration Parameters

The older wiki page said: based on the source code, Morgan SCARA likely requires the following parameters (exact names may vary, refer to the source code for definitive information). The parameters below were checked against the current source.

Use the [stepper wiring guide](/stepper-motors) for your board's driver pins. Use `alpha_steps_per_mm` and `beta_steps_per_mm` on V1, or `alpha.steps_per_mm` and `beta.steps_per_mm` under `[actuator]` on V2. For these two motors use steps per degree and set their maximum rates in degrees per minute. For gamma use steps per millimetre and millimetres per minute. See [motion control](/motion-control) for the other motor settings.

Use `morgan_offset_x` and `morgan_offset_y` to place the bed origin relative to the tower. Put those in the main config on V1 or in `[morgan scara]` on V2 with the arm lengths.

These are the settings the source reads (V1 names and defaults are from the V1 source, V2 uses the same names in `[morgan scara]`):

| Setting | Default | What it does |
| --- | --- | --- |
| `arm1_length` | 150.0 | Length of the inner main arm, hinge to hinge (mm) |
| `arm2_length` | 150.0 | Length of the second arm, hinge to hinge (mm) |
| `morgan_offset_x` | 100.0 | X offset of the bed zero position towards the SCARA tower center |
| `morgan_offset_y` | -60.0 | Y offset of the bed zero position towards the SCARA tower center |
| `morgan_scaling_x`, `morgan_scaling_y` | 1.0 | Axis scaling, used in the final calibration (1 = 100%, no scaling) |
| `morgan_undefined_min` | 0.95 | Ratio at which the position is undefined with the head close to the tower. This keeps the arm from moving through a singularity |
| `morgan_undefined_max` | 0.95 | Same, with the head at maximum reach |
| `real_scara` | false | V1 only: use real SCARA kinematics |

Check the source code (linked below) for the exact behaviour of each one.

## When to Use Morgan SCARA

Use this arm solution if your mechanism follows the Morgan geometry.

### Applications ✅

A Morgan printer uses the two arms to move the [extruder](/extruder) across the bed. The same geometry can carry other tools, for example:

- Pick and place: placing electronic components, assembly line work.
- Assembly: screw driving, part insertion, snap-fit assembly.
- Dispensing: adhesive or solder paste.
- Inspection: camera-based inspection of parts, or probing and testing electronic assemblies.
- Packaging: placing items into containers or trays.

### Advantages

The arms swing the tool across the bed from one tower.

- High speed: rotary joints allow very fast horizontal movements.
- Excellent repeatability, ideal for repetitive tasks.
- Vertical rigidity: strong in Z for pressing and insertion.
- Compact footprint compared with Cartesian robots, with good reach: it can access a large area relative to its size.

### Disadvantages

The reachable area is curved. Getting the arm lengths, origin, homing and clearance right takes more work than on a Cartesian machine.

- Complex kinematics: inverse kinematics are needed.
- Difficult calibration: you need to know the arm lengths and joint offsets precisely.
- Limited workspace: the reach is semicircular, and the arm cannot reach behind itself.
- Singularities: some positions can be unreachable or unstable.
- Not intuitive: G-code moves do not correspond directly to joint movements.

## Calibration Considerations

Check the lengths, home positions and steps per degree before trying a print. Jog a little at a time and measure how far the tool moves. Check Z separately, then check several points across the bed. In detail, you need:

1. Arm lengths: a precise measurement of both arm segments.
2. Joint offsets: the angular offset when the joints are at their zero position.
3. Z offset: the height of the tool tip relative to the base.
4. Steps per degree: calibration of the rotary joint steps.
5. Joint limits: the physical rotation limits, to avoid collisions.

## Comparison with Other Arm Solutions

On a [Cartesian machine](/cartesian), you can check each linear axis on its own. Morgan and [Delta](/delta) both convert a move in X or Y into motion on more than one motor, so test across the build area.

| Feature | Morgan SCARA | Cartesian | Linear Delta |
| --- | --- | --- | --- |
| Setup complexity | Very high | Low | High |
| Calibration difficulty | Very hard | Easy | Hard |
| Speed (horizontal) | Very high | Medium | High |
| Speed (vertical) | Medium | Low | Very high |
| Workspace shape | Semicircular | Rectangular | Cylindrical |
| Best for | Pick and place | General purpose | 3D printing |
| Repeatability | Excellent | Good | Good |
| Mechanical precision | Very high | Medium | High |

## Troubleshooting

### Problem: Cannot reach certain positions

Check whether those points are too close to the tower or too far from it, or whether the linkage hits the frame. You may also be trying to reach a position outside the workspace or at a singularity, so check that your target positions are within the reachable ring-shaped region.

### Problem: Jerky or unexpected movements

Try a slow jog away from the reach limits. Check joint clearance, motor directions and the configured motor rates. SCARA kinematics produce non-linear joint movements for linear Cartesian moves. That is normal, but it may need some tuning of the acceleration and jerk settings.

### Problem: Position errors or inaccuracy

Check the hinge-to-hinge measurements, steps per degree and bed origin. Compare several measured positions before adjusting scaling. Even small errors in the arm lengths cause significant position errors at maximum reach.

## Source Code

For developers or those interested in the implementation details:

- v1: [MorganSCARASolution.cpp](https://github.com/Smoothieware/Smoothieware/blob/edge/src/modules/robot/arm_solutions/MorganSCARASolution.cpp)
- v2: [MorganSCARASolution.cpp](https://github.com/Smoothieware/Smoothieware-v2/blob/main/Firmware/src/robot/arm_solutions/MorganSCARASolution.cpp)

Reading the source code is highly recommended if you're implementing a Morgan SCARA system, as it contains the exact kinematic equations and parameter names.

## Calibration Tool

The V1 firmware includes the following calibration module:

- [SCARAcal Module](https://github.com/Smoothieware/Smoothieware/tree/edge/src/modules/tools/scaracal)

This tool can help with the calibration process for SCARA robots.

## Related Documentation

For other arm solutions and robot configurations, see:

- [Arm Solutions Overview](arm-solutions)
- [Cartesian](cartesian)
- [Linear Delta](delta)
- [Rotary Delta](rotary-delta)
- [CoreXY](hbot)

## Contributing

If you have experience with Morgan SCARA robots and would like to contribute to this documentation, please:

- Submit improvements via [GitHub pull request](https://github.com/Smoothieware/smoothieware-website-v1)
- Share your configuration and calibration process
- Contact the project maintainer at [wolf.arthur@gmail.com](mailto:wolf.arthur@gmail.com)

This arm solution is not fully documented yet: the information on this page is based on the source code and may be incomplete, and contributions are welcome.

## Appendix: example motor configuration from the older wiki

The older wiki gave the following full example. It was written from a reading of the source, with the note that the exact parameter names should be verified, and it has not been checked against current firmware. The pin numbers are the V1 Smoothieboard pins of the first three drivers, and the V2 form kept the same V1 pin numbers, so check them against your own board. The `xxx` and empty values are for you to fill in with your own steps per degree and rotation speed.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```text
arm_solution                                 morgan

# Arm geometry (example values - adjust for your machine)
# These parameters define the physical dimensions of your SCARA arm
arm1_length                                  150.0    # Length of proximal arm segment (mm)
arm2_length                                  150.0    # Length of distal arm segment (mm)

# Alpha motor (proximal joint - rotary)
alpha_step_pin                               2.0
alpha_dir_pin                                0.5
alpha_en_pin                                 0.4
alpha_steps_per_mm                           # Steps per degree of rotation
alpha_max_rate                               # Maximum rotation speed

# Beta motor (distal joint - rotary)
beta_step_pin                                2.1
beta_dir_pin                                 0.11
beta_en_pin                                  0.10
beta_steps_per_mm                            # Steps per degree of rotation
beta_max_rate                                # Maximum rotation speed

# Gamma motor (Z axis - linear)
gamma_step_pin                               2.2
gamma_dir_pin                                0.20
gamma_en_pin                                 0.19
gamma_steps_per_mm                           400      # Linear steps per mm
gamma_max_rate                               300      # Linear speed in mm/min
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[motion control]
arm_solution = morgan

# Arm geometry
[arm_solution]
arm1_length = 150.0    # Length of proximal arm segment (mm)
arm2_length = 150.0    # Length of distal arm segment (mm)

# Alpha motor (proximal joint - rotary)
[actuator.alpha]
step_pin = 2.0
dir_pin = 0.5
en_pin = 0.4
steps_per_mm = xxx     # Steps per degree of rotation
max_rate = xxx         # Maximum rotation speed

# Beta motor (distal joint - rotary)
[actuator.beta]
step_pin = 2.1
dir_pin = 0.11
en_pin = 0.10
steps_per_mm = xxx
max_rate = xxx

# Gamma motor (Z axis - linear)
[actuator.gamma]
step_pin = 2.2
dir_pin = 0.20
en_pin = 0.19
steps_per_mm = 400
max_rate = 300
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

The current V2 section name for the arm lengths is `[morgan scara]` (see the settings table above), not `[arm_solution]` as the old example had it.
