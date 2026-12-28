import { Metadata } from 'next';
import DocsShell from '@/components/docs/DocsShell';
import { NB } from '@/lib/nb-tokens';
import {
  DisplayHeading,
  Red,
  GhostNumeral,
  Fig,
} from '@/components/docs/Editorial';
import { Crumbs, PrevNext, DataTable } from '@/components/docs/DocsPrimitives';
import { ScrollReveal, MouseFollowGlow } from '@/components/docs/Interactive';

export const metadata: Metadata = {
  alternates: { canonical: 'https://neobotics.org/docs/api-reference/ros2/topics' },
  title: 'ROS 2 topics · API Reference · NeoRacer Docs',
  description:
    'Every topic the driver publishes and subscribes: the sensors, the battery, /drive and the drive pipeline, the display, the remote control, object detection, mapping and navigation, with the message type of each.',
};

const COLUMNS = [
  { key: 'topic', label: 'Topic', mono: true, accent: true, width: '180px' },
  { key: 'type', label: 'Message type', mono: true, width: '240px' },
  { key: 'role', label: 'Your role', width: '110px' },
  { key: 'notes', label: 'What it carries' },
];

const ROWS = [
  {
    topic: '/scan',
    type: 'sensor_msgs/LaserScan',
    role: 'Subscribe',
    notes: 'One planar sweep from the lidar at 30 Hz, about 1440 samples, frame_id laser. Any subscriber receives it.',
  },
  {
    topic: '/imu/fused',
    type: 'sensor_msgs/Imu',
    role: 'Subscribe',
    notes: 'Orientation, linear acceleration (m/s²) and angular velocity (rad/s) at 200 Hz from the drive board, frame_id imu_link.',
  },
  {
    topic: '/mag',
    type: 'sensor_msgs/MagneticField',
    role: 'Subscribe',
    notes: 'The magnetic field in teslas from the magnetometer on the drive board, frame_id imu_link. Not part of the orientation on /imu/fused.',
  },
  {
    topic: '/odom',
    type: 'nav_msgs/Odometry',
    role: 'Subscribe',
    notes: 'Wheel odometry at 200 Hz, integrated on the drive board from the motor encoder.',
  },
  {
    topic: '/odom/integrated',
    type: 'nav_msgs/Odometry',
    role: 'Subscribe',
    notes: 'Odometry integrated on the Jetson from the encoder speed and the gyro, with the scales from racecar calibrate odom.',
  },
  {
    topic: '/encoder/speed',
    type: 'std_msgs/Float32',
    role: 'Subscribe',
    notes: 'The wheel speed from the encoder, before it is integrated into /odom.',
  },
  {
    topic: '/battery/state',
    type: 'sensor_msgs/BatteryState',
    role: 'Subscribe',
    notes: 'The pack voltage and a 3S charge fraction, about every 2 s.',
  },
  {
    topic: '/battery/voltage',
    type: 'std_msgs/Float32',
    role: 'Subscribe',
    notes: 'The pack voltage as a plain number.',
  },
  {
    topic: '/battery/estimate',
    type: 'diagnostic_msgs/DiagnosticStatus',
    role: 'Subscribe',
    notes: "The battery guard's level, ok, warn or floor, with the voltage, once a second.",
  },
  {
    topic: '/camera/color',
    type: 'sensor_msgs/Image',
    role: 'Subscribe',
    notes: 'A JPEG-compressed color frame at 60 fps from the camera node, encoding="jpeg". The publisher is best-effort, so a subscriber needs sensor-data QoS.',
  },
  {
    topic: '/edgetpu/inference',
    type: 'vision_msgs/Detection2DArray',
    role: 'Subscribe',
    notes: 'Object detections from the inference node, while object detection is on.',
  },
  {
    topic: '/drive',
    type: 'ackermann_msgs/AckermannDriveStamped',
    role: 'Publish',
    notes: 'The topic a program publishes to. The mux forwards it only from the program that is driving, and only while the mode switch SWB is DOWN.',
  },
  {
    topic: '/dotmatrix/text',
    type: 'std_msgs/String',
    role: 'Publish',
    notes: 'Text for the dot matrix display on the back of the car.',
  },
  {
    topic: '/dotmatrix/alert',
    type: 'std_msgs/String',
    role: 'Internal',
    notes: "The battery guard's word for the display, LOW BATT or CHARGE NOW, shown ahead of /dotmatrix/text.",
  },
  {
    topic: '/joy',
    type: 'sensor_msgs/Joy',
    role: 'Teleop',
    notes: 'The remote control stick and switch state, published by the controller node from the receiver on the drive board.',
  },
  {
    topic: '/rc/channels',
    type: 'std_msgs/Float32MultiArray',
    role: 'Internal',
    notes: 'The raw channel values from the receiver, before the controller node turns them into /joy.',
  },
  {
    topic: '/rc/link',
    type: 'std_msgs/Bool',
    role: 'Internal',
    notes: 'Whether the receiver reports a link to the remote control.',
  },
  {
    topic: '/gamepad_drive',
    type: 'ackermann_msgs/AckermannDriveStamped',
    role: 'Teleop',
    notes: 'The drive command the gamepad node builds from the sticks.',
  },
  {
    topic: '/mux_out',
    type: 'ackermann_msgs/AckermannDriveStamped',
    role: 'Internal',
    notes: 'The command the mux forwarded, teleop or autonomy.',
  },
  {
    topic: '/motor',
    type: 'ackermann_msgs/AckermannDriveStamped',
    role: 'Internal',
    notes: 'The throttle-scaled command the controller node sends to the drive board.',
  },
  {
    topic: '/controller/firmware',
    type: 'std_msgs/String',
    role: 'Internal',
    notes: "The drive board's firmware version, published once it has been read.",
  },
  {
    topic: '/diagnostics',
    type: 'diagnostic_msgs/DiagnosticArray',
    role: 'Internal',
    notes: "The controller node's link report once a second, and the inference node's health.",
  },
  {
    topic: '/autonomy/status',
    type: 'diagnostic_msgs/DiagnosticStatus',
    role: 'Autonomy',
    notes: 'The mode, mapping, localization or off, the map name and whether the car is localized. Latched.',
  },
  {
    topic: '/autonomy/pose',
    type: 'geometry_msgs/PoseWithCovarianceStamped',
    role: 'Autonomy',
    notes: "The car's pose on the map while mapping or localizing.",
  },
  {
    topic: '/map',
    type: 'nav_msgs/OccupancyGrid',
    role: 'Autonomy',
    notes: 'The map being built or used.',
  },
  {
    topic: '/nav/command',
    type: 'std_msgs/String',
    role: 'Autonomy',
    notes: 'A JSON command to the navigator: a goal, a mission, or cancel. racecar nav, the Planner and rc.nav publish it.',
  },
  {
    topic: '/nav/state',
    type: 'std_msgs/String',
    role: 'Autonomy',
    notes: "The navigator's state as JSON, 5 times a second. Latched.",
  },
  {
    topic: '/nav/mission',
    type: 'std_msgs/String',
    role: 'Autonomy',
    notes: 'The mission being run, as JSON.',
  },
  {
    topic: '/nav/event',
    type: 'std_msgs/String',
    role: 'Autonomy',
    notes: 'One event per message while a mission runs: a waypoint reached, a pause, an end.',
  },
  {
    topic: '/nav/cmd_vel',
    type: 'geometry_msgs/Twist',
    role: 'Autonomy',
    notes: "Nav2's velocity command. The drive bridge turns it into /drive at 20 Hz.",
  },
  {
    topic: '/plan',
    type: 'nav_msgs/Path',
    role: 'Autonomy',
    notes: 'The path planned to the current waypoint.',
  },
  {
    topic: '/global_costmap/costmap',
    type: 'nav_msgs/OccupancyGrid',
    role: 'Autonomy',
    notes: 'The areas the planner keeps the car away from, over the map.',
  },
  {
    topic: '/speed_limit',
    type: 'nav2_msgs/SpeedLimit',
    role: 'Autonomy',
    notes: "The speed the navigator sets for the current waypoint.",
  },
];

