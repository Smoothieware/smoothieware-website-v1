---
layout: default
title: "Power supply connector board"
description: "Mount on an enclosed power supply's terminal strip to get a fused mains inlet, an always-on 5 V output and a main output switched from Smoothieboard V2: pinout, wiring with a real supply and a V2 Prime, five configuration examples, chaining and troubleshooting."
permalink: /extensions/power-supply-connector-board
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Power</p>
    <span id="power-supply-connector-board"></span>
    <p class="xb-lead">Turn a bare enclosed power supply into a tidy machine supply. The board sits on the supply's screw-terminal strip, brings mains in through a standard appliance inlet with two fuses, and gives you two outputs: a 5&nbsp;V output that is always on, and a main output that your Smoothieboard switches on and off from G-code.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/power-supply-connector-board/v25/power-supply-connector-board-diagram.png" alt="Top view drawing of the power supply connector board: nine gold contacts along the top edge labelled L, N, PE, COM, COM, COM, +V, +V, +V; two fuse holders and the mains inlet on the left; two source selectors in the upper middle; X CHAIN on the left and X IN on the right of the low-voltage area, with the row of status lights between them; two green screw terminals and a yellow XT30 along the bottom.">
    <figcaption>Drawing generated from the board's design files.</figcaption>
  </figure>
</div>

<div class="xb-stats">
  <div class="xb-stat"><b>9</b><span>contacts for the supply's terminal strip, 9.5 mm apart</span></div>
  <div class="xb-stat"><b>12–24 V</b><span>DC supply voltage</span></div>
  <div class="xb-stat"><b>5 A</b><span>switched main output</span></div>
  <div class="xb-stat"><b>5 V · 1 A</b><span>always-on output from an on-board converter</span></div>
  <div class="xb-stat"><b>1</b><span>controller pin switches the main output</span></div>
  <div class="xb-stat"><b>102 × 72</b><span>millimetres, four M3 mounting holes</span></div>
</div>

{:/nomarkdown}

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>This board carries mains voltage on exposed metal. Mains voltage can kill.</strong> The left third of the board (the fuses, the inlet), the three left contacts on the top edge and the solder joints underneath them are live whenever the mains cord is plugged in. Unplug the cord before you touch the board, and wait for the supply to discharge. Mount the board and the supply inside a closed enclosure that cannot be opened while plugged in, connect protective earth, and if you are not trained to work on mains wiring, have a qualified person do it.
</sl-alert>

<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Do not connect this board to mains unless a qualified person has reviewed it for electrical safety.</strong> The current, voltage and distance figures on this page are not a safety certification.
</sl-alert>

## How it fits the power supply {#fit}

The board has no cable to the power supply. Its nine top contacts sit on the nine screws of the supply's terminal strip, one contact per screw, with the same 9.5 mm between them.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="How the board lines up with the power supply">
  <svg viewBox="0 0 900 540" role="img" aria-labelledby="xb-psu-fit-t">
    <title id="xb-psu-fit-t">The terminal end of a typical enclosed power supply above the top edge of the board, drawn to the same scale. Nine dotted lines join each screw of the supply to the board contact directly below it: L to L, N to N, earth to PE, three minus V to three COM, three plus V to three plus V.</title>
    <text x="50.0" y="20.0" font-size="14" font-weight="700" fill="#eaeaea" text-anchor="start">Power supply, terminal end</text>
    <text x="300.0" y="20.0" font-size="13" font-weight="400" fill="#b3b3b3" text-anchor="start">a typical unit, not a specific model</text>
    <svg x="50.0" y="30" width="805" height="224" viewBox="0 30 115 32"><image href="/images/extensions/power-supply-connector-board/v25/equipment/bar-power-supply-9-terminal.png" width="115" height="62"/></svg>
    <svg x="36.17" y="330" width="728" height="175" viewBox="-0.975 -0.8714 104.0 25"><image href="/images/extensions/power-supply-connector-board/v25/power-supply-connector-board-diagram.png" x="-0.975" y="-0.8714" width="104.0" height="77.5"/></svg>
    <path d="M113.0 214.4V351.1" stroke="#ff5252" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><circle cx="113.0" cy="199.4" r="5" fill="none" stroke="#ff5252" stroke-width="3"/><circle cx="113.0" cy="364.1" r="5" fill="none" stroke="#ff5252" stroke-width="3"/><rect x="91.0" y="262" width="44" height="40" rx="6" fill="#161b22" stroke="#ff5252" stroke-width="1.5"/><text x="113.0" y="278.0" font-size="11" font-weight="400" fill="#a9b4c2" text-anchor="middle">L</text><text x="113.0" y="295.0" font-size="12" font-weight="700" fill="#e6ebf2" text-anchor="middle">L</text>
    <path d="M179.5 214.4V351.1" stroke="#ff5252" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><circle cx="179.5" cy="199.4" r="5" fill="none" stroke="#ff5252" stroke-width="3"/><circle cx="179.5" cy="364.1" r="5" fill="none" stroke="#ff5252" stroke-width="3"/><rect x="157.5" y="262" width="44" height="40" rx="6" fill="#161b22" stroke="#ff5252" stroke-width="1.5"/><text x="179.5" y="278.0" font-size="11" font-weight="400" fill="#a9b4c2" text-anchor="middle">N</text><text x="179.5" y="295.0" font-size="12" font-weight="700" fill="#e6ebf2" text-anchor="middle">N</text>
    <path d="M246.0 214.4V351.1" stroke="#4be07f" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><circle cx="246.0" cy="199.4" r="5" fill="none" stroke="#4be07f" stroke-width="3"/><circle cx="246.0" cy="364.1" r="5" fill="none" stroke="#4be07f" stroke-width="3"/><rect x="224.0" y="262" width="44" height="40" rx="6" fill="#161b22" stroke="#4be07f" stroke-width="1.5"/><text x="246.0" y="278.0" font-size="11" font-weight="400" fill="#a9b4c2" text-anchor="middle">⏚</text><text x="246.0" y="295.0" font-size="12" font-weight="700" fill="#e6ebf2" text-anchor="middle">PE</text>
    <path d="M312.5 214.4V351.1" stroke="#a9b4c2" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><circle cx="312.5" cy="199.4" r="5" fill="none" stroke="#a9b4c2" stroke-width="3"/><circle cx="312.5" cy="364.1" r="5" fill="none" stroke="#a9b4c2" stroke-width="3"/><rect x="290.5" y="262" width="44" height="40" rx="6" fill="#161b22" stroke="#a9b4c2" stroke-width="1.5"/><text x="312.5" y="278.0" font-size="11" font-weight="400" fill="#a9b4c2" text-anchor="middle">−V</text><text x="312.5" y="295.0" font-size="12" font-weight="700" fill="#e6ebf2" text-anchor="middle">COM</text>
    <path d="M379.0 214.4V351.1" stroke="#a9b4c2" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><circle cx="379.0" cy="199.4" r="5" fill="none" stroke="#a9b4c2" stroke-width="3"/><circle cx="379.0" cy="364.1" r="5" fill="none" stroke="#a9b4c2" stroke-width="3"/><rect x="357.0" y="262" width="44" height="40" rx="6" fill="#161b22" stroke="#a9b4c2" stroke-width="1.5"/><text x="379.0" y="278.0" font-size="11" font-weight="400" fill="#a9b4c2" text-anchor="middle">−V</text><text x="379.0" y="295.0" font-size="12" font-weight="700" fill="#e6ebf2" text-anchor="middle">COM</text>
    <path d="M445.5 214.4V351.1" stroke="#a9b4c2" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><circle cx="445.5" cy="199.4" r="5" fill="none" stroke="#a9b4c2" stroke-width="3"/><circle cx="445.5" cy="364.1" r="5" fill="none" stroke="#a9b4c2" stroke-width="3"/><rect x="423.5" y="262" width="44" height="40" rx="6" fill="#161b22" stroke="#a9b4c2" stroke-width="1.5"/><text x="445.5" y="278.0" font-size="11" font-weight="400" fill="#a9b4c2" text-anchor="middle">−V</text><text x="445.5" y="295.0" font-size="12" font-weight="700" fill="#e6ebf2" text-anchor="middle">COM</text>
    <path d="M512.0 214.4V351.1" stroke="#ffb02e" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><circle cx="512.0" cy="199.4" r="5" fill="none" stroke="#ffb02e" stroke-width="3"/><circle cx="512.0" cy="364.1" r="5" fill="none" stroke="#ffb02e" stroke-width="3"/><rect x="490.0" y="262" width="44" height="40" rx="6" fill="#161b22" stroke="#ffb02e" stroke-width="1.5"/><text x="512.0" y="278.0" font-size="11" font-weight="400" fill="#a9b4c2" text-anchor="middle">+V</text><text x="512.0" y="295.0" font-size="12" font-weight="700" fill="#e6ebf2" text-anchor="middle">+V</text>
    <path d="M578.5 214.4V351.1" stroke="#ffb02e" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><circle cx="578.5" cy="199.4" r="5" fill="none" stroke="#ffb02e" stroke-width="3"/><circle cx="578.5" cy="364.1" r="5" fill="none" stroke="#ffb02e" stroke-width="3"/><rect x="556.5" y="262" width="44" height="40" rx="6" fill="#161b22" stroke="#ffb02e" stroke-width="1.5"/><text x="578.5" y="278.0" font-size="11" font-weight="400" fill="#a9b4c2" text-anchor="middle">+V</text><text x="578.5" y="295.0" font-size="12" font-weight="700" fill="#e6ebf2" text-anchor="middle">+V</text>
    <path d="M645.0 214.4V351.1" stroke="#ffb02e" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><circle cx="645.0" cy="199.4" r="5" fill="none" stroke="#ffb02e" stroke-width="3"/><circle cx="645.0" cy="364.1" r="5" fill="none" stroke="#ffb02e" stroke-width="3"/><rect x="623.0" y="262" width="44" height="40" rx="6" fill="#161b22" stroke="#ffb02e" stroke-width="1.5"/><text x="645.0" y="278.0" font-size="11" font-weight="400" fill="#a9b4c2" text-anchor="middle">+V</text><text x="645.0" y="295.0" font-size="12" font-weight="700" fill="#e6ebf2" text-anchor="middle">+V</text>
    <text x="760.0" y="278.0" font-size="12" font-weight="400" fill="#a9b4c2" text-anchor="start">printed on the supply</text><text x="760.0" y="295.0" font-size="12" font-weight="700" fill="#eaeaea" text-anchor="start">printed on the board</text>
    <text x="50.0" y="530.0" font-size="14" font-weight="700" fill="#eaeaea" text-anchor="start">This board, top edge</text><text x="250.0" y="530.0" font-size="13" font-weight="400" fill="#a9b4c2" text-anchor="start">the rest of the board continues below</text>
  </svg>
  </div>
  <figcaption>Both drawings are at the same scale. Each contact of the board goes onto the screw directly above it. Red: mains. Green: protective earth. Grey: negative output. Orange: positive output. In use the board&rsquo;s top edge lies on the terminal strip; it is drawn apart here so that both rows of labels can be read.</figcaption>
</figure>
{:/nomarkdown}

