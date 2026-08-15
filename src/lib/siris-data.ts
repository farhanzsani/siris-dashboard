/**
 * SIRIS mock dataset.
 * Every value here is SIMULATED demonstration data for a research prototype.
 * Nothing in this file represents real field measurements.
 */

export const SYSTEM = {
  unit: "SIRIS-01",
  mission: "MISSION #024",
  modelVersion: "SIRIS-AI v0.1-DEMO",
  mode: "DEMO MODE",
};

export const DETECTION_CLASSES = [
  { label: "Coral", confidence: 97 },
  { label: "Biorock", confidence: 89 },
  { label: "Ghost Gear", confidence: 94 },
  { label: "Marine Debris", confidence: 91 },
  { label: "Biorock Cable", confidence: 93 },
] as const;

export const IMPACT_STATS = [
  { label: "Marine Debris Removed", value: 103, unit: "items" },
  { label: "Ghost Gear Removed", value: 39, unit: "items" },
  { label: "Reef Sites Monitored", value: 24, unit: "sites" },
  { label: "Missions Completed", value: 7, unit: "missions" },
  { label: "Verified Interventions", value: 103, unit: "events" },
] as const;

export const DEBRIS_STATS = [
  { label: "Total Detected", value: 135 },
  { label: "Total Removed", value: 103 },
  { label: "Ghost Gear Removed", value: 39 },
  { label: "Remaining Targets", value: 32 },
] as const;

export const DEBRIS_CATEGORIES = [
  { name: "Ghost Net", detected: 45, removed: 39 },
  { name: "Fishing Line", detected: 29, removed: 22 },
  { name: "Plastic Debris", detected: 34, removed: 26 },
  { name: "Metal Debris", detected: 15, removed: 10 },
  { name: "Other", detected: 12, removed: 6 },
] as const;

export type SiteKind = "reef" | "biorock" | "debris" | "ghost";
export type Status = "NORMAL" | "WARNING" | "CRITICAL";

export type MapSite = {
  id: string;
  name: string;
  kind: SiteKind;
  /** Generalized/aggregated coordinates in a normalized 0-100 map space. */
  x: number;
  y: number;
  status: Status;
  summary: string;
};

export const MAP_SITES: MapSite[] = [
  { id: "R-01", name: "Raja Ampat Sector A", kind: "reef", x: 74, y: 34, status: "NORMAL", summary: "Reef coverage survey, aggregated grid" },
  { id: "R-02", name: "Raja Ampat Sector C", kind: "reef", x: 79, y: 41, status: "WARNING", summary: "Debris contact observed near reef edge" },
  { id: "R-03", name: "Wakatobi North", kind: "reef", x: 62, y: 58, status: "NORMAL", summary: "Routine monitoring cadence" },
  { id: "B-01", name: "Nusa Penida Biorock Array", kind: "biorock", x: 44, y: 66, status: "NORMAL", summary: "Structure and cable run nominal" },
  { id: "B-02", name: "Pemuteran Biorock Array", kind: "biorock", x: 37, y: 60, status: "WARNING", summary: "Partial cable abrasion indication" },
  { id: "B-03", name: "Gili Trawangan Array", kind: "biorock", x: 41, y: 72, status: "CRITICAL", summary: "Cable damage indication + debris contact" },
  { id: "D-01", name: "Debris Cluster 1", kind: "debris", x: 55, y: 47, status: "WARNING", summary: "Mixed plastic and metal debris field" },
  { id: "D-02", name: "Debris Cluster 2", kind: "debris", x: 68, y: 25, status: "NORMAL", summary: "Cleared in mission #021" },
  { id: "G-01", name: "Ghost Gear Zone A", kind: "ghost", x: 50, y: 31, status: "CRITICAL", summary: "Drifting net segments, high entanglement risk" },
  { id: "G-02", name: "Ghost Gear Zone B", kind: "ghost", x: 30, y: 45, status: "WARNING", summary: "Abandoned line, partial removal" },
];

export type DebrisTarget = {
  id: string;
  type: string;
  status: "Removed" | "Queued" | "In Progress";
  depth: string;
  confidence: number;
  intervention: "Verified" | "Pending" | "Scheduled";
  x: number;
  y: number;
  source: string;
};

