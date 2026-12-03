{::nomarkdown}
<span id="help-guidelines"></span>
{:/nomarkdown}

{::nomarkdown}
<div id="be-nice-container" style="position: relative; margin-top: 20px;">
  <sl-alert id="be-nice-alert" variant="success" open>
    <sl-icon slot="icon" name="heart-fill"></sl-icon>
    <div style="text-align: center;">
      <span style="font-size: 48px; font-weight: bold;">BE NICE</span>
    </div>
  </sl-alert>
  <canvas id="be-nice-fireworks-canvas" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 10;"></canvas>
</div>

<script src="https://cdn.jsdelivr.net/npm/fireworks-js@2.10.8/dist/index.umd.min.js"></script>
{:/nomarkdown}

## Before You Ask

- Please read the [Troubleshooting](/troubleshooting) section before you ask for help, in case your question is answered there.

- A lot of questions have already been asked in the past. It might be worth it searching the forum for an answer to your question. The wiki may also have the answer you are searching for.

- Before posting about your problem, please make sure you are using the latest firmware and config, as well as the latest version of your host software.

## When Posting Your Question

- **Please mention your board type, OS, machine type, and any other useful information.**

- Always include your configuration file. It's likely if you don't post your configuration file, you will be asked for it, so save everyone (including you) some time and just post your config file right away with your first post.

- If the file is long, share a link from [Pastebin or GitHub Gist](#using-pastebin) or put it in a collapsed details block. Take out any passwords before posting it.

- If your problem has anything to do with files or config not being taken into account, copy any files you need off the [SD card](/sd-card) before formatting it. Start with a fresh example for your firmware and carry your settings over, then try again.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Note About MKS, AZSMZ and other clone Boards</strong>
  <br><br>
  If you are using a MKS or an AZSMZ board, or some other type of clone board, <strong>please</strong> note that those boards are toxic to the community and project.
  <br><br>
  As such, <strong>we respectfully request</strong> in the nicest fashion possible, that you first contact the seller of the clone board for help before (not instead of) asking in the forum or anywhere else in the community, then after you have done this, you can ask the smoothie community for help of course, this isn't about preventing you from asking for help, just about making sure the sellers of boards that are toxic to the project at the very least do their part, by having these sorts of questions asked first. We believe it makes sense to request this, and we find most users tend to agree. We'd greatly appreciate it.
  <br><br>
  Community members generally do not want to help companies that hurt the project we are all building. Please read <a href="/troubleshooting#8-before-asking-the-community-for-help">this explanation</a> before posting.
</sl-alert>
{:/nomarkdown}

## Using Pastebin

Instead of pasting your full configuration file or large portions of it, put it on a paste website such as [Pastebin.com](https://pastebin.com) or GitHub Gist, post your config options there, submit, and get a sharable link. You can then give us your link instead of the configuration options. This is cleaner and easier for the persons trying to help you.

Alternatively, you can use the proper tags to "pack" your config file in a way where it is not completely displayed and users have to "expand" it, see the forum formatting documentation.

{% include troubleshooting/paste-config-for-include.md %}

## Reporting Bugs

If you have discovered a bug (and only if you have discovered a bug), you can report it as an "issue" on GitHub so the developers know about it and volunteers can try to work on solving it.

Before posting an issue please read [these guidelines](https://github.com/smoothieware/smoothieware/blob/edge/issue_template.md).
