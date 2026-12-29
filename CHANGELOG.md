# Changelog

All notable changes to the NeoRacer documentation are recorded here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versions follow semantic versioning, adapted for documentation:

- **MAJOR**: the docs cover a new car generation, or a ground-up restructure.
  1.0.0 is reserved for the release where no page is gated.
- **MINOR**: a new section of the docs (a new sidebar group).
- **PATCH**: everything else: a page added, removed, un-gated or rewritten,
  corrections, polish, and content additions within existing pages.

Each merged pull request bumps the version once and adds its entry here.

## [0.9.9] - 2026-12-28 (#31)

### Removed

- Software, 3D model: the page rendered the vendor's URDF, not the driver's,
  and told the reader to start the vendor stack and RViz. The driver's URDF
  has no meshes.
- API Reference, ROS 2, TF frames: the page described the vendor stack's
  tree and static transforms the reader had to add. The driver of 0.9.3
  publishes its own tree from its URDF and config/frames.yaml.

## [0.9.8] - 2026-12-28 (#30)

### Changed

- Setup, Prepare the car: the You'll need list asks for a USB keyboard and
  mouse and a monitor, or a computer with RustDesk. The phase Plug in a monitor
  and keyboard is now Log in to the car, with two tabs. Monitor and keyboard
  keeps the steps as they were. Remote desktop leaves the HDMI plug in the car,
  joins the car's Wi-Fi and connects with RustDesk, and links to Remote desktop
  and Networking.
- Setup, Connect to the router: the fallback address is a full http address,
  and the table gives it for the home page and JupyterLab in a second column.
- Hardware, Encoder: a photo of the encoder on the motor replaces the
  placeholder.
- Hardware, Chassis & CAD: the dimensions match the CAD in the hardware
  repository: 480 mm long, 248 mm wide, 218 mm high, a 288 mm wheelbase and
  84 mm wheels. Other measurements come from the STEP file, not the old
  drawing.

## [0.9.7] - 2026-12-28 (#29)

### Changed

- Setup, Connect to the router: The web apps replaces The dashboards. The home
  page and JupyterLab open by name at neoracer.local, with the router address
  as the fallback, and the two links lead to Web apps and Networking.
- Setup, Test the system: JupyterLab opens at its /jupyter/ address.
- Setup, Unbox; Hardware, Remote control and Drivetrain: the Flysky is the
  remote control throughout, never the transmitter or the controller. The Who
  drives table says the user drives with the sticks and a program or
  navigation drives in autonomy.
- Hardware, IMU: the fused topic is /imu/fused.
- Hardware, Compute: the power-off steps stop a program or a notebook, not
  RViz.
- Software, Firmware flashing: every unit but teleop and the watchdog stays
  running during an update, and System Health shows the sensors afterwards.
- API Reference, Python, rc.vision: the note says object detection is off at
  boot, that racecar setup ml runs once, and how to start the detector.
  Datasets land under ~/neoracer_data.
- API Reference, Python, rc.drive: a note on the drive lease, one program at a
  time.
- Reference, Maintenance: the battery check uses the home page's battery card
  and names the battery guard levels, the shutdown step is the shutdown
  command alone, and the ranges are written without dashes.

## [0.9.6] - 2026-12-28 (#28)

### Added

- API Reference, Python: rc.slam and rc.nav pages, after rc.vision. rc.slam
  reads the car's position on a lidar map, the map itself and whether the
  position can be trusted, with the OccupancyMap. rc.nav sends the car to a
  point on the loaded map from a program, with its status words and the
  NeoRacer example that uses the mode switch.

### Changed

- API Reference, ROS 2, Topics: the list covers driver 0.9.3. /battery is
  replaced by /battery/state, and /odom/integrated, /battery/estimate,
  /dotmatrix/alert, /rc/link, /controller/firmware, /diagnostics, the
  autonomy topics and services, and the navigation topics are added. The
  drive pipeline is a figure in the style of the hardware system diagram: the
  remote control and the program at the top, the mux, the throttle and
  controller nodes and the drive board below, with the topic names on the
  arrows and the two positions of the mode switch SWB. The lede links to the
  driver repository.
- API Reference, ROS 2, Params: rewritten for driver 0.9.3. Values change
  through the car profile, which a driver update keeps. The throttle section
  gains speed_cap and the mapping caps, the controller section carries the
  shipped remote control range and channels and the steering trim as stored
  by racecar calibrate steering, and new sections cover the odometry scales,
  the battery guard levels, the navigation speeds and the calibration
  ranges.

