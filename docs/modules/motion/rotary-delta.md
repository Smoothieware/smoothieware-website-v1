---
title: "Rotary delta"
permalink: /rotary-delta
---

{::nomarkdown}
<span id="rotary-delta"></span>
{:/nomarkdown}

Rotary delta is a new and relatively uncommon arm solution for robotic systems. Unlike traditional linear delta robots, rotary deltas use rotating joints instead of sliding carriages. This arm solution is available on V1 and V2.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Limited Support:</strong> This is an experimental arm solution with limited documentation and testing. It is currently unsupported as no active developers have a rotary delta to test on. Use at your own risk.
</sl-alert>
{:/nomarkdown}

## What is a Rotary Delta?

A rotary delta robot uses three rotating arms with joints instead of the linear slides used in traditional delta robots. A rotary delta has three arms that turn about fixed pivots. On a [linear delta](/delta), the arms are moved up and down by carriages on rails. The two designs need different measurements and different homing procedures.

This design offers some potential advantages:

- More compact: no need for tall vertical rails.
- Different workspace: it can reach different areas compared to linear deltas.
- Interesting kinematics: unique motion characteristics.

However, rotary deltas come with significant challenges:

- Complex calibration: extremely difficult to calibrate accurately.
- Homing difficulties: finding the home position is challenging.
- Limited tooling: few resources and tools are available.
- Unproven in practice: very few working examples exist.

## Current Implementation Status

Both firmware versions have the rotary delta arm solution. It is experimental. You will need to check the geometry, limits and homing on your own machine before using it. See the [firmware source](#source-code) for the settings and calculations.

The rotary delta implementation in Smoothieware is experimental and incomplete. It probably does not fully work, and it will need coding work to fit your specific needs. We do not have comprehensive documentation at the moment. However, the source code may be helpful if you can read C++ code.

## Configuration

To use the rotary delta arm solution, you would set in your config file:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```
arm_solution                             rotary_delta
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[motion control]
arm_solution = rotary_delta
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Set the dimensions for your machine. The code has defaults for the base and end-effector dimensions, rods, horns and offsets. In V2 these go in the `[rotary delta]` section. In V1 they go in the main config. Be aware that additional configuration parameters will be needed, and they are not well documented, so you will likely need to examine the source code to understand which parameters are required.

## Challenges You Will Face

If you attempt to build and use a rotary delta with Smoothieboard, be prepared for:

1. Mechanical complexity: building the robot itself is challenging.
2. Calibration: getting an accurate calibration is extremely difficult.
3. Homing problems: establishing a reliable home position is tough.
4. Code debugging: you will likely need to modify the source code.
5. Limited community support: very few people have experience with this.

Check where each arm stops, how far it can turn and how you will find its home position. You need those measurements as well as the lengths before you can check that a move in XYZ gives the travel you expect.

## Comparison with Other Arm Solutions

A rotary delta can do without the tall rails of a linear delta. Its reach depends on the arm lengths and how far the joints can turn. For the other layouts, see [arm solutions](/arm-solutions).

| Feature | Rotary Delta | Linear Delta | Cartesian |
|---------|--------------|--------------|-----------|
| Setup complexity | Very high | High | Low |
| Calibration difficulty | Extremely hard | Hard | Easy |
| Build volume shape | Hemispherical | Cylindrical | Rectangular |
| Speed potential | High | Very high | Medium |
| Moving mass | Very low | Low | High |
| Mechanical precision | Extreme | High | Medium |
| Homing difficulty | Very hard | Medium | Easy |
| Community support | Minimal | Good | Excellent |
| Status | Experimental | Proven | Standard |

## Alternative Arm Solutions

If your machine uses three carriages on rails, start with the [linear delta guide](/delta). For a [Morgan SCARA](/morgan-scara) or a machine that moves along [Cartesian axes](/cartesian), use the guide for that mechanism. If you're looking for a delta-style robot, consider these better-supported options:

- [Linear Delta](/delta) - traditional delta robot with linear rails (well supported).
- [Morgan Scara](/morgan-scara) - SCARA-style robot arm.
- [Cartesian](/cartesian) - standard X/Y/Z motion (most common).

Linear deltas are well documented, well tested, and have excellent community support.

## Source Code

For developers interested in the implementation or considering modifications:

- [V1 rotary delta arm solution](https://github.com/Smoothieware/Smoothieware/blob/edge/src/modules/robot/arm_solutions/RotaryDeltaSolution.cpp)
- [V1 rotary delta calibration module](https://github.com/Smoothieware/Smoothieware/tree/edge/src/modules/tools/rotarydeltacalibration)
- [V2 rotary delta arm solution](https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/arm_solutions/RotaryDeltaSolution.cpp)

The source code contains the kinematic equations and may be helpful if you're implementing or debugging a rotary delta system. The link to the calibration module may not work, check the repository.

## Contributing

If you get a rotary delta working, write down the dimensions, homing setup and firmware revision you used. This will give the next person something to compare with. See [Contributing](/contributing) and [GitHub](/github) if you have a fix to share.

If you have a rotary delta robot and want to help improve the Smoothieware implementation:

1. Join the developer community on IRC (#smoothiedev on irc.libera.chat).
2. Document your findings and challenges.
3. Submit improvements to the code via GitHub pull requests.
4. Help create better documentation based on your experience.

Your contributions would be valuable for this experimental feature.

## Related Documentation

- [Arm Solutions](/arm-solutions) - overview of all arm solution types
- [Linear Delta](/delta) - well-supported delta implementation
- [Contributing](/contributing) - how to contribute to Smoothieware
- [GitHub](/github) - submitting code improvements
- [Endstops](/endstops) - homing setup
