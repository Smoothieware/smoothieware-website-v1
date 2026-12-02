---
title: "Rotary delta"
permalink: /rotary-delta
---

{::nomarkdown}
<span id="rotary-delta"></span>
{:/nomarkdown}

## What is a Rotary Delta?

A rotary delta has three arms that turn about fixed pivots. On a [linear delta](/delta), the arms are moved up and down by carriages on rails. The two designs need different measurements and different homing procedures.

## Current Implementation Status

Both firmware versions have the rotary delta arm solution. It is experimental. You will need to check the geometry, limits and homing on your own machine before using it. See the [firmware source](#source-code) for the settings and calculations.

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

Set the dimensions for your machine. The code has defaults for the base and end-effector dimensions, rods, horns and offsets. In V2 these go in the `[rotary delta]` section. In V1 they go in the main config.

## Challenges You Will Face

Check where each arm stops, how far it can turn and how you will find its home position. You need those measurements as well as the lengths before you can check that a move in XYZ gives the travel you expect.

## Comparison with Other Arm Solutions

A rotary delta can do without the tall rails of a linear delta. Its reach depends on the arm lengths and how far the joints can turn. For the other layouts, see [arm solutions](/arm-solutions).

## Alternative Arm Solutions

If your machine uses three carriages on rails, start with the [linear delta guide](/delta). For a [Morgan SCARA](/morgan-scara) or a machine that moves along [Cartesian axes](/cartesian), use the guide for that mechanism.

## Source Code

- [V1 rotary delta arm solution](https://github.com/Smoothieware/Smoothieware/blob/edge/src/modules/robot/arm_solutions/RotaryDeltaSolution.cpp)
- [V1 rotary delta calibration module](https://github.com/Smoothieware/Smoothieware/tree/edge/src/modules/tools/rotarydeltacalibration)
- [V2 rotary delta arm solution](https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/robot/arm_solutions/RotaryDeltaSolution.cpp)

## Contributing

If you get a rotary delta working, write down the dimensions, homing setup and firmware revision you used. This will give the next person something to compare with. See [Contributing](/contributing) and [GitHub](/github) if you have a fix to share.

## Related Documentation

See [arm solutions](/arm-solutions) for the other mechanisms and [endstops](/endstops) for homing setup.
