import { Metadata } from 'next';
import DocsShell from '@/components/docs/DocsShell';
import { NB } from '@/lib/nb-tokens';
import {
  DisplayHeading,
  Red,
  GhostNumeral,
  MonoLabel,
} from '@/components/docs/Editorial';
import { ScrollReveal, MouseFollowGlow, InfoNote } from '@/components/docs/Interactive';
import { Crumbs, PrevNext, Callout, Code, DataTable } from '@/components/docs/DocsPrimitives';

export const metadata: Metadata = {
  alternates: { canonical: 'https://neobotics.org/docs/api-reference/cli/service' },
  title: 'Services · API Reference · NeoRacer Docs',
  description:
    'racecar service: install, start, stop, enable, restart and tail the systemd units. The core stack, the units available on demand, and the lab dashboards.',
};

const body = { fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 } as const;
const mono = { fontFamily: NB.monoFont } as const;

const unitColumns = [
  { key: 'svc', label: 'Systemd unit', accent: true, mono: true },
  { key: 'port', label: 'Port', mono: true, width: '80px' },
  { key: 'path', label: 'Path', mono: true, width: '120px' },
  { key: 'what', label: 'What it runs' },
];

export default function CliServicesPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'API Reference', href: '/docs/api-reference/python/core' },
          { label: 'CLI', href: '/docs/api-reference/cli' },
          { label: 'Services' },
        ]}
      />

      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="11" top={-30} right={-20} size={440} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              RACECAR <Red>SERVICE</Red>
            </DisplayHeading>
            <p style={{ fontFamily: NB.bodyFont, fontSize: 18, lineHeight: 1.55, color: NB.textMutedBeige, maxWidth: 700 }}>
              The service command controls the systemd units on the car: the driver, the web
              apps and the lab dashboards.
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
              <code style={mono}>racecar service status</code>, or just{' '}
              <code style={mono}>racecar service</code>, shows every{' '}
              <InfoNote term="systemd unit" title="systemd unit">
                A background program Linux starts and supervises. An enabled unit comes up on
                its own at boot and restarts if it crashes.
              </InfoNote>{' '}
              on the car with its active and enabled state.
            </p>
            <Code lang="bash">{`racecar service status`}</Code>

            <div style={{ marginTop: 22 }}>
              <MonoLabel>Core stack</MonoLabel>
            </div>
            <p style={{ ...body, marginTop: 8 }}>
              Nine units are enabled at the first install and start at boot.
            </p>
            <DataTable
              columns={unitColumns}
              rows={[
                { svc: 'neoracer-data', port: '—', path: '—', what: 'Creates the data folder, ~/neoracer_data, at boot.' },
                { svc: 'neoracer-teleop', port: '—', path: '—', what: 'Runs the driver, which publishes every topic on the car.' },
                { svc: 'neoracer-watchdog', port: '—', path: '—', what: 'Supervises the driver nodes and restarts a dead one.' },
                { svc: 'neoracer-dashboard', port: '8080', path: '/home/', what: 'The home page, with the app tiles and the system status.' },
                { svc: 'neoracer-jupyter', port: '8888', path: '/jupyter/', what: 'JupyterLab, opened in ~/jupyter_ws.' },
                { svc: 'neoracer-mapview', port: '8088', path: '/mapper/', what: 'The Mapper app, for building and loading maps.' },
                { svc: 'neoracer-profile', port: '8092', path: '/profile/', what: 'The Car Profile app, with the Setup, Calibration and Checks pages and the handbook.' },
                { svc: 'neoracer-files', port: '8089', path: '/files/', what: "The Files app, a read-only browser for the car's files." },
                { svc: 'neoracer-battery-guard', port: '—', path: '—', what: 'The low-battery warning on the terminals, the display and every page.' },
              ]}
            />

            <div style={{ marginTop: 28 }}>
              <MonoLabel>On demand units</MonoLabel>
            </div>
            <p style={{ ...body, marginTop: 8 }}>
              Three units are installed but not enabled. A tile on the home page or a command
              starts them.
            </p>
            <DataTable
              columns={unitColumns}
              rows={[
                { svc: 'neoracer-autonomy', port: '—', path: '—', what: 'Mapping and localization.' },
                { svc: 'neoracer-terminal', port: '8091', path: '/terminal/', what: 'The Terminal app.' },
                { svc: 'neoracer-planner', port: '8090', path: '/planner/', what: 'The Planner app.' },
              ]}
            />

            <div style={{ marginTop: 28 }}>
              <MonoLabel>Lab dashboards</MonoLabel>
            </div>
            <p style={{ ...body, marginTop: 8 }}>
              Seven units are installed disabled and started for a session. We are working to
              incorporate the dashboards within curriculums to foster learning using the
              NeoRacer; view them in detail in{' '}
              <a href="/docs/Neoracer%20Dashboards.pdf" target="_blank" rel="noopener noreferrer" style={{ color: NB.neoboticsRed, fontWeight: 700 }}>
                these slides
              </a>.
            </p>
            <DataTable
              columns={unitColumns}
              rows={[
                { svc: 'neoracer-wallfollow', port: '8081', path: '/wallfollow/', what: 'Wall following with the lidar.' },
                { svc: 'neoracer-camlabel', port: '8082', path: '/camlabel/', what: 'Capture and label camera images as a training dataset.' },
                { svc: 'neoracer-pursuit', port: '8083', path: '/pursuit/', what: 'Follow a detected target with the camera.' },
                { svc: 'neoracer-eps', port: '8084', path: '/eps/', what: 'Tune a gap follower from the result of each run.' },
                { svc: 'neoracer-smartfollow', port: '8085', path: '/smartfollow/', what: 'Follow a detected car, or the walls when none is in view.' },
                { svc: 'neoracer-linefollow', port: '8086', path: '/linefollow/', what: 'Follow a colored line with the camera.' },
                { svc: 'neoracer-webteleop', port: '8087', path: '/webteleop/', what: 'Drive from the browser, with the camera and lidar in view.' },
              ]}
            />
            <Callout type="note" title="Dashboards that drive the car">
              Six of the dashboards drive the car (all but camlabel). Starting one of them stops
              any other that is running.
            </Callout>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Enable and disable ───────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              ENABLE AND <Red>DISABLE</Red>
            </DisplayHeading>
            <p style={body}>
              An enabled unit starts on its own at boot. With no name, enable and disable apply
              to the core stack. Any other unit is enabled by name. A unit keeps its enable
              state through <code style={mono}>racecar update</code>.
            </p>
            <Code lang="bash">{`racecar service enable            # the core stack starts at boot
racecar service disable           # the core stack stays off at boot
racecar service enable terminal   # the Terminal app starts at boot
racecar service disable terminal`}</Code>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Start and stop ───────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              START AND <Red>STOP</Red>
            </DisplayHeading>
            <p style={body}>
              Start and stop act now and do not change what happens at boot. With no name they
              apply to the core stack. An app or a lab dashboard is started by name for the
              session.
            </p>
            <Code lang="bash">{`racecar service stop              # the core stack, now
racecar service start             # bring it back
racecar service start camlabel    # a lab dashboard, for this session
racecar service stop terminal     # the Terminal app, and every terminal in it`}</Code>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Restart and logs ─────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              RESTART AND <Red>LOGS</Red>
            </DisplayHeading>
            <p style={body}>
              With no name, restart restarts every enabled unit. It never starts a disabled
              one. <code style={mono}>racecar service logs</code> streams a unit&apos;s log from
              the journal. With no name it follows teleop.
            </p>
            <Code lang="bash">{`racecar service restart           # every enabled unit
racecar service restart teleop    # one unit by name
racecar service logs              # journalctl -f for teleop
racecar service logs planner      # or name one`}</Code>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Install ──────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 24 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>INSTALL</Red>
            </DisplayHeading>
            <p style={body}>
              <code style={mono}>racecar service install</code> installs the units. The core
              stack is enabled at its first install. The on-demand units and dashboards are
              installed but not enabled. The command also installs <code style={mono}>/etc/sudoers.d/neoracer</code>, which lets the racecar
              user start, stop and restart each <code style={mono}>neoracer-*</code> unit
              without a password.
            </p>
            <Code lang="bash">{`racecar service install`}</Code>
          </div>
        </section>
      </ScrollReveal>

      <PrevNext />
    </DocsShell>
  );
}
