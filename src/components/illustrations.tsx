// Flat, SVG-style component illustrations. The brief forbids generic icon
// libraries, so every product shot on the marketing pages is drawn here.
// Each drawing is a two-tone silhouette: `body` for the plastic/PCB,
// `detail` for cut-outs and panels, `soft` for headers, pins and cables.

type Props = {
  className?: string;
  body?: string;
  detail?: string;
  soft?: string;
};

const INK = "#3B4A3C";
const PAPER = "#EDF5E8";
const SAGE = "#8FB08A";

const frame = (className?: string) => ({
  viewBox: "0 0 64 64",
  fill: "none",
  role: "presentation",
  "aria-hidden": true,
  className,
});

export function ArduinoBoard({ className, body = INK, detail = PAPER, soft = SAGE }: Props) {
  return (
    <svg {...frame(className)}>
      <rect x="4" y="27" width="9" height="11" rx="1.5" fill={body} />
      <rect x="11" y="24" width="9" height="10" rx="2" fill={body} />
      <rect x="14" y="21" width="46" height="22" rx="2.5" fill={body} />
      <rect x="20" y="17" width="34" height="4" rx="1.5" fill={soft} />
      <rect x="20" y="43" width="34" height="4" rx="1.5" fill={soft} />
      <rect x="33" y="27" width="15" height="11" rx="1.5" fill={detail} />
      <rect x="25" y="28" width="5" height="5" rx="2.5" fill={detail} />
      <circle cx="23" cy="38" r="2" fill={detail} />
      <rect x="50" y="27" width="6" height="3" rx="1" fill={detail} />
      <rect x="50" y="33" width="6" height="3" rx="1" fill={detail} />
    </svg>
  );
}

export function LcdDisplay({ className, body = INK, detail = PAPER, soft = SAGE }: Props) {
  return (
    <svg {...frame(className)}>
      <rect x="6" y="14" width="52" height="36" rx="3" fill={body} />
      <rect x="11" y="19" width="42" height="21" rx="1.5" fill={detail} />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} fill={body}>
          <rect x={13.5 + i * 5} y="23" width="3.4" height="3.4" rx="0.6" opacity="0.6" />
          <rect x={13.5 + i * 5} y="31.5" width="3.4" height="3.4" rx="0.6" opacity="0.4" />
        </g>
      ))}
      <rect x="13" y="52" width="38" height="4" rx="1.5" fill={soft} />
    </svg>
  );
}

export function UltrasonicSensor({ className, body = INK, detail = PAPER, soft = SAGE }: Props) {
  return (
    <svg {...frame(className)}>
      <rect x="8" y="21" width="48" height="22" rx="2.5" fill={body} />
      <circle cx="19" cy="32" r="8" fill={body} />
      <circle cx="19" cy="32" r="4.6" fill={detail} />
      <circle cx="45" cy="32" r="8" fill={body} />
      <circle cx="45" cy="32" r="4.6" fill={detail} />
      <rect x="29" y="28" width="6" height="8" rx="1" fill={detail} />
      <rect x="27" y="43" width="10" height="4" rx="1.5" fill={soft} />
    </svg>
  );
}

export function ServoMotor({ className, body = INK, detail = PAPER, soft = SAGE }: Props) {
  return (
    <svg {...frame(className)}>
      <rect x="9" y="24" width="30" height="20" rx="2.5" fill={body} />
      <rect x="14" y="20" width="20" height="5" rx="2" fill={body} />
      <rect x="15" y="29" width="18" height="9" rx="1.5" fill={detail} />
      <rect x="39" y="31" width="8" height="6" rx="1.5" fill={soft} />
      <circle cx="53" cy="34" r="6.5" fill={body} />
      <rect x="48" y="32.5" width="11" height="3" rx="1.5" fill={body} />
      <rect x="6" y="44" width="36" height="4" rx="1.5" fill={soft} />
    </svg>
  );
}

export function SoilMoistureSensor({ className, body = INK, detail = PAPER, soft = SAGE }: Props) {
  return (
    <svg {...frame(className)}>
      <rect x="24" y="8" width="16" height="5" rx="1.5" fill={soft} />
      <rect x="19" y="13" width="26" height="19" rx="2.5" fill={body} />
      <rect x="25" y="18" width="14" height="9" rx="1.5" fill={detail} />
      <rect x="29" y="32" width="6" height="9" fill={body} />
      <rect x="25" y="40" width="4.5" height="15" rx="2.2" fill={body} />
      <rect x="34.5" y="40" width="4.5" height="15" rx="2.2" fill={body} />
    </svg>
  );
}

export function PirSensor({ className, body = INK, detail = PAPER, soft = SAGE }: Props) {
  return (
    <svg {...frame(className)}>
      <path d="M22 28a10 10 0 0 1 20 0z" fill={body} />
      <path d="M26.5 27a5.5 5.5 0 0 1 11 0z" fill={detail} />
      <circle cx="32" cy="22.5" r="2" fill={body} />
      <rect x="8" y="28" width="48" height="20" rx="2.5" fill={body} />
      <rect x="22" y="33" width="20" height="10" rx="1.5" fill={detail} />
      <rect x="20" y="48" width="24" height="5" rx="1.5" fill={soft} />
    </svg>
  );
}

/** Breadboard, jumper leads and a multimeter — stands in for the drawer photo. */
export function Workbench({ className, body = INK, detail = PAPER, soft = SAGE }: Props) {
  return (
    <svg {...frame(className)}>
      <rect x="3" y="20" width="44" height="26" rx="3" fill={body} />
      <rect x="7" y="31" width="36" height="3" rx="1.5" fill={detail} />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} fill={detail} opacity="0.75">
          <rect x={8.5 + i * 4} y="25.5" width="2" height="2" rx="0.5" />
          <rect x={8.5 + i * 4} y="37.5" width="2" height="2" rx="0.5" />
        </g>
      ))}
      <path d="M12 26c6-6 14-6 20 0" stroke={soft} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 38c5-5 11-5 16 0" stroke={soft} strokeWidth="2.5" strokeLinecap="round" />
      <rect x="48" y="24" width="13" height="22" rx="2.5" fill={body} />
      <rect x="50.5" y="27" width="8" height="6" rx="1" fill={detail} />
      <circle cx="54.5" cy="39" r="3" fill={soft} />
    </svg>
  );
}
