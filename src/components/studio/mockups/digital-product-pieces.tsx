import { RenderObject } from "./render-object";

/**
 * High-craft digital product mockups, mobile UI previews, website screenshots,
 * and abstract 3D objects tailored for a luxury digital product studio hero.
 */

export function WebsiteEditorialScreenshot() {
  return (
    <div className="w-full overflow-hidden rounded-[6px] border border-[#171717]/12 bg-[#FAF9F4] shadow-[0_20px_48px_-14px_rgba(23,23,23,0.16)]">
      {/* Minimal browser chrome */}
      <div className="flex items-center justify-between border-b border-[#171717]/8 bg-[#F4F2EC] px-2.5 py-1.5">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#171717]/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#171717]/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#D5E5A3]" />
        </div>
        <div className="h-2 w-16 rounded-full bg-[#171717]/8" />
        <span className="font-mono text-[6px] text-[#787670]">studio.io</span>
      </div>
      {/* Website hero layout */}
      <div className="p-3">
        <div className="flex items-center justify-between">
          <span className="text-[7px] font-semibold tracking-[0.14em] text-[#171717]">
            ATELIER
          </span>
          <div className="flex gap-1.5">
            <span className="h-1 w-4 rounded-full bg-[#171717]/20" />
            <span className="h-1 w-4 rounded-full bg-[#171717]/20" />
          </div>
        </div>
        <div className="mt-3 grid grid-cols-12 gap-2 items-center">
          <div className="col-span-7 space-y-1.5">
            <div className="h-2 w-11/12 rounded-[1px] bg-[#171717]" />
            <div className="h-2 w-8/12 rounded-[1px] bg-[#171717]" />
            <div className="h-1 w-9/12 rounded-full bg-[#171717]/25" />
            <div className="pt-1">
              <span className="inline-block rounded-full bg-[#D5E5A3] px-2 py-0.5 text-[6px] font-semibold text-[#171717]">
                Explore
              </span>
            </div>
          </div>
          <div className="col-span-5 aspect-[4/5] rounded-[4px] bg-gradient-to-br from-[#D5E5A3] via-[#E8E5DB] to-[#171717]/15 p-1.5 flex items-end">
            <div className="h-4 w-4 rounded-full bg-[#171717]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function WebsiteDarkShowcaseScreenshot() {
  return (
    <div className="w-full overflow-hidden rounded-[6px] border border-[#171717]/18 bg-[#171717] text-[#F4F2EC] shadow-[0_24px_56px_-14px_rgba(23,23,23,0.32)]">
      <div className="flex items-center justify-between border-b border-white/10 px-2.5 py-1.5">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#D5E5A3]" />
        </div>
        <span className="font-mono text-[6px] text-white/45">
          case-study.app
        </span>
      </div>
      <div className="p-2.5">
        <div className="rounded-[4px] bg-gradient-to-r from-[#262623] to-[#1F211B] p-2.5 border border-white/8">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[6px] uppercase tracking-[0.12em] text-[#D5E5A3]">
              01 / Featured
            </span>
            <span className="h-2 w-2 rounded-full bg-[#D5E5A3]" />
          </div>
          <p className="mt-1.5 text-[9px] font-medium tracking-tight text-[#F4F2EC]">
            Spatial OS Design
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1">
            <div className="h-7 rounded-[2px] bg-[#D5E5A3]/85" />
            <div className="h-7 rounded-[2px] bg-white/10" />
            <div className="h-7 rounded-[2px] bg-white/15" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function WebsiteCommerceScreenshot() {
  return (
    <div className="w-full overflow-hidden rounded-[6px] border border-[#171717]/10 bg-[#FAF9F4] shadow-[0_18px_42px_-12px_rgba(23,23,23,0.14)]">
      <div className="flex items-center gap-1 border-b border-[#171717]/8 bg-[#F4F2EC] px-2 py-1">
        <span className="h-1 w-1 rounded-full bg-[#171717]/30" />
        <span className="h-1 w-1 rounded-full bg-[#171717]/30" />
        <span className="mx-auto h-1.5 w-12 rounded-full bg-[#171717]/10" />
      </div>
      <div className="p-2.5 space-y-2">
        <div className="flex aspect-[16/9] items-center justify-center rounded-[4px] bg-gradient-to-tr from-[#EAE6DC] to-[#D5E5A3]/55">
          <div className="h-7 w-7 rounded-full bg-[#171717] shadow-md ring-2 ring-[#FAF9F4]" />
        </div>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="h-1.5 w-12 rounded-full bg-[#171717]" />
            <div className="h-1 w-8 rounded-full bg-[#171717]/30" />
          </div>
          <span className="rounded-full bg-[#171717] px-2 py-0.5 font-mono text-[6px] text-[#D5E5A3]">
            $290
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProductAnalyticsDashboard() {
  return (
    <div className="w-full overflow-hidden rounded-[12px] border border-[#171717]/10 bg-[#FAF9F4]/95 p-3 shadow-[0_22px_52px_-14px_rgba(23,23,23,0.16)] backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-[#171717]/8 pb-2">
        <span className="text-[9px] font-semibold tracking-tight text-[#171717]">
          Product Velocity
        </span>
        <span className="rounded-full bg-[#D5E5A3] px-1.5 py-0.5 font-mono text-[7px] font-semibold text-[#171717]">
          +38.4%
        </span>
      </div>
      <div className="mt-2.5 flex items-baseline justify-between">
        <span className="text-lg font-semibold tracking-tight text-[#171717]">
          94.2%
        </span>
        <span className="font-mono text-[7px] text-[#787670]">7d retention</span>
      </div>
      <div className="mt-2 flex h-10 items-end gap-1 rounded-[6px] bg-[#F4F2EC] p-1.5" aria-hidden="true">
        {[40, 62, 52, 78, 70, 96, 86].map((h, idx) => (
          <div
            key={idx}
            className="flex-1 rounded-[2px]"
            style={{
              height: `${h}%`,
              backgroundColor:
                idx === 5 ? "#D5E5A3" : idx >= 3 ? "#171717" : "rgba(23,23,23,0.18)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function ProductWorkspaceMockup() {
  return (
    <div className="w-full overflow-hidden rounded-[10px] border border-[#171717]/12 bg-[#171717] p-2.5 text-[#F4F2EC] shadow-[0_22px_50px_-14px_rgba(23,23,23,0.28)]">
      <div className="flex items-center justify-between pb-2 border-b border-white/10">
        <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-white/60">
          Design Canvas
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#D5E5A3]" />
      </div>
      <div className="mt-2 grid grid-cols-12 gap-1.5">
        <div className="col-span-4 space-y-1 rounded-[4px] bg-white/5 p-1.5">
          <div className="h-1 w-full rounded-full bg-[#D5E5A3]/80" />
          <div className="h-1 w-4/5 rounded-full bg-white/25" />
          <div className="h-1 w-3/5 rounded-full bg-white/20" />
        </div>
        <div className="col-span-8 rounded-[4px] bg-white/5 p-1.5 flex items-center justify-center">
          <svg viewBox="0 0 90 36" className="h-7 w-full" aria-hidden="true">
            <path
              d="M4 30 C 22 28, 30 12, 48 15 C 64 18, 72 6, 86 6"
              fill="none"
              stroke="#D5E5A3"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="86" cy="6" r="2.5" fill="#D5E5A3" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function MobileFintechPreview() {
  return (
    <div className="w-full aspect-[9/18] rounded-[20px] border-[3px] border-[#171717] bg-[#171717] p-1 shadow-[0_26px_55px_-14px_rgba(23,23,23,0.3)]">
      <div className="flex h-full flex-col justify-between rounded-[15px] bg-[#FAF9F4] p-2 text-[#171717]">
        <div className="mx-auto h-1.5 w-8 rounded-full bg-[#171717]" />
        <div className="space-y-1.5">
          <div className="rounded-[8px] bg-[#D5E5A3] p-2">
            <p className="font-mono text-[6px] uppercase tracking-[0.08em] text-[#171717]/65">
              Balance
            </p>
            <p className="mt-0.5 text-xs font-semibold tracking-tight">
              $48,290
            </p>
          </div>
          <div className="rounded-[6px] bg-[#F4F2EC] p-1.5 flex items-center justify-between">
            <span className="h-1.5 w-8 rounded-full bg-[#171717]/65" />
            <span className="h-2 w-2 rounded-full bg-[#171717]" />
          </div>
          <div className="rounded-[6px] bg-[#F4F2EC] p-1.5 flex items-center justify-between">
            <span className="h-1.5 w-10 rounded-full bg-[#171717]/40" />
            <span className="h-2 w-2 rounded-full bg-[#D5E5A3]" />
          </div>
        </div>
        <div className="mx-auto h-0.5 w-7 rounded-full bg-[#171717]/25" />
      </div>
    </div>
  );
}

export function MobilePulsePreview() {
  return (
    <div className="w-full aspect-[9/18] rounded-[18px] border-[3px] border-[#171717] bg-[#171717] p-1 shadow-[0_22px_48px_-14px_rgba(23,23,23,0.28)]">
      <div className="flex h-full flex-col justify-between rounded-[13px] bg-[#1E1E1C] p-2 text-[#F4F2EC]">
        <div className="mx-auto h-1 w-7 rounded-full bg-white/25" />
        <div className="my-auto flex flex-col items-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#D5E5A3] bg-[#171717]">
            <span className="font-mono text-[9px] font-semibold text-[#D5E5A3]">
              98
            </span>
          </div>
          <div className="mt-2 h-1 w-10 rounded-full bg-white/30" />
        </div>
        <div className="h-4 rounded-[5px] bg-[#D5E5A3]" />
      </div>
    </div>
  );
}

export function AbstractChromeSphere3D() {
  return (
    <div aria-hidden="true" className="aspect-square w-full">
      <RenderObject name="chrome" className="h-full w-full" />
    </div>
  );
}

export function AbstractSculptedTorus3D() {
  return (
    <div aria-hidden="true" className="aspect-square w-full">
      <RenderObject name="torus" className="h-full w-full" />
    </div>
  );
}
