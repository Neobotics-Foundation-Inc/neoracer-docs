import Link from 'next/link';
import { Metadata } from 'next';
import DocsShell from '@/components/docs/DocsShell';
import { NB } from '@/lib/nb-tokens';
import {
  DisplayHeading,
  Red,
  GhostNumeral,
  DashList,
  NumberedSteps,
} from '@/components/docs/Editorial';
import { ScrollReveal, MouseFollowGlow } from '@/components/docs/Interactive';
import { Crumbs, PrevNext, Callout, Code, DataTable } from '@/components/docs/DocsPrimitives';

export const metadata: Metadata = {
  alternates: { canonical: 'https://neobotics.org/docs/api-reference/cli/setup' },
  title: 'Maintenance · API Reference · NeoRacer Docs',
  description:
    'racecar setup, update, library, profile, data, udev and cleanup: the setup phases, the guided car setup, the driver update, the student library, the car profile and the data root.',
};

const body = { fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 } as const;
const mono = { fontFamily: NB.monoFont } as const;
const link = { color: NB.neoboticsRed, fontWeight: 700 } as const;

export default function CliSetupPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'API Reference', href: '/docs/api-reference/python/core' },
          { label: 'CLI', href: '/docs/api-reference/cli' },
          { label: 'Maintenance' },
        ]}
      />

      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="14" top={-30} right={-20} size={440} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              SETUP AND <Red>MAINTENANCE</Red>
            </DisplayHeading>
            <p style={{ fontFamily: NB.bodyFont, fontSize: 18, lineHeight: 1.55, color: NB.textMutedBeige, maxWidth: 700 }}>
              These commands set up a car, update the driver, and manage the student library
              and the car profile.
            </p>
          </div>
        </section>
      </MouseFollowGlow>

      {/* ── Setup ────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>SETUP</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar setup &lt;phase&gt;</code> runs one setup script.{' '}
              <code style={mono}>racecar setup all</code> runs all nine phases in order. This is
              what the installer runs on a new car.
            </p>
            <DataTable
              columns={[
                { key: 'phase', label: 'Phase', accent: true, mono: true, width: '130px' },
                { key: 'what', label: 'What it does' },
              ]}
              rows={[
                { phase: 'all', what: 'Runs every phase in order. --from N starts at phase N. --skip N,M skips phases N and M.' },
                { phase: 'car', what: 'The guided first setup of a car, after setup all and a reboot. See Setup car below.' },
                { phase: 'services', what: 'Installs the systemd units. The core stack is enabled the first time.' },
                { phase: 'web', what: 'Installs nginx on port 80, so that every app is reachable at http://<car>/<name>/. Run it after adding an app.' },
                { phase: 'dashboards', what: 'Installs the units for the lab dashboards. They are installed stopped and disabled.' },
                { phase: 'networking', what: 'Sets up the WiFi access point, the fixed Ethernet address and the lidar link. See Setup networking below.' },
                { phase: 'ml', what: 'Installs the GPU stack: PyTorch for Tegra, Ultralytics and the ONNX export tools.' },
              ]}
            />
            <p style={{ ...body, marginTop: 18 }}>
              If a phase fails, the run stops and prints the command to resume from that phase.
              Networking is not part of <code style={mono}>setup all</code>, because it
              reconfigures WiFi and would disconnect an install running over SSH.
            </p>
            <Code lang="bash">{`racecar setup all
racecar setup all --from 5        # start at phase 5
racecar setup all --skip 6,7      # skip phases 6 and 7
racecar setup web                 # after adding an app`}</Code>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Setup car ────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              SETUP <Red>CAR</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar setup car</code> completes the setup of a car after{' '}
              <code style={mono}>setup all</code> and the reboot that follows it. Run it in a
              terminal on the car. The tool checks each step before running it, so completed
              steps show as done, and you can stop and restart the tool at any point. The same
              steps are available in the Car Profile app, on the Setup page at{' '}
              <code style={mono}>/profile/setup</code>.
            </p>
            <Code lang="bash">{`racecar setup car             # show the checklist, then run the next open step
racecar setup car status      # show the checklist
racecar setup car STEP        # run one step again
racecar setup car done STEP   # mark a step as done`}</Code>
            <DataTable
              columns={[
                { key: 'step', label: 'Step', accent: true, mono: true, width: '140px' },
                { key: 'what', label: 'What it does' },
              ]}
              rows={[
                { step: 'identity', what: "Asks for the car's name and an optional nickname. The hostname does not change." },
                { step: 'hardware', what: 'Checks that every device responds and lists anything that is not connected.' },
                { step: 'access_point', what: 'Checks that the access point is up. The access point is optional. racecar setup networking sets it up. racecar setup car done access_point closes the step without one.' },
                { step: 'reboot', what: 'Always done. No reboot is needed after the one that follows setup all.' },
                { step: 'firmware', what: "Reads the drive board's firmware version. The driver never flashes the board." },
                { step: 'extras', what: 'Installs the student library and the labs if they are missing. This step uses sudo and may ask for your password.' },
                { step: 'measurements', what: 'Keeps the stock geometry, or records your own measurements in the car profile.' },
                { step: 'calibration', what: 'Runs racecar calibrate, then racecar calibrate check.' },
                { step: 'health', what: 'Runs racecar health.' },
                { step: 'record', what: "Records the car's parts and labels. The stock build is the default." },
                { step: 'finish', what: 'Backs up the car profile to the data root and prints racecar status.' },
              ]}
            />
            <p style={{ ...body, marginTop: 18 }}>
              The home page shows how many steps are still open, with a link to the Setup page.
              The checklist does not lock anything. Every app stays available. A step that is
              still open prints the address of its handbook page.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Setup networking ─────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              SETUP <Red>NETWORKING</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar setup networking</code> sets up the access point, the
              fixed Ethernet address and the lidar link. Flag values are saved in{' '}
              <code style={mono}>~/.config/racecar/networking.env</code>, so they survive reboots
              and driver updates. The{' '}
              <Link href="/docs/software/networking" style={link}>Networking</Link> page explains
              how to choose a network and complete the setup.
            </p>
            <Code lang="bash">{`racecar setup networking --ssid=neoracer-2
racecar setup networking --show
racecar setup networking --reset`}</Code>
            <DataTable
              columns={[
                { key: 'flag', label: 'Flag', accent: true, mono: true },
                { key: 'sets', label: 'Sets' },
                { key: 'def', label: 'Default', mono: true },
              ]}
              rows={[
                { flag: '--ssid', sets: 'Access point name', def: 'neoracer-1' },
                { flag: '--psk', sets: 'Access point password', def: 'neobotics' },
                { flag: '--channel', sets: 'Access point 2.4 GHz channel', def: '6' },
                { flag: '--ap-addr', sets: "The car's address on the access point", def: '10.42.0.1/24' },
                { flag: '--eth-static', sets: "The car's fixed address on the router", def: '192.168.10.100/24' },
                { flag: '--lidar-host', sets: 'Host address on the lidar link', def: '192.168.8.1/24' },
                { flag: '--wifi-iface', sets: 'Wi-Fi interface name', def: 'wlP1p1s0' },
                { flag: '--eth-iface', sets: 'Ethernet interface name', def: 'nr_eth0' },
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      {/* ── Update ───────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>UPDATE</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar update</code> updates the driver in one command. It
              resets the driver folder to the latest release on <code style={mono}>main</code>,
              runs the nine setup phases, and restarts the enabled services and any on-demand
              units that are running. It asks for your password and needs an internet
              connection. The labs are not changed.
            </p>
            <Callout type="danger" title="Local edits to the driver repo">
              The update does a hard reset onto the latest <code style={mono}>main</code>. If
              you have been editing files inside the driver repo on the car, commit or copy them
              out first.
            </Callout>
            <NumberedSteps
              steps={[
                { title: 'Connect the car to a network with internet.', detail: <>Back up the car profile first with <code style={mono}>racecar profile export ~/profile-backup.tar.gz</code>.</> },
                { title: 'Run racecar update from SSH or the car\u2019s terminal.', detail: 'Do not run it from a JupyterLab terminal or the Terminal app. The update restarts those units, which closes the shell.' },
                { title: 'Open a new terminal, or run racecar source.', detail: 'This loads the updated racecar command.' },
                { title: 'Run racecar setup car status.', detail: 'Steps that are not done yet show [OPEN]. Run racecar setup car to complete them.' },
              ]}
            />
            <Code lang="bash">{`racecar update            # update the driver, run the setup phases, restart the services
racecar update --labs     # also reinstall the labs; the current labs folder moves to ~/backups
racecar source`}</Code>
            <Callout type="warn" title="If the update stops early">
              If a phase fails, the run stops and prints the command to resume from that phase.
              The web pages do not work until the services are restarted. Resume the update,
              run it again, or reboot.
            </Callout>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Library ──────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>LIBRARY</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar library</code> installs the student library and the
              labs, and selects which copy of the library Python imports. Setup installs the
              library version this driver release was tested with. The library is read only, in{' '}
              <code style={mono}>/opt/neoracer-os/library-&lt;tag&gt;/</code>, with a link at{' '}
              <code style={mono}>~/jupyter_ws/neoracer-os/library</code>. The labs are installed
              in <code style={mono}>~/jupyter_ws/neoracer-os/labs</code>, but only if that folder
              does not exist yet. See{' '}
              <Link href="/docs/software/workspaces" style={link}>File system</Link>.
            </p>
            <Code lang="bash">{`racecar library install             # install the pinned library and reinstall the labs
racecar library install --no-labs   # install the library only
racecar library --status            # show the selected library and the installed versions
racecar library --list              # list the valid folders in ~/jupyter_ws
racecar library --select FOLDER     # select the library Python imports
racecar library --reset             # clear the selection`}</Code>
            <DashList
              items={[
                <>Before <code style={mono}>install</code> replaces the labs, it moves the existing labs folder to <code style={mono}>~/backups/</code> with a date stamp, so student work is kept. A library folder that is not a link is moved there the same way. Older library versions stay in <code style={mono}>/opt/neoracer-os</code>.</>,
                <>Installing needs an internet connection.</>,
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      {/* ── Profile and data ─────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              PROFILE AND <Red>DATA</Red>
            </DisplayHeading>
            <p style={body}>
              The car profile in <code style={mono}>~/.config/racecar</code> holds the settings
              of this car: its name and nickname, the calibration values, per-car parameters,
              the dashboard tuning and the setup record. It is kept across driver updates.
            </p>
            <Code lang="bash">{`racecar profile                          # show the path, the car name and nickname, and the files
racecar profile path                     # show the profile folder
racecar profile export FILE.tar.gz       # save the profile to a file
racecar profile import FILE.tar.gz       # restore a profile from a file
racecar profile migrate                  # move old settings out of the driver folder
racecar data                             # show the data root`}</Code>
            <p style={body}>
              The data root, <code style={mono}>~/neoracer_data</code>, holds maps, bags,
              dashboard logs, health reports and datasets. It is outside the folders the
              installer removes. Programs read its path from{' '}
              <code style={mono}>$RACECAR_DATA_DIR</code>.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Udev and cleanup ─────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 24 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              UDEV AND <Red>CLEANUP</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar udev</code> reinstalls the udev rules that create the{' '}
              <code style={mono}>/dev/osrbot_*</code> device links.{' '}
              <code style={mono}>racecar cleanup</code> lists driver processes and shared-memory
              segments left behind by a crashed run. It removes nothing unless you pass{' '}
              <code style={mono}>--force</code>.
            </p>
            <Code lang="bash">{`racecar udev                  # reinstall the udev rules, then unplug and replug the device
racecar cleanup               # list stale processes and shared-memory segments
racecar cleanup --force       # remove them`}</Code>
          </div>
        </section>
      </ScrollReveal>

      <PrevNext />
    </DocsShell>
  );
}
