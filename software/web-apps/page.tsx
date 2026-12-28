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
  alternates: { canonical: 'https://neobotics.org/docs/software/web-apps' },
  title: 'Web apps · Software · NeoRacer Docs',
  description:
    "The car's web pages: the home page on port 8080 with System Health, the thirteen apps with their addresses, the Car Profile app and its pages, and the Terminal app.",
};

const body = { fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 } as const;
const mono = { fontFamily: NB.monoFont } as const;
const link = { color: NB.neoboticsRed, fontWeight: 700 } as const;

export default function WebAppsPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'Software', href: '/docs/software/networking' },
          { label: 'Web apps' },
        ]}
      />

      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="02" top={-30} right={-20} size={420} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              WEB <Red>APPS</Red>
            </DisplayHeading>
            <p style={{ fontFamily: NB.bodyFont, fontSize: 18, lineHeight: 1.55, color: NB.textMutedBeige, maxWidth: 700 }}>
              The car has its own web pages. The home page lists every app, and each opens in
              a browser.
            </p>
          </div>
        </section>
      </MouseFollowGlow>

      {/* ── The home page ────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              THE HOME <Red>PAGE</Red>
            </DisplayHeading>
            <p style={body}>
              The home page runs on port 8080 and starts at boot. In a browser tab, open the
              car&apos;s address.
            </p>
            <Code lang="bash">{`http://neoracer.local/         # on either network
http://192.168.10.100/         # on the cudy router, if the name does not resolve
http://10.42.0.1/              # on the car's access point, if the name does not resolve
http://neoracer.local:8080/    # the same page by its port`}</Code>
            <p style={body}>The page has three parts.</p>
            <DashList
              items={[
                <><strong>Apps.</strong> One tile per app, in three rows: Core, Tools and Autonomy. A tile opens its app in a new tab. A Tools tile first starts the app if it is stopped, and Clear apps stops the started apps again.</>,
                <><strong>Features.</strong> Switches for the camera, object detection and autonomy. Turning the camera or object detection on or off restarts the driver. Camera Label and Line Follow need the camera, and Pure Pursuit and Smart Follow need object detection; the page offers to turn them on.</>,
                <><strong>System status.</strong> The battery, each node with its topic rate, the Jetson&apos;s temperature and throttling, the data drive, the drive board link, the autonomy service and the latest log lines. The status refreshes every 15 seconds.</>,
              ]}
            />
            <p style={body}>
              The header shows which program is driving the car, the battery badge, the time
              and the network the car is on. Above the apps, a note shows how many{' '}
              <code style={mono}>racecar setup car</code> steps are still open and links to
              the Setup page.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* ── System Health ────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              SYSTEM <Red>HEALTH</Red>
            </DisplayHeading>
            <p style={body}>
              The System Health page, linked from the home page and at{' '}
              <code style={mono}>/home/health</code>, shows the camera, lidar, IMU and encoder
              panels, the Jetson&apos;s load, temperatures and power, and the battery history.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* ── The apps ─────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              THE <Red>APPS</Red>
            </DisplayHeading>
            <DataTable
              columns={[
                { key: 'app', label: 'App', accent: true, width: '140px' },
                { key: 'row', label: 'Row', width: '100px' },
                { key: 'path', label: 'Address', mono: true, width: '130px' },
                { key: 'what', label: 'What it does' },
              ]}
              rows={[
                { app: 'Car Profile', row: 'Core', path: '/profile/', what: "The car's parts with their live data, and the Setup, Calibration and Checks pages and the handbook." },
                { app: 'JupyterLab', row: 'Core', path: '/jupyter/', what: 'Notebooks and code in ~/jupyter_ws.' },
                { app: 'Files', row: 'Core', path: '/files/', what: "A read-only browser for the car's pages and files." },
                { app: 'Terminal', row: 'Tools', path: '/terminal/', what: 'A command line on the car, in the browser.' },
                { app: 'Wall Follow', row: 'Tools', path: '/wallfollow/', what: 'Wall following with the lidar.' },
                { app: 'Camera Label', row: 'Tools', path: '/camlabel/', what: 'Capture and label camera images as a training dataset.' },
                { app: 'Pure Pursuit', row: 'Tools', path: '/pursuit/', what: 'Follow a detected target with the camera.' },
                { app: 'Policy Search', row: 'Tools', path: '/eps/', what: 'Tune a gap follower from the result of each run.' },
                { app: 'Smart Follow', row: 'Tools', path: '/smartfollow/', what: 'Follow a detected car, or the walls when none is in view.' },
                { app: 'Line Follow', row: 'Tools', path: '/linefollow/', what: 'Follow a colored line with the camera.' },
                { app: 'Web Teleop', row: 'Tools', path: '/webteleop/', what: 'Drive from the browser, with the camera and lidar in view.' },
                { app: 'Mapper', row: 'Autonomy', path: '/mapper/', what: 'Build and load maps.' },
                { app: 'Planner', row: 'Autonomy', path: '/planner/', what: 'Drive the car to points on a map and run missions.' },
              ]}
            />
            <p style={{ ...body, marginTop: 18 }}>
              To open an app, add its address to the car&apos;s address:{' '}
              <code style={mono}>http://neoracer.local/mapper/</code> opens the Mapper. Each
              app also has its own port, listed on the{' '}
              <Link href="/docs/api-reference/cli/service" style={link}>Services</Link> page.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Car Profile ──────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              CAR <Red>PROFILE</Red>
            </DisplayHeading>
            <p style={body}>
              The Car Profile app lists the car&apos;s parts: the lidar, the camera, the IMU,
              the drive board, the battery, the ESC, the motor, the steering servo, the
              wheels, the Jetson, the dot matrix, object detection, the remote control and
              the wheel encoder. Tap a part to see its live data rate, its calibration
              values, its position on the car and its entry in the car record. The drive
              board shows its firmware version. The Jetson shows its temperature, clocks,
              GPU, fan, power and memory.
            </p>
            <DataTable
              columns={[
                { key: 'page', label: 'Page', accent: true, width: '120px' },
                { key: 'path', label: 'Address', mono: true, width: '220px' },
                { key: 'what', label: 'What it does' },
              ]}
              rows={[
                { page: 'Setup', path: '/profile/setup', what: 'Runs the racecar setup car steps from the browser, one tile per step. Only the student library step asks for your password.' },
                { page: 'Calibration', path: '/profile/calibration', what: 'Runs the calibration steps and their checks, with the instructions, the values and a plot of each run.' },
                { page: 'Checks', path: '/profile/checks', what: 'Runs the parked checks of racecar check, with the last results on cards and a fix for each failed row. Shake and poke have their own buttons.' },
                { page: 'Handbook', path: '/profile/handbook/index', what: 'The operator handbook: Installation, Health checks, Calibration and Upgrade.' },
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

            {/* ── Terminal ─────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              <Red>TERMINAL</Red>
            </DisplayHeading>
            <p style={body}>
              The Terminal app gives you a command line on the car in the browser. Log in
              with the racecar user&apos;s password.
            </p>
            <DashList
              items={[
                <>Each terminal opens in <code style={mono}>~/jupyter_ws</code>. Up to 8 fit on the page. Each terminal&apos;s bar has Split right, Split down, Max, Export and Close. Double-click a title to rename the terminal.</>,
                <>The layout is saved on the car. Reloading the page, or opening it on another device, shows the same terminals, still running. They run until the app is stopped.</>,
                <>Presets open a layout with a command in some terminals: One terminal, Teleop logs, Car status and Four terminals. Save layout as preset keeps your own.</>,
                <>A wrong password is answered after 3 seconds. Five wrong passwords in a row lock the login for a minute. A login ends after 30 minutes without use.</>,
                <><code style={mono}>racecar service stop terminal</code> stops the app and every terminal in it.</>,
              ]}
            />
            <DataTable
              columns={[
                { key: 'key', label: 'Shortcut', accent: true, mono: true, width: '160px' },
                { key: 'action', label: 'Action' },
              ]}
              rows={[
                { key: 'Ctrl+Shift+E', action: 'Split right' },
                { key: 'Ctrl+Shift+O', action: 'Split down' },
                { key: 'Ctrl+Shift+X', action: 'Maximize or restore' },
                { key: 'Ctrl+Shift+D', action: 'Close' },
              ]}
            />
            <Callout type="warn" title="Passwords over the network">
              The Terminal login and the Setup page send your password to the car over plain
              HTTP. On the car&apos;s access point the Wi-Fi encryption protects it. On a
              shared network, anyone on that network can read it, so use them only on a
              network you trust.
            </Callout>
          </div>
        </section>
      </ScrollReveal>

            <PrevNext />
    </DocsShell>
  );
}
