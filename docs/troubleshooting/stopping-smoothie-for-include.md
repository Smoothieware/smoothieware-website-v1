{::nomarkdown}
<span id="stopping-smoothie"></span>
{:/nomarkdown}

There are several different ways to stop Smoothie during operation, each with different behaviors and use cases. Understanding them is important for safe operation and troubleshooting.

If you want to change filament and then carry on printing, use suspend. If you want to end a job running from the SD card, use `abort`. If you need to cut power to the machine, use a wired [emergency stop](/emergencystop).

## Stop Methods Comparison

| What you want to do | What to use | What happens |
| --- | --- | --- |
| Hold a move on V2 | `!`, then `~` to continue | Slows to a stop. The laser output goes off during the hold and heater settings stay as they are. |
| End a job from the SD card | `abort` | Stops playing the file and leaves the heaters as they are. |
| Pause for a filament change | `suspend` or `M600` | Finishes queued moves and saves the state. Heaters turn off by default. |
| Halt the firmware | [Kill button](/killbutton), `M112`, or Control-X | Drops queued motion and turns off heaters. Home again after clearing the halt. |

The table below adds details on movement, heaters, file playing and recovery. Each method is described further down.

| Command | G-code | Movement | Heaters | File playing | Recoverable |
| --- | --- | --- | --- | --- | --- |
| [Feed hold](/feed-hold) / cycle start | `!` / `~` | V2 reduces the step rate to a stop without draining the queue | Not affected; laser output turns off during the hold | Paused while held | Yes, with `~` |
| abort | | Stops SD card playback; the current G-code completes first | Not affected | Aborted | Position maintained, file must be restarted |
| suspend | `M600` | Stops once the queue is empty | Turned off (if the option is enabled) | Paused, can be resumed | Yes, with resume or `M601` |
| [Kill button](/killbutton) | `M112` | Stops instantly (button), waits for buffer room (host) | Turned off | Aborted | No, position lost, home required |
| Control-X | | Stops instantly, works during streaming | Turned off | Aborted | No, position lost, home required |

## Detailed Method Descriptions

### Feed Hold and Cycle Start (`!` / `~`, V2)

Send the real-time character `!` to start a controlled deceleration without waiting for the planner queue to empty. Send `~` to accelerate and resume the interrupted motion. This works while moves are still queued. The Fall 2026 announcement describes this implemented V2 feature as work in progress.

Feed hold preserves the active move. It does not clear a halt, stop continuous jog mode, or replace `M600`/`M601` suspend and resume. See [Feed Hold and Cycle Start](/feed-hold) for console modes, laser behavior, and the limits of this V2 feature.

{::nomarkdown}
<span id="abort-command-abort--m26"></span>
{:/nomarkdown}

### Abort Command (`abort`)

Use `abort` to stop the execution of a file being played from SDCARD. It stops the SDCARD print immediately. Smoothie completes the current G-code, stops right after it, discards the rest of the queued commands and attempts to keep the correct position. The heaters stay as they are. Use it for a quick stop of a print job while keeping position and heaters on. Give Smoothie time to finish the abort and clear the queue. Turn the heaters off yourself if you are done printing. To run the file again, start from the beginning.

On V1, `M26` reloads the file at the beginning. On V2, it can start playing that file again. Use `abort` when you want the job to stay stopped. See the [Player module](/player#abort).

### Suspend Command (suspend / `M600`)

Suspend suspends the execution of a file being played from SDCARD or being streamed from a host. Wait for Smoothie to finish the queued moves and say that it has suspended. All the state is saved, and jogging and extruding are allowed during the suspension. This suits a mid-print filament change or filament-out detection, and it is fully recoverable with the position kept. You can then jog or [change filament](/extruder-guide). Use `resume` or `M601` to continue. To keep the heaters on during the pause, see the options under [suspend](/player#suspend).

If you are streaming the job, your host has to pause sending commands. Check your sender before relying on suspend. Suspend requires upstream support: currently Pronterface and OctoPrint support it. Other hosts need to be manually paused. See the [Player module](/player).

### Kill Button / `M112`

The kill button is the emergency stop: it instantly halts all operations. A [kill button](/killbutton) can halt Smoothie without waiting for the host to send another command. If the receive buffer is full, an `M112` sent by the host has to wait for room. A halt turns off the heaters and aborts file playback. Recovery: no, position is lost. Homing will be required. Assume that the machine has lost its position and home again before continuing. The system stays in the Halt state until `M999` is sent. See also [Supported G-codes](/supported-g-codes).

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Warning:</strong> Using the kill button or <mcode>M112</mcode> will cause position loss. You must home all axes before continuing normal operation.
</sl-alert>
{:/nomarkdown}

### Control-X

Send Control-X from the console to stop Smoothie instantly. It works at any time, even when streaming, and has the same effect as the kill button: the heaters are turned off, file playing is aborted, the position is lost (homing will be required), and Smoothie stays in the Halt state until `M999` or `$X` is sent. Use it as an emergency stop from a terminal while streaming G-code. See the [console commands](/console-commands) for the controls available in your console mode.

## Halt State

When the kill button is pressed, there is a temperature fault, `M112` is issued, a limit switch is hit, or another error occurs, the system enters the Halt state.

### Halt State Behavior

Halt state indicators: the play LED flashes and most commands from the host get a `!!` response. A few commands are exceptions. If a PSU Switch is defined, the [power supply switch](/power-supply-control) can also turn off the PSU.

### Clearing Halt State

Find what caused the halt before clearing it. Send `M999` or `$X` from the host. The Halt state can be cleared by issuing `M999` from the host, by holding the flashing kill button for 2 seconds, or by using the LCD panel (if equipped). Details: a configured kill button can clear a halt if you hold it for two seconds. If your LCD has a clear-halt control, you can use that too.

## Using Buttons and Sensors

Use a [Switch module](/switch) or a V2 [Button Box](/button-box) to send queued commands from a button or sensor. For example, you can ask for a suspend when a sensor detects that you have run out of filament. The feed-hold characters `!` and `~` go through the real-time console, so they don't go in the ordinary command queue.

{::nomarkdown}
<span id="best-practices"></span>
<span id="for-normal-operation"></span>
<span id="for-emergencies"></span>
{:/nomarkdown}

### For normal operation

Use suspend and resume (`M600` / `M601`) for planned interruptions such as filament changes. Use abort when you need to stop quickly but keep the heaters on.

### For emergencies

Use the kill button or Control-X for an immediate emergency stop. Remember that the position is lost and you will have to home.

## Recovery After Emergency Stop

1. Clear the Halt state with `M999`.
2. Home all axes before attempting any further movement.
3. Check that the heaters are at safe temperatures before proceeding.
4. Verify the machine state before resuming work.

## Further Reading

- [Player module documentation](/player)
- [Kill Button setup](/killbutton)
- [Switch module](/switch) - for configuring buttons and sensors
- [Feed Hold and Cycle Start](/feed-hold)
- [Power Supply Control](/power-supply-control) - PSU shutdown on halt
- [Emergency stop wiring](/emergencystop)
- [Supported G-codes](/supported-g-codes)