/* The drive pipeline, drawn in the style of the system diagram on the
   hardware overview: white boxes, blue lines, and the topic names sitting on
   the arrows where that diagram shows its connector types. Two sources at
   the top, the remote control and a program, meet at the mux. From the mux
   down there is one path to the drive board. */
const PIPE_W = 720;
const PIPE_H = 810;
const pipeMono = { fontFamily: NB.monoFont, fontWeight: 700, letterSpacing: '0.04em' } as const;

function PipeBox({ x, y, w = 180, h = 64, label, sub }: { x: number; y: number; w?: number; h?: number; label: string; sub?: string }) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={NB.haloWhite} stroke={NB.tarmacBlue} strokeWidth={1.8} />
      <text x={cx} y={sub ? cy - 8 : cy} textAnchor="middle" dominantBaseline="central" style={{ ...pipeMono, fontSize: 13 }} fill={NB.tarmacBlue}>
        {label}
      </text>
      {sub && (
        <text x={cx} y={cy + 12} textAnchor="middle" dominantBaseline="central" style={{ ...pipeMono, fontSize: 9.5 }} fill={NB.tarmacBlue} opacity={0.7}>
          {sub}
        </text>
      )}
    </g>
  );
}

function PipeEdge({ d }: { d: string }) {
  return <path d={d} fill="none" stroke={NB.tarmacBlue} strokeWidth={1.8} markerEnd="url(#pipe-arrow)" />;
}

