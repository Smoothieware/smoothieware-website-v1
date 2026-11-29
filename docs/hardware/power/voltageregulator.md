---
title: "Voltage regulator"
permalink: /voltageregulator
---

{::nomarkdown}
<span id="voltage-regulator"></span>
{:/nomarkdown}

A voltage regulator normally takes a higher voltage and transforms it into a lower voltage.

The reason to install a voltage regulator is so that you don't have to power it via the USB or 5V input.

In other words, to run Smoothieboard standalone via the Panel or Ethernet.

Smoothie's power input is 12-24v, and the voltage regulator takes it down to 5V.

## Recommended Voltage Regulator

(see the "More Power" section before purchasing the part):

- Brand: Recom
- Model: `R-78E5.0-0.5`
- Technical Documents: [Spec Sheet](http://www.recom-power.com/pdf/Innoline/R-78Exx-0.5.pdf)

This can be purchased from electronics suppliers like Digikey, Mouser, or similar (search for "R-78E5.0-0.5").

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  If you are intending to power a ReprapDiscount Full Graphic LCD controller off 5V power supplied by an on-board regulator, you will most likely need a 1-Amp version of the regulator, as the backlight of the GLCD requires 250mA alone.<br><br>Recom part <code>R-78E5.0-1.0</code> is the same size/pin configuration as the recommended part above.<br><br>It is available at Digikey, and likely at other major electronics component sites.<br><br><a href="http://www.audioholics.com/home-theater-connection/connecting-an-external-amp-to-a-receiver/image">More power</a>.
</sl-alert>
{:/nomarkdown}

## Voltage Regulator Installation

This is how it looks when soldered on:

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/temporary/voltage-regulator-generic.jpg">
  <img src="https://assets.smoothieware.org/images/temporary/voltage-regulator-generic.jpg" alt="Voltage regulator location" style="min-width: 400px; width: 50%; display: block; margin: 1rem auto;"/>
</a>
<p style="text-align: center; font-style: italic;">Red circle marks where it is located</p>
{:/nomarkdown}

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/temporary/voltage-regulator-generic.jpg">
  <img src="https://assets.smoothieware.org/images/temporary/voltage-regulator-generic.jpg" alt="Voltage regulator closeup" style="min-width: 400px; width: 50%; display: block; margin: 1rem auto;"/>
</a>
<p style="text-align: center; font-style: italic;">Note the orientation</p>
{:/nomarkdown}
