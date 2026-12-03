---
title: "Override warning"
permalink: /override-warning
---

{::nomarkdown}
<span id="config-override-warning"></span>
{:/nomarkdown}

**Override doing its job but the user not realizing the full extents of its effects**

If you are here because you are editing your configuration file, but none of the changes you make seem to have any effect on the machine's behavior, it's possible your config-override file is "overriding" (it's its job) the main config file's settings, so you are seeing those override settings in action, not the settings you are modifying. Check `config-override` on the SD card.

This is a fairly common situation for users who have set everything up, then go back to change something in the config, only to see no effect, because they do not remember or realize they have a config-override set up. So if you are modifying the config, think about the override and its effects, and if at all possible, while debugging issues, simply remove your config-override file (save it first, of course).

If you changed a setting in the main config and the machine still uses the old value, the reason is that Smoothie loads `config-override` after the main config, and puts the saved value back.

## What is Config Override?

The config-override file is a special file that Smoothie uses to store settings that should take precedence over your main configuration file. This is particularly useful when you want to save calibration values or other settings that shouldn't be in your main config file. Use the override to keep things you set from the console, such as calibration values. See [configuration overrides](/configuring-smoothie#config-overrides) for the commands that save and load it.

### Enabling Config Override

{::nomarkdown}
<versioned orientation="horizontal">
<v1>
{:/nomarkdown}

In Smoothieware V1, the config-override file is automatically active if it exists on your SD card: you do not need to enable it. If the SD card has a file called `config-override`, Smoothie loads it at startup.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

To have Smoothie load `config-override` at startup, set this in `config.ini`:

```
[general]
config-override = true
```

In Smoothieware V2, config-override must be explicitly enabled. Without this setting any existing override file is ignored, and only your main config file is used. Leave the setting off if you want to start with just the main config. The file is called `config-override`, with no extension.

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
