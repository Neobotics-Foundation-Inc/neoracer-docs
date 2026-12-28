import { Metadata } from 'next';
import DocsShell from '@/components/docs/DocsShell';
import { NB } from '@/lib/nb-tokens';
import {
  DisplayHeading,
  Red,
  GhostNumeral,
  MonoLabel,
} from '@/components/docs/Editorial';
import { Crumbs, PrevNext, Code, DataTable } from '@/components/docs/DocsPrimitives';
import { ScrollReveal, MouseFollowGlow } from '@/components/docs/Interactive';

export const metadata: Metadata = {
  alternates: { canonical: 'https://neobotics.org/docs/api-reference/ros2/params' },
  title: 'ROS 2 parameters · API Reference · NeoRacer Docs',
  description:
    'The parameters the driver nodes declare and how the car profile overrides them: the throttle caps and speed cap, the controller mapping and remote control channels, the odometry scales, the battery guard levels, the navigation speeds, the calibration ranges, the camera and the lidar.',
};

const COLUMNS = [
  { key: 'param', label: 'Parameter', mono: true, accent: true, width: '240px' },
  { key: 'value', label: 'Shipped value', mono: true, width: '130px' },
  { key: 'notes', label: 'Meaning' },
];

const THROTTLE_ROWS = [
  { param: 'max_speed_forward', value: '1.0', notes: 'Scales every forward /drive command.' },
  { param: 'max_speed_backward', value: '1.0', notes: 'Scales every reverse /drive command the same way.' },
  { param: 'max_steering', value: '0.625', notes: 'Scales the commanded steering angle before the servo mapping. 0.625 is full servo lock; a higher value stalls the servo against the linkage.' },
  { param: 'speed_cap', value: '1.0', notes: 'A cap on the speed of every command from the Jetson, the student library included. 0.167 is about 1 m/s. Manual driving with the mode switch UP is not capped.' },
  { param: 'mapping_speed_cap', value: '0.083', notes: 'The speed cap while a map is being built, about 0.5 m/s.' },
  { param: 'mapping_steering_cap', value: '1.0', notes: 'The steering cap while a map is being built.' },
];

const CONTROLLER_ROWS = [
  { param: 'max_speed_mps', value: '6.0', notes: 'The speed in m/s that a full-scale command asks the drive board for. The car reaches about 4 m/s.' },
  { param: 'max_steering_angle_deg', value: '30.0', notes: 'The steering angle a full-scale command maps to, in degrees.' },
  { param: 'steering_trim_deg', value: '0.0', notes: "The car profile's copy of the steering trim. racecar calibrate steering measures the trim and stores it on the drive board." },
  { param: 'rc_min / rc_center / rc_max', value: '240 / 1023 / 1807', notes: "The remote control's stick range, in the receiver's units. A remote control with other end points gets its own values in the car profile." },
  { param: 'rc_deadband', value: '0.05', notes: 'A stick within 5 percent of its center reads as 0.' },
  { param: 'throttle_channel / steering_channel / mode_channel', value: '2 / 0 / 6', notes: 'The receiver channels of the throttle stick, the steering stick and the mode switch. Change them in the car profile for another remote control.' },
  { param: 'port_name', value: '/dev/osrbot_base', notes: "The drive board's serial device, held stable by the udev rules the setup installs." },
  { param: 'publish_mag', value: 'true', notes: 'Publishes the magnetometer on /mag. The orientation on /imu/fused does not use it.' },
];

const ODOMETRY_ROWS = [
  { param: 'odometry.source', value: '"firmware"', notes: 'firmware: the pose from the drive board on /odom. integrated: the Jetson\u2019s own integration on /odom/integrated, where the calibrated scales apply.' },
  { param: 'odometry.speed_scale', value: '1.0', notes: 'Scales the encoder speed in the integrated odometry. Set by racecar calibrate odom.' },
  { param: 'odometry.yaw_rate_scale', value: '1.0', notes: 'Scales the gyro yaw rate in the integrated odometry. Set by racecar calibrate odom.' },
];

const BATTERY_ROWS = [
  { param: 'cells', value: '3', notes: 'The cells of the pack.' },
  { param: 'warn_cell_volts', value: '3.7', notes: 'The first warning level per cell, 11.1 V for the pack: the yellow Low battery line and banner.' },
  { param: 'floor_cell_volts', value: '3.65', notes: 'The stronger level per cell, 10.95 V for the pack: the red Charge now line and banner. The drive board stops the motor below 10.8 V.' },
];

