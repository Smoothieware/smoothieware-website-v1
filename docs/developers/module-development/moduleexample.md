---
title: "Module example"
permalink: /moduleexample
---

{::nomarkdown}
<span id="module-example"></span>
{:/nomarkdown}

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="code-square"></sl-icon>
  <strong>Developer Guide:</strong> This guide provides a step-by-step overview of how to create a basic module for use with Smoothie.
</sl-alert>
{:/nomarkdown}

The aim of this guide is to provide a step-by-step overview of how to create a basic module for use with Smoothie.

The example here will be a laser control module.

Check the source for your firmware version before you use an example in a build.

{::nomarkdown}

<versioned>
<v1>
<h2>What is a module</h2>
<p>In Smoothie, everything is a module.</p>
<p>A <strong>module</strong> is essentially a piece of code (an object) that connects to the rest of the code only through event calls and event handlers.</p>
<p>The core of Smoothie (serial communication, motion planning, actual stepping) is divided into modules.</p>
<p>And then <strong>you</strong> can write modules for additional tasks, like controlling a laser, 3D printing, or whatever cool idea you have.</p>
<p>The main idea is to be able to add these additional functionalities in the simplest way possible, without having to edit the core, just connect to/call events.</p>
</v1>
<v2>
<h2 id="what-is-a-module-1">What is a module</h2>
<p>In Smoothie V2, modules are configuration-driven components that register themselves and communicate through explicit lookup and request calls.</p>
<p>A <strong>module</strong> is a piece of code (an object/class) that:</p>
<ul>
<li>Registers itself during startup with the <code>REGISTER_MODULE</code> macro</li>
<li>Reads its section of the config file</li>
<li>Talks to other modules by finding them with <code>Module::lookup()</code> and calling <code>request()</code></li>
<li>Can handle M-codes and custom commands through the Dispatcher</li>
<li>Can use timer callbacks (SlowTicker/FastTicker) for periodic work</li>
</ul>
<p>The core of Smoothie V2 (serial communication, motion planning, stepping) is divided into modules, and <strong>you</strong> can write modules for additional tasks like controlling a laser, temperature control, or custom hardware.</p>
<p>The main idea is the same as in V1: add functionality without editing the core.</p>
</v2>
</versioned>

{:/nomarkdown}

{::nomarkdown}

<versioned>
<v1>
<h2>About this example</h2>
<p>This is the old V1 laser example. The example uses <code>ON_GCODE_EXECUTE</code> and <code>ON_SPEED_CHANGE</code> from an older event API. For events in the current V1 source, see the <a href="/listofevents">event list</a>.</p>
<p>For the example, we'll create a simple module that turns the laser on and off depending on received G codes.</p>
<p>PWM adjusts the laser power to the robot's speed so that it plays nicely with look-ahead acceleration management.</p>
<p>This should actually be sufficient to do basic laser cutting.</p>
<p>Also, there'll be a lot of explaining here, but if you landed on this page, you will probably understand everything just by looking at the code; it's not that complicated.</p>
<p>Good examples of existing modules are in <code>/modules/communication/</code> and <code>/modules/robot/</code>.</p>
</v1>
<v2>
<h2 id="about-this-example-1">About this example</h2>
<p>For the example, we'll look at the V2 laser module, which controls laser power based on motion. Read the <a href="https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/Firmware/src/modules/tools/laser/Laser.cpp">V2 laser module source</a> alongside this page. The module:</p>
<ul>
<li>Registers itself with the module system using a static create method</li>
<li>Reads its configuration from the config file (pin, power settings)</li>
<li>Handles M-codes through the Dispatcher (for example <mcode>M221</mcode> for power scaling)</li>
<li>Uses a timer callback to adjust the PWM continuously according to the motion speed</li>
</ul>
<p>Good examples of existing V2 modules are in <code>Firmware/src/modules/</code>, particularly <code>Laser</code>, <code>TemperatureControl</code> and <code>Extruder</code>.</p>
</v2>
</versioned>

{:/nomarkdown}

## Code style

For this example, we'll put all of the function code within the class definition. You should obviously not do that for real-life coding, but it makes life easier for an example.

## Our base module

Here is the skeleton used by the old V1 example.

```cpp
// Basic laser control module
class Laser : public Module {
    public:
        Laser(){}
        void on_module_loaded() { }
};
```

