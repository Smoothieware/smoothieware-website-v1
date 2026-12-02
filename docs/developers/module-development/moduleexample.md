---
title: "Module example"
permalink: /moduleexample
---

{::nomarkdown}
<span id="module-example"></span>
{:/nomarkdown}

Here is how a module connects to Smoothie, using the laser module as an example. Check the source for your firmware version before you use an example in a build.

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
<p>A module is a piece of code that Smoothie can load at startup. It reads its settings from the configuration file and can register commands with the Dispatcher. Other modules can find it by name with <code>Module::lookup()</code> and send it a <code>request()</code>.</p>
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

<p>Also, there'll be a lot of explaining here, but if you landed on this page, you will probably understand everything just by looking at the code; it's not that complicated.</p>
<p>Good examples of existing modules are in <code>/modules/communication/</code> and <code>/modules/robot/</code>.</p>
</v1>
<v2>
<h2 id="about-this-example-1">About this example</h2>
<p>Read the <a href="https://github.com/Smoothieware/SmoothieV2/blob/2a21c0108b1d095ecd8b2b9358e94055f053c003/Firmware/src/modules/tools/laser/Laser.cpp">V2 laser module source</a> alongside this page. Start with <code>create()</code> and <code>configure()</code> to see how Smoothie loads the module and checks its settings.</p>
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
<p><code>REGISTER_MODULE(Laser, Laser::create)</code> makes the create function available at startup. The callback constructs the module, calls <code>configure()</code> and deletes it if it cannot be configured. In this example the constructor passes the group name <code>laser</code> to the base class.</p>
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
<p>Commands can arrive before their moves are executed. The laser module reads the move that is actually running, with its stored power and current speed. See the <a href="/laser">laser guide</a> for configuration and testing on a machine.</p>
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
<p>In <code>configure()</code>, the laser module registers its command handlers with the Dispatcher. For example, the <code>M221</code> handler receives a <code>GCode&amp;</code> and an <code>OutputStream&amp;</code>. The module attaches <code>set_proportional_power()</code> to either FastTicker or SlowTicker, depending on the update frequency.</p>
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
</v1>
<v2>
<h2 id="doing-something-useful-1">Reading the active move</h2>
<p>Follow <code>set_proportional_power()</code> in the source. It checks that the current block is ready and is a cutting move before using its power. The stored S value is fixed-point, so the code converts it before applying the speed ratio. Keep the firmware's startup and stop behavior when you work on the module.</p>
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
<p>For more examples, see the <a href="/module-name">named module instances</a> page and the modules under <code>Firmware/src/modules/</code> in the firmware source.</p>
</v2>
</versioned>

{:/nomarkdown}
