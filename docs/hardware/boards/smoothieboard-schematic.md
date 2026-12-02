---
permalink: /smoothieboard-schematic
layout: default
title: Smoothieboard Schematic
---

{::nomarkdown}
<span id="smoothieboard-schematic"></span>
{:/nomarkdown}

## About the Schematic

The Smoothieboard schematic is fully open-source hardware, licensed under the [CERN OHL v.1.2](http://www.ohwr.org/projects/cernohl/wiki). All Smoothieboard hardware files can be found on GitHub: [github.com/Smoothieware/Smoothieboard](https://github.com/Smoothieware/Smoothieboard).

This is the schematic reference for Smoothieboard V1. Check the revision printed on your PCB before using a drawing to trace a signal or find a part.

## Access the Schematic Files

- [Schematic PDF](https://github.com/Smoothieware/Smoothieboard/blob/master/smoothieboard-5driver-schematic.pdf)
- [Schematic source](https://github.com/Smoothieware/Smoothieboard/blob/master/smoothieboard-5driver.sch)
- [PCB layout source](https://github.com/Smoothieware/Smoothieboard/blob/master/smoothieboard-5driver.brd)
- [Parts and connector lists](https://github.com/Smoothieware/Smoothieboard#smoothieboard)
- [Mounting hole template](https://github.com/Smoothieware/Smoothieboard/blob/master/mounting_hole_template.pdf) ([SVG](https://github.com/Smoothieware/Smoothieboard/blob/master/mounting_hole_template.svg))

The repository includes the schematic diagrams (PDF and source files), the PCB layout files, the bill of materials (BOM), Gerber files for manufacturing, assembly drawings and 3D models (as listed by the older wiki page, check the repository for what is there for your revision).

## Viewing the Schematic

Open the PDF if you just need to look up a signal. To inspect the tracks and parts together, open the Eagle schematic and board files in your PCB editor, or browse them with GitHub's file viewer. The older wiki page said you could open the source files in KiCad. The V1 files are Eagle files, so use Eagle (or a tool that imports Eagle files).

## Board Versions

Different versions of the Smoothieboard have different schematics: Smoothieboard V1 is the main production version, Smoothieboard V2 is the latest generation (see its separate documentation), and there are historical alpha and beta development versions. Make sure you are looking at the schematic for your specific board version; the version is printed on the PCB itself. For the first four-axis board, see the [beta board reference](/smoothieboard-beta). For V2 Prime, use the [Prime schematic](/smoothieboard-v2-schematic). The [board guide](/smoothieboards) can help you identify which one you have.

## Additional Resources

For wiring, start with the [pinout](/pinout) and [wiring guide](/how-to-wire). Use the [LPC1769 pin list](/lpc1769-pin-usage) if you need to match an MCU pin to a function. If a board is already wired and something isn't working, see [Troubleshooting](/troubleshooting) (hardware troubleshooting).

## Contributing

If you find a mistake in the design files, [open an issue in the hardware repository](https://github.com/Smoothieware/Smoothieboard/issues). Include the board revision and the connector or signal you checked. If you have a fix, you can send it as a pull request, or discuss it with the [community forums](/community). We welcome contributions and bug reports!

## License

The repository lists the hardware license as [CERN Open Hardware Licence v1.2 or later](https://github.com/Smoothieware/Smoothieboard/blob/master/cern_ohl_v_1_2.txt). This means you are free to study the design, make modifications, distribute the original or modified designs, and manufacture and sell boards based on these designs. See the license file in the repository for full details.