export const DEBRIS_TARGETS: DebrisTarget[] = [
  { id: "G024", type: "Fishing Net", status: "Removed", depth: "14.2 m", confidence: 94, intervention: "Verified", x: 48, y: 32, source: "SIRIS-01 / Demo Mission" },
  { id: "G031", type: "Fishing Net", status: "Queued", depth: "18.7 m", confidence: 91, intervention: "Scheduled", x: 62, y: 40, source: "SIRIS-01 / Demo Mission" },
  { id: "P112", type: "Plastic Debris", status: "Removed", depth: "9.4 m", confidence: 88, intervention: "Verified", x: 39, y: 55, source: "SIRIS-01 / Demo Mission" },
  { id: "M048", type: "Metal Debris", status: "In Progress", depth: "21.0 m", confidence: 83, intervention: "Pending", x: 71, y: 61, source: "SIRIS-01 / Demo Mission" },
  { id: "L207", type: "Fishing Line", status: "Removed", depth: "11.8 m", confidence: 90, intervention: "Verified", x: 55, y: 70, source: "SIRIS-01 / Demo Mission" },
  { id: "O009", type: "Other", status: "Queued", depth: "16.3 m", confidence: 76, intervention: "Scheduled", x: 28, y: 38, source: "SIRIS-01 / Demo Mission" },
];

export const REEF_TREND = [
  { month: "Feb", coverage: 61, debris: 38 },
  { month: "Mar", coverage: 63, debris: 34 },
  { month: "Apr", coverage: 64, debris: 30 },
  { month: "May", coverage: 66, debris: 27 },
  { month: "Jun", coverage: 69, debris: 22 },
  { month: "Jul", coverage: 71, debris: 18 },
  { month: "Aug", coverage: 73, debris: 15 },
];

export const REMOVAL_TREND = [
  { month: "Feb", removed: 7, detected: 15 },
  { month: "Mar", removed: 11, detected: 18 },
  { month: "Apr", removed: 13, detected: 20 },
  { month: "May", removed: 17, detected: 22 },
  { month: "Jun", removed: 21, detected: 24 },
  { month: "Jul", removed: 16, detected: 19 },
  { month: "Aug", removed: 18, detected: 17 },
];

export const REEF_METRICS = [
  { label: "Reef Condition Index", value: "73 / 100", status: "NORMAL" as Status, note: "Composite of simulated survey passes" },
  { label: "Monitoring Coverage", value: "86%", status: "NORMAL" as Status, note: "Planned survey grid completed" },
  { label: "Detected Debris (Reef Zone)", value: "23 items", status: "WARNING" as Status, note: "Mostly line and plastic fragments" },
  { label: "Observed Changes", value: "+4 growth flags", status: "NORMAL" as Status, note: "Frame-to-frame comparison, demo model" },
];

export const BIOROCK_METRICS = [
  { label: "Structure Status", value: "Nominal", status: "NORMAL" as Status, note: "Frame geometry intact across 3 arrays" },
  { label: "Electrical Cable Condition", value: "Attention", status: "WARNING" as Status, note: "Abrasion indication on run B-02" },
  { label: "Visible Cable Damage", value: "1 segment", status: "CRITICAL" as Status, note: "Array B-03, operator review required" },
  { label: "Debris Contact", value: "2 points", status: "WARNING" as Status, note: "Net fragment resting on frame" },
  { label: "Biofouling Indication", value: "Moderate", status: "WARNING" as Status, note: "Visual indication only, not quantified" },
];

export const BIOROCK_HISTORY = [
  { date: "2026-08-12", event: "Cable run B-03 flagged for damage indication", status: "CRITICAL" as Status },
  { date: "2026-08-04", event: "Net fragment removed from array B-02 frame", status: "NORMAL" as Status },
  { date: "2026-07-21", event: "Biofouling indication increased on array B-01", status: "WARNING" as Status },
  { date: "2026-07-02", event: "Full structural survey completed, all arrays", status: "NORMAL" as Status },
];

export const TELEMETRY_BASE = {
  depth: 12.4,
  battery: 78,
  heading: 124,
  missionSeconds: 5072,
  connection: "STABLE",
  inferenceFps: 12,
  basketCapacity: 64,
};

export const AI_DETECTIONS = [
  { label: "GHOST GEAR", confidence: 94, distance: "2.3 m", tone: "critical" as const, box: { x: 16, y: 28, w: 38, h: 40 } },
  { label: "BIOROCK CABLE", confidence: 93, distance: "1.1 m", tone: "warning" as const, box: { x: 58, y: 55, w: 30, h: 20 } },
  { label: "CORAL", confidence: 97, distance: "3.6 m", tone: "primary" as const, box: { x: 62, y: 20, w: 26, h: 24 } },
];

