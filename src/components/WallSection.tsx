// "What goes into a wall that lasts": a cutaway of a segmental retaining wall,
// numbered to match the list beside it. Drawn in SVG so it stays sharp and
// light; the words live in the list, as real text.

export const wallParts = [
  { title: "Cap", text: "Glued down to finish the top and shed water off the wall." },
  { title: "Segmental block", text: "Mostly Versa-Lok, stepped back a little each course so the wall leans into the hill." },
  { title: "Buried first course", text: "The wall starts below grade so the bottom can't kick out." },
  { title: "Leveling pad", text: "Compacted crushed stone, set dead level. Everything above it depends on this." },
  { title: "Drainage stone", text: "Clean stone behind the block, so water drains down instead of pushing on the wall." },
  { title: "Perforated drain pipe", text: "Collects that water at the base and carries it out to daylight." },
  { title: "Filter fabric", text: "Keeps soil from clogging the drainage stone, where the design calls for it." },
  { title: "Geogrid", text: "On engineered walls, layers tie the wall into the soil behind it, as the engineer specifies." },
] as const;

const COURSE = 34;
const DEPTH = 70;
const SETBACK = 4;
const COURSES = 7; // the bottom one buried
const GRADE_FRONT = 342;
const PAD_TOP = 372;

const courseX = (i: number) => 116 + SETBACK * i;
const courseTop = (i: number) => PAD_TOP - COURSE * (i + 1);

function Marker({ n, x, y, tx, ty }: { n: number; x: number; y: number; tx: number; ty: number }) {
  return (
    <g>
      <line x1={x} y1={y} x2={tx} y2={ty} stroke="#17191c" strokeWidth="1.25" />
      <circle cx={x} cy={y} r="3" fill="#17191c" />
      <rect x={tx - 13} y={ty - 13} width="26" height="26" fill="#17191c" />
      <text x={tx} y={ty + 5.5} textAnchor="middle" fontSize="15" fontWeight="700" fill="#f2b705" fontFamily="var(--font-display)">
        {n}
      </text>
    </g>
  );
}