## [0.9.5] - 2026-12-28 (#27)

### Changed

- Software, Navigation (Nav2): rewritten for driver 0.9.3 and no longer
  gated. The page describes how navigation works, the racecar nav commands,
  the Planner app with the steps to run a mission, every button, what
  happens during a mission, recording a mission, and saved missions. The old
  racecar navigation, TEB, DWB and RViz procedure is gone; that command left
  the driver with 0.9.0.
- API Reference, CLI, Running: the nav section links to the Navigation page.
- Software, Mapping (SLAM): the You'll need list names the NeoRacer and its
  remote control as one item.

## [0.9.4] - 2026-12-28 (#26)

### Changed

- Software, Mapping (SLAM): rewritten for driver 0.9.3 and no longer gated.
  The page describes the Mapper app, what it shows and its banner, the steps
  to build a map with the remote control switches and the parked checks,
  extending a map, loading a map to localize with Set pose and Find me, the
  Drive panel and its speeds, the Camera panel, every button, and the
  racecar map commands. The old racecar mapping, gmapping, Cartographer and
  RViz procedure is gone; those commands left the driver with 0.9.0.
- API Reference, CLI, Running: the map section links to the Mapping page.

## [0.9.3] - 2026-12-28 (#25)

### Added

- Reference, FAQ: what "X is driving." means, whether the car can drive
  itself to a point, and which driver version a car runs.

### Changed

- Reference, Troubleshooting: rewritten for driver 0.9.3. First checks use
  racecar status, racecar service status and racecar check. New sections:
  The car does not drive (the mode switch, one program at a time, navigation
  goals, the half-second stop), Web pages (502, Could not start, the pages
  after an update, the browser cache, the Terminal network rule) and Health
  checks (the kernel log row, the input row, the battery row, shake and
  poke). Power gains the battery warning levels, Remote control replaces
  Transmitter and gains the switched-off remote control and the channel
  mapping, IMU gains the topics that are silent for 2 s after a program
  starts, the steering drift row points at racecar calibrate steering, and
  Wi-Fi pings neoracer.local first.
- Reference, Safety: the driving rules name the remote control and its mode
  switch, and add the switched-off remote control, the Drive panel's speed
  and the calibration steps that drive the car.
- Reference, Passwords: the car login row covers the Terminal app and the
  Setup page.

## [0.9.2] - 2026-12-28 (#24)

### Added

- Software: a Web apps page, after Networking. It describes the home page on
  port 8080, the System Health page, the thirteen apps with their addresses,
  the Car Profile app with its Setup, Calibration, Checks and Handbook pages,
  and the Terminal app with its layout, presets and shortcuts.
- Reference, FAQ: why the Terminal app says "Not allowed from this network",
  and the setting that allows another network.

### Changed

- Software, File system: rewritten for driver 0.9.3. The home directory table
  gains neoracer_data, backups and .config/racecar, a data root section lists
  the folders under neoracer_data, jupyter_ws shows its data and maps links
  and the library link into /opt/neoracer-os, the Files app is described
  there, and JupyterLab opens at its /jupyter/ address. The old data folder
  and the osracer_ws listing are gone.
- Software, Networking: the Services section opens the home page and the
  apps by their names, and the Terminal app joins SSH and Remote desktop as
  a way to connect.
- The addresses on the Web apps, File system and Networking pages lead with
  neoracer.local, with the router and access point IPs as the fallback.

## [0.9.1] - 2026-12-27 (#23)

### Changed

- API Reference, CLI: the four pages (Overview, Running, Services,
  Maintenance) are rewritten for driver 0.9.3. The Overview lists every
  `racecar` subcommand by group. Running covers `status`, `check`, `health`,
  `map`, `nav`, `calibrate`, `log`, `teleop`, `launch`, `handbook` and `ws`.
  Services lists the core stack, the on-demand units and the lab dashboards,
  each with its port and path. Maintenance covers the setup phases, the
  guided car setup, `update`, `library`, `profile`, `data`, `udev` and
  `cleanup`. The old `racecar mapping` and `racecar navigation` sections are
  gone; those commands were removed from the driver in 0.9.0.
- The CLI pages appear in the sidebar as Overview, Running, Services,
  Maintenance, in the order the Overview uses.
