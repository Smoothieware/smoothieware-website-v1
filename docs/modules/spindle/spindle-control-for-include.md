
{::nomarkdown}
<span id="spindle-control"></span>
{:/nomarkdown}

<!-- learning-diagram:50-spindle-module -->
{::nomarkdown}
<figure id="learning-diagram-50-spindle-module" style="clear: both; max-width: 960px; margin: 2rem auto; scroll-margin-top: 16vh;">
  <a href="https://assets.smoothieware.org/images/learning-diagrams/50-spindle-module.svg">
    <img src="https://assets.smoothieware.org/images/learning-diagrams/50-spindle-module.svg" alt="The spindle command becomes a configured output: Smoothie can drive a VFD, PWM output, or digital control signal." loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; border-radius: 0.1rem;"/>
  </a>
  <figcaption style="margin-top: 0.6rem; font-size: 0.92rem; opacity: 0.82; text-align: center;">The spindle command becomes a configured output <a href="#learning-diagram-50-spindle-module" aria-label="Permanent link to The spindle command becomes a configured output" style="margin-left: 0.35rem; text-decoration: none;">#</a></figcaption>
</figure>
{:/nomarkdown}

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/temporary/cnc-spindle-generic.jpg">
  <img src="https://assets.smoothieware.org/images/temporary/cnc-spindle-generic.jpg" alt="A spindle motor" style="width: 350px; max-width: calc(100% - 1rem); height: auto; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

The spindle turns the cutter on your mill or router. You can turn it on by hand, or have Smoothie do it for you with [M3](/m3) at the start of the job and [M5](/m5) at the end.

## Choosing a Control Method

First, look at what your spindle controller takes as an input. If it only needs an on/off signal, see the [Switch module](/switch). If it also needs a speed signal, see the options below.

## Controlling using a VFD

A variable frequency drive (VFD) supplies power to the spindle and varies the frequency to change its speed. Smoothieboard connects to the drive's **control inputs**. The drive's motor outputs go to the spindle.

### Two Methods Available

On Smoothie V1, the [Spindle module](/spindle-module) can control a drive using [an analog speed signal](/spindle-module#analog-spindle) or [Modbus](/spindle-module#modbus-spindle), depending on the drive.

If your drive takes 0–10 V for speed and has a separate run input, the [Analog Spindle Control Breakout](/extensions/analog-spindle-control-breakout#configuration) takes a PWM signal from Smoothieboard V2 Prime and gives you an isolated 0–10 V output and a separate run contact. Check the drive manual for both inputs before wiring them.

## Controlling using mosfets

If you have a small DC spindle, you may be able to switch it with a MOSFET. Check the [output limits for your board](/mosfets-table) against the spindle's voltage and current, including startup current, before trying it. See [controlling a spindle with a MOSFET](/spindle-mosfet-control) for the wiring and configuration.
