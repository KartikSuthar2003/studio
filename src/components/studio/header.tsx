"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { LogOut, Search, X } from "lucide-react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { useAuth } from "@/setup";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface NavLinkItem {
  label: string;
  href: string;
}

const STUDIO_NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EC]";

export interface StudioHeaderProps {
  links?: readonly NavLinkItem[];
}

/** Space that opens on each side of the hovered pill. */
const SPLIT = "calc(var(--h) * 15)";
/** How far the neck pinches in from the top and bottom, in pill units of 27. */
const JOINED = 3.5;
const STRETCHED = 8.75;

/** The liquid joint between two pills, stretched to whatever width it is given. */
const neckPath = (pinch: number) =>
  `M0 0C25 0 30 ${pinch} 50 ${pinch}S75 0 100 0V27C75 27 70 ${27 - pinch} 50 ${27 - pinch}S25 27 0 27Z`;
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
const PILL =
  "flex h-[calc(var(--h)*27)] items-center rounded-[calc(var(--h)*11)] px-[calc(var(--h)*15)] text-[calc(var(--h)*10)] font-semibold uppercase leading-none";
const PANEL =
  "rounded-[10px] bg-[#FBFAF7] p-1.5 shadow-[0_18px_40px_-24px_rgba(23,23,23,0.35)]";

/**
 * Studio header, scrolls away with the page: STUDIO® wordmark and search on the left, liquid pill
 * navigation on the right. The pills are fused at rest; the hovered one pulls
 * away from its neighbours while a thin neck keeps them connected. Sizes scale with the viewport through --h.
 */
