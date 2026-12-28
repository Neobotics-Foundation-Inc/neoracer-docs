import Link from 'next/link';
import { Metadata } from 'next';
import DocsShell from '@/components/docs/DocsShell';
import { NB } from '@/lib/nb-tokens';
import {
  DisplayHeading,
  Red,
  GhostNumeral,
} from '@/components/docs/Editorial';
import { ScrollReveal, MouseFollowGlow } from '@/components/docs/Interactive';
import { Crumbs, PrevNext, Code, DataTable } from '@/components/docs/DocsPrimitives';

export const metadata: Metadata = {
  alternates: { canonical: 'https://neobotics.org/docs/reference/troubleshooting' },
  title: 'Troubleshooting · Reference · NeoRacer Docs',
  description:
    'One page to find what is wrong with the car: first checks, why the car does not drive, power and battery, the remote control, each sensor, the motor and steering, the web pages, the health checks and Wi-Fi.',
};

const SYM_COLUMNS = [
  { key: 'sym', label: 'Symptom', accent: true },
  { key: 'cause', label: 'Cause' },
  { key: 'fix', label: 'Fix' },
];

const body = { fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 } as const;
const link = { color: NB.neoboticsRed, fontWeight: 700 } as const;

export default function TroubleshootingPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'Reference', href: '/docs/reference/safety' },
          { label: 'Troubleshooting' },
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="02" top={-30} right={-20} size={420} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              TROUBLE<Red>SHOOTING</Red>
            </DisplayHeading>
            <p style={{ fontFamily: NB.bodyFont, fontSize: 18, lineHeight: 1.55, color: NB.textMutedBeige, maxWidth: 700 }}>
              This page lists the checks and fixes for the common problems on
              the car.
            </p>
          </div>
        </section>
      </MouseFollowGlow>

      {/* ── First checks ─────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              FIRST <Red>CHECKS</Red>
            </DisplayHeading>
            <p style={body}>
              Run these before anything else. They show whether the driver is up, which
              hardware the car can see, and whether another program is driving the car.
            </p>
            <Code lang="bash">{`racecar status            # every check on the car, one row each, with a fix for each failed row
racecar service status    # every unit, active and enabled
racecar check             # the parked checks, with the car still
ros2 topic list           # /scan /drive /imu/fused /odom /camera/color /joy`}</Code>
            <div style={{ marginTop: 18 }}>
              <DataTable
                columns={SYM_COLUMNS}
                rows={[
                  { sym: 'Empty node or topic list', cause: 'Workspace not sourced in this shell, or the services are down.', fix: 'Run racecar source, then racecar service status.' },
                  { sym: 'A device is missing from racecar status', cause: 'Unplugged or unpowered hardware.', fix: 'Reseat the cable and check its power.' },
                  { sym: 'A device is listed but its node is not running', cause: 'Software problem.', fix: 'Run racecar service restart teleop.' },
                  { sym: 'A row of racecar status reads FAIL', cause: 'The row names the check that failed.', fix: 'Follow the fix printed in that row.' },
                  { sym: 'Port or process already in use', cause: 'A launch was started twice.', fix: 'Run racecar cleanup --force, then relaunch.' },
                ]}
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── The car does not drive ───────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              THE CAR DOES NOT <Red>DRIVE</Red>
            </DisplayHeading>
            <p style={body}>
              Only one program drives the car at a time, and the Jetson only drives the car
              while the mode switch (SWB) on the remote control is DOWN. The home page header
              shows which program is driving, and <code style={{ fontFamily: NB.monoFont }}>racecar status</code>{' '}
              has a <code style={{ fontFamily: NB.monoFont }}>driving</code> row.
            </p>
            <div style={{ marginTop: 18 }}>
              <DataTable
                columns={SYM_COLUMNS}
                rows={[
                  { sym: 'The car does not move in manual or in autonomy, but the Jetson and the pages are up', cause: 'The ESC switch inside the chassis is off. The motor and the steering servo are powered through the ESC.', fix: 'Turn the ESC switch on.' },
                  { sym: 'A program or a web page sends commands but the car does not move', cause: 'The mode switch (SWB) is UP, the manual position. The sticks drive and the Jetson is ignored.', fix: 'Flip SWB DOWN (autonomy).' },
                  { sym: 'A page says "X is driving." or the driving row names another program', cause: 'Another program has the car: a lab dashboard, a navigation goal, a calibration run or a notebook.', fix: 'Stop that program. A notebook keeps the car until its kernel is restarted.' },
                  { sym: 'A navigation goal or a mission does not start', cause: 'Another program is driving, no map is loaded, or the steering is not calibrated.', fix: 'Check racecar nav status and racecar map status. Run racecar calibrate steering once.' },
                  { sym: 'The car stops about half a second after each command', cause: 'The command stream stopped. The drive board stops the motor 0.5 s after the last command.', fix: 'Keep the program running. The student library sends commands continuously while it runs.' },
                ]}
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Power ────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              POWER AND <Red>BATTERY</Red>
            </DisplayHeading>
            <div style={{ marginTop: 12 }}>
              <DataTable
                columns={SYM_COLUMNS}
                rows={[
                  { sym: 'No response at the power switch', cause: 'The battery is discharged.', fix: 'Charge it on the included balance charger.' },
                  { sym: 'No response with a charged battery', cause: 'The XT60 plug is not seated.', fix: 'Push the XT60 plug in firmly until it clicks.' },
                  { sym: 'Still no response', cause: 'Power hardware failure.', fix: 'Do not disassemble the boards.' },
                  { sym: 'A yellow "Low battery" line in the terminal, LOW BATT on the display, a yellow banner on every page', cause: 'The battery is at the first warning level, 11.1 V.', fix: 'Charge or swap the battery. The car keeps running.' },
                  { sym: 'A red "Charge now" line, CHARGE NOW on the display, a red banner', cause: 'The battery is nearly empty at 10.95 V. The drive board stops the motor below 10.8 V.', fix: 'Stop and charge the battery.' },
                ]}
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Remote control ───────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              REMOTE <Red>CONTROL</Red>
            </DisplayHeading>
            <div style={{ marginTop: 12 }}>
              <DataTable
                columns={SYM_COLUMNS}
                rows={[
                  { sym: 'The remote control does not turn on or drops out', cause: 'Its batteries are low.', fix: 'Replace them. Alkaline batteries are recommended.' },
                  { sym: 'The car does not respond to the sticks', cause: 'SWB is not in the manual position.', fix: 'Flip SWB UP.' },
                  { sym: 'Still no response in manual', cause: 'The receiver cable or the OSCORE USB link is loose.', fix: 'Reseat the receiver cable at the OSCORE board.' },
                  { sym: 'The receiver does not respond to the remote control', cause: 'The pair is not bound.', fix: 'Re-pair them following the FlySky manual.' },
                  { sym: 'The car keeps moving after the remote control is switched off', cause: 'With SWB DOWN, a switched-off remote control is not detected and the Jetson keeps driving.', fix: 'Flip SWB UP before you switch the remote control off.' },
                  { sym: 'The sticks and switches are mapped wrong', cause: 'A different remote control than the FlySky the car ships with.', fix: 'Run ros2 topic echo /joy while moving each stick and switch, then set throttle_channel, steering_channel and mode_channel in ~/.config/racecar/params/controller.yaml.' },
                ]}
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── LiDAR ────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>LIDAR</Red>
            </DisplayHeading>
            <Code lang="bash">{`ros2 topic hz /scan          # ~30 Hz when healthy
ping -c 3 192.168.8.2        # the sensor; the host side is 192.168.8.1
ip a | grep 192.168.8        # the usb* interface should hold .1

# count the finite returns in one scan; an indoor scan has hundreds
ros2 topic echo /scan --once --field ranges

# the driver logs blind scans itself
journalctl -u neoracer-teleop -b | grep scan-watchdog`}</Code>
            <div style={{ marginTop: 18 }}>
              <DataTable
                columns={SYM_COLUMNS}
                rows={[
                  { sym: 'Ping to 192.168.8.2 fails', cause: 'The USB-C lidar link is down.', fix: 'Reseat the USB-C cable, then racecar setup networking to rebuild the link.' },
                  { sym: 'Ping works but /scan publishes nothing', cause: 'The driver stopped receiving data from the sensor.', fix: 'Run racecar service restart teleop.' },
                  { sym: 'Scan publishes but reads all zeros', cause: 'Something covers the sensor dome.', fix: 'Check for tape, dirt, or a shell edge in front of the dome, and wipe the window with a soft dry cloth. The rear 90° always reads 0 by design.' },
                ]}
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Camera ───────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>CAMERA</Red>
            </DisplayHeading>
            <Code lang="bash">{`ros2 topic list | grep camera                        # /camera/color present?
ros2 topic bw /camera/color                          # ~3-4 MB/s when healthy
ls -l /dev/osrbot_usb_cam                            # the udev symlink
v4l2-ctl --list-formats-ext -d /dev/osrbot_usb_cam   # MJPG must appear`}</Code>
            <div style={{ marginTop: 18 }}>
              <DataTable
                columns={SYM_COLUMNS}
                rows={[
                  { sym: 'Frames publish but are black', cause: 'The shipping film is still on the lens.', fix: 'Peel it off.' },
                  { sym: 'No /camera/color at all', cause: 'The camera is switched off on the home page, the camera node crashed, or the USB cable is loose.', fix: 'Turn the camera on under Features on the home page. Otherwise reseat the USB cable at the front of the car, then racecar service restart teleop.' },
                  { sym: 'A subscriber receives nothing', cause: 'The publisher is best-effort.', fix: 'Subscribe with sensor-data QoS.' },
                  { sym: 'The camera is absent from /dev on the car', cause: 'Camera hardware failure.', fix: 'Test the camera on another computer.' },
                ]}
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── IMU ──────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              IMU AND <Red>ODOMETRY</Red>
            </DisplayHeading>
            <Code lang="bash">{`ros2 topic hz /imu/fused             # ~200 Hz when healthy
ros2 topic echo /imu/fused --once    # readings should be steady while the car is still`}</Code>
            <div style={{ marginTop: 12 }}>
              <DataTable
                columns={SYM_COLUMNS}
                rows={[
                  { sym: 'No /imu/fused at all', cause: 'The serial link to the drive board is down.', fix: 'Check that racecar status lists /dev/osrbot_base, then racecar service restart teleop.' },
                  { sym: '/imu/fused, /odom or /encoder/speed is silent for about 2 s after a program starts', cause: 'The driver publishes these three topics only while something subscribes to them, and checks for subscribers once a second.', fix: 'Wait 2 seconds. rc.physics reads zeros until then.' },
                ]}
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Motor and steering ───────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              MOTOR AND <Red>STEERING</Red>
            </DisplayHeading>
            <p style={body}>
              First check whether the cause is software or hardware. Command
              zero speed. A car that is silent at zero has a software cause. A
              car that jitters at zero has an electrical or mechanical cause.
            </p>
            <Code lang="python">{`rc.drive.set_speed_angle(0, 0)   # the car should be silent and still`}</Code>
            <div style={{ marginTop: 18 }}>
              <DataTable
                columns={SYM_COLUMNS}
                rows={[
                  { sym: 'Jitters at zero command', cause: 'A pinched motor wire, common after a crash.', fix: 'Check the rear loom where it passes the chassis edge.' },
                  { sym: 'Grinds or skips at top speed', cause: 'Worn pinion gear.', fix: 'Inspect the pinion teeth; replace the gear if teeth are missing.' },
                  { sym: 'Forward command drives in reverse', cause: 'Motor wiring reversed.', fix: 'Swap any two motor leads.' },
                  { sym: 'The car drifts to one side when driving straight', cause: 'The steering trim is off.', fix: 'Run racecar calibrate steering. The trim is stored on the drive board and applies to manual driving too.' },
                  { sym: 'Odometry jumps a known distance', cause: 'Loose encoder cable.', fix: 'Reseat the encoder cable.' },
                  { sym: 'Pulls to one side or fishtails', cause: 'Worn tires, loose wheel screws, or worn shock absorbers.', fix: 'Replace worn tires on the same axle together. Tighten the wheel screws.' },
                  { sym: 'Steering is weak or does not turn', cause: 'A mechanical jam or a servo failure.', fix: 'Power off and turn the front wheels by hand. Remove anything blocking them.' },
                  { sym: 'Steering has slack', cause: 'Loose ball joints on the steering linkage.', fix: 'Tighten the linkage connectors.' },
                ]}
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Web pages ────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              WEB <Red>PAGES</Red>
            </DisplayHeading>
            <div style={{ marginTop: 12 }}>
              <DataTable
                columns={SYM_COLUMNS}
                rows={[
                  { sym: "An app's address answers 502", cause: 'The app is not running.', fix: 'Open its tile on the home page, or racecar service start <name>.' },
                  { sym: 'A tile shows "Could not start" and the app\u2019s name', cause: 'The file that lets the home page start services is missing.', fix: 'Run racecar service install.' },
                  { sym: 'The pages load without their styling after an update', cause: 'The update stopped before it restarted the services.', fix: 'Resume the update with the command it printed, run racecar update again, or reboot.' },
                  { sym: 'A page shows an old state of the car', cause: 'The browser cached an earlier version of the page.', fix: 'Hard-reload the page, or open it in a private window.' },
                  { sym: 'The Terminal page says "Not allowed from this network"', cause: 'The browser is not on the access point or the router\u2019s network.', fix: (<>See the <Link href="/docs/reference/faq" style={link}>FAQ</Link>.</>) },
                ]}
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Health checks ────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              HEALTH <Red>CHECKS</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={{ fontFamily: NB.monoFont }}>racecar health</code> saves a report
              for each run in <code style={{ fontFamily: NB.monoFont }}>health/</code> under
              the data root. The commands are on{' '}
              <Link href="/docs/api-reference/cli/running" style={link}>Running</Link>.
            </p>
            <div style={{ marginTop: 18 }}>
              <DataTable
                columns={SYM_COLUMNS}
                rows={[
                  { sym: 'racecar health nvme fails the kernel log row, every other row passes', cause: 'The LED matrix fails its first USB read at every boot and works after the kernel retries. The error stays in the log until the next boot.', fix: 'Nothing. This is not a hardware fault.' },
                  { sym: 'racecar health power fails the input row', cause: "The Jetson's input power dipped under 4.75 V during the sample.", fix: 'Check the battery and the lead that powers the Jetson. samples.csv in the report folder shows when the dips happened.' },
                  { sym: 'racecar health power skips the battery row, or says "not a 3S pack voltage"', cause: 'Teleop is not running, or the car runs on USB power alone.', fix: 'Start teleop with racecar service start teleop. Connect the battery.' },
                  { sym: 'racecar health shake or poke writes one teleop FAIL row and runs no step', cause: 'No IMU data arrived within 5 s.', fix: 'Run racecar service start teleop.' },
                  { sym: 'A shake or poke step fails', cause: 'The report names the step and the first fault: a power dip, a USB disconnect, a drive board link gap, a slow write or a halved scan rate.', fix: 'A USB fault on a step points at that lead. A fault on the drive board step points at the harness between the Jetson and the drive board, which is checked with the car powered off and never replugged under power.' },
                ]}
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Wi-Fi ────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>WI-FI</Red>
            </DisplayHeading>
            <Code lang="bash">{`# 1. Join the car's network: neoracer-[Car ID], password neobotics.
# 2. Ping the car.
ping neoracer.local        # on either network
ping 192.168.10.100        # cudy router, if the name does not resolve
ping 10.42.0.1             # access point, if the name does not resolve

# 3. If the ping answers, SSH in and confirm it is the right car.
ssh racecar@neoracer.local
hostname                   # neoracer
whoami                     # racecar`}</Code>
            <div style={{ marginTop: 18 }}>
              <DataTable
                columns={SYM_COLUMNS}
                rows={[
                  { sym: 'The network never appears', cause: 'The car has not finished booting, or the access point was renamed.', fix: 'Wait a minute after power-on. racecar setup networking --show prints the saved name.' },
                  { sym: 'Joined, but the ping hangs', cause: 'Wrong Car ID, or your laptop joined a different network.', fix: 'Check which Wi-Fi your laptop is on and match the car ID on the sticker.' },
                  { sym: 'neoracer.local does not resolve', cause: 'Your device or the network does not support mDNS, or two cars with the same name are on the network.', fix: 'Use the IP address for your network instead.' },
                  { sym: 'No Wi-Fi at all', cause: 'Radio or configuration problem.', fix: 'Connect an Ethernet cable between your computer and the car. Set your computer to an address in 192.168.10.x, SSH to 192.168.10.100, then run racecar setup networking.' },
                ]}
              />
            </div>
          </div>
        </section>
      </ScrollReveal>

      <PrevNext />
    </DocsShell>
  );
}