- The versioning rule: a page added, removed, un-gated or rewritten is a
  PATCH bump. MINOR is reserved for a new section of the docs. Docs versions
  are independent of driver versions.

## [0.9.0] - 2026-10-29 (#21)

### Added

- Software: the Firmware flashing page is no longer gated. It documents the
  procedure that was run end to end on a car: updating the OSCORE firmware
  with OSR Updater, an application update through the running firmware, with
  the files to download, the services to stop, a photo of each step in the
  updater, and a troubleshooting table. It replaces the old browser-flasher
  draft.
- DESIGN.md at the repo root records the design rules a new page must
  follow: page anatomy, ghost numerals, badges, headings, body text,
  callouts, figures, diagrams, photos, navigation wiring, gating, and the
  legal page pattern.
- The V1.2 firmware image is hosted with the docs and downloads straight
  from the Firmware flashing page.

### Changed

- A consistency pass to match DESIGN.md: metadata titles follow one
  Page · Section pattern, prev/next links and crumbs refer to pages by
  their sidebar names, hero numerals share one size, lede and body widths
  are standardized, and the docs home contents list now derives its counts
  from the sidebar tree instead of hand-kept numbers.
- The previous/next links at the foot of every page derive from the sidebar
  tree instead of being hand-wired per page, so the reading chain can never
  drift from the sidebar.
- Callouts follow one spacing rhythm across the docs: each sits inside its
  section with a small fixed gap above, and when it closes a section the
  gap below is the standard section boundary.

## [0.8.5] - 2026-10-28 (#20)

### Added

- This changelog. The docs now carry version numbers; the current version
  shows in the docs sidebar and links here.
- Drivetrain: the steering servo's full specifications, with a dimensional
  drawing of the servo.
- Charge & Power: the battery compartment's dimensions, under Battery specs.
- Unbox: the ToolkitRC M4AC charger and the Cudy router now link to their
  manufacturer product pages, from the FIG. A caption and from their boxes
  in the figure.

## [0.8.4] - 2026-09-25 (#19)

### Fixed

- Every page declares its own canonical URL. Pages had inherited the site
  root's canonical, so search engines treated the docs as duplicates of the
  homepage.

## [0.8.3] - 2026-09-19 (#18)

### Added

- Drivetrain: a note under The Brushed Motor + ESC explains the ESC's switch
  inside the chassis, with a photo. If the switch is off the car will not
  move; the note covers turning it back on.

## [0.8.2] - 2026-09-11 (#17)

### Fixed

- Remaining NeoRacer V1 mentions become NeoRacer M1.

## [0.8.1] - 2026-08-31 (#16)

### Fixed

- The parts figure on the hardware overview loads with the page instead of
  waiting for scroll.
- The hardware connection diagram on Compute keeps a readable size on phones
  and pans sideways.
- The legal page buttons drop the arrow symbol.

## [0.8.0] - 2026-08-29 (#15)

### Added

- Terms of Service is a new Legal page.

### Changed

- The legal documents are updated to their 8/29/2026 versions, and every
  legal page links its updated official PDF.
- The privacy policy is now a PDF like the rest.

## [0.7.4] - 2026-08-26 (#14)

### Added

- Compute: a hardware connection diagram under The Microcontroller Stack
  shows how signals route between the Jetson, the sensors, the vehicle
  controller, and the chassis hardware.

### Removed

- FAQ: the Playground mention, the F1TENTH question, and the Support section.

## [0.7.3] - 2026-08-25 (#13)

### Added

- Charge & power: a first step to inspect the battery for torn or damaged
  leads before charging.
- Remote desktop: a note offering AnyDesk as an alternative to RustDesk.

### Changed

- Prepare the car: the monitor-and-keyboard note is now titled "Alternative:
  Remote desktop option" and links to the remote desktop page.

## [0.7.2] - 2026-08-25 (#12)

### Added

- The hardware overview's system diagram (FIG. B) is live. Click a component
  to see how it connects, including the exact cables the car ships with.

## [0.7.1] - 2026-08-22 (#11)

### Fixed

- Image references updated to the website's reorganized image paths.

## [0.7.0] - 2026-08-22 (#10)

### Added

- Troubleshooting: the old six-page Diagnostics section consolidated into one
  page of symptom, cause, and fix tables.
- Passwords: every credential the car ships with, in one table, with where to
  change each.

### Changed

