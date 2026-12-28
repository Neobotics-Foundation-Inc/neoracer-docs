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
import { Crumbs, PrevNext, Callout, Code, DataTable, ApiMethods, type ApiMethod } from '@/components/docs/DocsPrimitives';
import { ScrollReveal, MouseFollowGlow } from '@/components/docs/Interactive';

export const metadata: Metadata = {
  alternates: { canonical: 'https://neobotics.org/docs/api-reference/python/nav' },
  title: 'rc.nav · API Reference · NeoRacer Docs',
  description:
    'The Nav module: send the car to a point on the loaded map from a program. go_to, move, run_mission, cancel, get_status, get_distance_left, get_path, wait. Driver 0.9.3 and later.',
};

const mono = { fontFamily: NB.monoFont } as const;
const link = { color: NB.neoboticsRed, fontWeight: 700 } as const;

const METHODS: ApiMethod[] = [
  {
    sig: 'rc.nav.go_to(x: float, y: float, heading: float | None = None)',
    returns: 'bool',
    summary: (
      <>
        Drives to a point on the loaded map. x and y are in map meters. heading is the
        heading to face at the point, in degrees, or None for any heading. Returns True when
        the goal started. Returns False when another goal or mission is running, something
        else is driving, no map is loaded, the car is not localized, or the car is stalled.
        The reason is printed once.
      </>
    ),
  },
  {
    sig: 'rc.nav.move(distance: float)',
    returns: 'bool',
    summary: (
      <>
        Drives a distance along the car&apos;s heading, in meters. A negative distance backs
        up. Returns True when the goal started.
      </>
    ),
  },
  {
    sig: 'rc.nav.run_mission(name: str)',
    returns: 'bool',
    summary: (
      <>
        Runs a mission saved in the Planner for the loaded map. Returns True when the mission
        started. A mission run from a program does not record.
      </>
    ),
  },
  {
    sig: 'rc.nav.get_missions()',
    returns: 'list[str]',
    summary: <>Returns the names of the missions saved for the loaded map, or <code style={mono}>[]</code> without a map.</>,
  },
  {
    sig: 'rc.nav.cancel()',
    returns: 'None',
    summary: (
      <>
        Stops this program&apos;s goal or mission, and the car stops. The end of the program
        cancels it too. A goal started elsewhere, from the Planner or{' '}
        <code style={mono}>racecar nav</code>, is not affected.
      </>
    ),
  },
  {
    sig: 'rc.nav.is_active()',
    returns: 'bool',
    summary: <>Returns True while this program&apos;s goal or mission is driving the car: navigating, waiting, lost or paused.</>,
  },
  {
    sig: 'rc.nav.get_status()',
    returns: 'str',
    summary: <>Returns the status word. The words are listed below.</>,
  },
  {
    sig: 'rc.nav.get_distance_left()',
    returns: 'float | None',
    summary: <>Returns the meters left to the current waypoint, or None without a goal.</>,
  },
  {
    sig: 'rc.nav.get_path()',
    returns: 'list[tuple[float, float]]',
    summary: (
      <>
        Returns the path planned to the current waypoint as <code style={mono}>(x, y)</code>{' '}
        points, or <code style={mono}>[]</code> without a goal.
      </>
    ),
  },
  {
    sig: 'rc.nav.wait(timeout: float | None = None)',
    returns: 'str',
    summary: (
      <>
        Blocks until the goal ends or timeout seconds pass, and returns the status word. For
        notebooks only. Do not call it in <code style={mono}>update()</code>.
      </>
    ),
  },
];

