import Link from 'next/link';
import { Metadata } from 'next';
import DocsShell from '@/components/docs/DocsShell';
import { NB } from '@/lib/nb-tokens';
import {
  DisplayHeading,
  Red,
  GhostNumeral,
  MonoLabel,
} from '@/components/docs/Editorial';
import { ScrollReveal, MouseFollowGlow, PhotoSteps } from '@/components/docs/Interactive';
import { SetupTimeline } from '@/components/docs/SetupTimeline';
import { Crumbs, Callout, Code, PrevNext, DataTable } from '@/components/docs/DocsPrimitives';

export const metadata: Metadata = {
  alternates: { canonical: 'https://neobotics.org/docs/software/workspaces' },
  title: 'File system · Software · NeoRacer Docs',
  description:
    "The folders on the car: ros2_ws is the driver, jupyter_ws is the user's code and what JupyterLab opens, neoracer_data is the data root with maps, bags and logs, osracer_ws is the vendor stack, and .config/racecar is the car profile.",
};

const body = { fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 } as const;
const small = { fontFamily: NB.bodyFont, fontSize: 15.5, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720, marginTop: 6 } as const;
const mono = { fontFamily: NB.monoFont } as const;
const link = { color: NB.neoboticsRed, fontWeight: 700 } as const;

