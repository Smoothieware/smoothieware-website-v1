---
layout: default
title: "TM1638 spindle panel"
description: "An eight-digit display and eight-key operator panel for the Smoothieware V2 electronic leadscrew, connected by Gadgeteer."
permalink: /extensions/tm1638-spindle-panel
---

{% include _includes/extension-board-page.html %}

The TM1638 spindle panel puts spindle speed, thread pitch and leadscrew controls on one panel. It has eight seven-segment digits, eight red indicators and eight numbered keys, with one keyed Gadgeteer cable to the controller.

{::nomarkdown}
<figure class="xb-figure">
  <img src="/images/extensions/tm1638-spindle-panel/tm1638-spindle-panel-diagram.png" alt="TM1638 spindle panel top view, with two keyed Gadgeteer sockets above the display and eight numbered keys below it.">
  <figcaption>Top view of the prototype. The keys, digits and indicators face the operator. KiCad electrical and layout checks pass. Bench testing is pending.</figcaption>
</figure>
{:/nomarkdown}

## Get started

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="Prime J37 connected to the spindle panel input">
    <svg viewBox="0 0 910 420" role="img" aria-labelledby="tm-wire-title">
      <title id="tm-wire-title">Smoothieboard V2 Prime J37 connected to the TM1638 panel</title>
      <g fill="#e6ebf2" font-family="system-ui,sans-serif" font-size="21">
        <text x="35" y="33">Smoothieboard V2 Prime</text>
        <text x="485" y="33">TM1638 spindle panel</text>
      </g>
      <image href="/images/extensions/external-step-dir-signal-breakout/prime-2590-top.png" x="35" y="47" width="360" height="360"/>
      <image href="/images/extensions/tm1638-spindle-panel/tm1638-spindle-panel-diagram.png" x="485" y="163" width="397" height="161"/>
      <path d="M207 243H394Q418 243 418 219V134Q418 109 443 109H612Q636 109 636 134V174" fill="none" stroke="#15171a" stroke-width="15"/>
      <path d="M207 243H394Q418 243 418 219V134Q418 109 443 109H612Q636 109 636 134V174" fill="none" stroke="#8a929b" stroke-width="10"/>
      <path d="M207 239H394Q414 239 414 219V134Q414 105 443 105H612Q640 105 640 134V174" fill="none" stroke="#b8424b" stroke-width="2"/>
      <g fill="#e6ebf2" font-family="system-ui,sans-serif" font-size="17">
        <text x="153" y="227" paint-order="stroke" stroke="#15171a" stroke-width="5">J37</text>
        <text x="649" y="153">IN</text>
        <text x="485" y="356">One straight-through keyed ribbon cable</text>
        <text x="485" y="382">Leave CHAIN empty for the first check.</text>
      </g>
    </svg>
  </div>
  <figcaption>Example connection using Prime J37. Confirm the pin assignments on your controller revision before connecting the panel.</figcaption>
</figure>
{:/nomarkdown}

1. Switch off the controller before connecting the ribbon cable.
2. Connect a compatible Gadgeteer GPIO socket to **IN**. Leave **CHAIN** empty for the first check.
3. Identify the controller pin names at contacts 3, 4 and 5. Add those names to the Smoothieware V2 configuration below.
4. Power up and check the 5 V indicator. Verify the display and each button with the machine stationary before using the electronic leadscrew.

The panel sends button presses to the controller. Use the machine's separate controls for spindle power and emergency stopping.

## Pinout

| Contact | IN | CHAIN |
| --- | --- | --- |
| 1 | Host 3.3 V | Host 3.3 V |
| 2 | Host 5 V | Host 5 V |
| 3 | STB | IN contact 6 |
| 4 | CLK | IN contact 7 |
| 5 | DIO, bidirectional | IN contact 8 |
| 6 | Spare GPIO | IN contact 9 |
| 7–9 | Spare GPIO | Unconnected |
| 10 | Ground | Ground |

Each forwarded GPIO has its own cut link on the back of the board. The downstream contacts inherit the capabilities of their original host pins. Check those capabilities and the shared power budget before adding a second device.

### Add a downstream prototype board

A [perma-proto breadboard](/extensions/perma-proto-breadboard) can bring the four spare signals out to labelled columns. Connect the panel's **CHAIN** to the breadboard's **host input**. With the Prime J37 example, the breadboard receives PG0, PJ3, PG1 and PJ2 on contacts 3–6. Its GPIO columns for contacts 7–9 have no controller signal in this arrangement. Use the breadboard's pinout for the column numbers and keep the total load within the controller's supply budget.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll xb-fig-wide" tabindex="0" role="region" aria-label="TM1638 panel chained to a perma-proto breadboard">
    <svg viewBox="0 0 920 350" role="img" aria-labelledby="tm-chain-title">
      <title id="tm-chain-title">Plugin order and GPIO mapping from the TM1638 panel to the perma-proto breadboard</title>
      <g fill="#e6ebf2" font-family="system-ui,sans-serif" font-size="20">
        <text x="35" y="35">TM1638 spindle panel</text>
        <text x="495" y="35">Perma-proto breadboard</text>
      </g>
      <image href="/images/extensions/tm1638-spindle-panel/tm1638-spindle-panel-diagram.png" x="35" y="125" width="370" height="151"/>
      <image href="https://assets.smoothieware.org/images/extensions/perma-proto-breadboard/perma-proto-breadboard-diagram.webp" x="495" y="76" width="390" height="216" preserveAspectRatio="none"/>
      <path d="M229 136V94Q229 67 256 67H705Q730 67 730 92V183" fill="none" stroke="#15171a" stroke-width="14"/>
      <path d="M229 136V94Q229 67 256 67H705Q730 67 730 92V183" fill="none" stroke="#8a929b" stroke-width="9"/>
      <g fill="#e6ebf2" font-family="system-ui,sans-serif" font-size="17">
        <text x="244" y="111">CHAIN</text>
        <text x="741" y="168" paint-order="stroke" stroke="#15171a" stroke-width="5">Host input</text>
        <text x="35" y="314">Panel IN 6, 7, 8, 9 → panel CHAIN and breadboard IN 3, 4, 5, 6</text>
        <text x="35" y="339">3.3 V, 5 V and ground retain contacts 1, 2 and 10.</text>
      </g>
    </svg>
  </div>
  <figcaption>The spare host GPIOs shift down at the panel. The second cable is wired straight through.</figcaption>
