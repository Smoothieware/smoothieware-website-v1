
{::nomarkdown}
<span id="fuse-protection"></span>
{:/nomarkdown}

A [Fuse](https://en.wikipedia.org/wiki/Fuse_(electrical)) is a device which sacrifices itself (gets destroyed and stops letting electricity through) if the current passing through it is higher than a certain value.

As such, adding a fuse between your power supply and a power input on your Smoothieboard protects you against short circuits, overloading, mismatched loads, or any kind of device failure.

Choose a fuse that can carry the normal current and still protect the wiring and connectors. Check its DC voltage and interrupt ratings against the supply. For example, a 15 A fuse can carry the normal 10 A of a heated bed, but use it only if the circuit can safely carry the current until the fuse opens. See [main power wiring](/main-power-input) for how the power inputs are connected.

## Example Fuse Installation

Here is an example of a fuse protecting the mosfet power input:

{::nomarkdown}
<a href="https://assets.smoothieware.org/images/temporary/cable-duct-generic.jpg">
  <img src="https://assets.smoothieware.org/images/temporary/cable-duct-generic.jpg" alt="Protecting your board with a fuse" style="width: 100%; max-width: 640px; height: auto; display: block; margin: 2rem auto;"/>
</a>
<p style="text-align: center;"><em>Note: The fuse must have an adequate current rating for your application</em></p>
{:/nomarkdown}
