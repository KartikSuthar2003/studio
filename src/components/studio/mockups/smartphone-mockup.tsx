import { ArrowUpRight, Check } from "lucide-react";

/**
 * Floating luxury smartphone UI mockup showcasing mobile product craftsmanship.
 */
export function SmartphoneMockup() {
  return (
    <div className="w-[156px] sm:w-[202px] lg:w-[174px] xl:w-[202px] rounded-[30px] sm:rounded-[34px] border-[4px] sm:border-[5px] border-[#171717] bg-[#171717] p-1 sm:p-1.5 shadow-[0_32px_70px_-16px_rgba(23,23,23,0.34)] transition-shadow duration-500 hover:shadow-[0_38px_80px_-14px_rgba(23,23,23,0.42)]">
      <div className="relative overflow-hidden rounded-[26px] bg-[#FAF9F4] px-3.5 pt-2.5 pb-3 text-[#171717]">
        {/* Dynamic Island */}
        <div
          aria-hidden="true"
          className="mx-auto mb-3 h-3.5 w-16 rounded-full bg-[#171717]"
        />

        <div className="flex items-center justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-[0.1em] text-[#787670]">
              Studio OS
            </p>
            <p className="text-xs font-semibold tracking-tight">
              Launch Ready
            </p>
          </div>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#171717] text-[#F4F2EC]">
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>

        {/* Highlight card */}
        <div className="mt-3 rounded-2xl bg-[#D5E5A3] p-3">
          <p className="text-[9px] font-medium uppercase tracking-[0.08em] text-[#171717]/70">
            Sprint Impact
          </p>
          <p className="mt-1 text-lg font-semibold tracking-tight text-[#171717]">
            +142%
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#171717]/15">
            <div className="h-full w-4/5 rounded-full bg-[#171717]" />
          </div>
        </div>

        {/* Mini checklist */}
        <div className="mt-3 space-y-1.5">
          {["Design Tokens", "Motion System"].map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-xl border border-[#171717]/8 bg-[#F4F2EC] px-2.5 py-1.5"
            >
              <span className="text-[10px] font-medium text-[#171717]">
                {item}
              </span>
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#171717] text-[#D5E5A3]">
                <Check className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
            </div>
          ))}
        </div>

        {/* Home indicator */}
        <div
          aria-hidden="true"
          className="mx-auto mt-3.5 h-1 w-14 rounded-full bg-[#171717]/20"
        />
      </div>
    </div>
  );
}
