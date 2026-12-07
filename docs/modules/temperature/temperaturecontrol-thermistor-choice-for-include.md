
<!-- learning-diagram:41-sensor-types -->
{::nomarkdown}
<figure id="learning-diagram-41-sensor-types" style="clear: both; max-width: 960px; margin: 2rem auto; scroll-margin-top: 16vh;">
  <a href="https://assets.smoothieware.org/images/learning-diagrams/41-sensor-types.svg">
    <img src="https://assets.smoothieware.org/images/learning-diagrams/41-sensor-types.svg" alt="Smoothie converts thermistor resistance to temperature: The configured thermistor model determines the conversion." loading="lazy" decoding="async" style="display: block; width: 100%; height: auto; border-radius: 0.1rem;"/>
  </a>
  <figcaption style="margin-top: 0.6rem; font-size: 0.92rem; opacity: 0.82; text-align: center;">Smoothie converts thermistor resistance to temperature <a href="#learning-diagram-41-sensor-types" aria-label="Permanent link to Smoothie converts thermistor resistance to temperature" style="margin-left: 0.35rem; text-decoration: none;">#</a></figcaption>
</figure>
{:/nomarkdown}
## Thermistor Choice

First find out which thermistor is in your hotend or bed. Two thermistors can both measure 100 kΩ at room temperature and give quite different readings when hot. If yours is in the table below, use its name in the config, like this:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```text
temperature_control.hotend.thermistor        EPCOS100K
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[temperature control]
hotend.thermistor = EPCOS100K
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Smoothie knows the thermistors in this table. The name in the first column is what goes in your config.

| Name | Beta for 0-80°C | Beta for 185-230°C | I for Steinhart Hart | J for Steinhart Hart | K for Steinhart Hart | Part number |
| ---- | --------------- | ------------------ | -------------------- | -------------------- | -------------------- | ----------- |
| `EPCOS100K` | 4066 | 4193 | 0.000722378300319346F | 0.000216301852054578F | 9.2641025635702e-08F | B57540G0104F000 |
| `Honeywell100K` | 3974 | 4385 | 0.000596153185928425F | 0.000231333192738335F | 6.19534004306738e-08F | 135-104LAG-J01 |
| `Semitec` | 4267 | 4375 | 0.000811290160145459F | 0.000211355789144265F | 7.17614730463848e-08F | 104GT-2 |
| `Honeywell-QAD` | | | 0.000827339299500986F | 0.000208786427208899F | 8.05595282332277e-08F | 135-104QAD-J01 |
| `Semitec-104NT4` | | | 0.000797110609710217F | 0.000213433144381270F | 6.5338987554e-08F | 104NT-4R025H42G |
| `RRRF100K` | 3960 | | | | | |
| `RRRF10K` | 3964 | | | | | |
| `HT100K` | 3990 | | | | | |

### Unknown Thermistor

If your thermistor is missing from the table, get its datasheet or ask the hotend or bed maker for its specs. You can give Smoothie a beta value, a set of Steinhart–Hart coefficients, or three points from the resistance curve.

#### Using Beta Values

Use the beta from your datasheet. Here is where it goes:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```text
temperature_control.hotend.beta       4066   # set beta for thermistor
```

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

```ini
[temperature control]
hotend.beta = 4066   # set beta for thermistor
```

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

Check which temperatures were used to measure the beta. A value measured near room temperature can give the wrong reading at hotend temperatures. Use the curve or coefficients below if you have them. If your thermistor or input circuit differs from the defaults, check `r0`, `t0`, `r1` and `r2` in the [temperature control options](/temperaturecontrol-options).

#### Using the Steinhart Hart Algorithm

If you have the three coefficients for your thermistor, put them in the config in order:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```text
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

See [Steinhart–Hart](/steinharthart) for how to find the coefficients.

If you have a resistance curve, pick three points across the range you will use. For each point, give the temperature in °C and the resistance in ohms. Smoothie works out the coefficients for you:

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

```text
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