/* A label sitting on its line, masked by a beige patch. */
function PipeTag({ x, y, text }: { x: number; y: number; text: string }) {
  const w = text.length * 6.6 + 10;
  return (
    <g>
      <rect x={x - w / 2} y={y - 8} width={w} height={16} fill={NB.beige} />
      <text x={x} y={y} textAnchor="middle" dominantBaseline="central" style={{ ...pipeMono, fontSize: 10.5 }} fill={NB.tarmacBlue}>
        {text}
      </text>
    </g>
  );
}

function PipelineFigure() {
  return (
    <Fig
      label="FIG. A / THE DRIVE PIPELINE"
      caption="The path of one drive command. Topic names sit on the arrows. The mode switch SWB on the remote control selects which source the mux forwards."
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          padding: '20px 16px',
          background: NB.beige,
          border: `1px solid ${NB.borderOnBeige}`,
          borderRadius: 12,
          /* Phones: the diagram keeps a readable minimum width and pans
             sideways instead of shrinking to fit. */
          overflowX: 'auto',
        }}
      >
        <div style={{ width: '100%', maxWidth: 680, minWidth: 520 }}>
          <svg
            viewBox={`0 0 ${PIPE_W} ${PIPE_H}`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="The drive pipeline. The remote control publishes /joy to the gamepad node, which publishes /gamepad_drive. A program publishes /drive. Both reach the mux node, which forwards /gamepad_drive while the mode switch SWB is up and /drive while it is down. The mux publishes /mux_out to the throttle node, which caps the speed and publishes /motor to the controller node. The controller node sends the command to the drive board over the serial link, and the board drives the ESC and the steering servo."
          >
            <defs>
              <marker id="pipe-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M0 0L10 5L0 10z" fill={NB.tarmacBlue} />
              </marker>
            </defs>

            {/* the two sources */}
            <PipeBox x={60} y={20} label="Remote control" sub="sticks and SWB" />
            <PipeBox x={480} y={20} label="Program" sub="rc.drive" />

            {/* the teleop lane */}
            <PipeBox x={60} y={160} label="gamepad node" sub="builds the drive command" />

            {/* the chain down to the board */}
            <PipeBox x={270} y={300} label="mux node" sub="forwards one source" />
            <PipeBox x={270} y={440} label="throttle node" sub="caps the speed" />
            <PipeBox x={270} y={580} label="controller node" sub="serial link to the board" />
            <PipeBox x={270} y={720} label="drive board" sub="ESP32-S3" />
            <PipeBox x={40} y={720} w={160} label="ESC" sub="motor speed" />
            <PipeBox x={520} y={720} w={160} label="Servo" sub="steering" />

            {/* the edges */}
            <PipeEdge d="M150 84V160" />
            <PipeEdge d="M150 224V270H330V300" />
            <PipeEdge d="M570 84V270H390V300" />
            <PipeEdge d="M360 364V440" />
            <PipeEdge d="M360 504V580" />
            <PipeEdge d="M360 644V720" />
            <PipeEdge d="M270 752H200" />
            <PipeEdge d="M450 752H520" />

            {/* the topics and the switch positions, on their lines */}
            <PipeTag x={150} y={122} text="/joy" />
            <PipeTag x={150} y={247} text="/gamepad_drive" />
            <PipeTag x={240} y={270} text="SWB UP" />
            <PipeTag x={570} y={170} text="/drive" />
            <PipeTag x={480} y={270} text="SWB DOWN" />
            <PipeTag x={360} y={402} text="/mux_out" />
            <PipeTag x={360} y={542} text="/motor" />
            <PipeTag x={360} y={682} text="USB serial" />
            <PipeTag x={235} y={752} text="PWM" />
            <PipeTag x={485} y={752} text="PWM" />
          </svg>
        </div>
      </div>
    </Fig>
  );
}