export function StudioHeader({ links = STUDIO_NAV_LINKS }: StudioHeaderProps) {
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const headerRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<number | null>(null);

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await logout();
      setProfileOpen(false);
      setMobileOpen(false);
      router.push("/");
    } finally {
      setLoggingOut(false);
    }
  };

  const userLabel =
    user?.displayName?.trim() || user?.email?.split("@")[0] || "Account";
  const userInitial = userLabel.charAt(0).toUpperCase();

  const results = links.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  // One-shot reveal on load; the header is still afterwards.
  useIsomorphicLayoutEffect(() => {
    const media = gsap.matchMedia(headerRef);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const from = { y: 14, scale: 0.92, autoAlpha: 0 };
      const to = {
        y: 0,
        scale: 1,
        autoAlpha: 1,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
      };
      const pills = { ...to, stagger: 0.08 };

      gsap
        .timeline()
        .fromTo("[data-reveal='logo']", from, to, 0.05)
        .fromTo("[data-reveal='search']", from, to, 0.17)
        // The white shapes and their labels are separate layers moving as one.
        .fromTo("[data-reveal='shape']", from, pills, 0.28)
        .fromTo("[data-reveal='label']", from, pills, 0.28);
    });

    return () => media.revert();
  }, []);

  // Pinch the necks beside the hovered pill, in step with the gap opening.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    headerRef.current
      ?.querySelectorAll<SVGPathElement>("[data-neck]")
      .forEach((path) => {
        const joint = Number(path.dataset.neck);
        const open = active === joint || active === joint - 1;
        gsap.to(path, {
          attr: { d: neckPath(open ? STRETCHED : JOINED) },
          duration: still ? 0 : 0.5,
          ease: "power4.out",
          overwrite: true,
        });
      });
  }, [active]);

  // Dismiss overlays with Escape, an outside press or a wider window.
  useEffect(() => {
    if (!searchOpen && !mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Hand focus back to whatever opened the panel.
      if (mobileOpen) menuButtonRef.current?.focus();
      else searchRef.current?.querySelector("button")?.focus();
      setSearchOpen(false);
      setMobileOpen(false);
    };
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!searchRef.current?.contains(target)) setSearchOpen(false);
      if (
        !menuRef.current?.contains(target) &&
        !menuButtonRef.current?.contains(target)
      ) {
        setMobileOpen(false);
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const handleDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    desktop.addEventListener("change", handleDesktop);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
      desktop.removeEventListener("change", handleDesktop);
    };
  }, [searchOpen, mobileOpen]);

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const first = results[0];
    if (!first) return;
    router.push(first.href);
    closeSearch();
  };

  /** Padding grows around the hovered item, so its hit area never slips away. */
  const split = (index: number) => ({
    paddingLeft: active === index && index > 0 ? SPLIT : 0,
    paddingRight: active === index && index < links.length - 1 ? SPLIT : 0,
  });

  return (
    <header
      ref={headerRef}
      data-studio-header
      className="relative z-50 w-full bg-[#F4F2EC] text-[#171717] [--h:clamp(1.1px,100vw/1392,1.45px)]"
    >
      <div className="flex h-16 items-center justify-between gap-4 px-[calc(var(--h)*26)] md:pr-[calc(var(--h)*40)]">
        <div className="flex items-center">
          <div data-reveal="logo">
            <Link
              href="/"
              className={`-my-2.5 inline-flex rounded-sm py-2.5 text-[calc(var(--h)*22)] font-bold uppercase leading-none tracking-[-0.035em] transition-opacity duration-300 hover:opacity-70 ${FOCUS_RING}`}
            >
              <span>
                STUDIO
                <sup className="ml-0.5 text-[0.42em] font-semibold tracking-normal">
                  &reg;
                </sup>
              </span>
            </Link>
          </div>

          <div data-reveal="search" className="flex items-center">
            <span
              aria-hidden="true"
              className="ml-[calc(var(--h)*15)] mr-[calc(var(--h)*4)] h-[calc(var(--h)*27)] w-px bg-[#171717]/10"
            />
            <div ref={searchRef} className="sm:relative">
              <button
                type="button"
                onClick={() => {
                  if (searchOpen) closeSearch();
                  else setSearchOpen(true);
                  setMobileOpen(false);
                }}
                aria-expanded={searchOpen}
                aria-controls="studio-search"
                aria-label={searchOpen ? "Close search" : "Open search"}
                className={`relative inline-flex h-8 w-8 cursor-pointer after:absolute after:-inset-1.5 items-center justify-center rounded-[10px] transition-colors duration-300 ${FOCUS_RING} ${
                  searchOpen ? "bg-[#8C8881] text-white" : "hover:bg-white"
                }`}
              >
                {searchOpen ? (
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Search className="h-[calc(var(--h)*13)] w-[calc(var(--h)*13)]" aria-hidden="true" />
                )}
              </button>

              {searchOpen && (
                <div
                  id="studio-search"
                  className={`absolute inset-x-5 top-16 sm:absolute sm:inset-x-auto sm:left-0 sm:top-11 sm:w-56 ${PANEL}`}
                >
                  <form role="search" onSubmit={handleSearchSubmit}>
                    <input
                      type="search"
                      autoFocus
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      aria-label="Search sections"
                      placeholder="Search sections"
                      className="w-full rounded-md bg-[#F4F2EC] px-3 py-2 text-sm outline-none placeholder:text-[#5C5B56] focus-visible:ring-2 focus-visible:ring-[#171717]"
                    />
                  </form>
                  <ul className="mt-1">
                    {results.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeSearch}
                          className="block rounded-md px-3 py-2 text-[13px] transition-colors hover:bg-[#E7E3DA]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                    {results.length === 0 && (
                      <li className="px-3 py-2 text-[13px] text-[#5C5B56]">
                        No matching section
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-[calc(var(--h)*18)] md:flex">
          <nav aria-label="Primary navigation" className="relative">
            {/* White shapes only: pills and the necks between them. */}
            <ul aria-hidden="true" className="flex">
              {links.map((item, index) => {
                // The joint before this pill opens if either side is hovered.
                const open = active === index || active === index - 1;
                return (
                  <li key={item.href} data-reveal="shape" className="flex">
                    {index > 0 && (
                      <span
                        style={{ width: open ? SPLIT : 0 }}
                        className={`relative transition-[width] duration-500 ${EASE}`}
                      >
                        <svg
                          viewBox="0 0 100 27"
                          preserveAspectRatio="none"
                          className="absolute left-[calc(var(--h)*-11)] top-0 h-full w-[calc(100%+var(--h)*22)] overflow-visible"
                        >
                          <path data-neck={index} d={neckPath(JOINED)} fill="#FFFFFF" />
                        </svg>
                      </span>
                    )}
                    <span className={`${PILL} relative z-10 bg-white text-transparent`}>
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>
            <ul
              className="absolute inset-0 z-20 flex"
              onPointerLeave={() => setActive(null)}
            >
              {links.map((item, index) => (
                <li key={item.href} data-reveal="label">
                  <Link
                    href={item.href}
                    onPointerEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onBlur={() => setActive(null)}
                    style={split(index)}
                    className={`group relative block outline-none after:absolute after:inset-x-0 after:-inset-y-2 transition-[padding] duration-500 ${EASE}`}
                  >
                    <span className={`${PILL} group-focus-visible:ring-2 group-focus-visible:ring-inset group-focus-visible:ring-[#171717]`}>
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div
            data-reveal="label"
            className="flex items-center gap-[calc(var(--h)*12)]"
          >
            {authLoading ? (
              <span
                aria-hidden="true"
                className="h-[calc(var(--h)*27)] w-24 animate-pulse rounded-[calc(var(--h)*11)] bg-[#171717]/8"
              />
            ) : user ? (
              <div ref={profileRef} className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  className={`inline-flex h-[calc(var(--h)*27)] cursor-pointer items-center gap-2 rounded-[calc(var(--h)*11)] bg-white pl-1.5 pr-3 text-[calc(var(--h)*10)] font-semibold uppercase leading-none text-[#171717] ring-1 ring-[#171717]/10 transition-colors duration-200 hover:bg-[#EBE7DF] ${FOCUS_RING}`}
                >
                  <span className="flex h-[calc(var(--h)*19)] w-[calc(var(--h)*19)] items-center justify-center rounded-full bg-[#D5E5A3] text-[calc(var(--h)*9)] font-bold text-[#171717]">
                    {userInitial}
                  </span>
                  <span className="max-w-[9rem] truncate">{userLabel}</span>
                </button>

                {profileOpen && (
                  <div
                    role="menu"
                    className={`absolute right-0 top-11 w-56 ${PANEL}`}
                  >
                    <div className="border-b border-[#171717]/8 px-3 py-2">
                      <p className="truncate text-xs font-semibold text-[#171717]">
                        {user.displayName || "Studio Member"}
                      </p>
                      <p className="truncate text-[11px] text-[#6F6D66]">
                        {user.email}
                      </p>
                    </div>
                    {!user.emailVerified && (
                      <Link
                        href={`/verify-email?email=${encodeURIComponent(user.email ?? "")}`}
                        onClick={() => setProfileOpen(false)}
                        role="menuitem"
                        className="mt-1 flex items-center justify-between rounded-md bg-[#D5E5A3]/45 px-3 py-2 text-[12px] font-medium text-[#171717] transition-colors hover:bg-[#D5E5A3]"
                      >
                        <span>Verify email</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#171717]" />
                      </Link>
                    )}
                    <button
                      type="button"
                      role="menuitem"
                      disabled={loggingOut}
                      onClick={handleLogout}
                      className="mt-1 flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left text-[12px] font-medium text-[#171717] transition-colors hover:bg-[#E7E3DA] disabled:opacity-50"
                    >
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{loggingOut ? "Signing out..." : "Logout"}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`rounded-sm px-1.5 py-1 text-[calc(var(--h)*10)] font-semibold uppercase leading-none text-[#171717]/80 transition-colors duration-200 hover:text-[#171717] ${FOCUS_RING}`}
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className={`${PILL} bg-[#171717] text-[#F4F2EC] transition-colors duration-300 hover:bg-[#D5E5A3] hover:text-[#171717] ${FOCUS_RING}`}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>

        <div data-reveal="label" className="md:hidden">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              closeSearch();
            }}
            aria-expanded={mobileOpen}
            aria-controls="studio-mobile-nav"
            className={`relative inline-flex h-10 min-w-[4.5rem] cursor-pointer items-center justify-center rounded-[10px] px-4 after:absolute after:-inset-0.5 text-[11px] font-semibold uppercase transition-colors duration-300 ${FOCUS_RING} ${
              mobileOpen ? "bg-[#8C8881] text-white" : "bg-white"
            }`}
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Always mounted so it can animate both ways; invisible removes it
          from the tab order while closed. */}
      <nav
        ref={menuRef}
        id="studio-mobile-nav"
        aria-label="Mobile navigation"
        data-lenis-prevent
        onBlur={(event) => {
          const next = event.relatedTarget as Node | null;
          if (next && !event.currentTarget.contains(next) && next !== menuButtonRef.current) {
            setMobileOpen(false);
          }
        }}
        className={`absolute right-[calc(var(--h)*26)] top-14 max-h-[calc(100svh-4rem)] w-[min(14rem,calc(100vw-2rem))] origin-top-right overflow-y-auto transition-[opacity,translate,scale,visibility] duration-300 md:hidden ${EASE} ${
          mobileOpen
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-95 opacity-0"
        }`}
      >
        <ul className={PANEL}>
          {links.map((item, index) => (
            <li
              key={item.href}
              style={{ transitionDelay: mobileOpen ? `${60 + index * 40}ms` : "0ms" }}
              className={`transition-[opacity,translate] duration-300 ${EASE} ${
                mobileOpen ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
              }`}
            >
              <Link
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-12 items-center rounded-md px-3 text-xs font-semibold uppercase transition-colors hover:bg-[#E7E3DA] active:bg-[#E7E3DA] ${FOCUS_RING}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
          {user ? (
            <>
              <li className="mt-1 border-t border-[#171717]/10 px-3 py-2">
                <p className="truncate text-xs font-semibold text-[#171717]">
                  {userLabel}
                </p>
                <p className="truncate text-[11px] text-[#6F6D66]">
                  {user.email}
                </p>
              </li>
              {!user.emailVerified && (
                <li>
                  <Link
                    href={`/verify-email?email=${encodeURIComponent(user.email ?? "")}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-10 items-center rounded-md bg-[#D5E5A3]/45 px-3 text-xs font-semibold uppercase text-[#171717] ${FOCUS_RING}`}
                  >
                    Verify Email
                  </Link>
                </li>
              )}
              <li>
                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={handleLogout}
                  className={`mt-1 flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#171717] px-3 text-xs font-semibold uppercase text-[#F4F2EC] transition-colors hover:bg-[#D5E5A3] hover:text-[#171717] disabled:opacity-50 ${FOCUS_RING}`}
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{loggingOut ? "Signing out..." : "Logout"}</span>
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="mt-1 border-t border-[#171717]/10 pt-1">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-11 items-center rounded-md px-3 text-xs font-semibold uppercase text-[#171717]/80 transition-colors hover:bg-[#E7E3DA] hover:text-[#171717] ${FOCUS_RING}`}
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className={`mt-1 flex min-h-11 items-center justify-center rounded-md bg-[#171717] px-3 text-xs font-semibold uppercase text-[#F4F2EC] transition-colors hover:bg-[#D5E5A3] hover:text-[#171717] ${FOCUS_RING}`}
                >
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
