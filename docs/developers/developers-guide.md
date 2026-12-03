---
permalink: /developers-guide
layout: default
title: Developers Guide
---

{::nomarkdown}
<span id="developers-guide"></span>
{:/nomarkdown}

{::nomarkdown}
<a href="/images/coding.png">
  <img src="/images/coding.png" alt="Developer Guide" style="width: 150px; height: 150px; float: right; margin-left: 1rem;"/>
</a>
{:/nomarkdown}

Smoothie is a community effort, and any help is very welcome.

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="book"></sl-icon>
  <strong>Learn more:</strong> <a href="/contributing">How to contribute</a>
</sl-alert>
{:/nomarkdown}

This page contains information you need to know when coding for Smoothie.

It covers the configuration system, coding standards, and how to submit contributions to the project.

## How to submit a pull request to the Smoothieware Github project

See the [Github](github) page for detailed instructions on submitting pull requests.

## Configuration and Module Development

{::nomarkdown}
<versioned orientation="vertical">
<v1>
{:/nomarkdown}

### V1: Config System and Checksums

**Language:** C++

#### When to read configuration

When coding a Smoothie module, you probably want the user to be able to configure it.

In Smoothie, configuration is stored in a configuration file, which is read at startup time (when your module is being loaded).

If you want your config values to be read only upon module loading, read your config values from the `on_module_loaded` callback of your module: [example](https://github.com/arthurwolf/Smoothie/blob/bee725fcd5dce2162f643dd747fb95c1cc9f4242/src/modules/utils/pausebutton/PauseButton.cpp#L16).

#### Checksums

Consider a setting that looks like this in our config file:

```
maximum_death_star_hourly_power_consumption    100000000000
```

In our code, if we want to read it, we'll do something like this:

```cpp
void MyModule::on_config_loaded(void* argument){
	// Config does not actually work like that, this is just a hypothetical example to explain, Don't do it like this.
	this->maximum_power = this->kernel->config->value("maximum_death_star_hourly_power_consumption")->as_number();
}
```

To save flash storage space, we use [Checksums](http://en.wikipedia.org/wiki/Checksum): we don't store the actual string, but a checksum of that string.

We can compare the checksums of the configuration lines in the config file and still know if they correspond to our string.

An online tool to compute checksums when needed can be found [here](http://www.dioda.ro/tst/tstfletcher.php).

The actual code for the checksum calculation is in [src/libs/utils.cpp](https://github.com/arthurwolf/Smoothie/blob/edge/src/libs/utils.cpp):

```cpp
uint16_t get_checksum(string to_check){
   // From: http://en.wikipedia.org/wiki/Fletcher%27s_checksum
   uint16_t sum1 = 0;
   uint16_t sum2 = 0;
   for( int index = 0; index < to_check.length(); ++index ){
      sum1 = (sum1 + to_check[index]) % 255;
      sum2 = (sum2 + sum1) % 255;
   }
   return (sum2 << 8) | sum1;
}
```

Now our code will look like this:

```cpp
#define maximum_death_star_hourly_power_consumption_checksum CHECKSUM("maximum_death_star_hourly_power_consumption")

void MyModule::on_config_loaded(void* argument){
	// Config works more like this
	this->maximum_power = this->kernel->config->value(maximum_death_star_hourly_power_consumption_checksum)->as_number();
}
```

#### Config value types

There are different types of config values you can retrieve from the config file.

They are all strings, but there are convenience methods that allow you to convert them into other types.

##### ConfigValue object

This is not very useful. It's what you get when you do:

```cpp
	this->kernel->config->value(whatever_checksum);
```

You get an object of type [ConfigValue](https://github.com/arthurwolf/Smoothie/blob/edge/src/libs/Config.h).

It stores the string (if the config option was found in the file) and has all kinds of convenience methods.

##### String

If your value is a string, you can access it using the `as_string()` method:

```cpp
	this->whatever_option = this->kernel->config->value(whatever_checksum)->as_string();
```

Note: if you provided a default string, and the option is not found in the config file, that default will be returned. See below.

##### Number

Converts your string to a double:

```cpp
	double trouble = this->kernel->config->value(whatever_checksum)->as_number();
```

Note: if you provided a default number, and the option is not found in the config file, that default will be returned. See below.

##### Boolean

This is convenient for stuff like:

```cpp
void Laser::on_module_loaded() {
    if( !this->kernel->config->value( laser_module_enable_checksum )->by_default(false)->as_bool() ){ return; }
```

This prevents the module from being loaded if the `laser_module_enable` config option is not present (defaults to false) or set to false explicitly.

"true" and "1" are valid true values, anything else is false.

##### Pin

Pin objects represent a pin configuration.

They store the port number, the pin number, whether the pin is inverted, and other stuff. See: [Pin.h](https://github.com/arthurwolf/Smoothie/blob/edge/src/libs/Pin.h).

They are generated from the result of `as_string()` (making default values as strings possible).

```cpp
	this->step_pin = this->kernel->config->value(extruder_step_pin_checksum)->by_default("1.22")->as_pin()->as_output();
```

#### Defaults

You can set a default value in case that option is not specified in the config file using the `by_default()` method, which can take either a string or a double.

Doubles are used as defaults only by the `as_number()` and `as_bool()` methods.

```cpp
	this->acceleration = this->kernel->config->value(acceleration_checksum)->by_default(1)->as_number();
	this->step_pin = this->kernel->config->value(extruder_step_pin_checksum)->by_default("1.22")->as_pin()->as_output();
```

If you want Smoothie to die if no config value is set in the config file, you can also use `->required()`, but that's mean.

{::nomarkdown}
</v1>
<v2>
{:/nomarkdown}

{::nomarkdown}
<span id="v2-python-configuration-system"></span>
<span id="yaml-configuration-format"></span>
{:/nomarkdown}

### Reading settings with ConfigReader

#### Reading Configuration

Modules are written in C++. Read the section you need from `config.ini` in the module’s setup code. If the section is optional, check whether it exists before using it.

#### INI configuration

For example, the file can contain a section like this:

```ini
[my module]
enable = true
maximum_power = 100
motor_type = stepper
step_pin = PG0
```

#### Configuration Access Patterns

```cpp
ConfigReader::section_map_t settings;
if (!cr.get_section("my module", settings)) {
    return false;
}

const bool enabled = cr.get_bool(settings, "enable", false);
const float power = cr.get_float(settings, "maximum_power", 100.0F);
const std::string motor = cr.get_string(settings, "motor_type", "stepper");
```

##### String Values

`get_string` gives you the text of the value. Copy it to a string if you need to keep it after the section map goes away.

##### Numeric Values

Use `get_float` or `get_int` for numbers. Check the range your module can accept before using the value.

##### Boolean Values

`get_bool` treats `true`, `t` and `1` as true.

##### Pin Configuration

Read the pin as a string, then pass it to the firmware’s pin handling code. See [Pin Configuration](/pin-configuration) for names such as `PG0` and for the suffixes. V2 pin syntax uses STM32 naming conventions (for example `PG0`, `PJ2`) instead of V1's numeric format (for example `2.0`, `0.5`).

#### Configuration Defaults

Pass a default to the getter for a missing key, for example `cr.get_float(settings, "acceleration", 1.0F)`. See the [firmware configuration reader](https://github.com/Smoothieware/SmoothieV2/blob/master/Firmware/src/ConfigReader.cpp) for the other getters.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}

{::nomarkdown}
<span id="v2-python-configuration-system"></span>
<versioned orientation="vertical">
<v2>
{:/nomarkdown}

## Appendix: older wiki text on V2 modules and configuration

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  This section comes from the older wiki and has not been checked against the current firmware. It describes V2 modules as Python with YAML configuration. The V2 source differs: modules are written in C++ and read <code>config.ini</code> with ConfigReader, as described in the chapter above. Where the two disagree, the chapter above and the V2 source win.
</sl-alert>
{:/nomarkdown}

### Python configuration system (older wiki text)

**Language:** Python

#### Reading Configuration

In Smoothieware V2, modules are written in Python and configuration is handled differently than V1.

V2 reads configuration from YAML-formatted configuration files. Unlike V1's checksum-based string system, V2 configuration access is direct through the module's `config` object.

Configuration is typically read in the module's initialization or during module loading phases:

```python
class MyModule:
    def __init__(self):
        # Configuration can be accessed directly from config
        self.maximum_power = self.config.get("maximum_power", 100)
```

#### YAML Configuration Format

V2 uses YAML configuration instead of flat key-value pairs:

```yaml
my_module:
  maximum_power: 100000000000
  enable: true
  motor_type: stepper
```

#### Configuration Access Patterns

Unlike V1's `ConfigValue` objects and checksums, V2 provides straightforward Python dictionary-like access:

##### String Values

```python
self.option_value = self.config.get("option_name", "default_string")
```

##### Numeric Values

```python
self.power = float(self.config.get("maximum_power", 100))
self.rate = int(self.config.get("step_rate", 3000))
```

##### Boolean Values

```python
if self.config.get("module_enable", False):
    # Module initialization code
    pass
```

V2 interprets: `true`, `yes`, `1` as truthy, and `false`, `no`, `0` as falsy.

##### Pin Configuration

Pin definitions in V2 are YAML-formatted and include port and pin number directly:

```yaml
my_module:
  step_pin: "PG0"
  dir_pin: "PG1"
  enable_pin: "PJ2"
```

Accessing pins from Python:

```python
self.step_pin = self.config.get("step_pin", "1.0")
```

V2 pin syntax uses STM32 naming conventions (e.g., PG0, PJ2) instead of V1's numeric format (e.g., 2.0, 0.5).

#### Configuration Defaults

Set default values directly in the `config.get()` method:

```python
self.acceleration = float(self.config.get("acceleration", 1.0))
self.step_pin = self.config.get("step_pin", "1.22")
```

No special methods required - defaults are simple Python function arguments.

{::nomarkdown}
</v2>
</versioned>
{:/nomarkdown}