export default function Ros2TopicsPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'API Reference', href: '/docs/api-reference/python/core' },
          { label: 'ROS 2' },
          { label: 'Topics' },
        ]}
      />

      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="15" top={-40} right={-20} size={420} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              ROS 2 <Red>TOPICS</Red>
            </DisplayHeading>
            <p style={{ fontFamily: NB.bodyFont, fontSize: 18, lineHeight: 1.55, color: NB.textMutedBeige, maxWidth: 700 }}>
              This page lists every topic the{' '}
              <a href="https://github.com/Neobotics-Foundation-Inc/neoracer_ros2_driver" target="_blank" rel="noopener noreferrer" style={{ color: NB.neoboticsRed, fontWeight: 700 }}>
                neoracer_ros2_driver
              </a>{' '}
              publishes and subscribes, with the message type on each.
            </p>
          </div>
        </section>
      </MouseFollowGlow>

      <ScrollReveal>
        <section style={{ paddingBottom: 8 }}>
          <DisplayHeading size="lg">
            TOPIC <Red>LIST</Red>
          </DisplayHeading>
          <DataTable columns={COLUMNS} rows={ROWS} />

          <p style={{ fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720, marginTop: 26 }}>
            Two services go with the autonomy topics: <code style={{ fontFamily: NB.monoFont }}>/autonomy/save_map</code>{' '}
            saves the map being built, and <code style={{ fontFamily: NB.monoFont }}>/autonomy/global_localization</code>{' '}
            makes the car search the whole map for its position. Both take{' '}
            <code style={{ fontFamily: NB.monoFont }}>std_srvs/Trigger</code>.
          </p>
          <p style={{ fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720, marginTop: 14 }}>
            The driver starts at boot, so the sensor topics above are live when
            you log in. The autonomy topics appear while a map is being built
            or is loaded.{' '}
            <code style={{ fontFamily: NB.monoFont, color: NB.neoboticsRed }}>ros2 topic list</code>{' '}
            on the car also prints{' '}
            <code style={{ fontFamily: NB.monoFont }}>/diagnostics</code>,{' '}
            <code style={{ fontFamily: NB.monoFont }}>/parameter_events</code> and{' '}
            <code style={{ fontFamily: NB.monoFont }}>/rosout</code>, which are
            ROS 2 internals.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section style={{ paddingTop: 28, paddingBottom: 8 }}>
          <DisplayHeading size="lg">
            DRIVE <Red>PIPELINE</Red>
          </DisplayHeading>
          <p style={{ fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 }}>
            A drive command passes through three nodes before it reaches the
            motor. The mux forwards one source at a time, the throttle node
            caps the speed, and the controller node sends the result to the
            drive board. Only the program that is driving has its commands
            forwarded.
          </p>
          <PipelineFigure />
        </section>
      </ScrollReveal>

      <PrevNext />
    </DocsShell>
  );
}
