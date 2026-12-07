{::nomarkdown}
<a href="/images/coding.png">
  <img src="/images/coding.png" alt="Coding" width="100" height="100" style="float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

[bCNC](https://github.com/vlachoudis/bCNC) is a free program you can use to send G-code to the Smoothieboard on your mill or laser cutter.

You can set work coordinates, do some basic CAM and use the pendant from a browser.

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Be Careful</strong>: Failure to properly configure bCNC for use with Smoothie can result in your machine crashing, parts breaking, and being sad. Be careful and check your work.
</sl-alert>
{:/nomarkdown}

## Getting Started{% if include.getting_started_anchor %} {#{{ include.getting_started_anchor }}}{% endif %}

{::nomarkdown}
<a href="/images/bcnc.png">
  <img src="/images/bcnc.png" alt="BCNC Screenshot" width="320" style="float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

For this setup, use the Edge CNC firmware build.

Before you change firmware, save a copy of your config, config-override and old firmware.

See [flashing firmware](/flashing-smoothie-firmware) for more help.

Get bCNC from [its GitHub repository](https://github.com/vlachoudis/bCNC).

Extract the archive and install the dependencies listed in its README. On Windows, run `bCNC.bat`.

Once installed, select Smoothieboard from the drop-down menu on the communication panel under the File tab and edit the machine configuration under the Tools tab.

Check that bCNC can send commands to Smoothie before you run a job.

## Compatibility Note

Try [feed hold](/feed-hold) before relying on it in a job. bCNC and Smoothie do not always agree on how to pause. If bCNC stops responding after an abort, close it and start it again. See [Stopping Smoothie](/stopping-smoothie) for the controls on the board.
