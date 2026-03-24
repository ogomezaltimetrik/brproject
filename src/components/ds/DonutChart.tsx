"use client";

interface Slice {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  slices:      Slice[];
  size?:       number;
  thickness?:  number;
  centerLabel?: string;
  centerSub?:  string;
}

export function DonutChart({ slices, size = 160, thickness = 28, centerLabel, centerSub }: DonutChartProps) {
  const r     = (size - thickness) / 2;
  const cx    = size / 2;
  const cy    = size / 2;
  const circ  = 2 * Math.PI * r;
  const total = slices.reduce((s, d) => s + d.value, 0);

  let offset = 0;
  const arcs = slices.map((s) => {
    const dash   = (s.value / total) * circ;
    const gap    = circ - dash;
    const rotate = (offset / total) * 360 - 90;
    offset += s.value;
    return { ...s, dash, gap, rotate };
  });

  return (
    <div className="flex items-center gap-6">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0">
        {arcs.map((arc, i) => (
          <circle
            key={i}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={arc.color}
            strokeWidth={thickness}
            strokeDasharray={`${arc.dash} ${arc.gap}`}
            strokeDashoffset={0}
            transform={`rotate(${arc.rotate}, ${cx}, ${cy})`}
            strokeLinecap="butt"
          />
        ))}
        {centerLabel && (
          <>
            <text x={cx} y={cy - 6} textAnchor="middle" className="text-sm font-bold fill-[#1A1A1A]" style={{ fontSize: 16, fontWeight: 700, fill: "#1A1A1A" }}>
              {centerLabel}
            </text>
            {centerSub && (
              <text x={cx} y={cy + 14} textAnchor="middle" style={{ fontSize: 11, fill: "#808080" }}>
                {centerSub}
              </text>
            )}
          </>
        )}
      </svg>
      <ul className="flex flex-col gap-2">
        {slices.map((s) => (
          <li key={s.label} className="flex items-center gap-2 text-sm">
            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: s.color }} />
            <span className="text-[#333333]">{s.label}</span>
            <span className="ml-auto font-semibold text-[#1A1A1A] pl-4">{((s.value / total) * 100).toFixed(0)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
