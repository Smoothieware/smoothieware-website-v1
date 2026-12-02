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

### SCARA Characteristics

Alpha and beta turn the arms. Gamma moves Z on a straight axis. The first two motor positions are angles in degrees, even though their settings still say `steps_per_mm`.

### SCARA Workspace

Measure where the tool can actually reach. The arm lengths set the outer reach, and the arms, joints and frame can all get in the way before you get there. Check the inside edge too, near the tower. The bed needs to fit inside the area you can reach at the heights you use.

## Morgan SCARA Variant

Morgan's beta actuator uses the second arm's angle relative to the frame. An arm that measures the second joint relative to the first arm needs different kinematics.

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

Use the [stepper wiring guide](/stepper-motors) for your board's driver pins. Use `alpha_steps_per_mm` and `beta_steps_per_mm` on V1, or `alpha.steps_per_mm` and `beta.steps_per_mm` under `[actuator]` on V2. For these two motors use steps per degree and set their maximum rates in degrees per minute. For gamma use steps per millimetre and millimetres per minute. See [motion control](/motion-control) for the other motor settings.

Use `morgan_offset_x` and `morgan_offset_y` to place the bed origin relative to the tower. Put those in the main config on V1 or in `[morgan scara]` on V2 with the arm lengths.

## When to Use Morgan SCARA

Use this arm solution if your mechanism follows the Morgan geometry.

### Applications ✅

A Morgan printer uses the two arms to move the [extruder](/extruder) across the bed. The same geometry can carry other tools.

### Advantages

The arms swing the tool across the bed from one tower.

### Disadvantages

The reachable area is curved. Getting the arm lengths, origin, homing and clearance right takes more work than on a Cartesian machine.

## Calibration Considerations

Check the lengths, home positions and steps per degree before trying a print. Jog a little at a time and measure how far the tool moves. Check Z separately, then check several points across the bed.

## Comparison with Other Arm Solutions

On a [Cartesian machine](/cartesian), you can check each linear axis on its own. Morgan and [Delta](/delta) both convert a move in X or Y into motion on more than one motor, so test across the build area.

## Troubleshooting

### Problem: Cannot reach certain positions

Check whether those points are too close to the tower or too far from it, or whether the linkage hits the frame.

### Problem: Jerky or unexpected movements

Try a slow jog away from the reach limits. Check joint clearance, motor directions and the configured motor rates.

### Problem: Position errors or inaccuracy

Check the hinge-to-hinge measurements, steps per degree and bed origin. Compare several measured positions before adjusting scaling.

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