We make a Laser class, [extending](http://en.wikipedia.org/wiki/Object-oriented_programming) the base Module class.
The `on_module_loaded` method will be called automatically when the kernel is done loading the module. You shouldn't call the kernel, like to register for an event, **before** `on_module_loaded` is called, like in the constructor.

{::nomarkdown}

<versioned>
<v1>
<h2>About the Kernel</h2>
<p>The kernel (<code>libs/Kernel.h</code>) is basically what you talk to when registering for an event, calling an event, and what calls you (the Module) when you have registered for an event, and another Module calls this event.</p>
<p>Your module must be added to it like this, in <code>main.cpp</code>:</p>
<pre><code class="language-cpp">// Add Laser module to Kernel
Laser laser = Laser();
kernel-&gt;add_module(&amp;laser);</code></pre>
<p>Once the module is added, <code>on_module_loaded()</code> is called so that you can register for events.</p>
</v1>
<v2>
<h2 id="about-the-module-registry">About the module registry</h2>
<p>In V2 there is no global kernel to add your module to. Instead:</p>
<ol>
<li>The module registry keeps all modules by group and instance name (see <a href="/module-name">named module instances</a>)</li>
<li>The <code>REGISTER_MODULE</code> macro registers a static create function, called at startup</li>
<li>The config file decides whether the module is actually enabled</li>
</ol>
<p>Your module registers itself through a static create method:</p>
<pre><code class="language-cpp">// In Laser.cpp
REGISTER_MODULE(Laser, Laser::create)

bool Laser::create(ConfigReader&amp; cr)
{
    Laser *laser = new Laser();
    if(!laser-&gt;configure(cr)) {
        // not configured, free up the resources
        delete laser;
        laser = nullptr;
    }
    return true;
}

Laser::Laser() : Module("laser")
{
    laser_on = false;
    scale = 1;
}</code></pre>
<p>The <code>REGISTER_MODULE</code> macro puts the address of the create function in a special linker section (<code>.registered_modules</code>), and <code>main</code> calls every function found there during startup. The constructor passes the group name <code>laser</code> to the <code>Module</code> base class. The config file controls whether the module is enabled:</p>
<pre><code>[laser]
enable = true
pwm_pin = 2.4
maximum_power = 1.0
minimum_power = 0.0</code></pre>
</v2>
</versioned>

{:/nomarkdown}

{::nomarkdown}

<versioned>
<v1>
<h2>On the two G code events</h2>
<p>So in our example, we want to turn the laser on/off depending on the G codes we receive.</p>
<p>But because of the acceleration management (G code look-ahead, see the Planner class), received G codes are not executed when they are received.</p>
<p>They are pushed into a queue, and then popped out when the previous movement has finished executing.</p>
<p>So there are two events:</p>
<ul>
<li><code>on_gcode_received</code> - called when a G-code is received</li>
<li><code>on_gcode_execute</code> - called right before the movement corresponding to that G-code line is executed</li>
</ul>
<p>The one that's of interest to us now is <code>on_gcode_execute</code>.</p>
</v1>
<v2>
<h2 id="on-motion-and-laser-power">Motion and laser power</h2>
<p>As in V1, commands can arrive before their moves are executed, because of look-ahead. In V2 the laser module does not register for G-code events. It uses a <strong>timer-based approach</strong> instead:</p>
<ol>
<li><gcode>G1</gcode>/<gcode>G2</gcode>/<gcode>G3</gcode> moves carry an S value (power) that is stored in the motion block</li>
<li>A timer callback runs periodically (at most 1kHz) and looks at the block that is currently executing</li>
<li>It reads the block's S value and the current speed ratio to calculate the proportional power</li>
<li>The PWM output is adjusted in real time as the move accelerates and decelerates</li>
</ol>
<p>So the laser follows speed changes without any event being broadcast. See the <a href="/laser">laser guide</a> for configuration and testing on a machine.</p>
<p>M-codes and custom commands (like manual fire) are handled by registering handlers with the Dispatcher:</p>
<pre><code class="language-cpp">// Register M221 handler for power scaling
THEDISPATCHER-&gt;add_handler(Dispatcher::MCODE_HANDLER, 221,
    std::bind(&amp;Laser::handle_M221, this, _1, _2));

// Register custom "fire" command
THEDISPATCHER-&gt;add_handler("fire",
    std::bind(&amp;Laser::handle_fire_cmd, this, _1, _2));</code></pre>
</v2>
</versioned>

{:/nomarkdown}

{::nomarkdown}

<versioned>
<v1>
<h2>Registering for an event</h2>
<p>So here is how we register for an event in our code:</p>
<pre><code class="language-cpp">class Laser : public Module {
    public:
        Laser(){}

        void on_module_loaded() {
            this-&gt;register_for_event(ON_GCODE_EXECUTE);
        }

        void on_gcode_execute(void* argument){
            Gcode* gcode = static_cast&lt;Gcode*&gt;(argument);
        }
};</code></pre>
<p>So now, whenever a module calls the <code>on_gcode_execute</code> event, this callback function will be called. In this case, the Stepper module calls this upon deleting a move it has just finished stepping.</p>
<p>Because of the way C++ works, arguments to events here must be passed as void pointers and then manually cast in the callback function. You can see how that's done: here we cast a Gcode object.</p>
<p>You can find more information about the different events in <a href="/listofevents">ListOfEvents</a>.</p>
</v1>
<v2>
<h2 id="registering-timer-callbacks-and-handlers">Registering timer callbacks and handlers</h2>
<p>In V2, timer callbacks are used for continuous operations and the Dispatcher for commands. Here is <code>configure()</code> from the laser module, shortened:</p>
<pre><code class="language-cpp">bool Laser::configure(ConfigReader&amp; cr)
{
    ConfigReader::section_map_t m;
    if(!cr.get_section("laser", m)) return false;

    // Is the module enabled in the config?
    if(!cr.get_bool(m, "enable", false)) {
        return false;
    }

    // Read the pin
    pwm_pin = new Pwm(cr.get_string(m, "pwm_pin", "nc"));
    if(!pwm_pin-&gt;is_valid()) {
        delete pwm_pin;
        pwm_pin = nullptr;
        return false;
    }

    // Read the power settings
    laser_maximum_power = cr.get_float(m, "maximum_power", 1.0f);
    laser_minimum_power = cr.get_float(m, "minimum_power", 0);

    // Register the command handlers
    using std::placeholders::_1;
    using std::placeholders::_2;
    THEDISPATCHER-&gt;add_handler(Dispatcher::MCODE_HANDLER, 221,
        std::bind(&amp;Laser::handle_M221, this, _1, _2));

    // No point in updating the power more than the PWM frequency, or faster than 1KHz
    uint32_t f = std::min(1000UL, pwm_pin-&gt;get_frequency());
    if(f &gt;= FastTicker::get_min_frequency()) {
        FastTicker::getInstance()-&gt;attach(f, std::bind(&amp;Laser::set_proportional_power, this));
    } else {
        SlowTicker::getInstance()-&gt;attach(f, std::bind(&amp;Laser::set_proportional_power, this));
    }

    return true;
}</code></pre>
<p>Handlers are type-safe: they receive <code>GCode&amp;</code> and <code>OutputStream&amp;</code> references directly, with no casting. The Dispatcher only calls the handler registered for that code, instead of broadcasting to every module like V1 does.</p>
<p>Other modules can reach yours through <code>Module::lookup()</code> and <code>request()</code>. The laser module answers <code>request("get_current_power", &amp;value)</code> with its current power.</p>
</v2>
</versioned>

{:/nomarkdown}

{::nomarkdown}

<versioned>
<v1>
<h2>Doing something useful</h2>
<p>We have to modify the class a bit to add a <code>PwmOut</code> to it. Then we can do some useful stuff:</p>
<pre><code class="language-cpp">class Laser : public Module {
    public:
        Laser(PinName pin) : laser_pin(pin) {
            this-&gt;laser_pin.period_us(10);
        }

        void on_module_loaded() {
            this-&gt;register_for_event(ON_GCODE_EXECUTE);
            this-&gt;register_for_event(ON_SPEED_CHANGE);
        }

        void on_gcode_execute(void* argument) {
            Gcode* gcode = static_cast&lt;Gcode*&gt;(argument);
            if (gcode-&gt;has_letter('G')) {
                int code = gcode-&gt;get_value('G');
                if (code == 0) { // <gcode>G0</gcode>
                    this-&gt;laser_pin = 0;
                    this-&gt;laser_on = false;
                } else if (code &gt; 0 &amp;&amp; code &lt; 4) { // <gcode>G1</gcode>, <gcode>G2</gcode>, <gcode>G3</gcode>
                    this-&gt;laser_on = true;
                }
            }
        }

        void on_speed_change(void* argument) {
            Stepper* stepper = static_cast&lt;Stepper*&gt;(argument);
            if (this-&gt;laser_on) {
                this-&gt;laser_pin = double(stepper-&gt;trapezoid_adjusted_rate)
                    / double(stepper-&gt;current_block-&gt;nominal_rate);
            }
        }

        PwmOut laser_pin;
        bool   laser_on;
};</code></pre>
<p>And also change a bit the way we instantiate the module:</p>
<pre><code class="language-cpp">Laser laser = Laser(p21);</code></pre>
<p>That's it, now the Laser pin will be LOW during <gcode>G0</gcode> moves, and HIGH during <gcode>G1</gcode>, <gcode>G2</gcode>, and <gcode>G3</gcode> moves.</p>
<p>But that's not enough. Because we use acceleration, the speed is not constant. And thus if the power of the laser stays constant, that power will be too much when accelerating and decelerating.</p>
<p>So we need to have a laser power that is proportional to the instant speed of the robot. That's the kind of thing the <code>on_speed_change</code> event is for.</p>
<p><strong>Note:</strong> the <code>on_gcode_execute</code> and <code>on_speed_change</code> events no longer exist in the current V1 source (see the <a href="/listofevents">event list</a>). The current V1 <code>Laser</code> module registers for <code>ON_GCODE_RECEIVED</code> (for <mcode>M221</mcode>), <code>ON_CONSOLE_LINE_RECEIVED</code>, <code>ON_HALT</code> and <code>ON_GET_PUBLIC_DATA</code> in <code>on_module_loaded()</code>. It attaches <code>set_proportional_power</code> to the slow ticker with <code>THEKERNEL->slow_ticker->attach()</code>, and that function reads the executing block from the step ticker, the same polling approach as V2. The example above shows the idea; read <code>src/modules/tools/laser/Laser.cpp</code> for the real code.</p>
</v1>
<v2>
<h2 id="doing-something-useful-1">Reading the active move</h2>
<p>In V2, proportional laser power is computed from the block that is currently executing. This is the core of the laser module, shortened:</p>
<pre><code class="language-cpp">// Get the laser power for the currently executing block, returns false if nothing is running or it is a G0
bool Laser::get_laser_power(float&amp; power) const
{
    const Block *block = StepTicker::getInstance()-&gt;get_current_block();

    // is_ready is cleared first when a block is being cleared, so check it
    if(block != nullptr &amp;&amp; block-&gt;is_ready &amp;&amp; block-&gt;is_g123) {
        // s_value is 1.11 fixed point
        float requested_power = ((float)block-&gt;s_value / (1 &lt;&lt; 11)) / laser_maximum_s_value;
        float ratio = 1.0F;
        if(!disable_auto_power) {
            ratio = current_speed_ratio(block);
        }
        power = requested_power * ratio * scale;
        return true;
    }
    return false;
}

// Calculate the speed ratio from where the block is on its trapezoid
float Laser::current_speed_ratio(const Block *block) const
{
    // Find the primary moving actuator (the one with the most steps)
    size_t pm = 0;
    uint32_t max_steps = 0;
    for (size_t i = 0; i &lt; Robot::getInstance()-&gt;get_number_registered_motors(); i++) {
        if(block-&gt;steps[i] &gt; max_steps) {
            max_steps = block-&gt;steps[i];
            pm = i;
        }
    }

    // Ratio of its current rate to the requested (nominal) rate, 0 to 1
    return block-&gt;get_trapezoid_rate(pm) / block-&gt;nominal_rate;
}

// Called by the ticker
void Laser::set_proportional_power()
{
    float power;
    if(get_laser_power(power)) {
        float proportional_power = ((laser_maximum_power - laser_minimum_power) * power) + laser_minimum_power;
        set_laser_power(proportional_power);
    } else if(laser_on) {
        set_laser_power(0); // no move running, turn the laser off
    }
}</code></pre>
<p>The key difference from the old V1 example is that V2 <strong>polls</strong> the motion system instead of receiving events, so the power follows the move as it goes through the acceleration, cruise and deceleration phases. The real <code>set_proportional_power()</code> also handles manual fire (the <code>fire</code> command); keep the firmware's startup and stop behavior when you work on the module.</p>
</v2>
</versioned>

{:/nomarkdown}

{::nomarkdown}

<versioned>
<v1>
<h2>Conclusion</h2>
<p>As you can see here, we have added functionality to Smoothie without having to modify the core, which is the whole point of the modular design.</p>
</v1>
<v2>
<h2 id="conclusion-1">Other modules</h2>
<p>As you can see, the V2 module architecture is quite different from V1:</p>
<ul>
<li><strong>Configuration-driven</strong>: modules use <code>REGISTER_MODULE</code> with a static create method, and are set up from the config file</li>
<li><strong>Timer-based updates</strong>: continuous operations (like laser power) use SlowTicker/FastTicker callbacks instead of events</li>
<li><strong>Dispatcher for commands</strong>: M-codes and custom commands register handlers with <code>THEDISPATCHER</code></li>
<li><strong>Direct block access</strong>: modules can read the current motion block with <code>StepTicker::getInstance()-&gt;get_current_block()</code></li>
<li><strong>Type-safe handlers</strong>: no void pointer casting, handlers receive typed references</li>
</ul>
<p>The principle is unchanged: add functionality without modifying the core, through a well-defined module interface.</p>
<p>For more examples, see the <a href="/module-name">named module instances</a> page and the modules under <code>Firmware/src/modules/</code> in the firmware source.</p>
</v2>
</versioned>

{:/nomarkdown}

## Appendix: the earlier V2 example code

The examples above were checked against the V2 laser module source. The earlier wiki version of this page had the V2 snippets below. They have not been checked against the current firmware, and they differ from it: the real `Laser::configure()` frees the pin object and sets it to `nullptr` on failure, attaches the periodic callback to the FastTicker when the frequency is high enough (SlowTicker otherwise), converts `s_value` from 1.11 fixed point, and can disable the automatic speed scaling. They are kept here for reference.

{::nomarkdown}
<p>In V2, modules don't use a global kernel. The earlier text described the Module Registry as a map-based system that manages all modules by group and instance name, the <code>REGISTER_MODULE</code> macro as registering a static create function that is called at startup, and module loading as driven by the config file. For laser power it described a timer-based approach: G1/G2/G3 moves include an S-value (power) stored in the motion block, a timer callback runs periodically (up to 1kHz) to check the current motion block, reads the block's S-value and current speed ratio to calculate proportional power, and adjusts the PWM output in real time as the motion accelerates and decelerates. For M-codes and custom commands such as manual fire, modules register handlers with the Dispatcher.</p>

<p>Earlier registration example:</p>
<pre><code class="language-cpp">bool Laser::configure(ConfigReader&amp; cr)
{
    ConfigReader::section_map_t m;
    if(!cr.get_section("laser", m)) return false;

    // Check if enabled in config
    if(!cr.get_bool(m, "enable", false)) {
        return false;
    }

    // Read pin configuration
    pwm_pin = new Pwm(cr.get_string(m, "pwm_pin", "nc"));
    if(!pwm_pin-&gt;is_valid()) {
        delete pwm_pin;
        return false;
    }

    // Read power settings
    laser_maximum_power = cr.get_float(m, "maximum_power", 1.0f);
    laser_minimum_power = cr.get_float(m, "minimum_power", 0.0f);

    // Register M-code handler
    using std::placeholders::_1;
    using std::placeholders::_2;
    THEDISPATCHER-&gt;add_handler(Dispatcher::MCODE_HANDLER, 221,
        std::bind(&amp;Laser::handle_M221, this, _1, _2));

    // Register timer callback for proportional power
    uint32_t freq = std::min(1000UL, pwm_pin-&gt;get_frequency());
    SlowTicker::getInstance()-&gt;attach(freq,
        std::bind(&amp;Laser::set_proportional_power, this));

    return true;
}</code></pre>

<p>Earlier proportional power example:</p>
<pre><code class="language-cpp">// Called periodically by SlowTicker (up to 1kHz)
void Laser::set_proportional_power()
{
    // Get the currently executing motion block
    const Block *block = StepTicker::getInstance()-&gt;get_current_block();

    // Check if we have a valid block that's a G1/G2/G3 move
    if(block != nullptr &amp;&amp; block-&gt;is_ready &amp;&amp; block-&gt;is_g123) {
        // Get requested power from the block's S-value
        float requested_power = block-&gt;s_value / laser_maximum_s_value;

        // Calculate current speed ratio (0 to 1)
        float ratio = current_speed_ratio(block);

        // Apply proportional power
        float power = requested_power * ratio * scale;
        set_laser_power(power);
    }
    else if(laser_on) {
        // No motion block - turn laser off
        set_laser_power(0);
    }
}

// Calculate speed ratio based on trapezoid position
float Laser::current_speed_ratio(const Block *block) const
{
    // Find primary axis (most steps)
    size_t pm = 0;
    uint32_t max_steps = 0;
    for (size_t i = 0; i &lt; Robot::getInstance()-&gt;get_number_registered_motors(); i++) {
        if(block-&gt;steps[i] &gt; max_steps) {
            max_steps = block-&gt;steps[i];
            pm = i;
        }
    }

    // Return ratio of current rate to nominal rate
    return block-&gt;get_trapezoid_rate(pm) / block-&gt;nominal_rate;
}</code></pre>
<p>The key difference from V1 is that V2 polls the motion system rather than receiving events.</p>
{:/nomarkdown}
