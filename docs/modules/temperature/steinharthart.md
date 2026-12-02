---
title: "Steinhart-Hart"
permalink: /steinharthart
---

{::nomarkdown}
<span id="steinhart-hart-thermistor-configuration"></span>
{:/nomarkdown}

To add a new thermistor, you need to calculate the Steinhart Hart coefficients and then enter them into the [configuration file](/configuring-smoothie) or using {::nomarkdown}<mcode>M305</mcode>{:/nomarkdown} and save with {::nomarkdown}<mcode>M500</mcode>{:/nomarkdown}.

If your thermistor is already in the [thermistor list](/temperaturecontrol-thermistor-choice), use its name in the [temperature control settings](/temperaturecontrol). For a different thermistor, you can enter three points from its resistance–temperature curve or enter the Steinhart–Hart coefficients yourself.

Use the values for your own sensor. Check that the reported temperature makes sense before turning a heater on, and compare the readings against a reference across the range you will actually use.

## Using R-T Curve Method

This can be done by adding this to the configuration:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
temperature_control.hotend.rt_curve          20.0,126800,150,1360,240,206.5
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[temperature control]
hotend.rt_curve = 20.0,126800,150,1360,240,206.5
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Where the 6 numbers are temperature/resistance pairs for three sets of readings.

Here: 126800Ω at 20°C, 1360Ω at 150°C, and 206.5Ω at 240°C

It is best to use the resistance of the thermistors at temperatures around 25, 150, 250 degrees C.

Use the resistance–temperature table in the datasheet or your own measurements. Pick three points that span the working range of your sensor. These can be measured empirically or taken from the R-C tables that most thermistor data sheets contain.

## Calculating Coefficients

On V1, you can calculate the coefficients at the console and enter them using {::nomarkdown}<mcode>M305</mcode>{:/nomarkdown} as shown below.

At a command prompt (or in [Pronterface](/pronterface) prefix with @) type:

```plaintext
calc_thermistor 25,100000.0,150,1655.0,240,269.0
```

When you issue this command, you get an answer like:

```plaintext
Steinhart Hart coefficients:  I0.000722376862540841 J0.000216302098124288 K0.000000092640163984
  Paste the above in the M305 S0 command, then save with M500
```

So either issue the command...

{::nomarkdown}<mcode>M305</mcode>{:/nomarkdown} S0 I0.000722376862540841 J0.000216302098124288 K0.000000092640163984

and save with {::nomarkdown}<mcode>M500</mcode>{:/nomarkdown} to the config-override file.

You can also put coefficients in the config file, using the format for your firmware:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
temperature_control.hotend.coefficients 0.000722376862540841,0.000216302098124288,0.000000092640163984
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[temperature control]
hotend.coefficients = 0.000722376862540841,0.000216302098124288,0.000000092640163984
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

On V1, you can also calculate and apply the coefficients in one command:

```plaintext
calc_thermistor -s0 25,100000.0,150,1655.0,240,269.0
```

This sets the specified thermistor (0 is hotend) to the calculated values. Replace 0 with the tool number for the sensor you mean to change. Save the values with {::nomarkdown}<mcode>M500</mcode>{:/nomarkdown}.

This will set up the new thermistor using the Steinhart Hart Equation to convert resistance to temperature.

A beta value can also be used. Check the range it was measured over. A value from a low-temperature range can give a poor reading at hotend temperatures: published beta numbers for most thermistors are for the 0-80 range rather than the 185-230 range you print at, so the readings will be around 7-10 degrees higher than the actual temperature. Using beta for the bed is fine as that is within the temperature range of the published betas.

If there is a beta specified in the config, that will be used unless overridden by {::nomarkdown}<mcode>M500</mcode>{:/nomarkdown}. {::nomarkdown}<mcode>M503</mcode>{:/nomarkdown} will show an {::nomarkdown}<mcode>M305</mcode>{:/nomarkdown} command if there is an override active.

Predefined thermistors for which the new Steinhart Hart Coefficients are known will use them, the older predefined ones will continue to use Beta.

You can force smoothie to continue to use the old beta settings for all predefined thermistors by setting:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```plaintext
temperature_control.hotend.use_beta_table  true    # force predefined thermistors to use the old beta values
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[temperature control]
hotend.use_beta_table = true    # force predefined thermistors to use the old beta values
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}
