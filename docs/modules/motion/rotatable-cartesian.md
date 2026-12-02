---
title: "Rotatable cartesian"
permalink: /rotatable-cartesian
---

## Rotatable Cartesian Arm Solution

<!-- learning-diagram:38-rotatable-cartesian -->
{::nomarkdown}
<figure id="learning-diagram-38-rotatable-cartesian" style="clear: both; max-width: 960px; margin: 2rem auto; scroll-margin-top: 16vh;">
  <a href="https://assets.smoothieware.org/images/learning-diagrams/38-rotatable-cartesian.svg">
    <img src="https://assets.smoothieware.org/images/learning-diagrams/38-rotatable-cartesian.svg" alt="Rotatable Cartesian turns the XY coordinate system: Smoothie applies a rotation matrix while Z remains unchanged." loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; border-radius: 0.1rem;"/>
  </a>
  <figcaption style="margin-top: 0.6rem; font-size: 0.92rem; opacity: 0.82; text-align: center;">Rotatable Cartesian turns the XY coordinate system <a href="#learning-diagram-38-rotatable-cartesian" aria-label="Permanent link to Rotatable Cartesian turns the XY coordinate system" style="margin-left: 0.35rem; text-decoration: none;">#</a></figcaption>
</figure>
{:/nomarkdown}

Rotatable Cartesian is a variant of the standard Cartesian arm solution that allows you to rotate the entire coordinate system by a specified angle. On Smoothieware V1 you can turn the X and Y coordinates through a fixed angle. Use this if you want the tool to travel at an angle to the machine's rails.

This is useful when your machine's physical frame is not aligned with the desired working coordinate system, or when you want to work at an angle without physically rotating your workpiece or machine.

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Not available in V2:</strong> The Rotatable Cartesian arm solution has been removed in Smoothieware V2. If you need this functionality, you must use Smoothieware V1 or rotate your G-code coordinates before sending them to the machine.
</sl-alert>
{:/nomarkdown}

### What is Rotatable Cartesian?

In a standard Cartesian system, the X, Y and Z axes are fixed relative to the machine's frame. The Rotatable Cartesian solution applies a rotation transformation to the X-Y plane, effectively rotating your coordinate system by a specified angle.

Key characteristics:

- The Z axis remains vertical (no rotation in Z).
- The X and Y axes are rotated in the horizontal plane by the specified angle.
- All G-code coordinates are automatically transformed to the rotated frame.
- Each motor still moves along one of the machine's [Cartesian axes](/cartesian), unlike CoreXY. Smoothie turns the X and Y coordinates before it works out how far each motor should move.

### Mathematical Transformation

The rotatable cartesian solution applies a 2D rotation matrix to the X and Y coordinates:

```
Alpha position = cos(angle) × X - sin(angle) × Y
Beta position  = sin(angle) × X + cos(angle) × Y
Gamma position = Z (unchanged)
```

Where `angle` is the rotation angle specified in the configuration (converted from degrees to radians).

### When to Use Rotatable Cartesian

Rotatable Cartesian is useful in specific scenarios:

1. Misaligned machines: your machine frame is built at an angle, but you want to work in a standard X/Y coordinate system.
2. Angled workpieces: you have a workpiece mounted at an angle and want to mill or cut along its natural axes. Say a part is clamped at an angle and you want the tool to follow its edge.
3. Workspace optimization: you want to maximize the usable workspace when your machine is positioned at an angle to your work table.
4. Calibration compensation: your machine has a slight angular misalignment that you want to correct in software.

In most cases it is better to physically align your machine, or to rotate your G-code coordinates (in your CAM software, for example) before sending them to the machine. The Rotatable Cartesian solution is primarily useful for permanent angular misalignments that cannot be easily corrected mechanically, or if you use the same setup every time. Check the travel along both rails after the rotation.

### Configuration

{::nomarkdown}
<versioned>
<v1>
{:/nomarkdown}

To configure your machine to use the Rotatable Cartesian arm solution, add this to your configuration file:

```
arm_solution rotatable_cartesian
```

#### Angle Parameter

The rotation angle is specified using the `alpha_angle` parameter:

```
alpha_angle    45.0    # Rotation angle in degrees (default: 0.0)
```

Important notes:

- The angle is specified in **degrees** (not radians).
- The default value is 0.0 degrees, which makes it equivalent to standard Cartesian motion.
- Positive angles rotate counter-clockwise when viewed from above (looking down at the X-Y plane): a move along +X turns towards +Y.
- The angle is applied to the entire coordinate system.

#### Complete Configuration Example

