---
title: "Player"
permalink: /player
---

{::nomarkdown}
<span id="playing-g-code-files"></span>
{:/nomarkdown}

The Player module allows you to play files from the SD card.

Files are read one line at a time, and each line is executed as if it had been received from a controlling host.

## Important Notes

Files on the SD card **MUST** be line terminated by `\n` **ONLY**, not `\r` (note for Mac users). The very latest version of Smoothieware tolerates `\r\n` terminated lines.

Mac users beware: it appears that the play function does not accept files that have a space in their name. If your host has trouble sending the file name, try a short name without spaces. See [setting up the SD card](/sd-card) if Smoothie cannot open the file.

## Configuration

Here are all the available options for the Player module. Use these settings for [running a file at startup](/on-boot-gcode) or for commands you want to run when you suspend or resume.

{% include modules/player/player-options-for-include.md %}

## Commands

### `play`

You can use the `play` command to execute files stored on the SD card.

You must specify a file name and its path, for example:

```gcode
play /sd/gcodefile.gcode
```

By default, the command will be quiet.

If you want the command to output every G-code in the file to the serial port ( the command was called from ), add the `-v` ( verbose ) parameter:

```gcode
play /sd/gcodefile.gcode -v
```

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Pronterface Note:</strong> Pronterface will ignore commands it does not understand, unless you prefix them with <code>@</code>.

  Therefore, send your command as <code>@play /sd/gcodefile.gcode</code> and it will work.
</sl-alert>

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Repetier Warning:</strong> Repetier will act kind of mean, and ignore any command it doesn't understand.

  Unlike Pronterface it won't give you a method to pass commands anyway.

  You can possibly use the <mcode>M24</mcode> G-code instead.
</sl-alert>

### `progress`

When a file is playing, you can use the `progress` command to get a report of the current position in the file, and elapsed time.

### `abort`

You can also use the `abort` command to stop the execution of the file.

### `suspend`

Use `suspend` to pause a job you want to come back to. It can be used for either SD card playing or when streaming from Pronterface or OctoPrint. When playing from the SD card, Smoothie stops reading the file. If you are streaming, the host has to respond to the pause request.

1. Smoothie waits for the motion queue to empty.
2. It saves the position, extruder position and heater targets.
3. It turns the heaters off unless you set {::nomarkdown}<setting v1="leave_heaters_on_suspend" v2="player.leave_heaters_on_suspend"></setting>{:/nomarkdown} or use `M600.1`.
4. Retracting by a specified amount, either on the command line or in the config, is planned but not implemented yet.
5. It runs the configured after-suspend G-code, if you set one (for example `after_suspend G91G0E20G90`).
6. It sends a pause to the upstream host, or pauses if printing from the SD card.

You can now jog or [change filament](/extruder-guide). The [Switch module](/switch) can also trigger a suspend, for example when it detects that you have run out of filament. This could be triggered by a Switch module to set up a simple out of filament detector.

Wait for the suspend message before doing anything at the machine. At this point you may jog, or remove and insert filament, extruding or retracting as needed.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>NOTE:</strong> Issuing a home after a suspend will cancel the suspend and you will not be able to resume.
</sl-alert>
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Performance note:</strong> The queue must drain before it will suspend. If you need the system to suspend quicker, the only way is to set <setting v1="mm_per_line_segment" v2="motion control.mm_per_line_segment"></setting> to <code>1</code>. This means it will stop within 32 mm, but there is a performance penalty for segmenting when you do not need to.
</sl-alert>
{:/nomarkdown}

### `resume`

Will resume a suspended print. It does the following:

1. Restore the temperatures and wait for them to get up to temp
2. Optionally run before_resume gcode if specified
3. Restore the position it was at and E and any other saved state
4. Resume sd print or send resume upstream

## Stopping Smoothie

There are several ways to stop a file being played : 

* Use `abort` to end an SD job. It leaves heater settings as they are. `M26` resets the file on V1 and can restart it from the beginning on V2; the file must then be restarted from the beginning.
* {::nomarkdown}<mcode>M600</mcode>{:/nomarkdown} ( suspend ) stops once the movement queue is empty and turns heaters off by default, you resume with resume or {::nomarkdown}<mcode>M601</mcode>{:/nomarkdown}
* {::nomarkdown}<mcode>M112</mcode>{:/nomarkdown} or the kill button halts the firmware. For a stop that cuts machine power, use an [emergency-stop circuit](/emergencystop). Heaters are turned off and the position is lost. After a firmware halt, clear it with {::nomarkdown}<mcode>M999</mcode>{:/nomarkdown} and home again

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="book"></sl-icon>
  <strong>Learn more:</strong> <a href="/stopping-smoothie">Stopping Smoothie</a>
</sl-alert>
{:/nomarkdown}

## G-codes

The following G-codes are supported by the Player module:

- {::nomarkdown}<mcode>M21</mcode>{:/nomarkdown} : Initialize the SD card. This does nothing in Smoothie but is kept for compatibility
- {::nomarkdown}<mcode>M23</mcode>{:/nomarkdown} : Select a file, for example : {::nomarkdown}<mcode>M23</mcode>{:/nomarkdown} file.gcode
- {::nomarkdown}<mcode>M24</mcode>{:/nomarkdown} : Start or resume SD card print
- {::nomarkdown}<mcode>M25</mcode>{:/nomarkdown} : Pause SD card print
- {::nomarkdown}<mcode>M26</mcode>{:/nomarkdown} : Reset the SD print to the beginning. On V2 this can start the file again. Use `abort` to end the job.
- {::nomarkdown}<mcode>M27</mcode>{:/nomarkdown} : Report print progress
- {::nomarkdown}<mcode>M32</mcode>{:/nomarkdown} : Select a file, and start playing it, for example : {::nomarkdown}<mcode>M32</mcode>{:/nomarkdown} file.gcode
- {::nomarkdown}<mcode>M600</mcode>{:/nomarkdown} : Suspend print in progress (use console command resume or {::nomarkdown}<mcode>M601</mcode>{:/nomarkdown} to continue)
- M600.1 : Suspend print in progress, but leave heaters on
- {::nomarkdown}<mcode>M601</mcode>{:/nomarkdown} : Resume print after suspend
