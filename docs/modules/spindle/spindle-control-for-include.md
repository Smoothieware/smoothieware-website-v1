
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

The spindle is the main effector on your CNC mill or router. It holds the end mill or drill bit, makes it turn and removes material. While manual control is sometimes fine (turn it on before starting your G-code, off when you are done), it is much neater to have G-codes control it automatically: put an ON G-code at the beginning of your G-code file and an OFF G-code at the end, and you don't have to think about it anymore. You can turn it on by hand, or have Smoothie do it for you with [M3](/m3) at the start of the job and [M5](/m5) at the end.

## Choosing a Control Method

First thing you need to do is choose which component on the Smoothieboard is going to control your spindle. Look at what your spindle controller takes as an input. If it only needs an on/off signal, see the [Switch module](/switch). If it also needs a speed signal, see the options below.

## Controlling using a VFD

A VFD, or Variable Frequency Drive, is a box that takes mains power, transforms it into the voltage your spindle needs, and varies the frequency to control the speed of rotation of the spindle. If you are using a VFD to power your spindle, you can use your Smoothieboard to control the VFD, start the spindle and control its speed. Smoothieboard connects to the drive's **control inputs**. The drive's motor outputs go to the spindle.

### Two Methods Available

On Smoothie V1, the [Spindle module](/spindle-module) can control a drive using [an analog speed signal](/spindle-module#analog-spindle) or [Modbus](/spindle-module#modbus-spindle), depending on the drive. There are two methods: Modbus, or an analog signal.

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="star"></sl-icon>
  <strong>Recommended Method:</strong> Using a VFD is the preferred way to control your spindle for best performance and safety.
</sl-alert>
{:/nomarkdown}

If your drive takes 0–10 V for speed and has a separate run input, the [Analog Spindle Control Breakout](/extensions/analog-spindle-control-breakout#configuration) takes a PWM signal from Smoothieboard V2 Prime and gives you an isolated 0–10 V output and a separate run contact. Check the drive manual for both inputs before wiring them.

## Controlling using mosfets

If you are not using a VFD, an alternative is to use one of the MOSFETs on the Smoothieboard to control the spindle. If you have a small DC spindle, you may be able to switch it with a MOSFET. Check the [output limits for your board](/mosfets-table) against the spindle's voltage and current, including startup current, before trying it. See [controlling a spindle with a MOSFET](/spindle-mosfet-control) for the wiring and configuration.