export const MISSIONS = [
  { id: "MISSION #024", location: "Raja Ampat", duration: "02:14:32", detected: 23, removed: 18, ghost: 8, verification: "Verified", status: "Completed" },
  { id: "MISSION #023", location: "Nusa Penida", duration: "01:48:10", detected: 19, removed: 14, ghost: 5, verification: "Verified", status: "Completed" },
  { id: "MISSION #022", location: "Pemuteran", duration: "02:31:04", detected: 27, removed: 21, ghost: 9, verification: "Partial", status: "Completed" },
  { id: "MISSION #021", location: "Wakatobi", duration: "01:12:47", detected: 11, removed: 11, ghost: 3, verification: "Verified", status: "Completed" },
  { id: "MISSION #020", location: "Gili Trawangan", duration: "02:02:19", detected: 22, removed: 15, ghost: 7, verification: "Verified", status: "Completed" },
  { id: "MISSION #019", location: "Raja Ampat", duration: "00:54:33", detected: 8, removed: 4, ghost: 1, verification: "Pending", status: "Aborted" },
  { id: "MISSION #018", location: "Nusa Penida", duration: "02:20:58", detected: 25, removed: 20, ghost: 6, verification: "Verified", status: "Completed" },
];

export const AUDIT_TIMELINE = [
  { time: "14:32:18", event: "AI DETECTION", detail: "Ghost gear candidate, confidence 94%", actor: "siris-ai" },
  { time: "14:32:24", event: "OPERATOR REVIEW", detail: "Frame review opened by operator", actor: "operator" },
  { time: "14:32:31", event: "INTERVENTION APPROVED", detail: "Human-in-the-loop authorization recorded", actor: "operator" },
  { time: "14:33:04", event: "GRIPPER ACTIVATED", detail: "Manipulator engaged, grasp sequence", actor: "siris-01" },
  { time: "14:33:42", event: "REMOVAL VERIFIED", detail: "Post-intervention frame comparison passed", actor: "siris-ai" },
];

export const DATASET = [
  { label: "Total Images", value: 24582 },
  { label: "Annotated", value: 21431 },
  { label: "Unlabeled", value: 3151 },
];

export const AI_MODEL = [
  { label: "Model Status", value: "Active" },
  { label: "Model Version", value: SYSTEM.modelVersion },
  { label: "Inference", value: "12 FPS" },
  { label: "Average Latency", value: "84 ms (demo)" },
];

export const CLASS_BALANCE = [
  { name: "Coral", value: 7420 },
  { name: "Biorock", value: 3980 },
  { name: "Marine Debris", value: 5210 },
  { name: "Ghost Gear", value: 3105 },
  { name: "Biorock Cable", value: 1716 },
];

export const INFERENCE_TREND = [
  { t: "t-6", fps: 11.2, latency: 92 },
  { t: "t-5", fps: 11.8, latency: 88 },
  { t: "t-4", fps: 12.4, latency: 84 },
  { t: "t-3", fps: 12.1, latency: 86 },
  { t: "t-2", fps: 12.6, latency: 81 },
  { t: "t-1", fps: 12.0, latency: 85 },
  { t: "now", fps: 12.3, latency: 84 },
];

export const SECURITY_CORE = [
  { title: "Authentication", detail: "Role-based access", state: "Active" },
  { title: "Access Control", detail: "Public / Researcher / Operator / Admin", state: "Enabled" },
  { title: "Secure Communication", detail: "Protected data transmission", state: "Protected" },
  { title: "Audit Trail", detail: "Mission actions and operator events", state: "Recording" },
  { title: "Data Segregation", detail: "Operational data vs public aggregated data", state: "Enforced" },
];

export const TECH_NODES = [
  { key: "ai", title: "AI Perception", tagline: "Underwater visual intelligence", detail: "Object detection, segmentation and condition assessment on subsea imagery, running at the edge and reviewed by an operator." },
  { key: "robotics", title: "Robotics", tagline: "ROV + thrusters + manipulator", detail: "Six-thruster inspection-class ROV with manipulator arm, gripper and a removable debris collection basket." },
  { key: "iot", title: "IoT", tagline: "Telemetry + mission data transmission", detail: "Sensor and mission telemetry streamed through an IoT gateway into the SIRIS data platform." },
  { key: "hitl", title: "Human-in-the-Loop", tagline: "AI recommendation + operator confirmation", detail: "The AI proposes; the operator decides. No autonomous intervention is performed in this prototype." },
  { key: "secure", title: "Secure Data", tagline: "Controlled access + protected communication", detail: "Role-based access, protected mission data and a secure communication architecture between robot, platform and portals." },
  { key: "impact", title: "Impact Analytics", tagline: "Monitoring + environmental statistics", detail: "Aggregated reef, Biorock and debris-removal statistics published to the public platform." },
];

