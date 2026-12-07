---
title: "Module name"
permalink: /module-name
---

{::nomarkdown}
<span id="module-names"></span>
{:/nomarkdown}

You can use some modules more than once. Give each copy its own name so Smoothie can tell its settings apart.

## Creating module instances

Here is how you enable two [extruders](/extruder-guide) named `first` and `second`. Each needs its own motor and the rest of the settings for your machine.

{::nomarkdown}
<versioned orientation="horizontal">
<v1>
{:/nomarkdown}

```text
extruder.first.enable  true
extruder.second.enable true

extruder.first.steps_per_mm  92.4
extruder.second.steps_per_mm 90.0
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[extruder]
first.enable = true
second.enable = true
```

Set the motor steps per millimeter in `[actuator]`. Check the [extruder guide](/extruder-guide) for how the tools use those motors.

{::nomarkdown}
</v2>
</versioned>

{:/nomarkdown}

## Supported modules

[Temperature Control](/temperaturecontrol) and [Switch](/switch) also take named instances. The number you can use depends on the module, the build, and the hardware it needs. Check the module's guide before you add another one.
