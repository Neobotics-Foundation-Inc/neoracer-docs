import Link from 'next/link';
import { Metadata } from 'next';
import DocsShell from '@/components/docs/DocsShell';
import { NB } from '@/lib/nb-tokens';
import {
  DisplayHeading,
  Red,
  GhostNumeral,
} from '@/components/docs/Editorial';
import { Crumbs, PrevNext, Callout, Code, DataTable, ApiMethods, type ApiMethod } from '@/components/docs/DocsPrimitives';
import { ScrollReveal, MouseFollowGlow } from '@/components/docs/Interactive';

export const metadata: Metadata = {
  alternates: { canonical: 'https://neobotics.org/docs/api-reference/python/slam' },
  title: 'rc.slam · API Reference · NeoRacer Docs',
  description:
    "The Slam module: the car's position on a lidar map, the map itself, and whether the position can be trusted. get_mode, is_localized, get_pose, get_map, save_map. Maps are built and loaded on the car.",
};

const mono = { fontFamily: NB.monoFont } as const;
const link = { color: NB.neoboticsRed, fontWeight: 700 } as const;

const METHODS: ApiMethod[] = [
  {
    sig: 'rc.slam.get_mode()',
    returns: 'str',
    summary: (
      <>
        Returns what the autonomy service is doing: <code style={mono}>&quot;mapping&quot;</code>,{' '}
        <code style={mono}>&quot;localization&quot;</code> or <code style={mono}>&quot;off&quot;</code>.
      </>
    ),
  },
  {
    sig: 'rc.slam.get_map_name()',
    returns: 'str',
    summary: (
      <>
        Returns the name of the map being built or used, or <code style={mono}>&quot;&quot;</code>{' '}
        when the mode is <code style={mono}>&quot;off&quot;</code>.
      </>
    ),
  },
  {
    sig: 'rc.slam.is_localized()',
    returns: 'bool',
    summary: (
      <>
        Returns True while the car&apos;s position on the map can be trusted: while mapping with
        the lidar running, or while localizing with a pose estimate whose lidar scan fits the
        map. Returns False within a few seconds of the car being picked up and set down
        elsewhere, until its position is found again.
      </>
    ),
  },
  {
    sig: 'rc.slam.get_pose()',
    returns: 'tuple[float, float, float] | None',
    summary: (
      <>
        Returns <code style={mono}>(x, y, heading)</code>: x and y in meters in the map frame,
        heading in degrees counterclockwise from the map&apos;s x axis, in{' '}
        <code style={mono}>[-180, 180)</code>. None when the mode is{' '}
        <code style={mono}>&quot;off&quot;</code> or no pose has arrived yet. The position is the
        point on the floor under the middle of the rear axle.
      </>
    ),
  },
  {
    sig: 'rc.slam.get_pose_async()',
    returns: 'tuple[float, float, float] | None',
    summary: (
      <>
        The same as <code style={mono}>get_pose()</code>, read from the newest message rather
        than once per frame. For notebooks only.
      </>
    ),
  },
  {
    sig: 'rc.slam.get_map()',
    returns: 'OccupancyMap | None',
    summary: (
      <>
        Returns the newest map, or None when the mode is <code style={mono}>&quot;off&quot;</code>{' '}
        or no map has arrived yet. While mapping, the map grows about every 5 seconds. While
        localizing, it does not change.
      </>
    ),
  },
  {
    sig: 'rc.slam.save_map()',
    returns: 'None',
    summary: (
      <>
        Saves the map being built and returns at once. Only while mapping. The map is also
        saved every 60 seconds and when mapping stops.
      </>
    ),
  },
  {
    sig: 'rc.slam.get_save_status()',
    returns: 'str',
    summary: (
      <>
        Returns the result of the last <code style={mono}>save_map()</code> call:{' '}
        <code style={mono}>&quot;&quot;</code> before any save, <code style={mono}>&quot;saving&quot;</code>,{' '}
        <code style={mono}>&quot;saved&quot;</code>, or <code style={mono}>&quot;failed: &lt;reason&gt;&quot;</code>.
      </>
    ),
  },
];

