import React, { useId, useState } from 'react';

/** Stripe-grade smooth cubic sparkline with soft gradient fill and live terminal dot. */
export const Sparkline: React.FC<{
  values?: number[];
  color?: string;
  className?: string;
}> = ({
  values = [28, 34, 29, 41, 36, 48, 44, 57, 64],
  color = '#2F7A5B',
  className = 'h-7 w-20 sm:h-8 sm:w-24',
}) => {
  const uid = useId().replace(/:/g, '');
  const width = 112;
  const height = 34;
  const padX = 4;
  const padTop = 5;
  const padBottom = 4;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;

  const pts = values.map((v, i) => ({
    x: padX + (i / Math.max(values.length - 1, 1)) * plotW,
    y: padTop + plotH - ((v - min) / range) * plotH,
  }));

  // Catmull-Rom to cubic Bezier for genuinely smooth, natural financial-grade curves
  let linePath = `M ${pts[0].x.toFixed(2)},${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    linePath += ` C ${cp1x.toFixed(2)},${cp1y.toFixed(2)} ${cp2x.toFixed(2)},${cp2y.toFixed(2)} ${p2.x.toFixed(2)},${p2.y.toFixed(2)}`;
  }

  const last = pts[pts.length - 1];
  const areaPath = `${linePath} L ${last.x.toFixed(2)},${height} L ${pts[0].x.toFixed(2)},${height} Z`;
  const gradId = `spark-grad-${uid}`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.24" />
          <stop offset="75%" stopColor={color} stopOpacity="0.05" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Terminal highlight point */}
      <circle cx={last.x} cy={last.y} r="4.5" fill={color} opacity="0.18" />
      <circle cx={last.x} cy={last.y} r="2.3" fill={color} stroke="#FFFFFF" strokeWidth="1.1" />
    </svg>
  );
};

/** Interactive editorial area/line chart with smooth curves, hover crosshair, and dynamic callout pill. */
export const AreaLineChart: React.FC<{
  labels: string[];
  values: number[];
  yTicks: string[];
  maxVal: number;
  color?: string;
  calloutLabel?: string;
  valueFormatter?: (v: number) => string;
  height?: number;
}> = ({
  labels,
  values,
  yTicks,
  maxVal,
  color = '#172B3A',
  calloutLabel,
  valueFormatter,
  height = 178,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const padL = 44;
  const padR = 24;
  const padT = 30;
  const padB = 26;
  const width = 520;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const coords = values.map((v, i) => {
    const x = padL + (i / Math.max(values.length - 1, 1)) * plotW;
    const y = padT + plotH - (Math.min(v, maxVal) / maxVal) * plotH;
    return { x, y, v };
  });

  // Smooth editorial curve
  let lineD = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const c = coords[i];
    const n = coords[i + 1];
    const cpX = ((c.x + n.x) / 2).toFixed(1);
    lineD += ` C ${cpX} ${c.y.toFixed(1)}, ${cpX} ${n.y.toFixed(1)}, ${n.x.toFixed(1)} ${n.y.toFixed(1)}`;
  }

  const areaD = `${lineD} L ${coords[coords.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;
  const activeIdx = hoveredIdx ?? coords.length - 1;
  const activePt = coords[activeIdx];
  const activeText =
    hoveredIdx !== null
      ? valueFormatter
        ? valueFormatter(activePt.v)
        : activePt.v.toLocaleString()
      : calloutLabel ?? (valueFormatter ? valueFormatter(activePt.v) : activePt.v.toLocaleString());

  const pillW = Math.max(66, activeText.length * 6.8 + 18);
  const pillX = Math.max(padL, Math.min(activePt.x - pillW / 2, width - padR - pillW));
  const pillY = Math.max(activePt.y - 29, 3);
  const gradId = `area-${color.replace('#', '')}-${values.length}-${maxVal}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto select-none"
      role="img"
      aria-label="Trend line chart"
      onMouseLeave={() => setHoveredIdx(null)}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {/* Dashed Gridlines & Y Labels */}
      {yTicks.map((tick, idx) => {
        const y = padT + (idx / Math.max(yTicks.length - 1, 1)) * plotH;
        const isBaseline = idx === yTicks.length - 1;
        return (
          <g key={tick}>
            <line
              x1={padL}
              y1={y}
              x2={width - padR}
              y2={y}
              stroke={isBaseline ? '#E2DDD1' : '#EFECE4'}
              strokeDasharray={isBaseline ? undefined : '3 3'}
              strokeWidth="1"
            />
            <text x={padL - 8} y={y + 3.5} textAnchor="end" fontSize="10" fill="#768188">
              {tick}
            </text>
          </g>
        );
      })}

      {/* Vertical subtle guide on active point */}
      <line
        x1={activePt.x}
        y1={activePt.y}
        x2={activePt.x}
        y2={padT + plotH}
        stroke={color}
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.35"
      />

      {/* Area & Smooth Line */}
      <path d={areaD} fill={`url(#${gradId})`} />
      <path d={lineD} fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Interactive Points */}
      {coords.map((p, idx) => {
        const isActive = idx === activeIdx;
        return (
          <g
            key={labels[idx]}
            className="cursor-pointer"
            onMouseEnter={() => setHoveredIdx(idx)}
          >
            <circle cx={p.x} cy={p.y} r="14" fill="transparent" />
            {isActive && <circle cx={p.x} cy={p.y} r="7.5" fill={color} opacity="0.16" />}
            <circle
              cx={p.x}
              cy={p.y}
              r={isActive ? 4.4 : 3}
              fill={isActive ? color : '#FFFFFF'}
              stroke={color}
              strokeWidth={isActive ? 2 : 1.8}
            />
          </g>
        );
      })}

      {/* Dynamic Callout Pill */}
      {(calloutLabel || hoveredIdx !== null) && (
        <g transform={`translate(${pillX.toFixed(1)}, ${pillY.toFixed(1)})`}>
          <rect width={pillW} height="21" rx="6" fill="#172B3A" />
          <text x={pillW / 2} y="14" textAnchor="middle" fontSize="10" fontWeight="600" fill="#FAF9F6">
            {activeText}
          </text>
        </g>
      )}

      {/* X Labels */}
      {labels.map((lbl, idx) => {
        const x = padL + (idx / Math.max(labels.length - 1, 1)) * plotW;
        const isActive = idx === activeIdx;
        return (
          <text
            key={lbl}
            x={x}
            y={height - 7}
            textAnchor="middle"
            fontSize="10"
            fontWeight={isActive ? '600' : '400'}
            fill={isActive ? '#172B3A' : '#768188'}
          >
            {lbl}
          </text>
        );
      })}
    </svg>
  );
};

/** Dual-series comparison line chart (e.g., AI Chat vs Voice Usage Analytics). */
export const DualLineChart: React.FC<{
  labels: string[];
  seriesA: number[];
  seriesB: number[];
  yTicks: string[];
  maxVal: number;
  colorA?: string;
  colorB?: string;
}> = ({
  labels,
  seriesA,
  seriesB,
  yTicks,
  maxVal,
  colorA = '#172B3A',
  colorB = '#3E7D60',
}) => {
  const width = 480;
  const height = 185;
  const padL = 40;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const toCoords = (vals: number[]) =>
    vals.map((v, i) => ({
      x: padL + (i / Math.max(vals.length - 1, 1)) * plotW,
      y: padT + plotH - (Math.min(v, maxVal) / maxVal) * plotH,
    }));

  const ptsA = toCoords(seriesA);
  const ptsB = toCoords(seriesB);
  const pathA = ptsA.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const pathB = ptsB.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaB = `${pathB} L ${ptsB[ptsB.length - 1].x.toFixed(1)} ${padT + plotH} L ${ptsB[0].x.toFixed(1)} ${padT + plotH} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="Dual series analytics chart">
      <defs>
        <linearGradient id="dual-b-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={colorB} stopOpacity="0.16" />
          <stop offset="100%" stopColor={colorB} stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {yTicks.map((tick, idx) => {
        const y = padT + (idx / Math.max(yTicks.length - 1, 1)) * plotH;
        return (
          <g key={tick}>
            <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#EFECE4" strokeDasharray="3 3" strokeWidth="1" />
            <text x={padL - 8} y={y + 3.5} textAnchor="end" fontSize="10" fill="#768188">
              {tick}
            </text>
          </g>
        );
      })}

      <path d={areaB} fill="url(#dual-b-grad)" />
      <path d={pathA} fill="none" stroke={colorA} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d={pathB} fill="none" stroke={colorB} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />

      {ptsA.map((p, i) => (
        <circle key={`a-${i}`} cx={p.x} cy={p.y} r="3" fill={colorA} stroke="#FFF" strokeWidth="1.2" />
      ))}
      {ptsB.map((p, i) => (
        <circle key={`b-${i}`} cx={p.x} cy={p.y} r="3" fill={colorB} stroke="#FFF" strokeWidth="1.2" />
      ))}

      {labels.map((lbl, idx) => {
        const x = padL + (idx / Math.max(labels.length - 1, 1)) * plotW;
        return (
          <text key={lbl} x={x} y={height - 8} textAnchor="middle" fontSize="10" fill="#768188">
            {lbl}
          </text>
        );
      })}
    </svg>
  );
};

/** Interactive editorial bar chart with hover highlight and dynamic callout pill. */
export const BarChart: React.FC<{
  labels: string[];
  values: number[];
  yTicks: string[];
  maxVal: number;
  calloutLabel?: string;
}> = ({ labels, values, yTicks, maxVal, calloutLabel }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 520;
  const height = 175;
  const padL = 44;
  const padR = 20;
  const padT = 30;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const slotW = plotW / labels.length;
  const barW = Math.min(34, slotW * 0.44);
  const activeIdx = hoveredIdx ?? values.length - 1;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto select-none"
      role="img"
      aria-label="Bar chart"
      onMouseLeave={() => setHoveredIdx(null)}
    >
      <defs>
        <linearGradient id="bar-active-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#172B3A" />
          <stop offset="100%" stopColor="#2A4A5E" />
        </linearGradient>
        <linearGradient id="bar-muted-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8AA191" />
          <stop offset="100%" stopColor="#B8C7BA" />
        </linearGradient>
      </defs>

      {yTicks.map((tick, idx) => {
        const y = padT + (idx / Math.max(yTicks.length - 1, 1)) * plotH;
        const isBaseline = idx === yTicks.length - 1;
        return (
          <g key={tick}>
            <line
              x1={padL}
              y1={y}
              x2={width - padR}
              y2={y}
              stroke={isBaseline ? '#E2DDD1' : '#EFECE4'}
              strokeDasharray={isBaseline ? undefined : '3 3'}
              strokeWidth="1"
            />
            <text x={padL - 8} y={y + 3.5} textAnchor="end" fontSize="10" fill="#768188">
              {tick}
            </text>
          </g>
        );
      })}

      {values.map((v, i) => {
        const barH = (Math.min(v, maxVal) / maxVal) * plotH;
        const x = padL + i * slotW + (slotW - barW) / 2;
        const y = padT + plotH - barH;
        const isActive = i === activeIdx;
        const labelVal = hoveredIdx !== null ? v.toLocaleString() : calloutLabel ?? v.toLocaleString();
        const pillW = Math.max(62, labelVal.length * 6.5 + 16);
        const pillX = Math.max(padL, Math.min(x + barW / 2 - pillW / 2, width - padR - pillW));

        return (
          <g key={labels[i]} className="cursor-pointer" onMouseEnter={() => setHoveredIdx(i)}>
            <rect x={padL + i * slotW} y={padT} width={slotW} height={plotH} fill="transparent" />
            <rect
              x={x}
              y={y}
              width={barW}
              height={barH}
              rx="5"
              fill={isActive ? 'url(#bar-active-grad)' : 'url(#bar-muted-grad)'}
            />
            {isActive && (
              <g transform={`translate(${pillX.toFixed(1)}, ${Math.max(y - 26, 3).toFixed(1)})`}>
                <rect width={pillW} height="20" rx="5" fill="#172B3A" />
                <text x={pillW / 2} y="13.5" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#FAF9F6">
                  {labelVal}
                </text>
              </g>
            )}
            <text
              x={x + barW / 2}
              y={height - 7}
              textAnchor="middle"
              fontSize="10"
              fontWeight={isActive ? '600' : '400'}
              fill={isActive ? '#172B3A' : '#768188'}
            >
              {labels[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/** Grouped dual bar chart (e.g., Monthly Usage Trends / Daily Payment Activity). */
export const GroupedBarChart: React.FC<{
  labels: string[];
  seriesA: number[];
  seriesB: number[];
  yTicks: string[];
  maxVal: number;
  colorA?: string;
  colorB?: string;
}> = ({
  labels,
  seriesA,
  seriesB,
  yTicks,
  maxVal,
  colorA = '#172B3A',
  colorB = '#4A8C6E',
}) => {
  const width = 340;
  const height = 175;
  const padL = 36;
  const padR = 12;
  const padT = 14;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const slotW = plotW / labels.length;
  const barW = Math.min(11, slotW * 0.28);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="Grouped bar chart">
      {yTicks.map((tick, idx) => {
        const y = padT + (idx / Math.max(yTicks.length - 1, 1)) * plotH;
        return (
          <g key={tick}>
            <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#EFECE4" strokeDasharray="3 3" strokeWidth="1" />
            <text x={padL - 6} y={y + 3.5} textAnchor="end" fontSize="9.5" fill="#768188">
              {tick}
            </text>
          </g>
        );
      })}

      {labels.map((lbl, i) => {
        const hA = (Math.min(seriesA[i] ?? 0, maxVal) / maxVal) * plotH;
        const hB = (Math.min(seriesB[i] ?? 0, maxVal) / maxVal) * plotH;
        const cx = padL + i * slotW + slotW / 2;
        return (
          <g key={lbl}>
            <rect x={cx - barW - 1.5} y={padT + plotH - hA} width={barW} height={hA} rx="2.5" fill={colorA} />
            <rect x={cx + 1.5} y={padT + plotH - hB} width={barW} height={hB} rx="2.5" fill={colorB} />
            <text x={cx} y={height - 8} textAnchor="middle" fontSize="9.5" fill="#768188">
              {lbl}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/** Clean SVG Donut chart matching Psychology101 mockups. */
export const DonutChart: React.FC<{
  percent: number;
  centerTop: string;
  centerSub?: string;
  primaryColor?: string;
  secondaryColor?: string;
  size?: number;
}> = ({
  percent,
  centerTop,
  centerSub,
  primaryColor = '#172B3A',
  secondaryColor = '#4E8B6E',
  size = 136,
}) => {
  const stroke = 16;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = (Math.max(0, Math.min(100, percent)) / 100) * c;

  return (
    <div className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={secondaryColor}
          strokeWidth={stroke}
          opacity="0.9"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={primaryColor}
          strokeWidth={stroke}
          strokeDasharray={`${dash} ${c - dash}`}
          strokeLinecap="butt"
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-editorial text-[24px] leading-none text-[#172B3A]">{centerTop}</span>
        {centerSub && <span className="mt-1 text-[11px] font-medium text-[#68747C]">{centerSub}</span>}
      </div>
    </div>
  );
};
