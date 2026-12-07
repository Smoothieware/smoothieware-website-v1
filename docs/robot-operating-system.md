---
title: "Robot Operating System"
permalink: /robot-operating-system
redirect_from:
  - /ros
---

If you are building a robot, you most probably want to use [ROS](https://docs.ros.org/en/jazzy/) for the clever parts, and something solid to turn the motors. Smoothie does that part well.

There are two ways of doing it :

- [micro-ROS firmware](#how-it-works) : the board shows up directly on your ROS 2 network over [Ethernet](/network). This is for the [Smoothieboard V2 Prime](/smoothieboard-v2-prime).
- [Standard firmware over USB](#using-ros-with-the-standard-firmware) : a program on your computer turns ROS commands into [G-code](/supported-g-codes). This works on V1 and V2.

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>The micro-ROS firmware is experimental</strong><br><br>
  Only part of it has been run on a real board. Heaters, outputs, tools, SD card jobs and probing have only been tested in simulation, and so have boards with TMC2590 drivers. Try it on a bench first, with a physical <a href="/emergencystop">emergency stop</a> within reach.
</sl-alert>
{:/nomarkdown}

## How it works

ROS 2 programs talk to each other with topics ( a stream of values you listen to ), services ( a question and its answer ) and actions ( a long task which reports progress, and which you can cancel ).

A microcontroller is too small to run all of ROS 2, so it runs [micro-ROS](https://micro.ros.org/), and a small program on your computer called the Agent passes messages back and forth.

![ROS 2 nodes on a computer talk to the micro-ROS Agent, which talks over Ethernet to the micro-ROS task on a Smoothieboard Prime](/images/ros/smoothie-ros-overview.svg){: style="width: 100%"}

Smoothieware still runs the machine. A ROS request goes through the same [motion planner](/motion-control), [temperature control](/temperaturecontrol), [endstops](/endstops) and safety checks as a G-code line does.

The micro-ROS code is a build option. A firmware built without it is the normal Smoothieware.

### What we have tried on a board

On a Prime, with ROS 2 Jazzy and the Agent over Ethernet, these worked :

- connecting, reading `info`, and `joint_states` at 20 Hz
- taking control, G-code, moves, hold, resume, stop and fault halt
- the machine halting when the client lost control during a move, and recovering with <mcode>M999</mcode>
- the `Move` action and the trajectory server
- the Agent restarting, the board reconnects by itself

The rest of this page works in simulation, but we haven't tried it on hardware yet.

## What you need

- A [Smoothieboard V2 Prime](/smoothieboard-v2-prime), set up and working as a normal machine : [motors](/stepper-motors), [endstops](/endstops), heaters and so on. Get this right before you add ROS.
- A microSD card ( see [SD card](/sd-card) )
- An Ethernet cable, and a router or switch
- A computer with [ROS 2 Jazzy](https://docs.ros.org/en/jazzy/Installation.html)
- Optionally a [USB](/usb) cable, to read the board's console

![The computer and the board connect to the same router over Ethernet, with an optional USB cable between them for the console](/images/ros/smoothie-ros-wiring.svg){: style="width: 100%"}

## Flashing the firmware

Download the [micro-ROS firmware for the Prime](/downloads/smoothieware-microros-prime.bin) ( 1.1 MB, [SHA-256](/downloads/smoothieware-microros-prime.bin.sha256) ). It is the Smoothieware V2 firmware at revision `e9eef522` with the micro-ROS support added.

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  This file is here for convenience. It was built by hand on 2026-12-06, and later it will be compiled automatically and published with the other firmware downloads. The source is not published yet, <a href="mailto:wolf.arthur@gmail.com">coming soon</a>.
</sl-alert>
{:/nomarkdown}

Flashing it is the same as for any V2 firmware :

1. Save a copy of your `config.ini` and of the firmware you are running now.
2. Copy the file to the root of the SD card, and name it `flashme.bin`.
3. Reset the board, or type `flash` in a [console](/console-commands).
4. Wait for it to restart, then type `version` to check what is running. The build version reads `edge-06ef463`.

The same file is built for both Prime versions ( TMC2660 and TMC2590 drivers ), but nobody has tried it on a TMC2590 board yet. Check the download with `sha256sum smoothieware-microros-prime.bin` first, the first characters should be `754af1fa`.

The full instructions, including what to do if the board does not come back, are on [Flashing Smoothie firmware](/flashing-smoothie-firmware). To go back to the normal firmware, flash it the same way. If you build your own, see [Compiling Smoothie](/compiling-smoothie).

## Configuring the board

First, enable the [network](/network) in `config.ini` :

```ini
[network]
enable = true
ip_address = auto
```

Then add a `[micro-ros]` section. Start read-only, so nothing can move :

```ini
[micro-ros]
enable = true
device_name = prime
agent_address = 192.168.1.10   # your computer's IP address
agent_port = 8888
domain_id = 42
client_key = 0x01020304        # any number but 0, different on each board
allow_control = false
```

Reset the board. The console prints a line like `INFO: micro-ROS read-only: ...`, and the `ros` command shows the current state at any time. See [configuring Smoothie](/configuring-smoothie) if editing `config.ini` is new to you.

| Setting | What it does |
| --- | --- |
| `enable` | Turns micro-ROS on. Off if the section is missing. |
| `device_name` | Name of the ROS node. Lowercase letters, digits and `_`. |
| `agent_address`, `agent_port` | Where the Agent runs. The address has to be an IPv4 address, the port is 8888 by default. |
| `local_port` | The board's own UDP port. 0 ( default ) picks one. |
| `domain_id` | The ROS domain, 0 to 232. Use one per board, 101 or below avoids port trouble on some computers. |
| `client_key` | Tells boards apart for the Agent. |
| `lease_max_ms` | The longest a client can hold control without renewing, up to 2000 ms. Default 1000. |
| `loss_policy` | What happens when control is lost. `fault_halt` is the only choice. |
| `gpio` | Up to 8 [switch](/switch) names the `gpio` service may use. |

### Allowing ROS to do things

Everything which moves or changes the machine is off until you allow it. Set `allow_control = true`, then the ones you need :

| Setting | Allows |
| --- | --- |
| `allow_motion` | Moves, [homing](/endstops), [probing](/zprobe), bed leveling, retract, [drilling cycles](/drillingcycles), enabling and setting [motors](/stepper-motors) |
| `allow_heaters` | Setting [temperatures](/temperaturecontrol), waits, [PID autotune](/temperaturecontrol-pid-autotuning) |
| `allow_outputs` | [Switches](/switch) like fans, and GPIO |
| `allow_tools` | [Extruder](/extruder) flow, tool selection, [laser](/laser) power scale |
| `allow_jobs` | Running files from the [SD card](/printing-from-sd-card) |
| `allow_config` | Changing a short list of settings |
| `allow_gcode` | Sending [G-code](/supported-g-codes) lines |

Things which only remove energy ( hold, stop, heater off, motor disable ) don't need their own permission, only control.

## Connecting to ROS

### Start the Agent

The firmware is built for version 2.4.3 of the Micro XRCE-DDS Agent. The easiest way to get it is with [Docker](https://docs.docker.com/engine/install/) :

```shell
docker run -it --rm --net host microros/micro-ros-agent:jazzy udp4 --port 8888
```

Run `export ROS_DOMAIN_ID=42` ( the same number as `domain_id` ) in every other terminal you use. Within a few seconds of starting, the Agent prints that a session was established.

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="info-circle"></sl-icon>
  The standard Agent can lose a request when two clients call the same service at the same moment. The micro-ROS firmware source carries a small patch for the Agent which fixes this. With one client you will not notice.
</sl-alert>
{:/nomarkdown}

### Build the Smoothie packages

ROS needs to know what Smoothie's messages look like. They are in the `ros2` folder of the micro-ROS firmware source ( not published yet, [coming soon](mailto:wolf.arthur@gmail.com) ), in two packages : `smoothie_interfaces` and `smoothie_host`.

```shell
mkdir -p ~/smoothie_ws/src
cp -r SmoothieV2/ros2/smoothie_interfaces SmoothieV2/ros2/smoothie_host ~/smoothie_ws/src/
cd ~/smoothie_ws
source /opt/ros/jazzy/setup.bash
rosdep install --from-paths src --ignore-src -y
colcon build
source install/setup.bash
```

### Check that the board is there

```shell
ros2 node list
ros2 topic list -t
ros2 service call /info smoothie_interfaces/srv/GetInfo "{interface_major: 1}"
```

If you like clicking better, [rqt](https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-RQt.html) does the same. The pictures below are real rqt windows, but they were taken against a stand-in program on the computer rather than a board, so the values in them are made up.

Open `Plugins > Services > Service Caller`, pick `/info` and press `Call` :

![rqt service caller showing the answer of the /info service, with firmware version and interface version](/images/ros/rqt-service-info.png)

`Plugins > Topics > Topic Monitor` lists what the board publishes. Tick a topic to see its values :

![rqt topic monitor listing the Smoothie topics, with temperatures/state expanded to show the hotend](/images/ros/rqt-topic-monitor.png)

`Plugins > Visualization > Plot` draws them over time, which is handy for [temperatures](/temperaturecontrol) :

![rqt plot of the hotend and bed temperatures](/images/ros/rqt-temperature-plot.png)

### If it doesn't show up

| What you see | What to check |
| --- | --- |
| Mode `off` | `[micro-ros]` is missing or `enable = false` |
| Mode `unavailable` | The console names the bad setting. The [network](/network) must be enabled. |
| Mode `diagnostics` | The machine configuration has errors, the console names them. Fix them and reset. |
| No node on the computer | Agent address and port, same `domain_id`, and no [firewall](https://help.ubuntu.com/community/UFW) blocking UDP |
| Requests answer `DISABLED` | The matching `allow_` setting is false |
| `control` answers `BUSY` | Another client has control, or a job or move is running |

## Using it

### Taking control

You can watch all you like. To change anything, a client has to take control of the machine, and keep saying it's still there. This is called a lease : it lasts 2 seconds at most, and the client renews it before it runs out.

![A client watching can acquire control, renews it, can release it, and if the lease is lost while ROS work runs the machine halts](/images/ros/smoothie-ros-control-lease.svg){: style="width: 100%"}

If your program crashes or the cable comes out while ROS-started moves or heat are active, the machine halts, just like with the [kill button](/killbutton). Clear it with <mcode>M999</mcode>. Turn heaters off before you release control, otherwise releasing halts the machine too.

While a ROS client has control, [consoles](/console-commands), the [web interface](/network), the [player](/player) and buttons can't move or change the machine. Status questions, <mcode>M112</mcode> and <mcode>M999</mcode> still work, and typing `ros takeover` in a console gives you the machine back.

### Moving the machine

You don't need to handle the lease yourself : the actions in `smoothie_host` do it. Set `allow_control` and `allow_motion` to true, then start them :

```shell
ros2 run smoothie_host smoothie_actions --ros-args -p control_enabled:=true
```

In another terminal, [home](/endstops) the X axis, then move it to 10 mm :

```shell
ros2 action send_goal /motion/home_action smoothie_interfaces/action/Home \
  "{axis_ids: [x], max_duration_ms: 60000}"
ros2 action send_goal /motion/move_action smoothie_interfaces/action/Move \
  "{coordinate_frame: machine, targets: [{resource_id: x, position: 0.01}],
    linear_speed: 0.01, max_duration_ms: 10000}"
```

{::nomarkdown}
<sl-alert variant="warning" open>
  <sl-icon slot="icon" name="exclamation-triangle"></sl-icon>
  ROS uses metres, radians and seconds. <code>position: 0.01</code> is 10 mm, <code>linear_speed: 0.01</code> is 10 mm/s. Temperatures are in °C. Probing and drilling cycles are the exception, they use mm.
</sl-alert>
{:/nomarkdown}

Moves are in machine coordinates : work offsets, `G92` and inch mode don't apply. The move is cut up the same way a `G1` is, so [delta](/delta) and other [arm solutions](/arm-solutions) go in straight lines. Arcs in the X-Y plane work too.

### Writing your own client

`smoothie_host.core.BoardClient` is a Python class which takes care of the fiddly parts : request numbers, renewing the lease with `LeaseKeeper`, and never repeating a command when it isn't sure the first one was lost. It is read-only unless you create it with `control_enabled=True`.

If you call the services directly, know that the first answer only says your request was queued or refused. Ask `requests/get` for the verdict, and `operations/get` to follow a move, a wait or a probe.

### Trajectories and MoveIt

`smoothie_host` has a `FollowJointTrajectory` server, which is what [MoveIt](https://moveit.ai/) talks to :

```shell
ros2 run smoothie_host smoothie_trajectory --ros-args \
  -p control_enabled:=true \
  -p joint_names:="[x]" -p joint_resource_ids:="[x]" -p joint_kinds:="[linear]"
```

It turns each segment of the trajectory into one move, and [Smoothie's planner](/motion-control) picks the acceleration. The arm moves point to point, you can't stream servo targets to it. For the same reason there is no `ros2_control` hardware interface.

Positions in `joint_states` are what the board was asked to do, counted from its steps. There are no encoders, so a skipped step or a slipping belt will not show.

## Interfaces

All names are at the root of the ROS graph, which is why each board needs its own domain. Types are in `smoothie_interfaces` unless noted.

Call `capabilities` to get the list of what your machine has. Each thing has an id : axes are `x`, `y`, `z`, motors are `alpha` to `zeta`, and [heaters](/temperaturecontrol), [extruders](/extruder) and [switches](/switch) use the names from your `config.ini`.

### Topics

| Topic | Type | Rate | Content |
| --- | --- | --- | --- |
| `/state` | `MachineState` | 1 Hz and on change | Ready, running, held, halted, and who has control |
| `/motion/state` | `MotionState` | 20 Hz | Position, queue and feed rate |
| `/joint_states` | `sensor_msgs/JointState` | 20 Hz | Requested positions |
| `/joint_quality` | `JointQuality` | 20 Hz | Whether each position is known and homed |
| `/motors/state` | `MotorStateArray` | 10 Hz | Enable, [current](/currentcontrol), microsteps, steps |
| `/temperatures/state` | `TemperatureStateArray` | 5 Hz | [Temperature](/temperaturecontrol), target, output, [PID](/temperaturecontrol-pid) |
| `/inputs/state` | `InputStateArray` | 10 Hz | [Endstops](/endstops), [probe](/zprobe), buttons, [filament detector](/filament-detector) |
| `/outputs/state` | `OutputStateArray` | 10 Hz | [Switches](/switch) |
| `/voltage/state` | `VoltageStateArray` | 5 Hz | [Voltage monitors](/voltage-monitor) |
| `/tools/state` | `ToolStateArray` | 10 Hz | [Extruders](/extruder), [laser](/laser), [lathe](/lathe) |
| `/jobs/state` | `JobState` | 2 Hz | The running [SD card](/player) job |
| `/operations/events` | `OperationEvent` | on change | Moves, waits and so on starting and ending |
| `/diagnostics` | `diagnostic_msgs/DiagnosticArray` | 1 Hz | Configuration, safety and memory |

Long lists are split in pages, so check `page_index` and `page_count`. The clock is the board's uptime, it is not synchronised with your computer.

### Services

| Service | Type | What it does |
| --- | --- | --- |
| `/info` | `GetInfo` | Firmware and interface versions |
| `/capabilities` | `ListResources` | Lists what the machine has |
| `/control` | `Control` | Acquire, renew and release control |
| `/lifecycle` | `SetLifecycle` | Deactivate and activate ROS control |
| `/requests/get` | `GetRequest` | What happened to a request |
| `/operations/get` | `GetOperation` | State of a long task |
| `/operations/cancel` | `CancelOperation` | Stops it |
| `/motion/move` | `Move` | Straight move or arc |
| `/motion/home` | `Home` | [Homing](/endstops) |
| `/motion/control` | `MotionControl` | Hold, resume, stop, fault halt, feed override, set position |
| `/motors/control` | `MotorControl` | Enable, [current](/currentcontrol), microsteps, driver options |
| `/faults/control` | `FaultControl` | Clears a fault |
| `/heaters/control` | `HeaterControl` | Target, off, wait, [autotune](/temperaturecontrol-pid-autotuning), PID values |
| `/probe/run` | `Probe` | [Probe](/zprobe) along an axis |
| `/bed_level/run` | `Level` | Runs the configured [leveling](/zprobe) calibration |
| `/outputs/control` | `OutputControl` | [Switch](/switch) on, off or power |
| `/gpio` | `Gpio` | Read and write the pins listed in `gpio` |
| `/extruders/control` | `ExtruderControl` | Flow, filament diameter, retract |
| `/tools/control` | `ToolControl` | Select an [extruder](/multiple-extruders), scale [laser](/laser) power |
| `/cycles/run` | `RunCycle` | One [drilling](/drillingcycles) hole |
| `/jobs/list` | `ListJobs` | G-code files on the SD card |
| `/jobs/control` | `JobControl` | Run, hold, resume, cancel a file |
| `/config/get` | `GetSetting` | Read a setting |
| `/config/set` | `SetSetting` | Change it |
| `/config/save` | `SaveSettings` | Write it to `config.ini` |
| `/gcode/send` | `SendGcode` | One line of [G-code](/supported-g-codes), from a short allowed list |

Only some settings can be read or changed over ROS : acceleration, speeds, junction deviation, arc segments and planner queue size. Pins and network settings are never among them.

`gcode/send` is there for the odd thing which has no service. It answers as soon as the line is queued, before the move has finished, so prefer the services.

### Actions

These come from `smoothie_actions`, running on your computer.

| Action | Type |
| --- | --- |
| `/motion/move_action` | `Move` |
| `/motion/home_action` | `Home` |
| `/heaters/wait_action` | `HeaterWait` |
| `/heaters/autotune_action` | `HeaterAutotune` |
| `/probe/run_action` | `Probe` |
| `/bed_level/run_action` | `Level` |
| `/jobs/run_action` | `RunJob` |
| `/tools/select_action` | `SelectTool` |

### Status codes

| Code | Name | Code | Name |
| --- | --- | --- | --- |
| 0 | OK | 12 | CONFLICT |
| 1 | PENDING | 13 | STALE_GENERATION |
| 2 | INVALID | 14 | BOOT_CHANGED |
| 3 | NOT_CONFIGURED | 15 | HISTORY_EXPIRED |
| 4 | UNSUPPORTED | 16 | IO_ERROR |
| 5 | NOT_IMPLEMENTED | 17 | CANCELLED |
| 6 | DISABLED | 18 | ABORTED |
| 7 | NOT_OWNER | 19 | TIMEOUT |
| 8 | BUSY | 20 | LOCAL_RESET_REQUIRED |
| 9 | FAULTED | 21 | POSITION_UNKNOWN |
| 10 | EXPIRED | 22 | NOT_READY |
| 11 | CAPACITY | | |

## Safety and network

{::nomarkdown}
<sl-alert variant="danger" open>
  <sl-icon slot="icon" name="exclamation-octagon"></sl-icon>
  <strong>There is no password and no encryption.</strong> Anyone who can reach your Agent or your ROS domain can watch the machine, and if you allowed control, move it and heat it. Use a trusted network, never one reachable from the internet.
</sl-alert>
{:/nomarkdown}

A stop sent over ROS is software, and software can fail. Wire a real [emergency stop](/emergencystop), and if you run a [laser](/laser-warning) or [heaters](/temperaturecontrol), read about [safety](/safety-thermistor) first.

[FTP](/network) and web uploads stay open while ROS has control. Don't upload over a file ROS is using.

## Limits

- one board per ROS domain and per Agent
- 16 controlling client sessions per boot, after that new clients get `CAPACITY` until you reset
- more than 3 requests at once ( not counting `control` ) and the board can drop one, so keep a retry
- the last 16 operations are remembered
- homing can't be stopped with `STOP`, use `FAULT_HALT`
- the `MEASURE` and `APPLY` bed leveling operations answer `UNSUPPORTED`, use `CALIBRATE`
- [lathe](/lathe) and electronic lead screw are reported but only controlled at the machine
- the laser can't be fired by hand over ROS

If something you need is missing, or these instructions are unclear, send an email to [wolf.arthur@gmail.com](mailto:wolf.arthur@gmail.com) with your board, firmware version and what you are trying to do.

{% include _includes/chapter.md file="software/ros-over-usb-for-include.md" title="Using ROS with the standard firmware" %}

{::nomarkdown}
<sl-alert variant="primary" open>
  <sl-icon slot="icon" name="book"></sl-icon>
  <strong>Learn more</strong><br><br>
  <a href="/configuring-smoothie">Configuring Smoothie</a>, <a href="/network">network</a>, <a href="/motion-control">motion control</a>, <a href="/console-commands">console commands</a>, and the <a href="https://micro.ros.org/docs/overview/features/">micro-ROS documentation</a>.
</sl-alert>
{:/nomarkdown}
