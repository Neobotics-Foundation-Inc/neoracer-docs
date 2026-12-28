import Link from 'next/link';
import { Metadata } from 'next';
import DocsShell from '@/components/docs/DocsShell';
import { NB } from '@/lib/nb-tokens';
import {
  DisplayHeading,
  Red,
  GhostNumeral,
  DashList,
} from '@/components/docs/Editorial';
import { ScrollReveal, MouseFollowGlow } from '@/components/docs/Interactive';
import { Crumbs, PrevNext, Callout, Code, DataTable } from '@/components/docs/DocsPrimitives';

export const metadata: Metadata = {
  alternates: { canonical: 'https://neobotics.org/docs/api-reference/cli/running' },
  title: 'Running · API Reference · NeoRacer Docs',
  description:
    'racecar status, check, health, map, nav, calibrate, log, teleop, launch, handbook and ws: check the car, build and load maps, drive to a goal, calibrate, record bags, and run the stack by hand.',
};

const body = { fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 } as const;
const mono = { fontFamily: NB.monoFont } as const;
const link = { color: NB.neoboticsRed, fontWeight: 700 } as const;

export default function CliRunningPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'API Reference', href: '/docs/api-reference/python/core' },
          { label: 'CLI', href: '/docs/api-reference/cli' },
          { label: 'Running' },
        ]}
      />

      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="12" top={-30} right={-20} size={440} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              STATUS AND <Red>RUNNING</Red>
            </DisplayHeading>
            <p style={{ fontFamily: NB.bodyFont, fontSize: 18, lineHeight: 1.55, color: NB.textMutedBeige, maxWidth: 700 }}>
              These commands show the state of the car and run parts of the stack.
            </p>
          </div>
        </section>
      </MouseFollowGlow>

      {/* ── Status ───────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>STATUS</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar status</code> runs a full diagnostic of the car. It
              prints one row for each check, in seven groups: devices, sensors, actuators,
              autonomy, system, services and network. Each row is marked OK, WARN, FAIL or
              SKIP. The command does not change anything on the car.
            </p>
            <Code lang="bash">{`racecar status                              # the full diagnostic
racecar status --quick                      # skip the 5 second ROS sampling
racecar status --section devices,services   # only some groups
racecar status --json                       # output as JSON
racecar status --strict                     # also exit non-zero on WARN and SKIP`}</Code>
            <p style={body}>
              The <code style={mono}>driving</code> row under services shows which program is
              currently driving the car. The exit code is non-zero if any check fails.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Check and health ─────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              CHECK AND <Red>HEALTH</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar check</code> runs a set of quick checks while the car
              is parked. It takes about 5 seconds and checks the calibration, the IMU, the
              odometry, the lidar, the drive board link, the camera, teleop and the battery.
              Each failed row includes a fix. The same checks are available in the Car Profile
              app, on the Checks page at <code style={mono}>/profile/checks</code>.
            </p>
            <Code lang="bash">{`racecar check             # the parked checks
racecar check --all       # also run racecar health power, link and nvme`}</Code>
            <p style={{ ...body, marginTop: 22 }}>
              <code style={mono}>racecar health</code> runs longer hardware tests and saves a
              report to <code style={mono}>health/&lt;time&gt;/</code> under the data root. The
              exit code is 1 if a test fails. Teleop must be running for the battery test and
              for shake and poke.
            </p>
            <DataTable
              columns={[
                { key: 'step', label: 'Step', accent: true, mono: true, width: '90px' },
                { key: 'checks', label: 'What it tests' },
                { key: 'fail', label: 'FAIL when' },
              ]}
              rows={[
                { step: 'power', checks: "The Jetson's input power over 30 seconds, over-current throttling, the ARM clock and the battery voltage.", fail: 'A reading under 4.75 V, an over-current event, or a battery under 10.95 V.' },
                { step: 'link', checks: 'The serial link to the drive board over 30 seconds: frame rate, gaps, parse failures, unknown lines and reconnects.', fail: 'No link report, a gap over 50 ms, a parse failure or a reconnect.' },
                { step: 'nvme', checks: 'The data drive: a 256 MB write and read-back, free space, drive temperature and kernel log errors.', fail: 'No drive, a read-back mismatch, or an error in the kernel log.' },
                { step: 'shake', checks: 'You lift the car, shake it along each axis and tap the top tray, one timed step at a time.', fail: 'A power dip, a USB disconnect, a gap on the drive board link, a slow write or a halved lidar rate during a step.' },
                { step: 'poke', checks: 'With the car on a stand, you press each connector in turn when prompted.', fail: 'The same faults, with the connector named.' },
              ]}
            />
            <Code lang="bash">{`racecar health                  # power, link, then nvme
racecar health power
racecar health link
racecar health nvme
racecar health shake
racecar health poke
racecar health power --seconds 60`}</Code>
            <Callout type="danger" title="Press, never pull">
              During poke, press each connector as prompted. Never pull a connector out. The
              drive board&apos;s USB lead carries the board&apos;s USB hub, and unplugging the
              battery powers the Jetson off without a clean shutdown.
            </Callout>
            <Callout type="note" title="The kernel log row on a NeoRacer">
              The nvme test reads the kernel log for the current boot. On the NeoRacer, the LED
              matrix fails its first USB read at boot and works after the kernel retries. This
              leaves an error in the log, so the kernel log row reads FAIL until the next
              reboot. Every other row passes. This is not a hardware fault.
            </Callout>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Map ──────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>MAP</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar map</code> builds, saves and loads maps. Teleop must
              be running. Maps are stored in <code style={mono}>maps/</code> under the data
              root. The Mapper app at <code style={mono}>/mapper/</code> offers the same
              functions in the browser. The{' '}
              <Link href="/docs/software/mapping" style={link}>Mapping</Link> page walks
              through building a map.
            </p>
            <Code lang="bash">{`racecar map start NAME        # start building a map
racecar map save              # save the map being built
racecar map stop              # stop mapping or localization
racecar map resume            # resume the last run
racecar map load NAME         # load a saved map and localize on it
racecar map status            # mode, map, localized, pose
racecar map list              # list the saved maps
racecar map info NAME         # size, dates, poses, frames
racecar map recover NAME      # keep an autosave as the saved map`}</Code>
            <DashList
              items={[
                <>Before mapping starts, <code style={mono}>racecar map start</code> runs the parked checks from <code style={mono}>racecar check</code>. If a check fails, mapping does not start. Use <code style={mono}>--skip-checks</code> to skip them.</>,
                <>Mapping requires the remote control&apos;s speed switch to be UP (slow). Keep it UP for the whole run.</>,
                <>While mapping, the car&apos;s speed is capped at about 0.5 m/s.</>,
                <><code style={mono}>racecar map stop</code> autosaves a mapping run. <code style={mono}>racecar map resume</code> continues it.</>,
                <><code style={mono}>racecar map load</code> starts localization. If the steering has been calibrated, it also starts navigation.</>,
                <><code style={mono}>racecar map start --from SAVED</code> extends a saved map, and <code style={mono}>--pose x,y,yaw</code> sets the car&apos;s pose on it. <code style={mono}>racecar map load --pose x,y,yaw</code> sets the starting pose, and <code style={mono}>--global</code> searches the whole map. Poses are in the map frame: meters, meters, radians.</>,
                <>A map cannot be loaded or started while a goal, a mission, a Drive panel, a calibration or a student program is driving the car. A running lab dashboard is stopped first.</>,
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      {/* ── Nav ──────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>NAV</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar nav</code> drives the car to a goal on the loaded map.
              Load a map first with <code style={mono}>racecar map load</code>. Only one goal or
              mission runs at a time, whether it comes from the command line, the Planner app
              or a student program. The{' '}
              <Link href="/docs/software/navigation" style={link}>Navigation</Link> page
              covers goals, missions and the Planner.
            </p>
            <Code lang="bash">{`racecar nav goal X Y HEADING      # drive to a pose: x and y in meters, heading in degrees
racecar nav move 3                # drive 3 m forward; a negative value drives backward
racecar nav status                # show whether navigation is running and what is driving
racecar nav cancel                # cancel the current goal or mission
racecar nav mission list          # list the saved missions for the loaded map
racecar nav mission run NAME      # run a saved mission in the Planner
racecar nav mission stop          # stop the current mission`}</Code>
            <DashList
              items={[
                <><code style={mono}>goal</code> and <code style={mono}>move</code> print the remaining distance until the goal is reached. Press Ctrl+C to cancel.</>,
                <>A goal does not start while another program is driving the car. The command reports which one, for example <code style={mono}>Web Teleop is driving.</code></>,
                <>If the car cannot reach the goal, the goal ends.</>,
                <>Navigation speed is 0.3 to 1.02 m/s forward and 0.3 to 0.6 m/s in reverse. On a clear path the car drives at 1.0 m/s.</>,
                <>The car only moves when the remote control&apos;s mode switch is DOWN (autonomy). Flip it UP to stop the car.</>,
                <>Missions are created and saved in the Planner app.</>,
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      {/* ── Calibrate ────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>CALIBRATE</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar calibrate</code> runs a guided calibration. The results
              are stored in the car profile under <code style={mono}>~/.config/racecar</code>{' '}
              and are kept across driver updates. The same steps are available in the Car
              Profile app, on the Calibration page at{' '}
              <code style={mono}>/profile/calibration</code>.
            </p>
            <DataTable
              columns={[
                { key: 'step', label: 'Step', accent: true, mono: true, width: '110px' },
                { key: 'what', label: 'What it measures' },
                { key: 'who', label: 'Who drives' },
              ]}
              rows={[
                { step: 'lidar', what: "The lidar's yaw angle, from the direction of travel.", who: 'The car. It drives forward and back at 0.5 m/s.' },
                { step: 'odom', what: 'The gyro yaw scale, from three circles, and the encoder speed scale, from a straight run of at least 2 m toward a wall.', who: 'The user, with the remote control. Mode switch UP.' },
                { step: 'steering', what: 'The steering trim and the steering table: how sharply the car turns for each steering command.', who: 'The car. It needs about 5 by 5 m of clear floor.' },
                { step: 'dynamics', what: 'Steering angles, servo response time, speeds and stopping distances, for the simulator.', who: 'The car. It needs a straight path of about 5 m and a clear area of about 3 by 3 m.' },
              ]}
            />
            <Code lang="bash">{`racecar calibrate                      # run lidar, odom and steering in turn
racecar calibrate steering             # run one step
racecar calibrate status               # show what is calibrated and the stored values
racecar calibrate check                # check each calibration against the live sensors
racecar calibrate steering --verify    # calibrate, restart teleop, then check`}</Code>
            <DashList
              items={[
                <>When a step drives the car, the car only moves while the remote control&apos;s mode switch is DOWN. Start with the switch UP and flip it DOWN when the step asks you to. Flip it UP to stop. Turning off the remote control does not stop the car.</>,
                <><code style={mono}>--verify</code> runs one step, restarts teleop so the new values take effect, then runs the step&apos;s check. If the check fails, the previous values are restored.</>,
                <>Each result must fall within an expected range: the lidar yaw within 5 degrees, the odometry scales within 10 percent, the steering trim within 5 degrees. A result outside its range is not saved.</>,
                <>The steering check passes when the car drifts less than 1 degree per meter when driving straight, and warns up to 8 degrees per meter. The straight run is repeated three times and the median is used, because the drift varies by about 6 degrees per meter between runs.</>,
                <>The steering trim is stored on the drive board and also applies to manual driving. The car profile keeps a copy. <code style={mono}>racecar calibrate status</code> shows both values.</>,
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      {/* ── Log ──────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>LOG</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar log</code> records ROS 2 bags and analyzes them. Bags
              are stored in <code style={mono}>bags/</code> under the data root. Recording every
              topic writes about 4.5 MB/s, most of it from the camera.
            </p>
            <Code lang="bash">{`racecar log start NAME                        # record every topic
racecar log start NAME --topics /scan /odom   # record only the named topics
racecar log stop                              # stop recording
racecar log status                            # size, rate, elapsed time and time until the disk is full
racecar log list                              # list the recorded bags, newest first
racecar log analyze                           # analyze the newest bag
racecar log analyze BAG                       # analyze one bag`}</Code>
            <p style={body}>
              <code style={mono}>racecar log analyze</code> prints the duration, the size, and
              the message count and rate for each topic. For a bag recorded by the Planner
              during a mission, it also prints a mission summary.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Teleop and launch ────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              TELEOP AND <Red>LAUNCH</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar teleop</code> runs the driver in the foreground, in the
              terminal, instead of as the <code style={mono}>neoracer-teleop</code> service.
              Stop the service first, because only one copy of the driver can run at a time.
              Launch arguments can turn off individual parts of the stack.
            </p>
            <Code lang="bash">{`racecar service stop teleop
racecar teleop                        # Ctrl+C to stop, then: racecar service start teleop
racecar teleop camera_enable:=false   # also lidar_enable, led_matrix_enable and inference_enable`}</Code>
            <p style={body}>
              <code style={mono}>racecar launch</code> starts one part of the stack on its own.
            </p>
            <Code lang="bash">{`racecar launch lidar
racecar launch camera
racecar launch led_matrix
racecar launch autonomy map:=NAME     # mapping and localization in the terminal`}</Code>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Handbook and ws ──────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 24 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              HANDBOOK AND <Red>WS</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar handbook build</code> writes the operator handbook as
              static HTML files. The handbook has four pages: Installation, Health checks,
              Calibration and Upgrade. By default the files go to{' '}
              <code style={mono}>handbook/</code> under the data root. The Car Profile app
              serves the same pages at <code style={mono}>/profile/handbook/index</code>.
            </p>
            <Code lang="bash">{`racecar handbook build          # write to handbook/ under the data root
racecar handbook build DIR      # write to DIR`}</Code>
            <p style={body}>
              <code style={mono}>racecar ws</code> switches the current terminal between two
              workspaces: <code style={mono}>neoracer</code>, the driver, and{' '}
              <code style={mono}>osracer</code>, the vendor&apos;s stack in{' '}
              <code style={mono}>~/osracer_ws</code>. Only one can be active in a terminal,
              because both contain a lidar driver package. New terminals start on neoracer. See{' '}
              <Link href="/docs/software/workspaces" style={link}>File system</Link>.
            </p>
            <Code lang="bash">{`racecar ws            # show the active workspace
racecar ws osracer
racecar ws neoracer`}</Code>
          </div>
        </section>
      </ScrollReveal>

      <PrevNext />
    </DocsShell>
  );
}
