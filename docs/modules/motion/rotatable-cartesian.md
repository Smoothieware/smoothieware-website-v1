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

On Smoothieware V1 you can turn the X and Y coordinates through a fixed angle. Use this if you want the tool to travel at an angle to the machine's rails.

### What is Rotatable Cartesian?

Each motor still moves along one of the machine's [Cartesian axes](/cartesian). Smoothie turns the X and Y coordinates before it works out how far each motor should move. Z stays the same.

### Mathematical Transformation

The rotatable cartesian solution applies a 2D rotation matrix to the X and Y coordinates:

```
Alpha position = cos(angle) × X - sin(angle) × Y
Beta position  = sin(angle) × X + cos(angle) × Y
Gamma position = Z (unchanged)
```

Where `angle` is the rotation angle specified in the configuration (converted from degrees to radians).

### When to Use Rotatable Cartesian

Say you have a part clamped at an angle and want the tool to follow its edge. You can turn the coordinates in your CAM software, or set a fixed angle in Smoothie if you use the same setup every time. Check the travel along both rails after the rotation.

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

Use degrees. Leave the angle at zero for normal Cartesian motion. From above, a positive angle turns a move along +X towards +Y.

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
  This arm solution is only in Smoothieware V1. For V2, rotate the job in your CAM program or post-processor before you send it, or align the part with the rails.
  The <gcode>G54</gcode> to <gcode>G59</gcode> work offsets move the origin. They do not turn the axes.
</sl-alert>
{:/nomarkdown}

### Troubleshooting

#### Problem: Movement directions are unexpected

Try a short move along +X and check which way it turns. If you have the right angle in the wrong direction, change its sign, for example from `30` to `-30`.

#### Problem: Movements are correct but distances are wrong

Check `alpha_steps_per_mm` and `beta_steps_per_mm` along the physical rails. The rotation itself keeps the distance the same.

#### Problem: Homing doesn't work correctly

Check the [endstops](/endstops) against the machine's physical rails. The switches have not moved with the coordinates.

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
