---
title: "Module name"
permalink: /module-name
---

{::nomarkdown}
<span id="module-names"></span>
{:/nomarkdown}

Smoothie allows you to create multiple instances of certain modules, for maximum flexibility. You can use some modules more than once. Give each copy its own name so Smoothie can tell its settings apart. For example, if your machine has several extruders, you can create several Extruder modules. Smoothie does not limit how many modules you can create, though the hardware and build do.

## Creating module instances

Modules are created by choosing a module name and setting the `enable` option to `true` for that module. The module name can be any identifier you choose (like `first`, `second`, `left`, `right`, etc.).

Here is how you enable two [extruders](/extruder-guide) named `first` and `second`; a third one would be named and enabled the same way. Each needs its own motor and the rest of the settings for your machine.

{::nomarkdown}
<versioned orientation="horizontal">
<v1>
{:/nomarkdown}

```text
extruder.first.enable  true
extruder.second.enable true
extruder.third.enable  true

extruder.first.steps_per_mm  92.4
extruder.first.max_speed     50
extruder.second.steps_per_mm 90.0
extruder.second.max_speed    50
```

Each instance has its own configuration options, using the same naming pattern.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[extruder]
first.enable = true
second.enable = true
third.enable = true
```

Each instance has its own configuration options, using the same pattern (`first.` and `second.` prefixes). Set the motor steps per millimeter in `[actuator]`. Check the [extruder guide](/extruder-guide) for how the tools use those motors. The older wiki also showed the per-instance options directly in the `[extruder]` section, which has not been checked against the current V2 firmware (see above for where the steps per millimeter go):

```ini
[extruder]
first.steps_per_mm = 92.4
first.max_speed = 50

second.steps_per_mm = 90.0
second.max_speed = 50
```

{::nomarkdown}
</v2>
</versioned>

{:/nomarkdown}

## Supported modules

Not all modules support multiple instances; check the specific module documentation. Common modules that support multiple instances are Extruder, [Temperature Control](/temperaturecontrol), [Switch](/switch) and Z Probe. The number you can use depends on the module, the build, and the hardware it needs. Check the module's guide before you add another one.