```
# Rotatable Cartesian arm solution
arm_solution                                 rotatable_cartesian
alpha_angle                                  30.0    # Rotate coordinate system 30° counter-clockwise

# Alpha (X motor)
alpha_step_pin                               2.0
alpha_dir_pin                                0.5
alpha_en_pin                                 0.4
alpha_steps_per_mm                           80
alpha_max_rate                               12000

# Beta (Y motor)
beta_step_pin                                2.1
beta_dir_pin                                 0.11
beta_en_pin                                  0.10
beta_steps_per_mm                            80
beta_max_rate                                12000

# Gamma (Z motor)
gamma_step_pin                               2.2
gamma_dir_pin                                0.20
gamma_en_pin                                 0.19
gamma_steps_per_mm                           400
gamma_max_rate                               6000
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>v1 Only:</strong> This configuration section applies only to Smoothieware v1. The Rotatable Cartesian arm solution is not available in v2. Please see the <a href="#migration-to-smoothieware-v2">Migration to Smoothieware v2</a> section for alternatives.
</sl-alert>
{:/nomarkdown}

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Understanding the Rotation

#### Example: 45-Degree Rotation

If you set `alpha_angle 45.0`:

- A command to move to `X10 Y0` would result in the toolhead moving to approximately `X7.07 Y7.07` in machine coordinates
- A command to move to `X0 Y10` would result in the toolhead moving to approximately `X-7.07 Y7.07` in machine coordinates
- The Z axis remains unchanged

#### Coordinate System Visualization

```
Standard Cartesian (alpha_angle = 0):
      Y
      ^
      |
      |
      +------> X

Rotated Cartesian (alpha_angle = 45):
       Y (rotated)
      ╱
     ╱
    ╱
   +------> X (rotated)
```

### Common Use Cases

{::nomarkdown}
<versioned>
<v1>
{:/nomarkdown}

#### Case 1: Machine Built at an Angle

Your machine frame was built with the gantry at 15° to your work table:

```
arm_solution rotatable_cartesian
alpha_angle  15.0    # Compensate for 15° misalignment
```

Now when you command `X100 Y0`, the machine will move 100mm along your work table's X direction, even though the gantry is angled.

#### Case 2: Diamond-Oriented Workspace

Your machine is positioned at 45° to maximize diagonal workspace:

```
arm_solution rotatable_cartesian
alpha_angle  45.0    # Rotate to diamond orientation
```

#### Case 3: Small Angular Calibration

Your machine has a 2° misalignment that's difficult to correct mechanically:

```
arm_solution rotatable_cartesian
alpha_angle  2.0    # Small correction angle
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>v1 Only:</strong> These configuration examples apply only to Smoothieware v1. For v2 alternatives, see the <a href="#migration-to-smoothieware-v2">Migration to Smoothieware v2</a> section.
</sl-alert>
{:/nomarkdown}

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Migration to Smoothieware v2

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  The Rotatable Cartesian arm solution has been removed in Smoothieware V2. If you need similar functionality in V2, you have several alternatives:
  <ul>
    <li><strong>Rotate G-code before sending:</strong> use your CAM software or a post-processor to rotate coordinates.</li>
    <li><strong>Use coordinate system offsets:</strong> the <gcode>G54</gcode> to <gcode>G59</gcode> work offsets can sometimes achieve similar results, but they move the origin and do not turn the axes.</li>
    <li><strong>Physically align your machine:</strong> mechanically correct the angular misalignment.</li>
    <li><strong>Stay on V1:</strong> if this feature is critical, continue using Smoothieware V1.</li>
  </ul>
</sl-alert>
{:/nomarkdown}

### Troubleshooting

#### Problem: Movement directions are unexpected

Try a short move along +X and check which way it turns. If you have the right angle in the wrong direction, change its sign, for example use `-30` instead of `330`. Remember that the rotation is counter-clockwise when viewed from above.

#### Problem: Movements are correct but distances are wrong

Check `alpha_steps_per_mm` and `beta_steps_per_mm` along the physical rails. The rotation transformation doesn't change distances, only directions.

#### Problem: Homing doesn't work correctly

Check the [endstops](/endstops) against the machine's physical rails. Endstops are still in machine coordinates (not rotated): make sure the endstop positions match your machine's physical axes, not the rotated coordinate system.

### Comparison with Other Solutions

| Feature | Rotatable Cartesian | Standard Cartesian | CoreXY |
|---------|---------------------|-------------------|---------|
| Coordinate rotation | Yes | No | No |
| Motors per axis | 1:1 mapping | 1:1 mapping | Coupled X/Y |
| Complexity | Low | Very low | Medium |
| v1 Support | Yes | Yes | Yes |
| v2 Support | No | Yes | Yes |

### Source Code

For developers or those interested in the implementation details, the Rotatable Cartesian solution is implemented in:

- v1: [RotatableCartesianSolution.cpp](https://github.com/Smoothieware/Smoothieware/blob/edge/src/modules/robot/arm_solutions/RotatableCartesianSolution.cpp)

### See Also

- [Arm Solutions](arm-solutions) - Overview of all arm solution types
- [Cartesian](cartesian) - Standard Cartesian configuration
- [CoreXY](hbot) - Crossed-belt alternative that doesn't require rotation
- [Motion Control](motion-control) - General motion control configuration
