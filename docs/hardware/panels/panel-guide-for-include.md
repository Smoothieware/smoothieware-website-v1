{::nomarkdown}
<span id="panel-guide"></span>
{:/nomarkdown}

A panel lets you jog the machine, watch temperatures and start files from the [SD card](/sd-card) without a computer. You can also use its menu to change the feed rate or turn on things like a fan. What you can do depends on the panel and your config.

{::nomarkdown}
<span id="what-can-you-do-with-a-panel"></span>
<span id="supported-panel-types"></span>
<span id="next-steps"></span>
{:/nomarkdown}

## Choose a panel

{::nomarkdown}
<span id="reprapdiscount-full-graphic-smart-controller"></span>
{:/nomarkdown}

- The [RepRapDiscount Full Graphic Smart Controller](/panel#reprap-discount-glcd) (RRD GLCD) has a screen and a knob you can turn and press.
- The [Viki2](/panel#viki2-from-panucattcom) has a screen, knob and SD slot.
- The [Universal Panel Adapter](/extensions/universal-panel-adapter#config-v1) lets you use some older I2C or parallel displays. Check your panel's connector and program the adapter before you plug it in.

Those setups use Smoothie V1. On a V2 Prime, the [GLCD breakout](/extensions/glcd-breakout#configuration) lets you use the stop button, encoder button and buzzer of the RRD GLCD. Smoothie V2 does not have a Panel driver for the screen, menu, jog wheel or SD slot.

{::nomarkdown}
<span id="reprapdiscount-glcd"></span>
<span id="viki2"></span>
<span id="universal-panel-adapter"></span>
<span id="getting-started"></span>
{:/nomarkdown}

## Wire it and turn it on

Follow the [wiring for your panel](/panel), then turn it on in your config. Check that the display and buttons work before trying to move the machine. See the [Panel menu examples](/panel#custom-menu-entries) if you want to add your own commands.

A panel stop button can halt the firmware if the firmware supports it. To cut machine power you still need an [emergency-stop circuit](/emergencystop).

{::nomarkdown}
<span id="alternative-touchscreen-control"></span>
<span id="related-documentation"></span>
{:/nomarkdown}

## Use a touchscreen

If you want a touchscreen, see [Smoopi](/smoopi) for how to connect a Raspberry Pi and screen.
