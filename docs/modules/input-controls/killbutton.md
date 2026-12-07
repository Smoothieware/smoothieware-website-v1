---
title: "Kill button"
permalink: /killbutton
---

{::nomarkdown}
<span id="smoothie-kill-button"></span>
{:/nomarkdown}

The kill button tells the firmware to halt. Use a separate [emergency-stop circuit](/emergencystop) to cut machine power. The two buttons shown below are V1 examples.

## LED Tactile Button

Solder an [LED Tactile Button](https://www.sparkfun.com/products/10442) on the Smoothieboard.

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/recovered/led-tactile-button.png">
  <img src="https://assets.smoothieware.org/images/recovered/led-tactile-button.png" alt="Led Tactile Button" style="width: 300px; height: 300px; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

## Simple Button

Wire a simple button on two pins.

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/recovered/simple-button.png">
  <img src="https://assets.smoothieware.org/images/recovered/simple-button.png" alt="Simple Button" style="width: 300px; height: 300px; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

The button may be configured as a kill switch, which will halt all operations, turn off heaters, and pause the host. It can be cleared with a {::nomarkdown}<mcode>M999</mcode>{:/nomarkdown} command or by resetting the board. To enable a kill button, the following configuration is added:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
kill_button_enable                        true             # set to true to enable a kill button
kill_button_pin                           2.12             # kill button pin. default is same as pause button 2.12 (Add ^ for external buttons)
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

On Prime, see the [advanced endstop board wiring](/extensions/endstop-and-probe-inputs-advanced#config-kill) for the PG1 example. If you wire directly to a different input, set the pin and polarity for your wiring.

```ini
[kill button]
enable = true                # set to true to enable a kill button
pin = PG1^                   # Prime example with the advanced endstop board
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

When in the halted state (after the kill button is pressed), the play LED will flash rapidly. The kill state can be cleared by holding down the kill button for 2 seconds or more.

Alternatively, a latching E-Stop button can be hooked up to the kill button header (usually normally open). Then use this config:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
kill_button_toggle_enable        true                # allows for latching estop button
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[kill button]
toggle_enable = true         # allows for latching estop button
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

When the E-Stop button is hit and latched on, it will halt the system. When it is unlatched and released, the system will exit the halt condition.

If you do not want the halt to exit when it is released, then set this:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
unkill_enable     false                # do not unkill when button held or released
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[kill button]
unkill_enable = false        # do not unkill when button held or released
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Normally Closed (NC) Kill Button Warning:</strong> On V1 the bootloader checks <pin>2.12</pin> at startup. A normally closed switch on that pin can keep the board from starting normally. Choose a free input suitable for your switch and change the configuration to match.
</sl-alert>

## Stopping Smoothie

Pressing the kill button stops everything instantly. {::nomarkdown}<mcode>M112</mcode>{:/nomarkdown} does the same from your host, but it has to wait for the receive buffer to have room, Control-X doesn't.

Heaters are turned off, the file being played is aborted, and the position is lost, so you will have to home again. Smoothie then stays in the Halt state until you send {::nomarkdown}<mcode>M999</mcode>{:/nomarkdown}, or hold the flashing kill button for 2 seconds.

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="book"></sl-icon>
  <strong>Learn more:</strong> <a href="/stopping-smoothie">Stopping Smoothie</a>
</sl-alert>
{:/nomarkdown}
