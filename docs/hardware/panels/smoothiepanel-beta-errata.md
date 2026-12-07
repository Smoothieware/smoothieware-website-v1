---
title: "SmoothiePanel beta errata"
permalink: /smoothiepanel-beta-errata
---

{::nomarkdown}
<span id="smoothiepanel-beta-proto1-errata"></span>
{:/nomarkdown}

The limited release Smoothiepanel Beta Proto1 boards have a couple of bugs and gotchas that are documented here. These notes are for the limited-run [SmoothiePanel Beta Proto1](/smoothiepanel-beta). Check which board you have before following the wiring or rework below.

## Known Issues

### Power Requirements

The panel takes 5 V and makes its own 3.3 V. It does not need a separate 3.3 V supply.

### I2C Port Pinout

JP2 and JP3 are both I2C ports with the same pinout.

The pinout is listed near the JP3 connector.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Important:</strong> The <code>sda</code> and <code>scl</code> labels are backwards on the silkscreen.
</sl-alert>
{:/nomarkdown}

On a related note, the Smoothieboard Beta run from TrinityLabs has a different I2C pinout, so watch out for that too: check its I2C header on the [Smoothieboard Beta](/smoothieboard-beta).

It is wired `3v3 sda scl gnd` instead of `3v3 gnd sda scl`.

### Resistor Grounding

R10 and R21 are unpopulated in the prototype.

With those pads left floating, the panel can work intermittently: *sometimes working* and *sometimes not working*, for random static-electricity related reasons.

The bottom pad of each resistor needs to be tied to ground to solve this problem.

### Click Encoder

The click encoder signal is not transmitted over the I2C bus.

`ENC_A` and `ENC_B` will need to be wired to two pins.

The suggested pins are {::nomarkdown}<pin>1.22</pin>{:/nomarkdown} and {::nomarkdown}<pin>1.23</pin>{:/nomarkdown}.

### I2C Pull-ups

The I2C port pull-ups are not populated, which may be a problem for some users.

These are R7 and R8, and anything in the general vicinity of 1k to 10k should work.

A smaller resistance value should generally lead to more stable communications that can run at higher speed. If the bus already has pull-ups on another board, those count too when you work out the total pull-up resistance.
