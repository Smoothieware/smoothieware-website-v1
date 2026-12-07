{::nomarkdown}
<a href="/images/coding.png">
  <img src="/images/coding.png" alt="Coding" width="100" height="100" style="float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

[bCNC](https://github.com/vlachoudis/bCNC) is a program that makes it convenient to use Smoothie as a CNC mill or laser cutter, and better yet, it is free!

It also comes with several features useful for CNC and laser work, such as a work coordinate system, basic CAM, and a remote pendant web app (you can use the pendant from a browser).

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

The first step is to update your Smoothieboard to the latest edge version of the CNC firmware build, as support for bCNC is relatively new.

Before you change firmware, save a copy of your config, config-override and old firmware.

See [flashing firmware](/flashing-smoothie-firmware) for more help.

The second step is to get bCNC, which is available at [bCNC's GitHub repository](https://github.com/vlachoudis/bCNC).

Extract the archive and install the dependencies listed in its README. On Windows, run `bCNC.bat`.

Once installed, select Smoothieboard from the drop-down menu on the communication panel under the File tab and edit the machine configuration under the Tools tab.

Once all of these things are done, you are ready to use bCNC with Smoothie. Check that bCNC can send commands to Smoothie before you run a job.

## Compatibility Note

Unfortunately bCNC is not 100% compatible with Smoothie. It mostly works, but feed hold does not work as expected, and after an abort or stop bCNC may need to be exited and restarted, as it currently does not handle the way Smoothie does abort properly. Try [feed hold](/feed-hold) before relying on it in a job. bCNC and Smoothie do not always agree on how to pause. If bCNC stops responding after an abort, close it and start it again. See [Stopping Smoothie](/stopping-smoothie) for the controls on the board.
