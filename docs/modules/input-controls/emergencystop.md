---
title: "Emergency stop"
permalink: /emergencystop
---

{::nomarkdown}
<span id="emergency-stop-setup"></span>
{:/nomarkdown}

Plan what must stop when you press the button. Use a hard-wired stop that works even if the controller fails. The firmware halt can tell Smoothie why the machine stopped.

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  The machine must stay stopped when you release or reset the emergency-stop button. It needs a separate deliberate restart. See the <a href="https://cdn.sick.com/media/docs/8/78/678/special_information_guide_for_safe_machinery_en_im0014678.pdf#page=89">machinery safety guide</a> when planning the stop and reset.
</sl-alert>
{:/nomarkdown}

## Basic Emergency Stop Setup

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  <strong>E-stop wiring</strong><br><br>
  For safety reasons, emergency buttons are wired as NC (normally closed) switches. This makes sure that in case of a cable break, an emergency stop is triggered.
</sl-alert>
{:/nomarkdown}

To provide the bare minimum of safety, you should be able to stop all motors immediately in case of an accident.

To do so, you could just use the play/pause switch of the Smoothieboard, but as mentioned above, this could not work properly for several reasons.

Instead, you should rely on an external circuit that cuts the power for the steppers.

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/temporary/emergency-stop-generic.jpg">
    <img src="https://assets.smoothieware.org/images/temporary/emergency-stop-generic.jpg" alt="Emergency Stop Wiring 1" style="width: 640px; max-width: 100%; height: auto;"/>
  </a>
</div>
{:/nomarkdown}

The Emergency stop button can be wired directly in the + line of VBB to achieve this, but maybe the current for the stepper motors exceeds the ratings of the push button.

So it's a better idea to use a contactor/relay that switches the VBB and the Emergency stop button just switches the contactor/relay.

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/temporary/emergency-stop-generic.jpg">
    <img src="https://assets.smoothieware.org/images/temporary/emergency-stop-generic.jpg" alt="Emergency Stop Wiring 2" style="width: 640px; max-width: 100%; height: auto;"/>
  </a>
</div>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Logic Power Supply</strong><br><br>
  If you interrupt the VBB line for emergency stop, the Smoothieboard may be powered off as well if you use the voltage regulator on board to supply the MCU.

  If the controller needs to stay on, use the separate logic power input for your board. See <a href="/logic-power">logic power</a>.
</sl-alert>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  <strong>Contactor Coil Voltage</strong><br><br>
  Make sure that the rated voltage of your contactor coil is the same as your PSU output voltage! If that doesn't apply, you need to separate the pushbutton and coil circuit from the voltage switched by the contactor.
</sl-alert>
{:/nomarkdown}

This setup will stop all parts that are powered through the VBB connector.

But be aware that the Smoothieboard will continue to send pulse signals. If you release the emergency stop button, the drives will continue to move!

But there is a way to stop the Smoothieboard as well, described in the next chapter.

## Advanced Emergency Stop Setup Example

This wiring will stop all motor movement and all power outputs as long as they are powered through the VBB connector.

If you power them from another source, you need to add contactors for that supply or use the same circuit.

Below is an example of how a proper emergency stop circuit for my 3 axis CNC mill with a dual Y-axis and a VFD could be realized.

We assume all stepper drivers are external ones.

{::nomarkdown}
<div style="text-align: center; margin: 2rem 0;">
  <a href="https://assets.smoothieware.org/images/temporary/emergency-stop-generic.jpg">
    <img src="https://assets.smoothieware.org/images/temporary/emergency-stop-generic.jpg" alt="Emergency Stop Wiring 4" style="width: 640px; max-width: 100%; height: auto;"/>
  </a>
</div>
{:/nomarkdown}

We assume the mill is large, let's say 1.2m by 1.2m big, that means that a normal person needs more than one e-stop button because you want to make sure that you can reach one from every position around the machine.

The four buttons (S1 - S4, all NC) are simply wired in series, that means that if one is pressed, the contactors are all going to be switched off because they are no longer supplied with 24VDC.

The separate 24VDC power supply is needed because the external stepper drivers are supplied with a higher voltage, 60VDC for example, and getting contactors with that coil voltage is not easy.

The push button S5 is a normal OFF button, S6 is the ON button, K1 is the self-latching relay.

We have four 60VDC power supplies, one for each stepper driver, therefore we will use 4 separate contactors, one for each driver.

The VFD is powered via mains directly, so we will disconnect it as well.

<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>Stay Alive</strong><br><br>
  Working with mains voltage and even DC voltages above 50VDC is considered deadly! Make sure you know what you do or if not, ask a person with the necessary skills to help you!
</sl-alert>

{::nomarkdown}
<sl-alert variant="neutral" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  Maybe the VFD has an E-Stop input and I'm going to use that input and not the mains variant, but that needs to be checked for the certain VFD.
</sl-alert>
{:/nomarkdown}

The K1 relay is wired to the play/pause button ([see the details here](/kill-pause-button)).

This has the effect that if you push an emergency stop button, the Smoothieboard will be stopped as well.

The stop and reset circuit has to prevent a restart independently of the firmware halt.

## Hardware vs Software Emergency Stop Methods

A hard-wired stop acts independently of Smoothie. It can drop a contactor or remove drive enable through the machine’s safety circuit. Decide what else needs to stop, such as a spindle or heater, when you design that circuit.

The [Kill Button module](/killbutton) asks Smoothie to halt. You can use it alongside the hard-wired stop to tell the controller what happened. It depends on the firmware running and reading the input.

## Kill Button Safety Configuration

`unkill_enable` controls whether the kill button can clear a firmware halt. The exact button action depends on toggle mode. See [Kill Button](/killbutton) for the settings and recovery commands for your firmware. The hard-wired stop needs its own reset and restart behavior.

## Testing Emergency Stop Functionality

Check the hardware stop and the firmware halt separately. The operator needs to know what each one does before the machine is used.

### Testing Software Kill Button

With the area clear and dangerous loads disabled, press the kill button. Check that the console reports a halt and rejects motion commands. Check recovery using the procedure for your settings. You can also send {::nomarkdown}<mcode>M112</mcode>{:/nomarkdown} to check the firmware halt from the console.

### Testing Hardware Emergency Stop

1. Test contactor operation
   - Press emergency stop button
   - Verify that power to motors is immediately cut
   - Check that contactor releases audibly/visibly
   - Verify motors are de-energized

2. Test multiple e-stop buttons (if applicable)
   - Test each emergency stop button individually
   - Verify all buttons trigger the emergency stop circuit

3. Test recovery procedure
   - Release emergency stop button
   - Verify motors do not restart automatically
   - Test ON button (if using latching circuit)
   - Verify clean power restoration

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="lightbulb"></sl-icon>
  <strong>Regular Testing</strong><br><br>
  Emergency stop systems should be tested regularly (weekly or monthly depending on machine usage) to ensure they remain functional. Include emergency stop testing in your machine maintenance checklist.
</sl-alert>
{:/nomarkdown}

## Troubleshooting

### Kill Button Not Responding

Check that the [kill button module](/killbutton) is enabled and that the pin in your configuration matches the one you wired. Boot the controller after saving and check the console for configuration errors.

With power off, check continuity through the switch while pressing and releasing it. Check pull-up and inversion for your board. Then test the firmware halt at the console with the dangerous loads disabled.