- **Compare the labels before anything is plugged in.** Read the printing on your supply screw by screw against the printing on the board. Some supplies have the same nine terminals in the opposite order; on such a supply this board would put mains on the DC outputs.
- **Count the screws and measure the spacing.** The board fits only a strip of nine screws that are 9.5 mm apart. The details of each contact are in the [pinout](#pinout).

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Fits</td><td>Enclosed power supplies with a nine-screw terminal strip at 9.5&nbsp;mm spacing, in the order L, N, earth, three negative outputs, three positive outputs. That is the layout the maker's drawing shows for the Mean Well LRS-350.</td></tr>
    <tr><td>Mains input</td><td>Appliance inlet for a standard detachable mains cord (<a href="/images/extensions/power-supply-connector-board/datasheets/schurter-6130.pdf">Schurter 6130</a>, IEC C14 type, rated 10&nbsp;A, 250&nbsp;V AC by its maker). The board uses no mains power itself; it only passes it to the supply.</td></tr>
    <tr><td>Mains fuses</td><td>Two <a href="/images/extensions/power-supply-connector-board/datasheets/schurter-ogn.pdf">Schurter OGN</a> holders for 5 × 20&nbsp;mm fuses, one in each mains conductor.</td></tr>
    <tr><td>Supply voltage</td><td>12 to 24&nbsp;V DC. The input protection of the 5&nbsp;V path passes power only between about 10.8&nbsp;V and 28.6&nbsp;V (calculated).</td></tr>
    <tr><td>Main output</td><td>The supply's voltage, switched by the controller, on a screw terminal (<b>MAIN OUT</b>) and an XT30 connector, wired in parallel. 5&nbsp;A in total.</td></tr>
    <tr><td>Main output protection</td><td>Electronic breaker (<a href="/images/extensions/power-supply-connector-board/datasheets/tps2663.pdf">TPS26630</a>). Current limit about 5.45&nbsp;A (calculated from the chip's datasheet), switches off above about 31&nbsp;V (calculated), retries by itself after a fault. A <a href="/images/extensions/power-supply-connector-board/datasheets/csd19531q5a.pdf">CSD19531Q5A</a> transistor blocks current flowing back into the supply.</td></tr>
    <tr><td>5 V output</td><td>Always on while the supply runs, on a screw terminal (<b>5V OUT</b>). From a <a href="/images/extensions/power-supply-connector-board/datasheets/traco-tsr1wi.pdf">TRACO TSR 1-4850WI</a> converter module rated 1&nbsp;A by its maker, behind a <a href="/images/extensions/power-supply-connector-board/datasheets/tps2660.pdf">TPS26600</a> input protection chip. The board's own status lights use a few milliamps of it.</td></tr>
    <tr><td>Control signal</td><td>One logic input, high = main output on. Works from 3.3&nbsp;V logic (the chip's switch-on level is 2&nbsp;V at most, datasheet). An unconnected input keeps the main output off.</td></tr>
    <tr><td>Controller connector</td><td><b>X IN</b>: 2×5 pins, 1.27&nbsp;mm pitch, for a 10-way ribbon cable. A second connector, <b>X CHAIN</b>, passes all ten pins on to another board, each in the same position.</td></tr>
    <tr><td>Status lights</td><td>Eight on the top side, each labelled, and one more on the underside</td></tr>
    <tr><td>Isolation</td><td>The mains side is kept apart from the low-voltage side by at least 10.5&nbsp;mm of bare board, the two mains conductors from each other by 3.0&nbsp;mm, and mains from protective earth by 3.0&nbsp;mm (distances measured in the design files, not a safety certification). Protective earth is not connected to the DC side on the board. Controller ground and the supply's negative output are joined.</td></tr>
    <tr><td>Size</td><td>102 × 72&nbsp;mm, four M3 mounting holes, two cable-tie holes, two-layer board with 70&nbsp;µm copper</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> and Smoothieware V2 firmware, using its <a href="/switch">Switch module</a> and <a href="/temperatureswitch">Temperature switch module</a></td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure is in the [electrical specifications](#electrical) appendix; the hole positions are in the [mounting dimensions](#mounting) appendix and the chip documents in the [datasheets](#datasheets) appendix.

## Board tour {#tour}

The numbers on the picture match the list below it. The board is shown from the component side, with the supply contacts along the top edge.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/power-supply-connector-board/v25/power-supply-connector-board-diagram.png" alt="Top view drawing of the power supply connector board with sixteen numbered markers that are explained in the list below.">
      <a class="xb-mk xb-pb xb-pl" href="#tour-1" style="left:10.6%;top:6.3%" aria-label="1: Supply contacts">1<span class="xb-pop"><b>Supply contacts</b> — nine positions along the top edge, printed <b>L</b>, <b>N</b>, <b>PE</b>, <b>COM</b> ×3 and <b>+V</b> ×3. They go onto the screws of the power supply. <i>L, N and PE carry mains and protective earth.</i></span></a>
      <a class="xb-mk xb-pb xb-pl" href="#tour-2" style="left:16.3%;top:45.0%" aria-label="2: Mains fuses">2<span class="xb-pop"><b>Mains fuses</b> — two Schurter OGN holders for 5 × 20&nbsp;mm fuses, the left one in L, the right one in N. <i>Live when the cord is plugged in.</i></span></a>
      <a class="xb-mk xb-pl" href="#tour-3" style="left:17.3%;top:76.0%" aria-label="3: Mains inlet">3<span class="xb-pop"><b>Mains inlet</b> — the Schurter 6130 appliance inlet for a detachable mains cord. <i>The middle pin is protective earth.</i></span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:47.1%;top:29.5%" aria-label="4: 5 V source selector">4<span class="xb-pop"><b>5 V source selector</b> — three pins, <b>BUCK</b>, <b>5V</b>, <b>HOST</b> (names on the underside). Left and middle joined for normal use. See Options.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:66.3%;top:29.5%" aria-label="5: Main source selector">5<span class="xb-pop"><b>Main source selector</b> — three pins, <b>PSU</b>, <b>MAIN</b>, <b>HOST</b> (names on the underside). Left and middle joined for normal use.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:46.1%;top:41.8%" aria-label="6: 5 V converter">6<span class="xb-pop"><b>5 V converter</b> — the TRACO TSR 1-4850WI module that makes the always-on 5&nbsp;V, 1&nbsp;A.</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:58.6%;top:41.8%" aria-label="7: Reverse-blocking transistor">7<span class="xb-pop"><b>Reverse-blocking transistor</b> — a CSD19531Q5A that stops current from flowing back from the main output into the supply.</span></a>
      <a class="xb-mk" href="#tour-8" style="left:68.2%;top:50.8%" aria-label="8: Electronic breaker">8<span class="xb-pop"><b>Electronic breaker</b> — the TPS26630 that switches the main output on the controller&rsquo;s command and off on overload or wrong voltage.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-9" style="left:94.2%;top:41.8%" aria-label="9: Controller 5 V limiter">9<span class="xb-pop"><b>Controller 5 V limiter</b> — a TPS2553 that limits what the HOST settings draw from the controller&rsquo;s 5&nbsp;V to about 0.43&nbsp;A.</span></a>
      <a class="xb-mk" href="#tour-10" style="left:62.5%;top:64.4%" aria-label="10: Status lights">10<span class="xb-pop"><b>Status lights</b> — seven in a row, printed <b>VIN</b>, <b>5V</b>, <b>EN</b>, <b>GOOD</b>, <b>FAULT</b>, <b>GPIO4</b>, <b>GPIO5</b>. Each has a cut-to-disable link beside it.</span></a>
      <a class="xb-mk xb-pb xb-pr" href="#tour-11" style="left:88.4%;top:30.2%" aria-label="11: HOST FAULT light">11<span class="xb-pop"><b>HOST FAULT light</b> — lights when the board draws too much from the controller&rsquo;s 5&nbsp;V pin.</span></a>
      <a class="xb-mk xb-pr" href="#tour-12" style="left:94.2%;top:63.1%" aria-label="12: X IN">12<span class="xb-pop"><b>X IN</b> — the ribbon-cable connector to your Smoothieboard, header G_F. <i>See the pinout.</i></span></a>
      <a class="xb-mk" href="#tour-13" style="left:37.5%;top:63.1%" aria-label="13: X CHAIN">13<span class="xb-pop"><b>X CHAIN</b> — passes all ten pins of X IN on to a second board, each in the same position.</span></a>
      <a class="xb-mk" href="#tour-14" style="left:45.7%;top:82.4%" aria-label="14: 5V OUT">14<span class="xb-pop"><b>5V OUT</b> — screw terminal for the always-on 5&nbsp;V. Positive on the left.</span></a>
      <a class="xb-mk" href="#tour-15" style="left:64.9%;top:82.4%" aria-label="15: MAIN OUT">15<span class="xb-pop"><b>MAIN OUT</b> — screw terminal for the switched main output. Positive on the left.</span></a>
      <a class="xb-mk xb-pr" href="#tour-16" style="left:84.1%;top:82.4%" aria-label="16: Main XT30">16<span class="xb-pop"><b>Main XT30</b> — the same switched output on an XT30 connector, printed <b>MAIN</b>, positive on the right, <b>−</b> and <b>+</b> printed beside it.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Supply contacts</b> — nine positions along the top edge, printed <b>L</b>, <b>N</b>, <b>PE</b>, <b>COM</b> ×3 and <b>+V</b> ×3. They go onto the screws of the power supply. <small>L, N and PE carry mains and protective earth.</small></div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Mains fuses</b> — two <a href="/images/extensions/power-supply-connector-board/datasheets/schurter-ogn.pdf">Schurter OGN</a> holders for 5 × 20&nbsp;mm fuses, the left one in L, the right one in N. <small>Live when the cord is plugged in.</small></div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Mains inlet</b> — the <a href="/images/extensions/power-supply-connector-board/datasheets/schurter-6130.pdf">Schurter 6130</a> appliance inlet for a detachable mains cord. <small>The middle pin is protective earth.</small></div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>5 V source selector</b> — three pins, <b>BUCK</b>, <b>5V</b>, <b>HOST</b> (names on the underside). Left and middle joined for normal use. See Options.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Main source selector</b> — three pins, <b>PSU</b>, <b>MAIN</b>, <b>HOST</b> (names on the underside). Left and middle joined for normal use.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>5 V converter</b> — the <a href="/images/extensions/power-supply-connector-board/datasheets/traco-tsr1wi.pdf">TRACO TSR 1-4850WI</a> module that makes the always-on 5&nbsp;V, 1&nbsp;A.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>Reverse-blocking transistor</b> — a <a href="/images/extensions/power-supply-connector-board/datasheets/csd19531q5a.pdf">CSD19531Q5A</a> that stops current from flowing back from the main output into the supply.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Electronic breaker</b> — the <a href="/images/extensions/power-supply-connector-board/datasheets/tps2663.pdf">TPS26630</a> that switches the main output on the controller&rsquo;s command and off on overload or wrong voltage.</div></li>
    <li id="tour-9"><span class="xb-n">9</span><div><b>Controller 5 V limiter</b> — a <a href="/images/extensions/power-supply-connector-board/datasheets/tps2553.pdf">TPS2553</a> that limits what the HOST settings draw from the controller&rsquo;s 5&nbsp;V to about 0.43&nbsp;A.</div></li>
    <li id="tour-10"><span class="xb-n">10</span><div><b>Status lights</b> — seven in a row, printed <b>VIN</b>, <b>5V</b>, <b>EN</b>, <b>GOOD</b>, <b>FAULT</b>, <b>GPIO4</b>, <b>GPIO5</b>. Each has a cut-to-disable link beside it.</div></li>
    <li id="tour-11"><span class="xb-n">11</span><div><b>HOST FAULT light</b> — lights when the board draws too much from the controller&rsquo;s 5&nbsp;V pin.</div></li>
    <li id="tour-12"><span class="xb-n">12</span><div><b>X IN</b> — the ribbon-cable connector to your Smoothieboard, header G_F. <small>See the pinout.</small></div></li>
    <li id="tour-13"><span class="xb-n">13</span><div><b>X CHAIN</b> — passes all ten pins of X IN on to a second board, each in the same position.</div></li>
    <li id="tour-14"><span class="xb-n">14</span><div><b>5V OUT</b> — screw terminal for the always-on 5&nbsp;V. Positive on the left.</div></li>
    <li id="tour-15"><span class="xb-n">15</span><div><b>MAIN OUT</b> — screw terminal for the switched main output. Positive on the left.</div></li>
    <li id="tour-16"><span class="xb-n">16</span><div><b>Main XT30</b> — the same switched output on an XT30 connector, printed <b>MAIN</b>, positive on the right, <b>−</b> and <b>+</b> printed beside it.</div></li>
  </ol>
  <figcaption>Point at a number, or tap it, to read what the part is; the same text is in the list. On a small screen, scroll the drawing sideways. The two cable-tie holes are at the top right corner. On the underside: the input protection of the 5&nbsp;V path, the ten chain links, one status light with its link, and six test pads.</figcaption>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

### X IN, to the controller

Connect X IN to the header labelled **G_F** on the Smoothieboard V2 Prime with a 10-way ribbon cable. The board needs pin 3 and ground; pins 4 and 5 light two indicator LEDs. The last column is the name you use for each pin in the configuration file. All pins of G_F are plain digital pins (no PWM, analog or bus function in the firmware pin list), and `PB1`, `PA4` and `PG1` are not 5&nbsp;V tolerant.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>X IN pin</th><th>Function</th><th>What the board does with it</th><th>Leaves on X CHAIN pin</th><th>Smoothieboard V2 Prime pin (header G_F)</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Nothing.</td><td>1</td><td>3.3&nbsp;V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Optional power source, only used when a selector is set to HOST. See <a href="#options">Options</a>.</td><td>2</td><td>5&nbsp;V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">ENABLE</span></td><td>High = main output on. Pulled low on the board when nothing is connected.</td><td>3</td><td><code>PB1</code></td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-stat">GPIO4</span></td><td>Lights the <b>GPIO4</b> LED when high.</td><td>4</td><td><code>PJ4</code></td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-stat">GPIO5</span></td><td>Lights the <b>GPIO5</b> LED when high.</td><td>5</td><td><code>PA4</code></td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-c">Not used</span></td><td>Nothing.</td><td>6</td><td><code>PG0</code></td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-c">Not used</span></td><td>Nothing.</td><td>7</td><td><code>PJ3</code></td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-c">Not used</span></td><td>Nothing.</td><td>8</td><td><code>PG1</code></td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-c">Not used</span></td><td>Nothing.</td><td>9</td><td><code>PJ2</code></td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground, joined to the supply's negative output</td><td>10</td><td>Ground</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="X IN connector pin positions">
  <svg viewBox="0 0 1000 290" role="img" aria-labelledby="xb-xin-t">
    <title id="xb-xin-t">X IN seen from above: two columns of five pins. Pin 1 at the bottom right, odd pins 1 to 9 going up the right column, even pins 2 to 10 going up the left column.</title>
    <rect x="456" y="34" width="88" height="228" rx="6" fill="#0d0f12" stroke="#606060" stroke-width="2"/>
    <rect x="472" y="52" width="16" height="16" fill="#e0b84a" stroke="#6b5310"/><rect x="512" y="52" width="16" height="16" fill="#e0b84a" stroke="#6b5310"/><path d="M472 60H400" stroke="#939393" stroke-width="2"/><path d="M528 60H600" stroke="#606060" stroke-width="2"/><g font-size="13" font-weight="700"><rect x="304.0" y="47" width="96" height="26" rx="13" fill="#0d0f12" stroke="#939393"/><text x="352" y="65" fill="#fff" text-anchor="middle">GND</text><rect x="600.0" y="47" width="96" height="26" rx="13" fill="#292929" stroke="#606060"/><text x="648" y="65" fill="#b3b3b3" text-anchor="middle">Not used</text></g><text x="288" y="65" text-anchor="end" font-size="12" fill="#b3b3b3">10</text><text x="712" y="65" font-size="12" fill="#b3b3b3">9</text><rect x="472" y="96" width="16" height="16" fill="#e0b84a" stroke="#6b5310"/><rect x="512" y="96" width="16" height="16" fill="#e0b84a" stroke="#6b5310"/><path d="M472 104H400" stroke="#606060" stroke-width="2"/><path d="M528 104H600" stroke="#606060" stroke-width="2"/><g font-size="13" font-weight="700"><rect x="304.0" y="91" width="96" height="26" rx="13" fill="#292929" stroke="#606060"/><text x="352" y="109" fill="#b3b3b3" text-anchor="middle">Not used</text><rect x="600.0" y="91" width="96" height="26" rx="13" fill="#292929" stroke="#606060"/><text x="648" y="109" fill="#b3b3b3" text-anchor="middle">Not used</text></g><text x="288" y="109" text-anchor="end" font-size="12" fill="#b3b3b3">8</text><text x="712" y="109" font-size="12" fill="#b3b3b3">7</text><rect x="472" y="140" width="16" height="16" fill="#e0b84a" stroke="#6b5310"/><rect x="512" y="140" width="16" height="16" fill="#e0b84a" stroke="#6b5310"/><path d="M472 148H400" stroke="#606060" stroke-width="2"/><path d="M528 148H600" stroke="#b8a1ff" stroke-width="2"/><g font-size="13" font-weight="700"><rect x="304.0" y="135" width="96" height="26" rx="13" fill="#292929" stroke="#606060"/><text x="352" y="153" fill="#b3b3b3" text-anchor="middle">Not used</text><rect x="600.0" y="135" width="96" height="26" rx="13" fill="#b8a1ff"/><text x="648" y="153" fill="#121212" text-anchor="middle">GPIO5</text></g><text x="288" y="153" text-anchor="end" font-size="12" fill="#b3b3b3">6</text><text x="712" y="153" font-size="12" fill="#b3b3b3">5</text><rect x="472" y="184" width="16" height="16" fill="#e0b84a" stroke="#6b5310"/><rect x="512" y="184" width="16" height="16" fill="#e0b84a" stroke="#6b5310"/><path d="M472 192H400" stroke="#b8a1ff" stroke-width="2"/><path d="M528 192H600" stroke="#5fb3ff" stroke-width="2"/><g font-size="13" font-weight="700"><rect x="304.0" y="179" width="96" height="26" rx="13" fill="#b8a1ff"/><text x="352" y="197" fill="#121212" text-anchor="middle">GPIO4</text><rect x="600.0" y="179" width="96" height="26" rx="13" fill="#5fb3ff"/><text x="648" y="197" fill="#171717" text-anchor="middle">ENABLE</text></g><text x="288" y="197" text-anchor="end" font-size="12" fill="#b3b3b3">4</text><text x="712" y="197" font-size="12" fill="#b3b3b3">3</text><rect x="472" y="228" width="16" height="16" fill="#e0b84a" stroke="#6b5310"/><rect x="512" y="228" width="16" height="16" fill="#e0b84a" stroke="#6b5310"/><path d="M472 236H400" stroke="#ff9f43" stroke-width="2"/><path d="M528 236H600" stroke="#ff5d5d" stroke-width="2"/><g font-size="13" font-weight="700"><rect x="304.0" y="223" width="96" height="26" rx="13" fill="#ff9f43"/><text x="352" y="241" fill="#201004" text-anchor="middle">5 V</text><rect x="600.0" y="223" width="96" height="26" rx="13" fill="#ff5d5d"/><text x="648" y="241" fill="#1c0606" text-anchor="middle">3.3 V</text></g><text x="288" y="241" text-anchor="end" font-size="12" fill="#b3b3b3">2</text><text x="712" y="241" font-size="12" fill="#b3b3b3">1</text>
    <g font-size="14" fill="#b3b3b3"><text x="770" y="60">X IN, seen from above</text><text x="770" y="80">X CHAIN has the same layout</text><text x="770" y="241">Pin 1, bottom right</text></g>
  </svg>
  </div>
  <figcaption>Pin positions of X IN with the board held as in the tour above. The drawing is enlarged; the real pins are 1.27&nbsp;mm apart. Only pin 3 and pin 10 are needed to switch the main output.</figcaption>
</figure>
{:/nomarkdown}

X IN stands upright at the right-hand edge of the low-voltage area, level with the status lights: two columns of five pins. Pin 1 is at the bottom of the right-hand column. Odd pins 1 to 9 run up the right-hand column and even pins 2 to 10 up the left-hand one. The notch in the connector's outline and the red edge of the ribbon cable mark the pin 1 end.

Pins 1 and 2 are supply outputs of the controller (3.3&nbsp;V and 5&nbsp;V), not signals. No signal goes back to the controller: the board cannot tell the firmware whether the output is on or has tripped. That information is on the LEDs only.

Any other header of the Smoothieboard whose pin 3 is a free output pin works the same way; this page uses G_F and `PB1` throughout.

### Supply contacts, top edge

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Position, from the left</th><th>Printed</th><th>Function</th><th>Goes to the supply's terminal</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>L</td><td><span class="xb-pill xb-p-nc">MAINS</span></td><td>AC line input (L)</td></tr>
    <tr><td>2</td><td>N</td><td><span class="xb-pill xb-p-nc">MAINS</span></td><td>AC neutral input (N)</td></tr>
    <tr><td>3</td><td>PE</td><td><span class="xb-pill xb-p-no">EARTH</span></td><td>Protective earth, often marked FG or with the earth symbol</td></tr>
    <tr><td>4, 5, 6</td><td>COM</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Negative DC output, often marked −V or COM</td></tr>
    <tr><td>7, 8, 9</td><td>+V</td><td><span class="xb-pill xb-p-12v">12–24 V</span></td><td>Positive DC output, +V</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Some supplies have the same nine terminals in the opposite order. On such a supply this board would put mains on the DC outputs. Compare the printing on the board with the printing on the supply, terminal by terminal, before anything is plugged in.

### Outputs and mains inlet

Seen as in the tour, the two screw terminals have their positive pin on the left, marked by a small triangle. The XT30 has its positive pin on the right, with **−** and **+** printed beside it.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Connector</th><th>Pin</th><th>Function</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td rowspan="2"><b>5V OUT</b><br>screw terminal, 5.08&nbsp;mm</td><td>Left, triangle mark</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Always on while the supply runs</td></tr>
    <tr><td>Right</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td></td></tr>
    <tr><td rowspan="2"><b>MAIN OUT</b><br>screw terminal, 5.08&nbsp;mm</td><td>Left, triangle mark</td><td><span class="xb-pill xb-p-12v">MAIN +</span></td><td>Switched by the controller</td></tr>
    <tr><td>Right</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td></td></tr>
    <tr><td rowspan="2">Main <b>XT30</b>, printed MAIN</td><td>Left, printed −</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td></td></tr>
    <tr><td>Right, printed +</td><td><span class="xb-pill xb-p-12v">MAIN +</span></td><td>The same output as MAIN OUT</td></tr>
    <tr><td rowspan="2"><b>Mains inlet</b><br>bottom left</td><td>Outer pins</td><td><span class="xb-pill xb-p-nc">MAINS</span></td><td>Each goes through its own fuse to L and N</td></tr>
    <tr><td>Middle pin</td><td><span class="xb-pill xb-p-no">EARTH</span></td><td>Straight to PE, no fuse</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The two main connectors share one 5&nbsp;A budget.

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>An enclosed power supply</b><span>12 to 24&nbsp;V DC output, with nine screw terminals 9.5&nbsp;mm apart in the order printed on the board.</span></div>
  <div class="xb-card"><b>A closed enclosure</b><span>For the supply and the board together, with the metal parts connected to protective earth.</span></div>
  <div class="xb-card"><b>A mains cord and two fuses</b><span>A detachable cord with protective earth (IEC C13 plug) for the inlet, and two 5 × 20&nbsp;mm fuses.</span></div>
  <div class="xb-card"><b>Smoothieboard V2 Prime</b><span>Running Smoothieware V2, with its G_F header free.</span></div>
  <div class="xb-card"><b>10-way ribbon cable</b><span>1.27&nbsp;mm pitch, 2×5 sockets at both ends, wired pin 1 to pin 1: the standard Gadgeteer cable.</span></div>
  <div class="xb-card"><b>Output wiring</b><span>Two-wire cable for 5V OUT and MAIN OUT, and an XT30 lead, sized for the current your machine draws.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

This is the complete installation on a small machine: the supply powers the controller all the time through 5V OUT, and the motors, heaters and fans only after `M80`. The steps bring it up in stages, each with its own LED.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Wiring overview with a Smoothieboard V2 Prime">
  <svg viewBox="0 0 1200 870" role="img" aria-labelledby="xb-psu-overview-t">
    <title id="xb-psu-overview-t">Wiring overview. The board sits on the terminal strip of an enclosed power supply, drawn above it with each screw joined to the contact below. A mains cord plugs into the inlet at the bottom left of the board. A ribbon cable joins X IN to header G_F of a Smoothieboard V2 Prime. 5V OUT goes to the Prime 5V IN terminal, so the controller runs whenever the cord is plugged in. The MAIN XT30 goes to the Prime motor input VMOT and the MAIN OUT screw terminal to the Prime load input VFET IN, so motors, heaters and fans have power only after M80.</title>
    <image href="/images/extensions/power-supply-connector-board/v25/equipment/bar-power-supply-9-terminal.png" x="40.0" y="20.0" width="575.0" height="310.0"/>
    <image href="/images/extensions/power-supply-connector-board/v25/power-supply-connector-board-diagram.png" x="30.1" y="325.6" width="520.0" height="387.5"/>
    <image href="/images/extensions/power-supply-connector-board/v25/equipment/smoothieboard-v2-prime-2660.png" x="690.0" y="250.0" width="470.0" height="470.0"/>
    <path d="M85.0 297.0V344.0" stroke="#ff5252" stroke-width="2.5" stroke-dasharray="1 6" stroke-linecap="round"/>
    <path d="M132.5 297.0V344.0" stroke="#ff5252" stroke-width="2.5" stroke-dasharray="1 6" stroke-linecap="round"/>
    <path d="M180.0 297.0V344.0" stroke="#4be07f" stroke-width="2.5" stroke-dasharray="1 6" stroke-linecap="round"/>
    <path d="M227.5 297.0V344.0" stroke="#a9b4c2" stroke-width="2.5" stroke-dasharray="1 6" stroke-linecap="round"/>
    <path d="M275.0 297.0V344.0" stroke="#a9b4c2" stroke-width="2.5" stroke-dasharray="1 6" stroke-linecap="round"/>
    <path d="M322.5 297.0V344.0" stroke="#a9b4c2" stroke-width="2.5" stroke-dasharray="1 6" stroke-linecap="round"/>
    <path d="M370.0 297.0V344.0" stroke="#ffb02e" stroke-width="2.5" stroke-dasharray="1 6" stroke-linecap="round"/>
    <path d="M417.5 297.0V344.0" stroke="#ffb02e" stroke-width="2.5" stroke-dasharray="1 6" stroke-linecap="round"/>
    <path d="M465.0 297.0V344.0" stroke="#ffb02e" stroke-width="2.5" stroke-dasharray="1 6" stroke-linecap="round"/>
    <text x="625.0" y="60.0" font-size="15" font-weight="700" fill="#eaeaea" text-anchor="start">Enclosed power supply</text><text x="625.0" y="80.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="start">12 to 24 V, a typical unit</text>
    <path d="M542.5 570.0 L640.0 570.0 L640.0 230.0 L914.1 230.0 L914.1 488.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><path d="M542.5 570.0 L640.0 570.0 L640.0 230.0 L914.1 230.0 L914.1 488.5" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="914.1" cy="506.5" r="14" fill="none" stroke="#ffcc33" stroke-width="3"/><text x="650.0" y="222.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="start">ribbon cable, X IN to G_F</text>
    <path d="M267.7 692.5 L267.7 760.0 L743.9 760.0 L743.9 582.0" fill="none" stroke="#0d0f12" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="M267.7 692.5 L267.7 760.0 L743.9 760.0 L743.9 582.0" fill="none" stroke="#ff9f43" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="743.9" cy="566.0" r="14" fill="none" stroke="#ff9f43" stroke-width="3"/><text x="440.0" y="752.0" font-size="12" font-weight="700" fill="#ff9f43" text-anchor="start">5V OUT → Prime 5V IN (always on)</text>
    <path d="M367.7 692.5 L367.7 790.0 L911.2 790.0 L911.2 693.4" fill="none" stroke="#0d0f12" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="M367.7 692.5 L367.7 790.0 L911.2 790.0 L911.2 693.4" fill="none" stroke="#ffcc33" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="911.2" cy="671.4" r="16" fill="none" stroke="#ffcc33" stroke-width="3"/><text x="440.0" y="782.0" font-size="12" font-weight="700" fill="#ffcc33" text-anchor="start">MAIN OUT → VFET IN (heaters, fans)</text>
    <path d="M467.5 692.5 L467.5 820.0 L1190.0 820.0 L1190.0 475.7 L1137.8 475.7" fill="none" stroke="#0d0f12" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="M467.5 692.5 L467.5 820.0 L1190.0 820.0 L1190.0 475.7 L1137.8 475.7" fill="none" stroke="#ffcc33" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="1115.8" cy="475.7" r="18" fill="none" stroke="#ffcc33" stroke-width="3"/><text x="440.0" y="812.0" font-size="12" font-weight="700" fill="#ffcc33" text-anchor="start">MAIN XT30 → VMOT (motors)</text>
    <path d="M120.0 710.0 L120.0 850.0" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><path d="M120.0 710.0 L120.0 850.0" fill="none" stroke="#3a3f47" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><text x="134.0" y="846.0" font-size="12" font-weight="700" fill="#ff5252" text-anchor="start">mains cord, IEC C13 plug</text>
    <text x="1160.0" y="238.0" font-size="15" font-weight="700" fill="#eaeaea" text-anchor="end">Smoothieboard V2 Prime</text>
  </svg>
  </div>
  <figcaption>A complete machine supply. The controller stays powered from <b>5V OUT</b>; <b>M80</b> switches the motor and load supplies on, <b>M81</b> and a halt switch them off. The MAIN screw terminal and the MAIN XT30 are the same output and share its 5&nbsp;A limit, so this suits small machines: add up your motors, heaters and fans first. Each coloured line is a two-wire cable, positive to + and negative to &minus;.</figcaption>
</figure>

<ol class="xb-steps">
  <li class="xb-step">
    <h3>Unplug everything</h3>
    <p>Unplug the mains cord at the wall and at the board. If the supply was running, wait a few minutes for it to discharge before working on it.</p>
  </li>
  <li class="xb-step">
    <h3>Check the supply against the board</h3>
    <p>Hold the board over the supply's terminal strip and read both sets of labels. From the left: <b>L</b>, <b>N</b>, <b>PE</b> over the supply's mains and earth terminals, three <b>COM</b> over its negative outputs, three <b>+V</b> over its positive outputs.</p>
    <p class="xb-warn"><b>If the order does not match, stop.</b> This board does not fit that supply, and forcing it would put mains voltage on the DC outputs.</p>
  </li>
  <li class="xb-step">
    <h3>Check the two source selectors</h3>
    <p>For normal use each selector has its plug on the left and middle pins. That is <b>BUCK</b> and <b>5V</b> on the 5&nbsp;V selector, <b>PSU</b> and <b>MAIN</b> on the main selector (the pin names are printed on the underside). See <a href="#options">Options</a>.</p>
  </li>
  <li class="xb-step">
    <h3>Mount the board and fit the fuses</h3>
    <p>Fasten the board to the supply's nine terminals and to its four M3 mounting holes, then put a fuse in each holder. Leave all outputs empty for now.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the ribbon cable and add the configuration</h3>
    <p>Plug one end into the header labelled <b>G_F</b> on the Smoothieboard V2 Prime and the other into <b>X IN</b>. Follow the red edge of the cable and check that it goes to pin 1 at both ends. Then copy <a href="#config-onoff">example 1</a> below into the configuration file on the Smoothieboard's SD card.</p>
  </li>
  <li class="xb-step">
    <h3>Wire 5V OUT to the Prime's 5V IN</h3>
    <p>A two-wire cable from <b>5V OUT</b> (positive on the left) to the screw terminal printed <b>5V IN</b> on the Prime, positive to positive. The Prime then runs from this board whenever the cord is plugged in, and switches to its own regulator once the motor supply is on.</p>
  </li>
  <li class="xb-step">
    <h3>Close the enclosure, then plug in the mains cord</h3>
    <p>Arrange the status lights so you can see them with the enclosure closed. Keep it closed for this test.</p>
    <p class="xb-expect"><b>You should see:</b> <b>VIN</b> and <b>5V</b> lit, and the Smoothieboard starting. <b>EN</b> and <b>GOOD</b> stay dark: the main output is off.</p>
  </li>
  <li class="xb-step">
    <h3>Switch the main output on</h3>
    <p>Send from the console or as G-code:</p>
    <pre><code>M80</code></pre>
    <p class="xb-expect"><b>You should see:</b> <b>EN</b> lights, then <b>GOOD</b>. Send <code>M81</code> and both go out.</p>
    <p>If <b>EN</b> or <b>GOOD</b> stays dark, go to <a href="#troubleshooting">troubleshooting</a>.</p>
  </li>
  <li class="xb-step">
    <h3>Connect the machine</h3>
    <p>Send <code>M81</code>, unplug the mains cord, and only then wire the main outputs: the <b>XT30</b> to the Prime's motor input <b>VMOT</b>, and <b>MAIN OUT</b> to one of the Prime's two <b>VFET IN</b> XT30s, which feed its heater and fan outputs. Follow <a href="#outputs">Using the outputs</a>.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

Smoothieware V2 has no module for power supplies. The enable pin is an ordinary output pin, and the part of the firmware that drives it is the [Switch module](/switch). The five set-ups below are what this board is used for; each lists its keys, all checked in the Smoothieware V2 source. Every example adds lines to the `[switch]` section of the configuration file; if the file already has one, add the lines to it instead of creating a second.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Switch machine power from G-code or the console</td><td><a href="/switch">Switch</a>, digital output</td><td><a href="#config-onoff">1. Power on and off</a></td></tr>
    <tr><td>Switch machine power with a button on the machine</td><td><a href="/switch">Switch</a>, with an input pin</td><td><a href="#config-button">2. Power button</a></td></tr>
    <tr><td>Switch machine power off when the hot end has cooled after a print</td><td><a href="/temperatureswitch">Temperature switch</a></td><td><a href="#config-autooff">3. Automatic power-off</a></td></tr>
    <tr><td>Run a fan or another load that follows machine power, through a chained board</td><td><a href="/switch">Switch</a>, the entry of example 1</td><td><a href="#config-fan">4. Fan on a chained MOSFET board</a></td></tr>
    <tr><td>Use the two spare lights as indicators</td><td><a href="/switch">Switch</a>, digital output</td><td><a href="#config-lights">5. Indicator lights</a></td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### 1. Power on and off (Switch module) {#config-onoff}

Wired as in [Get started](#get-started). One entry: an output pin, a command that turns it on and a command that turns it off.

```ini
[switch]
psu.enable            = true
psu.output_pin        = PB1        # G_F pin 3  ->  X IN pin 3, enable
psu.output_type       = digital    # plain on/off
psu.input_on_command  = M80
psu.input_off_command = M81
psu.startup_state     = false      # main output off when the board starts
psu.halt_set_to       = false      # main output off when the machine halts
```

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Command</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td><code>M80</code></td><td>Main output on</td></tr>
    <tr><td><code>M81</code></td><td>Main output off</td></tr>
    <tr><td><code>switch psu on</code></td><td>Main output on, from the console</td></tr>
    <tr><td><code>switch psu off</code></td><td>Main output off, from the console</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

- **`M80` and `M81` are our choice.** They are the customary G-codes for "power on" and "power off", and Smoothieware V2 does not use them for anything else. Any other free pair works.
- **The name `psu` is yours to change.** It is what the console command and the other examples use.
- **Do not add `!` to the pin.** The board switches on when the signal is high and its input is pulled low, so the main output is off while the controller starts.
- **`halt_set_to = false` cuts machine power on a halt.** That is the cautious choice. Everything on the main output loses power, and a halt is a firmware action, not an emergency stop. See the limits in [Using the outputs](#outputs).
- **`M80` waits its turn.** A switch command runs after the moves already queued have finished.

### 2. A power button (Switch module with an input pin) {#config-button}

A second Switch entry can watch a button and send `M80` and `M81` for you. The button needs an input pin on another header of the controller. Here a push button between pin 3 of header **G_C** and ground, wired through a [raw-pins screw-terminal breakout](/extensions/raw-pins-screw-terminal-breakout):

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Power button through a screw-terminal breakout">
  <svg viewBox="0 0 1200 880" role="img" aria-labelledby="xb-psu-button-t">
    <title id="xb-psu-button-t">Power button wiring. The board X IN goes by ribbon cable to header G_F of a Smoothieboard V2 Prime, as usual. A second ribbon cable goes from header G_C to the Y IN socket of a raw-pins screw-terminal breakout. A push button is wired between terminal P3 and terminal GND of that breakout.</title>
    <image href="/images/extensions/power-supply-connector-board/v25/power-supply-connector-board-diagram.png" x="14.2" y="34.8" width="624.0" height="465.0"/>
    <image href="/images/extensions/power-supply-connector-board/v25/equipment/smoothieboard-v2-prime-2660.png" x="690.0" y="20.0" width="470.0" height="470.0"/>
    <image href="/images/extensions/power-supply-connector-board/v25/equipment/raw-pins-screw-terminal-breakout.png" x="700.0" y="560.0" width="432.0" height="306.0"/>
    <path d="M629.0 328.0 L650.0 328.0 L650.0 276.5 L896.1 276.5" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><path d="M629.0 328.0 L650.0 328.0 L650.0 276.5 L896.1 276.5" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><circle cx="914.1" cy="276.5" r="14" fill="none" stroke="#ffcc33" stroke-width="3"/>
    <path d="M932.1 171.5 L1180.0 171.5 L1180.0 530.0 L795.6 530.0 L795.6 595.3" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><path d="M932.1 171.5 L1180.0 171.5 L1180.0 530.0 L795.6 530.0 L795.6 595.3" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><circle cx="914.1" cy="171.5" r="14" fill="none" stroke="#ffcc33" stroke-width="3"/>
    <image href="/images/extensions/power-supply-connector-board/v25/equipment/panel-push-button-generic.png" x="560.0" y="600.0" width="108.0" height="158.4"/>
    <path d="M592.4 749.4 L592.4 830.0 L833.0 830.0 L833.0 816.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M592.4 749.4 L592.4 830.0 L833.0 830.0 L833.0 816.4" fill="none" stroke="#5fb3ff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M635.6 749.4 L635.6 845.0 L1053.5 845.0 L1053.5 816.4" fill="none" stroke="#0d0f12" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M635.6 749.4 L635.6 845.0 L1053.5 845.0 L1053.5 816.4" fill="none" stroke="#5a5f66" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    <text x="690.0" y="512.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="start">G_C → screw-terminal breakout (Y IN)</text>
    <text x="554.0" y="590.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="start">Push button</text>
    <text x="20.0" y="30.0" font-size="14" font-weight="700" fill="#eaeaea" text-anchor="start">Power supply connector board</text>
  </svg>
  </div>
  <figcaption>A power button. Header <b>G_C</b> reaches a push button through a <a href="/extensions/raw-pins-screw-terminal-breakout">raw-pins screw-terminal breakout</a>: one wire to <b>P3</b> (pin 3, <code>PD14</code>), the other to <b>GND</b>. The ribbon from <b>G_F</b> to <b>X IN</b> stays as in the overview.</figcaption>
</figure>
{:/nomarkdown}

```ini
[switch]
powerbutton.enable             = true
powerbutton.input_pin          = PD14!^   # G_C pin 3; the button connects it to ground
powerbutton.input_pin_behavior = toggle   # each press changes the state
powerbutton.output_on_command  = M80      # main output on
powerbutton.output_off_command = M81      # main output off
```

Keep the `psu` entry of example 1: the button only sends its commands. The pin is checked fifty times a second, so a very short press can be missed. This button asks the firmware to switch; it is not an emergency stop and does nothing when the controller has no power or has stopped responding.

### 3. Automatic power-off after a print (Temperature switch module) {#config-autooff}

The [Temperature switch module](/temperatureswitch) can turn the `psu` switch of example 1 off by itself when the hot end has cooled, so the machine switches off after the last print of the day. Wiring as in [Get started](#get-started); this section goes in the same file as example 1.

```ini
[temperature switch]
psuoff.enable          = true
psuoff.designator      = T          # watch the hot end
psuoff.switch          = psu        # the Switch entry of example 1
psuoff.threshold_temp  = 50         # degrees C
psuoff.trigger         = falling    # act when it cools below 50, and switch psu off
psuoff.arm_mcode       = 1100       # armed with M1100 S1
```

Put `M1100 S1` at the end of the G-code of a job (in your slicer's end G-code). From then on, the first time the hot end falls below 50&nbsp;°C, the module switches `psu` off and disarms itself, so the next `M80` starts a normal session. `M1100` has no other use in Smoothieware V2. The hot end must have been above 50&nbsp;°C when the job ended.

### 4. A fan on a chained MOSFET board (Switch module) {#config-fan}

X CHAIN passes every pin on in the same position, so a [small MOSFET advanced output](/extensions/single-channel-small-mosfet-advanced-output) plugged into it finds its command on its pin 3: the enable signal of this board, `PB1`. The MOSFET board then switches together with the main output, and its supply comes from the main output too. Use it for an enclosure fan, a work light or an exhaust that should run whenever the machine power is on.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="A fan on a chained small MOSFET board">
  <svg viewBox="0 0 1200 900" role="img" aria-labelledby="xb-psu-fan-t">
    <title id="xb-psu-fan-t">Chaining a small MOSFET board. A ribbon cable runs from X CHAIN of the power supply connector board, under the board, to Y IN of a small MOSFET advanced output board. The MAIN XT30 of the power supply connector board feeds the supply XT30 of the MOSFET board, and the MOSFET board load XT30 goes to a fan.</title>
    <image href="/images/extensions/power-supply-connector-board/v25/power-supply-connector-board-diagram.png" x="14.2" y="34.8" width="624.0" height="465.0"/>
    <image href="/images/extensions/single-channel-small-mosfet-advanced-output/v31/single-channel-small-mosfet-advanced-output-diagram.png" x="690.0" y="120.0" width="460.0" height="460.0"/>
    <image href="/images/extensions/power-supply-connector-board/v25/equipment/dc-axial-fan-generic.png" x="930.0" y="640.0" width="249.6" height="218.4"/>
    <path d="M248.0 355.0 L248.0 517.0 L650.0 517.0 L650.0 70.0 L890.1 70.0 L890.1 141.3" fill="none" stroke="#0d0f12" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><path d="M248.0 355.0 L248.0 517.0 L650.0 517.0 L650.0 70.0 L890.1 70.0 L890.1 141.3" fill="none" stroke="#a3a3a3" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><circle cx="890.1" cy="157.3" r="14" fill="none" stroke="#ffcc33" stroke-width="3"/>
    <path d="M539.0 475.0 L539.0 800.0 L668.0 800.0 L668.0 375.8 L734.2 375.8" fill="none" stroke="#0d0f12" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="M539.0 475.0 L539.0 800.0 L668.0 800.0 L668.0 375.8 L734.2 375.8" fill="none" stroke="#ffcc33" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="756.2" cy="375.8" r="18" fill="none" stroke="#ffcc33" stroke-width="3"/>
    <path d="M1104.8 375.8 L1180.0 375.8 L1180.0 620.0 L900.0 620.0 L900.0 819.4 L935.2 819.4" fill="none" stroke="#0d0f12" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="M1104.8 375.8 L1180.0 375.8 L1180.0 620.0 L900.0 620.0 L900.0 819.4 L935.2 819.4" fill="none" stroke="#5fb3ff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="1082.8" cy="375.8" r="18" fill="none" stroke="#5fb3ff" stroke-width="3"/>
    <text x="690.0" y="106.0" font-size="14" font-weight="700" fill="#eaeaea" text-anchor="start">Small MOSFET advanced output</text><text x="930.0" y="870.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="start">12 or 24 V fan</text>
    <text x="20.0" y="30.0" font-size="14" font-weight="700" fill="#eaeaea" text-anchor="start">Power supply connector board</text><text x="660.0" y="62.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="start">ribbon cable, X CHAIN to Y IN</text>
    <text x="530.0" y="790.0" font-size="12" font-weight="700" fill="#ffcc33" text-anchor="end">MAIN XT30 → supply XT30</text>
  </svg>
  </div>
  <figcaption>A fan that runs whenever the main output is on. X CHAIN pin 3 carries X IN pin 3, the enable signal (<code>PB1</code>), which is the command pin of the <a href="/extensions/single-channel-small-mosfet-advanced-output">small MOSFET advanced output</a>. Its supply comes from the main output as well, so <code>M80</code> starts the fan and <code>M81</code> stops it.</figcaption>
</figure>
{:/nomarkdown}

No new section is needed: the `psu` entry of example 1 drives both boards. For reference, this is the entry that now also commands the fan:

```ini
[switch]
psu.enable            = true
psu.output_pin        = PB1        # G_F pin 3 -> X IN pin 3 -> X CHAIN pin 3 -> MOSFET board command
psu.output_type       = digital
psu.input_on_command  = M80        # main output and fan on
psu.input_off_command = M81        # main output and fan off
psu.startup_state     = false
psu.halt_set_to       = false
```

Do not add a second Switch entry on `PB1`: two entries on one pin fight each other. If the chained board must not follow the enable signal, cut chain link SJ3 (see [Releasing a pin](#chaining)); the board then gets nothing on its pin 3. A fan with its own command, independent of machine power, needs a board on a header of its own, for example [G_C](/smoothieboard-v2-prime). Plain on and off only: none of the G_F pins has hardware PWM.

### 5. Two indicator lights (Switch module) {#config-lights}

Pins 4 and 5 of X IN light the **GPIO4** and **GPIO5** LEDs. With nothing on X CHAIN, give each a Switch entry to use them as indicators:

```ini
[switch]
light4.enable            = true
light4.output_pin        = PJ4        # G_F pin 4  ->  X IN pin 4, GPIO4 LED
light4.output_type       = digital
light4.input_on_command  = M64
light4.input_off_command = M65
light4.subcode           = 4          # M64.4 on, M65.4 off

light5.enable            = true
light5.output_pin        = PA4        # G_F pin 5  ->  X IN pin 5, GPIO5 LED
light5.output_type       = digital
light5.input_on_command  = M64
light5.input_off_command = M65
light5.subcode           = 5          # M64.5 on, M65.5 off
```

A board on [X CHAIN](#chaining) receives these two pins on its pins 4 and 5 too, unless their chain links are cut. Check that it does not use them for something else.

## Using the outputs {#outputs}

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Unplug the mains cord before you touch any wire on this board.</strong> Switching the main output off with <code>M81</code> does not make the board safe: mains is still on its left side, and 5V OUT is still live.
</sl-alert>

1. **Mind the polarity.** The screw terminals have positive on the left (triangle mark), the XT30 has positive on the right (printed **+**), seen as in the tour.
2. **The main connectors share one budget.** MAIN OUT and the XT30 are the same output. The figure for all of them together is 5&nbsp;A. A Smoothieboard V2 Prime with its motors on the XT30 and heaters on MAIN OUT suits a small machine only: add up your loads first, start well below 5&nbsp;A, and feel for heat at the breaker chip and the connectors.
3. **5V OUT is always on.** Use it for the controller and for things that must stay alive while the machine power is off. The converter module is rated 1&nbsp;A by its maker.
4. **Size the wire and add a fuse for each circuit.** The board's breaker limits the main output as a whole; it does not protect a thin wire that branches off to one device. Give each branch wire that is rated for its current, and its own fuse rated for that wire. Tighten each screw and pull on the wire to check it holds.
5. **The controller needs power that is not switched.** The main output is off until the controller commands it on, so the controller's logic cannot run from the main output alone. Use 5V OUT, as in [Get started](#get-started), or a separate supply.
6. **Keep protective earth continuous.** The board passes earth from the inlet to the supply's earth terminal and nowhere else. Your enclosure and machine frame need their own earth connection.
7. **Test.** Close the enclosure, plug in, send `M80`, and check that your machine has power and that **GOOD** is lit. Send `M81` and check that it loses power.

### What the LEDs tell you {#leds}

One column per light, from left to right as they sit on the board:

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <thead><tr><th>Light</th><th><span class="xb-led xb-led-unknown"></span>VIN</th><th><span class="xb-led xb-led-unknown"></span>5V</th><th><span class="xb-led xb-led-unknown"></span>EN</th><th><span class="xb-led xb-led-unknown"></span>GOOD</th><th><span class="xb-led xb-led-unknown"></span>FAULT</th><th><span class="xb-led xb-led-unknown"></span>GPIO4</th><th><span class="xb-led xb-led-unknown"></span>GPIO5</th><th><span class="xb-led xb-led-unknown"></span>HOST FAULT</th><th><span class="xb-led xb-led-red"></span>Underside</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Status row, first from the left</td><td>Status row, second</td><td>Status row, third</td><td>Status row, fourth</td><td>Status row, fifth</td><td>Status row, sixth</td><td>Status row, seventh</td><td>Alone, upper right</td><td>Underside, right half</td></tr>
    <tr><td>Lit means</td><td>The supply is delivering DC and the input protection of the 5&nbsp;V path is passing it.</td><td>The always-on 5&nbsp;V output has voltage.</td><td>The controller commands the main output on.</td><td>The main output has risen above about 4.2&nbsp;V (calculated). It shows that the output is on, not that its voltage is correct.</td><td>The breaker of the main output reports a fault.</td><td>X IN pin 4 is high.</td><td>X IN pin 5 is high.</td><td>Over about 0.43&nbsp;A drawn from the controller's 5&nbsp;V.</td><td>The input protection of the 5&nbsp;V path reports a fault.</td></tr>
    <tr><td>Dark means</td><td>No DC from the supply, or outside the 5&nbsp;V path's window.</td><td>No 5&nbsp;V: every light except VIN and the underside one is dark too.</td><td>Main output commanded off.</td><td>Main output off or tripped.</td><td>No fault reported.</td><td>Pin low.</td><td>Pin low.</td><td>No overload.</td><td>No fault reported.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

A grey dot marks a light whose colour the parts list does not specify; the one on the underside is red. All LEDs except VIN and the underside one run from the 5&nbsp;V output. A dark LED is never proof that a wire is safe to touch.

Three things this board does not do, and what to do about them:

- **It is not an emergency stop.** The main output is switched by a chip on a firmware command. A chip can fail short and firmware can hang. A machine that can hurt someone needs a hardware emergency stop that cuts power without the controller.
- **It does not switch the mains.** `M81` leaves the power supply running and the mains side live. Only pulling the cord removes mains.
- **It does not report back.** The firmware cannot see GOOD or FAULT. If the breaker trips, the controller carries on as if power were present.

## How it works {#how-it-works}

**Mains path.** The inlet's two current-carrying pins each pass through a fuse holder to the supply's L and N terminals. Both conductors are fused, so the protection does not depend on which way round a plug sits in the wall. Protective earth runs unfused on a wide track of its own to the supply's earth terminal. Nothing on the board runs from mains.

**Always-on 5&nbsp;V.** The supply's positive output first passes a [TPS26600](/images/extensions/power-supply-connector-board/datasheets/tps2660.pdf) input-protection chip that lets power through only inside its voltage window, then a small [TRACO TSR 1-4850WI](/images/extensions/power-supply-connector-board/datasheets/traco-tsr1wi.pdf) converter module that makes 5&nbsp;V. The 5&nbsp;V selector connects the converter to 5V OUT and the board's status lights.

**Switched main output.** The supply's positive output also goes, through the main selector, to an electronic breaker, a [TPS26630](/images/extensions/power-supply-connector-board/datasheets/tps2663.pdf): a chip that measures current and voltage and controls the path to the main connectors. It conducts only while the enable signal from the controller is high, the voltage is inside its window and the current is below its limit. After a fault it switches off and then tries again by itself. A [CSD19531Q5A](/images/extensions/power-supply-connector-board/datasheets/csd19531q5a.pdf) transistor in front of it, driven by the breaker, stops current from flowing backwards from the output into the supply, and a diode across the output takes the voltage spike of an inductive load being switched off.

**Enable input.** A resistor pulls the enable line low. With the ribbon cable unplugged or the controller unpowered, the main output is off.

**Controller 5&nbsp;V (HOST).** The controller's 5&nbsp;V from X IN pin 2 passes an [LM66100](/images/extensions/power-supply-connector-board/datasheets/lm66100.pdf) ideal diode, so this board never feeds the controller's 5&nbsp;V, and a [TPS2553](/images/extensions/power-supply-connector-board/datasheets/tps2553.pdf) current limiter set to about 0.43&nbsp;A. It reaches the outputs only when a selector is set to HOST.

**X CHAIN.** Each of the ten pins of X IN continues to the same pin of X CHAIN through a small solder link on the underside. A board plugged into X CHAIN sees exactly what this board sees, including the enable signal on pin 3. See [Chaining](#chaining).

## Options {#options}

### Source selectors

The two three-pin headers in the upper middle of the board are the source selectors. The middle pin is the board's rail; a plug joining it to the pin on its left or on its right chooses what feeds the rail. The pin names are printed on the underside: **BUCK**, **5V**, **HOST** behind the 5&nbsp;V selector and **PSU**, **MAIN**, **HOST** behind the main selector.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Selector</th><th>Join</th><th>Result</th></tr></thead>
  <tbody>
    <tr><td rowspan="2"><b>5&nbsp;V source</b>, left</td><td>BUCK and 5V (left and middle)</td><td>Normal use. The 5&nbsp;V output comes from the on-board converter.</td></tr>
    <tr><td>5V and HOST (middle and right)</td><td>The 5&nbsp;V output comes from the controller's 5&nbsp;V pin, limited to about 0.43&nbsp;A (calculated). For testing without the power supply.</td></tr>
    <tr><td rowspan="2"><b>Main source</b>, right</td><td>PSU and MAIN (left and middle)</td><td>Normal use. The main output is the supply's voltage.</td></tr>
    <tr><td>MAIN and HOST (middle and right)</td><td>The main output is the controller's 5&nbsp;V, through the same 0.43&nbsp;A limit. For checking the enable signal and the LEDs on the bench.</td></tr>
  </tbody>
</table></div>

<div class="xb-jumpers">
  <div class="xb-jumper">
    <b>5 V source</b>
    <svg viewBox="0 0 230 86" role="img" aria-label="Three pins printed BUCK, 5V and HOST; the left and middle pins are joined.">
      <rect x="27" y="17" width="106" height="30" rx="6" fill="none" stroke="#4be07f" stroke-width="2"/>
      <g fill="#e0b84a" stroke="#6b5310"><circle cx="45" cy="32" r="9"/><circle cx="115" cy="32" r="9"/><circle cx="185" cy="32" r="9"/></g>
      <g font-size="12" fill="#eaeaea" text-anchor="middle"><text x="45" y="74">BUCK</text><text x="115" y="74">5V</text><text x="185" y="74">HOST</text></g>
    </svg>
    <span>Left and middle joined (outlined): normal use, 5&nbsp;V from the on-board converter. Middle and right joined: 5&nbsp;V from the controller.</span>
  </div>
  <div class="xb-jumper">
    <b>Main source</b>
    <svg viewBox="0 0 230 86" role="img" aria-label="Three pins printed PSU, MAIN and HOST; the left and middle pins are joined.">
      <rect x="27" y="17" width="106" height="30" rx="6" fill="none" stroke="#4be07f" stroke-width="2"/>
      <g fill="#e0b84a" stroke="#6b5310"><circle cx="45" cy="32" r="9"/><circle cx="115" cy="32" r="9"/><circle cx="185" cy="32" r="9"/></g>
      <g font-size="12" fill="#eaeaea" text-anchor="middle"><text x="45" y="74">PSU</text><text x="115" y="74">MAIN</text><text x="185" y="74">HOST</text></g>
    </svg>
    <span>Left and middle joined (outlined): normal use, the main output is the supply's voltage. Middle and right joined: bench test from the controller's 5&nbsp;V.</span>
  </div>
</div>
{:/nomarkdown}

With no plug on a selector, its rail has no source: no 5&nbsp;V output without the 5&nbsp;V selector, no main output without the main selector. Never join all three pins.

### Chain links

Ten solder links on the underside, below the status lights, decide which pins reach the next board, one link per pin (SJ1 for pin 1 to SJ10 for pin 10). See [Chaining](#chaining).

### LED links

Each of the eight top-side LEDs has a small solder link beside it on the top side, delivered joined. Cut the link to disable that LED. The LED on the underside has one too, on the underside near the right edge, above X IN.

### Supply contacts

Each of the nine positions on the top edge carries two alternative footprints: a metal fork that is clamped under the supply's terminal screw, or a socket that slides onto a flat blade fixed under that screw.

### Test pads

The underside has three pairs of small pads: the 5&nbsp;V output, the main output and the protected controller 5&nbsp;V, each with a ground pad beside it. They are low-voltage points, but they sit on a board that carries mains. The board prints the rule beside them: **LV ONLY - ISOLATE MAINS BEFORE PROBING**.

## Chaining {#chaining}

**X CHAIN**, on the left of the low-voltage area, passes the controller's port on to a second board with another ribbon cable. All ten pins leave X CHAIN in the same position as they arrive on X IN, so the next board sees the controller's port exactly as this board sees it, including the enable signal on pin 3. Two rules: two boards never drive the same pin, and a pin used here (pin 3, and pins 4 and 5 if you use the indicator lights of example 5) is used the same way by the next board unless you cut its link.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-psu" board="Power supply connector board" in_label="X IN" chain_label="X CHAIN" lane1="pins 1, 2 and 10: power and ground" s1="closed" lane2="pin 3: the enable signal, also used here" s2="closed" lane3="pins 4 to 9: passed on" s3="closed" caption="All ten links are delivered closed. Each pin leaves X CHAIN in the same position." %}

<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Pin map from X IN to X CHAIN">
  <svg viewBox="0 0 1000 420" role="img" aria-labelledby="xb-psu-chainmap-t">
    <title id="xb-psu-chainmap-t">Pin map from X IN to X CHAIN. Each of the ten pins goes straight across to the same pin number through its own solder link, SJ1 to SJ10. Pin 3, the enable signal, and pins 4 and 5, the two indicator lights, are also used by this board on the way.</title>
    <text x="150.0" y="40.0" font-size="15" font-weight="700" fill="#ffcc33" text-anchor="middle">X IN</text>
    <text x="690.0" y="40.0" font-size="15" font-weight="700" fill="#ffcc33" text-anchor="middle">X CHAIN</text>
    <text x="420.0" y="40.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="middle">solder link (underside)</text>
    <rect x="130" y="58" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="150.0" y="75.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">1</text>
    <text x="120.0" y="75.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="end">3.3 V</text>
    <rect x="670" y="58" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="690.0" y="75.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">1</text>
    <path d="M170 70H385 M455 70H670" fill="none" stroke="#939393" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="385" y="62" width="16" height="16" rx="2"/><rect x="439" y="62" width="16" height="16" rx="2"/></g><rect x="401" y="67" width="38" height="6" fill="#e0b84a"/><text x="420.0" y="58.0" font-size="10" font-weight="400" fill="#b3b3b3" text-anchor="middle">SJ1</text>
    <text x="720.0" y="75.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="start">passed on</text>
    <rect x="130" y="92" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="150.0" y="109.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">2</text>
    <text x="120.0" y="109.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="end">5 V</text>
    <rect x="670" y="92" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="690.0" y="109.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">2</text>
    <path d="M170 104H385 M455 104H670" fill="none" stroke="#939393" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="385" y="96" width="16" height="16" rx="2"/><rect x="439" y="96" width="16" height="16" rx="2"/></g><rect x="401" y="101" width="38" height="6" fill="#e0b84a"/><text x="420.0" y="92.0" font-size="10" font-weight="400" fill="#b3b3b3" text-anchor="middle">SJ2</text>
    <text x="720.0" y="109.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="start">passed on</text>
    <rect x="130" y="126" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="150.0" y="143.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">3</text>
    <text x="120.0" y="143.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="end">ENABLE · PB1</text>
    <rect x="670" y="126" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="690.0" y="143.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">3</text>
    <path d="M170 138H385 M455 138H670" fill="none" stroke="#4be07f" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="385" y="130" width="16" height="16" rx="2"/><rect x="439" y="130" width="16" height="16" rx="2"/></g><rect x="401" y="135" width="38" height="6" fill="#e0b84a"/><text x="420.0" y="126.0" font-size="10" font-weight="400" fill="#b3b3b3" text-anchor="middle">SJ3</text>
    <circle cx="230" cy="138" r="5" fill="#4be07f"/><text x="720.0" y="143.0" font-size="12" font-weight="700" fill="#4be07f" text-anchor="start">also switches the main output here</text>
    <rect x="130" y="160" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="150.0" y="177.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">4</text>
    <text x="120.0" y="177.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="end">GPIO4 · PJ4</text>
    <rect x="670" y="160" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="690.0" y="177.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">4</text>
    <path d="M170 172H385 M455 172H670" fill="none" stroke="#4be07f" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="385" y="164" width="16" height="16" rx="2"/><rect x="439" y="164" width="16" height="16" rx="2"/></g><rect x="401" y="169" width="38" height="6" fill="#e0b84a"/><text x="420.0" y="160.0" font-size="10" font-weight="400" fill="#b3b3b3" text-anchor="middle">SJ4</text>
    <circle cx="230" cy="172" r="5" fill="#4be07f"/><text x="720.0" y="177.0" font-size="12" font-weight="700" fill="#4be07f" text-anchor="start">also lights GPIO4 here</text>
    <rect x="130" y="194" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="150.0" y="211.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">5</text>
    <text x="120.0" y="211.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="end">GPIO5 · PA4</text>
    <rect x="670" y="194" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="690.0" y="211.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">5</text>
    <path d="M170 206H385 M455 206H670" fill="none" stroke="#4be07f" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="385" y="198" width="16" height="16" rx="2"/><rect x="439" y="198" width="16" height="16" rx="2"/></g><rect x="401" y="203" width="38" height="6" fill="#e0b84a"/><text x="420.0" y="194.0" font-size="10" font-weight="400" fill="#b3b3b3" text-anchor="middle">SJ5</text>
    <circle cx="230" cy="206" r="5" fill="#4be07f"/><text x="720.0" y="211.0" font-size="12" font-weight="700" fill="#4be07f" text-anchor="start">also lights GPIO5 here</text>
    <rect x="130" y="228" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="150.0" y="245.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">6</text>
    <text x="120.0" y="245.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="end">PG0</text>
    <rect x="670" y="228" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="690.0" y="245.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">6</text>
    <path d="M170 240H385 M455 240H670" fill="none" stroke="#939393" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="385" y="232" width="16" height="16" rx="2"/><rect x="439" y="232" width="16" height="16" rx="2"/></g><rect x="401" y="237" width="38" height="6" fill="#e0b84a"/><text x="420.0" y="228.0" font-size="10" font-weight="400" fill="#b3b3b3" text-anchor="middle">SJ6</text>
    <text x="720.0" y="245.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="start">passed on</text>
    <rect x="130" y="262" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="150.0" y="279.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">7</text>
    <text x="120.0" y="279.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="end">PJ3</text>
    <rect x="670" y="262" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="690.0" y="279.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">7</text>
    <path d="M170 274H385 M455 274H670" fill="none" stroke="#939393" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="385" y="266" width="16" height="16" rx="2"/><rect x="439" y="266" width="16" height="16" rx="2"/></g><rect x="401" y="271" width="38" height="6" fill="#e0b84a"/><text x="420.0" y="262.0" font-size="10" font-weight="400" fill="#b3b3b3" text-anchor="middle">SJ7</text>
    <text x="720.0" y="279.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="start">passed on</text>
    <rect x="130" y="296" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="150.0" y="313.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">8</text>
    <text x="120.0" y="313.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="end">PG1</text>
    <rect x="670" y="296" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="690.0" y="313.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">8</text>
    <path d="M170 308H385 M455 308H670" fill="none" stroke="#939393" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="385" y="300" width="16" height="16" rx="2"/><rect x="439" y="300" width="16" height="16" rx="2"/></g><rect x="401" y="305" width="38" height="6" fill="#e0b84a"/><text x="420.0" y="296.0" font-size="10" font-weight="400" fill="#b3b3b3" text-anchor="middle">SJ8</text>
    <text x="720.0" y="313.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="start">passed on</text>
    <rect x="130" y="330" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="150.0" y="347.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">9</text>
    <text x="120.0" y="347.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="end">PJ2</text>
    <rect x="670" y="330" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="690.0" y="347.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">9</text>
    <path d="M170 342H385 M455 342H670" fill="none" stroke="#939393" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="385" y="334" width="16" height="16" rx="2"/><rect x="439" y="334" width="16" height="16" rx="2"/></g><rect x="401" y="339" width="38" height="6" fill="#e0b84a"/><text x="420.0" y="330.0" font-size="10" font-weight="400" fill="#b3b3b3" text-anchor="middle">SJ9</text>
    <text x="720.0" y="347.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="start">passed on</text>
    <rect x="130" y="364" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="150.0" y="381.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">10</text>
    <text x="120.0" y="381.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="end">GND</text>
    <rect x="670" y="364" width="40" height="24" rx="4" fill="#0d0f12" stroke="#939393"/><text x="690.0" y="381.0" font-size="13" font-weight="700" fill="#eaeaea" text-anchor="middle">10</text>
    <path d="M170 376H385 M455 376H670" fill="none" stroke="#939393" stroke-width="3"/><g fill="#e0b84a" stroke="#6b5310"><rect x="385" y="368" width="16" height="16" rx="2"/><rect x="439" y="368" width="16" height="16" rx="2"/></g><rect x="401" y="373" width="38" height="6" fill="#e0b84a"/><text x="420.0" y="364.0" font-size="10" font-weight="400" fill="#b3b3b3" text-anchor="middle">SJ10</text>
    <text x="720.0" y="381.0" font-size="12" font-weight="400" fill="#b3b3b3" text-anchor="start">passed on</text>
  </svg>
  </div>
  <figcaption>How the pins pass (pin names for a ribbon from header G_F). The next board sees every pin in the same position, including the enable signal on pin 3. Green: also used by this board. All ten links are delivered closed; cut one to keep that pin from the next board.</figcaption>
</figure>
{:/nomarkdown}

### X CHAIN pins

X CHAIN has the same layout as X IN (see the [pin positions](#pinout) drawing), with pin 1 at the bottom of the right-hand column.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>X CHAIN pin</th><th>Carries</th><th>Comes from</th><th>Through link</th><th>Does this board use it too?</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>X IN pin 1, the controller's 3.3&nbsp;V</td><td>SJ1</td><td>No</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>X IN pin 2, the controller's 5&nbsp;V</td><td>SJ2</td><td>Only when a source selector is set to HOST</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">ENABLE</span></td><td>X IN pin 3, <code>PB1</code> on header G_F</td><td>SJ3</td><td>Yes: high switches the main output on</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-stat">GPIO4</span></td><td>X IN pin 4, <code>PJ4</code></td><td>SJ4</td><td>Lights the GPIO4 LED</td></tr>
    <tr><td>5</td><td><span class="xb-pill xb-p-stat">GPIO5</span></td><td>X IN pin 5, <code>PA4</code></td><td>SJ5</td><td>Lights the GPIO5 LED</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-c">Free</span></td><td>X IN pin 6, <code>PG0</code></td><td>SJ6</td><td>No</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-c">Free</span></td><td>X IN pin 7, <code>PJ3</code></td><td>SJ7</td><td>No</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-c">Free</span></td><td>X IN pin 8, <code>PG1</code></td><td>SJ8</td><td>No</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-c">Free</span></td><td>X IN pin 9, <code>PJ2</code></td><td>SJ9</td><td>No</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>X IN pin 10, ground</td><td>SJ10</td><td>Yes: joined to the supply's negative output</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

What the next board gets: plain digital pins only. On G_F none of the forwarded pins has a PWM, analog or bus function, so a board that expects PWM on one of its pins (for fan speed or laser power) gets on and off only. Its pin 3 is this board's enable signal, so a board that uses pin 3 as its main command switches together with the main output.

Two practical chains:

- **A load that follows machine power.** [Example 4](#config-fan): a small MOSFET advanced output on X CHAIN takes its command on pin 3, the enable signal, and runs its fan whenever the main output is on.
- **A second board on the free pins.** A board that uses pins 6 to 9 only works as if it were plugged into the controller directly; cut SJ3 so that it does not see the enable signal if its pin 3 has a function.

**Releasing a pin.** All ten links are delivered joined. Cut a link to stop that pin from reaching the next board, for example SJ3 if the next board must not see this board's enable signal. Check what the next board does with every pin before you connect it, in particular pins 1 and 2: they carry the controller's 3.3&nbsp;V and 5&nbsp;V, and whatever the next board draws from them comes from the controller.

## Troubleshooting {#troubleshooting}

Unplug the mains cord before every check that involves touching the board.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>When you see</th><th>It means</th><th>Do this</th></tr></thead>
  <tbody>
    <tr><td>No LED at all with the cord plugged in</td><td>The supply is not running, or it has no path to the board.</td><td>Unplug. Check both fuses, the cord, and that all nine contacts are tight on the supply's terminals.</td></tr>
    <tr><td>VIN dark, the red light on the underside lit</td><td>The supply's voltage is outside the window of the 5&nbsp;V path, about 10.8 to 28.6&nbsp;V (calculated), or the 5&nbsp;V path is overloaded.</td><td>Unplug. Disconnect 5V OUT and try again. Measure the supply's output voltage on its own.</td></tr>
    <tr><td>VIN lit, 5V dark</td><td>The 5&nbsp;V rail has no source.</td><td>Check that the 5&nbsp;V selector joins BUCK and 5V.</td></tr>
    <tr><td>The Smoothieboard does not start, 5V lit</td><td>The cable from 5V OUT to the Prime's 5V IN is missing or reversed.</td><td>Unplug. Check the cable: left screw of 5V OUT to the positive screw of 5V IN.</td></tr>
    <tr><td>EN stays dark on <code>M80</code></td><td>The command does not reach the board.</td><td>Check the ribbon cable and its direction, then the <code>[switch]</code> lines and that the Smoothieboard was restarted after editing.</td></tr>
    <tr><td>EN lit, GOOD dark</td><td>The breaker has nothing to switch, or it is refusing to switch on.</td><td>Check that the main selector joins PSU and MAIN. If it does, see the FAULT row below.</td></tr>
    <tr><td>FAULT lit while the output is commanded on, or the machine's power comes and goes</td><td>The breaker tripped and is retrying: too much current, a short circuit, or a supply voltage above about 31&nbsp;V (calculated).</td><td>Send <code>M81</code> and unplug. Disconnect the outputs and find the overload before trying again.</td></tr>
    <tr><td>HOST FAULT lit</td><td>A selector is set to HOST and more than about 0.43&nbsp;A is drawn from the controller's 5&nbsp;V.</td><td>Set the selectors back to normal use, or reduce what is connected.</td></tr>
    <tr><td>The machine switches off by itself after a job</td><td>The automatic power-off of example 3 did its job.</td><td>Send <code>M80</code>. Remove <code>M1100 S1</code> from the end G-code if you do not want it.</td></tr>
    <tr><td>The main output is on without <code>M80</code></td><td>The enable line is held high, or the breaker has failed.</td><td>Unplug the ribbon cable. If the output stays on, stop using the board.</td></tr>
    <tr><td>A fuse blows as soon as the cord is plugged in</td><td>A short on the mains side or a fault in the supply.</td><td>Do not fit a bigger fuse. Unplug and have the mains wiring checked.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/). Say the make and model of your power supply, what is connected to each output, and which LEDs are lit.

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/power-supply-connector-board/v25/psu-schematic.pdf">Schematic (PDF)</a></td><td>The circuit diagram, 7 pages</td></tr>
    <tr><td><a href="/images/extensions/power-supply-connector-board/v25/psu-bom.csv">Parts list (CSV)</a></td><td>Every component with its value and footprint. Fuses and selector plugs are not listed.</td></tr>
    <tr><td><a href="/images/extensions/power-supply-connector-board/v25/power-supply-connector-board-diagram.png">Top view (PNG)</a></td><td>The drawing used on this page, with a transparent background</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: datasheets {#datasheets}

The documents of the chips and parts that decide how the board behaves. Click a first page to open the full document.

{::nomarkdown}
<figure>
  <a href="/images/extensions/power-supply-connector-board/datasheets/tps2663.pdf"><img src="/images/extensions/power-supply-connector-board/datasheets/tps2663-page1.png" alt="First page of the datasheet: TPS2663x 60-V, 6-A power limiting, surge protection industrial eFuse (the main output breaker, TPS26630)" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/power-supply-connector-board/datasheets/tps2663.pdf">TPS2663x 60-V, 6-A power limiting, surge protection industrial eFuse (the main output breaker, TPS26630)</a> — Texas Instruments, 59 pages.</figcaption>
</figure>

<figure>
  <a href="/images/extensions/power-supply-connector-board/datasheets/tps2660.pdf"><img src="/images/extensions/power-supply-connector-board/datasheets/tps2660-page1.png" alt="First page of the datasheet: TPS2660x 60-V, 2-A industrial eFuse with integrated reverse input polarity protection (the 5 V path protection, TPS26600)" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/power-supply-connector-board/datasheets/tps2660.pdf">TPS2660x 60-V, 2-A industrial eFuse with integrated reverse input polarity protection (the 5 V path protection, TPS26600)</a> — Texas Instruments, 55 pages.</figcaption>
</figure>

<figure>
  <a href="/images/extensions/power-supply-connector-board/datasheets/traco-tsr1wi.pdf"><img src="/images/extensions/power-supply-connector-board/datasheets/traco-tsr1wi-page1.png" alt="First page of the datasheet: TSR 1WI series non-isolated DC/DC converter (the 5 V converter, TSR 1-4850WI)" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/power-supply-connector-board/datasheets/traco-tsr1wi.pdf">TSR 1WI series non-isolated DC/DC converter (the 5 V converter, TSR 1-4850WI)</a> — TRACO Power, 4 pages.</figcaption>
</figure>

<figure>
  <a href="/images/extensions/power-supply-connector-board/datasheets/csd19531q5a.pdf"><img src="/images/extensions/power-supply-connector-board/datasheets/csd19531q5a-page1.png" alt="First page of the datasheet: CSD19531Q5A 100-V N-channel NexFET power MOSFET (the reverse-blocking transistor)" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/power-supply-connector-board/datasheets/csd19531q5a.pdf">CSD19531Q5A 100-V N-channel NexFET power MOSFET (the reverse-blocking transistor)</a> — Texas Instruments, 13 pages.</figcaption>
</figure>

<figure>
  <a href="/images/extensions/power-supply-connector-board/datasheets/tps2553.pdf"><img src="/images/extensions/power-supply-connector-board/datasheets/tps2553-page1.png" alt="First page of the datasheet: TPS255xx precision adjustable current-limited power-distribution switches (the controller 5 V limiter, TPS2553)" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/power-supply-connector-board/datasheets/tps2553.pdf">TPS255xx precision adjustable current-limited power-distribution switches (the controller 5 V limiter, TPS2553)</a> — Texas Instruments, 44 pages.</figcaption>
</figure>

<figure>
  <a href="/images/extensions/power-supply-connector-board/datasheets/lm66100.pdf"><img src="/images/extensions/power-supply-connector-board/datasheets/lm66100-page1.png" alt="First page of the datasheet: LM66100 5.5-V, 1.5-A ideal diode with input polarity protection (the controller 5 V blocking diode)" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/power-supply-connector-board/datasheets/lm66100.pdf">LM66100 5.5-V, 1.5-A ideal diode with input polarity protection (the controller 5 V blocking diode)</a> — Texas Instruments, 23 pages.</figcaption>
</figure>

<figure>
  <a href="/images/extensions/power-supply-connector-board/datasheets/schurter-6130.pdf"><img src="/images/extensions/power-supply-connector-board/datasheets/schurter-6130-page1.png" alt="First page of the datasheet: 6130 IEC appliance inlet C14, snap-in, PCB terminals (the mains inlet)" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/power-supply-connector-board/datasheets/schurter-6130.pdf">6130 IEC appliance inlet C14, snap-in, PCB terminals (the mains inlet)</a> — Schurter, 3 pages.</figcaption>
</figure>

<figure>
  <a href="/images/extensions/power-supply-connector-board/datasheets/schurter-ogn.pdf"><img src="/images/extensions/power-supply-connector-board/datasheets/schurter-ogn-page1.png" alt="First page of the datasheet: OGN fuseholder, open design, 5 × 20 mm (the mains fuse holders)" loading="lazy" style="max-width:480px;width:100%;height:auto"></a>
  <figcaption><a href="/images/extensions/power-supply-connector-board/datasheets/schurter-ogn.pdf">OGN fuseholder, open design, 5 × 20 mm (the mains fuse holders)</a> — Schurter, 5 pages.</figcaption>
</figure>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

For drilling a mounting plate or designing an enclosure. Positions are hole centres, in millimetres, measured from the corner marked 0, 0 with the board seen from the component side. The supply's terminal screws hold the top edge; the four holes hold the rest.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-psu-mount-mount-t">
  <title id="xb-psu-mount-mount-t">Mounting drawing of the power supply connector board, component side: outline 102 by 72 millimetres with 4 mounting holes and 2 cable-tie holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="239.2" y="78.0" width="481.7" height="340.0" rx="4.7" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M239.2 56H720.8"/><path d="M239.2 50V62"/><path d="M720.8 50V62"/><path d="M746.8 78.0V418.0"/><path d="M740.8 78.0h12"/><path d="M740.8 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">102</text>
  <text x="758.8" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">72</text>
  <circle cx="239.2" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="227.2" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M181.2 104.0h30" fill="none"/><path d="M215.2 104.0l-8 -4v8z"/><path d="M181.2 104.0v30" fill="none"/><path d="M181.2 138.0l-4 -8h8z"/></g>
  <text x="219.2" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="177.2" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="413.9" cy="186.6" r="7.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M402.3 186.6h23.1M413.9 175.1v23.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="406.3" y="214.2" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  37.00, 23.00</text>
  <circle cx="697.2" cy="186.6" r="7.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M685.7 186.6h23.1M697.2 175.1v23.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="704.8" y="214.2" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  97.00, 23.00</text>
  <circle cx="413.9" cy="375.5" r="7.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M402.3 375.5h23.1M413.9 363.9v23.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="406.3" y="357.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  37.00, 63.00</text>
  <circle cx="697.2" cy="375.5" r="7.6" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M685.7 375.5h23.1M697.2 363.9v23.1" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="704.8" y="357.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  97.00, 63.00</text>
  <circle cx="678.3" cy="92.2" r="5.9" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <circle cx="701.9" cy="92.2" r="5.9" fill="#141920" stroke="#a9b4c2" stroke-width="1.5"/>
  <text x="664.4" y="96.2" text-anchor="end" font-size="12" fill="#a9b4c2">cable tie</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 102 × 72&nbsp;mm, corners rounded to a 1&nbsp;mm radius, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>

<div class="xb-tablewrap"><table>
  <thead><tr><th>Hole</th><th>X (mm)</th><th>Y (mm)</th><th>Diameter</th><th>Use</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>37.00</td><td>23.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>2</td><td>97.00</td><td>23.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>3</td><td>37.00</td><td>63.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>4</td><td>97.00</td><td>63.00</td><td>3.2&nbsp;mm, not plated</td><td>Mounting, M3 screw</td></tr>
    <tr><td>–</td><td>93.00</td><td>3.00</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
    <tr><td>–</td><td>98.00</td><td>3.00</td><td>2.5&nbsp;mm, not plated</td><td>Cable tie</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: electrical specifications {#electrical}

A dash means does not apply.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis and conditions</th></tr></thead>
  <tbody>
    <tr><td>Supply voltage</td><td>Top contacts +V and COM</td><td>12 V</td><td>—</td><td>24 V</td><td>Design target</td></tr>
    <tr><td>Voltage window of the 5 V path</td><td>+V input</td><td>≈ 10.8 V</td><td>—</td><td>≈ 28.6 V</td><td>Calculated from the design</td></tr>
    <tr><td>Main output current</td><td>MAIN OUT and XT30 together</td><td>—</td><td>—</td><td>5 A</td><td>Design target</td></tr>
    <tr><td>Main output current limit</td><td>Electronic breaker</td><td>—</td><td>≈ 5.45 A</td><td>—</td><td>Calculated from the chip's datasheet</td></tr>
    <tr><td>Main output overvoltage switch-off</td><td>Electronic breaker</td><td>—</td><td>≈ 31 V</td><td>—</td><td>Calculated</td></tr>
    <tr><td>5 V output current</td><td>5V OUT</td><td>—</td><td>—</td><td>1 A</td><td>Converter module rating (maker). The status lights use a few milliamps of it.</td></tr>
    <tr><td>Enable signal, switch-on level</td><td>X IN pin 3</td><td>—</td><td>—</td><td>2 V</td><td>Chip datasheet: on at 2&nbsp;V at most, so 3.3&nbsp;V logic switches it</td></tr>
    <tr><td>Current limit on the controller's 5 V</td><td>X IN pin 2, HOST modes</td><td>—</td><td>≈ 0.43 A</td><td>—</td><td>Calculated from the design</td></tr>
    <tr><td>GOOD light threshold</td><td>Main output</td><td>—</td><td>≈ 4.2 V</td><td>—</td><td>Calculated</td></tr>
    <tr><td>Mains inlet rating</td><td>Inlet</td><td>—</td><td>—</td><td>10 A, 250 V AC</td><td>Inlet maker's rating; applies to the inlet only</td></tr>
    <tr><td>Mains to low-voltage spacing</td><td>Board</td><td>10.5 mm</td><td>—</td><td>—</td><td>Measured in the design files; not a safety certification</td></tr>
    <tr><td>Spacing between L and N</td><td>Board</td><td>3.0 mm</td><td>—</td><td>—</td><td>Measured in the design files; not a safety certification</td></tr>
    <tr><td>Mains to protective earth spacing</td><td>Board</td><td>3.0 mm</td><td>—</td><td>—</td><td>Measured in the design files; not a safety certification</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

These are limits of individual parts, beyond which the part can be damaged. They are not operating conditions; stay inside the table above.

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Circuit</th><th>Pin or device stress</th><th>Absolute limit</th></tr></thead>
  <tbody>
    <tr><td>Supply contacts</td><td>Supply fitted with its terminals in the opposite order</td><td>No protection: mains would reach the DC side</td></tr>
    <tr><td>Main output</td><td>Voltage fed back from the load</td><td>Blocked by the reverse-blocking transistor by design</td></tr>
    <tr><td>X IN pins 3, 5 (<code>PB1</code>, <code>PA4</code>) and X CHAIN pins 3, 5 and 8 (<code>PB1</code>, <code>PA4</code>, <code>PG1</code>)</td><td>Voltage on a controller pin</td><td>Not 5&nbsp;V tolerant on the controller side (firmware pin list)</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
