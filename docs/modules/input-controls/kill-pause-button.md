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

## Two ways to build the button

### LED Tactile Button

Solder an [LED Tactile Button](https://www.sparkfun.com/products/10442) on the Smoothieboard.

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/recovered/led-tactile-button.png">
  <img src="https://assets.smoothieware.org/images/recovered/led-tactile-button.png" alt="Led Tactile Button" style="display:block;margin:20px auto;min-width:640px;max-width:100%;height:auto;"/>
</a>
{:/nomarkdown}

### Simple Button

Wire a simple button on two pins.

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/recovered/simple-button.png">
  <img src="https://assets.smoothieware.org/images/recovered/simple-button.png" alt="Simple Button" style="display:block;margin:20px auto;min-width:640px;max-width:100%;height:auto;"/>
</a>
{:/nomarkdown}

## Configuring the pause button as a kill switch

The pause button may be configured as a kill switch instead of pause, this will halt all operations and turn off heaters and pause the host. It can be cleared with a {::nomarkdown}<mcode>M999</mcode>{:/nomarkdown} or reset. To enable a kill button the following is added to the config:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
kill_button_enable                        true             # set to true to enable a kill button
kill_button_pin                           2.12             # kill button pin. default is same as pause button 2.12
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[kill button]
enable = true                # set to true to enable a kill button
pin = 2.12                   # kill button pin
toggle_enable = false        # if true, button down triggers kill and button up triggers unkill
unkill_enable = true         # if true, allows the button to clear halt state (2 second press required when toggle_enable is false)
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}
