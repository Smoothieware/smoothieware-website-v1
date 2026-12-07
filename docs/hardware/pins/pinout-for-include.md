{::nomarkdown}
<span id="pinout"></span>
{:/nomarkdown}

Use these diagrams to find a pin before you wire it. The diagrams under V1 are for Smoothieboard V1. For V2, use the pin reference and the connector drawings for your board revision.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

## Wiring Diagram

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  Click the images below to view them at full size.
</sl-alert>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align:center;margin:20px 0;">
  <a href="https://raw.githubusercontent.com/Bouni/smoothieboard-graphics/master/smoothieboard-wiring.png" target="_blank">
    <img src="https://raw.githubusercontent.com/Bouni/smoothieboard-graphics/master/smoothieboard-wiring.png" alt="Smoothieboard Wiring" style="max-width:100%;height:auto;background-color:#f8f8f8;"/>
  </a>
  <p><em>Smoothieboard wiring diagram - click to enlarge</em></p>
</div>
{:/nomarkdown}

[View full size wiring diagram](https://raw.githubusercontent.com/Bouni/smoothieboard-graphics/master/smoothieboard-wiring.png)

## Pin Capabilities

{::nomarkdown}
<div style="text-align:center;margin:20px 0;">
  <a href="https://raw.githubusercontent.com/Bouni/smoothieboard-graphics/master/smoothieboard-pin-capabilities.png" target="_blank">
    <img src="https://raw.githubusercontent.com/Bouni/smoothieboard-graphics/master/smoothieboard-pin-capabilities.png" alt="Smoothieboard Pin Capabilities" style="max-width:100%;height:auto;background-color:#f8f8f8;"/>
  </a>
  <p><em>Smoothieboard pin capabilities - click to enlarge</em></p>
</div>
{:/nomarkdown}

[View full size pin capabilities diagram](https://raw.githubusercontent.com/Bouni/smoothieboard-graphics/master/smoothieboard-pin-capabilities.png)

Also see the [pin usage table](/lpc1769-pin-usage) for detailed information about each pin.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

## V2 pin maps

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="tools"></sl-icon>
  <strong>Work in progress:</strong> The V2 pinout diagrams are still being created. Check back soon for updated wiring and pin capability diagrams for V2 boards.
</sl-alert>
{:/nomarkdown}

See the [STM32H7 pin reference](/stm32h7-pin-usage) for pin names and capabilities. For actual connector positions and signal voltages, use the drawings in the [V2 Prime board guide](/smoothieboard-v2-prime#gadgeteer-expansion-headers), or the [original V2 board guide](/smoothieboard-v2-original) if that is the board you have.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## Important Notes

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Do not use endstop inputs as outputs</strong> (for example to control a solid state relay), this will not work.
</sl-alert>
{:/nomarkdown}
