---
layout: default
title: "64-pin SPI I/O expander"
description: "Four MCP23S17 expanders give 64 3.3 V inputs or outputs from one SPI chip select: pinout, wiring, addressing, limits and files."
permalink: /extensions/spi-io-expander
---

{% include _includes/extension-board-page.html %}

{::nomarkdown}
<div class="xb-hero">
  <div>
    <p class="xb-eyebrow">Extension board · Controls and displays</p>
    <h1 id="spi-io-expander">64-pin SPI I/O expander</h1>
    <p class="xb-lead">Sixty-four extra 3.3&nbsp;V input or output lines on four headers, controlled over SPI with one chip select. Each line has a series resistor against wiring faults. Using it needs your own driver.</p>
    <div class="xb-actions">
      <a class="xb-btn xb-btn-primary" href="#get-started">Get started</a>
      <a class="xb-btn" href="#pinout">Pinout</a>
      <a class="xb-btn" href="#configuration">Configuration</a>
    </div>
  </div>
  <figure>
    <img src="/images/extensions/spi-io-expander/spi-io-expander-assembly-diagram.png" alt="Top view of the I/O expander: four expander chips, resistor arrays and four 20-way pin headers, with sockets on the left and right edges.">
    <figcaption>Component-side drawing of the v02 SPI expander.</figcaption>
  </figure>
</div>
<div class="xb-stats">
  <div class="xb-stat"><b>64 lines</b><span>each input or output</span></div>
  <div class="xb-stat"><b>4 &times; MCP23S17</b><span>one chip select</span></div>
  <div class="xb-stat"><b>220 &Omega;</b><span>in series with every line</span></div>
  <div class="xb-stat"><b>10 MHz</b><span>maximum SPI clock</span></div>
  <div class="xb-stat"><b>&lt; 100 mA</b><span>recommended total load</span></div>
  <div class="xb-stat"><b>100 &times; 80</b><span>millimetres, four M3 holes</span></div>
</div>
<nav class="xb-nav" aria-label="On this page">
  <a href="#specs">Tech specs</a>
  <a href="#tour">Board tour</a>
  <a href="#pinout">Pinout</a>
  <a href="#what-you-need">What you need</a>
  <a href="#get-started">Get started</a>
  <a href="#configuration">Configuration</a>
  <a href="#how-it-works">How it works</a>
  <a href="#options">Solder links</a>
  <a href="#chaining">Chaining</a>
  <a href="#troubleshooting">Troubleshooting</a>
  <a href="#downloads">Downloads</a>
  <a href="#mounting">Mounting</a>
  <a href="#electrical">Electrical</a>
  <a href="#simulation">Simulation</a>
  <a href="#datasheets">Datasheets</a>
</nav>
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  Every signal line is 3.3&nbsp;V only. Do not apply 5&nbsp;V, 12&nbsp;V or 24&nbsp;V to a signal line: the resistors and generic-diode simulation do not establish overvoltage tolerance. Do not drive relays, motors or solenoids directly, and do not use these lines for safety inputs.
</sl-alert>
{:/nomarkdown}