export const PIPELINE = [
  "ROBOT",
  "SENSORS",
  "EDGE AI",
  "AI PERCEPTION",
  "OPERATOR",
  "INTERVENTION",
  "VERIFICATION",
  "IoT / DATA PLATFORM",
  "PUBLIC IMPACT",
];

export const NARRATIVE = ["SEE", "UNDERSTAND", "DECIDE", "INTERVENE", "VERIFY", "MEASURE IMPACT"];

export type Hotspot = {
  key: string;
  label: string;
  title: string;
  blurb: string;
  metrics?: { label: string; value: string }[];
  position: [number, number, number];
};

export const HOTSPOTS: Hotspot[] = [
  {
    key: "ai",
    label: "AI",
    title: "AI Perception",
    blurb:
      "Underwater visual intelligence for object detection, segmentation, and condition assessment.",
    metrics: DETECTION_CLASSES.map((c) => ({ label: c.label, value: `${c.confidence}%` })),
    position: [0.05, 1.5, 0.4],
  },
  {
    key: "robot",
    label: "ROBOT",
    title: "SIRIS ROV",
    blurb:
      "Inspection and intervention class ROV: waterproof electronics housing, six thrusters and a tethered power/data link.",
    metrics: [
      { label: "Thrusters", value: "6 vectored" },
      { label: "Housing", value: "Pressure rated (concept)" },
      { label: "Tether", value: "Power + data" },
    ],
    position: [-1.55, 0.55, 0.5],
  },
  {
    key: "sensors",
    label: "SENSORS",
    title: "Sensing Suite",
    blurb:
      "Camera, LED lighting, depth sensor and IMU modules provide the perception and navigation inputs.",
    metrics: [
      { label: "Depth", value: "12.4 m (sim)" },
      { label: "Heading", value: "124° (sim)" },
      { label: "Lighting", value: "2 × LED array" },
    ],
    position: [1.35, 0.85, 0.75],
  },
  {
    key: "manipulator",
    label: "MANIPULATOR",
    title: "Manipulator & Gripper",
    blurb:
      "Articulated arm with an underwater gripper transfers recovered debris into a removable collection basket.",
    metrics: [
      { label: "Basket capacity", value: "64% (sim)" },
      { label: "Control", value: "Operator authorized" },
    ],
    position: [1.05, -0.55, 1.1],
  },
  {
    key: "biorock",
    label: "BIOROCK",
    title: "Biorock Monitoring",
    blurb:
      "Structure geometry, electrical cable runs, debris contact and biofouling indications are logged each survey.",
    metrics: [
      { label: "Arrays monitored", value: "3" },
      { label: "Cable alerts", value: "1 segment" },
    ],
    position: [-2.9, -0.35, -1.4],
  },
  {
    key: "iot",
    label: "IoT",
    title: "IoT Telemetry",
    blurb:
      "Mission telemetry and event records are transmitted through an IoT gateway to the SIRIS data platform.",
    metrics: [
      { label: "Uplink", value: "Tethered gateway" },
      { label: "Cadence", value: "1 Hz (demo)" },
    ],
    position: [-0.4, 2.5, -0.6],
  },
  {
    key: "security",
    label: "SECURITY",
    title: "Secure Data Architecture",
    blurb:
      "Role-based access, protected mission data and separation between operational data and public aggregates.",
    metrics: [
      { label: "Roles", value: "Public / Researcher / Operator / Admin" },
      { label: "Audit", value: "Recording" },
    ],
    position: [2.6, 1.9, -1.2],
  },
];

export const INTERVENTION_STEPS = [
  "TARGET DETECTED",
  "APPROACH",
  "GRASP",
  "TRANSFER",
  "COLLECTION BASKET",
  "VERIFY REMOVAL",
];

export const HITL_FLOW = [
  "AI DETECTION",
  "CONDITION ASSESSMENT",
  "RISK / PRIORITY",
  "OPERATOR CONFIRMATION",
  "MOTION / MANIPULATOR CONTROL",
  "INTERVENTION",
  "POST-INTERVENTION VERIFICATION",
];
