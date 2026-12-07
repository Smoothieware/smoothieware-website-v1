---
title: "RRD GLCD adapter"
permalink: /rrdglcdadapter
---

## RRD GLCD Adapter board

Use this adapter to connect a RepRapDiscount Full Graphic Smart Controller to a Smoothieboard V1. This adapter allows you to connect a [Reprapdiscount GLCD panel](/panel) to a Smoothieboard easily. All of the panel's functionalities are available:

- Display
- Encoder selector
- Button
- Buzzer
- SD card

This adapter is designed for Smoothieboard V1 and is not compatible with V2 hardware.

### Display Options Comparison

For Smoothieboard V1, the options are the Smoothiepanel (recommended), the RRD GLCD with this adapter, and various LCD character displays. For V2, ST7920-based and TM1638-based displays have built-in support. If you have a V2 board or a different display, see the [panel guide](/panel) for the wiring and driver for your board.

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2.jpg"><img src="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2.jpg" alt="GLCD Adapter" style="width: 80%; max-width: 100%; height: auto;"/></a>
</div>
{:/nomarkdown}

### Open Hardware

The Source is on [GitHub](https://github.com/llegoff/GlcdAdapter2)

### Getting one

The RRDGLCD Adapter can be found from various electronics suppliers, or built from the [GitHub source](https://github.com/llegoff/GlcdAdapter2).

### Assembly

Place the 3-pin connectors below the PCB

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_kit.jpg"><img src="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_kit.jpg" alt="GLCD Adapter Kit" style="width: 80%; max-width: 100%; height: auto;"/></a>
</div>
{:/nomarkdown}

And solder

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_weld0.jpg"><img src="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_weld0.jpg" alt="GLCD Adapter Soldering" style="width: 80%; max-width: 100%; height: auto;"/></a>
</div>
{:/nomarkdown}

Mount the EXP1 & EXP2 connectors, and solder

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_orig.jpg"><img src="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_orig.jpg" alt="GLCD Adapter Original" style="width: 80%; max-width: 100%; height: auto;"/></a>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/rrdglcdvo.png"><img src="https://assets.smoothieware.org/images/rrdglcdadapter/rrdglcdvo.png" alt="RRDGLCD Version" style="width: 80%; max-width: 100%; height: auto;"/></a>
</div>
{:/nomarkdown}

On some RRDGLCD the connector are reversed

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_copy.jpg"><img src="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_copy.jpg" alt="GLCD Adapter Copy" style="width: 80%; max-width: 100%; height: auto;"/></a>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/rrdglcdcopy.png"><img src="https://assets.smoothieware.org/images/rrdglcdadapter/rrdglcdcopy.png" alt="RRDGLCD Copy" style="width: 80%; max-width: 100%; height: auto;"/></a>
</div>
{:/nomarkdown}

### Power supply

If Smoothieboard has a good 5V regulator, or a 5V power supply, the panel of the power supply can be drawn from this one by means of a diode (ex 1N5817).

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_power1.jpg"><img src="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_power1.jpg" alt="GLCD Adapter Power Supply" style="width: 80%; max-width: 100%; height: auto;"/></a>
</div>
{:/nomarkdown}

If not, please install a voltage regulator Recom 785.0-1

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_power2.jpg"><img src="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_power2.jpg" alt="GLCD Adapter Voltage Regulator" style="width: 80%; max-width: 100%; height: auto;"/></a>
</div>
{:/nomarkdown}

The diode and regulator may be mounted at the same time.

### Configuration

The adapter is configured for Smoothieboard v1.0a and newer.

For v1.0 Smoothieboard, configure the PCB

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_config1.jpg">
    <img src="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_config1.jpg" alt="GLCD Adapter Configuration" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
</div>
{:/nomarkdown}

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_config2.jpg">
    <img src="https://assets.smoothieware.org/images/rrdglcdadapter/glcdav2_config2.jpg" alt="GLCD Adapter Configuration 2" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
</div>
{:/nomarkdown}

Cut the jumper track, and drop a welding goute on the other part of the jumper.

### Use

Solder the connector missing

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/glcdv2_smoothie.png">
    <img src="https://assets.smoothieware.org/images/rrdglcdadapter/glcdv2_smoothie.png" alt="GLCD Adapter Smoothieboard" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
</div>
{:/nomarkdown}

The adapter needs firmware newer than October 2014. See [Flashing Smoothie firmware](/flashing-smoothie-firmware).

Edit the config file on the µSD (see [SD card](/sd-card)). Add these lines:

```markdown
# config settings
panel.enable                          true              # set to true to enable the panel code
panel.lcd                             reprap_discount_glcd     # set type of panel
panel.spi_channel                     0                 # spi channel to use  ; GLCD EXP1 Pins 3,5 (MOSI, SCLK)
panel.spi_cs_pin                      0.16              # spi chip select     ; GLCD EXP1 Pin 4
panel.encoder_a_pin                   3.25!^            # encoder pin         ; GLCD EXP2 Pin 3
panel.encoder_b_pin                   3.26!^            # encoder pin         ; GLCD EXP2 Pin 5
panel.click_button_pin                1.30!^            # click button        ; GLCD EXP1 Pin 2
panel.buzz_pin                        1.31              # pin for buzzer      ; GLCD EXP1 Pin 1
panel.back_button_pin                 2.11!^            # 2.11 menu back      ; GLCD EXP2 Pin 8
# setup for external sd card on the GLCD which uses the onboard sdcard SPI port
panel.external_sd                     true              # set to true if there is an extrernal sdcard on the panel
panel.external_sd.spi_channel         1                 # set spi channel the sdcard is on
panel.external_sd.spi_cs_pin          0.28              # set spi chip select for the sdcard (or any spare pin)
panel.external_sd.sdcd_pin            0.27!^            # sd detect signal (set to nc if no sdcard detect) (or any spare pin)
```

If you do not want to use the buzzer, leaving out the `panel.buzz_pin` line will leave the pin floating.

The adapter has no pull-down on that pin, so the buzzer can stay on. Solder a pull-down resistor onto the adapter or set up a [Switch output](/switch) to pull the pin down:

```text
switch.nonoise.enable                        true
switch.nonoise.output_pin                    1.31v
switch.nonoise.output_type                   digital
```

This will create a pseudo-switch that does nothing, but it will enable the pull-down on the pin.

You have to leave out the `panel.buzz_pin` line.

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/adapter.jpg">
    <img src="https://assets.smoothieware.org/images/rrdglcdadapter/adapter.jpg" alt="GLCD Adapter" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
</div>
{:/nomarkdown}

The V1 of this adapter was not capable of accessing the panel's SD card slot.

This functionality can be made available on the v1 by cutting track on PCB

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/gcldv1_03.jpg">
    <img src="https://assets.smoothieware.org/images/rrdglcdadapter/gcldv1_03.jpg" alt="GLCD Adapter V1" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
</div>
{:/nomarkdown}

And soldering a cable under the PCB

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/rrdglcdadapter/gcldv1_04.jpg">
    <img src="https://assets.smoothieware.org/images/rrdglcdadapter/gcldv1_04.jpg" alt="GLCD Adapter V1 Soldering" style="width: 80%; max-width: 100%; height: auto;"/>
  </a>
</div>
{:/nomarkdown}

## Appendix: V2 configuration from the older wiki

This adapter is made for Smoothieboard V1. The older wiki also had the V2 (INI) form of the settings below. It was written with the V1 pin names (LPC1769 pins), so it has not been checked against the current V2 hardware and pin names. Check the pins against the [V2 pin documentation](/pin-configuration) before using it. The adapter assembly and configuration-port instructions above apply to the V1 adapter, and so do the buzzer and soldering instructions.

```ini
[panel]
enable = true                      # set to true to enable the panel code
lcd = reprap_discount_glcd         # set type of panel
spi_channel = 0                    # spi channel to use  ; GLCD EXP1 Pins 3,5 (MOSI, SCLK)
spi_cs_pin = P0_16                 # spi chip select     ; GLCD EXP1 Pin 4
encoder_a_pin = P3_25!^            # encoder pin         ; GLCD EXP2 Pin 3
encoder_b_pin = P3_26!^            # encoder pin         ; GLCD EXP2 Pin 5
click_button_pin = P1_30!^         # click button        ; GLCD EXP1 Pin 2
buzz_pin = P1_31                   # pin for buzzer      ; GLCD EXP1 Pin 1
back_button_pin = P2_11!^          # 2.11 menu back      ; GLCD EXP2 Pin 8

[panel.external_sd]
enable = true                      # set to true if there is an external sdcard on the panel
spi_channel = 1                    # set spi channel the sdcard is on
spi_cs_pin = P0_28                 # set spi chip select for the sdcard (or any spare pin)
sdcd_pin = P0_27!^                 # sd detect signal (set to nc if no sdcard detect) (or any spare pin)
```

As there is no pull-down on the buzzer, it will keep buzzing. To avoid this, you can either solder a pull-down resistor on the adapter board or you can use this little hack:

```ini
[switch]
nonoise.enable = true
nonoise.output_pin = P1_31v
nonoise.output_type = digital
```
