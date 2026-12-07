---
title: "Missing web interface"
permalink: /missing-web-interface/
---

## Why is my web interface missing?

If your V1 board is reachable over the [network](/network) and sent you here, it probably can't find the web interface files on the SD card.

## The reason

### Flash memory limitations

Older firmware kept the web interface in the board's 512 kB of flash. Moving the files to the SD card made room for firmware code.

### The solution is to use the SD card {#the-solution-sd-card-storage}

Keep the interface files on the SD card. The board can serve them from there.

### Why you're missing it

If your card was set up for older firmware, the files may never have been copied to it.

## Easy fix

Copy the Webif pack to the card.

## Next step

Follow [Installing the web interface](/install-web-interface) to download the files and put them in the right folder.
