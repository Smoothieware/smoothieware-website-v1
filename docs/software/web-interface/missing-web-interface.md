---
title: "Missing web interface"
permalink: /missing-web-interface/
---

## Why is my web interface missing?

If your V1 board is reachable over the [network](/network) and sent you here, it probably can't find the web interface files on the SD card.

You connected to your Smoothieboard over the [network](/network) and expected to be welcomed by the classic web interface. Instead, you received a webpage explaining that it is no longer available, and directing you here for information on how to resolve the issue.

## The reason

A web interface, even a small one, uses storage space on your Smoothieboard.

### Flash memory limitations

Previously, we stored the web interface in the same place as the compiled firmware: in the flash memory of the microcontroller. However, that memory is limited (512 kB), and as features are added to Smoothie, less and less space is available.

Removing the web interface from flash storage allows more space for compiled code and new features.

### The solution is to use the SD card {#the-solution-sd-card-storage}

We don't want to completely remove the interface, we just need a better place to store it. The SD card on your Smoothieboard can store thousands of times more data than the flash memory can, so it's the perfect place to store the web interface. The board can serve the files from there.

### Why you're missing it

Your SD card was shipped at a time when we did not yet include the web interface on the SD card (because it was in flash). So you don't have the interface in flash, and you don't have it on the SD card.

## Easy fix

The solution to this issue is simply to install the required files on your SD card. It's fast and easy: copy the Webif pack to the card.

## Next step

Follow [Installing the web interface](/install-web-interface) to download the files and put them in the right folder.
