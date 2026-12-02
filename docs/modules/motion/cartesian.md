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

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Version Support:</strong> This arm solution is supported in both Smoothieware V1 and V2.
</sl-alert>
{:/nomarkdown}

The Cartesian arm solution is the most common type of machine configuration used in 3D printers and CNC machines.

On a Cartesian machine, each axis moves on its own. Each actuator (motor and linear rail) directly corresponds to an axis in Cartesian space:

- Alpha actuator controls the **X axis**
- Beta actuator controls the **Y axis**
- Gamma actuator controls the **Z axis**

Move X and only the X axis should move. This is the simplest arm solution, as there is a direct 1:1 relationship between the motors and the movement in space: no mathematical conversion is needed.

## Why Cartesian?

You can set the [steps per mm](/motion-control) for each axis on its own. If an axis moves the wrong way or the wrong distance, you know which motor settings to look at. The frame still needs to be square, and each axis needs to move freely.

Cartesian is the default and most straightforward arm solution for several reasons:

- Simple to understand: direct motor-to-axis mapping makes troubleshooting easy
- Easy to calibrate: the steps-per-mm calculation is straightforward for each axis
- Predictable behavior: what you command is exactly what moves
- Wide support: almost all CAM software and G-code assumes Cartesian by default
- Proven reliability: decades of industrial and hobbyist use

## Configuration

Cartesian is the default setting in Smoothieware, so if you don't specify an arm solution, Cartesian will be used automatically. If you want to set it explicitly, add this to your [configuration file](/configuring-smoothie):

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

A printer with a bed that moves in Y and a router with a gantry that moves along the table can both be Cartesian. You will also find this arrangement on mills, laser and vinyl cutters, plasma tables and pick-and-place machines. Cartesian configurations are used in:

- Most desktop 3D printers: Prusa i3, Creality Ender, Ultimaker, MakerBot, etc.
- CNC routers and mills: ShopBot, X-Carve, Shapeoko, industrial mills
- Laser cutters: most CO2 and diode laser cutters
- Pick and place machines: SMT assembly machines
- Vinyl cutters: Cricut, Silhouette, Roland cutters
- Plasma cutters: CNC plasma tables

## Advantages and Disadvantages

### Advantages ✅

You can set up and check each axis separately. To check a calibration, command a move, measure how far the axis actually went and adjust the steps per mm.

- Simplicity: easiest to understand and troubleshoot
- Direct control: each motor controls exactly one axis
- Easy calibration: straightforward steps-per-mm calculation
- Large build volume: can be scaled easily in any direction
- Well documented: extensive community knowledge and resources
- Predictable costs: standard linear rails and components
- Universal G-code: works with all standard G-code without modification

### Disadvantages ❌

A heavy bed or gantry limits how fast you can change speed. Long belts can stretch under load. If the frame is out of square, adjusting steps per mm will not square it.

- Moving mass: often requires moving the bed (Z) or the entire gantry (X/Y)
- Speed limitations: limited by the mass being moved
- Workspace shape: a rectangular workspace may not be optimal for all applications
- Mechanical complexity: requires precise alignment of perpendicular axes
- Belt stretch: long X or Y belts can stretch under acceleration

## Comparison with Other Arm Solutions

On a [CoreXY machine](/hbot), both belt motors work together to move X and Y. On a [linear delta](/delta), three carriages work together to move the tool. Use the [arm solution](/arm-solutions) that matches the mechanics of your machine.

| Feature | Cartesian | Linear Delta | CoreXY | SCARA |
|---------|-----------|--------------|--------|-------|
| Setup complexity | Low | Medium | Medium | High |
| Calibration difficulty | Easy | Medium | Medium | Hard |
| Build volume shape | Rectangular | Cylindrical | Rectangular | Semicircular |
| Speed potential | Medium | High | High | High |
| Z-axis speed | Low | High | Low | Medium |
| Moving mass | High | Low | Medium | Low |
| Mechanical precision needed | Medium | High | High | Very high |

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
