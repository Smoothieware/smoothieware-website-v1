{::nomarkdown}
<span id="stopping-smoothie"></span>
{:/nomarkdown}

If you want to change filament and then carry on printing, use suspend. If you want to end a job running from the SD card, use `abort`. If you need to cut power to the machine, use a wired [emergency stop](/emergencystop).

## Stop Methods Comparison

| What you want to do | What to use | What happens |
| --- | --- | --- |
| Hold a move on V2 | `!`, then `~` to continue | Slows to a stop. The laser output goes off during the hold and heater settings stay as they are. |
| End a job from the SD card | `abort` | Stops playing the file and leaves the heaters as they are. |
| Pause for a filament change | `suspend` or `M600` | Finishes queued moves and saves the state. Heaters turn off by default. |
| Halt the firmware | [Kill button](/killbutton), `M112`, or Control-X | Drops queued motion and turns off heaters. Home again after clearing the halt. |

## Detailed Method Descriptions

### Feed Hold and Cycle Start (`!` / `~`, V2)

Send `!` to slow down and hold the current move. Send `~` to continue that move. This works while moves are still queued. See [Feed Hold and Cycle Start](/feed-hold) for console modes, laser behavior, and the limits of this V2 feature.

{::nomarkdown}
<span id="abort-command-abort--m26"></span>
{:/nomarkdown}

### Abort Command (`abort`)

Use `abort` to stop playing a file from the SD card. Give Smoothie time to finish the abort and clear the queue. Turn the heaters off yourself if you are done printing. To run the file again, start from the beginning.

On V1, `M26` reloads the file at the beginning. On V2, it can start playing that file again. Use `abort` when you want the job to stay stopped. See the [Player module](/player#abort).

### Suspend Command (suspend / `M600`)

Wait for Smoothie to finish the queued moves and say that it has suspended. You can then jog or [change filament](/extruder-guide). Use `resume` or `M601` to continue. To keep the heaters on during the pause, see the options under [suspend](/player#suspend).

If you are streaming the job, your host has to pause sending commands. Check your sender before relying on suspend. Pronterface and OctoPrint can handle the pause request.

### Kill Button / `M112`

A [kill button](/killbutton) can halt Smoothie without waiting for the host to send another command. If the receive buffer is full, an `M112` sent by the host has to wait for room. A halt turns off the heaters and aborts file playback. Assume that the machine has lost its position and home again before continuing.

### Control-X

Send Control-X from the console to ask for a halt while streaming. See the [console commands](/console-commands) for the controls available in your console mode.

## Halt State

A kill command, a temperature fault, or a configured limit switch can put Smoothie into halt.

### Halt State Behavior

The play LED flashes and most commands from the host get a `!!` response. A configured [power supply switch](/power-supply-control) can also turn off the PSU.

### Clearing Halt State

Find what caused the halt before clearing it. Send `M999` or `$X` from the host. A configured kill button can clear a halt if you hold it for two seconds. If your LCD has a clear-halt control, you can use that too.

## Using Buttons and Sensors

Use a [Switch module](/switch) or a V2 [Button Box](/button-box) to send queued commands from a button or sensor. For example, you can ask for a suspend when a sensor detects that you have run out of filament. The feed-hold characters `!` and `~` go through the real-time console, so they don't go in the ordinary command queue.

{::nomarkdown}
<span id="best-practices"></span>
<span id="for-normal-operation"></span>
<span id="for-emergencies"></span>
{:/nomarkdown}

## Recovery After Emergency Stop

Once the machine is safe, clear the halt and home again. Check heater temperatures and the state of the machine before starting another job.

## Further Reading

- [Emergency stop wiring](/emergencystop)
- [Supported G-codes](/supported-g-codes)