export function WallSectionDrawing({ className = "" }: { className?: string }) {
  const top = courseTop(COURSES - 1);
  const stoneBack = (y: number) => {
    // The stone zone follows the wall's lean, about 12 in behind the block.
    const i = Math.max(0, Math.min(COURSES - 1, Math.floor((PAD_TOP - y) / COURSE)));
    return courseX(i) + DEPTH + 58;
  };
  const stoneTop = top + 30;
  const gridRows = [2, 4];

  return (
    <svg
      viewBox="0 78 640 344"
      className={className}
      role="img"
      aria-label="Cutaway of a segmental block retaining wall: cap, stepped block, buried first course, compacted leveling pad, drainage stone with a perforated drain pipe, filter fabric and geogrid tying the wall into the soil behind it."
    >
      <defs>
        <pattern id="stone" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#e4e1da" />
          <circle cx="3" cy="3" r="1.6" fill="#a9adb3" />
          <circle cx="8" cy="7.5" r="1.3" fill="#b9bcc1" />
        </pattern>
        <pattern id="gravel" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#cfcbc2" />
          <circle cx="2" cy="2" r="1.4" fill="#8f939a" />
          <circle cx="6" cy="6" r="1.4" fill="#8f939a" />
        </pattern>
        <pattern id="soil" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#d8cdb9" />
          <path d="M0 14 L14 0" stroke="#c7b99f" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Retained soil behind the wall, and the slope above it */}
      <path d={`M ${courseX(COURSES - 1)} ${top - 2} L 640 ${top - 34} L 640 430 L 0 430 L 0 ${GRADE_FRONT} L ${courseX(0)} ${GRADE_FRONT} Z`} fill="url(#soil)" />
      <path d={`M ${courseX(COURSES - 1) + DEPTH} ${top - 2} L 640 ${top - 34}`} stroke="#6f6a60" strokeWidth="2" fill="none" />

      {/* Drainage stone, 12 in behind the block, topped with soil */}
      <path
        d={`M ${courseX(0) + DEPTH} ${PAD_TOP} L ${stoneBack(PAD_TOP - 1)} ${PAD_TOP} ${Array.from({ length: COURSES }, (_, i) => `L ${courseX(i) + DEPTH + 58} ${courseTop(i)}`).join(" ")} L ${courseX(COURSES - 1) + DEPTH + 58} ${stoneTop} L ${courseX(COURSES - 1) + DEPTH} ${stoneTop} Z`}
        fill="url(#stone)"
      />
      {/* Filter fabric between the stone and the soil */}
      <path
        d={`M ${stoneBack(PAD_TOP - 1)} ${PAD_TOP} ${Array.from({ length: COURSES }, (_, i) => `L ${courseX(i) + DEPTH + 58} ${courseTop(i)}`).join(" ")} L ${courseX(COURSES - 1) + DEPTH + 58} ${stoneTop}`}
        stroke="#4b5058"
        strokeWidth="2"
        strokeDasharray="6 4"
        fill="none"
      />

      {/* Geogrid layers, reaching back into the soil */}
      {gridRows.map((row) => (
        <line key={row} x1={courseX(row) + 6} y1={courseTop(row - 1)} x2={600} y2={courseTop(row - 1) - 6} stroke="#d9a300" strokeWidth="3" strokeDasharray="10 3" />
      ))}

      {/* Leveling pad */}
      <rect x={courseX(0) - 16} y={PAD_TOP} width={DEPTH + 74} height={26} fill="url(#gravel)" stroke="#6f6a60" strokeWidth="1" />

      {/* Perforated drain pipe at the base of the stone */}
      <circle cx={courseX(0) + DEPTH + 30} cy={PAD_TOP - 14} r="11" fill="#f4f2ee" stroke="#17191c" strokeWidth="2" />
      {[0, 1, 2, 3].map((k) => (
        <circle key={k} cx={courseX(0) + DEPTH + 30 + 6 * Math.cos((k * Math.PI) / 2 + 0.6)} cy={PAD_TOP - 14 + 6 * Math.sin((k * Math.PI) / 2 + 0.6)} r="1.6" fill="#17191c" />
      ))}

      {/* Block courses, stepped back */}
      {Array.from({ length: COURSES }, (_, i) => (
        <rect key={i} x={courseX(i)} y={courseTop(i)} width={DEPTH} height={COURSE - 2} fill={i === 0 ? "#6c7178" : "#8a8f96"} stroke="#17191c" strokeWidth="1.5" />
      ))}
      {/* Cap */}
      <rect x={courseX(COURSES - 1) - 6} y={top - 16} width={DEPTH + 10} height={14} fill="#4b5058" stroke="#17191c" strokeWidth="1.5" />

      {/* Finished grade in front, over the buried course */}
      <line x1={0} y1={GRADE_FRONT} x2={courseX(0)} y2={GRADE_FRONT} stroke="#6f6a60" strokeWidth="2" />
      <text x={12} y={GRADE_FRONT - 8} fontSize="12" fill="#4b5058" fontFamily="var(--font-sans)">
        Finished grade
      </text>

      <Marker n={1} x={courseX(COURSES - 1) + 10} y={top - 9} tx={60} ty={top - 30} />
      <Marker n={2} x={courseX(3) + 10} y={courseTop(3) + 16} tx={60} ty={courseTop(3) + 16} />
      <Marker n={3} x={courseX(0) + 12} y={courseTop(0) + 22} tx={60} ty={300} />
      <Marker n={4} x={courseX(0) + 4} y={PAD_TOP + 13} tx={60} ty={PAD_TOP + 30} />
      <Marker n={5} x={courseX(4) + DEPTH + 30} y={courseTop(4) + 18} tx={330} ty={courseTop(4) - 6} />
      <Marker n={6} x={courseX(0) + DEPTH + 41} y={PAD_TOP - 14} tx={345} ty={PAD_TOP + 22} />
      <Marker n={7} x={courseX(5) + DEPTH + 58} y={courseTop(5) + 14} tx={390} ty={courseTop(6) - 4} />
      <Marker n={8} x={520} y={courseTop(3) - 4} tx={560} ty={courseTop(3) + 30} />
    </svg>
  );
}