export default function NavApiPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'API Reference', href: '/docs/api-reference/python/core' },
          { label: 'rc.nav' },
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="09" top={-40} right={-20} size={420} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              RC.<Red>NAV</Red>
            </DisplayHeading>
            <p style={{ fontFamily: NB.bodyFont, fontSize: 18, lineHeight: 1.55, color: NB.textMutedBeige, maxWidth: 680 }}>
              The nav module sends the car to a point on the loaded map. A goal takes over the
              driving while the program keeps running. See{' '}
              <Link href="/docs/software/navigation" style={link}>Navigation</Link> for how
              navigation works and how to load a map.
            </p>
          </div>
        </section>
      </MouseFollowGlow>

      {/* ── Methods ──────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ paddingBottom: 24 }}>
          <DisplayHeading size="lg">
            <Red>METHODS</Red>
          </DisplayHeading>
          <ApiMethods methods={METHODS} />
        </section>
      </ScrollReveal>

      {/* ── How a goal runs ──────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ paddingBottom: 24 }}>
          <DisplayHeading size="lg">
            HOW A GOAL <Red>RUNS</Red>
          </DisplayHeading>
          <DashList
            items={[
              <>Send goals from <code style={mono}>update()</code>, not from <code style={mono}>start()</code>. A goal sent from <code style={mono}>start()</code> prints &quot;Load a map first.&quot; and does not start.</>,
              <>A goal takes over the driving, not the program: <code style={mono}>update()</code> keeps running, and <code style={mono}>rc.drive</code> calls are ignored until the goal ends.</>,
              <>The program controls the car from <code style={mono}>create_racecar()</code> until it exits. A notebook controls it until its kernel is shut down. While something else is driving, <code style={mono}>rc.drive</code> and <code style={mono}>rc.nav</code> do nothing, and the terminal prints once which program is driving.</>,
              <>An <code style={mono}>update()</code> that takes more than one second ends a running goal.</>,
            ]}
          />
        </section>
      </ScrollReveal>

      {/* ── Status words ─────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ paddingBottom: 24 }}>
          <DisplayHeading size="lg">
            STATUS <Red>WORDS</Red>
          </DisplayHeading>
          <p style={{ fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 }}>
            <code style={mono}>get_status()</code> returns one of these words. Each is also a
            constant on the module, such as <code style={mono}>rc.nav.ARRIVED</code>.
          </p>
          <DataTable
            columns={[
              { key: 'word', label: 'Status', accent: true, mono: true, width: '140px' },
              { key: 'what', label: 'Meaning' },
            ]}
            rows={[
              { word: 'off', what: 'No navigation: no map loaded, the simulator, or an older driver.' },
              { word: 'idle', what: 'This program has no goal.' },
              { word: 'navigating', what: 'Driving to a waypoint.' },
              { word: 'waiting', what: 'At a mission waypoint, during its wait.' },
              { word: 'lost', what: 'Localization lost. The car stops and goes on once it is localized again.' },
              { word: 'paused', what: 'Paused from the Planner. The goal goes on at Resume.' },
              { word: 'arrived', what: 'The last goal was reached.' },
              { word: 'failed', what: 'The last goal could not be reached.' },
              { word: 'stalled', what: 'The last goal ended because the car stalled.' },
              { word: 'canceled', what: 'The last goal was canceled.' },
            ]}
          />
        </section>
      </ScrollReveal>

      {/* ── Example ──────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ paddingBottom: 24 }}>
          <DisplayHeading size="lg">
            EXAMPLE <Red>USAGE</Red>
          </DisplayHeading>
          <p style={{ fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 }}>
            On the NeoRacer the mode switch SWB reads as the RB button while it is DOWN and as
            the LB button while it is UP. This program sends a goal when the switch goes DOWN
            and cancels it when the switch goes UP.
          </p>
          <Code lang="python">{`import racecar_core

rc = racecar_core.create_racecar()

def start():
    print("Flip SWB down to send the goal, up to cancel it")

def update():
    if rc.controller.was_pressed(rc.controller.Button.RB):
        rc.nav.go_to(2.0, 1.0)          # map meters, any heading
    if rc.controller.was_pressed(rc.controller.Button.LB):
        rc.nav.cancel()
    if rc.nav.get_status() == rc.nav.ARRIVED:
        print("Made it")

rc.set_start_update(start, update)
rc.go()`}</Code>
          <Callout type="note" title="On the car only">
            On the car, <code style={mono}>rc.nav</code> needs driver 0.9.3 or later, a loaded
            map and calibrated steering. In the simulator the status is always{' '}
            <code style={mono}>&quot;off&quot;</code>.
          </Callout>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <p style={{ fontFamily: NB.bodyFont, fontSize: 15.5, lineHeight: 1.65, color: NB.textMutedBeige, paddingBottom: 8 }}>
          For full documentation, visit the{' '}
          <a
            href="https://mitracecarneo.github.io/racecar-neo-library/modules/nav.html"
            target="_blank"
            rel="noopener noreferrer"
            style={link}
          >
            racecar-neo-library documentation
          </a>.
        </p>
      </ScrollReveal>

      <PrevNext />
    </DocsShell>
  );
}
