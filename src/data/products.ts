import alwaysHereUrl from "../assets/always-here.jpg";
import inessaUrl from "../assets/inessa.jpg";
import prolinkStageUrl from "../assets/prolink-stage.jpg";
import spaceprintUrl from "../assets/spaceprint.jpg";
import { resolveAssetUrl } from "./assets";

export type ProductStatus = "available" | "coming-soon";
export type ProductCategory = "instruments" | "stage" | "cloud";

const INESSA_IMG = resolveAssetUrl(inessaUrl);
const SPACEPRINT_IMG = resolveAssetUrl(spaceprintUrl);
const PROLINK_STAGE_IMG = resolveAssetUrl(prolinkStageUrl);
const ALWAYS_HERE_IMG = resolveAssetUrl(alwaysHereUrl);

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductHighlight {
  code: string;
  title: string;
  detail: string;
}

export interface Product {
  slug: string;
  index: string;
  name: string;
  subtitle: string;
  tagline: string;
  summary: string;
  category: ProductCategory;
  categoryLabel: string;
  status: ProductStatus;
  accent: "orange" | "teal" | "ink";
  /** One-time or monthly price in USD (null while coming soon or TBD) */
  priceUsd: number | null;
  billingLabel: string;
  version: string;
  image: string;
  imageAlt: string;
  viewportHeader: string;
  viewportFooter: string;
  tags: string[];
  formats: string[];
  /** Live interactive demo URL if available */
  demoUrl?: string;
  demoLabel?: string;
  /** Secondary platform store link (e.g. Apple App Store for Spaceprint iPad) */
  externalStoreLabel?: string;
  externalStoreNote?: string;
  /**
   * Paste the Polar Checkout Link here once created in Polar Dashboard.
   * While empty on an available product, clicking Buy opens the interactive
   * Polar Sandbox Preview drawer so you can dial in the exact buyer flow.
   */
  polarCheckoutUrl?: string;
  included: string[];
  requirements: ProductSpec[];
  highlights: ProductHighlight[];
}

