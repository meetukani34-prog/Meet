"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";

interface ScatterPoint {
  id: number;
  x: number;
  y: number;
  cluster: "AI/ML" | "Web" | "Campus";
  label: string;
  labelOffset?: { dx?: number; dy?: number; anchor?: "start" | "middle" | "end" };
}

const BASE_POINTS: ScatterPoint[] = [
  { id: 1, x: 16, y: 24, cluster: "AI/ML", label: "SARVAM-X", labelOffset: { dy: -3.6, anchor: "middle" } },
  { id: 2, x: 31, y: 15, cluster: "AI/ML", label: "ExamGuard", labelOffset: { dy: -3.4, anchor: "middle" } },
  { id: 3, x: 14, y: 44, cluster: "AI/ML", label: "Oracle AI (98%)", labelOffset: { dy: 5.5, anchor: "middle" } },
  { id: 4, x: 34, y: 36, cluster: "AI/ML", label: "Gemini API", labelOffset: { dy: -3.6, anchor: "middle" } },
  { id: 5, x: 66, y: 23, cluster: "Web", label: "NEXUS", labelOffset: { dy: -3.6, anchor: "middle" } },
  { id: 6, x: 82, y: 39, cluster: "Web", label: "AyurCTMS", labelOffset: { dy: 5.5, anchor: "middle" } },
  { id: 7, x: 62, y: 44, cluster: "Web", label: "Health QR", labelOffset: { dy: 5.5, anchor: "middle" } },
  { id: 8, x: 84, y: 18, cluster: "Web", label: "Next.js + TS", labelOffset: { dy: -3.4, anchor: "middle" } },
  { id: 9, x: 48, y: 66, cluster: "Campus", label: "VP, All Clubs", labelOffset: { dy: -3.8, anchor: "middle" } },
  { id: 10, x: 30, y: 84, cluster: "Campus", label: "Maths 4th (State)", labelOffset: { dy: 5.8, anchor: "middle" } },
  { id: 11, x: 69, y: 82, cluster: "Campus", label: "Numeronica 3rd", labelOffset: { dy: 5.8, anchor: "middle" } },
];

const CLUSTER_COLORS = {
  "AI/ML": "#F97316",
  Web: "#F5EAD6",
  Campus: "#CFC0A6",
};

