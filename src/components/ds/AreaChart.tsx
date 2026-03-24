"use client";

interface DataPoint {
  label: string;
  value: number;
}

interface AreaChartProps {
  data:      DataPoint[];
  height?:   number;
  color?:    string;
  gridLines?:number;
}

export function AreaChart({ data, height = 180, color = "#003057", gridLines = 4 }: AreaChartProps) {
  if (!data.length) return null;

  const padL = 48, padR = 16, padT = 12, padB = 32;
  const values = data.map((d) => d.value);
  const min    = Math.min(...values) * 0.98;
  const max    = Math.max(...values) * 1.02;
  const range  = max - min || 1;

  const toX = (i: number, w: number) => padL + (i / (data.length - 1)) * (w - padL - padR);
  const toY = (v: number, h: number) => padT + (h - padT - padB) - ((v - min) / range) * (h - padT - padB);

  const fmt = (v: number) => v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : v >= 1_000 ? `$${(v / 1_000).toFixed(0)}K` : `$${v}`;

  return (
    <svg width="100%" height={height} viewBox={`0 0 600 ${height}`} preserveAspectRatio="none" className="overflow-visible">
      {/* Grid lines */}
      {Array.from({ length: gridLines + 1 }, (_, i) => {
        const v = min + (range * i) / gridLines;
        const y = toY(v, height);
        return (
          <g key={i}>
            <line x1={padL} x2={600 - padR} y1={y} y2={y} stroke="#E6E6E6" strokeWidth={1} strokeDasharray="3 3" />
            <text x={padL - 6} y={y + 4} textAnchor="end" style={{ fontSize: 10, fill: "#B3B3B3" }}>{fmt(v)}</text>
          </g>
        );
      })}

      {/* Area fill */}
      <path
        d={[
          `M ${toX(0, 600)} ${toY(values[0], height)}`,
          ...values.slice(1).map((v, i) => `L ${toX(i + 1, 600)} ${toY(v, height)}`),
          `L ${toX(data.length - 1, 600)} ${height - padB}`,
          `L ${toX(0, 600)} ${height - padB} Z`,
        ].join(" ")}
        fill={color}
        fillOpacity={0.08}
      />

      {/* Line */}
      <path
        d={[
          `M ${toX(0, 600)} ${toY(values[0], height)}`,
          ...values.slice(1).map((v, i) => `L ${toX(i + 1, 600)} ${toY(v, height)}`),
        ].join(" ")}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* X-axis labels */}
      {data.map((d, i) => (
        i % Math.ceil(data.length / 8) === 0 && (
          <text key={i} x={toX(i, 600)} y={height - 6} textAnchor="middle" style={{ fontSize: 10, fill: "#B3B3B3" }}>
            {d.label}
          </text>
        )
      ))}

      {/* Dots on last point */}
      <circle
        cx={toX(data.length - 1, 600)}
        cy={toY(values[values.length - 1], height)}
        r={4}
        fill={color}
        stroke="white"
        strokeWidth={2}
      />
    </svg>
  );
}