const NAV_ROWS = [
  { param: 'floor_mps', value: '0.3', notes: 'The slowest speed navigation drives at. Below it the car stops.' },
  { param: 'ceiling_mps', value: '1.02', notes: 'The fastest forward speed navigation drives at.' },
  { param: 'ceiling_reverse_mps', value: '0.6', notes: 'The fastest reverse speed navigation drives at.' },
  { param: 'command_timeout_sec', value: '0.5', notes: 'Without a new command from Nav2 for this long, the bridge sends a stop.' },
];

const CALIBRATION_ROWS = [
  { param: 'laser_yaw_deg', value: '-5.0 to 5.0', notes: 'The lidar yaw. A value outside the range is not saved.' },
  { param: 'odometry.speed_scale', value: '0.9 to 1.1', notes: 'The encoder speed scale.' },
  { param: 'odometry.yaw_rate_scale', value: '0.9 to 1.1', notes: 'The gyro yaw rate scale.' },
  { param: 'trim_deg', value: '-5.0 to 5.0', notes: 'The steering trim.' },
];

const CAMERA_ROWS = [
  { param: 'image_width × image_height', value: '640 × 480', notes: 'The capture resolution requested from the camera.' },
  { param: 'framerate', value: '60.0', notes: 'Frames per second on /camera/color. The node passes the camera\u2019s native MJPG stream through unchanged.' },
  { param: 'video_device', value: '/dev/osrbot_usb_cam', notes: 'The stable udev name for the USB camera. If the symlink is missing, the node scans /dev/video*.' },
];

const LIDAR_ROWS = [
  { param: 'frame_id', value: 'laser', notes: 'The TF frame stamped on every /scan.' },
  { param: 'sensorip', value: '192.168.8.2', notes: 'The lidar\u2019s address on the USB-C bridge (the host side is 192.168.8.1). The driver pushes configuration to the sensor here at startup.' },
  { param: 'scanfreq', value: '30', notes: 'Revolutions per second the sensor is configured to spin, which is the /scan publish rate.' },
  { param: 'scan_range_start / stop', value: '45 / 315', notes: 'The sensor\u2019s live window in its own frame: 270 degrees of returns. This is why the rear wedge of a scan carries no data.' },
];

const body = { fontFamily: NB.bodyFont, fontSize: 16, lineHeight: 1.65, color: NB.textMutedBeige, maxWidth: 720 } as const;
const mono = { fontFamily: NB.monoFont } as const;

