{::nomarkdown}
<span id="panel-guide"></span>
{:/nomarkdown}

A panel is the combination of a screen and some kind of input method (buttons, encoder, touchscreen) attached to the machine. This allows you to control your machine without a computer connection.

With a panel connected to your Smoothieboard, you can:

- Move the machine: jog axes to position your tool or workpiece
- Start print jobs: browse and run files from the [SD card](/sd-card)
- Monitor status: view temperatures, positions, and progress
- Adjust settings: change feed rates, temperatures, and other parameters
- Emergency stop: quickly halt the machine if needed
- Control accessories: turn fans, lights, and other devices on and off

What you can do depends on the panel and your config.

{::nomarkdown}
<span id="what-can-you-do-with-a-panel"></span>
<span id="supported-panel-types"></span>
<span id="next-steps"></span>
{:/nomarkdown}

## Choose a panel

{::nomarkdown}
<span id="reprapdiscount-full-graphic-smart-controller"></span>
{:/nomarkdown}

Smoothieboard supports several types of panels:

- The [RepRapDiscount Full Graphic Smart Controller](/panel#reprap-discount-glcd) (RRD GLCD, also called RepRapDiscount GLCD) is the most common panel used with Smoothieboard. It has a graphical LCD with a knob you can turn and press (rotary encoder), and full graphical display capabilities.
- The [Viki2](/panel#viki2-from-panucattcom) is an advanced panel with a larger screen, a knob and an SD slot.
- The [Universal Panel Adapter](/extensions/universal-panel-adapter#config-v1) lets you connect various panel types, including some older I2C or parallel displays, using a standard interface. Check your panel's connector and program the adapter before you plug it in.

Those setups use Smoothie V1. On a V2 Prime, the [GLCD breakout](/extensions/glcd-breakout#configuration) lets you use the stop button, encoder button and buzzer of the RRD GLCD. Smoothie V2 does not have a Panel driver for the screen, menu, jog wheel or SD slot.

{::nomarkdown}
<span id="reprapdiscount-glcd"></span>
<span id="viki2"></span>
<span id="universal-panel-adapter"></span>
<span id="getting-started"></span>
{:/nomarkdown}

## Wire it and turn it on

To use a panel with your Smoothieboard:

1. Choose your panel: select one of the supported panel types above.
2. Wire the panel: connect it to your Smoothieboard (see the wiring guide for your specific panel).
3. Configure Smoothie: modify your config file to enable panel support.
4. Test: power on and verify the panel displays correctly.

Follow the [wiring for your panel](/panel), then turn it on in your config. Check that the display and buttons work before trying to move the machine. See the [Panel menu examples](/panel#custom-menu-entries) if you want to add your own commands.

The [Panel](/panel) page has the details on wiring and configuring your specific panel type: wiring diagrams for each panel type, complete configuration examples, troubleshooting information, custom menu configuration and screen layout customization.

A panel stop button can halt the firmware if the firmware supports it. To cut machine power you still need an [emergency-stop circuit](/emergencystop).

{::nomarkdown}
<span id="alternative-touchscreen-control"></span>
<span id="related-documentation"></span>
{:/nomarkdown}

## Use a touchscreen

If you prefer a touchscreen interface, consider [Smoopi](/smoopi), which provides color touchscreen control using a Raspberry Pi, with a modern graphical interface and touch controls instead of a traditional LCD panel. See it for how to connect a Raspberry Pi and screen.

## Related documentation

- [Panel](/panel): complete panel documentation with wiring and configuration
- [Smoothieboard](/smoothieboards): main board documentation
- [Smoopi](/smoopi): touchscreen control interface
- [SD Card](/sd-card): managing files for printing
