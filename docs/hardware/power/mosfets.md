---
title: "MOSFETs"
permalink: /mosfets
---

{% include hardware/power/mosfets-for-include.md %}

## Add up the loads on one input {#heater-load-example}

When the bed and hotend share a power feed, add their currents at full power. Both can be heating when a print starts. A fuse, wire or connector that carries both loads must handle that total.

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

Take a 12 V printer with a 144 W bed and a 36 W hotend. The bed draws **12 A** and the hotend **3 A**. Each fits an individual large output, but the two large outputs share the same **12.5 A** input connector. Running both through it would put **15 A** through that connector.

The drawing puts the bed on the first large output (2.7) and the hotend on a separately fed small output (2.4). Feed both groups from the supply. At 3 A the hotend is already at the small output’s limit. If your cartridge draws more, choose an output or external switch rated for it.

[![Bed on the large output and hotend on a separately powered small output](/images/smoothieboard-v1/smoothieboard-v1-heating-example.svg)](/images/smoothieboard-v1/smoothieboard-v1-heating-example.svg)

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

On Prime the bed, hotend and switched fans draw from VFET. For example, a 120 W bed and a 48 W cartridge on 24 V draw **5 A + 2 A = 7 A** before you add the fans. Check the bed current against BED OUT, the cartridge current against HE_A, and the total against the supply feed, connectors and fuse on your machine. A spare output does not increase the feed’s rating.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}
