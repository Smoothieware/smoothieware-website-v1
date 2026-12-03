---
title: "Voltage regulator"
permalink: /voltageregulator
---

{::nomarkdown}
<span id="voltage-regulator"></span>
{:/nomarkdown}

A voltage regulator normally takes a higher voltage and transforms it into a lower voltage. The reason to install a voltage regulator is so that you don't have to power the board via the USB or 5V input. In other words, it lets you run Smoothieboard standalone via the Panel or Ethernet. Smoothie's power input is 12-24V, and the voltage regulator takes it down to 5V.

If you want to run a Smoothieboard V1 from a [panel](/panel) or over [Ethernet](/network) without USB power, you can fit a 5 V regulator to the board. It takes power from the board's 12–24 V input. See [logic power](/logic-power) for the other ways to power the board and for the power connections on Prime.

## Recommended Voltage Regulator

The [RECOM R-78E5.0-0.5](https://backoffice.recom-power.com/en/products/switching-regulators/switching-regulators-sip/rec-p-R-78E5.0-0.5.html) supplies 5 V at up to 500 mA. Add up what the board and connected accessories will draw before you order one. If you're powering a [RepRapDiscount Full Graphic LCD](/rrdglcdadapter), the backlight alone can take about 250 mA. The [R-78E5.0-1.0](https://recom-power.com/en/products/switching-regulators/switching-regulators-sip/rec-p-R-78E5.0-1.0.html) has the same pin order and supplies up to 1 A. Check the datasheet for input voltage limits and temperature derating. These parts can be bought from electronics suppliers like Digikey, Mouser, or similar (search for "R-78E5.0-0.5"). The 1 A version is also available at Digikey, and likely at other major electronics component sites. The older wiki pointed to a "More power" link ([audioholics.com](http://www.audioholics.com/home-theater-connection/connecting-an-external-amp-to-a-receiver/image), [archived copy](https://web.archive.org/web/2013/http://www.audioholics.com/home-theater-connection/connecting-an-external-amp-to-a-receiver/image)) for why you may need more current than 0.5 A. The [R-78E5.0-0.5 spec sheet](http://www.recom-power.com/pdf/Innoline/R-78Exx-0.5.pdf) has the technical details.

## Voltage Regulator Installation

Disconnect power and USB before soldering. Use the [V1 board guide](/smoothieboard-v1) and the schematic for your revision to find the regulator footprint. Check input, ground and 5 V output on the footprint against the RECOM pin diagram before soldering the part in.

This is how it looks when soldered on:

{::nomarkdown}
<figure style="max-width: 34rem; margin: 1rem auto;">
  <a href="https://assets.smoothieware.org/images/temporary/voltage-regulator-generic.jpg">
    <img src="https://assets.smoothieware.org/images/temporary/voltage-regulator-generic.jpg" alt="Voltage regulator location" style="width: 100%; height: auto; display: block;"/>
  </a>
  <figcaption style="text-align: center; font-style: italic;">Red circle marks where it is located</figcaption>
</figure>
<figure style="max-width: 34rem; margin: 1rem auto;">
  <a href="https://assets.smoothieware.org/images/temporary/voltage-regulator-generic.jpg">
    <img src="https://assets.smoothieware.org/images/temporary/voltage-regulator-generic.jpg" alt="Voltage regulator closeup" style="width: 100%; height: auto; display: block;"/>
  </a>
  <figcaption style="text-align: center; font-style: italic;">Note the orientation</figcaption>
</figure>
{:/nomarkdown}