export const PRODUCTS: Product[] = [
  {
    slug: "inessa",
    index: "01",
    name: "Inessa",
    subtitle: "Harmonic Workstation // VST3",
    tagline: "Deterministic O(1) functional-harmony MIDI superengine & 3D harmonic manifold.",
    summary:
      "Playable functional harmony engineered in pure C++20 for zero-allocation DAW performance. Explore 16 precomputed harmonic contours in a live 3D corridor, modulate six independent step/bar clocks via a 16-glyph matrix, audition on a 25-zone Yamaha C5 Salamander Grand, and drive external synths over 6-channel MIDI.",
    category: "instruments",
    categoryLabel: "INSTRUMENT",
    status: "available",
    accent: "orange",
    priceUsd: 49,
    billingLabel: "ONE-TIME",
    version: "v1.0",
    image: INESSA_IMG,
    imageAlt:
      "Inessa Harmonic Workstation interface showing the 3D harmonic corridor, 16-glyph modulation matrix, and real-time voice-leading engine",
    viewportHeader: "INESSA // HARMONIC WORKSTATION — C++20 VST3",
    viewportFooter: "O(1) ENGINE · 25-ZONE SALAMANDER · 16-GLYPH MATRIX · MIDI CH 1–6",
    tags: ["VST3", "C++20 O(1)", "MIDI CH 1–6"],
    formats: ["VST3 (64-bit)", "macOS 13+ (Apple Silicon)", "Interactive Web Demo"],
    demoUrl: "https://dominicknola.github.io/inessa-harmonic-workstation/",
    demoLabel: "TRY LIVE WEB DEMO",
    polarCheckoutUrl: "",
    included: [
      "Inessa Workstation VST3 plugin installer (C++20 native engine)",
      "25-zone Yamaha C5 Salamander Grand bank (Concert & Studio Felt modes)",
      "6-channel MIDI output router + 5-track Format-1 .mid exporter",
      "Personal license key (activate on up to 3 studio machines)",
      "All v1.x updates delivered automatically via Polar Customer Portal",
    ],
    requirements: [
      { label: "FORMAT", value: "VST3 (64-bit)" },
      { label: "ENGINE", value: "Pure C++20 L1-Cache POD, O(1) Runtime" },
      { label: "HOST DAWS", value: "Ableton Live, Logic (via wrapper), Reaper, Bitwig, FL Studio" },
      { label: "OS SUPPORT", value: "macOS 13+ (Apple Silicon native)" },
      { label: "DELIVERY", value: "Instant download + license key via Polar" },
    ],
    highlights: [
      {
        code: "01 // ENGINE",
        title: "Strict O(1) Harmonic Execution",
        detail:
          "Zero graph searches or solver loops during playback. Every contour, voice-leading transition, and arpeggio trajectory indexes precomputed lookup tables with zero heap allocation.",
      },
      {
        code: "02 // MANIFOLD",
        title: "3D Harmonic Corridor + Piano Roll",
        detail:
          "Real-time perspective projection of 16 Z-slices with Tunnel, Iso Orbit, and Chase cameras alongside a C1–C5 piano roll and live Interval-Class Vector (ICV) audit.",
      },
      {
        code: "03 // MATRIX",
        title: "16-Glyph Modulation Matrix",
        detail:
          "Independent step and bar clocks for Chords, Arp, Dissonance, Spread, Cadence, and Duration with explicit undoable Touch-to-Touch routing.",
      },
      {
        code: "04 // AUDIO & MIDI",
        title: "Salamander C5 + Tight MIDI Out",
        detail:
          "Boot-preloaded 25-zone Yamaha C5 Grand with first-zero-crossing sample trimming paired with sample-locked MIDI output across Channels 1–6 and Format-1 .mid export.",
      },
    ],
  },
  {
    slug: "spaceprint",
    index: "02",
    name: "Spaceprint",
    subtitle: "iPad IR Field Recorder & Ableton M4L",
    tagline: "Capture real architectural spaces and beam 24-bit stereo IRs straight into Ableton Live 12.",
    summary:
      "Tactile acoustic impulse response recorder built for bright outdoor light and real-world urban noise. Capture sweeps on iPad or Roland R-05 with 3x median noise rejection, audition dry stems on headphones right on location, and beam 24-bit stereo .wav impulse responses over LAN straight into the Max for Live convolution receiver.",
    category: "instruments",
    categoryLabel: "STUDIO / PREP",
    status: "coming-soon",
    accent: "teal",
    priceUsd: null,
    billingLabel: "COMING SOON",
    version: "PRE-RELEASE",
    image: SPACEPRINT_IMG,
    imageAlt:
      "Spaceprint tactile hardware light interface showing acoustic RT60 impulse response waveform and Schroeder decay curve",
    viewportHeader: "SPACEPRINT // ACOUSTIC IR CAPTURE & M4L RECEIVER",
    viewportFooter: "48KHZ / 24-BIT · 3X MEDIAN NOISE REJECT · ABLETON LIVE 12 M4L",
    tags: ["IPAD / IOS", "ABLETON M4L", "24-BIT IR"],
    formats: ["iPad App (Apple App Store)", "Ableton Live 12 Max for Live (.amxd)"],
    demoUrl: "https://dominicknola.github.io/spaceprint/",
    demoLabel: "OPEN INTERACTIVE PREVIEW",
    externalStoreLabel: "Apple App Store (iPad) + Polar (Max for Live Receiver)",
    externalStoreNote: "iPad app launches on the Apple App Store; the Ableton M4L receiver downloads here.",
    included: [
      "Spaceprint Receiver.amxd for Ableton Live 12 (Max for Live)",
      "Zero-dependency Node for Max LAN receiver (Bonjour _spaceprint._tcp)",
      "Automatic saving into Ableton User Library + instant hot-load",
      "Companion iPad app link on the Apple App Store",
    ],
    requirements: [
      { label: "DESKTOP", value: "Ableton Live 12 Suite (or Standard + Max for Live)" },
      { label: "MOBILE", value: "iPadOS 17+ (optional Roland R-05 split-device import)" },
      { label: "AUDIO SPEC", value: "48 kHz / 24-bit Stereo WAV deconvolution (vDSP FFT)" },
      { label: "SYNC", value: "Local Wi-Fi LAN only — zero iCloud or subscription required" },
    ],
    highlights: [
      {
        code: "01 // CAPTURE",
        title: "Sweep, R-05 Split & Transient Modes",
        detail:
          "Farina logarithmic sine sweeps, dual-pilot clock-drift-corrected Roland R-05 SD imports, and stealth transient mode for balloon pops or claves.",
      },
      {
        code: "02 // CLEANUP",
        title: "3x Median Urban Noise Rejection",
        detail:
          "Records three sweeps back-to-back and takes the sample-wise median across deconvolved takes — stripping out passing cars, voices, and sirens.",
      },
      {
        code: "03 // AUDITION",
        title: "Instant On-Site Headphone Preview",
        detail:
          "Convolve built-in dry Snare, Synth, or Vocal stimuli with the room you just captured before leaving the courtyard, stairwell, or warehouse.",
      },
      {
        code: "04 // ABLETON",
        title: "One-Tap LAN Beam to Live 12",
        detail:
          "Beams 24-bit IRs straight into Ableton's User Library and hot-loads into HISSTools multiconvolve~ with matching tactile light UI controls.",
      },
    ],
  },
  {
    slug: "prolink-stage",
    index: "03",
    name: "Prolink Stage",
    subtitle: "Pro DJ Link 2-Deck VJ & Projection Mapper",
    tagline: "Hands-off, phrase-locked stage visuals driven directly by Pioneer CDJ-3000 & DJS-1000 telemetry.",
    summary:
      "Lightweight macOS 2-deck video mixer, RMX & Beat GPU Stage FX rack, Set Cue Crate, and 60fps WebGL2 4-corner projection mapper engineered for Apple Silicon. Listens natively to Pro DJ Link over Ethernet to lock visuals within 8 ms and crossfade cleanly on Master deck handoffs.",
    category: "stage",
    categoryLabel: "STAGE / VJ",
    status: "coming-soon",
    accent: "ink",
    priceUsd: null,
    billingLabel: "COMING SOON",
    version: "PRE-RELEASE",
    image: PROLINK_STAGE_IMG,
    imageAlt:
      "Prolink Stage live 2-deck video mixer, Pro DJ Link telemetry deck monitors, and WebGL2 projection controls",
    viewportHeader: "PROLINK STAGE // PRO DJ LINK 2-DECK VIDEO ENGINE",
    viewportFooter: "CDJ-3000 / DJS-1000 · WEBGL2 60FPS · 4-CORNER HOMOGRAPHY · MACOS",
    tags: ["MACOS", "PRO DJ LINK", "WEBGL2"],
    formats: ["macOS Desktop App (Apple Silicon)", "iPad LAN Control HUD"],
    demoUrl: "https://dominicknola.github.io/prolink-stage/",
    demoLabel: "OPEN WEB PREVIEW",
    included: [
      "Prolink Stage macOS application bundle (Apple Silicon optimized)",
      "Single-pass WebGL2 4-corner projective homography surface mapper",
      "RMX & Beat GPU Stage FX Rack (8 shader FX + 4/8-bar auto-build risers)",
      "Wireless iPad booth remote HUD + borderless HDMI /projector output",
    ],
    requirements: [
      { label: "OS", value: "macOS 13+ (Apple Silicon M1/M2/M3/M4)" },
      { label: "HARDWARE", value: "Pioneer CDJ-3000 / DJS-1000 via Ethernet (or standalone 2-deck mode)" },
      { label: "VIDEO", value: "Hardware-decoded .mp4 with optional .json timeline cue sidecars" },
      { label: "FAIL-SAFE", value: "Never-Go-Black automatic loop hold on link disconnect" },
    ],
    highlights: [
      {
        code: "01 // TELEMETRY",
        title: "Native Pro DJ Link UDP Sync",
        detail:
          "Listens directly on ports 50000–50002 with a built-in Virtual CDJ announcer — tracking BPM, pitch %, Bar:Beat, and Master handoffs with zero extra boxes.",
      },
      {
        code: "02 // GPU FX",
        title: "Single-Pass WebGL2 Stage FX Rack",
        detail:
          "Four Build-Up FX and four Impact/Atmosphere shaders controlled via an X-Y touch pad, beat-synced 4/8-bar auto-risers, and an instant RMX Drop/Kill paddle.",
      },
      {
        code: "03 // MAPPING",
        title: "True 3x3 Projective Homography",
        detail:
          "4-corner projection surface mapper with zero diagonal crease, zero spill outside your quad, soundcheck alignment grid, and saveable Venue Presets.",
      },
      {
        code: "04 // BOOTH",
        title: "Dual-Screen Mac + iPad Remote",
        detail:
          "Run the Control HUD on a booth display or wirelessly on an iPad while /projector drives clean 60fps fullscreen video out over HDMI.",
      },
    ],
  },
  {
    slug: "always-here",
    index: "04",
    name: "Always Here",
    subtitle: "Cloud Companion // Cloudflare Edge",
    tagline: "Always-on cloud-synced personal presence and companion software built on Cloudflare Workers.",
    summary:
      "Currently in active development on Cloudflare's global edge network. Designed for low-latency reliability, clean state continuity across devices, and frictionless billing through Polar — details, live pricing, and early access opening once core verification wraps.",
    category: "cloud",
    categoryLabel: "CLOUD APP",
    status: "coming-soon",
    accent: "teal",
    priceUsd: null,
    billingLabel: "IN DEVELOPMENT",
    version: "CLOUD // EDGE",
    image: ALWAYS_HERE_IMG,
    imageAlt:
      "Always Here cloud companion interface concept showing edge sync state, presence timeline, and acoustic energy waveform",
    viewportHeader: "ALWAYS HERE // CLOUDFLARE EDGE COMPANION",
    viewportFooter: "CLOUDFLARE WORKERS · EDGE SYNCED · POLAR BILLING · EARLY ACCESS SOON",
    tags: ["CLOUD", "CLOUDFLARE", "SUBSCRIPTION"],
    formats: ["Web App (Cloudflare Edge)", "Cross-Device Cloud Sync"],
    included: [
      "Global low-latency cloud access hosted on Cloudflare",
      "Cross-device real-time sync and persistent session continuity",
      "Self-serve plan management and invoicing via Polar Customer Portal",
      "Direct support from Dominick Licciardi",
    ],
    requirements: [
      { label: "PLATFORM", value: "Modern desktop & mobile browsers (zero install)" },
      { label: "BACKEND", value: "Cloudflare Workers & Edge Storage" },
      { label: "BILLING", value: "Polar Merchant of Record (global tax & VAT handled)" },
      { label: "RELEASE", value: "In active build — launching after initial verification" },
    ],
    highlights: [
      {
        code: "01 // EDGE",
        title: "Cloudflare-Native Architecture",
        detail:
          "Built from the ground up on Cloudflare Workers for instant global edge response times and dependable always-on availability.",
      },
      {
        code: "02 // CONTINUITY",
        title: "Seamless Cross-Device State",
        detail:
          "Pick up right where you left off across studio, desk, and mobile with unified account sync and clean session history.",
      },
      {
        code: "03 // BILLING",
        title: "Simple Polar Subscriptions",
        detail:
          "Transparent pricing with instant webhook provisioning, one-click cancellation, and automated global VAT/sales tax receipts.",
      },
      {
        code: "04 // CRAFT",
        title: "Zero-Bloat Industrial Interface",
        detail:
          "Engineered with the same calm, legible, distraction-free hardware aesthetic as the rest of the DL catalog.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getFlagshipProduct(): Product {
  return PRODUCTS.find((p) => p.status === "available") ?? PRODUCTS[0];
}
