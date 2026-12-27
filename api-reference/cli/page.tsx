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
import { Crumbs, PrevNext, DataTable } from '@/components/docs/DocsPrimitives';

export const metadata: Metadata = {
  alternates: { canonical: 'https://neobotics.org/docs/api-reference/cli' },
  title: 'Overview · API Reference · NeoRacer Docs',
  description:
    'Every racecar subcommand on the car, by group: status and running, services, setup and maintenance, and the developer commands. racecar help prints the same list.',
};

const body = { fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 } as const;
const mono = { fontFamily: NB.monoFont } as const;
const link = { color: NB.neoboticsRed, fontWeight: 700 } as const;

const columns = [
  { key: 'cmd', label: 'Command', accent: true, mono: true, width: '200px' },
  { key: 'what', label: 'What it does' },
];

export default function CliOverviewPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'API Reference', href: '/docs/api-reference/python/core' },
          { label: 'CLI', href: '/docs/api-reference/cli' },
          { label: 'Overview' },
        ]}
      />

      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="09" top={-30} right={-20} size={440} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              THE RACECAR <Red>COMMAND</Red>
            </DisplayHeading>
            <p style={{ fontFamily: NB.bodyFont, fontSize: 18, lineHeight: 1.55, color: NB.textMutedBeige, maxWidth: 700 }}>
              <code style={{ fontFamily: NB.monoFont, color: NB.neoboticsRed }}>racecar</code>{' '}
              is a shell function the driver installs into every terminal on the car.
            </p>
          </div>
        </section>
      </MouseFollowGlow>

      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 40 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <p style={body}>
              <code style={mono}>racecar help</code> prints the same list on the car, and
              most subcommands take <code style={mono}>--help</code> of their own. Extra
              arguments are forwarded, so{' '}
              <code style={mono}>racecar teleop camera_enable:=false</code> works.
            </p>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 40 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              STATUS AND <Red>RUNNING</Red>
            </DisplayHeading>
            <p style={body}>
              The commands that show the car&apos;s state and run parts of the stack. Each one is
              described on{' '}
              <Link href="/docs/api-reference/cli/running" style={link}>Running</Link>.
            </p>
            <DataTable
              columns={columns}
              rows={[
                { cmd: 'status', what: 'Checks the whole car in one pass: devices, sensors, actuators, autonomy, system, services and network. Read only.' },
                { cmd: 'check', what: 'Runs the parked checks with the car still, in about 5 seconds. --all adds the power, link and drive checks of racecar health.' },
                { cmd: 'health', what: "Checks the hardware over time: the Jetson's input power, the drive board link and the data drive, plus shake and poke for a loose contact. Each run saves a report." },
                { cmd: 'map', what: 'Builds, saves and loads maps. Loading a map also starts navigation.' },
                { cmd: 'nav', what: 'Drives the car to a pose or a distance on the loaded map, and runs saved missions.' },
                { cmd: 'calibrate', what: 'Guided calibration of the lidar, the odometry, the steering and the vehicle dynamics.' },
                { cmd: 'log', what: 'Records and analyzes ROS 2 bags.' },
                { cmd: 'teleop', what: 'Runs the driver stack in the foreground instead of as a service.' },
                { cmd: 'launch', what: 'Starts one part of the stack on its own, such as the lidar or the camera.' },
                { cmd: 'handbook', what: 'Writes the operator handbook as static HTML.' },
                { cmd: 'ws', what: 'Switches this terminal between the neoracer and osracer workspaces.' },
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 40 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>SERVICES</Red>
            </DisplayHeading>
            <p style={body}>
              One command controls the systemd units on the car: the driver, the web apps and
              the lab dashboards. See{' '}
              <Link href="/docs/api-reference/cli/service" style={link}>Services</Link>.
            </p>
            <DataTable
              columns={columns}
              rows={[
                { cmd: 'service', what: 'Installs, starts, stops, enables, restarts and tails the units.' },
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 40 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              SETUP AND <Red>MAINTENANCE</Red>
            </DisplayHeading>
            <p style={body}>
              The commands that set up a car and keep it current. See{' '}
              <Link href="/docs/api-reference/cli/setup" style={link}>Maintenance</Link>.
            </p>
            <DataTable
              columns={columns}
              rows={[
                { cmd: 'setup', what: 'Runs a setup phase: all, car, services, web, dashboards, networking or ml.' },
                { cmd: 'update', what: 'The field update in one command: the driver to the latest release, every setup phase, the services restarted.' },
                { cmd: 'library', what: 'Installs the student library and the labs, and chooses which library copy Python imports.' },
                { cmd: 'profile', what: 'The car profile in ~/.config/racecar: its path, export and import.' },
                { cmd: 'data', what: 'Prints the data root, ~/neoracer_data, where maps, bags, logs and reports go.' },
                { cmd: 'udev', what: 'Re-installs the udev rules that create the /dev/osrbot_* device links.' },
                { cmd: 'cleanup', what: 'Lists stale driver processes and shared-memory segments. --force removes them.' },
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 24 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>DEVELOPER</Red> COMMANDS
            </DisplayHeading>
            <p style={body}>
              The commands for working on the driver itself.
            </p>
            <DataTable
              columns={columns}
              rows={[
                { cmd: 'build', what: 'Builds the driver and sources the overlay.' },
                { cmd: 'test', what: "Runs the driver's test suite." },
                { cmd: 'lint', what: 'Runs ruff, black and mypy on the package.' },
                { cmd: 'source', what: 'Sources the workspace overlay into this shell.' },
                { cmd: 'cd', what: 'Changes to the driver package root.' },
                { cmd: 'compile', what: 'Exports a YOLO .pt model to a TensorRT engine for the inference node.' },
                { cmd: 'watchdog', what: 'Runs the node supervisor in the foreground.' },
                { cmd: 'selftest --led', what: 'Sends test text to the 8x8 display.' },
                { cmd: 'clear --led', what: 'Blanks the display until something writes to it.' },
                { cmd: 'help', what: 'Prints this list.' },
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      <PrevNext />
    </DocsShell>
  );
}
