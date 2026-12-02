---
title: "Kill pause button"
permalink: /kill-pause-button
---

{::nomarkdown}
<span id="killpause-button"></span>
{:/nomarkdown}

<span id="led-tactile-button"></span>
<span id="simple-button"></span>

## Pause or halt

Use the [kill button guide](/killbutton) for the tactile button and a separately wired switch. The pause input stops the axes immediately with no deceleration, and when restarted it continues at the speed it was going with no acceleration. This will most likely cause the stepper motors to skip and lose position, so it is highly recommended the pause button be configured as a kill switch instead. When the board is halted after a kill button press, the play LED flashes rapidly, whereas when paused it flashes slowly. Use [feed hold](/feed-hold) when you need to bring a move to a stop and continue it later. Use a separate [emergency-stop circuit](/emergencystop) when you need to cut machine power.