</figure>
{:/nomarkdown}

## Configuration

Use Smoothieware V2. The example uses Prime J37. Confirm the [header pin assignments](/stm32h7-pin-usage#header-pin-assignments) on your board revision and free these pins from any other firmware settings. For a different socket, substitute its GPIO names.

```ini
[tm1638]
enable = true
strobe_pin = PB1
clock_pin = PJ4
data_pin = PA4
```

For leadscrew use, configure the spindle encoder and enable the Lathe and Electronic Leadscrew modules. The left digits show encoder-derived spindle speed. The right digits show the selected pitch. See the [Electronic Leadscrew guide](/els) for button assignments and the [Lathe guide](/lathe) for encoder setup.

### Display spindle speed and set pitch

Use the encoder setting for your machine. Set up the remaining Lathe options as described in the Lathe guide.

```ini
[lathe]
enable = true
encoder_ppr = <encoder_ppr>

[els]
enable = true
```

With a compatible firmware build, the first three indicator LEDs show whether synchronization is running, whether an end position is set, and whether reverse is selected. The board labels the indicators by position so firmware can assign their meanings.

### Check the panel before enabling movement

With the machine stationary and motion outputs disabled, verify the power light and confirm that the three firmware pin names match the socket contacts. On a build with Electronic Leadscrew enabled, check the pitch display while using the adjustment keys documented for that build. Confirm which firmware revision is installed before relying on any button that starts synchronized motion. Button behavior has changed between firmware revisions.

## Board tour

- **IN and CHAIN** sit together above the display. Start with IN. The chain port carries the four spare host GPIOs, both supply rails and ground.
- **Digits 1–8** are split across two four-digit displays. The decimal points are individually addressable.
- **Keys and indicators** share the same left-to-right numbering. The firmware assigns each key's action and each indicator's meaning.
- **5 V** is a separate power indicator beside the connectors. Each LED has an individual rear solder link that you can cut to disable it.

## Mounting

The prototype outline is 118 × 48 mm. The four 3.2 mm holes form a 110 × 40 mm rectangle, inset 4 mm from the edges. Use M3 standoffs and leave room behind the PCB for the display leads and rear components. Leave the ribbon connectors and keys accessible after mounting.

{::nomarkdown}
<figure class="xb-figure">
  <svg viewBox="0 0 640 325" role="img" aria-labelledby="tm-mount-title tm-mount-desc" style="width:100%;max-width:640px;height:auto">
    <title id="tm-mount-title">TM1638 spindle panel mounting hole pattern</title>
    <desc id="tm-mount-desc">Four 3.2 mm holes on 110 mm horizontal and 40 mm vertical centers. The PCB is 118 mm wide and 48 mm high.</desc>
    <g fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="64" y="52" width="472" height="192" rx="4"/>
      <circle cx="80" cy="68" r="6.4"/><circle cx="520" cy="68" r="6.4"/>
      <circle cx="80" cy="228" r="6.4"/><circle cx="520" cy="228" r="6.4"/>
    </g>
    <g fill="none" stroke="currentColor" stroke-width="1">
      <path d="M80 240V285 M520 240V285 M80 275H520 M80 275l9-4v8z M520 275l-9-4v8z"/>
      <path d="M530 68H587 M530 228H587 M568 68V228 M568 68l-4 9h8z M568 228l-4-9h8z"/>
      <path d="M85 73l27 27h58"/>
    </g>
    <g fill="currentColor" font-family="system-ui,sans-serif" font-size="16">
      <text x="300" y="303" text-anchor="middle">110 mm between hole centers</text>
      <text x="579" y="153">40 mm</text>
      <text x="116" y="92">Ø 3.2 mm</text>
    </g>
  </svg>
  <figcaption>Hole centers are inset 4 mm from the PCB edges. Use the dimensions rather than printing this figure as a template.</figcaption>
</figure>
{:/nomarkdown}

## How it works

The controller drives the strobe and clock. It drives the data line when writing display and indicator values, then switches the same pin to input to read keys. The onboard translator connects the host's 3.3 V signals to the 5 V TM1638. The chip multiplexes the eight digits and scans the keys between display updates.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| The 5 V light stays dark | Check cable orientation, host power and the rear link for the power light. |
| The 5 V light is on but the digits stay blank | Check the 3.3 V rail and the configured STB, CLK and DIO GPIOs. Also check that the firmware build includes the TM1638 module. |
| The digits work but keys do not respond | Check DIO and the Electronic Leadscrew configuration. Test keys one at a time. |
| The downstream board does not respond | Check the cut links and the shifted contact mapping. |

## References

- [KiCad schematic (PDF)](/images/extensions/tm1638-spindle-panel/tm1638-spindle-panel-schematic.pdf)
- [TM1638 display module firmware](/tm1638-display)
- [Titan Micro TM1638 datasheet](https://www.wiltronics.com.au/wp-content/uploads/datasheets/TM1638%20Data%20Sheet.pdf)