export default function Ros2ParamsPage() {
  return (
    <DocsShell>
      <Crumbs
        items={[
          { label: 'API Reference', href: '/docs/api-reference/python/core' },
          { label: 'ROS 2' },
          { label: 'Params' },
        ]}
      />

      <MouseFollowGlow>
        <section style={{ position: 'relative', paddingBottom: 32, paddingTop: 24 }}>
          <GhostNumeral n="16" top={-40} right={-20} size={420} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <DisplayHeading size="xl">
              ROS 2 <Red>PARAMETERS</Red>
            </DisplayHeading>
            <p style={{ fontFamily: NB.bodyFont, fontSize: 18, lineHeight: 1.55, color: NB.textMutedBeige, maxWidth: 700 }}>
              This page lists the parameters the driver nodes declare and the
              values they ship with.
            </p>
          </div>
        </section>
      </MouseFollowGlow>

      <ScrollReveal>
        <section style={{ paddingBottom: 8 }}>
          <DisplayHeading size="lg">
            CHANGING A <Red>VALUE</Red>
          </DisplayHeading>
          <p style={body}>
            Each node reads its parameters when it starts. The shipped values are in the
            driver&apos;s <code style={mono}>config/</code> folder. A car&apos;s own values go
            in the car profile, in <code style={mono}>~/.config/racecar/params/&lt;file&gt;.yaml</code>,
            with the same shape as the shipped file and only the keys this car changes. The
            profile&apos;s values take precedence, and a driver update keeps them. Restart
            teleop to apply a change.
          </p>
          <Code lang="bash">{`ros2 param list /throttle_node                    # every parameter the node declares
ros2 param get /throttle_node speed_cap

# ~/.config/racecar/params/throttle.yaml: hold every command from the Jetson to about 1 m/s
throttle_node:
  ros__parameters:
    speed_cap: 0.167

racecar service restart teleop`}</Code>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section style={{ paddingBottom: 8 }}>
          <DisplayHeading size="lg">
            <Red>THROTTLE</Red>
          </DisplayHeading>
          <MonoLabel>config/throttle.yaml</MonoLabel>
          <p style={body}>
            A command in [-1, 1] is multiplied by these caps, then by the controller&apos;s{' '}
            <code style={mono}>max_speed_mps</code>.
          </p>
          <DataTable columns={COLUMNS} rows={THROTTLE_ROWS} />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section style={{ paddingTop: 28, paddingBottom: 8 }}>
          <DisplayHeading size="lg">
            <Red>CONTROLLER</Red>
          </DisplayHeading>
          <MonoLabel>config/controller.yaml</MonoLabel>
          <DataTable columns={COLUMNS} rows={CONTROLLER_ROWS} />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section style={{ paddingTop: 28, paddingBottom: 8 }}>
          <DisplayHeading size="lg">
            <Red>ODOMETRY</Red>
          </DisplayHeading>
          <MonoLabel>config/odom.yaml</MonoLabel>
          <DataTable columns={COLUMNS} rows={ODOMETRY_ROWS} />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section style={{ paddingTop: 28, paddingBottom: 8 }}>
          <DisplayHeading size="lg">
            BATTERY <Red>GUARD</Red>
          </DisplayHeading>
          <MonoLabel>config/battery.yaml</MonoLabel>
          <p style={body}>
            The battery guard reads this file directly. A change in the car profile&apos;s{' '}
            <code style={mono}>params/battery.yaml</code> is applied with{' '}
            <code style={mono}>sudo systemctl restart neoracer-battery-guard.service</code>.
          </p>
          <DataTable columns={COLUMNS} rows={BATTERY_ROWS} />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section style={{ paddingTop: 28, paddingBottom: 8 }}>
          <DisplayHeading size="lg">
            <Red>NAVIGATION</Red>
          </DisplayHeading>
          <MonoLabel>config/nav_bridge.yaml</MonoLabel>
          <p style={body}>
            The drive bridge turns Nav2&apos;s velocity commands into /drive. Nav2&apos;s own
            settings are in <code style={mono}>config/nav2.yaml</code>, and the car profile&apos;s{' '}
            <code style={mono}>params/nav2.yaml</code> overrides keys of it.
          </p>
          <DataTable columns={COLUMNS} rows={NAV_ROWS} />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section style={{ paddingTop: 28, paddingBottom: 8 }}>
          <DisplayHeading size="lg">
            CALIBRATION <Red>RANGES</Red>
          </DisplayHeading>
          <MonoLabel>config/calibration_expected.yaml</MonoLabel>
          <p style={body}>
            <code style={mono}>racecar calibrate</code> compares each result with these
            ranges. A result outside its range is not saved.
          </p>
          <DataTable columns={[{ key: 'param', label: 'Value', mono: true, accent: true, width: '240px' }, { key: 'value', label: 'Range', mono: true, width: '130px' }, { key: 'notes', label: 'Meaning' }]} rows={CALIBRATION_ROWS} />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section style={{ paddingTop: 28, paddingBottom: 8 }}>
          <DisplayHeading size="lg">
            <Red>CAMERA</Red>
          </DisplayHeading>
          <MonoLabel>config/camera.yaml</MonoLabel>
          <DataTable columns={COLUMNS} rows={CAMERA_ROWS} />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section style={{ paddingTop: 28, paddingBottom: 8 }}>
          <DisplayHeading size="lg">
            <Red>LIDAR</Red>
          </DisplayHeading>
          <MonoLabel>launch arguments</MonoLabel>
          <p style={body}>
            The lidar driver takes these as launch arguments in{' '}
            <code style={mono}>lidar.launch.py</code> rather than runtime parameters; the
            driver pushes them to the sensor&apos;s own configuration at startup.
          </p>
          <DataTable columns={COLUMNS} rows={LIDAR_ROWS} />
        </section>
      </ScrollReveal>

      <PrevNext />
    </DocsShell>
  );
}
