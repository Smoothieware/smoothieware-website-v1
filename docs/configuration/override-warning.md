---
title: "Override warning"
permalink: /override-warning
---

{::nomarkdown}
<span id="config-override-warning"></span>
{:/nomarkdown}

If you changed a setting in the main config and the machine still uses the old value, check `config-override` on the SD card. Smoothie can load it after the main config and put the saved value back.

## What is Config Override?

Use the override to keep things you set from the console, such as calibration values. See [configuration overrides](/configuring-smoothie#config-overrides) for the commands that save and load it.

### Enabling Config Override

{::nomarkdown}
<versioned orientation="horizontal">
<v1>
{:/nomarkdown}

If the SD card has a file called `config-override`, Smoothie loads it at startup.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

To have Smoothie load `config-override` at startup, set this in `config.ini`:

```
[general]
config-override = true
```

Leave the setting off if you want to start with just the main config. The file is called `config-override`, with no extension.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## How to Check for Override Issues

If your configuration changes aren't taking effect:

{::nomarkdown}
<versioned orientation="horizontal">
<v1>
{:/nomarkdown}

1. Check if you have a `config-override` file on your SD card (no extension)
2. If it exists, Smoothie loads it on every boot
3. Review its contents to see what settings are being overridden
4. Copy the file somewhere safe, then temporarily move it off the card and reset the board
5. Remember to save a backup before removing any files

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

1. First check if `general.config-override` is set to `true` in your `[general]` section—if `false` or missing, config-override is disabled
2. If enabled, check if you have a `config-override` file on your SD card
3. Review its contents to see what settings are being overridden
4. Set `config-override = false` and reset the board to test with just the main config
5. Remember to save a backup before removing any files

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

## When to Use Config Override

Config override is most useful for:

- Storing calibration values that you've dialed in
- Keeping machine-specific settings separate from your main config
- Saving supported settings with `M500` without editing the main config file

## Best Practices

- Document what settings you've saved to config-override
- Keep a backup of your override file

{::nomarkdown}
<versioned orientation="horizontal">
<v1>
{:/nomarkdown}

- When troubleshooting, temporarily remove the config-override file to isolate issues
- Consider whether a setting should be in main config or override

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

- When troubleshooting, set `config-override = false` to disable override without deleting the file (just change it back to `true` when done)
- When migrating from V1, remember to add `config-override = true` to your `[general]` section if you want this feature enabled
- Consider whether a setting should be in main config or override

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}
