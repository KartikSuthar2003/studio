import { ArrowUpRight, Sparkles } from "lucide-react";

const WEEKLY_BARS = [42, 64, 53, 78, 69, 94, 86] as const;

/**
 * Floating light-surface product analytics dashboard UI mockup.
 */
export function PrimaryDashboardMockup() {
  return (
    <div className="w-[260px] sm:w-[276px] lg:w-[228px] xl:w-[272px] rounded-[22px] border border-[#171717]/10 bg-[#FAF9F4]/95 p-4 shadow-[0_24px_60px_-15px_rgba(23,23,23,0.14)] backdrop-blur-md transition-shadow duration-500 hover:shadow-[0_32px_70px_-14px_rgba(23,23,23,0.22)]">
      <div className="flex items-center justify-between pb-3 border-b border-[#171717]/8">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#171717] text-[#D5E5A3]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-semibold tracking-tight text-[#171717]">
              Product Velocity
            </p>
            <p className="text-[9px] text-[#787670]">Q4 Release Metrics</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-0.5 rounded-full bg-[#D5E5A3] px-2 py-0.5 text-[10px] font-semibold text-[#171717]">
          +38.4%
          <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-3.5 flex items-end justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.08em] text-[#787670]">
            Active Retention
          </p>
          <p className="mt-0.5 text-2xl font-semibold tracking-tight text-[#171717]">
            94.2<span className="text-sm font-medium text-[#787670]">%</span>
          </p>
        </div>
        <span className="font-mono text-[10px] text-[#52514D]">7d avg</span>
      </div>

      <div
        aria-hidden="true"
        className="mt-3.5 flex h-16 items-end justify-between gap-1.5 rounded-xl bg-[#F4F2EC] p-2.5"
      >
        {WEEKLY_BARS.map((height, index) => (
          <div
            key={index}
            className="flex-1 rounded-[5px] transition-all"
            style={{
              height: `${height}%`,
              backgroundColor: index === 5 ? "#D5E5A3" : index >= 3 ? "#171717" : "rgba(23,23,23,0.16)",
            }}
          />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between text-[10px] text-[#52514D]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D5E5A3] ring-1 ring-[#171717]/20" />
          Design System v3
        </span>
        <span className="font-mono text-[9px] text-[#787670]">LIVE</span>
      </div>
    </div>
  );
}

/**
 * Floating dark-charcoal studio telemetry & conversion dashboard mockup.
 */
export function SecondaryDashboardMockup() {
  return (
    <div className="w-[248px] sm:w-[268px] lg:w-[224px] xl:w-[268px] rounded-[22px] border border-[#171717]/15 bg-[#171717] p-4 text-[#F4F2EC] shadow-[0_28px_65px_-16px_rgba(23,23,23,0.32)] transition-shadow duration-500 hover:shadow-[0_34px_75px_-14px_rgba(23,23,23,0.42)]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#F4F2EC]/60">
          Conversion Flow
        </span>
        <span className="h-2 w-2 rounded-full bg-[#D5E5A3]" />
      </div>

      <div className="mt-3 flex items-baseline justify-between">
        <p className="text-xl font-semibold tracking-tight text-[#F4F2EC]">
          $248,900
        </p>
        <span className="rounded-full bg-[#D5E5A3]/15 px-2 py-0.5 font-mono text-[10px] text-[#D5E5A3]">
          +19.2%
        </span>
      </div>

      <svg
        viewBox="0 0 220 56"
        className="mt-3 h-12 w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="studioLimeArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D5E5A3" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#D5E5A3" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 44 C 28 42, 42 26, 70 28 C 98 30, 112 14, 140 18 C 168 22, 188 6, 220 8 L 220 56 L 0 56 Z"
          fill="url(#studioLimeArea)"
        />
        <path
          d="M0 44 C 28 42, 42 26, 70 28 C 98 30, 112 14, 140 18 C 168 22, 188 6, 220 8"
          fill="none"
          stroke="#D5E5A3"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="220" cy="8" r="3.5" fill="#D5E5A3" />
      </svg>

      <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
        <div className="rounded-xl bg-white/5 px-2.5 py-2">
          <p className="text-[9px] text-[#F4F2EC]/55">Latency</p>
          <p className="mt-0.5 font-mono text-xs font-medium text-[#F4F2EC]">
            14ms
          </p>
        </div>
        <div className="rounded-xl bg-white/5 px-2.5 py-2">
          <p className="text-[9px] text-[#F4F2EC]/55">Core Score</p>
          <p className="mt-0.5 font-mono text-xs font-medium text-[#D5E5A3]">
            99 / 100
          </p>
        </div>
      </div>
    </div>
  );
}
