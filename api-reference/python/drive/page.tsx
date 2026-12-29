import { Metadata } from 'next';
import DocsShell from '@/components/docs/DocsShell';
import { NB } from '@/lib/nb-tokens';
import {
  DisplayHeading,
  Red,
  GhostNumeral,
} from '@/components/docs/Editorial';
import { Crumbs, PrevNext, Callout, Code, ApiMethods, type ApiMethod } from '@/components/docs/DocsPrimitives';
import { ScrollReveal, MouseFollowGlow } from '@/components/docs/Interactive';

export const metadata: Metadata = {
  alternates: { canonical: 'https://neobotics.org/docs/api-reference/python/drive' },
  title: 'rc.drive · API Reference · NeoRacer Docs',
  description:
    'The Drive module: set the wheel speed and front-wheel steering angle. set_speed_angle, stop, set_max_speed. Same API in the Playground sim and on the car.',
};

const METHODS: ApiMethod[] = [
  {
    sig: 'rc.drive.set_speed_angle(speed: float, angle: float)',
    returns: 'None',
    summary: (
      <>
        Sets the wheel speed and the front-wheel steering angle for this frame.
        Both are in <code style={{ fontFamily: NB.monoFont }}>[-1.0, 1.0]</code>:
        1.0 is full forward or full right, -1.0 is full reverse or full left.
      </>
    ),
  },
  {
    sig: 'rc.drive.stop()',
    returns: 'None',
    summary: (
      <>
        Halts the car and returns the front wheels to centre. The same as <code style={{ fontFamily: NB.monoFont }}>set_speed_angle(0, 0)</code>.
      </>
    ),
  },
  {
    sig: 'rc.drive.set_max_speed(max_speed: float = 1.0)',
    returns: 'None',
    summary: (
      <>
        Sets the maximum throttle in both directions, in{' '}
        <code style={{ fontFamily: NB.monoFont }}>[0.0, 1.0]</code>. A safety
        cap, set once in <code style={{ fontFamily: NB.monoFont }}>start</code>.
      </>
    ),
  },
];

export default function DriveApiPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'API Reference', href: '/docs/api-reference/python/core' },
          { label: 'rc.drive' },
        ]}
      />

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="02" top={-40} right={-20} size={420} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              RC.<Red>DRIVE</Red>
            </DisplayHeading>
            <p
              style={{
                fontFamily: NB.bodyFont,
                fontSize: 18,
                lineHeight: 1.55,
                color: NB.textMutedBeige,
                maxWidth: 680,
              }}
            >
              The drive module controls the wheel speed and steering angle of
              the car.
            </p>
          </div>
        </section>
      </MouseFollowGlow>

      {/* ── Methods ─────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ paddingBottom: 24 }}>
          <DisplayHeading size="lg">
            <Red>METHODS</Red>
          </DisplayHeading>
          <ApiMethods methods={METHODS} />
        </section>
      </ScrollReveal>

      {/* ── Example ─────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <section style={{ paddingBottom: 24 }}>
          <DisplayHeading size="lg">
            EXAMPLE <Red>USAGE</Red>
          </DisplayHeading>
          <Code lang="python">{`import racecar_core

rc = racecar_core.create_racecar()

def start():
    print("start: capping speed at 0.4")
    rc.drive.set_max_speed(0.4)
    rc.drive.stop()

timer = 0.0

def update():
    # Drive forward gently for 2 seconds, then stop.
    global timer
    timer += rc.get_delta_time()
    if timer < 2.0:
        print(f"driving, timer at {timer:.1f} s")
        rc.drive.set_speed_angle(0.3, 0)
    else:
        print("2 seconds reached, stopping")
        rc.drive.stop()

rc.set_start_update(start, update)
rc.go()`}</Code>
          <Callout type="note" title="Speed and angle are normalized, not physical units">
            You send numbers in <code style={{ fontFamily: NB.monoFont }}>[-1, 1]</code>, not m/s or
            degrees. The library maps them to the car's real throttle and steering
            range, which is what lets the same script run on the car.
          </Callout>
          <Callout type="note" title="One program drives at a time">
            On the car, only one program drives at a time. While one has the
            car, a second program&apos;s commands are not forwarded. A notebook
            keeps the car until its kernel is restarted. The home page header
            shows which program is driving. See the{' '}
            <a href="/docs/reference/faq" style={{ color: NB.neoboticsRed, fontWeight: 700 }}>
              FAQ
            </a>.
          </Callout>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <p style={{ fontFamily: NB.bodyFont, fontSize: 15.5, lineHeight: 1.65, color: NB.textMutedBeige, paddingBottom: 8 }}>
          For full documentation, visit the{' '}
          <a
            href="https://mitracecarneo.github.io/racecar-neo-library/index.html"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: NB.neoboticsRed, fontWeight: 700 }}
          >
            racecar-neo-library documentation
          </a>.
        </p>
      </ScrollReveal>

      <PrevNext />
    </DocsShell>
  );
}