const MAP_METHODS: ApiMethod[] = [
  {
    sig: 'm.value_at(x: float, y: float)',
    returns: 'int',
    summary: (
      <>
        Returns the occupancy at a point of the map: 100 for a wall, 0 for free space, and -1
        for unknown space or a point off the map.
      </>
    ),
  },
  {
    sig: 'm.to_cell(x: float, y: float)',
    returns: 'tuple[int, int] | None',
    summary: <>Returns the <code style={mono}>(row, col)</code> of the cell at a point, or None off the map.</>,
  },
  {
    sig: 'm.to_point(row: int, col: int)',
    returns: 'tuple[float, float]',
    summary: <>Returns the <code style={mono}>(x, y)</code> of the center of a cell, in meters.</>,
  },
];

export default function SlamApiPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'API Reference', href: '/docs/api-reference/python/core' },
          { label: 'rc.slam' },
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="08" top={-40} right={-20} size={420} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              RC.<Red>SLAM</Red>
            </DisplayHeading>
            <p style={{ fontFamily: NB.bodyFont, fontSize: 18, lineHeight: 1.55, color: NB.textMutedBeige, maxWidth: 680 }}>
              The slam module reads the car&apos;s position on a lidar map, the map itself, and
              whether the position can be trusted. See{' '}
              <Link href="/docs/software/mapping" style={link}>Mapping</Link> for how to build
              and load a map.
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

      {/* ── OccupancyMap ─────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ paddingBottom: 24 }}>
          <DisplayHeading size="lg">
            THE <Red>OCCUPANCYMAP</Red>
          </DisplayHeading>
          <p style={{ fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 }}>
            <code style={mono}>get_map()</code> returns an <code style={mono}>OccupancyMap</code>,
            a 2D grid of the space around the car. To plot it the right way up with matplotlib,
            pass <code style={mono}>origin=&quot;lower&quot;</code> to{' '}
            <code style={mono}>plt.imshow(m.data)</code>.
          </p>
          <DataTable
            columns={[
              { key: 'attr', label: 'Attribute', accent: true, mono: true, width: '140px' },
              { key: 'what', label: 'Meaning' },
            ]}
            rows={[
              { attr: 'width', what: 'Number of columns.' },
              { attr: 'height', what: 'Number of rows.' },
              { attr: 'resolution', what: 'Size of one cell in meters, 0.05 by default.' },
              { attr: 'origin', what: '(x, y) in meters of the lower-left corner of cell (0, 0) in the map frame.' },
              { attr: 'data', what: 'An int8 array of shape (height, width): -1 unknown, 0 free, 100 wall. Row 0 is at the bottom, so the row index grows with y and the column index with x.' },
            ]}
          />
          <ApiMethods methods={MAP_METHODS} />
        </section>
      </ScrollReveal>

      {/* ── Example ──────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ paddingBottom: 24 }}>
          <DisplayHeading size="lg">
            EXAMPLE <Red>USAGE</Red>
          </DisplayHeading>
          <Code lang="python">{`import racecar_core

rc = racecar_core.create_racecar()

def start():
    if rc.slam.get_mode() == "off":
        print("Load a map in the Mapper first")

def update():
    if rc.slam.is_localized():
        x, y, heading = rc.slam.get_pose()        # meters, meters, degrees
        m = rc.slam.get_map()
        if m.value_at(x + 0.5, y) == 100:         # a wall 0.5 m along the map's x axis
            rc.drive.set_speed_angle(0, 0)

rc.set_start_update(start, update)
rc.go()`}</Code>
          <Callout type="note" title="On the car only">
            In the simulator the mode is always <code style={mono}>&quot;off&quot;</code>. On the
            car, build or load a map first.
          </Callout>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <p style={{ fontFamily: NB.bodyFont, fontSize: 15.5, lineHeight: 1.65, color: NB.textMutedBeige, paddingBottom: 8 }}>
          For full documentation, visit the{' '}
          <a
            href="https://mitracecarneo.github.io/racecar-neo-library/modules/slam.html"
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
