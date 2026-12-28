import Link from 'next/link';
import { Metadata } from 'next';
import DocsShell from '@/components/docs/DocsShell';
import { NB } from '@/lib/nb-tokens';
import {
  DisplayHeading,
  Red,
  GhostNumeral,
  MonoLabel,
  DashList,
  NumberedSteps,
} from '@/components/docs/Editorial';
import { ScrollReveal, MouseFollowGlow } from '@/components/docs/Interactive';
import { Crumbs, PrevNext, Callout, Code, DataTable } from '@/components/docs/DocsPrimitives';

export const metadata: Metadata = {
  alternates: { canonical: 'https://neobotics.org/docs/software/mapping' },
  title: 'Mapping (SLAM) · Software · NeoRacer Docs',
  description:
    'Build a map of a room with the Mapper app or racecar map: the checks, the remote control switches, driving the car, saving the map, loading it to localize, and the Drive panel.',
};

const body = { fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 } as const;
const mono = { fontFamily: NB.monoFont } as const;
const link = { color: NB.neoboticsRed, fontWeight: 700 } as const;

export default function MappingPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'Software', href: '/docs/software/networking' },
          { label: 'Mapping (SLAM)' },
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="07" top={-30} right={-20} size={420} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              MAPPING <Red>(SLAM)</Red>
            </DisplayHeading>
            <p style={{ fontFamily: NB.bodyFont, fontSize: 18, lineHeight: 1.55, color: NB.textMutedBeige, maxWidth: 700 }}>
              The car builds a map of a room with its lidar while you drive it. A saved map
              is used later to localize the car and to navigate.
            </p>
          </div>
        </section>
      </MouseFollowGlow>

      {/* ── You'll need ──────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ paddingBottom: 24 }}>
          <MonoLabel>You&apos;ll need</MonoLabel>
          <DashList
            items={[
              <>An indoor space with walls the lidar can see.</>,
              <>The remote control.</>,
              <>A NeoRacer.</>,
              <>A device on the car&apos;s network, with a browser.</>,
            ]}
          />
        </section>
      </ScrollReveal>

      {/* ── The Mapper ───────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              THE <Red>MAPPER</Red>
            </DisplayHeading>
            <p style={body}>
              The Mapper is the web page for mapping and localization. It is in the Autonomy
              row of the home page and starts at boot.
            </p>
            <Code lang="bash">{`http://neoracer.local/mapper/     # on either network
http://192.168.10.100/mapper/     # on the cudy router, if the name does not resolve
http://10.42.0.1/mapper/          # on the car's access point, if the name does not resolve`}</Code>
            <p style={body}>
              The page shows the map the car is building or using, the car on it, the path
              the car has driven, and the live lidar scan. Walls are white, free space is
              grey and unexplored space is dark. The car is a yellow arrow, faded while the
              car is not localized. The trail is a gold line and the scan is red dots. The
              top bar shows the mode, Mapping or Localization, the map&apos;s name, and
              Localized or Not localized. Details adds the scan fit, the pose spread, the
              car&apos;s pose, the CPU load and the Jetson&apos;s temperature.
            </p>
            <p style={{ ...body, marginTop: 14 }}>
              A banner under the bar appears in four cases.
            </p>
            <DashList
              items={[
                <>While mapping: keep the speed switch UP (slow) and turn gently.</>,
                <>The Jetson is hot: its temperature is 85 C or more.</>,
                <>Over-current throttling during this run: check the battery and its connector.</>,
                <>No contact: the page has had no answer from the car.</>,
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      {/* ── Build a map ──────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              BUILD A <Red>MAP</Red>
            </DisplayHeading>
            <NumberedSteps
              steps={[
                { title: 'Open the Mapper.', detail: 'Put the car on the floor at the point where the map should start.' },
                { title: 'Press Run checks.', detail: 'The parked checks run for about 5 seconds with the car still. Each row that fails shows its fix. Start mapping stays gray until the checks pass.' },
                { title: 'On the remote control, put SWA UP (slow) and SWB UP (manual).', detail: 'The speed switch is read once when mapping starts, so keep it UP for the whole run.' },
                { title: 'Press Start mapping and enter a name for the map.', detail: 'The page runs racecar map start with that name. The bar changes to Mapping.' },
                { title: 'Drive the car slowly around the space with the remote control.', detail: 'Drive the walls first, then the middle. Turn gently. The map fills in on the page as the lidar sees the walls.' },
                { title: 'Press Save, then Stop.', detail: 'Stop offers Save and stop, or Stop without saving. A mapping run is autosaved either way, and Keep in the Maps list turns an autosave into the saved map.' },
              ]}
            />
            <p style={{ ...body, marginTop: 18 }}>
              Maps are stored on the car in <code style={mono}>maps/</code> under the data
              root, one folder per map. The Maps button lists them with a thumbnail, when each
              was saved and its size.
            </p>
            <Callout type="note" title="Extending a map">
              To add to a saved map, open Maps and press Extend on it. Drag on the map from
              where the car is toward the way it faces, and mapping starts from that pose.
              Give the same name to extend the map in place, or a new name to keep both.
            </Callout>
          </div>
        </section>
      </ScrollReveal>

      {/* ── Load a map ───────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              LOAD A <Red>MAP</Red>
            </DisplayHeading>
            <p style={body}>
              Loading a map starts localization: the car works out where it is on the map
              from the lidar scan. Open Maps and press Load on a map. Choose to start from the
              car&apos;s last saved position on the map, or to search the whole map while you
              drive. The bar shows Localized once the car has found its position.
            </p>
            <DashList
              items={[
                <>If the car is not localized, press Set pose and drag on the map from where the car is toward the way it faces. Find me makes the car search the whole map instead; drive slowly until the bar shows Localized.</>,
                <>If the steering has been calibrated with <code style={mono}>racecar calibrate steering</code>, loading a map also starts navigation. The car can then be sent to a goal with <code style={mono}>racecar nav</code> or the Planner app.</>,
                <>Loading a map stops a lab app that is driving the car, after a confirmation that names it. A map cannot be loaded while a navigation goal, a calibration or a student program is driving.</>,
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      {/* ── Drive from the page ──────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              DRIVE FROM THE <Red>PAGE</Red>
            </DisplayHeading>
            <p style={body}>
              The Drive panel at the bottom left drives the car from the browser while
              mapping or localization runs. On a touch screen it is an on-screen joystick. On
              a laptop it is a pad, the W A S D keys or the arrow keys, with a Joystick
              toggle. The car moves only while the mode switch SWB is DOWN (autonomy). Flip
              it UP to stop the car. Releasing the key, a hidden page or a lost focus stops
              the car too.
            </p>
            <DashList
              items={[
                <>While mapping, the speed is capped at about 0.5 m/s.</>,
                <>While a map is loaded, the panel drives the car at full speed. Keep the same clearance as for a manual run.</>,
                <>The panel is gray while another program drives the car, and the page says which one.</>,
              ]}
            />
            <p style={{ ...body, marginTop: 14 }}>
              The Camera panel at the bottom right shows the camera&apos;s picture. Show and
              Hide open and close it, and a tap on the picture enlarges it.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* ── The buttons ──────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              THE <Red>BUTTONS</Red>
            </DisplayHeading>
            <DataTable
              columns={[
                { key: 'btn', label: 'Button', accent: true, width: '200px' },
                { key: 'what', label: 'What it does' },
              ]}
              rows={[
                { btn: 'Run checks', what: 'Runs the parked checks, about 5 seconds with the car still. The rows open in a panel with their fixes.' },
                { btn: 'Start mapping', what: 'Asks for a map name and starts mapping. Gray until the checks pass.' },
                { btn: 'Save', what: 'Saves the map being built.' },
                { btn: 'Stop', what: 'Stops mapping or localization. While mapping, it offers Save and stop, or Stop without saving.' },
                { btn: 'Maps', what: 'Lists the saved maps, each with Load and Extend, and Keep when it has unsaved changes.' },
                { btn: 'Load', what: 'Loads a map and starts localization, from the last saved position or by searching the whole map.' },
                { btn: 'Extend', what: 'Starts mapping from a pose you drag on a saved map, to add to it.' },
                { btn: 'Keep', what: 'Turns the autosave of a run that was never saved into the saved map.' },
                { btn: 'Set pose', what: 'While localizing, sets the car\u2019s position from a drag on the map.' },
                { btn: 'Find me', what: 'While localizing, searches the whole map for the car\u2019s position.' },
                { btn: 'Clear trail', what: 'Clears the drawn path.' },
                { btn: 'Zoom in, Zoom out, Center on the car', what: 'Change the view only. Drag to pan, pinch or scroll to zoom.' },
                { btn: 'Rotate the map left, Rotate the map right', what: 'Turn the view 15 degrees per press. Hold to keep turning. Two fingers turning on a touch screen turn it too.' },
                { btn: 'Keep the car pointing up', what: 'Locks the view to the car, in the center with its heading up. Press again, or turn the map, to unlock.' },
              ]}
            />
            <p style={{ ...body, marginTop: 18 }}>
              The commands run one at a time, and the page shows each one&apos;s output. Every
              button that runs a command or sets the pose asks you to confirm first, except
              Save and Clear trail.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* ── From the command line ────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 24 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              FROM THE <Red>COMMAND LINE</Red>
            </DisplayHeading>
            <p style={body}>
              The buttons run the same commands as <code style={mono}>racecar map</code> in a
              terminal on the car. The full list is on{' '}
              <Link href="/docs/api-reference/cli/running" style={link}>Running</Link>.
            </p>
            <Code lang="bash">{`racecar map start NAME        # start building a map
racecar map save              # save the map being built
racecar map stop              # stop mapping or localization
racecar map load NAME         # load a saved map and localize on it
racecar map list              # list the saved maps`}</Code>
          </div>
        </section>
      </ScrollReveal>

      <PrevNext />
    </DocsShell>
  );
}