export default function FileSystemPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'Software', href: '/docs/software/networking' },
          { label: 'File system' },
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="04" top={-30} right={-20} size={420} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              THE FILE <Red>SYSTEM</Red>
            </DisplayHeading>
            <p style={{ fontFamily: NB.bodyFont, fontSize: 18, lineHeight: 1.55, color: NB.textMutedBeige, maxWidth: 700 }}>
              After logging in as <code style={mono}>racecar</code>, you are in the home
              directory <code style={mono}>~</code>. This page lists the folders the driver
              installs there and what each one contains.
            </p>
          </div>
        </section>
      </MouseFollowGlow>

      {/* ── Home ─────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 40 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              THE HOME <Red>DIRECTORY</Red>
            </DisplayHeading>
            <p style={body}>
              The home directory has the stock Ubuntu folders, such as Desktop and
              Downloads, and the folders below.
            </p>
            <DataTable
              columns={[
                { key: 'dir', label: 'Folder', accent: true, mono: true, width: '210px' },
                { key: 'what', label: 'Description' },
              ]}
              rows={[
                { dir: 'ros2_ws', what: 'The driver, as a ROS 2 workspace.' },
                { dir: 'jupyter_ws', what: "User's code. JupyterLab and the Files app open here. It links to the student library and to the data root." },
                { dir: 'neoracer_data', what: 'The data root: maps, bags, datasets, dashboard logs and health reports. The installer does not remove it.' },
                { dir: 'osracer_ws', what: "The vendor's ROS 2 stack, preinstalled on the image." },
                { dir: 'neoracer-installer', what: 'The installer that set the car up.' },
                { dir: 'logs', what: 'One timestamped folder per run of the driver.' },
                { dir: 'backups', what: 'Folders an install moved aside, such as an older labs folder, each with a date stamp.' },
                { dir: '.config/racecar', what: "The car profile: the car's name, calibration values, per-car parameters, dashboard tuning and setup record." },
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      {/* ── The folders, collapsed by default ────────────────────────── */}
      <ScrollReveal>
        <SetupTimeline
          items={[
            {
              title: <>ROS2_<Red>WS</Red></>,
              content: (
                <>
                  <p style={body}>
                    <code style={mono}>ros2_ws</code> contains the{' '}
                    <a
                      href="https://github.com/Neobotics-Foundation-Inc/neoracer_ros2_driver"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={link}
                    >
                      neoracer_ros2_driver
                    </a>{' '}
                    repository, cloned from GitHub and built as a ROS 2 workspace. The{' '}
                    <code style={mono}>src</code> folder also contains the lidar driver. In the
                    driver folder you find the dashboards, the launch and config files, the
                    trained models and the setup scripts.
                  </p>
                  <Code lang="bash">{`~/ros2_ws$ ls
build  install  log  src

~/ros2_ws/src$ ls
lakibeam1  neoracer_ros2_driver

~/ros2_ws/src/neoracer_ros2_driver$ ls
CHANGELOG.md     config  models                package.xml     scripts   test
CITATION.cff     docs    neoracer_ros2_driver  pyproject.toml  setup.cfg urdf
CONTRIBUTING.md  launch  LICENSE               README.md       setup.py
resource`}</Code>
                  <Callout type="warn" title="This workspace gets overwritten">
                    When updating the car, the ROS 2 driver gets reset to the
                    latest published version, so edits you make here are
                    discarded. Copy anything you want to keep before updating.
                  </Callout>
                </>
              ),
            },
            {
              title: <>JUPYTER_<Red>WS</Red></>,
              content: (
                <>
                  <p style={body}>
                    <code style={mono}>jupyter_ws</code> is where you write code. JupyterLab
                    serves this folder, and the Files app browses it.
                  </p>
                  <Code lang="bash">{`~/jupyter_ws$ ls
data  maps  neoracer-os  README.md

~/jupyter_ws/neoracer-os$ ls
labs  library

~/jupyter_ws/neoracer-os/labs$ ls
demo.py     lab_a  lab_c  lab_e  lab_g  LICENSE    template.py  utility
grand_prix  lab_b  lab_d  lab_f  lab_i  README.md  tests        VERSION

~/jupyter_ws/neoracer-os/library$ ls
camera.py      display.py  led.py    nav.py      racecar_core.py   real        slam.py       vision.py
controller.py  drive.py    lidar.py  physics.py  racecar_utils.py  simulation  telemetry.py`}</Code>
                  <p style={{ ...body, marginTop: 16 }}>
                    <code style={mono}>labs</code> contains the lab exercises and template code.{' '}
                    <code style={mono}>library</code> is a link to the student library, which
                    is installed read only in <code style={mono}>/opt/neoracer-os/</code>. It
                    contains the <code style={mono}>rc.*</code> modules of the{' '}
                    <Link href="/docs/api-reference/python/core" style={link}>Python API reference</Link>.
                    The <code style={mono}>tests</code> folder contains the notebook used in{' '}
                    <Link href="/docs/getting-started/test-the-system" style={link}>Test the system</Link>.{' '}
                    <code style={mono}>data</code> and <code style={mono}>maps</code> are
                    links to the data root and to its saved maps, so they show in JupyterLab.
                  </p>

                  <div style={{ marginTop: 30 }}>
                    <MonoLabel>Opening JupyterLab</MonoLabel>
                    <p style={small}>
                      JupyterLab starts at boot. Open its tile on the home page, or go to its
                      address.
                    </p>
                    <Code lang="bash">{`http://neoracer.local/jupyter/     # on either network
http://192.168.10.100/jupyter/     # on the cudy router, if the name does not resolve
http://10.42.0.1/jupyter/          # on the car's access point, if the name does not resolve`}</Code>
                    <Callout type="warn" title="There is no authentication on JupyterLab">
                      The service runs with authentication off, because the car&apos;s
                      networks are local and closed. Anyone already on the car&apos;s
                      Wi-Fi can open it and run code on the car. The authentication
                      is accessing the Wi-Fi.
                    </Callout>
                  </div>

                  <div style={{ marginTop: 30 }}>
                    <MonoLabel>The Files app</MonoLabel>
                    <p style={small}>
                      The Files app, in the Core row of the home page, browses this folder and
                      the folders linked from it in the browser. Code is shown with line
                      numbers, Markdown and notebooks are rendered, images are displayed, and
                      every file has a download button. The app changes nothing on the car. Its
                      Pages list shows every app with its address and a green dot when it is
                      running.
                    </p>
                  </div>

                  <div style={{ marginTop: 30 }}>
                    <MonoLabel>Notebooks or scripts</MonoLabel>
                    <div style={{ marginTop: 14 }}>
                      <DataTable
                        columns={[
                          { key: 'k', label: '', accent: true },
                          { key: 'nb', label: 'Notebook (.ipynb)', mono: true },
                          { key: 'sc', label: 'Script (.py)', mono: true },
                        ]}
                        rows={[
                          { k: 'Good for', nb: 'Running small tests, checking values, teaching', sc: 'A normal program run start to finish' },
                          { k: 'How you run it', nb: 'Cell by cell in the browser', sc: 'python3 <file> from a terminal' },
                          { k: 'State', nb: 'Kept in the kernel between cells', sc: 'Gone when the program exits' },
                        ]}
                      />
                    </div>
                  </div>

                  <div style={{ marginTop: 30 }}>
                    <MonoLabel>Restart the kernel</MonoLabel>
                    <p style={small}>
                      A notebook keeps control of the car for as long as its kernel is alive,
                      even after the last cell has finished. During that time no other program
                      can drive the car: a second notebook or a script started in the meantime
                      does not move it.
                    </p>
                    <PhotoSteps
                      items={[
                        {
                          text: <>When you are done, open the <code style={mono}>Kernel</code> menu and choose <strong>Restart Kernel and Clear Outputs of All Cells</strong>.</>,
                          photos: [{ src: '/images/jupyter/jupyter_clear_cells.png', alt: 'The Kernel menu with Restart Kernel and Clear Outputs of All Cells highlighted' }],
                        },
                      ]}
                    />
                  </div>
                </>
              ),
            },
            {
              title: <>NEORACER_<Red>DATA</Red></>,
              content: (
                <>
                  <p style={body}>
                    <code style={mono}>neoracer_data</code> is the data root. Everything the
                    car records goes here, outside the folders the installer removes, so a
                    reinstall keeps it. <code style={mono}>racecar data</code> prints the
                    path, and programs read it from{' '}
                    <code style={mono}>$RACECAR_DATA_DIR</code>.
                  </p>
                  <DataTable
                    columns={[
                      { key: 'dir', label: 'Folder', accent: true, mono: true, width: '160px' },
                      { key: 'what', label: 'Contents' },
                    ]}
                    rows={[
                      { dir: 'maps', what: 'Saved maps, each with its missions.' },
                      { dir: 'bags', what: 'Recordings made with racecar log and by the Planner.' },
                      { dir: 'datasets', what: "Camera Label's datasets." },
                      { dir: 'dashboards', what: "The lab dashboards' logs." },
                      { dir: 'health', what: "The reports of racecar health and the battery guard's log." },
                      { dir: 'checks', what: 'The last results of racecar check.' },
                      { dir: 'models', what: 'A 3D model of the car for the Car Profile app, if you add one.' },
                      { dir: 'handbook', what: 'The handbook as HTML, after racecar handbook build.' },
                      { dir: 'terminal', what: 'Exports from the Terminal app.' },
                    ]}
                  />
                </>
              ),
            },
            {
              title: <>OSRACER_<Red>WS</Red></>,
              content: (
                <>
                  <p style={body}>
                    A second ROS 2 workspace, preinstalled on the image. It contains the
                    vendor&apos;s own stack and tools. Both workspaces contain a lidar driver
                    package, so only one can be active in a terminal.{' '}
                    <code style={mono}>racecar ws</code> switches between them. New terminals
                    start on neoracer.
                  </p>
                  <Code lang="bash">{`racecar ws            # show the active workspace
racecar ws osracer    # this terminal now uses the vendor workspace
racecar ws neoracer   # back to the default`}</Code>
                </>
              ),
            },
            {
              title: <>THE <Red>REST</Red></>,
              content: (
                <>
                  <MonoLabel>neoracer-installer</MonoLabel>
                  <p style={small}>
                    The installer downloads the driver onto the car. It is cloned and run once
                    during{' '}
                    <Link href="/docs/getting-started/install-driver" style={link}>setup</Link>.
                    Its <code style={mono}>logs</code> folder records every install run.
                  </p>
                  <Code lang="bash">{`~/neoracer-installer$ ls
docs  logs  README.md  scripts  tests`}</Code>

                  <div style={{ marginTop: 24 }}>
                    <MonoLabel>logs</MonoLabel>
                    <p style={small}>
                      The <code style={mono}>logs</code> folder in the home directory, not the
                      one in <code style={mono}>neoracer-installer</code>. Every run of the
                      driver writes a timestamped folder here, and{' '}
                      <code style={mono}>logs/latest</code> points at the most recent one. The
                      home page shows the end of its watchdog log.
                    </p>
                  </div>

                  <div style={{ marginTop: 24 }}>
                    <MonoLabel>backups</MonoLabel>
                    <p style={small}>
                      When <code style={mono}>racecar library install</code> or{' '}
                      <code style={mono}>racecar update --labs</code> replaces the labs, the
                      old labs folder is moved here with a date stamp, so student work is kept.
                      Nothing deletes these folders. Remove one when you no longer need it.
                    </p>
                  </div>

                  <div style={{ marginTop: 24 }}>
                    <MonoLabel>.config/racecar</MonoLabel>
                    <p style={small}>
                      The car profile. It contains the car&apos;s name and nickname, the
                      calibration values, the per-car parameters, the dashboards&apos; tuning
                      and the setup record. A driver update keeps it.{' '}
                      <code style={mono}>racecar profile export</code> saves it to a file; see{' '}
                      <Link href="/docs/api-reference/cli/setup" style={link}>Maintenance</Link>.
                    </p>
                  </div>
                </>
              ),
            },
          ]}
        />
      </ScrollReveal>

      <PrevNext />
    </DocsShell>
  );
}
