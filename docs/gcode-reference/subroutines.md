---
permalink: /subroutines
title: O-word Subroutines
---

{::nomarkdown}
<span id="o-word-subroutines"></span>
{:/nomarkdown}

{::nomarkdown}
<versioned orientation="vertical">
<v1>O-word subroutines are not available in Smoothieware V1.</v1>
<v2>
{:/nomarkdown}

If you keep sending the same group of commands, give it a name and call it when you need it. Start with `o <name> sub` and finish with `o <name> endsub`. To run those lines, send `o <name> call`.

```gcode
o park sub
G0 Z20
G0 X0 Y0
M5
o park endsub

o park call
```

A space is required between `o` and the name. The name may contain letters or numbers.

## Commands

| Command | Result |
|---------|--------|
| `o <name> sub` | Starts a definition and replaces an existing routine with the same name |
| `o <name> endsub` | Ends the active definition |
| `o <name> call` | Dispatches each stored line in order |
| `o <name> list` | Prints the stored lines; intended as a development aid |
| `o <name> save` | Writes the definition to `<name>.sub` in the current directory; intended as a development aid |

Smoothie stores definitions in RAM. They disappear on reset unless you save and load them from storage.

## Loading saved routines

`o park save` creates `park.sub` with the `sub` and `endsub` lines included. After a reset, use [`play`](/player#play) to read the file back into RAM, then call the routine when you need it.

The `save` command overwrites a file of the same name in the current working directory. Use [`cd`](/console-commands#cd) to choose the directory before saving.

## Limits

- Only one definition can be active on a console connection.
- Defining a name again replaces its old lines.
- Calling an undefined name reports an error.
- Calls dispatch stored commands without waiting for each move to finish before dispatching the next line. Normal planner ordering still applies.
- LinuxCNC parameters, expressions, conditionals, and loops are unavailable.

## Source

[`CommandShell.cpp`](https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/Firmware/src/CommandShell.cpp#L2195-L2347) implements the O-word command subset.
{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}