- Reference is now five pages: Safety, Troubleshooting, Maintenance,
  Passwords, FAQ. Safety holds the rules, Maintenance holds the schedules,
  Troubleshooting holds symptom-to-fix tables.
- Safety: rewritten as plain instructions in five groups.
- Maintenance joins the nav; schedules and storage rules consolidated.
- FAQ moves into Reference; the warranty answer matches the nine-month term.
- The legal pages link the official policy documents instead of carrying
  their own copy of each policy.

### Removed

- The Calibration section: the procedures were not verified on the car yet.
- Specifications, Glossary, and the compatibility matrix.

## [0.6.0] - 2026-08-22 (#9)

### Changed

- API Reference signatures, defaults, topic names, and parameters now match
  the source.
- The CLI becomes its own group above ROS 2: Overview, Services, Running,
  Maintenance.
- Typed signatures on every Python method, checked against the library
  source; racecar_utils goes by its real name everywhere.
- The topics and params pages are deduplicated; two wrong message types
  fixed.

### Added

- A racecar_core page; every Python page links the upstream library docs.

### Removed

- The ROS 2 services page and the rc.controller page. The camera depth
  methods are no longer documented; they do not work on the NeoRacer.
- TF frames is gated until the autonomy layer ships.

## [0.5.0] - 2026-08-22 (#8)

### Changed

- Software is reordered around connecting first: Networking, Remote desktop,
  File system.
- Networking: reworked with network setup at the top, tabbed by method.
- Remote desktop: a RustDesk setup walkthrough, including the first-connect
  password prompt.
- File system: rewritten as a walk through the home directory.

### Removed

- The driver page (its topic list moved to the API Reference) and the
  racecar-neo-library page (documented in the Python API Reference).
- The JupyterLab page merged into the File system page.
- Gated until verified end to end: OS & image, Firmware flashing, Mapping,
  Navigation, and the 3D model.

## [0.4.0] - 2026-08-22 (#7)

### Changed

- The Hardware section reworked page by page: Overview, Compute, OSCORE
  board, the four sensors, Remote control, Drivetrain, Chassis & CAD, and
  Dot matrix.
- LiDAR, Camera, IMU, and Encoder each have a datasheet card.
- Remote control: one using-the-controller section, an annotated transmitter
  photo, and a channel-mapping walkthrough.
- Safety moves into Reference.

### Added

- Overview: the anatomy figure gains servo, ESC, and motor pins; FIG. B is
  the interactive wiring diagram with clickable signal labels.

### Removed

- The Build section (its component cards moved onto the matching hardware
  pages) and the old electrical, power, reassembly, and sensors-index pages.

## [0.3.2] - 2026-08-12 (#6)

### Fixed

- Unbox: the accessories list now says the box carries two antenna kits, one
  per antenna.

## [0.3.1] - 2026-08-12 (#5)

### Fixed

- The Setup bay on the docs home and the page description now say six pages.

## [0.3.0] - 2026-08-12 (#4)

### Added

- Connect to the router: the pre-configured Cudy Wi-Fi, the SSID sticker
  location, join steps, and the key dashboards at 192.168.10.100.
- Test the system: a screenshot walkthrough of the Async Core Test notebook
  and the expected ALL PASS summary.

### Changed

- Connect to the car is renamed Prepare the car.

## [0.2.0] - 2026-08-11 (#3)

### Added

- Prepare the car: a You'll need list, battery and antenna placement photos,
  and a power-switch-off first step for the battery.

### Changed

- Install the driver rebuilt: the page renders the neoracer-installer
  repository's README, so the README is the single source of truth.

## [0.1.0] - 2026-08-09 (#2)

### Changed

- The Setup section redone after walking the entire setup process from
  scratch: Unbox gains sidepod and allen key cards and marks which
  accessories are extras; Charge & power labels the charger's voltage and
  current readings; Connect to the car becomes a clickable timeline with the
  router first and a realistic 30 minute estimate.

### Removed

- The First program page. Setup now ends at Install the driver.

## [0.0.1] - 2026-06-12

### Added

- The NeoRacer customer documentation, first published as public source under
  GPLv3: Setup, Hardware, Software, API Reference, Reference, and Legal,
  with the interactive 3D robot model page, the docs home with the pit-lane
  navigation, and the reassembly photo guide.
- The ROS 2 pages aligned with neoracer_ros2_driver 0.1.0: the real topic
  contract, node graph, services, and commands (#1).