export function MiniLab() {
  const [probe, setProbe] = useState<{ x: number; y: number } | null>({
    x: 47,
    y: 44,
  });
  const [selectedLabel, setSelectedLabel] = useState<string>(
    "Tap anywhere in the grid to classify a point"
  );

  const prediction = useMemo(() => {
    if (!probe) return null;
    const distances = BASE_POINTS.map((p) => ({
      point: p,
      dist: Math.hypot(p.x - probe.x, p.y - probe.y),
    }))
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 3);

    const votes: Record<ScatterPoint["cluster"], number> = {
      "AI/ML": 0,
      Web: 0,
      Campus: 0,
    };
    for (const d of distances) votes[d.point.cluster] += 1;

    const predictedCluster = (Object.entries(votes).sort(
      (a, b) => b[1] - a[1]
    )[0][0] || "AI/ML") as ScatterPoint["cluster"];

    return { nearest: distances, predictedCluster };
  }, [probe]);

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(5, Math.min(95, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(5, Math.min(95, ((e.clientY - rect.top) / rect.height) * 100));
    setProbe({ x, y });
    setSelectedLabel(`Probe placed at (${Math.round(x)}, ${Math.round(y)})`);
  };

  return (
    <div className="grid gap-5 rounded-2xl border border-[#2a251e] bg-[#111111] p-4 sm:p-5 lg:grid-cols-12">
      {/* Interactive SVG scatter plot */}
      <div className="lg:col-span-8">
        <div className="relative overflow-hidden rounded-xl border border-[#26221c] bg-[#0a0a0a]">
          <svg
            viewBox="0 0 100 100"
            onClick={handleClick}
            role="img"
            aria-label="Interactive 2D k-nearest neighbors scatter plot toy"
            className="h-[300px] w-full cursor-crosshair select-none sm:h-[360px]"
          >
            {/* Subtle warm grid lines */}
            {[20, 40, 60, 80].map((v) => (
              <g key={v} stroke="rgba(207,192,166,0.1)" strokeWidth="0.3">
                <line x1={v} y1={0} x2={v} y2={100} />
                <line x1={0} y1={v} x2={100} y2={v} />
              </g>
            ))}

            {/* Nearest neighbor lines */}
            {probe &&
              prediction?.nearest.map(({ point }) => (
                <line
                  key={`line-${point.id}`}
                  x1={probe.x}
                  y1={probe.y}
                  x2={point.x}
                  y2={point.y}
                  stroke={CLUSTER_COLORS[point.cluster]}
                  strokeWidth="0.55"
                  strokeDasharray="1.8 1.4"
                  opacity="0.82"
                />
              ))}

            {/* Base cluster points with collision-free labels */}
            {BASE_POINTS.map((p) => (
              <g
                key={p.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setProbe({ x: p.x, y: p.y });
                  setSelectedLabel(p.label);
                }}
                className="cursor-pointer"
              >
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="3.2"
                  fill={CLUSTER_COLORS[p.cluster]}
                  opacity="0.2"
                />
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="1.7"
                  fill={CLUSTER_COLORS[p.cluster]}
                />
                <text
                  x={p.x + (p.labelOffset?.dx ?? 0)}
                  y={p.y + (p.labelOffset?.dy ?? -3.6)}
                  textAnchor={p.labelOffset?.anchor ?? "middle"}
                  fill="#F5EAD6"
                  fontSize="2.75"
                  fontFamily="monospace"
                >
                  {p.label}
                </text>
              </g>
            ))}

            {/* User probe */}
            {probe && (
              <g>
                <circle
                  cx={probe.x}
                  cy={probe.y}
                  r="4"
                  fill="none"
                  stroke="#F5EAD6"
                  strokeWidth="0.6"
                  opacity="0.85"
                />
                <circle cx={probe.x} cy={probe.y} r="1.4" fill="#F97316" />
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Controls & live readout */}
      <div className="flex flex-col justify-between gap-4 lg:col-span-4">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F97316]">
            Interactive 3-NN Embedding Toy
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#CFC0A6]">
            Tap or click anywhere on the scatter plot. This toy runs a real
            client-side k-nearest neighbors lookup (k=3) against Meet&apos;s project
            and achievement clusters.
          </p>

          <div className="mt-4 rounded-xl border border-[#26221c] bg-[#0a0a0a] p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#CFC0A6]">
              Predicted Cluster
            </p>
            <p
              className="mt-1 font-display text-2xl font-bold"
              style={{
                color: prediction
                  ? CLUSTER_COLORS[prediction.predictedCluster]
                  : "#F5EAD6",
              }}
            >
              {prediction ? prediction.predictedCluster : "—"}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#F5EAD6]/90">
              {selectedLabel}
            </p>
          </div>

          {prediction && (
            <div className="mt-3 space-y-1.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#CFC0A6]">
                3 Nearest Neighbors
              </p>
              {prediction.nearest.map(({ point, dist }) => (
                <div
                  key={point.id}
                  className="flex items-center justify-between rounded-lg border border-[#26221c] bg-[#0a0a0a] px-2.5 py-1.5 font-mono text-[11px]"
                >
                  <span className="flex items-center gap-2 text-[#F5EAD6]">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: CLUSTER_COLORS[point.cluster] }}
                    />
                    {point.label}
                  </span>
                  <span className="text-[#CFC0A6]">d={dist.toFixed(1)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2">
          <div className="flex items-center gap-3 font-mono text-[10px] text-[#CFC0A6]">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#F97316]" />
              AI/ML
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#F5EAD6]" />
              Web
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#CFC0A6]" />
              Campus
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setProbe({ x: 47, y: 44 });
              setSelectedLabel("Reset to center probe");
            }}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full border border-[#322c24] bg-[#0a0a0a] px-3 py-1 font-mono text-[11px] text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