## Tech specs {#specs}

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-spec">
  <tbody>
    <tr><td>Purpose</td><td>Many switches, indicator drivers or logic signals from one SPI port</td></tr>
    <tr><td>Expanders</td><td>Four Microchip MCP23S17 at hardware addresses 0 to 3, software-enabled input pull-ups</td></tr>
    <tr><td>Lines</td><td>64 at 3.3&nbsp;V, 220&nbsp;&Omega; in series; about 7&nbsp;mA into a short</td></tr>
    <tr><td>Interrupt</td><td>One shared line on contact 3, 10&nbsp;k&Omega; pull-up</td></tr>
    <tr><td>Supply</td><td>3.3&nbsp;V from the socket; stay under 100&nbsp;mA of external load</td></tr>
    <tr><td>Connectors</td><td>Four single-row 21-contact headers; two Gadgeteer type S sockets (Samtec SHF-105, 1.27&nbsp;mm)</td></tr>
    <tr><td>Size</td><td>100 &times; 80&nbsp;mm, four M3 holes on a 90 &times; 70&nbsp;mm pattern</td></tr>
    <tr><td>Works with</td><td><a href="/smoothieboard-v2-prime">Smoothieboard V2 Prime</a> header GE electrically; no firmware driver</td></tr>
    <tr><td>Licence</td><td>Open hardware, CERN-OHL-S-2.0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Every figure with its basis is in the [electrical specifications](#electrical) appendix; hole positions are in the [mounting dimensions](#mounting) appendix.

## Board tour {#tour}

<span id="perimeter-connector-draft"></span>

Each edge header carries 16 signals at 3.3 V logic, two ground contacts, two 5 V supply contacts and one 3.3 V supply contact. The activity light responds to clock traffic on the shared bus.

The numbers on the drawing match the list below it. The board is shown from the component side.

{::nomarkdown}
<figure class="xb-tour">
  <div class="xb-tour-scroll" tabindex="0" role="region" aria-label="Annotated top view of the board">
    <div class="xb-tour-stage">
      <img src="/images/extensions/spi-io-expander/spi-io-expander-assembly-diagram.png" alt="SPI expander top view with numbered sockets, edge headers and circuitry">
      <a class="xb-mk xb-pb" href="#tour-1" style="left:69.7%;top:5.1%" aria-label="1. Host socket">1<span class="xb-pop"><b>Host socket (J1)</b> SPI, power, reset and interrupt enter here.</span></a>
      <a class="xb-mk xb-pb" href="#tour-2" style="left:83.3%;top:5.1%" aria-label="2. Chain socket">2<span class="xb-pop"><b>Chain socket (J2)</b> The default links pass the SPI data and clock lines.</span></a>
      <a class="xb-mk xb-pb" href="#tour-3" style="left:11.3%;top:3.7%" aria-label="3. Port 1">3<span class="xb-pop"><b>Port 1 (J3)</b> The top edge row connects to the first expander.</span></a>
      <a class="xb-mk xb-pb" href="#tour-4" style="left:97.1%;top:19.0%" aria-label="4. Port 2">4<span class="xb-pop"><b>Port 2 (J4)</b> The right edge row connects to the second expander.</span></a>
      <a class="xb-mk xb-pb" href="#tour-5" style="left:2.9%;top:19.0%" aria-label="5. Port 3">5<span class="xb-pop"><b>Port 3 (J5)</b> The left edge row connects to the third expander.</span></a>
      <a class="xb-mk xb-pb" href="#tour-6" style="left:25.1%;top:96.3%" aria-label="6. Port 4">6<span class="xb-pop"><b>Port 4 (J6)</b> The bottom edge row connects to the fourth expander.</span></a>
      <a class="xb-mk xb-pb" href="#tour-7" style="left:33.3%;top:29.3%" aria-label="7. First GPIO expander">7<span class="xb-pop"><b>First GPIO expander (U1)</b> Each MCP23S17 supplies two eight-bit ports.</span></a>
      <a class="xb-mk xb-pb" href="#tour-8" style="left:60.8%;top:11.6%" aria-label="8. Clock activity light">8<span class="xb-pop"><b>Clock activity light (D1)</b> The pulse stretcher makes SPI clock edges visible.</span></a>
    </div>
  </div>
  <ol class="xb-tour-list">
    <li id="tour-1"><span class="xb-n">1</span><div><b>Host socket (J1)</b> SPI, power, reset and interrupt enter here.</div></li>
    <li id="tour-2"><span class="xb-n">2</span><div><b>Chain socket (J2)</b> The default links pass the SPI data and clock lines.</div></li>
    <li id="tour-3"><span class="xb-n">3</span><div><b>Port 1 (J3)</b> The top edge row connects to the first expander.</div></li>
    <li id="tour-4"><span class="xb-n">4</span><div><b>Port 2 (J4)</b> The right edge row connects to the second expander.</div></li>
    <li id="tour-5"><span class="xb-n">5</span><div><b>Port 3 (J5)</b> The left edge row connects to the third expander.</div></li>
    <li id="tour-6"><span class="xb-n">6</span><div><b>Port 4 (J6)</b> The bottom edge row connects to the fourth expander.</div></li>
    <li id="tour-7"><span class="xb-n">7</span><div><b>First GPIO expander (U1)</b> Each MCP23S17 supplies two eight-bit ports.</div></li>
    <li id="tour-8"><span class="xb-n">8</span><div><b>Clock activity light (D1)</b> The pulse stretcher makes SPI clock edges visible.</div></li>
  </ol>
</figure>
{:/nomarkdown}

## Pinout {#pinout}

Check pin 1 of each header against the board printing before wiring.

### J3 to J6: port headers (same pattern on each)

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Pins</th><th>Signal</th></tr></thead>
  <tbody>
    <tr><td>1 to 8</td><td>Port B, bit 7 down to bit 0</td></tr>
    <tr><td>9, 20</td><td>Ground</td></tr>
    <tr><td>10, 21</td><td>5 V supply</td></tr>
    <tr><td>11</td><td>3.3 V supply</td></tr>
    <tr><td>12 to 19</td><td>Port A, bit 7 down to bit 0</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### J1: input socket (S IN)

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Signal</th><th>Use</th><th>Prime header GE</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><span class="xb-pill xb-p-3v3">3.3 V</span></td><td>Board supply</td><td>3.3 V</td></tr>
    <tr><td>2</td><td><span class="xb-pill xb-p-5v">5 V</span></td><td>Passed to the chain only</td><td>5 V</td></tr>
    <tr><td>3</td><td><span class="xb-pill xb-p-sig">INT</span></td><td>Interrupt</td><td>PE8</td></tr>
    <tr><td>4</td><td><span class="xb-pill xb-p-sig">RESET</span></td><td>Low resets all expanders</td><td>PJ7</td></tr>
    <tr><td>5</td><td>Passed through</td><td>Not used</td><td>PJ8</td></tr>
    <tr><td>6</td><td><span class="xb-pill xb-p-sig">CS</span></td><td>Chip select</td><td>PD15</td></tr>
    <tr><td>7</td><td><span class="xb-pill xb-p-sig">MOSI</span></td><td>Data to board</td><td>PB5 (SPI1_MOSI)</td></tr>
    <tr><td>8</td><td><span class="xb-pill xb-p-sig">MISO</span></td><td>Data from board</td><td>PA6 (SPI1_MISO)</td></tr>
    <tr><td>9</td><td><span class="xb-pill xb-p-sig">SCK</span></td><td>Clock</td><td>PA5 (SPI1_SCK)</td></tr>
    <tr><td>10</td><td><span class="xb-pill xb-p-gnd">GND</span></td><td>Ground</td><td>GND</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## What you need {#what-you-need}

{::nomarkdown}
<div class="xb-cards">
  <div class="xb-card"><b>An SPI port</b><span>Prime header GE.</span></div>
  <div class="xb-card"><b>A ten-way cable</b><span>1.27&nbsp;mm Gadgeteer ribbon cable.</span></div>
  <div class="xb-card"><b>Header cables</b><span>2 &times; 10 way, 2.54&nbsp;mm.</span></div>
  <div class="xb-card"><b>Your own driver</b><span>None is supplied.</span></div>
</div>
{:/nomarkdown}

## Get started {#get-started}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Minimum wiring">
<svg viewBox="0 0 1000 318" role="img" aria-labelledby="xb-io-wire-t">
<title id="xb-io-wire-t">Minimum wiring: contact 1 to contact 1, 3.3 V; PD15, contact 6 to contact 6, chip select; PB5, contact 7 to contact 7, MOSI; PA6, contact 8 to contact 8, MISO; PA5, contact 9 to contact 9, clock; contact 10 to contact 10, ground.</title>
<rect x="20" y="20" width="280" height="278" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="160.0" y="164.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea"></text>
<rect x="700" y="20" width="280" height="278" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="840.0" y="164.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea"></text>
<text x="160" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Prime header GE (J36)</text>
<text x="840" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#eaeaea">Expander J1</text>
<path d="M300 84H700" stroke="#ff9f43" stroke-width="3" fill="none"/><circle cx="300" cy="84" r="5" fill="#ff9f43"/><circle cx="700" cy="84" r="5" fill="#ff9f43"/><text x="286" y="89" text-anchor="end" font-size="13" fill="#eaeaea">contact 1</text><text x="714" y="89" font-size="13" fill="#eaeaea">contact 1</text><text x="500" y="77" text-anchor="middle" font-size="12" fill="#b3b3b3">3.3 V</text>
<path d="M300 122H700" stroke="#ffd75f" stroke-width="3" fill="none"/><circle cx="300" cy="122" r="5" fill="#ffd75f"/><circle cx="700" cy="122" r="5" fill="#ffd75f"/><text x="286" y="127" text-anchor="end" font-size="13" fill="#eaeaea">PD15, contact 6</text><text x="714" y="127" font-size="13" fill="#eaeaea">contact 6</text><text x="500" y="115" text-anchor="middle" font-size="12" fill="#b3b3b3">chip select</text>
<path d="M300 160H700" stroke="#5fb3ff" stroke-width="3" fill="none"/><circle cx="300" cy="160" r="5" fill="#5fb3ff"/><circle cx="700" cy="160" r="5" fill="#5fb3ff"/><text x="286" y="165" text-anchor="end" font-size="13" fill="#eaeaea">PB5, contact 7</text><text x="714" y="165" font-size="13" fill="#eaeaea">contact 7</text><text x="500" y="153" text-anchor="middle" font-size="12" fill="#b3b3b3">MOSI</text>
<path d="M300 198H700" stroke="#6fe08a" stroke-width="3" fill="none"/><circle cx="300" cy="198" r="5" fill="#6fe08a"/><circle cx="700" cy="198" r="5" fill="#6fe08a"/><text x="286" y="203" text-anchor="end" font-size="13" fill="#eaeaea">PA6, contact 8</text><text x="714" y="203" font-size="13" fill="#eaeaea">contact 8</text><text x="500" y="191" text-anchor="middle" font-size="12" fill="#b3b3b3">MISO</text>
<path d="M300 236H700" stroke="#c792ea" stroke-width="3" fill="none"/><circle cx="300" cy="236" r="5" fill="#c792ea"/><circle cx="700" cy="236" r="5" fill="#c792ea"/><text x="286" y="241" text-anchor="end" font-size="13" fill="#eaeaea">PA5, contact 9</text><text x="714" y="241" font-size="13" fill="#eaeaea">contact 9</text><text x="500" y="229" text-anchor="middle" font-size="12" fill="#b3b3b3">clock</text>
<path d="M300 274H700" stroke="#b3b3b3" stroke-width="3" fill="none"/><circle cx="300" cy="274" r="5" fill="#b3b3b3"/><circle cx="700" cy="274" r="5" fill="#b3b3b3"/><text x="286" y="279" text-anchor="end" font-size="13" fill="#eaeaea">contact 10</text><text x="714" y="279" font-size="13" fill="#eaeaea">contact 10</text><text x="500" y="267" text-anchor="middle" font-size="12" fill="#b3b3b3">ground</text>
</svg>
  </div>
  <figcaption>Minimum connections. Interrupt and reset are optional.</figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<ol class="xb-steps">
  <li class="xb-step">
    <h3>Mount the board</h3>
    <p>Keep I/O wires short and away from motor wiring.</p>
  </li>
  <li class="xb-step">
    <h3>Connect with the power off</h3>
    <p>Plug J1 into header GE.</p>
  </li>
  <li class="xb-step">
    <h3>Enable hardware addressing</h3>
    <p>Before any read, write the IOCON register with HAEN (together with MIRROR and ODR) to address 0 and also address 4.</p>
    <p class="xb-expect">Then devices 0 to 3 answer individually.</p>
  </li>
  <li class="xb-step">
    <h3>Test one line</h3>
    <p>Set one line as output and toggle it while measuring the header pin.</p>
    <p class="xb-expect">About 0 and 3.3&nbsp;V.</p>
  </li>
</ol>
{:/nomarkdown}

## Configuration {#configuration}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>You want</th><th>Module</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Use the extra lines</td><td>None</td><td>No SmoothieV2 module drives this expander; its pins cannot be named in config.ini</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

There is nothing to add to `config.ini`.

## How it works {#how-it-works}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Signal path">
<svg viewBox="0 0 1000 200" role="img" aria-labelledby="xb-io-how-t">
<title id="xb-io-how-t">One SPI bus and chip select serve four addressed expanders.</title>
<rect x="20.0" y="20" width="200" height="62" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="120.0" y="47.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">J1 SPI</text><text x="120.0" y="67.0" text-anchor="middle" font-size="12" fill="#b3b3b3">one chip select</text>
<path d="M220.0 51H273.3" stroke="#b3b3b3" stroke-width="3"/><path d="M273.3 51l-9 -5v10z" fill="#b3b3b3"/>
<rect x="273.3" y="20" width="200" height="62" rx="8" fill="#1f2226" stroke="#5fb3ff" stroke-width="1.5"/><text x="373.3" y="47.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">U1 to U4</text><text x="373.3" y="67.0" text-anchor="middle" font-size="12" fill="#b3b3b3">addresses 0 to 3</text>
<path d="M473.3 51H526.6" stroke="#b3b3b3" stroke-width="3"/><path d="M526.6 51l-9 -5v10z" fill="#b3b3b3"/>
<rect x="526.7" y="20" width="200" height="62" rx="8" fill="#1f2226" stroke="#5fb3ff" stroke-width="1.5"/><text x="626.7" y="47.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">220 ohm</text><text x="626.7" y="67.0" text-anchor="middle" font-size="12" fill="#b3b3b3">per line</text>
<path d="M726.7 51H780.0" stroke="#b3b3b3" stroke-width="3"/><path d="M780.0 51l-9 -5v10z" fill="#b3b3b3"/>
<rect x="780.0" y="20" width="200" height="62" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="880.0" y="47.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">J3 to J6</text><text x="880.0" y="67.0" text-anchor="middle" font-size="12" fill="#b3b3b3">64 lines</text>
<rect x="20.0" y="110" width="200" height="62" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="120.0" y="137.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">4 interrupts</text><text x="120.0" y="157.0" text-anchor="middle" font-size="12" fill="#b3b3b3">open drain</text>
<path d="M220.0 141H273.3" stroke="#b3b3b3" stroke-width="3"/><path d="M273.3 141l-9 -5v10z" fill="#b3b3b3"/>
<rect x="273.3" y="110" width="200" height="62" rx="8" fill="#1f2226" stroke="#5fb3ff" stroke-width="1.5"/><text x="373.3" y="137.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">1 k each</text><text x="373.3" y="157.0" text-anchor="middle" font-size="12" fill="#b3b3b3">limit current</text>
<path d="M473.3 141H526.6" stroke="#b3b3b3" stroke-width="3"/><path d="M526.6 141l-9 -5v10z" fill="#b3b3b3"/>
<rect x="526.7" y="110" width="200" height="62" rx="8" fill="#1f2226" stroke="#5fb3ff" stroke-width="1.5"/><text x="626.7" y="137.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">10 k pull-up</text><text x="626.7" y="157.0" text-anchor="middle" font-size="12" fill="#b3b3b3">shared</text>
<path d="M726.7 141H780.0" stroke="#b3b3b3" stroke-width="3"/><path d="M780.0 141l-9 -5v10z" fill="#b3b3b3"/>
<rect x="780.0" y="110" width="200" height="62" rx="8" fill="#1f2226" stroke="#e4e4e4" stroke-width="1.5"/><text x="880.0" y="137.0" text-anchor="middle" font-size="14" font-weight="700" fill="#eaeaea">J1.3</text><text x="880.0" y="157.0" text-anchor="middle" font-size="12" fill="#b3b3b3">to controller</text>
</svg>
  </div>
  <figcaption>Data path above, interrupt below.</figcaption>
</figure>
{:/nomarkdown}

Each SPI transfer starts with a byte containing the device address, so four chips share the chip select once hardware addressing is on. Port B and port A of each chip appear on one header. The interrupt outputs default to push-pull. Configure every chip for open drain before relying on the shared interrupt; the resistors limit contention current but do not guarantee a valid interrupt level or fault protection.

## Solder links {#options}

A further SPI device on the chain needs its own chip select; leave JP6 open unless you know why it should share.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Solder links">
<svg viewBox="0 0 1000 218" role="img" aria-labelledby="xb-io-jp-t">
<title id="xb-io-jp-t">Solder links as delivered: JP3 open; JP4 open; JP6 open; JP7 closed; JP8 closed; JP9 closed.</title>
<rect x="20" y="10" width="176" height="90" rx="8" fill="#1f2226" stroke="#606060"/><rect x="72" y="24" width="30" height="30" rx="6" fill="#e0b84a"/><rect x="114" y="24" width="30" height="30" rx="6" fill="#e0b84a"/>
<text x="108" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#eaeaea">JP3 · open</text><text x="108" y="90" text-anchor="middle" font-size="11" fill="#b3b3b3">chain interrupt</text>
<rect x="216" y="10" width="176" height="90" rx="8" fill="#1f2226" stroke="#606060"/><rect x="268" y="24" width="30" height="30" rx="6" fill="#e0b84a"/><rect x="310" y="24" width="30" height="30" rx="6" fill="#e0b84a"/>
<text x="304" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#eaeaea">JP4 · open</text><text x="304" y="90" text-anchor="middle" font-size="11" fill="#b3b3b3">chain reset</text>
<rect x="412" y="10" width="176" height="90" rx="8" fill="#1f2226" stroke="#606060"/><rect x="464" y="24" width="30" height="30" rx="6" fill="#e0b84a"/><rect x="506" y="24" width="30" height="30" rx="6" fill="#e0b84a"/>
<text x="500" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#eaeaea">JP6 · open</text><text x="500" y="90" text-anchor="middle" font-size="11" fill="#b3b3b3">chain chip select</text>
<rect x="608" y="10" width="176" height="90" rx="8" fill="#1f2226" stroke="#606060"/><rect x="660" y="24" width="30" height="30" rx="6" fill="#e0b84a"/><rect x="702" y="24" width="30" height="30" rx="6" fill="#e0b84a"/>
<rect x="686" y="34" width="20" height="10" fill="#e0b84a"/>
<text x="696" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#eaeaea">JP7 · closed</text><text x="696" y="90" text-anchor="middle" font-size="11" fill="#b3b3b3">chain MOSI</text>
<rect x="804" y="10" width="176" height="90" rx="8" fill="#1f2226" stroke="#606060"/><rect x="856" y="24" width="30" height="30" rx="6" fill="#e0b84a"/><rect x="898" y="24" width="30" height="30" rx="6" fill="#e0b84a"/>
<rect x="882" y="34" width="20" height="10" fill="#e0b84a"/>
<text x="892" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#eaeaea">JP8 · closed</text><text x="892" y="90" text-anchor="middle" font-size="11" fill="#b3b3b3">chain MISO</text>
<rect x="20" y="114" width="176" height="90" rx="8" fill="#1f2226" stroke="#606060"/><rect x="72" y="128" width="30" height="30" rx="6" fill="#e0b84a"/><rect x="114" y="128" width="30" height="30" rx="6" fill="#e0b84a"/>
<rect x="98" y="138" width="20" height="10" fill="#e0b84a"/>
<text x="108" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#eaeaea">JP9 · closed</text><text x="108" y="194" text-anchor="middle" font-size="11" fill="#b3b3b3">chain clock</text>
</svg>
  </div>
  <figcaption>The links as delivered. Close one with a small blob of solder across both pads; open it by removing the solder or cutting the copper between the pads.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Link</th><th>What it does</th><th>As delivered</th></tr></thead>
  <tbody>
    <tr><td>JP3</td><td>Joins the interrupt to the chain</td><td>Open</td></tr>
    <tr><td>JP4</td><td>Joins reset to the chain</td><td>Open</td></tr>
    <tr><td>JP6</td><td>Joins chip select to the chain</td><td>Open</td></tr>
    <tr><td>JP7</td><td>Continues MOSI</td><td>Closed</td></tr>
    <tr><td>JP8</td><td>Continues MISO</td><td>Closed</td></tr>
    <tr><td>JP9</td><td>Continues clock</td><td>Closed</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Chaining {#chaining}

SPI data and clock continue to another board with a separate chip select.

{::nomarkdown}
{% include _includes/extension-chain-figure.html id="xb-io" board="I/O expander board" in_label="S IN" chain_label="CHAIN" lane1="pin 6, select" lane2="pin 7, MOSI" lane3="pin 9, clock" s1="open" s2="closed" s3="closed" caption="Data and clock continue; chip select stops here." %}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Contact</th><th>Signal</th><th>On CHAIN</th></tr></thead>
  <tbody>
    <tr><td>1, 2, 10</td><td>Power and ground</td><td>Passed on</td></tr>
    <tr><td>3, 4, 6</td><td>Interrupt, reset, select</td><td>Stopped by open links</td></tr>
    <tr><td>5</td><td>Free</td><td>Passed on</td></tr>
    <tr><td>7 to 9</td><td>SPI</td><td>Passed on through closed links</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Share the bus with a thermocouple reader

![Smoothieboard V2 Prime and SPI expander with a MAX31855 thermocouple reader.](/images/extensions/spi-io-expander/thermocouple-chaining.png)

A control panel can use the expander for buttons and lights while a [MAX31855 thermocouple breakout](/extensions/spi-thermocouple-breakout) reads an enclosure temperature. On the Prime G_E header (J36), reserve PD15 for the expander's chip select and PJ8 for the thermocouple reader. Verify those GPIO assignments on the controller revision you have.

Keep expander JP6 open and JP8 and JP9 closed. Use a repinned cable between the expander chain socket and the reader's input. The thermocouple needs no controller-to-device data line, so leave that wire out of the downstream cable.

| Expander chain contact | Thermocouple input contact | Function |
| --- | --- | --- |
| 1 | 1 | 3.3 V |
| 5 | 6 | Thermocouple chip select from PJ8 |
| 8 | 8 | Data from the devices to the controller (CIPO) |
| 9 | 9 | Shared clock |
| 10 | 10 | Ground |

Check the cable end to end by contact number before applying power. The firmware must hold both chip-select lines high while idle, select one device at a time, and use a clock and mode supported by the selected device. Configure the thermocouple and expander with separate chip-select GPIOs once the host driver and pin ownership have been verified. This is a wiring example for the shared bus. It does not establish simultaneous driver support on a particular firmware build.

The expander chip's maximum SPI rate is a component limit. Set the initial clock conservatively and check the clock and return-data edges at the far end of the actual cable. Verify reads from both devices with the other chip select high, then alternate transfers and check for read errors before increasing the clock rate.

## Troubleshooting {#troubleshooting}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Symptom</th><th>Likely cause</th><th>What to check</th></tr></thead>
  <tbody>
    <tr><td>All reads are 0 or 255</td><td>Wiring, chip select or reset held low</td><td>Test points CS and SCK</td></tr>
    <tr><td>All four chips answer together</td><td>HAEN not enabled</td><td>Write IOCON first</td></tr>
    <tr><td>One chip unreachable</td><td>Address bits</td><td>Check the Microchip errata for address handling</td></tr>
    <tr><td>LED dim on an output</td><td>Series resistor drops voltage</td><td>Use less current or a driver</td></tr>
    <tr><td>Interrupt never clears</td><td>A port not read</td><td>Read the captured port registers</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

Probe TP3 for chip select, TP4 for clock and TP5 for the shared interrupt. Use TP2 as ground.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-leds">
  <caption>v02 revision indicators</caption>
  <thead><tr><th>Light</th><th>Lit means</th></tr></thead>
  <tbody>
    <tr><td>D1, blue</td><td>SPI clock edges have occurred. Open JP20 to disable the light.</td></tr>
    <tr><td>D2, green</td><td>The 3.3 V rail is present. Open JP21 to disable the light.</td></tr>
    <tr><td>D3, red</td><td>The 5 V rail is present. Open JP22 to disable the light.</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}


Still stuck? Read [how to ask for help](/help-guidelines) or see the general [troubleshooting guide](/troubleshooting/).

## Downloads {#downloads}

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>File</th><th>What it is</th></tr></thead>
  <tbody>
    <tr><td><a href="/images/extensions/spi-io-expander/schematic.pdf">Schematic (PDF)</a></td><td>The circuit diagram</td></tr>
    <tr><td><a href="/images/extensions/spi-io-expander/bom.csv">Parts list (CSV)</a></td><td>Every component with its value, footprint and part number where one is chosen</td></tr>
    <tr><td><a href="/images/extensions/spi-io-expander/spi-io-expander-assembly-diagram.png">Board drawing (PNG)</a></td><td>The top view used on this page</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: mounting dimensions {#mounting}

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Mounting drawing">
  <svg viewBox="0 0 1000 480" role="img" aria-labelledby="xb-spi-io-expander-mount-t">
  <title id="xb-spi-io-expander-mount-t">Mounting drawing of the 64-pin SPI I/O expander, component side: outline 100 by 80 millimetres with 4 mounting holes. Hole positions are listed in the table below.</title>
  <text x="480.0" y="24" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1" fill="#a9b4c2">COMPONENT SIDE · millimetres</text>
  <rect x="267.5" y="78.0" width="425.0" height="340.0" rx="0.0" fill="#1f2226" stroke="#e6ebf2" stroke-width="1.5"/>
  <g stroke="#a9b4c2" stroke-width="1.2" fill="none"><path d="M267.5 56H692.5"/><path d="M267.5 50V62"/><path d="M692.5 50V62"/><path d="M718.5 78.0V418.0"/><path d="M712.5 78.0h12"/><path d="M712.5 418.0h12"/></g>
  <text x="480.0" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#e6ebf2">100</text>
  <text x="730.5" y="253.0" font-size="15" font-weight="700" fill="#e6ebf2">80</text>
  <circle cx="267.5" cy="78.0" r="4" fill="#ffcc33"/>
  <text x="255.5" y="83.0" text-anchor="end" font-size="14" font-weight="700" fill="#ffcc33">0, 0</text>
  <g stroke="#ffcc33" stroke-width="1.5" fill="#ffcc33"><path d="M209.5 104.0h30" fill="none"/><path d="M243.5 104.0l-8 -4v8z"/><path d="M209.5 104.0v30" fill="none"/><path d="M209.5 138.0l-4 -8h8z"/></g>
  <text x="247.5" y="109.0" font-size="12" font-weight="700" fill="#ffcc33">X</text>
  <text x="205.5" y="154.0" font-size="12" font-weight="700" fill="#ffcc33">Y</text>
  <circle cx="288.8" cy="99.2" r="6.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M277.9 99.2h21.6M288.8 88.5v21.6" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="281.9" y="126.0" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">1</tspan>  5.00, 5.00</text>
  <circle cx="671.2" cy="99.2" r="6.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M660.5 99.2h21.6M671.2 88.5v21.6" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="678.0" y="126.0" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">2</tspan>  95.00, 5.00</text>
  <circle cx="288.8" cy="396.8" r="6.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M277.9 396.8h21.6M288.8 385.9v21.6" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="281.9" y="379.9" text-anchor="start" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">3</tspan>  5.00, 75.00</text>
  <circle cx="671.2" cy="396.8" r="6.8" fill="#141920" stroke="#ffcc33" stroke-width="2"/>
  <path d="M660.5 396.8h21.6M671.2 385.9v21.6" stroke="#ffcc33" stroke-width=".8" fill="none"/>
  <text x="678.0" y="379.9" text-anchor="end" font-size="13" fill="#e6ebf2"><tspan font-weight="700" fill="#ffcc33">4</tspan>  95.00, 75.00</text>
  <text x="480.0" y="448.0" text-anchor="middle" font-size="13" fill="#a9b4c2">Numbered rings are mounting holes. Positions are hole centres, X then Y, from the marked corner.</text>
  </svg>
  </div>
  <figcaption>Board outline 100 × 80&nbsp;mm, square corners, board thickness 1.6&nbsp;mm. Drawn from the design files, component side up, in the same orientation as the board tour.</figcaption>
</figure>
{:/nomarkdown}

For drilling a mounting plate or designing an enclosure. Positions are hole centres, in millimetres, measured from the top-left corner with the board seen from the component side. 

The board is 100 × 80 mm and 1.6 mm thick. Four unplated 3.2 mm holes accept M3 screws.

| Hole | X (mm) | Y (mm) |
|---|---:|---:|
| Upper left | 5 | 5 |
| Upper right | 95 | 5 |
| Lower left | 5 | 75 |
| Lower right | 95 | 75 |

## Appendix: electrical specifications {#electrical}

Every figure is a design value, a calculated or simulated value, or a manufacturer&rsquo;s data sheet value, as the last column says. A dash means no figure is given.

{::nomarkdown}
<div class="xb-tablewrap"><table class="xb-elec">
  <thead><tr><th>Parameter</th><th>Applies to</th><th>Lower</th><th>Nominal</th><th>Upper</th><th>Basis</th></tr></thead>
  <tbody>
    <tr><td>Supply and signals</td><td>All lines</td><td>&mdash;</td><td>3.3 V</td><td>&mdash;</td><td>Design</td></tr>
    <tr><td>SPI clock</td><td>J1</td><td>&mdash;</td><td>&mdash;</td><td>10 MHz</td><td>Microchip data sheet</td></tr>
    <tr><td>Output current per line</td><td>Any output</td><td>&mdash;</td><td>&mdash;</td><td>25 mA</td><td>Absolute maximum</td></tr>
    <tr><td>Current into a shorted output</td><td>One line</td><td>&mdash;</td><td>7.3 mA</td><td>25 mA</td><td>Simulated</td></tr>
    <tr><td>5 V on a signal line</td><td>One line</td><td>&mdash;</td><td>&mdash;</td><td>Not qualified</td><td>A generic-diode calculation is not a device fault rating</td></tr>
    <tr><td>Shared interrupt low level</td><td>Contact 3</td><td>&mdash;</td><td>0.40 V</td><td>0.66 V</td><td>Simulated</td></tr>
    <tr><td>Total external load</td><td>3.3 V</td><td>&mdash;</td><td>&mdash;</td><td>100 mA</td><td>Design budget</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

### Component stress limits

{::nomarkdown}
<div class="xb-tablewrap"><table>
  <thead><tr><th>Part</th><th>Limit</th><th>Use on this board</th></tr></thead>
  <tbody>
    <tr><td>Line voltage</td><td>3.3 V</td><td>Resistors are not overvoltage protection</td></tr>
    <tr><td>Per expander</td><td>125 mA in, 150 mA out</td><td>Add up all loads</td></tr>
    <tr><td>3.3 V rail</td><td>100 mA budget</td><td>External loads</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

## Appendix: simulation {#simulation}

The first simulation used a 375&nbsp;&Omega; model for the asserted interrupt output. The v02 recheck also held the device pin at its specified 0.6&nbsp;V worst-case low. With one interrupt asserted, the 1&nbsp;k&Omega; branch and 10&nbsp;k&Omega; pull-up put the host input at 0.845&nbsp;V with a 3.3&nbsp;V rail, or 0.873&nbsp;V at 3.6&nbsp;V. Both exceed the earlier study’s 0.66&nbsp;V target. Qualify the interrupt against the intended host’s input threshold, pull-ups and cable before relying on it.

{::nomarkdown}
<figure class="xb-fig">
  <div class="xb-fig-scroll" tabindex="0" role="region" aria-label="Simulated results against limits">
<svg viewBox="0 0 1000 134" role="img" aria-labelledby="xb-io-sim-t">
<title id="xb-io-sim-t">Each simulated value (yellow mark) against its allowed range (green band).</title>
<text x="385" y="41" text-anchor="end" font-size="13" fill="#eaeaea">Shared interrupt low level</text>
<path d="M400 36H860" stroke="#404040" stroke-width="10" stroke-linecap="round"/><path d="M400.0 36H810.7" stroke="#2f8f5b" stroke-width="10"/><path d="M648.2 23v26" stroke="#ffcc33" stroke-width="4"/><text x="880" y="41" font-size="13" font-weight="700" fill="#ffcc33">0.40&nbsp;V</text>
<text x="385" y="93" text-anchor="end" font-size="13" fill="#eaeaea">Output shorted to ground</text>
<path d="M400 88H860" stroke="#404040" stroke-width="10" stroke-linecap="round"/><path d="M400.0 88H810.7" stroke="#2f8f5b" stroke-width="10"/><path d="M519.7 75v26" stroke="#ffcc33" stroke-width="4"/><text x="880" y="93" font-size="13" font-weight="700" fill="#ffcc33">7.3&nbsp;mA</text>
</svg>
  </div>
  <figcaption>Simulated value (yellow) against the limit used for it (green). Each bar has its own scale.</figcaption>
</figure>
<div class="xb-tablewrap"><table>
  <thead><tr><th>Result</th><th>Simulated value</th><th>Limit</th><th>Outcome</th></tr></thead>
  <tbody>
    <tr><td>Shared interrupt low level</td><td>0.40&nbsp;V</td><td>at most 660&nbsp;mV</td><td>Within</td></tr>
    <tr><td>Output shorted to ground</td><td>7.3&nbsp;mA</td><td>at most 25&nbsp;mA</td><td>Within</td></tr>
  </tbody>
</table></div>
{:/nomarkdown}

The historical generic-diode calculation for a 5 V input produced 4.6 mA, but it did not model the expander's input clamp and does not establish safe fault operation. The data sheet's 25 mA output-current absolute maximum is not the input-clamp limit. A separate resistor-only interrupt-contention calculation does not qualify the interrupt outputs or all power states. Not simulated: the expanders themselves, SPI signal quality and electrostatic discharge.

## Appendix: datasheet {#datasheets}

The first page of the expander data sheet. Click the page to open the PDF.

{::nomarkdown}
<figure class="xb-fig">
  <a href="https://assets.smoothieware.org/datasheets/63cb5f2bec44434c/mcp23s17.pdf"><img src="https://assets.smoothieware.org/images/extensions/spi-io-expander/datasheets/mcp23s17-page1.png" alt="First page of the MCP23017 / MCP23S17 16-bit I/O expander datasheet" style="display:block;width:100%;max-width:480px;height:auto;margin:0 auto"></a>
  <figcaption><a href="https://assets.smoothieware.org/datasheets/63cb5f2bec44434c/mcp23s17.pdf">MCP23017 / MCP23S17 16-bit I/O expander</a> — Microchip, 40 pages.</figcaption>
</figure>
{:/nomarkdown}

See all boards on the [extension boards](/extension-boards) page.
