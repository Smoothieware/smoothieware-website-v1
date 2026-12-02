
## MOSFETs Table

This page documents the MOSFET outputs available on Smoothieboard and their specifications. MOSFETs are used to control high-power devices like heated beds, hotends, fans and other accessories. Check the rating of the output you plan to use before you connect the load. See [MOSFET wiring](/mosfets) for how the outputs switch.

### MOSFET Specifications

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

| Pair | Pin | Output | Supply | Current limit | Common use |
| --- | --- | --- | --- | --- | --- |
| Big | <pin>2.7</pin> | X15 | X13 | 12 A | Heated bed |
| Big | <pin>2.5</pin> | X10 | X13 | 12 A | |
| Small | <pin>2.4</pin> | X7 | X6 | 3 A | Hotend |
| Small | <pin>2.6</pin> | X8 | X6 | 3 A | Fan |
| Mixed | <pin>1.23</pin> | X16 | VBB | 12 A | Second hotend |
| Mixed | <pin>1.22</pin> | X9 | VBB | 3 A | Accessories |

### Understanding MOSFET Pairs

Smoothieboard has three MOSFET pairs:

#### Big MOSFETs Pair (P{::nomarkdown}<pin>2.7</pin>{:/nomarkdown} and P{::nomarkdown}<pin>2.5</pin>{:/nomarkdown})

- Current capacity: 12A each
- Power input: Shared between the two outputs (between P{::nomarkdown}<pin>2.7</pin>{:/nomarkdown} and P{::nomarkdown}<pin>2.5</pin>{:/nomarkdown} terminals)
- Typical use: Heated bed (high current devices)
- Note: Both outputs share the same power input

#### Small MOSFETs Pair (P{::nomarkdown}<pin>2.4</pin>{:/nomarkdown} and P{::nomarkdown}<pin>2.6</pin>{:/nomarkdown})

- Current capacity: 3A each
- Power input: Shared between the two outputs (between P{::nomarkdown}<pin>2.6</pin>{:/nomarkdown} and P{::nomarkdown}<pin>1.23</pin>{:/nomarkdown} terminals)
- Typical use: Hotend 0 and fan (moderate current devices)
- Note: Both outputs share the same power input

#### Mixed MOSFETs Pair (P{::nomarkdown}<pin>1.23</pin>{:/nomarkdown} and P{::nomarkdown}<pin>1.22</pin>{:/nomarkdown})

- Current capacity: P{::nomarkdown}<pin>1.23</pin>{:/nomarkdown}: 12A, P{::nomarkdown}<pin>1.22</pin>{:/nomarkdown}: 3A
- Power input: Taken directly from VBB (main power supply)
- Typical use: P{::nomarkdown}<pin>1.23</pin>{:/nomarkdown} for Hotend 1, P{::nomarkdown}<pin>1.22</pin>{:/nomarkdown} for accessories
- Note: These outputs use the main VBB power supply

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

| Output | Controlling Pin | Current Rating | Typical Use |
|--------|-----------------|----------------|-------------|
| Hotend A | {::nomarkdown}<pin>PJ6</pin>{:/nomarkdown} | ~5A | Primary hotend heater |
| Hotend B | {::nomarkdown}<pin>PJ7</pin>{:/nomarkdown} | ~5A | Secondary hotend heater |
| Fan 1 | {::nomarkdown}<pin>PJ8</pin>{:/nomarkdown} | ~5A | Part cooling fan |
| Fan 2 | {::nomarkdown}<pin>PJ9</pin>{:/nomarkdown} | ~5A | Auxiliary fan |
| Bed | {::nomarkdown}<pin>PJ10</pin>{:/nomarkdown} | ~10-12A | Heated bed (dual parallel FETs) |
| SSR1 | Logic output | mA | External SSR control |
| SSR2 | Logic output | mA | External SSR control |

### Understanding MOSFET Outputs

These are the output groups on V2 Prime.

#### Low-Current FETs (Hotend A, Hotend B, Fan 1, Fan 2)

- Current capacity: ~5A each
- Power input: Shared VFET rail (2× XT30 connectors)
- Safety feature: High-side PFET watchdog can cut power to all 4 outputs
- Note: All share the same power source, controlled by safety watchdog

#### Bed FET

- Current capacity: ~10-12A (dual parallel MOSFETs)
- Power input: Direct from VFET (not through PFET watchdog)
- Typical use: Heated bed
- Note: Independent of the safety watchdog, for bed stability. The cutoff for the four fan and hotend outputs does not cut this rail

#### SSR Outputs

- Current capacity: Milliamps (logic level signals), control signals only
- Use: Control external solid-state relays for high-power loads

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Important Safety Notes

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Current Limits:</strong> Do not exceed the maximum current ratings. Big MOSFETs can handle up to 12A, small MOSFETs up to 3A. Exceeding these limits can damage the board.
</sl-alert>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>Shared Power:</strong> MOSFETs in the same pair share their power input. Make sure your power supply can handle the combined load of both outputs in a pair.
</sl-alert>
{:/nomarkdown}

### Configuration

Check the pin for the output and board revision you are using before editing the configuration.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Example for configuring a heated bed on P{::nomarkdown}<pin>2.7</pin>{:/nomarkdown}:

```
temperature_control.bed.heater_pin     2.7
```

Example for configuring a hotend on P{::nomarkdown}<pin>2.4</pin>{:/nomarkdown}:

```
temperature_control.hotend.heater_pin  2.4
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

Start with the configuration for your board revision. Pin assignments can differ between revisions. Check your board's schematic and config sample before setting a heater pin. See [setting up a heater](/temperaturecontrol) for the other settings in `[temperature control]`.

The older wiki gave these V2 examples, using V1 pin numbers. They have not been checked against the current V2 firmware, and the section names do not match the current config format. Use them only to see which pin each example meant.

```ini
[temperature_control.bed]
heater_pin = 2.7
```

```ini
[temperature_control.hotend]
heater_pin = 2.4
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

### Related Documentation

- [Smoothieboard](/smoothieboards) - Main board documentation
- [Temperature Control](/temperaturecontrol) - Configuring heaters
- [Pinout](/pinout) - Complete pinout diagram
- [How to Wire](/how-to-wire) - Wiring tutorials and best practices
