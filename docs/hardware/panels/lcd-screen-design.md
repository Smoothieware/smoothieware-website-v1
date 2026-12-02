---
title: "Lcd screen design"
permalink: /lcd-screen-design
---

{::nomarkdown}
<span id="lcd-screen-design"></span>
{:/nomarkdown}

This is a design sketch for the [Smoothie panel](/panel-guide).

## Watch Screen

### Current Design

Here is how the watch screen looked when the change was proposed.

```plaintext
T:999/000 B:999/000
X   0 Y   0 Z   0.00
100%  0:00   0% sd
     Smoothie ready
```

### Requested Design

Move the position to the top and put a symbol next to each hotend, the bed, and the fan.

```plaintext
                 X   0 Y   0 Z   0.00
                  100%  0:00   0% sd
                    Smoothie ready
'Hotend Symbol1'   'Hotend Symbol2'       'Heatbed Symbol'    'Fan Symbol'
 T:999/000          T:999/000              B:999/000           100%
```
