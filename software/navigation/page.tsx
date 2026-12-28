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
import { ScrollReveal, MouseFollowGlow, InfoNote } from '@/components/docs/Interactive';
import { Crumbs, PrevNext, Code, DataTable } from '@/components/docs/DocsPrimitives';

export const metadata: Metadata = {
  alternates: { canonical: 'https://neobotics.org/docs/software/navigation' },
  title: 'Navigation (Nav2) · Software · NeoRacer Docs',
  description:
    'Drive the car to a goal on a saved map with racecar nav or the Planner app: goals, missions of waypoints, the Planner buttons, what happens during a mission, recording a mission, and saved missions.',
};

const body = { fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 } as const;
const mono = { fontFamily: NB.monoFont } as const;
const link = { color: NB.neoboticsRed, fontWeight: 700 } as const;

export default function NavigationPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'Software', href: '/docs/software/networking' },
          { label: 'Navigation (Nav2)' },
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="08" top={-30} right={-20} size={420} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              NAVIGATION <Red>(NAV2)</Red>
            </DisplayHeading>
            <p style={{ fontFamily: NB.bodyFont, fontSize: 18, lineHeight: 1.55, color: NB.textMutedBeige, maxWidth: 700 }}>
              With a map loaded, the car drives itself to a{' '}
              <InfoNote term="goal" title="Goal">
                A position on the map, with an optional heading, that the car drives to.
              </InfoNote>. It plans a path on the map, follows it, and avoids obstacles the
              lidar detects. Goals come from the command line, the Planner app, or a student
              program.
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
              <>A saved map of the space. See <Link href="/docs/software/mapping" style={link}>Mapping</Link>.</>,
              <>Steering calibration. Navigation starts only after <code style={mono}>racecar calibrate steering</code> has been run on the car.</>,
              <>A NeoRacer with its remote control.</>,
              <>A device on the car&apos;s network, with a browser, for the Planner.</>,
            ]}
          />
        </section>
      </ScrollReveal>

      {/* ── The Planner ──────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              THE <Red>PLANNER</Red>
            </DisplayHeading>
            <p style={body}>
              The Planner is the web page for navigation. It is in the Autonomy row of the
              home page, starts when its tile is opened, and stops with Clear apps. The page
              shows the map, the car, the lidar scan, the waypoints and the paths the car
              plans.
            </p>
            <Code lang="bash">{`http://neoracer.local/planner/     # on either network
http://192.168.10.100/planner/     # on the cudy router, if the name does not resolve
http://10.42.0.1/planner/          # on the car's access point, if the name does not resolve`}</Code>
            <p style={{ ...body, marginTop: 14 }}>
              Loading a map starts localization and navigation together. The car runs one
              goal or one{' '}
              <InfoNote term="mission" title="Mission">
                A list of waypoints the car drives to in order. A single goal is a mission
                of one.
              </InfoNote>{' '}
              at a time. A goal does not start while another program is driving the car.
            </p>
            <DashList
              items={[
                <>The car moves only while SWB is DOWN (autonomy). Flip it UP to stop the car.</>,
                <>Navigation speed is 0.3 to 1.02 m/s forward and 0.3 to 0.6 m/s in reverse.</>,
                <>The car plans forward and reverse moves, so it can back out of a corner.</>,
                <>If the car cannot reach the goal, the goal ends. In a mission, the mission pauses instead.</>,
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      {/* ── Run a mission ────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              RUN A <Red>MISSION</Red>
            </DisplayHeading>
            <NumberedSteps
              steps={[
                { title: 'Press Load map and choose a map.', detail: 'Load starts localization and navigation on it. A map already loaded in the Mapper shows in the Planner too.' },
                { title: 'If the bar shows Not localized, press Set pose.', detail: 'Drag on the map from where the car is toward the way it faces.' },
                { title: 'Press Set goal and add the waypoints.', detail: 'Tap the map for a waypoint with any heading, or drag for a heading. Press Done when the list is complete. The planned path to each waypoint is drawn dashed. If there is no path, the page shows "No path to waypoint N."' },
                { title: 'Open Waypoints to edit the mission.', detail: 'For each waypoint: heading or any, radius from 0.25 to 3 m, speed from 0.3 to 1.02 m/s or full, wait from 0 to 600 s, and order. For the mission: loops from 1 to 99, or until Stop. Save keeps the mission with the map.' },
                { title: 'Put SWB DOWN and press Go.', detail: 'The header shows the waypoint, the loop and the distance left, then Arrived.' },
                { title: 'Use Pause, Resume, Skip and Stop while the mission runs.', detail: 'Pause stops the car and keeps the mission. Resume sends the waypoint again. Skip goes to the next waypoint. Stop ends the mission.' },
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      {/* ── During a mission ─────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              DURING A <Red>MISSION</Red>
            </DisplayHeading>
            <DashList
              items={[
                <>Waypoints are red, the next one is gold, and reached ones are green.</>,
                <>A waypoint counts as reached when the car is within its radius, facing its heading if it has one. The car drives on to the next waypoint without stopping, unless the waypoint has a wait.</>,
                <>A tap on a waypoint opens it in Waypoints. A drag moves it. Changes made during a mission apply from the next waypoint.</>,
                <>If the car cannot reach a waypoint, the mission pauses and the header reads &quot;Could not reach waypoint N&quot;. Resume tries again, Skip goes on, Stop ends the mission.</>,
                <>If the car loses its position on the map, the mission pauses and the header reads Not localized. Drive the car a little with the remote control, or press Set pose. The mission continues once the car is localized again.</>,
                <>Go does not start while another program is driving the car. The page shows which one.</>,
              ]}
            />
          </div>
        </section>
      </ScrollReveal>

      {/* ── Record and saved missions ────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ position: 'relative', paddingBottom: 44 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="lg">
              RECORD AND SAVED <Red>MISSIONS</Red>
            </DisplayHeading>
            <p style={body}>
              The Record switch in Waypoints saves a mission as a ROS 2 bag with an event
              log. It is off by default and can be turned on or off during a mission.
            </p>
            <DashList
              items={[
                <>Tick the groups to record: Car state, Commands, Lidar, Navigation and Camera.</>,
                <>The choice is saved with the mission.</>,
                <>The header shows Recording, or Not recording if recording did not start.</>,
                <>Recording stops when less than 2 GB of disk space is free.</>,
              ]}
            />
            <p style={{ ...body, marginTop: 14 }}>
              The bag is saved as <code style={mono}>bags/&lt;time&gt;_mission_&lt;name&gt;</code>{' '}
              under the data root, with <code style={mono}>events.jsonl</code> and{' '}
              <code style={mono}>mission.yaml</code> in it. Waypoints shows the time, size,
              rate and free space once a second while recording, and the summary from{' '}
              <code style={mono}>racecar log analyze</code> at the end.
            </p>
            <p style={{ ...body, marginTop: 14 }}>
              A saved mission is stored next to its map, in{' '}
              <code style={mono}>maps/&lt;map&gt;/missions/&lt;name&gt;.yaml</code> under the
              data root. Saving over a mission moves the old file to{' '}
              <code style={mono}>missions/previous/</code>. Saved missions can also be run
              from a terminal.
            </p>
            <Code lang="bash">{`racecar nav mission list          # list the saved missions for the loaded map
racecar nav mission run NAME      # run a saved mission in the Planner, started if needed
racecar nav mission stop          # stop the current mission`}</Code>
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
                { key: 'btn', label: 'Button', accent: true, width: '180px' },
                { key: 'what', label: 'What it does' },
              ]}
              rows={[
                { btn: 'Set goal', what: 'Adds waypoints until Done: a tap for any heading, a drag for a heading.' },
                { btn: 'Waypoints', what: 'Lists the waypoints with their heading, radius, speed, wait and order, the loops, Save, and the saved missions of the loaded map.' },
                { btn: 'Go', what: 'Runs the mission.' },
                { btn: 'Pause, Resume', what: 'Pause stops the car and keeps the mission. Resume sends the waypoint again.' },
                { btn: 'Skip', what: 'Goes on to the next waypoint.' },
                { btn: 'Stop', what: 'Ends the mission.' },
                { btn: 'Set pose', what: 'Sets the car\u2019s position from a drag on the map, as in the Mapper.' },
                { btn: 'Load map', what: 'Lists the saved maps. Load starts localization and navigation on one.' },
                { btn: 'Costmap', what: 'In the map tools. Shows the areas the planner keeps the car away from, over the map.' },
              ]}
            />
            <p style={{ ...body, marginTop: 18 }}>
              The Drive panel and the Camera panel work as in the{' '}
              <Link href="/docs/software/mapping" style={link}>Mapper</Link>. The Drive panel
              drives the car while a map is loaded and no goal is running.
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
              <code style={mono}>racecar nav</code> sends a single goal from a terminal on
              the car.
            </p>
            <Code lang="bash">{`racecar map load NAME             # load the map and start navigation
racecar nav goal X Y HEADING      # drive to a pose: x and y in meters, heading in degrees
racecar nav move 3                # drive 3 m forward; a negative value drives backward
racecar nav status                # show whether navigation is running and what is driving
racecar nav cancel                # cancel the current goal or mission`}</Code>
            <p style={body}>
              <code style={mono}>goal</code> and <code style={mono}>move</code> print the
              remaining distance until the goal is reached. Press Ctrl+C to cancel. The full
              list is on <Link href="/docs/api-reference/cli/running" style={link}>Running</Link>.
            </p>
          </div>
        </section>
      </ScrollReveal>

      <PrevNext />
    </DocsShell>
  );
}
