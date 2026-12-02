---
title: "Cartesian"
permalink: /cartesian
---

{::nomarkdown}
<span id="cartesian-arm-solution"></span>
{:/nomarkdown}

<!-- learning-diagram:34-cartesian-axes -->
{::nomarkdown}
<figure id="learning-diagram-34-cartesian-axes" style="clear: both; max-width: 960px; margin: 2rem auto; scroll-margin-top: 16vh;">
  <a href="https://assets.smoothieware.org/images/learning-diagrams/34-cartesian-axes.svg">
    <img src="https://assets.smoothieware.org/images/learning-diagrams/34-cartesian-axes.svg" alt="Cartesian motion maps one actuator to each axis: X, Y, and Z move without a kinematic conversion." loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; border-radius: 0.1rem;"/>
  </a>
  <figcaption style="margin-top: 0.6rem; font-size: 0.92rem; opacity: 0.82; text-align: center;">Cartesian motion maps one actuator to each axis <a href="#learning-diagram-34-cartesian-axes" aria-label="Permanent link to Cartesian motion maps one actuator to each axis" style="margin-left: 0.35rem; text-decoration: none;">#</a></figcaption>
</figure>
{:/nomarkdown}

On a Cartesian machine, each axis moves on its own. Alpha moves X, beta moves Y and gamma moves Z. Move X and only the X axis should move.

## Why Cartesian?

You can set the [steps per mm](/motion-control) for each axis on its own. If an axis moves the wrong way or the wrong distance, you know which motor settings to look at. The frame still needs to be square, and each axis needs to move freely.

## Configuration

Cartesian is the default. If you want to set it explicitly, add this to your [configuration file](/configuring-smoothie):

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
arm_solution cartesian
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[motion control]
arm_solution = cartesian
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Complete Configuration Example

Here's a typical Cartesian configuration:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
# Cartesian arm solution (can be omitted as it's the default)
arm_solution                                 cartesian

# Alpha (X axis)
alpha_step_pin                               2.0
alpha_dir_pin                                0.5
alpha_en_pin                                 0.4
alpha_steps_per_mm                           80
alpha_max_rate                               12000

# Beta (Y axis)
beta_step_pin                                2.1
beta_dir_pin                                 0.11
beta_en_pin                                  0.10
beta_steps_per_mm                            80
beta_max_rate                                12000

# Gamma (Z axis)
gamma_step_pin                               2.2
gamma_dir_pin                                0.20
gamma_en_pin                                 0.19
gamma_steps_per_mm                           400
gamma_max_rate                               300
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[motion control]
arm_solution = cartesian

[alpha]
step_pin = 2.0
dir_pin = 0.5
en_pin = 0.4
steps_per_mm = 80
max_rate = 12000

[beta]
step_pin = 2.1
dir_pin = 0.11
en_pin = 0.10
steps_per_mm = 80
max_rate = 12000

[gamma]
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

## Common Cartesian Machines

A printer with a bed that moves in Y and a router with a gantry that moves along the table can both be Cartesian. You will also find this arrangement on mills, laser and vinyl cutters, plasma tables and pick-and-place machines.

## Advantages and Disadvantages

### Advantages ✅

You can set up and check each axis separately. To check a calibration, command a move, measure how far the axis actually went and adjust the steps per mm.

### Disadvantages ❌

A heavy bed or gantry limits how fast you can change speed. Long belts can stretch under load. If the frame is out of square, adjusting steps per mm will not square it.

## Comparison with Other Arm Solutions

On a [CoreXY machine](/hbot), both belt motors work together to move X and Y. On a [linear delta](/delta), three carriages work together to move the tool. Use the [arm solution](/arm-solutions) that matches the mechanics of your machine.

## Troubleshooting

### Problem: One axis moves in the wrong direction

**Solution:** Invert the direction pin for that axis by adding or removing '!' from the dir_pin configuration:

```
# Change this:
alpha_dir_pin    0.5

# To this:
alpha_dir_pin    0.5!
```

### Problem: Movements are the wrong distance

**Solution:** Calibrate your `steps_per_mm` for each axis. Measure actual movement and adjust:

```
new_steps_per_mm = current_steps_per_mm × (commanded_distance / actual_distance)
```

### Problem: Axes are not perpendicular

**Solution:** This is a mechanical issue. Check that your frame is square using a carpenter's square or by measuring diagonals.

## See Also

- [Arm Solutions](arm-solutions) - Overview of all arm solution types
- [Delta](delta) - Linear Delta arm solution
- [CoreXY](hbot) - Crossed-belt alternative
- [Rotatable Cartesian](rotatable-cartesian) - Rotated coordinate system variant
- [Motion Control](motion-control) - General motion control configuration
