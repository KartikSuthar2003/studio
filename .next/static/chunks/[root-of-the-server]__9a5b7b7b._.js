(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/studio/header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StudioHeader",
    ()=>StudioHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : "TURBOPACK unreachable";
const STUDIO_NAV_LINKS = [
    {
        label: "Work",
        href: "/work"
    },
    {
        label: "About",
        href: "/about"
    },
    {
        label: "Services",
        href: "/#services"
    },
    {
        label: "Contact",
        href: "/#contact"
    }
];
const FOCUS_RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EC]";
/** Space that opens on each side of the hovered pill. */ const SPLIT = "calc(var(--h) * 15)";
/** How far the neck pinches in from the top and bottom, in pill units of 27. */ const JOINED = 3.5;
const STRETCHED = 8.75;
/** The liquid joint between two pills, stretched to whatever width it is given. */ const neckPath = (pinch)=>"M0 0C25 0 30 ".concat(pinch, " 50 ").concat(pinch, "S75 0 100 0V27C75 27 70 ").concat(27 - pinch, " 50 ").concat(27 - pinch, "S25 27 0 27Z");
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
const PILL = "flex h-[calc(var(--h)*27)] items-center rounded-[calc(var(--h)*11)] px-[calc(var(--h)*15)] text-[calc(var(--h)*10)] font-semibold uppercase leading-none";
const PANEL = "rounded-[10px] bg-[#FBFAF7] p-1.5 shadow-[0_18px_40px_-24px_rgba(23,23,23,0.35)]";
function StudioHeader(param) {
    let { links = STUDIO_NAV_LINKS } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const headerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const searchRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const menuButtonRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const menuRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [mobileOpen, setMobileOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [searchOpen, setSearchOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const results = links.filter((item)=>item.label.toLowerCase().includes(query.trim().toLowerCase()));
    // One-shot reveal on load; the header is still afterwards.
    useIsomorphicLayoutEffect({
        "StudioHeader.useIsomorphicLayoutEffect": ()=>{
            const media = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].matchMedia(headerRef);
            media.add("(prefers-reduced-motion: no-preference)", {
                "StudioHeader.useIsomorphicLayoutEffect": ()=>{
                    const from = {
                        y: 14,
                        scale: 0.92,
                        autoAlpha: 0
                    };
                    const to = {
                        y: 0,
                        scale: 1,
                        autoAlpha: 1,
                        duration: 0.8,
                        ease: "power3.out",
                        clearProps: "transform,opacity,visibility"
                    };
                    const pills = {
                        ...to,
                        stagger: 0.08
                    };
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline().fromTo("[data-reveal='logo']", from, to, 0.05).fromTo("[data-reveal='search']", from, to, 0.17)// The white shapes and their labels are separate layers moving as one.
                    .fromTo("[data-reveal='shape']", from, pills, 0.28).fromTo("[data-reveal='label']", from, pills, 0.28);
                }
            }["StudioHeader.useIsomorphicLayoutEffect"]);
            return ({
                "StudioHeader.useIsomorphicLayoutEffect": ()=>media.revert()
            })["StudioHeader.useIsomorphicLayoutEffect"];
        }
    }["StudioHeader.useIsomorphicLayoutEffect"], []);
    // Pinch the necks beside the hovered pill, in step with the gap opening.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StudioHeader.useEffect": ()=>{
            var _headerRef_current;
            const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            (_headerRef_current = headerRef.current) === null || _headerRef_current === void 0 ? void 0 : _headerRef_current.querySelectorAll("[data-neck]").forEach({
                "StudioHeader.useEffect": (path)=>{
                    const joint = Number(path.dataset.neck);
                    const open = active === joint || active === joint - 1;
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(path, {
                        attr: {
                            d: neckPath(open ? STRETCHED : JOINED)
                        },
                        duration: still ? 0 : 0.5,
                        ease: "power4.out",
                        overwrite: true
                    });
                }
            }["StudioHeader.useEffect"]);
        }
    }["StudioHeader.useEffect"], [
        active
    ]);
    // Dismiss overlays with Escape, an outside press or a wider window.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StudioHeader.useEffect": ()=>{
            if (!searchOpen && !mobileOpen) return;
            const handleKeyDown = {
                "StudioHeader.useEffect.handleKeyDown": (event)=>{
                    var _menuButtonRef_current, _searchRef_current_querySelector, _searchRef_current;
                    if (event.key !== "Escape") return;
                    // Hand focus back to whatever opened the panel.
                    if (mobileOpen) (_menuButtonRef_current = menuButtonRef.current) === null || _menuButtonRef_current === void 0 ? void 0 : _menuButtonRef_current.focus();
                    else (_searchRef_current = searchRef.current) === null || _searchRef_current === void 0 ? void 0 : (_searchRef_current_querySelector = _searchRef_current.querySelector("button")) === null || _searchRef_current_querySelector === void 0 ? void 0 : _searchRef_current_querySelector.focus();
                    setSearchOpen(false);
                    setMobileOpen(false);
                }
            }["StudioHeader.useEffect.handleKeyDown"];
            const handlePointerDown = {
                "StudioHeader.useEffect.handlePointerDown": (event)=>{
                    var _searchRef_current, _menuRef_current, _menuButtonRef_current;
                    const target = event.target;
                    if (!((_searchRef_current = searchRef.current) === null || _searchRef_current === void 0 ? void 0 : _searchRef_current.contains(target))) setSearchOpen(false);
                    if (!((_menuRef_current = menuRef.current) === null || _menuRef_current === void 0 ? void 0 : _menuRef_current.contains(target)) && !((_menuButtonRef_current = menuButtonRef.current) === null || _menuButtonRef_current === void 0 ? void 0 : _menuButtonRef_current.contains(target))) {
                        setMobileOpen(false);
                    }
                }
            }["StudioHeader.useEffect.handlePointerDown"];
            const desktop = window.matchMedia("(min-width: 768px)");
            const handleDesktop = {
                "StudioHeader.useEffect.handleDesktop": ()=>{
                    if (desktop.matches) setMobileOpen(false);
                }
            }["StudioHeader.useEffect.handleDesktop"];
            window.addEventListener("keydown", handleKeyDown);
            window.addEventListener("pointerdown", handlePointerDown);
            desktop.addEventListener("change", handleDesktop);
            return ({
                "StudioHeader.useEffect": ()=>{
                    window.removeEventListener("keydown", handleKeyDown);
                    window.removeEventListener("pointerdown", handlePointerDown);
                    desktop.removeEventListener("change", handleDesktop);
                }
            })["StudioHeader.useEffect"];
        }
    }["StudioHeader.useEffect"], [
        searchOpen,
        mobileOpen
    ]);
    const closeSearch = ()=>{
        setSearchOpen(false);
        setQuery("");
    };
    const handleSearchSubmit = (event)=>{
        event.preventDefault();
        const first = results[0];
        if (!first) return;
        router.push(first.href);
        closeSearch();
    };
    /** Padding grows around the hovered item, so its hit area never slips away. */ const split = (index)=>({
            paddingLeft: active === index && index > 0 ? SPLIT : 0,
            paddingRight: active === index && index < links.length - 1 ? SPLIT : 0
        });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        ref: headerRef,
        "data-studio-header": true,
        className: "relative z-50 w-full bg-[#F4F2EC] text-[#171717] [--h:clamp(1.1px,100vw/1392,1.45px)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex h-16 items-center justify-between gap-4 px-[calc(var(--h)*26)] md:pr-[calc(var(--h)*40)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-reveal": "logo",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/",
                                    className: "-my-2.5 inline-flex rounded-sm py-2.5 text-[calc(var(--h)*22)] font-bold uppercase leading-none tracking-[-0.035em] transition-opacity duration-300 hover:opacity-70 ".concat(FOCUS_RING),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "STUDIO",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sup", {
                                                className: "ml-0.5 text-[0.42em] font-semibold tracking-normal",
                                                children: "®"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/header.tsx",
                                                lineNumber: 189,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/studio/header.tsx",
                                        lineNumber: 187,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/header.tsx",
                                    lineNumber: 183,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/header.tsx",
                                lineNumber: 182,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-reveal": "search",
                                className: "flex items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        className: "ml-[calc(var(--h)*15)] mr-[calc(var(--h)*4)] h-[calc(var(--h)*27)] w-px bg-[#171717]/10"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/header.tsx",
                                        lineNumber: 197,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: searchRef,
                                        className: "sm:relative",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>{
                                                    if (searchOpen) closeSearch();
                                                    else setSearchOpen(true);
                                                    setMobileOpen(false);
                                                },
                                                "aria-expanded": searchOpen,
                                                "aria-controls": "studio-search",
                                                "aria-label": searchOpen ? "Close search" : "Open search",
                                                className: "relative inline-flex h-8 w-8 cursor-pointer after:absolute after:-inset-1.5 items-center justify-center rounded-[10px] transition-colors duration-300 ".concat(FOCUS_RING, " ").concat(searchOpen ? "bg-[#8C8881] text-white" : "hover:bg-white"),
                                                children: searchOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                    className: "h-3.5 w-3.5",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio/header.tsx",
                                                    lineNumber: 217,
                                                    columnNumber: 19
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                    className: "h-[calc(var(--h)*13)] w-[calc(var(--h)*13)]",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio/header.tsx",
                                                    lineNumber: 219,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/header.tsx",
                                                lineNumber: 202,
                                                columnNumber: 15
                                            }, this),
                                            searchOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                id: "studio-search",
                                                className: "absolute inset-x-5 top-16 sm:absolute sm:inset-x-auto sm:left-0 sm:top-11 sm:w-56 ".concat(PANEL),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                        role: "search",
                                                        onSubmit: handleSearchSubmit,
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "search",
                                                            autoFocus: true,
                                                            value: query,
                                                            onChange: (event)=>setQuery(event.target.value),
                                                            "aria-label": "Search sections",
                                                            placeholder: "Search sections",
                                                            className: "w-full rounded-md bg-[#F4F2EC] px-3 py-2 text-sm outline-none placeholder:text-[#5C5B56] focus-visible:ring-2 focus-visible:ring-[#171717]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio/header.tsx",
                                                            lineNumber: 229,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio/header.tsx",
                                                        lineNumber: 228,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                        className: "mt-1",
                                                        children: [
                                                            results.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                        href: item.href,
                                                                        onClick: closeSearch,
                                                                        className: "block rounded-md px-3 py-2 text-[13px] transition-colors hover:bg-[#E7E3DA]",
                                                                        children: item.label
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/studio/header.tsx",
                                                                        lineNumber: 242,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                }, item.href, false, {
                                                                    fileName: "[project]/src/components/studio/header.tsx",
                                                                    lineNumber: 241,
                                                                    columnNumber: 23
                                                                }, this)),
                                                            results.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                className: "px-3 py-2 text-[13px] text-[#5C5B56]",
                                                                children: "No matching section"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/studio/header.tsx",
                                                                lineNumber: 252,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/studio/header.tsx",
                                                        lineNumber: 239,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/studio/header.tsx",
                                                lineNumber: 224,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/studio/header.tsx",
                                        lineNumber: 201,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio/header.tsx",
                                lineNumber: 196,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/header.tsx",
                        lineNumber: 181,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hidden items-center gap-[calc(var(--h)*18)] md:flex",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                "aria-label": "Primary navigation",
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        "aria-hidden": "true",
                                        className: "flex",
                                        children: links.map((item, index)=>{
                                            // The joint before this pill opens if either side is hovered.
                                            const open = active === index || active === index - 1;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                "data-reveal": "shape",
                                                className: "flex",
                                                children: [
                                                    index > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            width: open ? SPLIT : 0
                                                        },
                                                        className: "relative transition-[width] duration-500 ".concat(EASE),
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            viewBox: "0 0 100 27",
                                                            preserveAspectRatio: "none",
                                                            className: "absolute left-[calc(var(--h)*-11)] top-0 h-full w-[calc(100%+var(--h)*22)] overflow-visible",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                "data-neck": index,
                                                                d: neckPath(JOINED),
                                                                fill: "#FFFFFF"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/studio/header.tsx",
                                                                lineNumber: 282,
                                                                columnNumber: 27
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/studio/header.tsx",
                                                            lineNumber: 277,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio/header.tsx",
                                                        lineNumber: 273,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "".concat(PILL, " relative z-10 bg-white text-transparent"),
                                                        children: item.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio/header.tsx",
                                                        lineNumber: 286,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, item.href, true, {
                                                fileName: "[project]/src/components/studio/header.tsx",
                                                lineNumber: 271,
                                                columnNumber: 19
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/header.tsx",
                                        lineNumber: 266,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "absolute inset-0 z-20 flex",
                                        onPointerLeave: ()=>setActive(null),
                                        children: links.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                "data-reveal": "label",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: item.href,
                                                    onPointerEnter: ()=>setActive(index),
                                                    onFocus: ()=>setActive(index),
                                                    onBlur: ()=>setActive(null),
                                                    style: split(index),
                                                    className: "group relative block outline-none after:absolute after:inset-x-0 after:-inset-y-2 transition-[padding] duration-500 ".concat(EASE),
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "".concat(PILL, " group-focus-visible:ring-2 group-focus-visible:ring-inset group-focus-visible:ring-[#171717]"),
                                                        children: item.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio/header.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio/header.tsx",
                                                    lineNumber: 299,
                                                    columnNumber: 19
                                                }, this)
                                            }, item.href, false, {
                                                fileName: "[project]/src/components/studio/header.tsx",
                                                lineNumber: 298,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/header.tsx",
                                        lineNumber: 293,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio/header.tsx",
                                lineNumber: 264,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-reveal": "label",
                                className: "flex items-center gap-[calc(var(--h)*12)]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/login",
                                        className: "rounded-sm px-1.5 py-1 text-[calc(var(--h)*10)] font-semibold uppercase leading-none text-[#171717]/80 transition-colors duration-200 hover:text-[#171717] ".concat(FOCUS_RING),
                                        children: "Login"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/header.tsx",
                                        lineNumber: 320,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/signup",
                                        className: "".concat(PILL, " bg-[#171717] text-[#F4F2EC] transition-colors duration-300 hover:bg-[#D5E5A3] hover:text-[#171717] ").concat(FOCUS_RING),
                                        children: "Sign Up"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/header.tsx",
                                        lineNumber: 326,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio/header.tsx",
                                lineNumber: 316,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/header.tsx",
                        lineNumber: 263,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-reveal": "label",
                        className: "md:hidden",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            ref: menuButtonRef,
                            type: "button",
                            onClick: ()=>{
                                setMobileOpen((prev)=>!prev);
                                closeSearch();
                            },
                            "aria-expanded": mobileOpen,
                            "aria-controls": "studio-mobile-nav",
                            className: "relative inline-flex h-10 min-w-[4.5rem] cursor-pointer items-center justify-center rounded-[10px] px-4 after:absolute after:-inset-0.5 text-[11px] font-semibold uppercase transition-colors duration-300 ".concat(FOCUS_RING, " ").concat(mobileOpen ? "bg-[#8C8881] text-white" : "bg-white"),
                            children: mobileOpen ? "Close" : "Menu"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/header.tsx",
                            lineNumber: 336,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/header.tsx",
                        lineNumber: 335,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/header.tsx",
                lineNumber: 180,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                ref: menuRef,
                id: "studio-mobile-nav",
                "aria-label": "Mobile navigation",
                "data-lenis-prevent": true,
                onBlur: (event)=>{
                    const next = event.relatedTarget;
                    if (next && !event.currentTarget.contains(next) && next !== menuButtonRef.current) {
                        setMobileOpen(false);
                    }
                },
                className: "absolute right-[calc(var(--h)*26)] top-14 max-h-[calc(100svh-4rem)] w-[min(14rem,calc(100vw-2rem))] origin-top-right overflow-y-auto transition-[opacity,translate,scale,visibility] duration-300 md:hidden ".concat(EASE, " ").concat(mobileOpen ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-2 scale-95 opacity-0"),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: PANEL,
                    children: [
                        links.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                style: {
                                    transitionDelay: mobileOpen ? "".concat(60 + index * 40, "ms") : "0ms"
                                },
                                className: "transition-[opacity,translate] duration-300 ".concat(EASE, " ").concat(mobileOpen ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    onClick: ()=>setMobileOpen(false),
                                    className: "flex min-h-12 items-center rounded-md px-3 text-xs font-semibold uppercase transition-colors hover:bg-[#E7E3DA] active:bg-[#E7E3DA] ".concat(FOCUS_RING),
                                    children: item.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/header.tsx",
                                    lineNumber: 382,
                                    columnNumber: 15
                                }, this)
                            }, item.href, false, {
                                fileName: "[project]/src/components/studio/header.tsx",
                                lineNumber: 375,
                                columnNumber: 13
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: "mt-1 border-t border-[#171717]/10 pt-1",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/login",
                                onClick: ()=>setMobileOpen(false),
                                className: "flex min-h-11 items-center rounded-md px-3 text-xs font-semibold uppercase text-[#171717]/80 transition-colors hover:bg-[#E7E3DA] hover:text-[#171717] ".concat(FOCUS_RING),
                                children: "Login"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/header.tsx",
                                lineNumber: 392,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/header.tsx",
                            lineNumber: 391,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/signup",
                                onClick: ()=>setMobileOpen(false),
                                className: "mt-1 flex min-h-11 items-center justify-center rounded-md bg-[#171717] px-3 text-xs font-semibold uppercase text-[#F4F2EC] transition-colors hover:bg-[#D5E5A3] hover:text-[#171717] ".concat(FOCUS_RING),
                                children: "Sign Up"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/header.tsx",
                                lineNumber: 401,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/header.tsx",
                            lineNumber: 400,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/header.tsx",
                    lineNumber: 373,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/studio/header.tsx",
                lineNumber: 356,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/header.tsx",
        lineNumber: 175,
        columnNumber: 5
    }, this);
}
_s(StudioHeader, "mTNOVDFRep5LFL4avOvR/GpFAxk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        useIsomorphicLayoutEffect
    ];
});
_c = StudioHeader;
var _c;
__turbopack_context__.k.register(_c, "StudioHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/mockups/render-object.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RenderObject",
    ()=>RenderObject
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
;
;
function RenderObject(param) {
    let { name, className = "" } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        src: "/objects/".concat(name, ".webp"),
        alt: "",
        width: 360,
        height: 360,
        unoptimized: true,
        loading: "eager",
        className: className
    }, void 0, false, {
        fileName: "[project]/src/components/studio/mockups/render-object.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = RenderObject;
var _c;
__turbopack_context__.k.register(_c, "RenderObject");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/mockups/abstract-3d.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AbstractGlassRing3D",
    ()=>AbstractGlassRing3D,
    "AbstractOrb3D",
    ()=>AbstractOrb3D,
    "AbstractPrism3D",
    ()=>AbstractPrism3D
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$render$2d$object$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/mockups/render-object.tsx [app-client] (ecmascript)");
;
;
function AbstractOrb3D() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: "h-24 w-24 sm:h-28 sm:w-28",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$render$2d$object$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RenderObject"], {
            name: "orb",
            className: "h-full w-full"
        }, void 0, false, {
            fileName: "[project]/src/components/studio/mockups/abstract-3d.tsx",
            lineNumber: 7,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/studio/mockups/abstract-3d.tsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
_c = AbstractOrb3D;
function AbstractPrism3D() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: "relative h-28 w-16 rotate-[18deg] sm:h-32 sm:w-20",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$render$2d$object$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RenderObject"], {
            name: "pill",
            className: "absolute left-1/2 top-1/2 aspect-square h-[120%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
        }, void 0, false, {
            fileName: "[project]/src/components/studio/mockups/abstract-3d.tsx",
            lineNumber: 19,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/studio/mockups/abstract-3d.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_c1 = AbstractPrism3D;
function AbstractGlassRing3D() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: "relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border-[14px] sm:border-[16px] border-[#FAF9F4]/80 bg-transparent shadow-[0_22px_45px_-12px_rgba(23,23,23,0.16),inset_0_4px_12px_rgba(23,23,23,0.12)] backdrop-blur-md",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-full w-full rounded-full ring-1 ring-[#171717]/10"
            }, void 0, false, {
                fileName: "[project]/src/components/studio/mockups/abstract-3d.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute -inset-[15px] rounded-full ring-1 ring-inset ring-white/60"
            }, void 0, false, {
                fileName: "[project]/src/components/studio/mockups/abstract-3d.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/mockups/abstract-3d.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
_c2 = AbstractGlassRing3D;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "AbstractOrb3D");
__turbopack_context__.k.register(_c1, "AbstractPrism3D");
__turbopack_context__.k.register(_c2, "AbstractGlassRing3D");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/mockups/digital-product-pieces.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AbstractChromeSphere3D",
    ()=>AbstractChromeSphere3D,
    "AbstractSculptedTorus3D",
    ()=>AbstractSculptedTorus3D,
    "MobileFintechPreview",
    ()=>MobileFintechPreview,
    "MobilePulsePreview",
    ()=>MobilePulsePreview,
    "ProductAnalyticsDashboard",
    ()=>ProductAnalyticsDashboard,
    "ProductWorkspaceMockup",
    ()=>ProductWorkspaceMockup,
    "WebsiteCommerceScreenshot",
    ()=>WebsiteCommerceScreenshot,
    "WebsiteDarkShowcaseScreenshot",
    ()=>WebsiteDarkShowcaseScreenshot,
    "WebsiteEditorialScreenshot",
    ()=>WebsiteEditorialScreenshot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$render$2d$object$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/mockups/render-object.tsx [app-client] (ecmascript)");
;
;
function WebsiteEditorialScreenshot() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full overflow-hidden rounded-[6px] border border-[#171717]/12 bg-[#FAF9F4] shadow-[0_20px_48px_-14px_rgba(23,23,23,0.16)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between border-b border-[#171717]/8 bg-[#F4F2EC] px-2.5 py-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-1.5 w-1.5 rounded-full bg-[#171717]/25"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 14,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-1.5 w-1.5 rounded-full bg-[#171717]/25"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 15,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-1.5 w-1.5 rounded-full bg-[#D5E5A3]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 16,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 13,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-2 w-16 rounded-full bg-[#171717]/8"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-[6px] text-[#787670]",
                        children: "studio.io"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[7px] font-semibold tracking-[0.14em] text-[#171717]",
                                children: "ATELIER"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "h-1 w-4 rounded-full bg-[#171717]/20"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                        lineNumber: 28,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "h-1 w-4 rounded-full bg-[#171717]/20"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                        lineNumber: 29,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 27,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 grid grid-cols-12 gap-2 items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-span-7 space-y-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-2 w-11/12 rounded-[1px] bg-[#171717]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                        lineNumber: 34,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-2 w-8/12 rounded-[1px] bg-[#171717]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                        lineNumber: 35,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-1 w-9/12 rounded-full bg-[#171717]/25"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                        lineNumber: 36,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pt-1",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-block rounded-full bg-[#D5E5A3] px-2 py-0.5 text-[6px] font-semibold text-[#171717]",
                                            children: "Explore"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                            lineNumber: 38,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                        lineNumber: 37,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 33,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-span-5 aspect-[4/5] rounded-[4px] bg-gradient-to-br from-[#D5E5A3] via-[#E8E5DB] to-[#171717]/15 p-1.5 flex items-end",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-4 w-4 rounded-full bg-[#171717]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 44,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = WebsiteEditorialScreenshot;
function WebsiteDarkShowcaseScreenshot() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full overflow-hidden rounded-[6px] border border-[#171717]/18 bg-[#171717] text-[#F4F2EC] shadow-[0_24px_56px_-14px_rgba(23,23,23,0.32)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between border-b border-white/10 px-2.5 py-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-1.5 w-1.5 rounded-full bg-white/25"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 57,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-1.5 w-1.5 rounded-full bg-white/25"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 58,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-1.5 w-1.5 rounded-full bg-[#D5E5A3]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-[6px] text-white/45",
                        children: "case-study.app"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-2.5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-[4px] bg-gradient-to-r from-[#262623] to-[#1F211B] p-2.5 border border-white/8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[6px] uppercase tracking-[0.12em] text-[#D5E5A3]",
                                    children: "01 / Featured"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 68,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "h-2 w-2 rounded-full bg-[#D5E5A3]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 71,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-1.5 text-[9px] font-medium tracking-tight text-[#F4F2EC]",
                            children: "Spatial OS Design"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                            lineNumber: 73,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-2 grid grid-cols-3 gap-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-7 rounded-[2px] bg-[#D5E5A3]/85"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 77,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-7 rounded-[2px] bg-white/10"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 78,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-7 rounded-[2px] bg-white/15"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                    lineNumber: 66,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
_c1 = WebsiteDarkShowcaseScreenshot;
function WebsiteCommerceScreenshot() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full overflow-hidden rounded-[6px] border border-[#171717]/10 bg-[#FAF9F4] shadow-[0_18px_42px_-12px_rgba(23,23,23,0.14)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-1 border-b border-[#171717]/8 bg-[#F4F2EC] px-2 py-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h-1 w-1 rounded-full bg-[#171717]/30"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h-1 w-1 rounded-full bg-[#171717]/30"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mx-auto h-1.5 w-12 rounded-full bg-[#171717]/10"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 93,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-2.5 space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex aspect-[16/9] items-center justify-center rounded-[4px] bg-gradient-to-tr from-[#EAE6DC] to-[#D5E5A3]/55",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-7 w-7 rounded-full bg-[#171717] shadow-md ring-2 ring-[#FAF9F4]"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                            lineNumber: 97,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 96,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-1.5 w-12 rounded-full bg-[#171717]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                        lineNumber: 101,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-1 w-8 rounded-full bg-[#171717]/30"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                        lineNumber: 102,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 100,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "rounded-full bg-[#171717] px-2 py-0.5 font-mono text-[6px] text-[#D5E5A3]",
                                children: "$290"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 104,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 99,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
        lineNumber: 89,
        columnNumber: 5
    }, this);
}
_c2 = WebsiteCommerceScreenshot;
function ProductAnalyticsDashboard() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full overflow-hidden rounded-[12px] border border-[#171717]/10 bg-[#FAF9F4]/95 p-3 shadow-[0_22px_52px_-14px_rgba(23,23,23,0.16)] backdrop-blur-md",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between border-b border-[#171717]/8 pb-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[9px] font-semibold tracking-tight text-[#171717]",
                        children: "Product Velocity"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "rounded-full bg-[#D5E5A3] px-1.5 py-0.5 font-mono text-[7px] font-semibold text-[#171717]",
                        children: "+38.4%"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2.5 flex items-baseline justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-lg font-semibold tracking-tight text-[#171717]",
                        children: "94.2%"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-[7px] text-[#787670]",
                        children: "7d retention"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 flex h-10 items-end gap-1 rounded-[6px] bg-[#F4F2EC] p-1.5",
                "aria-hidden": "true",
                children: [
                    40,
                    62,
                    52,
                    78,
                    70,
                    96,
                    86
                ].map((h, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 rounded-[2px]",
                        style: {
                            height: "".concat(h, "%"),
                            backgroundColor: idx === 5 ? "#D5E5A3" : idx >= 3 ? "#171717" : "rgba(23,23,23,0.18)"
                        }
                    }, idx, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 132,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
        lineNumber: 115,
        columnNumber: 5
    }, this);
}
_c3 = ProductAnalyticsDashboard;
function ProductWorkspaceMockup() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full overflow-hidden rounded-[10px] border border-[#171717]/12 bg-[#171717] p-2.5 text-[#F4F2EC] shadow-[0_22px_50px_-14px_rgba(23,23,23,0.28)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between pb-2 border-b border-white/10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-[7px] uppercase tracking-[0.12em] text-white/60",
                        children: "Design Canvas"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h-1.5 w-1.5 rounded-full bg-[#D5E5A3]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 154,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                lineNumber: 150,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 grid grid-cols-12 gap-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col-span-4 space-y-1 rounded-[4px] bg-white/5 p-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-1 w-full rounded-full bg-[#D5E5A3]/80"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 158,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-1 w-4/5 rounded-full bg-white/25"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 159,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-1 w-3/5 rounded-full bg-white/20"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 160,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 157,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col-span-8 rounded-[4px] bg-white/5 p-1.5 flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 90 36",
                            className: "h-7 w-full",
                            "aria-hidden": "true",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M4 30 C 22 28, 30 12, 48 15 C 64 18, 72 6, 86 6",
                                    fill: "none",
                                    stroke: "#D5E5A3",
                                    strokeWidth: "2",
                                    strokeLinecap: "round"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 164,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: "86",
                                    cy: "6",
                                    r: "2.5",
                                    fill: "#D5E5A3"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 171,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                            lineNumber: 163,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                        lineNumber: 162,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                lineNumber: 156,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
        lineNumber: 149,
        columnNumber: 5
    }, this);
}
_c4 = ProductWorkspaceMockup;
function MobileFintechPreview() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full aspect-[9/18] rounded-[20px] border-[3px] border-[#171717] bg-[#171717] p-1 shadow-[0_26px_55px_-14px_rgba(23,23,23,0.3)]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-full flex-col justify-between rounded-[15px] bg-[#FAF9F4] p-2 text-[#171717]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto h-1.5 w-8 rounded-full bg-[#171717]"
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                    lineNumber: 183,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-1.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-[8px] bg-[#D5E5A3] p-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-mono text-[6px] uppercase tracking-[0.08em] text-[#171717]/65",
                                    children: "Balance"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 186,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-0.5 text-xs font-semibold tracking-tight",
                                    children: "$48,290"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 189,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                            lineNumber: 185,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-[6px] bg-[#F4F2EC] p-1.5 flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "h-1.5 w-8 rounded-full bg-[#171717]/65"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 194,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "h-2 w-2 rounded-full bg-[#171717]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 195,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                            lineNumber: 193,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-[6px] bg-[#F4F2EC] p-1.5 flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "h-1.5 w-10 rounded-full bg-[#171717]/40"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 198,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "h-2 w-2 rounded-full bg-[#D5E5A3]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                    lineNumber: 199,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                            lineNumber: 197,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                    lineNumber: 184,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto h-0.5 w-7 rounded-full bg-[#171717]/25"
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                    lineNumber: 202,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
            lineNumber: 182,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
        lineNumber: 181,
        columnNumber: 5
    }, this);
}
_c5 = MobileFintechPreview;
function MobilePulsePreview() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full aspect-[9/18] rounded-[18px] border-[3px] border-[#171717] bg-[#171717] p-1 shadow-[0_22px_48px_-14px_rgba(23,23,23,0.28)]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-full flex-col justify-between rounded-[13px] bg-[#1E1E1C] p-2 text-[#F4F2EC]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto h-1 w-7 rounded-full bg-white/25"
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                    lineNumber: 212,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "my-auto flex flex-col items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#D5E5A3] bg-[#171717]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[9px] font-semibold text-[#D5E5A3]",
                                children: "98"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                                lineNumber: 215,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                            lineNumber: 214,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-2 h-1 w-10 rounded-full bg-white/30"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                            lineNumber: 219,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                    lineNumber: 213,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-4 rounded-[5px] bg-[#D5E5A3]"
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
                    lineNumber: 221,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
            lineNumber: 211,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
        lineNumber: 210,
        columnNumber: 5
    }, this);
}
_c6 = MobilePulsePreview;
function AbstractChromeSphere3D() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: "aspect-square w-full",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$render$2d$object$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RenderObject"], {
            name: "chrome",
            className: "h-full w-full"
        }, void 0, false, {
            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
            lineNumber: 230,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
        lineNumber: 229,
        columnNumber: 5
    }, this);
}
_c7 = AbstractChromeSphere3D;
function AbstractSculptedTorus3D() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: "aspect-square w-full",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$render$2d$object$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RenderObject"], {
            name: "torus",
            className: "h-full w-full"
        }, void 0, false, {
            fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
            lineNumber: 238,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/studio/mockups/digital-product-pieces.tsx",
        lineNumber: 237,
        columnNumber: 5
    }, this);
}
_c8 = AbstractSculptedTorus3D;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8;
__turbopack_context__.k.register(_c, "WebsiteEditorialScreenshot");
__turbopack_context__.k.register(_c1, "WebsiteDarkShowcaseScreenshot");
__turbopack_context__.k.register(_c2, "WebsiteCommerceScreenshot");
__turbopack_context__.k.register(_c3, "ProductAnalyticsDashboard");
__turbopack_context__.k.register(_c4, "ProductWorkspaceMockup");
__turbopack_context__.k.register(_c5, "MobileFintechPreview");
__turbopack_context__.k.register(_c6, "MobilePulsePreview");
__turbopack_context__.k.register(_c7, "AbstractChromeSphere3D");
__turbopack_context__.k.register(_c8, "AbstractSculptedTorus3D");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/mockups/dashboard-mockup.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PrimaryDashboardMockup",
    ()=>PrimaryDashboardMockup,
    "SecondaryDashboardMockup",
    ()=>SecondaryDashboardMockup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-client] (ecmascript) <export default as Sparkles>");
;
;
const WEEKLY_BARS = [
    42,
    64,
    53,
    78,
    69,
    94,
    86
];
function PrimaryDashboardMockup() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-[260px] sm:w-[276px] lg:w-[228px] xl:w-[272px] rounded-[22px] border border-[#171717]/10 bg-[#FAF9F4]/95 p-4 shadow-[0_24px_60px_-15px_rgba(23,23,23,0.14)] backdrop-blur-md transition-shadow duration-500 hover:shadow-[0_32px_70px_-14px_rgba(23,23,23,0.22)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between pb-3 border-b border-[#171717]/8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex h-6 w-6 items-center justify-center rounded-lg bg-[#171717] text-[#D5E5A3]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                    className: "h-3.5 w-3.5",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                    lineNumber: 14,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                lineNumber: 13,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] font-semibold tracking-tight text-[#171717]",
                                        children: "Product Velocity"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                        lineNumber: 17,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[9px] text-[#787670]",
                                        children: "Q4 Release Metrics"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                        lineNumber: 20,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                lineNumber: 16,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 12,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-flex items-center gap-0.5 rounded-full bg-[#D5E5A3] px-2 py-0.5 text-[10px] font-semibold text-[#171717]",
                        children: [
                            "+38.4%",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                className: "h-2.5 w-2.5",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                lineNumber: 25,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-3.5 flex items-end justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[10px] uppercase tracking-[0.08em] text-[#787670]",
                                children: "Active Retention"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                lineNumber: 31,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-0.5 text-2xl font-semibold tracking-tight text-[#171717]",
                                children: [
                                    "94.2",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm font-medium text-[#787670]",
                                        children: "%"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                        lineNumber: 35,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                lineNumber: 34,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-[10px] text-[#52514D]",
                        children: "7d avg"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "mt-3.5 flex h-16 items-end justify-between gap-1.5 rounded-xl bg-[#F4F2EC] p-2.5",
                children: WEEKLY_BARS.map((height, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 rounded-[5px] transition-all",
                        style: {
                            height: "".concat(height, "%"),
                            backgroundColor: index === 5 ? "#D5E5A3" : index >= 3 ? "#171717" : "rgba(23,23,23,0.16)"
                        }
                    }, index, false, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 46,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-3 flex items-center justify-between text-[10px] text-[#52514D]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-flex items-center gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-1.5 w-1.5 rounded-full bg-[#D5E5A3] ring-1 ring-[#171717]/20"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this),
                            "Design System v3"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-[9px] text-[#787670]",
                        children: "LIVE"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = PrimaryDashboardMockup;
function SecondaryDashboardMockup() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-[248px] sm:w-[268px] lg:w-[224px] xl:w-[268px] rounded-[22px] border border-[#171717]/15 bg-[#171717] p-4 text-[#F4F2EC] shadow-[0_28px_65px_-16px_rgba(23,23,23,0.32)] transition-shadow duration-500 hover:shadow-[0_34px_75px_-14px_rgba(23,23,23,0.42)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-[10px] uppercase tracking-[0.12em] text-[#F4F2EC]/60",
                        children: "Conversion Flow"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h-2 w-2 rounded-full bg-[#D5E5A3]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-3 flex items-baseline justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xl font-semibold tracking-tight text-[#F4F2EC]",
                        children: "$248,900"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "rounded-full bg-[#D5E5A3]/15 px-2 py-0.5 font-mono text-[10px] text-[#D5E5A3]",
                        children: "+19.2%"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 220 56",
                className: "mt-3 h-12 w-full overflow-visible",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                            id: "studioLimeArea",
                            x1: "0",
                            y1: "0",
                            x2: "0",
                            y2: "1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                    offset: "0%",
                                    stopColor: "#D5E5A3",
                                    stopOpacity: "0.35"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                    lineNumber: 97,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                    offset: "100%",
                                    stopColor: "#D5E5A3",
                                    stopOpacity: "0"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                    lineNumber: 98,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                            lineNumber: 96,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 44 C 28 42, 42 26, 70 28 C 98 30, 112 14, 140 18 C 168 22, 188 6, 220 8 L 220 56 L 0 56 Z",
                        fill: "url(#studioLimeArea)"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 101,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M0 44 C 28 42, 42 26, 70 28 C 98 30, 112 14, 140 18 C 168 22, 188 6, 220 8",
                        fill: "none",
                        stroke: "#D5E5A3",
                        strokeWidth: "2",
                        strokeLinecap: "round"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "220",
                        cy: "8",
                        r: "3.5",
                        fill: "#D5E5A3"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-xl bg-white/5 px-2.5 py-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[9px] text-[#F4F2EC]/55",
                                children: "Latency"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                lineNumber: 117,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-0.5 font-mono text-xs font-medium text-[#F4F2EC]",
                                children: "14ms"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                lineNumber: 118,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-xl bg-white/5 px-2.5 py-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[9px] text-[#F4F2EC]/55",
                                children: "Core Score"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                lineNumber: 123,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-0.5 font-mono text-xs font-medium text-[#D5E5A3]",
                                children: "99 / 100"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                                lineNumber: 124,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/mockups/dashboard-mockup.tsx",
        lineNumber: 73,
        columnNumber: 5
    }, this);
}
_c1 = SecondaryDashboardMockup;
var _c, _c1;
__turbopack_context__.k.register(_c, "PrimaryDashboardMockup");
__turbopack_context__.k.register(_c1, "SecondaryDashboardMockup");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/mockups/smartphone-mockup.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SmartphoneMockup",
    ()=>SmartphoneMockup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
;
;
function SmartphoneMockup() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-[156px] sm:w-[202px] lg:w-[174px] xl:w-[202px] rounded-[30px] sm:rounded-[34px] border-[4px] sm:border-[5px] border-[#171717] bg-[#171717] p-1 sm:p-1.5 shadow-[0_32px_70px_-16px_rgba(23,23,23,0.34)] transition-shadow duration-500 hover:shadow-[0_38px_80px_-14px_rgba(23,23,23,0.42)]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative overflow-hidden rounded-[26px] bg-[#FAF9F4] px-3.5 pt-2.5 pb-3 text-[#171717]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "aria-hidden": "true",
                    className: "mx-auto mb-3 h-3.5 w-16 rounded-full bg-[#171717]"
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                    lineNumber: 11,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[9px] uppercase tracking-[0.1em] text-[#787670]",
                                    children: "Studio OS"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                                    lineNumber: 18,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-semibold tracking-tight",
                                    children: "Launch Ready"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                                    lineNumber: 21,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                            lineNumber: 17,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "flex h-6 w-6 items-center justify-center rounded-full bg-[#171717] text-[#F4F2EC]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                className: "h-3 w-3",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                            lineNumber: 25,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                    lineNumber: 16,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-3 rounded-2xl bg-[#D5E5A3] p-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[9px] font-medium uppercase tracking-[0.08em] text-[#171717]/70",
                            children: "Sprint Impact"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-1 text-lg font-semibold tracking-tight text-[#171717]",
                            children: "+142%"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                            lineNumber: 35,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#171717]/15",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-full w-4/5 rounded-full bg-[#171717]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                                lineNumber: 39,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                            lineNumber: 38,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-3 space-y-1.5",
                    children: [
                        "Design Tokens",
                        "Motion System"
                    ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between rounded-xl border border-[#171717]/8 bg-[#F4F2EC] px-2.5 py-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[10px] font-medium text-[#171717]",
                                    children: item
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                                    lineNumber: 50,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex h-4 w-4 items-center justify-center rounded-full bg-[#171717] text-[#D5E5A3]",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                        className: "h-2.5 w-2.5",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                                        lineNumber: 54,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                                    lineNumber: 53,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, item, true, {
                            fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                            lineNumber: 46,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                    lineNumber: 44,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "aria-hidden": "true",
                    className: "mx-auto mt-3.5 h-1 w-14 rounded-full bg-[#171717]/20"
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
                    lineNumber: 61,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/studio/mockups/smartphone-mockup.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = SmartphoneMockup;
var _c;
__turbopack_context__.k.register(_c, "SmartphoneMockup");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/hero.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StudioHero",
    ()=>StudioHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$abstract$2d$3d$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/mockups/abstract-3d.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/mockups/digital-product-pieces.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$dashboard$2d$mockup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/mockups/dashboard-mockup.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$smartphone$2d$mockup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/mockups/smartphone-mockup.tsx [app-client] (ecmascript)");
;
;
;
;
;
;
;
/**
 * 14 asymmetrically distributed UI mockups, website screenshots, mobile previews,
 * and abstract 3D objects across the full hero perimeter with clear negative space
 * around the centered headline and CTAs.
 */ const TUNNEL_ITEMS = [
    {
        id: "tunnel-website-editorial",
        positionClass: "left-[4%] top-[7%] w-[178px] xl:w-[208px] z-[15]",
        depth: 42,
        startZ: -1140,
        endZ: 360,
        startScale: 0.34,
        endScale: 1.18,
        startX: 44,
        startY: 28,
        endX: -90,
        endY: -55,
        startRotate: -9,
        endRotate: 3,
        startRotateX: 6,
        endRotateX: -3,
        startRotateY: 8,
        endRotateY: -4,
        peakOpacity: 0.96,
        startBlur: 6,
        duration: 8.8,
        startPhase: 0.12,
        scrollY: -360,
        scrollX: -24,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WebsiteEditorialScreenshot"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 79,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "tunnel-chrome-sphere",
        positionClass: "left-[20%] top-[21%] w-[50px] xl:w-[58px] z-[4]",
        depth: 18,
        startZ: -1340,
        endZ: 290,
        startScale: 0.28,
        endScale: 1.12,
        startX: 28,
        startY: 22,
        endX: -65,
        endY: -48,
        startRotate: -12,
        endRotate: 8,
        startRotateX: 0,
        endRotateX: 0,
        startRotateY: 0,
        endRotateY: 0,
        peakOpacity: 0.72,
        startBlur: 7,
        duration: 12.2,
        startPhase: 0.44,
        scrollY: -180,
        scrollX: -12,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AbstractChromeSphere3D"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 105,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "tunnel-orb-top",
        positionClass: "left-[31%] top-[6%] w-[62px] xl:w-[72px] z-[6]",
        depth: 24,
        startZ: -1250,
        endZ: 320,
        startScale: 0.28,
        endScale: 1.14,
        startX: 16,
        startY: 32,
        endX: -48,
        endY: -72,
        startRotate: -14,
        endRotate: 10,
        startRotateX: 5,
        endRotateX: -4,
        startRotateY: -6,
        endRotateY: 4,
        peakOpacity: 0.85,
        startBlur: 6,
        duration: 10.4,
        startPhase: 0.64,
        scrollY: -220,
        scrollX: -8,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$abstract$2d$3d$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AbstractOrb3D"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 131,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "tunnel-workspace-top-right",
        positionClass: "right-[22%] top-[8%] w-[162px] xl:w-[188px] z-[8]",
        depth: 32,
        startZ: -1180,
        endZ: 350,
        startScale: 0.32,
        endScale: 1.18,
        startX: -24,
        startY: 32,
        endX: 68,
        endY: -64,
        startRotate: 8,
        endRotate: -4,
        startRotateX: 7,
        endRotateX: -3,
        startRotateY: -9,
        endRotateY: 5,
        peakOpacity: 0.9,
        startBlur: 6,
        duration: 8.2,
        startPhase: 0.38,
        scrollY: -290,
        scrollX: 18,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductWorkspaceMockup"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 157,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "tunnel-smartphone-top-right",
        positionClass: "right-[4.5%] top-[10%] w-[132px] xl:w-[152px] z-[15]",
        depth: 48,
        startZ: -1100,
        endZ: 390,
        startScale: 0.34,
        endScale: 1.2,
        startX: -48,
        startY: 22,
        endX: 95,
        endY: -48,
        startRotate: 11,
        endRotate: -3,
        startRotateX: 6,
        endRotateX: -4,
        startRotateY: -10,
        endRotateY: 4,
        peakOpacity: 1,
        startBlur: 5,
        duration: 9.7,
        startPhase: 0.82,
        scrollY: -410,
        scrollX: 28,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$smartphone$2d$mockup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SmartphoneMockup"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 183,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "tunnel-analytics-mid-left",
        positionClass: "left-[2.5%] top-[33%] w-[154px] xl:w-[180px] z-[8]",
        depth: 30,
        startZ: -1220,
        endZ: 360,
        startScale: 0.3,
        endScale: 1.16,
        startX: 52,
        startY: 12,
        endX: -108,
        endY: -22,
        startRotate: -10,
        endRotate: 4,
        startRotateX: 4,
        endRotateX: -3,
        startRotateY: 10,
        endRotateY: -4,
        peakOpacity: 0.9,
        startBlur: 6,
        duration: 10.8,
        startPhase: 0.48,
        scrollY: -280,
        scrollX: -24,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductAnalyticsDashboard"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 209,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "tunnel-mobile-pulse-mid-right",
        positionClass: "right-[3%] top-[34%] w-[92px] xl:w-[106px] z-[8]",
        depth: 34,
        startZ: -1160,
        endZ: 370,
        startScale: 0.32,
        endScale: 1.18,
        startX: -48,
        startY: 10,
        endX: 100,
        endY: -18,
        startRotate: 9,
        endRotate: -5,
        startRotateX: -4,
        endRotateX: 4,
        startRotateY: -9,
        endRotateY: 4,
        peakOpacity: 0.92,
        startBlur: 6,
        duration: 7.7,
        startPhase: 0.24,
        scrollY: -310,
        scrollX: 22,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MobilePulsePreview"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 235,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "tunnel-primary-dashboard-left",
        positionClass: "left-[6.5%] top-[55%] w-[200px] xl:w-[232px] z-[15]",
        depth: 46,
        startZ: -1080,
        endZ: 380,
        startScale: 0.35,
        endScale: 1.2,
        startX: 54,
        startY: -10,
        endX: -102,
        endY: 44,
        startRotate: -7,
        endRotate: 3,
        startRotateX: -5,
        endRotateX: 3,
        startRotateY: 9,
        endRotateY: -4,
        peakOpacity: 0.98,
        startBlur: 5,
        duration: 9.3,
        startPhase: 0.74,
        scrollY: -400,
        scrollX: -28,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$dashboard$2d$mockup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PrimaryDashboardMockup"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 261,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "tunnel-prism-mid-right",
        positionClass: "right-[14%] top-[49%] w-[48px] xl:w-[56px] z-[4]",
        depth: 20,
        startZ: -1300,
        endZ: 300,
        startScale: 0.28,
        endScale: 1.12,
        startX: -32,
        startY: -12,
        endX: 74,
        endY: 26,
        startRotate: 14,
        endRotate: -8,
        startRotateX: -6,
        endRotateX: 5,
        startRotateY: -8,
        endRotateY: 6,
        peakOpacity: 0.68,
        startBlur: 7,
        duration: 11.2,
        startPhase: 0.56,
        scrollY: -190,
        scrollX: 14,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$abstract$2d$3d$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AbstractPrism3D"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 287,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "tunnel-commerce-bottom-left",
        positionClass: "left-[3.5%] top-[76%] w-[150px] xl:w-[174px] z-[8]",
        depth: 28,
        startZ: -1200,
        endZ: 350,
        startScale: 0.3,
        endScale: 1.16,
        startX: 46,
        startY: -32,
        endX: -94,
        endY: 74,
        startRotate: -11,
        endRotate: 4,
        startRotateX: -6,
        endRotateX: 4,
        startRotateY: 7,
        endRotateY: -4,
        peakOpacity: 0.88,
        startBlur: 6,
        duration: 9.9,
        startPhase: 0.05,
        scrollY: -260,
        scrollX: -18,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WebsiteCommerceScreenshot"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 313,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "tunnel-mobile-fintech-lower-left",
        positionClass: "left-[24%] top-[72%] w-[108px] xl:w-[124px] z-[15]",
        depth: 50,
        startZ: -1140,
        endZ: 380,
        startScale: 0.32,
        endScale: 1.2,
        startX: 22,
        startY: -36,
        endX: -66,
        endY: 84,
        startRotate: 7,
        endRotate: -4,
        startRotateX: -7,
        endRotateX: 4,
        startRotateY: 8,
        endRotateY: -4,
        peakOpacity: 0.98,
        startBlur: 5,
        duration: 8.6,
        startPhase: 0.91,
        scrollY: -430,
        scrollX: -16,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MobileFintechPreview"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 339,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "tunnel-torus-bottom-center",
        positionClass: "left-[46%] top-[79%] w-[66px] xl:w-[76px] z-[6]",
        depth: 22,
        startZ: -1280,
        endZ: 310,
        startScale: 0.28,
        endScale: 1.14,
        startX: -10,
        startY: -28,
        endX: 24,
        endY: 76,
        startRotate: -12,
        endRotate: 10,
        startRotateX: -8,
        endRotateX: 6,
        startRotateY: 5,
        endRotateY: -5,
        peakOpacity: 0.82,
        startBlur: 6,
        duration: 11.8,
        startPhase: 0.32,
        scrollY: -230,
        scrollX: 8,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AbstractSculptedTorus3D"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 365,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "tunnel-dark-website-lower-right",
        positionClass: "right-[24%] top-[71%] w-[172px] xl:w-[198px] z-[15]",
        depth: 40,
        startZ: -1120,
        endZ: 370,
        startScale: 0.34,
        endScale: 1.18,
        startX: -26,
        startY: -36,
        endX: 62,
        endY: 78,
        startRotate: -8,
        endRotate: 4,
        startRotateX: -6,
        endRotateX: 4,
        startRotateY: -8,
        endRotateY: 4,
        peakOpacity: 0.95,
        startBlur: 5,
        duration: 9.1,
        startPhase: 0.59,
        scrollY: -370,
        scrollX: 16,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WebsiteDarkShowcaseScreenshot"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 391,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "tunnel-secondary-dashboard-right",
        positionClass: "right-[4.5%] top-[66%] w-[202px] xl:w-[236px] z-[15]",
        depth: 48,
        startZ: -1090,
        endZ: 385,
        startScale: 0.35,
        endScale: 1.2,
        startX: -50,
        startY: -26,
        endX: 102,
        endY: 64,
        startRotate: 8,
        endRotate: -3,
        startRotateX: -5,
        endRotateX: 3,
        startRotateY: -10,
        endRotateY: 4,
        peakOpacity: 0.98,
        startBlur: 5,
        duration: 10.5,
        startPhase: 0.19,
        scrollY: -420,
        scrollX: 26,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$dashboard$2d$mockup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SecondaryDashboardMockup"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 417,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    }
];
const COMPACT_ITEMS = [
    {
        id: "compact-website",
        cellClass: "w-full max-w-[200px]",
        duration: 7.7,
        phase: 0.14,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WebsiteEditorialScreenshot"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 434,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "compact-fintech",
        cellClass: "w-[min(114px,30vw)]",
        duration: 8.6,
        phase: 0.42,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MobileFintechPreview"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 441,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "compact-dashboard-primary",
        cellClass: "col-span-2 justify-self-start",
        duration: 9.3,
        phase: 0.7,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$dashboard$2d$mockup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PrimaryDashboardMockup"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 448,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    },
    {
        id: "compact-dashboard-secondary",
        cellClass: "col-span-2 justify-self-end",
        duration: 8.9,
        phase: 0.28,
        element: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$dashboard$2d$mockup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SecondaryDashboardMockup"], {}, void 0, false, {
            fileName: "[project]/src/components/studio/hero.tsx",
            lineNumber: 455,
            columnNumber: 14
        }, ("TURBOPACK compile-time value", void 0))
    }
];
function StudioHero() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "hero",
        "data-hero-root": true,
        className: "relative overflow-x-clip bg-[#F4F2EC] lg:min-h-[145svh] motion-reduce:lg:min-h-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                "data-tunnel-group": "desktop",
                className: "pointer-events-none fixed inset-0 z-10 hidden overflow-hidden lg:block motion-reduce:absolute motion-reduce:bottom-auto motion-reduce:h-svh",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-x-0 bottom-0 top-16 [perspective:1100px] [transform-style:preserve-3d]",
                    children: TUNNEL_ITEMS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-scroll-layer": true,
                            "data-scroll-y": item.scrollY,
                            "data-scroll-x": item.scrollX,
                            className: "absolute will-change-transform [transform-style:preserve-3d] ".concat(item.positionClass),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-parallax-layer": true,
                                "data-depth": item.depth,
                                className: "will-change-transform [transform-style:preserve-3d]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "data-tunnel-layer": true,
                                    "data-start-z": item.startZ,
                                    "data-end-z": item.endZ,
                                    "data-start-scale": item.startScale,
                                    "data-end-scale": item.endScale,
                                    "data-start-x": item.startX,
                                    "data-start-y": item.startY,
                                    "data-end-x": item.endX,
                                    "data-end-y": item.endY,
                                    "data-start-rotate": item.startRotate,
                                    "data-end-rotate": item.endRotate,
                                    "data-start-rx": item.startRotateX,
                                    "data-end-rx": item.endRotateX,
                                    "data-start-ry": item.startRotateY,
                                    "data-end-ry": item.endRotateY,
                                    "data-peak-opacity": item.peakOpacity,
                                    "data-start-blur": item.startBlur,
                                    "data-duration": item.duration,
                                    "data-start-phase": item.startPhase,
                                    className: "will-change-[transform,opacity,filter]",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "motion-reduce:scale-[0.7] min-[1920px]:scale-[1.3] min-[2400px]:scale-[1.65] motion-reduce:min-[1920px]:scale-100",
                                        children: item.element
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/hero.tsx",
                                        lineNumber: 513,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/hero.tsx",
                                    lineNumber: 490,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/hero.tsx",
                                lineNumber: 485,
                                columnNumber: 15
                            }, this)
                        }, item.id, false, {
                            fileName: "[project]/src/components/studio/hero.tsx",
                            lineNumber: 478,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/hero.tsx",
                    lineNumber: 476,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/studio/hero.tsx",
                lineNumber: 471,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-20 flex min-h-[max(24rem,calc(100svh-13rem))] flex-col items-center justify-center px-5 py-12 short:min-h-0 short:py-10 text-center sm:px-8 lg:sticky lg:top-16 lg:min-h-[calc(100svh-4rem)] lg:h-[calc(100svh-4rem)] lg:py-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": "true",
                        className: "pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-[300px] w-[90%] max-w-[780px] -translate-y-1/2 rounded-full blur-2xl",
                        style: {
                            background: "radial-gradient(ellipse at center, rgba(244,242,236,0.96) 42%, rgba(244,242,236,0.75) 70%, rgba(244,242,236,0) 100%)"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/hero.tsx",
                        lineNumber: 526,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-hero-content": true,
                        className: "mx-auto flex w-full max-w-4xl flex-col items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-[clamp(2.35rem,4.7vw,4.55rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[#171717] lg:whitespace-nowrap min-[1920px]:text-[3.8vw]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "block overflow-hidden pb-1",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "data-hero-line": true,
                                        className: "block will-change-transform",
                                        children: "We design what's next."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/hero.tsx",
                                        lineNumber: 541,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/hero.tsx",
                                    lineNumber: 540,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/hero.tsx",
                                lineNumber: 539,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                "data-hero-subtitle": true,
                                className: "mt-4 text-base font-normal tracking-[-0.01em] text-[#52514D] sm:mt-5 sm:text-lg min-[1920px]:text-[1vw]",
                                children: "Digital products. Meaningful experiences."
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/hero.tsx",
                                lineNumber: 547,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-hero-actions": true,
                                className: "mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:mt-10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "#work",
                                        className: "group inline-flex items-center gap-2.5 min-h-11 rounded-full bg-[#171717] py-2 pl-5 pr-2 text-xs font-medium tracking-[0.02em] text-[#F4F2EC] transition-all duration-300 hover:bg-[#262624] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EC]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Explore Our Work"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/hero.tsx",
                                                lineNumber: 562,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "flex h-7 w-7 items-center justify-center rounded-full bg-[#D5E5A3] text-[#171717] transition-transform duration-300 group-hover:rotate-45",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                    className: "h-3.5 w-3.5",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio/hero.tsx",
                                                    lineNumber: 564,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/hero.tsx",
                                                lineNumber: 563,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/studio/hero.tsx",
                                        lineNumber: 558,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "#contact",
                                        className: "inline-flex min-h-11 items-center justify-center rounded-full border border-[#171717]/15 bg-[#D5E5A3] px-5 py-2.5 text-xs font-medium tracking-[0.02em] text-[#171717] transition-all duration-300 hover:bg-[#C8DC8C] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EC]",
                                        children: "Let's Talk"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/hero.tsx",
                                        lineNumber: 568,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio/hero.tsx",
                                lineNumber: 554,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/hero.tsx",
                        lineNumber: 535,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/hero.tsx",
                lineNumber: 524,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                "data-compact-stage": true,
                className: "relative z-10 mx-auto max-w-md overflow-hidden px-5 pb-16 sm:max-w-lg sm:px-8 lg:hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 items-center justify-items-center gap-x-4 gap-y-6",
                    children: COMPACT_ITEMS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-compact-item": true,
                            className: item.cellClass,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-float": true,
                                "data-duration": item.duration,
                                "data-start-phase": item.phase,
                                children: item.element
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/hero.tsx",
                                lineNumber: 587,
                                columnNumber: 15
                            }, this)
                        }, item.id, false, {
                            fileName: "[project]/src/components/studio/hero.tsx",
                            lineNumber: 586,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/hero.tsx",
                    lineNumber: 584,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/studio/hero.tsx",
                lineNumber: 579,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/hero.tsx",
        lineNumber: 465,
        columnNumber: 5
    }, this);
}
_c = StudioHero;
var _c;
__turbopack_context__.k.register(_c, "StudioHero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/studio-experience.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StudioExperience",
    ()=>StudioExperience
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lenis/dist/lenis.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : "TURBOPACK unreachable";
/** Continuous 3D fly-through from deep background past the camera (lg+). */ function flyThrough(heroRoot, reach) {
    const group = heroRoot.querySelector("[data-tunnel-group='desktop']");
    if (!group) return [];
    // Gentle group fade-in so pre-progressed items appear smoothly.
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from(group, {
        opacity: 0,
        duration: 0.9,
        ease: "power2.out",
        clearProps: "opacity"
    });
    return Array.from(group.querySelectorAll("[data-tunnel-layer]")).map((el)=>{
        const value = (key, fallback)=>{
            var _el_dataset_key;
            return Number((_el_dataset_key = el.dataset[key]) !== null && _el_dataset_key !== void 0 ? _el_dataset_key : fallback);
        };
        const duration = value("duration", 15);
        const startBlur = value("startBlur", 6);
        const timeline = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
            repeat: -1
        });
        timeline.fromTo(el, {
            z: value("startZ", -1200),
            scale: value("startScale", 0.32),
            x: value("startX", 0) * reach,
            y: value("startY", 0) * reach,
            rotationZ: value("startRotate", -8),
            rotationX: value("startRx", 0),
            rotationY: value("startRy", 0)
        }, {
            z: value("endZ", 360),
            scale: value("endScale", 1.18),
            x: value("endX", 0) * reach,
            y: value("endY", 0) * reach,
            rotationZ: value("endRotate", 4),
            rotationX: value("endRx", 0),
            rotationY: value("endRy", 0),
            duration,
            ease: "power1.in",
            force3D: true
        }, 0);
        // Fade in from the background, hold, fade out before the reset.
        timeline.fromTo(el, {
            opacity: 0
        }, {
            opacity: value("peakOpacity", 0.95),
            duration: duration * 0.32,
            ease: "power2.out"
        }, 0).to(el, {
            opacity: 0,
            duration: duration * 0.24,
            ease: "power2.in"
        }, duration * 0.76);
        if (startBlur > 0) {
            timeline.fromTo(el, {
                filter: "blur(".concat(startBlur, "px)")
            }, {
                filter: "blur(0px)",
                duration: duration * 0.42,
                ease: "power2.out"
            }, 0).to(el, {
                filter: "blur(3px)",
                duration: duration * 0.18,
                ease: "power1.in"
            }, duration * 0.82);
        }
        // Staggered phases keep items streaming across all depths.
        return timeline.progress(value("startPhase", 0));
    });
}
/** Phones and tablets: items rise into view once, then drift a few pixels. */ function gentleFloat(heroRoot) {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(heroRoot.querySelectorAll("[data-compact-item]")).forEach((el)=>{
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from(el, {
            y: 36,
            scale: 0.92,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: el,
                start: "top 94%",
                once: true
            }
        });
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(heroRoot.querySelectorAll("[data-float]")).map((el)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(el, {
            y: -6,
            rotation: -1.2
        }, {
            y: 6,
            rotation: 1.2,
            duration: Number(el.dataset.duration) / 2,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true
        }).progress(Number(el.dataset.startPhase)));
}
/** Items disperse as the hero scrolls away. */ function scrollDispersion(heroRoot, reach) {
    const timeline = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
        scrollTrigger: {
            trigger: heroRoot,
            start: "top top",
            end: "bottom top",
            scrub: 0.9
        }
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray(heroRoot.querySelectorAll("[data-scroll-layer]")).forEach((el)=>{
        var _el_dataset_scrollY, _el_dataset_scrollX;
        timeline.to(el, {
            y: Number((_el_dataset_scrollY = el.dataset.scrollY) !== null && _el_dataset_scrollY !== void 0 ? _el_dataset_scrollY : -220) * reach,
            x: Number((_el_dataset_scrollX = el.dataset.scrollX) !== null && _el_dataset_scrollX !== void 0 ? _el_dataset_scrollX : 0) * reach,
            ease: "none"
        }, 0);
    });
}
/** Subtle 3D parallax that follows a mouse. Returns its own cleanup. */ function pointerParallax() {
    const targets = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-parallax-layer]").map((el)=>{
        var _el_dataset_depth;
        return {
            xTo: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(el, "x", {
                duration: 0.95,
                ease: "power3.out"
            }),
            yTo: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(el, "y", {
                duration: 0.95,
                ease: "power3.out"
            }),
            rxTo: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(el, "rotationX", {
                duration: 1.05,
                ease: "power3.out"
            }),
            ryTo: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(el, "rotationY", {
                duration: 1.05,
                ease: "power3.out"
            }),
            depth: Number((_el_dataset_depth = el.dataset.depth) !== null && _el_dataset_depth !== void 0 ? _el_dataset_depth : 20)
        };
    });
    const move = (event)=>{
        const normX = event.clientX / window.innerWidth - 0.5;
        const normY = event.clientY / window.innerHeight - 0.5;
        targets.forEach((param)=>{
            let { xTo, yTo, rxTo, ryTo, depth } = param;
            xTo(normX * depth);
            yTo(normY * depth);
            ryTo(normX * (depth * 0.1));
            rxTo(-normY * (depth * 0.1));
        });
    };
    const rest = ()=>{
        targets.forEach((param)=>{
            let { xTo, yTo, rxTo, ryTo } = param;
            xTo(0);
            yTo(0);
            rxTo(0);
            ryTo(0);
        });
    };
    window.addEventListener("pointermove", move, {
        passive: true
    });
    document.documentElement.addEventListener("mouseleave", rest);
    return ()=>{
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("mouseleave", rest);
    };
}
function StudioExperience(param) {
    let { children } = param;
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    useIsomorphicLayoutEffect({
        "StudioExperience.useIsomorphicLayoutEffect": ()=>{
            const root = rootRef.current;
            if (!root) return;
            const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (prefersReducedMotion) {
                return;
            }
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const lenis = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                lerp: 0.08,
                smoothWheel: true
            });
            lenis.on("scroll", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].update);
            const onTick = {
                "StudioExperience.useIsomorphicLayoutEffect.onTick": (time)=>{
                    lenis.raf(time * 1000);
                }
            }["StudioExperience.useIsomorphicLayoutEffect.onTick"];
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.add(onTick);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.lagSmoothing(0);
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "StudioExperience.useIsomorphicLayoutEffect.ctx": ()=>{
                    const heroRoot = root.querySelector("[data-hero-root]");
                    // Pages without a hero still get smooth scrolling.
                    if (!heroRoot) return;
                    // 1. Stationary centered headline, subtitle & CTAs reveal
                    const headlineTl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                        defaults: {
                            ease: "power4.out"
                        }
                    });
                    headlineTl.from("[data-hero-line]", {
                        yPercent: 108,
                        opacity: 0,
                        duration: 1.0,
                        stagger: 0.12,
                        clearProps: "transform,opacity"
                    }).from("[data-hero-subtitle]", {
                        y: 14,
                        opacity: 0,
                        duration: 0.8,
                        ease: "power3.out",
                        clearProps: "transform,opacity"
                    }, "-=0.65").from("[data-hero-actions]", {
                        y: 16,
                        opacity: 0,
                        duration: 0.85,
                        ease: "power3.out",
                        clearProps: "transform,opacity"
                    }, "-=0.6");
                    const media = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].matchMedia();
                    media.add({
                        desktop: "(min-width: 1024px)",
                        wide: "(min-width: 1280px)",
                        compact: "(max-width: 1023.98px)"
                    }, {
                        "StudioExperience.useIsomorphicLayoutEffect.ctx": (context)=>{
                            const { desktop, wide } = context.conditions;
                            // Endless loops, paused while the hero is off screen.
                            const loops = [];
                            let removePointer;
                            if (desktop) {
                                // Laptops travel less far sideways so items crowd the copy less.
                                const reach = wide ? 1 : 0.65;
                                loops.push(...flyThrough(heroRoot, reach));
                                scrollDispersion(heroRoot, reach);
                                if (window.matchMedia("(pointer: fine)").matches) {
                                    removePointer = pointerParallax();
                                }
                            } else {
                                loops.push(...gentleFloat(heroRoot));
                            }
                            const sync = {
                                "StudioExperience.useIsomorphicLayoutEffect.ctx.sync": (self)=>loops.forEach({
                                        "StudioExperience.useIsomorphicLayoutEffect.ctx.sync": (loop)=>loop.paused(!self.isActive)
                                    }["StudioExperience.useIsomorphicLayoutEffect.ctx.sync"])
                            }["StudioExperience.useIsomorphicLayoutEffect.ctx.sync"];
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                                trigger: heroRoot,
                                start: "top bottom",
                                end: "bottom top",
                                onToggle: sync,
                                onRefresh: sync
                            });
                            return removePointer;
                        }
                    }["StudioExperience.useIsomorphicLayoutEffect.ctx"]);
                }
            }["StudioExperience.useIsomorphicLayoutEffect.ctx"], rootRef);
            return ({
                "StudioExperience.useIsomorphicLayoutEffect": ()=>{
                    ctx.revert();
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.remove(onTick);
                    lenis.destroy();
                }
            })["StudioExperience.useIsomorphicLayoutEffect"];
        }
    }["StudioExperience.useIsomorphicLayoutEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: "min-h-dvh bg-[#F4F2EC] text-[#171717]",
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/studio/studio-experience.tsx",
        lineNumber: 336,
        columnNumber: 5
    }, this);
}
_s(StudioExperience, "MnEpGVXwZ9THKo+O375/HSi3xno=", false, function() {
    return [
        useIsomorphicLayoutEffect
    ];
});
_c = StudioExperience;
var _c;
__turbopack_context__.k.register(_c, "StudioExperience");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/showcase-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SHOWCASE_SLIDES",
    ()=>SHOWCASE_SLIDES
]);
const SHOWCASE_SLIDES = [
    {
        id: "fintech",
        tag: "Fintech",
        color: "#F0774A",
        title: "Banking apps, dashboards, and systems for confident money decisions",
        cta: "See fintech work",
        href: "#contact",
        image: "/showcase/fintech.webp",
        card: {
            title: "Fintech Case Book",
            href: "#contact"
        }
    },
    {
        id: "commerce",
        tag: "Commerce",
        color: "#D9BC8C",
        title: "Storefronts and checkout flows for brands that sell everywhere",
        cta: "See commerce work",
        href: "#contact",
        image: "/showcase/commerce.webp"
    },
    {
        id: "health",
        tag: "Health",
        color: "#9DB7E0",
        title: "Calm, accessible platforms shaped around the people who use them",
        cta: "See health work",
        href: "#contact",
        image: "/showcase/health.webp"
    },
    {
        id: "saas",
        tag: "SaaS",
        color: "#D5E5A3",
        title: "Workspace products that make complex operations feel simple",
        cta: "See SaaS work",
        href: "#contact",
        image: "/showcase/saas.webp",
        card: {
            title: "SaaS Case Book",
            href: "#contact"
        }
    },
    {
        id: "identity",
        tag: "Identity",
        color: "#E4E0D5",
        title: "Brand and motion systems that stay consistent at every size",
        cta: "See identity work",
        href: "#contact",
        image: "/showcase/identity.webp",
        card: {
            title: "Identity Case Book",
            href: "#contact"
        }
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/showcase.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StudioShowcase",
    ()=>StudioShowcase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-down.js [app-client] (ecmascript) <export default as ArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$showcase$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/showcase-data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : "TURBOPACK unreachable";
/** Matches the sticky header (h-16 plus its 1px border is covered by z-index). */ /** Share of the scroll distance each picture lags behind its wipe edge. */ const IMAGE_LAG = 85;
const FOCUS_RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/60";
function StudioShowcase() {
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const previousRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // Scroll-linked motion: picture lag, progress hairline and active slide.
    useIsomorphicLayoutEffect({
        "StudioShowcase.useIsomorphicLayoutEffect": ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].config({
                ignoreMobileResize: true
            });
            const root = rootRef.current;
            if (!root) return;
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "StudioShowcase.useIsomorphicLayoutEffect.ctx": ()=>{
                    const panels = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-panel]");
                    const stageMiddle = {
                        "StudioShowcase.useIsomorphicLayoutEffect.ctx.stageMiddle": ()=>window.innerHeight / 2
                    }["StudioShowcase.useIsomorphicLayoutEffect.ctx.stageMiddle"];
                    // The copy changes when a wipe edge crosses the middle hairline.
                    panels.slice(1).forEach({
                        "StudioShowcase.useIsomorphicLayoutEffect.ctx": (panel, index)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                                trigger: panel,
                                start: {
                                    "StudioShowcase.useIsomorphicLayoutEffect.ctx": ()=>"top ".concat(stageMiddle(), "px")
                                }["StudioShowcase.useIsomorphicLayoutEffect.ctx"],
                                onEnter: {
                                    "StudioShowcase.useIsomorphicLayoutEffect.ctx": ()=>setActive(index + 1)
                                }["StudioShowcase.useIsomorphicLayoutEffect.ctx"],
                                onLeaveBack: {
                                    "StudioShowcase.useIsomorphicLayoutEffect.ctx": ()=>setActive(index)
                                }["StudioShowcase.useIsomorphicLayoutEffect.ctx"]
                            });
                        }
                    }["StudioShowcase.useIsomorphicLayoutEffect.ctx"]);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo("[data-progress]", {
                        scaleX: 0
                    }, {
                        scaleX: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: root,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: true
                        }
                    });
                    const media = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].matchMedia();
                    media.add("(prefers-reduced-motion: no-preference)", {
                        "StudioShowcase.useIsomorphicLayoutEffect.ctx": ()=>{
                            panels.forEach({
                                "StudioShowcase.useIsomorphicLayoutEffect.ctx": (panel)=>{
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(panel.querySelector("[data-picture]"), {
                                        yPercent: -IMAGE_LAG
                                    }, {
                                        yPercent: IMAGE_LAG,
                                        ease: "none",
                                        scrollTrigger: {
                                            trigger: panel,
                                            start: "top bottom",
                                            end: "bottom top",
                                            scrub: true
                                        }
                                    });
                                }
                            }["StudioShowcase.useIsomorphicLayoutEffect.ctx"]);
                        }
                    }["StudioShowcase.useIsomorphicLayoutEffect.ctx"]);
                }
            }["StudioShowcase.useIsomorphicLayoutEffect.ctx"], root);
            return ({
                "StudioShowcase.useIsomorphicLayoutEffect": ()=>ctx.revert()
            })["StudioShowcase.useIsomorphicLayoutEffect"];
        }
    }["StudioShowcase.useIsomorphicLayoutEffect"], []);
    // Time-based copy transition, fired by the active index.
    useIsomorphicLayoutEffect({
        "StudioShowcase.useIsomorphicLayoutEffect": ()=>{
            const root = rootRef.current;
            const previous = previousRef.current;
            if (!root || previous === active) return;
            previousRef.current = active;
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const copies = root.querySelectorAll("[data-copy]");
            const cards = root.querySelectorAll("[data-card]");
            const next = copies[active];
            if (!next) return;
            const parts = {
                "StudioShowcase.useIsomorphicLayoutEffect.parts": (el)=>el.querySelectorAll("[data-tag],[data-word],[data-actions]")
            }["StudioShowcase.useIsomorphicLayoutEffect.parts"];
            // Settle anything a fast scroll interrupted.
            copies.forEach({
                "StudioShowcase.useIsomorphicLayoutEffect": (copy, index)=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].killTweensOf([
                        copy,
                        ...parts(copy)
                    ]);
                    if (index !== active && index !== previous) {
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(copy, {
                            autoAlpha: 0
                        });
                    }
                }
            }["StudioShowcase.useIsomorphicLayoutEffect"]);
            var _copies_previous;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to((_copies_previous = copies[previous]) !== null && _copies_previous !== void 0 ? _copies_previous : null, {
                autoAlpha: 0,
                duration: reduced ? 0 : 0.2,
                ease: "power1.out"
            });
            cards.forEach({
                "StudioShowcase.useIsomorphicLayoutEffect": (card)=>{
                    const visible = Number(card.dataset.card) === active;
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(card, {
                        autoAlpha: visible ? 1 : 0,
                        y: visible || reduced ? 0 : 16,
                        duration: reduced ? 0 : 0.45,
                        delay: visible && !reduced ? 0.2 : 0,
                        overwrite: true
                    });
                }
            }["StudioShowcase.useIsomorphicLayoutEffect"]);
            if (reduced) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(next, {
                    autoAlpha: 1
                });
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(parts(next), {
                    clearProps: "all"
                });
                return;
            }
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                delay: 0.18
            }).set(next, {
                autoAlpha: 1
            }).fromTo(next.querySelector("[data-tag]"), {
                clipPath: "inset(0 100% 0 0 round 999px)",
                opacity: 0
            }, {
                clipPath: "inset(0 0% 0 0 round 999px)",
                opacity: 1,
                duration: 0.55,
                ease: "power3.out"
            }, 0).fromTo(next.querySelectorAll("[data-word]"), {
                opacity: 0,
                y: 8
            }, {
                opacity: 1,
                y: 0,
                duration: 0.45,
                stagger: 0.035,
                ease: "power2.out"
            }, 0.04).fromTo(next.querySelector("[data-actions]"), {
                opacity: 0,
                y: 10
            }, {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: "power2.out"
            }, 0.22);
        }
    }["StudioShowcase.useIsomorphicLayoutEffect"], [
        active
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: rootRef,
        id: "work",
        "aria-label": "Selected work",
        // z-30 keeps the hero's viewport-fixed mockups underneath.
        className: "relative z-30 grid bg-[#171717]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "col-start-1 row-start-1",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$showcase$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHOWCASE_SLIDES"].map((slide)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-panel": true,
                        className: "relative h-svh min-h-[min(520px,100svh)] overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-picture": true,
                                className: "absolute inset-0 will-change-transform",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: slide.image,
                                    alt: "",
                                    fill: true,
                                    // Cover-cropping makes the picture wider than a phone screen.
                                    sizes: "(orientation: portrait) 170vh, 100vw",
                                    className: "object-cover object-[66%_50%] sm:object-center stacked:object-[66%_50%]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/showcase.tsx",
                                    lineNumber: 190,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/showcase.tsx",
                                lineNumber: 189,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/5 sm:bg-gradient-to-r sm:from-black/65 sm:via-black/35 sm:to-transparent stacked:bg-gradient-to-t stacked:from-black/85 stacked:via-black/50 stacked:to-black/5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/showcase.tsx",
                                lineNumber: 200,
                                columnNumber: 13
                            }, this)
                        ]
                    }, slide.id, true, {
                        fileName: "[project]/src/components/studio/showcase.tsx",
                        lineNumber: 184,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/studio/showcase.tsx",
                lineNumber: 182,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none relative col-start-1 row-start-1 text-white",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "sticky top-0 h-svh min-h-[min(520px,100svh)]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-x-0 top-[40%] sm:top-1/2 stacked:top-14 short:top-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute bottom-3 left-5 grid text-xs tabular-nums sm:left-9",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$showcase$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHOWCASE_SLIDES"].map((slide, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": index !== active,
                                            className: "col-start-1 row-start-1 transition-opacity duration-300 ".concat(index === active ? "opacity-100" : "opacity-0"),
                                            children: String(index + 1).padStart(2, "0")
                                        }, slide.id, false, {
                                            fileName: "[project]/src/components/studio/showcase.tsx",
                                            lineNumber: 211,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/showcase.tsx",
                                    lineNumber: 209,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-px w-full bg-white/20",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-progress": true,
                                        className: "h-full w-full origin-left scale-x-0 bg-white/80"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/showcase.tsx",
                                        lineNumber: 223,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/showcase.tsx",
                                    lineNumber: 222,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute left-5 top-3 hidden text-xs sm:left-9 sm:block stacked:hidden short:hidden",
                                    children: "Built to Last"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/showcase.tsx",
                                    lineNumber: 228,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/showcase.tsx",
                            lineNumber: 208,
                            columnNumber: 11
                        }, this),
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$showcase$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHOWCASE_SLIDES"].map((slide, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                "data-copy": true,
                                className: "absolute left-5 right-5 top-[40%] sm:left-[25.6%] sm:top-1/2 stacked:bottom-32 stacked:left-5 stacked:top-auto sm:stacked:bottom-44 sm:stacked:left-9 short:bottom-auto short:top-[36%] ".concat(index === 0 ? "" : "invisible opacity-0"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "data-tag": true,
                                        className: "absolute bottom-full left-0 mb-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium text-[#171717]",
                                        style: {
                                            backgroundColor: slide.color
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": "true",
                                                className: "h-1.5 w-1.5 rounded-full bg-[#171717]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/showcase.tsx",
                                                lineNumber: 247,
                                                columnNumber: 17
                                            }, this),
                                            slide.tag
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/studio/showcase.tsx",
                                        lineNumber: 242,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "max-w-[min(17em,100%)] pt-4 text-balance text-[clamp(1.75rem,2.75vw,3.3rem)] lg:max-w-[min(17em,38vw)] min-[1920px]:text-[2.75vw] stacked:max-w-[17em] sm:stacked:text-4xl short:max-w-[min(17em,55vw)] short:text-2xl font-medium leading-[1.08] tracking-[-0.025em]",
                                        children: slide.title.split(" ").map((word, wordIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "data-word": true,
                                                        className: "inline-block",
                                                        children: word
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio/showcase.tsx",
                                                        lineNumber: 257,
                                                        columnNumber: 21
                                                    }, this),
                                                    " "
                                                ]
                                            }, "".concat(word, "-").concat(wordIndex), true, {
                                                fileName: "[project]/src/components/studio/showcase.tsx",
                                                lineNumber: 256,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/showcase.tsx",
                                        lineNumber: 254,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-actions": true,
                                        className: "mt-5 short:mt-3",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: slide.href,
                                            className: "group pointer-events-auto inline-flex gap-0.5 rounded-lg text-[#171717] ".concat(FOCUS_RING),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "flex h-11 w-11 items-center justify-center rounded-lg bg-white transition-colors duration-300 group-hover:bg-[#D5E5A3]",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                        className: "h-4 w-4 transition-transform duration-300 group-hover:rotate-45",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio/showcase.tsx",
                                                        lineNumber: 270,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio/showcase.tsx",
                                                    lineNumber: 269,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "flex h-11 items-center rounded-lg bg-white px-4 text-[11px] font-medium uppercase tracking-[0.05em] transition-colors duration-300 group-hover:bg-[#D5E5A3]",
                                                    children: slide.cta
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio/showcase.tsx",
                                                    lineNumber: 275,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/studio/showcase.tsx",
                                            lineNumber: 265,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/showcase.tsx",
                                        lineNumber: 264,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, slide.id, true, {
                                fileName: "[project]/src/components/studio/showcase.tsx",
                                lineNumber: 235,
                                columnNumber: 13
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "absolute bottom-7 left-[25.6%] hidden items-center gap-1 text-xs sm:flex stacked:hidden short:hidden",
                            children: [
                                "Scroll to Explore",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                                    className: "h-3 w-3",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/showcase.tsx",
                                    lineNumber: 285,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/showcase.tsx",
                            lineNumber: 283,
                            columnNumber: 11
                        }, this),
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$showcase$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHOWCASE_SLIDES"].map((slide, index)=>slide.card && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: slide.card.href,
                                "data-card": index,
                                className: "group pointer-events-auto absolute bottom-3 right-3 flex h-24 w-56 justify-between gap-3 rounded-xl bg-white p-3 text-[#171717] sm:bottom-4 sm:right-4 sm:h-32 sm:w-72 sm:p-4 short:h-20 short:w-44 short:p-2.5 ".concat(FOCUS_RING, " ").concat(index === 0 ? "" : "invisible opacity-0"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex flex-col justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "max-w-[7em] text-sm font-medium leading-tight sm:text-base",
                                                children: slide.card.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/showcase.tsx",
                                                lineNumber: 300,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-flex items-center gap-1 text-[11px]",
                                                children: [
                                                    "View case study",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                        className: "h-3 w-3",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio/showcase.tsx",
                                                        lineNumber: 305,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/studio/showcase.tsx",
                                                lineNumber: 303,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/studio/showcase.tsx",
                                        lineNumber: 299,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        className: "relative aspect-[3/4] h-full overflow-hidden rounded-md shadow-[0_10px_20px_-12px_rgba(23,23,23,0.5)] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105",
                                        style: {
                                            backgroundColor: slide.color
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: slide.image,
                                            alt: "",
                                            fill: true,
                                            sizes: "200px",
                                            className: "object-cover object-[64%_50%]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/showcase.tsx",
                                            lineNumber: 313,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/showcase.tsx",
                                        lineNumber: 308,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, slide.id, true, {
                                fileName: "[project]/src/components/studio/showcase.tsx",
                                lineNumber: 291,
                                columnNumber: 17
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/showcase.tsx",
                    lineNumber: 206,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/studio/showcase.tsx",
                lineNumber: 205,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/showcase.tsx",
        lineNumber: 175,
        columnNumber: 5
    }, this);
}
_s(StudioShowcase, "Flqz36Tu7LYtJ9+xXl00/LZx9TQ=", false, function() {
    return [
        useIsomorphicLayoutEffect,
        useIsomorphicLayoutEffect
    ];
});
_c = StudioShowcase;
var _c;
__turbopack_context__.k.register(_c, "StudioShowcase");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/collections.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StudioCollections",
    ()=>StudioCollections
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2d$tool$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PenTool$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pen-tool.js [app-client] (ecmascript) <export default as PenTool>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/smartphone.js [app-client] (ecmascript) <export default as Smartphone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const frames = (name)=>[
        1,
        2,
        3,
        4
    ].map((index)=>"/collections/".concat(name, "-").concat(index, ".webp"));
const COLLECTIONS = [
    {
        id: "product",
        name: "Digital Product Design",
        count: 12,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2d$tool$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PenTool$3e$__["PenTool"],
        color: "#F4714A",
        frames: frames("product"),
        layout: "before-count"
    },
    {
        id: "commerce",
        name: "E-commerce Experience",
        count: 8,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"],
        color: "#C7AD88",
        frames: frames("commerce"),
        layout: "before-name"
    },
    {
        id: "mobile",
        name: "Mobile Application Design",
        count: 10,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__["Smartphone"],
        color: "#86A3C7",
        frames: frames("mobile"),
        layout: "after-count"
    }
];
// Timing and proportions measured from the reference recording.
const REST_RATIO = 0.7;
const OPEN_RATIO = 1.73;
const RESIZE_SECONDS = 0.45;
const FIRST_CUT_SECONDS = 0.2;
const CUT_SECONDS = 0.16;
/** Just enough to soften each cut without reading as a dissolve. */ const FADE_SECONDS = 0.06;
const ORDER = {
    "before-count": {
        thumb: "sm:order-3",
        count: "sm:order-4"
    },
    "before-name": {
        thumb: "sm:order-2",
        count: "sm:order-4"
    },
    "after-count": {
        thumb: "sm:order-4",
        count: "sm:order-3"
    }
};
function CollectionRow(param) {
    let { item, active, onActivate } = param;
    _s();
    const thumbRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pointerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])("mouse");
    const Icon = item.icon;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CollectionRow.useEffect": ()=>{
            const thumb = thumbRef.current;
            if (!active || !thumb) return;
            const images = thumb.querySelectorAll("[data-frame]");
            const track = thumb.querySelector("[data-track]");
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const duration = reduced ? 0 : RESIZE_SECONDS;
            let timer;
            let current = 0;
            const show = {
                "CollectionRow.useEffect.show": (next, fade)=>{
                    images.forEach({
                        "CollectionRow.useEffect.show": (image, index)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(image, {
                                opacity: index === next ? 1 : 0,
                                duration: fade,
                                overwrite: true
                            });
                        }
                    }["CollectionRow.useEffect.show"]);
                }
            }["CollectionRow.useEffect.show"];
            const cut = {
                "CollectionRow.useEffect.cut": ()=>{
                    current = (current + 1) % images.length;
                    show(current, FADE_SECONDS);
                    timer = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].delayedCall(CUT_SECONDS, cut);
                }
            }["CollectionRow.useEffect.cut"];
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(thumb, {
                width: thumb.offsetHeight * OPEN_RATIO,
                duration,
                ease: "power3.out",
                overwrite: true
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(track, {
                scale: reduced ? 1 : 1.06
            }, {
                scale: 1,
                duration: duration * 1.4,
                ease: "power2.out"
            });
            if (!reduced) timer = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].delayedCall(FIRST_CUT_SECONDS, cut);
            return ({
                "CollectionRow.useEffect": ()=>{
                    timer === null || timer === void 0 ? void 0 : timer.kill();
                    show(0, 0);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(thumb, {
                        width: thumb.offsetHeight * REST_RATIO,
                        duration,
                        ease: "power3.out",
                        overwrite: true,
                        // Hand sizing back to CSS so the rest state stays responsive.
                        onComplete: {
                            "CollectionRow.useEffect": ()=>{
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(thumb, {
                                    clearProps: "width"
                                });
                            }
                        }["CollectionRow.useEffect"]
                    });
                }
            })["CollectionRow.useEffect"];
        }
    }["CollectionRow.useEffect"], [
        active
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        "data-collection": item.id,
        "aria-pressed": active,
        onPointerEnter: (event)=>{
            if (event.pointerType === "mouse") onActivate(item.id);
        },
        onPointerLeave: (event)=>{
            if (event.pointerType === "mouse") onActivate(null);
        },
        onPointerDown: (event)=>{
            pointerRef.current = event.pointerType;
        },
        // Touch has no hover: a tap opens the row, a second tap closes it.
        onClick: ()=>{
            if (pointerRef.current !== "mouse") {
                onActivate(active ? null : item.id);
            }
        },
        onFocus: (event)=>{
            if (event.currentTarget.matches(":focus-visible")) onActivate(item.id);
        },
        onBlur: ()=>onActivate(null),
        onKeyDown: ()=>{
            pointerRef.current = "mouse";
        },
        className: "mx-auto flex w-fit max-w-full cursor-pointer flex-wrap items-center justify-center gap-x-[0.18em] gap-y-3 rounded-sm text-[min(1.5rem,6.4vw)] sm:text-[clamp(1.5rem,3.4vw,4.1rem)] min-[1920px]:text-[3.4vw] leading-none tracking-[-0.025em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F4F2EC] sm:flex-nowrap",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                className: "h-[0.72em] w-[0.72em] shrink-0 sm:order-1 sm:mr-[0.1em]",
                strokeWidth: 1.75,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/studio/collections.tsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "whitespace-nowrap sm:order-2",
                children: item.name
            }, void 0, false, {
                fileName: "[project]/src/components/studio/collections.tsx",
                lineNumber: 172,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-[0.95em] sm:basis-auto ".concat(ORDER[item.layout].count),
                children: [
                    "(",
                    String(item.count).padStart(2, "0"),
                    ")"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/collections.tsx",
                lineNumber: 173,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "order-first flex basis-full justify-center [--thumb:clamp(84px,9.6vw,148px)] min-[1920px]:[--thumb:7.7vw] sm:basis-auto ".concat(ORDER[item.layout].thumb),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    ref: thumbRef,
                    "data-thumb": true,
                    "aria-hidden": "true",
                    className: "relative block h-[var(--thumb)] w-[calc(var(--thumb)*0.7)] overflow-hidden",
                    style: {
                        backgroundColor: item.color
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "data-track": true,
                        className: "absolute inset-0",
                        children: item.frames.map((src, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "data-frame": true,
                                // Fixed size and centred: widening the frame reveals more.
                                className: "absolute left-1/2 top-0 h-full w-[calc(var(--thumb)*1.73)] -translate-x-1/2 ".concat(index === 0 ? "" : "opacity-0"),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: src,
                                    alt: "",
                                    fill: true,
                                    unoptimized: true,
                                    loading: "eager",
                                    className: "object-cover"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/collections.tsx",
                                    lineNumber: 199,
                                    columnNumber: 17
                                }, this)
                            }, src, false, {
                                fileName: "[project]/src/components/studio/collections.tsx",
                                lineNumber: 191,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/collections.tsx",
                        lineNumber: 189,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/collections.tsx",
                    lineNumber: 182,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/studio/collections.tsx",
                lineNumber: 179,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/collections.tsx",
        lineNumber: 139,
        columnNumber: 5
    }, this);
}
_s(CollectionRow, "nxNSVjmMROOeaDZdBQC57dtErtg=");
_c = CollectionRow;
function StudioCollections() {
    _s1();
    const [activeId, setActiveId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Tapping anywhere else closes a row opened by touch.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StudioCollections.useEffect": ()=>{
            if (!activeId) return;
            const handlePointerDown = {
                "StudioCollections.useEffect.handlePointerDown": (event)=>{
                    const target = event.target;
                    if (!target.closest("[data-collection]")) setActiveId(null);
                }
            }["StudioCollections.useEffect.handlePointerDown"];
            window.addEventListener("pointerdown", handlePointerDown);
            return ({
                "StudioCollections.useEffect": ()=>window.removeEventListener("pointerdown", handlePointerDown)
            })["StudioCollections.useEffect"];
        }
    }["StudioCollections.useEffect"], [
        activeId
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "services",
        "aria-labelledby": "services-heading",
        // z-30 keeps the hero's viewport-fixed mockups underneath.
        className: "relative z-30 flex min-h-svh flex-col overflow-hidden bg-[#F4F2EC] bg-[url('/collections/shadows.svg')] bg-cover bg-center px-4 pb-16 pt-6 text-[#171717]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                id: "services-heading",
                className: "text-center text-sm font-normal tracking-normal min-[1920px]:text-[0.75vw]",
                children: "What We Create"
            }, void 0, false, {
                fileName: "[project]/src/components/studio/collections.tsx",
                lineNumber: 241,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "flex flex-1 flex-col justify-center gap-12 pt-10 sm:gap-7",
                children: COLLECTIONS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CollectionRow, {
                            item: item,
                            active: activeId === item.id,
                            onActivate: setActiveId
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/collections.tsx",
                            lineNumber: 251,
                            columnNumber: 13
                        }, this)
                    }, item.id, false, {
                        fileName: "[project]/src/components/studio/collections.tsx",
                        lineNumber: 250,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/studio/collections.tsx",
                lineNumber: 248,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/collections.tsx",
        lineNumber: 235,
        columnNumber: 5
    }, this);
}
_s1(StudioCollections, "pJ3h3JYrLkpIUWDqhHtZztvl5yA=");
_c1 = StudioCollections;
var _c, _c1;
__turbopack_context__.k.register(_c, "CollectionRow");
__turbopack_context__.k.register(_c1, "StudioCollections");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[next]/internal/font/google/instrument_serif_65126e0f.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "instrument_serif_65126e0f-module__WmM6_G__className",
});
}),
"[next]/internal/font/google/instrument_serif_65126e0f.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_serif_65126e0f$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[next]/internal/font/google/instrument_serif_65126e0f.module.css [app-client] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_serif_65126e0f$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'Instrument Serif', 'Instrument Serif Fallback'",
        fontWeight: 400,
        fontStyle: "normal"
    }
};
if (__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_serif_65126e0f$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_serif_65126e0f$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[next]/internal/font/google/caveat_1b899a35.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "caveat_1b899a35-module__oVZ2mq__className",
});
}),
"[next]/internal/font/google/caveat_1b899a35.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$caveat_1b899a35$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[next]/internal/font/google/caveat_1b899a35.module.css [app-client] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$caveat_1b899a35$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'Caveat', 'Caveat Fallback'",
        fontWeight: 700,
        fontStyle: "normal"
    }
};
if (__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$caveat_1b899a35$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$caveat_1b899a35$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[project]/src/components/studio/collage-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Collage layout, in the units measured from the reference recording: the
 * stage is 360 units tall and roughly 696 wide, and the track is 1490 wide.
 * Picture frames keep the aspect ratio w / h.
 */ __turbopack_context__.s([
    "COLLAGE_PICTURES",
    ()=>COLLAGE_PICTURES,
    "COLLAGE_TRACK_WIDTH",
    ()=>COLLAGE_TRACK_WIDTH
]);
const COLLAGE_TRACK_WIDTH = 1500;
const COLLAGE_PICTURES = [
    {
        src: "c-desk",
        alt: "Phone on a stand beside a desk lamp",
        caption: "Desk study",
        x: 101,
        y: 37,
        w: 97,
        h: 121,
        depth: 0.4
    },
    {
        src: "c-swatch",
        alt: "Material and colour swatches",
        caption: "Colour and material",
        x: 153,
        y: 208,
        w: 105,
        h: 105,
        depth: -0.8,
        muted: true
    },
    {
        src: "c-studio",
        alt: "Studio desk with monitor, keyboard and phone",
        caption: "The studio",
        x: 320,
        y: 130,
        w: 236,
        h: 214,
        depth: 0
    },
    {
        src: "c-forms",
        alt: "Sculpted 3D forms",
        caption: "Form study",
        x: 612,
        y: 37,
        w: 79,
        h: 76,
        depth: -1,
        muted: true
    },
    {
        src: "c-device",
        alt: "Concept camera with a live data screen",
        caption: "Concept device",
        x: 669,
        y: 187,
        w: 114,
        h: 103,
        depth: 0.7
    },
    {
        src: "c-proto",
        alt: "Two mobile prototypes",
        caption: "Prototypes",
        x: 840,
        y: 240,
        w: 82,
        h: 96,
        depth: 1
    },
    {
        src: "c-cards",
        alt: "Identity cards and poster",
        caption: "Identity kit",
        x: 916,
        y: 62,
        w: 70,
        h: 80,
        depth: -0.7,
        muted: true
    },
    {
        src: "c-wall",
        alt: "Interface boards on a studio wall",
        caption: "Review wall",
        x: 1048,
        y: 45,
        w: 219,
        h: 219,
        depth: 0
    },
    {
        src: "c-award",
        alt: "Gold launch trophy",
        caption: "Launch day",
        x: 1324,
        y: 238,
        w: 72,
        h: 90,
        depth: -0.9,
        muted: true
    },
    {
        src: "c-proto",
        alt: "",
        caption: "In testing",
        x: 1384,
        y: 70,
        w: 110,
        h: 112,
        depth: 0.8
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/collage.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StudioCollage",
    ()=>StudioCollage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_serif_65126e0f$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[next]/internal/font/google/instrument_serif_65126e0f.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$caveat_1b899a35$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[next]/internal/font/google/caveat_1b899a35.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$collage$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/collage-data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : "TURBOPACK unreachable";
/**
 * Extra drift between near and far pictures, as a share of viewport width.
 * The reference moves everything on one plane: set to 0 to match it exactly.
 */ const DEPTH = 0.045;
const NIGHT = "#262920";
const IVORY = "#F4F2EC";
/** Faint topographic lines behind both screens. */ function Contours() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        "data-contours": true,
        className: "pointer-events-none absolute -inset-[6%] bg-[url('/collage/contours.svg')] bg-cover bg-center"
    }, void 0, false, {
        fileName: "[project]/src/components/studio/collage.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_c = Contours;
/** Position on the track; --u is the size of one measured unit. */ const place = (x, y, w)=>({
        left: "calc(var(--u) * ".concat(x, ")"),
        top: "".concat(y / 360 * 100, "%"),
        width: "calc(var(--u) * ".concat(w, ")")
    });
function StudioCollage() {
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    useIsomorphicLayoutEffect({
        "StudioCollage.useIsomorphicLayoutEffect": ()=>{
            const root = rootRef.current;
            if (!root) return;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const media = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].matchMedia(root);
            media.add("(prefers-reduced-motion: no-preference)", {
                "StudioCollage.useIsomorphicLayoutEffect": ()=>{
                    const journey = root.querySelector("[data-journey]");
                    const stage = root.querySelector("[data-stage]");
                    const track = root.querySelector("[data-track]");
                    // Sideways distances. Scrolling 1px moves the pinned track 1px.
                    const entryX = {
                        "StudioCollage.useIsomorphicLayoutEffect.entryX": ()=>window.innerWidth * 0.47
                    }["StudioCollage.useIsomorphicLayoutEffect.entryX"];
                    const pinX = {
                        "StudioCollage.useIsomorphicLayoutEffect.pinX": ()=>window.innerWidth * 0.18
                    }["StudioCollage.useIsomorphicLayoutEffect.pinX"];
                    const endX = {
                        "StudioCollage.useIsomorphicLayoutEffect.endX": ()=>Math.min(0, window.innerWidth - track.offsetWidth)
                    }["StudioCollage.useIsomorphicLayoutEffect.endX"];
                    const travel = {
                        "StudioCollage.useIsomorphicLayoutEffect.travel": ()=>pinX() - endX()
                    }["StudioCollage.useIsomorphicLayoutEffect.travel"];
                    const size = {
                        "StudioCollage.useIsomorphicLayoutEffect.size": ()=>{
                            journey.style.height = "".concat(stage.offsetHeight + travel(), "px");
                        }
                    }["StudioCollage.useIsomorphicLayoutEffect.size"];
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(stage, {
                        overflow: "hidden",
                        backgroundColor: NIGHT
                    });
                    size();
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].addEventListener("refreshInit", size);
                    // Everything that depends only on progress through the pinned part.
                    const mood = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                        paused: true,
                        defaults: {
                            ease: "none"
                        }
                    });
                    mood.fromTo(stage, {
                        backgroundColor: NIGHT
                    }, {
                        backgroundColor: IVORY,
                        duration: 0.62
                    }, 0).fromTo("[data-caption]", {
                        color: "#d9d7cf"
                    }, {
                        color: "#3a3a36",
                        duration: 0.62
                    }, 0).fromTo("[data-quote='night']", {
                        autoAlpha: 1,
                        color: IVORY
                    }, {
                        autoAlpha: 0,
                        duration: 0.2
                    }, 0.22).fromTo("[data-quote='day']", {
                        autoAlpha: 0
                    }, {
                        autoAlpha: 1,
                        duration: 0.2
                    }, 0.4).to({}, {
                        duration: 0.38
                    }, 0.62);
                    const drift = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-depth]");
                    const render = {
                        "StudioCollage.useIsomorphicLayoutEffect.render": (self)=>{
                            const entry = window.innerHeight;
                            const scrolled = self.progress * (self.end - self.start);
                            const entering = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.clamp(0, 1, scrolled / entry);
                            const progress = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.clamp(0, 1, (scrolled - entry) / travel());
                            const x = entering < 1 ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(entryX(), pinX(), entering) : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.interpolate(pinX(), endX(), progress);
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(track, {
                                x
                            });
                            mood.progress(progress);
                            // Smaller screens get less drift so pictures keep clear of each other.
                            const drifts = window.innerWidth < 1024 ? DEPTH * 0.35 : DEPTH;
                            drift.forEach({
                                "StudioCollage.useIsomorphicLayoutEffect.render": (el)=>{
                                    const depth = Number(el.dataset.depth);
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(el, {
                                        x: depth * drifts * window.innerWidth * (0.5 - progress) * 2,
                                        scale: 1 + depth * drifts * (progress * 2 - 1)
                                    });
                                }
                            }["StudioCollage.useIsomorphicLayoutEffect.render"]);
                        }
                    }["StudioCollage.useIsomorphicLayoutEffect.render"];
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                        trigger: journey,
                        start: "top bottom",
                        end: "bottom bottom",
                        onUpdate: render,
                        onRefresh: render
                    });
                    // Slow breathing of the contour lines, only while on screen.
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-contours]").forEach({
                        "StudioCollage.useIsomorphicLayoutEffect": (lines)=>{
                            const float = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(lines, {
                                xPercent: 2.5,
                                yPercent: -2,
                                scale: 1.05,
                                duration: 14,
                                ease: "sine.inOut",
                                repeat: -1,
                                yoyo: true,
                                paused: true
                            });
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                                trigger: lines.parentElement,
                                start: "top bottom",
                                end: "bottom top",
                                onToggle: {
                                    "StudioCollage.useIsomorphicLayoutEffect": (self)=>self.isActive ? float.play() : float.pause()
                                }["StudioCollage.useIsomorphicLayoutEffect"]
                            });
                        }
                    }["StudioCollage.useIsomorphicLayoutEffect"]);
                    // Closing screen: pictures and words rise, then the lime details land.
                    const finale = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                        defaults: {
                            ease: "none"
                        },
                        scrollTrigger: {
                            trigger: "[data-finale]",
                            start: "top bottom",
                            end: "top top",
                            scrub: true
                        }
                    });
                    finale.fromTo("[data-cut]", {
                        yPercent: 22
                    }, {
                        yPercent: 0,
                        duration: 1
                    }, 0).fromTo("[data-words]", {
                        y: 90
                    }, {
                        y: 0,
                        duration: 1
                    }, 0).fromTo("[data-script]", {
                        clipPath: "inset(-20% 100% -20% -10%)"
                    }, {
                        clipPath: "inset(-20% -10% -20% -10%)",
                        duration: 0.3
                    }, 0.5).fromTo("[data-note]", {
                        autoAlpha: 0,
                        y: 16
                    }, {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.2,
                        stagger: 0.05
                    }, 0.65).fromTo("[data-pop]", {
                        scale: 0
                    }, {
                        scale: 1,
                        duration: 0.15,
                        stagger: 0.05,
                        ease: "back.out(2)"
                    }, 0.8);
                    return ({
                        "StudioCollage.useIsomorphicLayoutEffect": ()=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].removeEventListener("refreshInit", size);
                            journey.style.height = "";
                        }
                    })["StudioCollage.useIsomorphicLayoutEffect"];
                }
            }["StudioCollage.useIsomorphicLayoutEffect"]);
            return ({
                "StudioCollage.useIsomorphicLayoutEffect": ()=>media.revert()
            })["StudioCollage.useIsomorphicLayoutEffect"];
        }
    }["StudioCollage.useIsomorphicLayoutEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: rootRef,
        id: "about",
        "aria-label": "Inside the studio",
        // z-30 keeps the hero's viewport-fixed mockups underneath.
        className: "relative z-30 bg-[#F4F2EC] text-[#171717]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-journey": true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-stage": true,
                    className: "sticky top-0 h-svh min-h-[min(520px,100svh)] overflow-x-auto overflow-y-hidden [--u:max(1.25px,min(100vw/696,100svh/360))] portrait:[--u:max(min(1.45px,100vw/260),min(100vw/440,100svh/360))] short:[--u:max(1px,100svh/360)]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Contours, {}, void 0, false, {
                            fileName: "[project]/src/components/studio/collage.tsx",
                            lineNumber: 177,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-track": true,
                            className: "relative h-full will-change-transform",
                            style: {
                                width: "calc(var(--u) * ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$collage$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLLAGE_TRACK_WIDTH"], ")")
                            },
                            children: [
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$collage$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLLAGE_PICTURES"].map((picture)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                                        "data-depth": picture.depth,
                                        className: "absolute will-change-transform",
                                        style: place(picture.x, picture.y, picture.w),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                                "data-caption": true,
                                                className: "absolute bottom-full left-0 mb-2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.06em] text-[#3a3a36] min-[1920px]:text-[0.55vw]",
                                                children: picture.caption
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/collage.tsx",
                                                lineNumber: 190,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative overflow-hidden ".concat(picture.muted ? "opacity-75 grayscale sepia-[0.25]" : "shadow-[0_30px_60px_-38px_rgba(23,23,23,0.6)]"),
                                                style: {
                                                    aspectRatio: "".concat(picture.w, " / ").concat(picture.h)
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    src: "/collage/".concat(picture.src, ".webp"),
                                                    alt: picture.alt,
                                                    fill: true,
                                                    sizes: "(orientation: portrait) 90vw, 36vw",
                                                    className: "object-cover"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio/collage.tsx",
                                                    lineNumber: 204,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/collage.tsx",
                                                lineNumber: 196,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, "".concat(picture.src, "-").concat(picture.x), true, {
                                        fileName: "[project]/src/components/studio/collage.tsx",
                                        lineNumber: 184,
                                        columnNumber: 15
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                    "data-quote": "night",
                                    className: "absolute text-[max(17px,calc(var(--u)*11.5))] leading-[1.05] short:text-[14px] ".concat(__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_serif_65126e0f$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].className),
                                    style: place(320, 34, 150),
                                    children: [
                                        "It doesn't matter how it looks first. It matters how it",
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                            children: "works"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/collage.tsx",
                                            lineNumber: 221,
                                            columnNumber: 15
                                        }, this),
                                        " every day.",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cite", {
                                            className: "mt-3 block text-[1.2em] short:mt-0 not-italic text-[#9fb551] ".concat(__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$caveat_1b899a35$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].className),
                                            children: "the studio"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/collage.tsx",
                                            lineNumber: 222,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio/collage.tsx",
                                    lineNumber: 215,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                    "data-quote": "day",
                                    className: "absolute text-[max(17px,calc(var(--u)*11.5))] leading-[1.05] short:text-[14px] ".concat(__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_serif_65126e0f$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].className),
                                    style: place(1048, 282, 210),
                                    children: "We start with one honest question, then design, test and refine until the answer feels obvious."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/collage.tsx",
                                    lineNumber: 226,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/collage.tsx",
                            lineNumber: 178,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/collage.tsx",
                    lineNumber: 173,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/studio/collage.tsx",
                lineNumber: 171,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-finale": true,
                className: "relative h-svh min-h-[min(520px,100svh)] overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Contours, {}, void 0, false, {
                        fileName: "[project]/src/components/studio/collage.tsx",
                        lineNumber: 242,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-cut": true,
                        "aria-hidden": "true",
                        className: "absolute left-0 top-0 aspect-[3/4] w-[46%] -translate-x-[22%] sm:w-[36%] lg:bottom-0 lg:top-auto lg:w-[32%] short:bottom-0 short:top-auto short:w-[19%]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: "/collage/cut-idea.webp",
                            alt: "",
                            fill: true,
                            sizes: "(max-width: 640px) 46vw, 40vw",
                            className: "object-contain object-bottom"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/collage.tsx",
                            lineNumber: 249,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/collage.tsx",
                        lineNumber: 244,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-cut": true,
                        "aria-hidden": "true",
                        className: "absolute bottom-0 right-0 aspect-[3/4] w-[46%] translate-x-[18%] sm:w-[36%] lg:w-[32%] short:w-[19%]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: "/collage/cut-build.webp",
                            alt: "",
                            fill: true,
                            sizes: "(max-width: 640px) 46vw, 40vw",
                            className: "object-contain object-bottom"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/collage.tsx",
                            lineNumber: 256,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/collage.tsx",
                        lineNumber: 251,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-words": true,
                        className: "relative z-10 flex h-full items-center justify-center gap-[6vw] px-4 sm:gap-[4vw]",
                        children: [
                            {
                                top: "Big",
                                bottom: "Ideas",
                                mark: "big",
                                note: "Research, strategy and the sketches that set a direction.",
                                href: "#work",
                                label: "See the work",
                                align: "items-end text-right"
                            },
                            {
                                top: "Real",
                                bottom: "Products",
                                mark: null,
                                note: "Apps, stores and platforms, designed and built to ship.",
                                href: "#services",
                                label: "See what we create",
                                align: "items-start text-left"
                            }
                        ].map((side)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col ".concat(side.align),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "relative text-[clamp(2rem,4.6vw,4.6rem)] uppercase leading-[0.86] min-[1920px]:text-[4vw]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block font-normal ".concat(__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_serif_65126e0f$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].className),
                                                children: side.top
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/collage.tsx",
                                                lineNumber: 285,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block font-extrabold tracking-[-0.03em]",
                                                children: side.bottom
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/collage.tsx",
                                                lineNumber: 286,
                                                columnNumber: 17
                                            }, this),
                                            side.mark && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "data-script": true,
                                                "aria-hidden": "true",
                                                className: "absolute -top-[0.14em] right-[0.3em] -rotate-[14deg] text-[1.9em] normal-case leading-none text-[#b7d334] ".concat(__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$caveat_1b899a35$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].className),
                                                children: side.mark
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/collage.tsx",
                                                lineNumber: 288,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/studio/collage.tsx",
                                        lineNumber: 284,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        "data-note": true,
                                        className: "mt-4 max-w-[13rem] text-xs leading-relaxed sm:max-w-[15rem] sm:text-sm min-[1920px]:max-w-[14vw] min-[1920px]:text-[0.8vw] short:max-w-[12rem] short:text-xs",
                                        children: side.note
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/collage.tsx",
                                        lineNumber: 297,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        "data-pop": true,
                                        href: side.href,
                                        "aria-label": side.label,
                                        className: "group mt-4 flex h-11 w-11 items-center justify-center rounded-md bg-[#D5E5A3] transition-colors hover:bg-[#171717] hover:text-[#F4F2EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                            className: "h-4 w-4 transition-transform duration-300 group-hover:rotate-45",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/collage.tsx",
                                            lineNumber: 306,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/collage.tsx",
                                        lineNumber: 300,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, side.bottom, true, {
                                fileName: "[project]/src/components/studio/collage.tsx",
                                lineNumber: 283,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/collage.tsx",
                        lineNumber: 259,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/collage.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/collage.tsx",
        lineNumber: 164,
        columnNumber: 5
    }, this);
}
_s(StudioCollage, "MnEpGVXwZ9THKo+O375/HSi3xno=", false, function() {
    return [
        useIsomorphicLayoutEffect
    ];
});
_c1 = StudioCollage;
var _c, _c1;
__turbopack_context__.k.register(_c, "Contours");
__turbopack_context__.k.register(_c1, "StudioCollage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/work-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Portfolio content. Project names are placeholders: replace them, and the
 * renders in public/work, with real case studies.
 */ __turbopack_context__.s([
    "FORMATS",
    ()=>FORMATS,
    "INDUSTRIES",
    ()=>INDUSTRIES,
    "PROJECTS",
    ()=>PROJECTS
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChartColumn$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-client] (ecmascript) <export default as ChartColumn>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2d$pulse$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HeartPulse$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart-pulse.js [app-client] (ecmascript) <export default as HeartPulse>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layout-grid.js [app-client] (ecmascript) <export default as LayoutGrid>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/monitor.js [app-client] (ecmascript) <export default as Monitor>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2d$tool$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PenTool$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pen-tool.js [app-client] (ecmascript) <export default as PenTool>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shapes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shapes$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shapes.js [app-client] (ecmascript) <export default as Shapes>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/smartphone.js [app-client] (ecmascript) <export default as Smartphone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$landmark$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Landmark$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/landmark.js [app-client] (ecmascript) <export default as Landmark>");
;
const INDUSTRIES = [
    {
        id: "fintech",
        label: "Fintech",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$landmark$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Landmark$3e$__["Landmark"],
        color: "#F4714A",
        cover: "vault"
    },
    {
        id: "commerce",
        label: "Commerce",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"],
        color: "#D9BC8C",
        cover: "northwind"
    },
    {
        id: "health",
        label: "Health",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2d$pulse$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HeartPulse$3e$__["HeartPulse"],
        color: "#9DB7E0",
        cover: "calm"
    },
    {
        id: "saas",
        label: "SaaS",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__["LayoutGrid"],
        color: "#D5E5A3",
        cover: "relay"
    },
    {
        id: "identity",
        label: "Identity",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shapes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shapes$3e$__["Shapes"],
        color: "#D8D4CA",
        cover: "prism"
    }
];
const FORMATS = [
    {
        id: "mobile",
        label: "Mobile",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__["Smartphone"],
        color: "#FFFFFF",
        cover: "pulse"
    },
    {
        id: "web",
        label: "Web",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__["Monitor"],
        color: "#FFFFFF",
        cover: "atelier"
    },
    {
        id: "dashboard",
        label: "Dashboard",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChartColumn$3e$__["ChartColumn"],
        color: "#FFFFFF",
        cover: "orbit"
    },
    {
        id: "brand",
        label: "Brand",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2d$tool$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PenTool$3e$__["PenTool"],
        color: "#FFFFFF",
        cover: "folio"
    }
];
const PROJECTS = [
    {
        id: "ledger",
        name: "Ledger wallet",
        industry: "fintech",
        format: "mobile"
    },
    {
        id: "atelier",
        name: "Atelier storefront",
        industry: "commerce",
        format: "web",
        platforms: [
            "Web",
            "iOS"
        ]
    },
    {
        id: "pulse",
        name: "Pulse health tracker",
        industry: "health",
        format: "mobile"
    },
    {
        id: "orbit",
        name: "Orbit analytics",
        industry: "saas",
        format: "dashboard",
        swatches: [
            "#1F1F1C",
            "#D5E5A3"
        ]
    },
    {
        id: "folio",
        name: "Folio identity kit",
        industry: "identity",
        format: "brand"
    },
    {
        id: "harbor",
        name: "Harbor banking console",
        industry: "fintech",
        format: "dashboard"
    },
    {
        id: "northwind",
        name: "Northwind checkout",
        industry: "commerce",
        format: "mobile"
    },
    {
        id: "calm",
        name: "Calm breathing app",
        industry: "health",
        format: "mobile",
        platforms: [
            "iOS",
            "Android"
        ]
    },
    {
        id: "relay",
        name: "Relay workspace",
        industry: "saas",
        format: "web"
    },
    {
        id: "prism",
        name: "Prism campaign system",
        industry: "identity",
        format: "brand",
        swatches: [
            "#D5E5A3",
            "#F4714A",
            "#86A3C7"
        ]
    },
    {
        id: "vault",
        name: "Vault card programme",
        industry: "fintech",
        format: "brand",
        swatches: [
            "#F4714A",
            "#23231F"
        ]
    },
    {
        id: "market",
        name: "Market kiosk",
        industry: "commerce",
        format: "web"
    },
    {
        id: "clinic",
        name: "Clinic patient portal",
        industry: "health",
        format: "web"
    },
    {
        id: "signal",
        name: "Signal status monitor",
        industry: "saas",
        format: "dashboard",
        platforms: [
            "Web"
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/work-layout.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "packGrid",
    ()=>packGrid
]);
/** The reference's rhythm: s = one cell, t = two rows, w = two columns. */ const RHYTHM = "stsssww" + "sswssww";
function packGrid(count, columns) {
    const taken = new Set();
    const isFree = (column, row)=>column < columns && !taken.has("".concat(column, ":").concat(row));
    const take = (param)=>{
        let { column, row, width, height } = param;
        for(let x = column; x < column + width; x += 1){
            for(let y = row; y < row + height; y += 1)taken.add("".concat(x, ":").concat(y));
        }
    };
    const cells = [];
    for(let index = 0; index < count; index += 1){
        const shape = RHYTHM[index % RHYTHM.length];
        let row = 0;
        let column = 0;
        while(!isFree(column, row)){
            column += 1;
            if (column >= columns) {
                column = 0;
                row += 1;
            }
        }
        const cell = {
            column,
            row,
            // A wide tile narrows rather than leaving a gap behind it.
            width: shape === "w" && isFree(column + 1, row) ? 2 : 1,
            height: shape === "t" && count >= 4 ? 2 : 1
        };
        take(cell);
        cells.push(cell);
    }
    const rows = Math.max(0, ...cells.map((cell)=>cell.row + cell.height));
    const span = (start, length)=>Array.from({
            length
        }, (_, offset)=>start + offset);
    // Stretch into any space left at the end: sideways first, then downwards.
    cells.forEach((cell)=>{
        while(span(cell.row, cell.height).every((y)=>isFree(cell.column + cell.width, y))){
            take({
                ...cell,
                column: cell.column + cell.width,
                width: 1
            });
            cell.width += 1;
        }
    });
    cells.forEach((cell)=>{
        while(cell.row + cell.height < rows && span(cell.column, cell.width).every((x)=>isFree(x, cell.row + cell.height))){
            take({
                ...cell,
                row: cell.row + cell.height,
                height: 1
            });
            cell.height += 1;
        }
    });
    return cells;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/work.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StudioWork",
    ()=>StudioWork
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-down.js [app-client] (ecmascript) <export default as ArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$work$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/work-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$work$2d$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/work-layout.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : "TURBOPACK unreachable";
/**
 * How far a render drifts inside its tile while scrolling, in percent.
 * The reference keeps renders still: set both to 0 to match it exactly.
 */ const PARALLAX = {
    desktop: 5,
    compact: 2.5
};
const HEADLINE = "Products designed to be used. Take your time looking around.";
const FOCUS_RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EC]";
function FilterGroup(param) {
    let { title, categories, selected, available, onSelect, className = "" } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "group",
        "aria-label": "Filter by ".concat(title),
        className: "min-w-0 ".concat(className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mb-3 px-4 text-xs sm:px-0 min-[1920px]:text-[0.65vw]",
                children: [
                    "Filter ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[#6F6D66]",
                        children: [
                            "by ",
                            title
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/work.tsx",
                        lineNumber: 60,
                        columnNumber: 16
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/work.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                "data-lenis-prevent-touch": true,
                className: "flex snap-x gap-2 overflow-x-auto px-4 py-1 [scroll-padding-inline:1rem] [scrollbar-width:none] sm:grid sm:auto-cols-fr sm:grid-flow-col sm:overflow-visible sm:px-0 lg:gap-[0.6vw]",
                children: categories.map((category)=>{
                    const Icon = category.icon;
                    const active = selected === category.id;
                    const enabled = active || available(category.id);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        "data-tile": true,
                        className: "w-[7.25rem] shrink-0 snap-start sm:w-auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            "aria-pressed": active,
                            disabled: !enabled,
                            onClick: ()=>onSelect(active ? null : category.id),
                            style: {
                                backgroundColor: category.color
                            },
                            className: "group block w-full cursor-pointer rounded-[8px] p-1 ring-inset transition-[opacity,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:cursor-default disabled:opacity-30 enabled:hover:-translate-y-0.5 enabled:hover:shadow-[0_12px_26px_-14px_rgba(23,23,23,0.38)] motion-reduce:transform-none ".concat(FOCUS_RING, " ").concat(active ? "ring-2 ring-[#171717]" : category.color === "#FFFFFF" ? "ring-1 ring-[#171717]/10" : "", " ").concat(enabled && selected && !active ? "opacity-55 hover:opacity-100" : ""),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "relative block aspect-[7/4] overflow-hidden rounded-[4px] bg-[#DAD7D0]",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        src: "/work/".concat(category.cover, "-a.webp"),
                                        alt: "",
                                        fill: true,
                                        sizes: "(max-width: 639px) 116px, 12vw",
                                        className: "object-contain transition-transform duration-500 ease-out group-enabled:group-hover:scale-110"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/work.tsx",
                                        lineNumber: 93,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/work.tsx",
                                    lineNumber: 92,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex h-10 items-center justify-center gap-1.5 text-[clamp(0.7rem,0.95vw,0.9rem)] font-medium min-[1920px]:h-[2.6vw] min-[1920px]:text-[0.75vw]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                            className: "h-[1em] w-[1em] shrink-0",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/work.tsx",
                                            lineNumber: 102,
                                            columnNumber: 19
                                        }, this),
                                        category.label
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio/work.tsx",
                                    lineNumber: 101,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/work.tsx",
                            lineNumber: 78,
                            columnNumber: 15
                        }, this)
                    }, category.id, false, {
                        fileName: "[project]/src/components/studio/work.tsx",
                        lineNumber: 73,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/studio/work.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/work.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
_c = FilterGroup;
const gridLine = (start, length)=>"".concat(start + 1, " / span ").concat(length);
function ProjectTile(param) {
    let { project, cell4, cell2, eager } = param;
    var _project_swatches, _project_platforms;
    _s();
    const [flipped, setFlipped] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const industry = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$work$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INDUSTRIES"].find((item)=>item.id === project.industry);
    const Icon = industry.icon;
    const sizes = "(max-width: 639px) 92vw, (max-width: 1023px) ".concat(cell2.width > 1 ? "92vw" : "46vw", ", ").concat(cell4.width * 23, "vw");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        "data-project": project.id,
        style: {
            "--col4": gridLine(cell4.column, cell4.width),
            "--row4": gridLine(cell4.row, cell4.height),
            "--col2": gridLine(cell2.column, cell2.width),
            "--row2": gridLine(cell2.row, cell2.height),
            "--tint": industry.color
        },
        className: "min-w-0 sm:[grid-column:var(--col2)] sm:[grid-row:var(--row2)] lg:[grid-column:var(--col4)] lg:[grid-row:var(--row4)]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
            "data-reveal-card": true,
            "data-flipped": flipped,
            className: "group relative h-full overflow-hidden rounded-[8px] border border-[#171717]/7 bg-[#EBE7DF] transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_24px_50px_-22px_rgba(23,23,23,0.18)]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    className: "pointer-events-none absolute inset-x-0 top-0 z-[2] flex items-start justify-between gap-3 p-[clamp(0.85rem,1.3vw,1.75rem)]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-[clamp(0.9rem,1.1vw,1.2rem)] font-medium leading-tight tracking-[-0.01em] min-[1920px]:text-[0.85vw]",
                            children: project.name
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/work.tsx",
                            lineNumber: 152,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "-mr-2 -mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-200 group-hover:bg-[var(--tint)] group-has-[:focus-visible]:bg-[var(--tint)] group-data-[flipped=true]:bg-[var(--tint)] min-[1920px]:text-[0.6vw]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                    className: "h-[1.1em] w-[1.1em]",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/work.tsx",
                                    lineNumber: 157,
                                    columnNumber: 13
                                }, this),
                                industry.label
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/work.tsx",
                            lineNumber: 156,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/work.tsx",
                    lineNumber: 151,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-drift": true,
                    className: "absolute inset-x-[3%] bottom-[5%] top-[13%]",
                    children: [
                        "a",
                        "b"
                    ].map((view)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: "/work/".concat(project.id, "-").concat(view, ".webp"),
                            alt: view === "a" ? "".concat(project.name, ", product render") : "",
                            fill: true,
                            sizes: sizes,
                            priority: eager && view === "a",
                            className: "object-contain transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ".concat(view === "a" ? "group-hover:opacity-0 group-data-[flipped=true]:opacity-0" : "opacity-0 group-hover:opacity-100 group-data-[flipped=true]:opacity-100")
                        }, view, false, {
                            fileName: "[project]/src/components/studio/work.tsx",
                            lineNumber: 164,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/work.tsx",
                    lineNumber: 162,
                    columnNumber: 9
                }, this),
                (project.swatches || project.platforms) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "pointer-events-none absolute bottom-0 left-0 z-[2] p-[clamp(0.85rem,1.3vw,1.75rem)]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mb-1.5 text-[11px] text-[#6F6D66]",
                            children: project.swatches ? "Colours" : "Platforms"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/work.tsx",
                            lineNumber: 182,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "flex gap-1.5",
                            children: [
                                (_project_swatches = project.swatches) === null || _project_swatches === void 0 ? void 0 : _project_swatches.map((swatch)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        "aria-label": swatch,
                                        className: "h-3.5 w-3.5 rounded-full ring-1 ring-[#171717]/10",
                                        style: {
                                            backgroundColor: swatch
                                        }
                                    }, swatch, false, {
                                        fileName: "[project]/src/components/studio/work.tsx",
                                        lineNumber: 187,
                                        columnNumber: 17
                                    }, this)),
                                (_project_platforms = project.platforms) === null || _project_platforms === void 0 ? void 0 : _project_platforms.map((platform)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "rounded-full bg-[#F4F2EC] px-2 py-0.5 text-[10px]",
                                        children: platform
                                    }, platform, false, {
                                        fileName: "[project]/src/components/studio/work.tsx",
                                        lineNumber: 195,
                                        columnNumber: 17
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/work.tsx",
                            lineNumber: 185,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/work.tsx",
                    lineNumber: 181,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    "aria-hidden": "true",
                    className: "pointer-events-none absolute bottom-0 right-0 z-[2] m-[clamp(0.85rem,1.3vw,1.75rem)] translate-y-1.5 rounded-full bg-[#171717] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#F4F2EC] opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100",
                    children: flipped ? "Front" : "Alt view"
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/work.tsx",
                    lineNumber: 207,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    "aria-pressed": flipped,
                    "aria-label": "Show another view of ".concat(project.name),
                    onClick: ()=>setFlipped((value)=>!value),
                    onPointerLeave: (event)=>{
                        if (event.pointerType === "mouse") setFlipped(false);
                    },
                    className: "absolute inset-0 z-[3] cursor-pointer rounded-[5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#171717]"
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/work.tsx",
                    lineNumber: 215,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/studio/work.tsx",
            lineNumber: 146,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/studio/work.tsx",
        lineNumber: 133,
        columnNumber: 5
    }, this);
}
_s(ProjectTile, "QYn2hzWSEiNCpFk01FECw92BS70=");
_c1 = ProjectTile;
function StudioWork() {
    _s1();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [industry, setIndustry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [format, setFormat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const matches = (i, f)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$work$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROJECTS"].filter((project)=>(!i || project.industry === i) && (!f || project.format === f));
    const visible = matches(industry, format);
    const grid4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$work$2d$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["packGrid"])(visible.length, 4);
    const grid2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$work$2d$layout$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["packGrid"])(visible.length, 2);
    // One-off entrance for the statement and filter tiles.
    useIsomorphicLayoutEffect({
        "StudioWork.useIsomorphicLayoutEffect": ()=>{
            const media = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].matchMedia(rootRef);
            media.add("(prefers-reduced-motion: no-preference)", {
                "StudioWork.useIsomorphicLayoutEffect": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                        defaults: {
                            ease: "power3.out"
                        }
                    }).from("[data-work-eyebrow]", {
                        y: 12,
                        autoAlpha: 0,
                        duration: 0.65
                    }, 0.05).from("[data-word]", {
                        yPercent: 110,
                        duration: 0.9,
                        stagger: 0.04
                    }, 0.12).from("[data-tile]", {
                        y: 24,
                        autoAlpha: 0,
                        duration: 0.6,
                        stagger: 0.04
                    }, 0.45);
                }
            }["StudioWork.useIsomorphicLayoutEffect"]);
            return ({
                "StudioWork.useIsomorphicLayoutEffect": ()=>media.revert()
            })["StudioWork.useIsomorphicLayoutEffect"];
        }
    }["StudioWork.useIsomorphicLayoutEffect"], []);
    // Tiles reveal as they scroll in, again after every change of filter.
    useIsomorphicLayoutEffect({
        "StudioWork.useIsomorphicLayoutEffect": ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const media = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].matchMedia(rootRef);
            media.add({
                desktop: "(min-width: 1024px)",
                compact: "(max-width: 1023.98px)",
                motion: "(prefers-reduced-motion: no-preference)"
            }, {
                "StudioWork.useIsomorphicLayoutEffect": (context)=>{
                    const { desktop, motion } = context.conditions;
                    if (!motion) return;
                    const cards = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-reveal-card]");
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(cards, {
                        autoAlpha: 0,
                        y: 44,
                        scale: 0.985
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].batch(cards, {
                        start: "top 94%",
                        once: true,
                        onEnter: {
                            "StudioWork.useIsomorphicLayoutEffect": (batch)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(batch, {
                                    autoAlpha: 1,
                                    y: 0,
                                    scale: 1,
                                    duration: 0.8,
                                    ease: "power3.out",
                                    stagger: 0.065,
                                    overwrite: true
                                })
                        }["StudioWork.useIsomorphicLayoutEffect"]
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh();
                    const drift = desktop ? PARALLAX.desktop : PARALLAX.compact;
                    cards.forEach({
                        "StudioWork.useIsomorphicLayoutEffect": (card)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(card.querySelector("[data-drift]"), {
                                yPercent: drift
                            }, {
                                yPercent: -drift,
                                ease: "none",
                                scrollTrigger: {
                                    trigger: card,
                                    start: "top bottom",
                                    end: "bottom top",
                                    scrub: true
                                }
                            });
                        }
                    }["StudioWork.useIsomorphicLayoutEffect"]);
                }
            }["StudioWork.useIsomorphicLayoutEffect"]);
            return ({
                "StudioWork.useIsomorphicLayoutEffect": ()=>media.revert()
            })["StudioWork.useIsomorphicLayoutEffect"];
        }
    }["StudioWork.useIsomorphicLayoutEffect"], [
        industry,
        format
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: "pb-[clamp(4rem,9vw,11rem)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex max-w-4xl flex-col items-center px-5 pt-[clamp(3.25rem,7.5vw,8.5rem)] pb-[clamp(2.5rem,6vw,6.5rem)] text-center short:py-10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "data-work-eyebrow": true,
                        className: "mb-5 inline-flex items-center gap-2 rounded-full border border-[#171717]/10 bg-[#FBFAF7] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]/75",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                className: "h-1.5 w-1.5 rounded-full bg-[#D5E5A3] ring-1 ring-[#171717]/25"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/work.tsx",
                                lineNumber: 325,
                                columnNumber: 11
                            }, this),
                            "Selected Work — ",
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$work$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROJECTS"].length,
                            " Projects"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/work.tsx",
                        lineNumber: 321,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "max-w-[19em] text-balance text-[clamp(1.75rem,2.7vw,2.6rem)] font-medium leading-[1.14] tracking-[-0.025em] min-[1920px]:text-[2.2vw]",
                        children: HEADLINE.split(" ").map((word, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-block overflow-hidden pb-[0.08em] align-bottom",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "data-word": true,
                                            className: "inline-block",
                                            children: word
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/work.tsx",
                                            lineNumber: 335,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/work.tsx",
                                        lineNumber: 334,
                                        columnNumber: 15
                                    }, this),
                                    " "
                                ]
                            }, "".concat(word, "-").concat(index), true, {
                                fileName: "[project]/src/components/studio/work.tsx",
                                lineNumber: 333,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/work.tsx",
                        lineNumber: 331,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/work.tsx",
                lineNumber: 320,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-6 sm:px-[1.9vw] lg:flex-row lg:gap-[0.6vw]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FilterGroup, {
                        title: "Industry",
                        categories: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$work$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INDUSTRIES"],
                        selected: industry,
                        available: (id)=>matches(id, format).length > 0,
                        onSelect: setIndustry,
                        className: "lg:flex-[5]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/work.tsx",
                        lineNumber: 345,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FilterGroup, {
                        title: "Format",
                        categories: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$work$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FORMATS"],
                        selected: format,
                        available: (id)=>matches(industry, id).length > 0,
                        onSelect: setFormat,
                        className: "lg:flex-[4]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/work.tsx",
                        lineNumber: 353,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/work.tsx",
                lineNumber: 344,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-[clamp(2.5rem,6vw,7rem)] flex min-h-11 items-center justify-between gap-4 px-4 sm:px-[1.9vw]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        "aria-live": "polite",
                        className: "flex items-center gap-1 text-xs min-[1920px]:text-[0.65vw]",
                        children: [
                            "Showing ",
                            visible.length,
                            " of ",
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$work$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROJECTS"].length,
                            " results",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                                className: "h-3 w-3",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/work.tsx",
                                lineNumber: 366,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/work.tsx",
                        lineNumber: 364,
                        columnNumber: 9
                    }, this),
                    (industry || format) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>{
                            setIndustry(null);
                            setFormat(null);
                        },
                        className: "min-h-11 cursor-pointer rounded-full px-4 text-xs font-medium underline underline-offset-4 ".concat(FOCUS_RING),
                        children: "Clear filters"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/work.tsx",
                        lineNumber: 369,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/work.tsx",
                lineNumber: 363,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-4 [container-type:inline-size] sm:px-[1.9vw]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "grid grid-cols-1 gap-[var(--gap)] [--gap:clamp(12px,1.5cqw,32px)] [grid-auto-rows:calc(100cqw*1.02)] sm:grid-cols-2 sm:[grid-auto-rows:calc((100cqw-var(--gap))/2*1.04)] lg:grid-cols-4 lg:[grid-auto-rows:calc((100cqw-3*var(--gap))/4*1.04)]",
                    children: visible.map((project, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProjectTile, {
                            project: project,
                            cell4: grid4[index],
                            cell2: grid2[index],
                            eager: index < 4
                        }, project.id, false, {
                            fileName: "[project]/src/components/studio/work.tsx",
                            lineNumber: 386,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/work.tsx",
                    lineNumber: 384,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/studio/work.tsx",
                lineNumber: 383,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/work.tsx",
        lineNumber: 319,
        columnNumber: 5
    }, this);
}
_s1(StudioWork, "pV+YNoAg7xoKNP2WIdfA1pfqk1M=", false, function() {
    return [
        useIsomorphicLayoutEffect,
        useIsomorphicLayoutEffect
    ];
});
_c2 = StudioWork;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "FilterGroup");
__turbopack_context__.k.register(_c1, "ProjectTile");
__turbopack_context__.k.register(_c2, "StudioWork");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/about-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** About page copy and imagery. The words are placeholders: make them yours. */ __turbopack_context__.s([
    "DISCIPLINES",
    ()=>DISCIPLINES,
    "INTRO",
    ()=>INTRO,
    "REEL",
    ()=>REEL,
    "STATEMENT",
    ()=>STATEMENT,
    "STORY_PHOTOS",
    ()=>STORY_PHOTOS,
    "TAGLINE",
    ()=>TAGLINE
]);
const TAGLINE = [
    "Designing products",
    "beyond the brief"
];
const STATEMENT = [
    "Clear thinking and",
    "careful craft are the",
    "only trend we follow."
];
const INTRO = "STUDIO® is a digital product and design studio. We shape strategy, interfaces and identities alongside the teams who build them.";
const REEL = {
    caption: "Designers and engineers, building side by side.",
    cta: {
        label: "See our work",
        href: "/work"
    },
    frames: [
        "c-studio",
        "c-proto",
        "c-desk",
        "c-swatch"
    ].map((name)=>"/collage/".concat(name, ".webp"))
};
const STORY_PHOTOS = [
    {
        src: "/collage/c-desk.webp",
        alt: "A health app prototype on a stand beside a desk lamp",
        className: "left-[13%] top-[108svh] w-[14vw] aspect-[3/4] stacked:left-[5%] stacked:w-[36vw]",
        depth: 40
    },
    {
        src: "/collage/c-proto.webp",
        alt: "Two phone prototypes for a shop, shown on a plinth",
        className: "left-[61%] top-[142svh] w-[27vw] aspect-[4/5] stacked:left-[42%] stacked:w-[53vw]",
        depth: 90
    },
    {
        src: "/collage/c-studio.webp",
        alt: "A studio desk with a dashboard on screen",
        className: "left-[4%] top-[205svh] w-[23vw] aspect-[5/4] stacked:w-[58vw]",
        depth: 60
    },
    {
        src: "/collage/c-swatch.webp",
        alt: "Colour swatches fanned out next to material samples",
        className: "left-[70%] top-[248svh] w-[18vw] aspect-square stacked:left-[52%] stacked:w-[43vw]",
        depth: 120
    }
];
const DISCIPLINES = [
    {
        name: "Product strategy",
        detail: "Finding the problem worth solving before drawing a screen."
    },
    {
        name: "Interface design",
        detail: "Web, mobile and dashboards that are quick to understand."
    },
    {
        name: "Brand identity",
        detail: "A voice and a visual system that hold up everywhere."
    },
    {
        name: "Design engineering",
        detail: "Prototypes and front ends built in real code."
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/about-bird-model.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * A kingfisher built in code: a lofted body covered in small contour feathers,
 * layered flight feathers on two jointed wings, tail, beak and eyes.
 * Axes: +x is forward, +y up, +z the bird's right.
 */ __turbopack_context__.s([
    "BODY",
    ()=>BODY,
    "HIP",
    ()=>HIP,
    "PART",
    ()=>PART,
    "STRIDE",
    ()=>STRIDE,
    "buildBird",
    ()=>buildBird
]);
const PART = {
    skin: 0,
    feather: 1,
    wing: 2,
    beak: 3,
    eye: 4,
    leg: 5,
    tail: 6
};
const HIP = {
    x: 0,
    y: -0.25,
    z: 0.11,
    forward: 0.05,
    drop: 0.36,
    /** Standing, the feet come back under the body's weight by this much. */ under: 0.13,
    /** Underside of the toes, below `drop`. */ pad: 0.018,
    /** Height evened out between the far and near foot as the camera sees them. */ level: 0.019
};
const STRIDE = 18;
const hex = (value)=>[
        1,
        3,
        5
    ].map((i)=>parseInt(value.slice(i, i + 2), 16) / 255);
const COLOUR = {
    crown: hex("#0b4f7c"),
    back: hex("#0c6d9f"),
    rump: hex("#23bfe0"),
    wing: hex("#0d5e8c"),
    covert: hex("#12779c"),
    spot: hex("#59d8ea"),
    primary: hex("#123456"),
    under: hex("#b8662c"),
    breast: hex("#e8761f"),
    belly: hex("#f29a45"),
    white: hex("#f4efe4"),
    beak: hex("#1d1a19"),
    eye: hex("#07080a"),
    leg: hex("#c8481f"),
    claw: hex("#3a2a22")
};
const add = function(a, b) {
    let s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
    return [
        a[0] + b[0] * s,
        a[1] + b[1] * s,
        a[2] + b[2] * s
    ];
};
const cross = (a, b)=>[
        a[1] * b[2] - a[2] * b[1],
        a[2] * b[0] - a[0] * b[2],
        a[0] * b[1] - a[1] * b[0]
    ];
const normalise = (a)=>{
    const length = Math.hypot(...a) || 1;
    return [
        a[0] / length,
        a[1] / length,
        a[2] / length
    ];
};
const mix = (a, b, t)=>add(a, add(b, a, -1), Math.min(1, Math.max(0, t)));
const BODY = [
    [
        -1.0,
        0.0,
        0.05,
        0.07
    ],
    [
        -0.72,
        -0.01,
        0.18,
        0.18
    ],
    [
        -0.35,
        -0.05,
        0.31,
        0.28
    ],
    [
        0.05,
        -0.05,
        0.37,
        0.33
    ],
    [
        0.38,
        0.02,
        0.31,
        0.28
    ],
    [
        0.6,
        0.14,
        0.25,
        0.235
    ],
    [
        0.8,
        0.21,
        0.27,
        0.25
    ],
    [
        1.0,
        0.21,
        0.21,
        0.195
    ],
    [
        1.15,
        0.19,
        0.095,
        0.09
    ]
];
function section(x) {
    let i = 0;
    while(i < BODY.length - 2 && x > BODY[i + 1][0])i += 1;
    const a = BODY[i];
    const b = BODY[i + 1];
    const t = Math.min(1, Math.max(0, (x - a[0]) / (b[0] - a[0])));
    return [
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t,
        a[3] + (b[3] - a[3]) * t
    ];
}
/** angle 0 is the spine, PI the belly. */ function surface(x, angle) {
    const [cy, ry, rz] = section(x);
    return [
        x,
        cy + ry * Math.cos(angle),
        rz * Math.sin(angle)
    ];
}
/** Plumage pattern over the body. */ function plumage(x, angle, seed) {
    const around = Math.abs(Math.atan2(Math.sin(angle), Math.cos(angle)));
    if (x > 0.55) {
        // Head: white throat, orange cheek, pale neck flash, dark speckled crown.
        if (around > 2.35) return COLOUR.white;
        if (around > 1.55 && x < 0.74) return COLOUR.white;
        if (around > 1.2 && around < 1.75 && x > 0.68) return COLOUR.breast;
        if (around > 1.75) return mix(COLOUR.back, COLOUR.spot, seed * 0.3);
        return seed > 0.8 ? COLOUR.spot : COLOUR.crown;
    }
    if (around > 1.72) return mix(COLOUR.breast, COLOUR.belly, (around - 1.9) / 1.2 + seed * 0.3 - 0.15);
    if (around < 0.55 && x < 0.15) return mix(COLOUR.rump, COLOUR.spot, seed * 0.6);
    return mix(COLOUR.back, COLOUR.crown, seed * 0.7);
}
function buildBird() {
    const data = [];
    let seed = 11;
    const random = ()=>(seed = seed * 16807 % 2147483647) / 2147483647;
    const vertex = (p, n, u, v, colour, under, part, side, id, sheen)=>data.push(...p, ...n, u, v, ...colour, ...under, part, side, id, sheen);
    /** A grid of quads from a function of (u, v). */ const patch = (columns, rows, point)=>{
        for(let i = 0; i < columns; i += 1){
            for(let j = 0; j < rows; j += 1){
                for (const [a, b] of [
                    [
                        0,
                        0
                    ],
                    [
                        1,
                        0
                    ],
                    [
                        1,
                        1
                    ],
                    [
                        0,
                        0
                    ],
                    [
                        1,
                        1
                    ],
                    [
                        0,
                        1
                    ]
                ])point(i + a, j + b);
            }
        }
    };
    /** One vane: cupped slightly, tapering to a rounded tip in the shader. */ const feather = (options)=>{
        const { root, length, width, colour, part, side = 0, sheen = 0.5, lift = 0 } = options;
        const along = normalise(options.along);
        const up = normalise(options.up);
        const across = normalise(cross(up, along));
        const id = random();
        const rows = part === PART.wing ? 7 : 3;
        patch(2, rows, (i, j)=>{
            const u = i - 1;
            const v = j / rows;
            let p = add(root, along, v * length);
            p = add(p, across, u * width * 0.5);
            p = add(p, up, lift * v - u * u * width * 0.12);
            var _options_under;
            vertex(p, up, u, v, colour, (_options_under = options.under) !== null && _options_under !== void 0 ? _options_under : colour, part, side, id, sheen);
        });
    };
    // Skin under the feathers, so no gaps show through.
    patch(26, 24, (i, j)=>{
        const x = -1 + i / 26 * 2.15;
        const angle = j / 24 * Math.PI * 2;
        const p = surface(x, angle);
        const [cy, ry, rz] = section(x);
        const n = normalise([
            0,
            (p[1] - cy) / (ry * ry),
            p[2] / (rz * rz)
        ]);
        const colour = plumage(x, angle, 0.45);
        vertex(p, n, 0, 0, colour, colour, PART.skin, 0, 0.5, 0.2);
    });
    // Contour feathers, lying back along the body and overlapping.
    for(let ring = 0; ring < 46; ring += 1){
        const x = -0.82 + ring / 45 * 1.9;
        const [cy, ry, rz] = section(x);
        const around = Math.max(12, Math.round((ry + rz) * 62));
        for(let k = 0; k < around; k += 1){
            const angle = (k + ring % 2 * 0.5 + random() * 0.25) / around * Math.PI * 2;
            const root = surface(x, angle);
            const n = normalise([
                0,
                (root[1] - cy) / (ry * ry),
                root[2] / (rz * rz)
            ]);
            const back = surface(x - 0.12, angle);
            const head = x > 0.55;
            const colour = plumage(x, angle, random());
            feather({
                root: add(root, n, 0.006),
                along: add(back, root, -1),
                up: n,
                length: head ? 0.11 : 0.2 + random() * 0.05,
                width: head ? 0.055 : 0.088,
                lift: 0.018,
                colour,
                part: PART.feather,
                sheen: colour === COLOUR.white || colour === COLOUR.breast || colour === COLOUR.belly ? 0.1 : 0.7
            });
        }
    }
    // Wings, spread flat. The shader flaps them about the shoulder and wrist.
    for (const side of [
        1,
        -1
    ]){
        const leading = (s)=>0.34 + (s < 0.72 ? s * 0.2 : 0.144 - (s - 0.72) * 0.26);
        const at = (s, x, y)=>[
                x,
                0.13 + y,
                side * (0.22 + s)
            ];
        const up = [
            0,
            1,
            0
        ];
        const wing = function(root, angle, length, width, colour, under) {
            let sheen = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : 0.55;
            return feather({
                root,
                along: [
                    -Math.cos(angle),
                    0,
                    side * Math.sin(angle)
                ],
                up,
                length,
                width,
                colour,
                under,
                part: PART.wing,
                side,
                sheen
            });
        };
        for(let i = 0; i < 10; i += 1){
            const t = i / 9;
            const s = 0.72 + t * 0.42;
            wing(at(s, leading(s) - 0.13, -0.004 * i), Math.pow(t, 1.25) * 1.36 + 0.08, 0.72 + 0.44 * Math.sin(Math.PI * (t * 0.72 + 0.12)), 0.17 - t * 0.055, mix(COLOUR.wing, COLOUR.primary, 0.35 + t * 0.6), mix(COLOUR.under, hex("#6b5a52"), 0.4 + t * 0.5), 0.35);
        }
        for(let i = 0; i < 14; i += 1){
            const s = 0.02 + i * 0.054;
            wing(at(s, leading(s) - 0.15, -0.002 * i), 0.04 + s * 0.12, 0.6 + 0.08 * Math.sin(i * 0.5), 0.165, mix(COLOUR.wing, COLOUR.primary, random() * 0.5), COLOUR.under, 0.45);
        }
        for(let i = 0; i < 22; i += 1){
            const s = i * 0.046;
            wing(at(s, leading(s) - 0.07, 0.022), 0.08 + s * 0.3, 0.34, 0.12, mix(COLOUR.covert, COLOUR.wing, random()), mix(COLOUR.under, COLOUR.belly, 0.4), 0.7);
        }
        for(let i = 0; i < 26; i += 1){
            const s = i * 0.042 + random() * 0.02;
            wing(at(s, leading(s) - 0.005 - random() * 0.03, 0.042), 0.1 + s * 0.35, 0.21, 0.095, mix(COLOUR.covert, random() > 0.84 ? COLOUR.spot : COLOUR.back, random()), COLOUR.belly, 0.8);
        }
        for(let i = 0; i < 30; i += 1){
            const s = i * 0.038;
            wing(at(s, leading(s) + 0.055, 0.052), 0.15 + s * 0.4, 0.13, 0.075, mix(COLOUR.back, COLOUR.crown, random()), COLOUR.belly, 0.6);
        }
    }
    // Tail fan, two layers.
    for(let layer = 0; layer < 2; layer += 1){
        for(let i = -5; i <= 5; i += 1){
            feather({
                root: [
                    -0.78,
                    0.04 + layer * 0.03 - Math.abs(i) * 0.006,
                    i * 0.02
                ],
                along: [
                    -1,
                    -0.04,
                    i * 0.085
                ],
                up: [
                    0,
                    1,
                    0
                ],
                length: (layer ? 0.55 : 0.95) - Math.abs(i) * 0.022,
                width: 0.14,
                colour: mix(COLOUR.wing, COLOUR.primary, layer ? 0.1 : 0.55),
                under: COLOUR.primary,
                part: PART.tail
            });
        }
    }
    // Dagger beak: two mandibles meeting at the tip.
    for (const lower of [
        0,
        1
    ]){
        patch(12, 10, (i, j)=>{
            const t = i / 12;
            const angle = j / 10 * Math.PI + (lower ? Math.PI : 0);
            const radius = 0.082 * Math.pow(1 - t, 0.8) + 0.002;
            const p = [
                1.09 + t * 0.82,
                0.2 - t * 0.075 - (lower ? 0.008 : 0),
                Math.cos(angle) * radius * 0.85
            ];
            p[1] += Math.sin(angle) * radius * (lower ? 0.6 : 0.85);
            const n = normalise([
                0.09,
                Math.sin(angle),
                Math.cos(angle)
            ]);
            const colour = lower ? mix(COLOUR.beak, COLOUR.under, 0.45 * (1 - t)) : COLOUR.beak;
            vertex(p, n, t, 0, colour, colour, PART.beak, 0, 0, 0);
        });
    }
    for (const side of [
        1,
        -1
    ]){
        patch(14, 14, (i, j)=>{
            const a = i / 14 * Math.PI;
            const b = j / 14 * Math.PI * 2;
            const n = [
                Math.sin(a) * Math.cos(b),
                Math.cos(a),
                Math.sin(a) * Math.sin(b)
            ];
            vertex(add([
                0.94,
                0.265,
                side * 0.2
            ], n, 0.058), n, 0, 0, COLOUR.eye, COLOUR.eye, PART.eye, 0, 0, 0);
        });
    }
    // Short red legs with three toes forward and one back, modelled standing.
    const tube = function(from, to, r0, r1, colour, side) {
        let joints = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : 1;
        const axis = normalise(add(to, from, -1));
        const e1 = normalise(cross(axis, Math.abs(axis[2]) < 0.9 ? [
            0,
            0,
            1
        ] : [
            1,
            0,
            0
        ]));
        const e2 = cross(axis, e1);
        patch(joints, 8, (i, j)=>{
            const t = i / joints;
            const a = j / 8 * Math.PI * 2;
            const n = add([
                e1[0] * Math.cos(a),
                e1[1] * Math.cos(a),
                e1[2] * Math.cos(a)
            ], e2, Math.sin(a));
            vertex(add(mix(from, to, t), n, r0 + (r1 - r0) * t), n, 0, 0, colour, colour, PART.leg, side, 0, 0);
        });
    };
    for (const side of [
        1,
        -1
    ]){
        const z = side * HIP.z;
        const ankle = [
            HIP.x + HIP.forward,
            HIP.y - HIP.drop + 0.028,
            z * 1.1
        ];
        tube([
            HIP.x,
            HIP.y,
            z
        ], ankle, 0.055, 0.036, COLOUR.leg, side, 8);
        for (const [dx, dz] of [
            [
                0.2,
                0
            ],
            [
                0.165,
                0.09
            ],
            [
                0.165,
                -0.09
            ],
            [
                -0.135,
                0
            ]
        ]){
            const tip = [
                ankle[0] + dx,
                HIP.y - HIP.drop + 0.012,
                ankle[2] + dz
            ];
            tube(ankle, tip, 0.032, 0.022, COLOUR.leg, side);
            tube(tip, [
                tip[0] + dx * 0.24,
                tip[1] - 0.038,
                tip[2] + dz * 0.24
            ], 0.02, 0.003, COLOUR.claw, side);
        }
    }
    return new Float32Array(data);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/about-bird-renderer.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Minimal WebGL2 renderer for the bird: one mesh, one sun, soft shadows. */ __turbopack_context__.s([
    "PERCH_PITCH",
    ()=>PERCH_PITCH,
    "createBirdRenderer",
    ()=>createBirdRenderer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/about-bird-model.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
const PERCH_PITCH = 0.62;
const list = (column)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BODY"].map((row)=>row[column].toFixed(3)).join(",");
const VERTEX = "#version 300 es\nlayout(location=0) in vec3 aPos;\nlayout(location=1) in vec3 aNormal;\nlayout(location=2) in vec2 aUv;\nlayout(location=3) in vec3 aColour;\nlayout(location=4) in vec3 aUnder;\nlayout(location=5) in vec4 aData;\nuniform mat4 uModel, uViewProj, uLight;\nuniform float uPhase, uPower, uPitch, uFold, uLegs, uReach, uHeadTurn, uHeadNod, uTail, uCrouch, uGround, uLean;\nout vec3 vNormal, vWorld, vColour, vUnder;\nout vec4 vShadow, vData;\nout vec2 vUv;\n\nconst float BX[".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BODY"].length, "]=float[](").concat(list(0), ");\nconst float BY[").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BODY"].length, "]=float[](").concat(list(1), ");\nconst float BH[").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BODY"].length, "]=float[](").concat(list(2), ");\nconst float BW[").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BODY"].length, "]=float[](").concat(list(3), ");\n// Centre height, half height and half width of the body at x.\nvec3 section(float x){\n  int i=0;\n  while(i<").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BODY"].length - 2, "&&x>BX[i+1]) i++;\n  float t=clamp((x-BX[i])/(BX[i+1]-BX[i]),0.,1.);\n  return vec3(mix(BY[i],BY[i+1],t),mix(BH[i],BH[i+1],t),mix(BW[i],BW[i+1],t));\n}\nvec2 turn(vec2 v, float a){return vec2(v.x*cos(a)-v.y*sin(a), v.x*sin(a)+v.y*cos(a));}\n\n// Positive angles raise the wing tip on either side.\nvec3 raise(vec3 v, float angle, float side){\n  float c=cos(angle), s=sin(angle), span=v.z*side;\n  return vec3(v.x, v.y*c+span*s, (-v.y*s+span*c)*side);\n}\nvoid main(){\n  vec3 p=aPos, n=aNormal;\n  // 0 at the hips, 1 at the feet.\n  float shin=clamp((").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].y.toFixed(3), "-aPos.y)/").concat((__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].drop - 0.028).toFixed(3), ",0.,1.);\n  int part=int(aData.x+.5);\n  float side=aData.y;\n  if(part==2){\n    vec3 shoulder=vec3(.2,.13,.22*side);\n    vec3 q=p-shoulder;\n    float span=max(q.z*side,0.);\n    float upstroke=max(cos(uPhase),0.)*uPower;\n    float inner=(.78*sin(uPhase)+.05)*uPower+(1.-uPower)*.16;\n    float outer=.62*sin(uPhase-1.)*uPower;\n    float hand=smoothstep(.5,.9,span);\n    // The hand sweeps back and draws in on the way up, and the tips bend.\n    q.x-=upstroke*.5*max(span-.6,0.);\n    q.z*=1.-upstroke*.14*hand;\n    q.y-=.075*cos(uPhase)*uPower*span*span;\n    // The wing twists through the stroke, so it never flattens to a line.\n    float twist=(.2-.38*cos(uPhase)*uPower)*smoothstep(.1,.9,span);\n    q.xy=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*q.xy;\n    n.xy=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*n.xy;\n    vec3 wrist=vec3(0.,0.,.7*side);\n    q=raise(q-wrist,outer*hand,side)+wrist;\n    n=raise(n,outer*hand,side);\n    q=raise(q,inner,side);\n    n=raise(n,inner,side);\n    p=q+shoulder;\n\n    // Folded, the same feathers lie back along the flank towards the tail.\n    float reach=max(aPos.z*side-.22,0.);\n    float chord=max(.34+(reach<.72?reach*.2:.144-(reach-.72)*.26)-aPos.x,0.);\n    float layer=aPos.y-.13;\n    float x=max(.44-(chord*.8+reach*.5)*.98,-1.4);\n    float a=clamp(mix(1.4,.5,smoothstep(.15,1.6,reach))+(chord-.25)*.5,.3,2.);\n    vec3 body=section(x);\n    vec3 rest=vec3(x, body.x+(max(body.y,.11)+.04+layer)*cos(a), side*(max(body.z,.1)+.045+layer*1.3)*sin(a));\n    float f=smoothstep(0.,1.,uFold);\n    p=mix(p,rest,f);\n    p.z+=side*sin(f*3.14159)*.14;\n    n=normalize(mix(n,vec3(0.,cos(a),side*sin(a)),f));\n  } else if(part==5){\n    vec3 hip=vec3(").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].x.toFixed(3), ",").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].y.toFixed(3), ",").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].z.toFixed(3), "*side);\n    vec3 q=(p-hip)*mix(.55,1.,uLegs);\n    float a=mix(-1.45,uReach-uPitch,uLegs);\n    q.xy=turn(q.xy,a); n.xy=turn(n.xy,a);\n    p=hip+q;\n    // Standing, the feet sit under the weight and the joint bends backwards,\n    // further still as the bird settles into the landing.\n    vec2 ground=turn(vec2(-").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].under.toFixed(3), ",0.),-uPitch);\n    vec2 joint=turn(vec2(-(.035+max(uCrouch,0.)*.9),0.),-uPitch);\n    p.xy+=ground*shin*uGround+joint*sin(shin*3.14159)*uGround;\n  } else {\n    if(part==6){\n      vec3 root=vec3(-.75,.03,0.);\n      vec3 q=p-root;\n      q.xy=turn(q.xy,-uTail); n.xy=turn(n.xy,-uTail);\n      p=root+q;\n    }\n    // Head, beak and eyes turn together about the neck.\n    float w=smoothstep(.42,.74,aPos.x);\n    vec3 neck=vec3(.55,.15,0.);\n    vec3 q=p-neck;\n    q.xz=turn(q.xz,uHeadTurn*w); n.xz=turn(n.xz,uHeadTurn*w);\n    q.xy=turn(q.xy,uHeadNod*w); n.xy=turn(n.xy,uHeadNod*w);\n    p=neck+q;\n  }\n  if(part!=5){\n    vec2 hips=vec2(").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].x.toFixed(3), ",").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].y.toFixed(3), ");\n    p.xy=hips+turn(p.xy-hips,uLean);\n    n.xy=turn(n.xy,uLean);\n  }\n  vec4 world=uModel*vec4(p,1.);\n  // The body dips on its legs while the soles stay planted.\n  float planted=part==5?shin:0.;\n  world.y-=uCrouch*(1.-planted);\n  if(part==5) world.y-=side*").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].level.toFixed(3), "*uGround*shin;\n  vWorld=world.xyz;\n  vNormal=mat3(uModel)*n;\n  vColour=aColour; vUnder=aUnder; vUv=aUv; vData=aData;\n  vShadow=uLight*world;\n  gl_Position=uViewProj*world;\n}");
const FRAGMENT = "#version 300 es\nprecision highp float;\nin vec3 vNormal, vWorld, vColour, vUnder;\nin vec4 vShadow, vData;\nin vec2 vUv;\nuniform vec3 uEye, uSun;\nuniform highp sampler2DShadow uMap;\nout vec4 colour;\n\nfloat hash(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.55);}\nvec3 linear(vec3 c){return pow(c,vec3(2.2));}\n\nvoid main(){\n  int part=int(vData.x+.5);\n  bool vane=part==1||part==2||part==6;\n  float across=abs(vUv.x), along=vUv.y;\n  if(vane){\n    // Rounded tip and narrow quill, with a few splits between barbs.\n    float width=sqrt(clamp(1.-pow(abs(along*2.-1.02),2.6),0.,1.))*mix(.55,1.,smoothstep(0.,.3,along));\n    float split=step(.93,hash(vec2(floor((along-across*.3)*26.),vData.z*91.+sign(vUv.x))));\n    if(across>width-split*.3*smoothstep(.35,.8,across)) discard;\n  }\n  vec3 view=normalize(uEye-vWorld);\n  vec3 n=normalize(vNormal);\n  bool under=dot(n,view)<0.;\n  if(under) n=-n;\n  vec3 base=linear(under&&vane?vUnder:vColour);\n  float rough=1.;\n  if(vane){\n    float barbs=sin((along*1.3-across*.55)*(part==2?95.:48.)+vData.z*40.);\n    base*=.9+.13*barbs+.12*(vData.z-.5);\n    base*=mix(.62,1.12,smoothstep(0.,.55,along));\n    float quill=1.-smoothstep(.02,.09,across);\n    base=mix(base,base*.45+vec3(.04),quill*(part==2?.8:.35));\n    base*=1.-.3*smoothstep(.7,1.,across);\n  }\n  if(part==3) rough=.25;\n  if(part==4) rough=.06;\n\n  vec3 s=vShadow.xyz/vShadow.w*.5+.5;\n  float lit=0.;\n  for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++)\n    lit+=texture(uMap,vec3(s.xy+vec2(x,y)/900.,s.z-.004));\n  lit/=9.;\n\n  float sun=max(dot(n,uSun),0.);\n  float wrap=max(dot(n,uSun)*.5+.5,0.);\n  vec3 sky=mix(vec3(.34,.25,.17),vec3(.72,.8,.95),n.y*.5+.5);\n  vec3 light=vec3(2.35,2.05,1.68)*(sun*.8+wrap*wrap*.2)*mix(.25,1.,lit)+sky*.62;\n  vec3 result=base*light;\n\n  // Blue plumage shifts towards turquoise at glancing angles.\n  float rim=pow(1.-max(dot(n,view),0.),3.);\n  float blue=clamp((base.b-base.r)*4.,0.,1.);\n  result+=vec3(.01,.2,.28)*blue*vData.w*(rim+.35*pow(max(dot(n,normalize(uSun+view)),0.),10.))*mix(.4,1.,lit);\n  result+=vec3(.5,.42,.3)*rim*.12;\n  if(part==3||part==4){\n    float gloss=pow(max(dot(reflect(-view,n),uSun),0.),part==4?240.:40.);\n    result+=vec3(1.)*gloss*(part==4?3.:.5);\n    result+=vec3(.5,.55,.65)*rim*(part==4?.5:.15);\n  }\n  result=clamp((result*(2.51*result+.03))/(result*(2.43*result+.59)+.14),0.,1.);\n  colour=vec4(pow(result,vec3(1./2.2)),1.);\n}";
const DEPTH = "#version 300 es\nprecision highp float;\nin vec4 vData; in vec2 vUv;\nvoid main(){\n  int part=int(vData.x+.5);\n  if((part==1||part==2||part==6)&&abs(vUv.x)>sqrt(clamp(1.-pow(abs(vUv.y*2.-1.02),2.6),0.,1.))) discard;\n}";
const multiply = (a, b)=>Array.from({
        length: 16
    }, (_, i)=>{
        let sum = 0;
        for(let k = 0; k < 4; k += 1)sum += a[k * 4 + i % 4] * b[Math.floor(i / 4) * 4 + k];
        return sum;
    });
const rotate = (axis, angle)=>{
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    if (axis === 0) return [
        1,
        0,
        0,
        0,
        0,
        c,
        s,
        0,
        0,
        -s,
        c,
        0,
        0,
        0,
        0,
        1
    ];
    if (axis === 1) return [
        c,
        0,
        -s,
        0,
        0,
        1,
        0,
        0,
        s,
        0,
        c,
        0,
        0,
        0,
        0,
        1
    ];
    return [
        c,
        s,
        0,
        0,
        -s,
        c,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1
    ];
};
const translate = (x, y, z)=>[
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        x,
        y,
        z,
        1
    ];
const lookAt = (eye)=>{
    const length = Math.hypot(...eye);
    const [fx, fy, fz] = eye.map((v)=>v / length);
    const flat = Math.hypot(fx, fz);
    const [rx, rz] = [
        fz / flat,
        -fx / flat
    ];
    const [ux, uy, uz] = [
        fy * rz,
        fz * rx - fx * rz,
        -fy * rx
    ];
    return [
        rx,
        ux,
        fx,
        0,
        0,
        uy,
        fy,
        0,
        rz,
        uz,
        fz,
        0,
        0,
        0,
        -length,
        1
    ];
};
const SUN = [
    -0.55,
    0.68,
    0.48
].map(_c = (v)=>v / Math.hypot(0.55, 0.68, 0.48));
_c1 = SUN;
const EYE = [
    0,
    3.2,
    10
];
/** Half the height the camera sees, in model units. */ const VIEW = 2.55;
const MAP_SIZE = 1024;
function createBirdRenderer(canvas) {
    _s();
    const gl = canvas.getContext("webgl2", {
        antialias: true,
        alpha: true
    });
    if (!gl) return null;
    const compile = (vertex, fragment)=>{
        const program = gl.createProgram();
        for (const [type, source] of [
            [
                gl.VERTEX_SHADER,
                vertex
            ],
            [
                gl.FRAGMENT_SHADER,
                fragment
            ]
        ]){
            const shader = gl.createShader(type);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            gl.attachShader(program, shader);
        }
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            console.warn("Bird shader failed to link:", gl.getProgramInfoLog(program));
            return null;
        }
        return program;
    };
    const main = compile(VERTEX, FRAGMENT);
    const depth = compile(VERTEX, DEPTH);
    if (!main || !depth) return null;
    const mesh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildBird"])();
    const array = gl.createVertexArray();
    gl.bindVertexArray(array);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
    let offset = 0;
    [
        3,
        3,
        2,
        3,
        3,
        4
    ].forEach((size, location)=>{
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STRIDE"] * 4, offset * 4);
        offset += size;
    });
    const map = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, map);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, MAP_SIZE, MAP_SIZE);
    for (const [name, value] of [
        [
            gl.TEXTURE_MIN_FILTER,
            gl.LINEAR
        ],
        [
            gl.TEXTURE_MAG_FILTER,
            gl.LINEAR
        ],
        [
            gl.TEXTURE_WRAP_S,
            gl.CLAMP_TO_EDGE
        ],
        [
            gl.TEXTURE_WRAP_T,
            gl.CLAMP_TO_EDGE
        ],
        [
            gl.TEXTURE_COMPARE_MODE,
            gl.COMPARE_REF_TO_TEXTURE
        ]
    ]){
        gl.texParameteri(gl.TEXTURE_2D, name, value);
    }
    const framebuffer = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, map, 0);
    // Orthographic view from the sun, wide enough for both wings.
    const reach = 2.8;
    const light = multiply([
        1 / reach,
        0,
        0,
        0,
        0,
        1 / reach,
        0,
        0,
        0,
        0,
        -1 / reach,
        0,
        0,
        0,
        0,
        1
    ], lookAt(SUN.map((v)=>v * 4)));
    light[14] = 0;
    // Perspective with a long lens, so the far wing is visibly smaller.
    const focal = Math.hypot(...EYE) / VIEW;
    const [near, far] = [
        4,
        18
    ];
    const projection = [
        focal,
        0,
        0,
        0,
        0,
        focal,
        0,
        0,
        0,
        0,
        (far + near) / (near - far),
        -1,
        0,
        0,
        2 * far * near / (near - far),
        0
    ];
    const viewProjection = multiply(projection, lookAt(EYE));
    const uniform = (program, name)=>gl.getUniformLocation(program, name);
    const uniforms = [
        depth,
        main
    ].map((program)=>({
            program,
            model: uniform(program, "uModel"),
            viewProjection: uniform(program, "uViewProj"),
            light: uniform(program, "uLight"),
            phase: uniform(program, "uPhase"),
            power: uniform(program, "uPower"),
            joints: [
                "uPitch",
                "uFold",
                "uLegs",
                "uReach",
                "uHeadTurn",
                "uHeadNod",
                "uTail",
                "uCrouch",
                "uGround",
                "uLean"
            ].map((name)=>uniform(program, name))
        }));
    gl.useProgram(main);
    gl.uniform3fv(uniform(main, "uEye"), EYE);
    gl.uniform3fv(uniform(main, "uSun"), SUN);
    gl.uniform1i(uniform(main, "uMap"), 0);
    gl.enable(gl.DEPTH_TEST);
    // The point between the soles when standing: the pivot for every pose.
    const c = Math.cos(PERCH_PITCH);
    const s = Math.sin(PERCH_PITCH);
    const sole = (forward, drop)=>[
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].x + forward * c - drop * s,
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].y - forward * s - drop * c,
            0
        ];
    const flying = sole(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].forward, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].drop);
    const standing = sole(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].forward - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].under, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].drop + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HIP"].pad);
    return {
        render (pose) {
            var _s = __turbopack_context__.k.signature();
            // The body lifts on the downstroke and settles on the upstroke.
            // Once standing, wingbeats no longer lift the feet off the perch.
            const bob = 0.09 * Math.sin(pose.phase + 0.6) * pose.power * (1 - pose.ground);
            const foot = flying.map((value, i)=>value + (standing[i] - value) * pose.ground);
            const model = [
                translate(0, bob, 0),
                rotate(1, pose.yaw),
                rotate(2, pose.pitch),
                rotate(0, pose.roll),
                translate(-foot[0], -foot[1], -foot[2])
            ].reduce(multiply);
            const count = mesh.length / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$model$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STRIDE"];
            uniforms.forEach(_s((u, pass)=>{
                _s();
                gl.bindFramebuffer(gl.FRAMEBUFFER, pass === 0 ? framebuffer : null);
                const size = pass === 0 ? [
                    MAP_SIZE,
                    MAP_SIZE
                ] : [
                    canvas.width,
                    canvas.height
                ];
                gl.viewport(0, 0, size[0], size[1]);
                gl.clearColor(0, 0, 0, 0);
                gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
                gl.useProgram(u.program);
                // The map may not be bound for reading while it is being written.
                gl.bindTexture(gl.TEXTURE_2D, pass === 0 ? null : map);
                gl.uniformMatrix4fv(u.model, false, model);
                gl.uniformMatrix4fv(u.viewProjection, false, pass === 0 ? light : viewProjection);
                gl.uniformMatrix4fv(u.light, false, light);
                gl.uniform1f(u.phase, pose.phase);
                gl.uniform1f(u.power, pose.power);
                [
                    pose.pitch,
                    pose.fold,
                    pose.legs,
                    pose.reach,
                    pose.headTurn,
                    pose.headNod,
                    pose.tail,
                    pose.crouch,
                    pose.ground,
                    pose.lean
                ].forEach((value, index)=>gl.uniform1f(u.joints[index], value));
                gl.drawArrays(gl.TRIANGLES, 0, count);
            }, "ZdQBZ3rq7bWAAMQq6hlVCmYF0jM=", false, function() {
                return [
                    gl.useProgram
                ];
            }));
        },
        dispose () {
            gl.deleteBuffer(buffer);
            gl.deleteVertexArray(array);
            gl.deleteTexture(map);
            gl.deleteFramebuffer(framebuffer);
            gl.deleteProgram(main);
            gl.deleteProgram(depth);
        }
    };
}
_s(createBirdRenderer, "ZdQBZ3rq7bWAAMQq6hlVCmYF0jM=", true);
var _c, _c1;
__turbopack_context__.k.register(_c, "SUN$[-0.55, 0.68, 0.48].map");
__turbopack_context__.k.register(_c1, "SUN");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/about-bird.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AboutBird",
    ()=>AboutBird
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$renderer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/about-bird-renderer.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
/** Wing beats per second, in radians. */ const BEAT = Math.PI * 2 * 2.6;
/** Seconds before the bird appears, and how long the approach takes. */ const DELAY = 1.2;
const APPROACH = 3.4;
/** Where the head looks while perched: turn and nod, held for a few beats. */ const GLANCES = [
    [
        0,
        0
    ],
    [
        0.55,
        0.05
    ],
    [
        0.5,
        -0.12
    ],
    [
        -0.1,
        0
    ],
    [
        -0.6,
        0.1
    ],
    [
        0.15,
        -0.22
    ],
    [
        0.75,
        0
    ],
    [
        0,
        0.08
    ]
];
const GLANCE_SECONDS = 1.7;
const mix = (a, b, t)=>a + (b - a) * t;
/** 0 to 1 with soft ends, as the value runs from `from` to `to`. */ const ramp = (from, to, value)=>{
    const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
    return t * t * (3 - 2 * t);
};
const bezier = (t, a, b, c, d)=>{
    const u = 1 - t;
    return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};
function AboutBird(param) {
    let { className = "" } = param;
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const flightRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const shadowRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AboutBird.useEffect": ()=>{
            const root = rootRef.current;
            const flight = flightRef.current;
            const shadow = shadowRef.current;
            const canvas = canvasRef.current;
            if (!root || !flight || !shadow || !canvas) return;
            const renderer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$renderer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createBirdRenderer"])(canvas);
            if (!renderer) return;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const state = {
                scroll: 0
            };
            // Reduced motion shows the bird already settled.
            let time = still ? DELAY + APPROACH + 2 : 0;
            let phase = 1.1;
            let headTurn = 0;
            let headNod = -0.3;
            let visible = false;
            /** Everything about the bird at this moment, from the clock and the scroll. */ const choreograph = {
                "AboutBird.useEffect.choreograph": ()=>{
                    const flown = Math.max(0, time - DELAY);
                    const approach = Math.min(1, flown / APPROACH);
                    const perched = flown - APPROACH;
                    // Braking: smooth deceleration right into the STUDIO text.
                    const along = 1 - Math.pow(1 - approach, 2.05);
                    const flare = ramp(0.52, 0.78, approach) * (1 - ramp(0.82, 0.96, approach));
                    const settled = ramp(0.78, 0.96, approach);
                    const align = ramp(0.52, 0.92, approach);
                    const away = ramp(0.08, 0.6, state.scroll);
                    const airborne = ramp(0, 0.16, away);
                    const resting = settled * (1 - airborne);
                    const grounded = ramp(0.7, 0.94, approach) * (1 - airborne);
                    // Smooth wing fold shortly after touchdown, then a subtle tuck.
                    const shuffle = 0.035 * Math.sin(Math.PI * ramp(1.15, 1.6, perched));
                    const fold = (ramp(0.12, 0.95, perched) - shuffle) * (1 - airborne);
                    const power = Math.max((1 + flare * 0.12) * (1 - ramp(0, 0.32, perched)), airborne);
                    // Soft single-cushion knee bend to absorb landing impact without rocking.
                    const impact = perched > 0 ? Math.exp(-perched * 5.5) * Math.sin(perched * 6.0) : 0;
                    // A tail flick now and then, to keep its balance.
                    const flick = Math.pow(Math.max(0, Math.sin(time * 1.35)), 24);
                    const cruise = mix(0.08, -0.04, ramp(0.22, 0.52, approach));
                    // Monotonic pitch-up directly to PERCH_PITCH (no backside overshoot).
                    const approachPitch = mix(cruise, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2d$renderer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PERCH_PITCH"], align);
                    const sway = resting * ramp(0.25, 1.4, perched);
                    return {
                        approach,
                        along,
                        away,
                        flare,
                        resting,
                        beat: (1 + flare * 0.25) * power,
                        pose: {
                            phase,
                            power: still ? 0 : power,
                            yaw: mix(mix(-2.8, -2.4, align), -2.85, away),
                            pitch: mix(approachPitch, 0.3, airborne),
                            roll: mix(mix(-0.12, 0, align), -0.2, away),
                            fold,
                            legs: ramp(0.42, 0.76, approach) * (1 - ramp(0.1, 0.35, away)),
                            reach: flare * 0.2,
                            headTurn: headTurn * resting,
                            headNod,
                            tail: mix(mix(0, -0.12, flare), 0.16 + flick * 0.16, resting * settled),
                            // Subtle leg bend on impact, then gentle breathing at rest.
                            crouch: (0.055 * impact + (1 + Math.sin(time * 2.3)) * 0.004 * sway) * (1 - airborne),
                            ground: grounded,
                            lean: (Math.sin(time * 1.3) * 0.018 + Math.sin(time * 2.9) * 0.007) * sway - impact * 0.03
                        }
                    };
                }
            }["AboutBird.useEffect.choreograph"];
            const draw = {
                "AboutBird.useEffect.draw": ()=>{
                    const now = choreograph();
                    const width = window.innerWidth;
                    const height = window.innerHeight;
                    const coming = 1 - now.along;
                    // In from the upper right on a falling curve; out to the upper left.
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(flight, {
                        x: bezier(now.along, 0.42, 0.24, 0.035, 0) * width - Math.pow(now.away, 1.5) * width * 0.44,
                        y: bezier(now.along, -0.12, -0.14, -0.06, 0) * height - now.away * height * 0.12,
                        scale: 1 + coming * 0.16 + now.away * 0.2,
                        autoAlpha: still ? 1 : ramp(0, 0.1, now.approach)
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(shadow, {
                        opacity: now.resting,
                        scale: 0.6 + now.resting * 0.4
                    });
                    renderer.render(now.pose);
                    return now;
                }
            }["AboutBird.useEffect.draw"];
            const tick = {
                "AboutBird.useEffect.tick": (_time, delta)=>{
                    if (!visible) return;
                    const seconds = Math.min(delta, 50) / 1000;
                    time += seconds;
                    const now = draw();
                    phase += seconds * BEAT * now.beat;
                    // Birds move their heads in quick snaps, then hold still.
                    const perched = time - DELAY - APPROACH - 1;
                    const glance = GLANCES[perched < 0 ? 0 : Math.floor(perched / GLANCE_SECONDS) % GLANCES.length];
                    const snap = 1 - Math.exp(-seconds * 16);
                    // Scrolling catches its eye before it leaves.
                    headTurn += (glance[0] + Math.min(1, state.scroll * 8) * 0.4 - headTurn) * snap;
                    // Level the head against the angle of the body.
                    headNod += (-now.pose.pitch * 0.62 + glance[1] * now.resting - headNod) * snap;
                }
            }["AboutBird.useEffect.tick"];
            const resize = new ResizeObserver({
                "AboutBird.useEffect": ()=>{
                    // Drawn above screen resolution, which smooths the feather edges.
                    const ratio = Math.min(window.devicePixelRatio * 1.5, 2.5);
                    const size = Math.round(root.clientWidth * ratio);
                    if (size && canvas.width !== size) {
                        canvas.width = size;
                        canvas.height = size;
                        draw();
                    }
                }
            }["AboutBird.useEffect"]);
            resize.observe(root);
            const onScreen = new IntersectionObserver({
                "AboutBird.useEffect": (param)=>{
                    let [entry] = param;
                    visible = Boolean(entry === null || entry === void 0 ? void 0 : entry.isIntersecting);
                }
            }["AboutBird.useEffect"], {
                rootMargin: "20% 0px"
            });
            onScreen.observe(flight);
            const context = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "AboutBird.useEffect.context": ()=>{
                    if (still) return;
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(state, {
                        scroll: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: root.closest("section"),
                            start: "top top",
                            end: "bottom top",
                            scrub: 0.8
                        }
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.add(tick);
                }
            }["AboutBird.useEffect.context"]);
            return ({
                "AboutBird.useEffect": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.remove(tick);
                    context.revert();
                    resize.disconnect();
                    onScreen.disconnect();
                    renderer.dispose();
                }
            })["AboutBird.useEffect"];
        }
    }["AboutBird.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        "aria-hidden": "true",
        className: "pointer-events-none aspect-square ".concat(className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                ref: shadowRef,
                className: "absolute left-[44.5%] top-[49.2%] h-[2.2%] w-[12%] rounded-[50%] bg-[#4a3514]/55 opacity-0 blur-[2px]"
            }, void 0, false, {
                fileName: "[project]/src/components/studio/about-bird.tsx",
                lineNumber: 202,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: flightRef,
                className: "relative h-full w-full",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                    ref: canvasRef,
                    className: "block h-full w-full drop-shadow-[0_8px_8px_rgba(50,38,20,0.22)]"
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/about-bird.tsx",
                    lineNumber: 208,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/studio/about-bird.tsx",
                lineNumber: 206,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/about-bird.tsx",
        lineNumber: 200,
        columnNumber: 5
    }, this);
}
_s(AboutBird, "gMe586vOUZgwLokuqbsXBUvpgZY=");
_c = AboutBird;
var _c;
__turbopack_context__.k.register(_c, "AboutBird");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/about-sequence.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** The ring sculpture, rendered from 40 angles between -40° and +40°. */ __turbopack_context__.s([
    "RING_FRAMES",
    ()=>RING_FRAMES,
    "createSequence",
    ()=>createSequence,
    "ringFrame",
    ()=>ringFrame
]);
const RING_FRAMES = 40;
const ringFrame = (index)=>"/about/ring/".concat(String(index).padStart(2, "0"), ".webp");
function createSequence(canvas, step) {
    const context = canvas.getContext("2d");
    const images = [];
    let wanted = 0;
    let drawn = -1;
    let requested = false;
    let disposed = false;
    const draw = ()=>{
        if (disposed || !context) return;
        for(let offset = 0; offset < RING_FRAMES; offset += 1){
            for (const index of [
                wanted - offset,
                wanted + offset
            ]){
                const image = images[index];
                if (!(image === null || image === void 0 ? void 0 : image.complete) || !image.naturalWidth) continue;
                if (index !== drawn) {
                    context.clearRect(0, 0, canvas.width, canvas.height);
                    context.drawImage(image, 0, 0, canvas.width, canvas.height);
                    drawn = index;
                    canvas.dataset.frame = String(index);
                }
                return;
            }
        }
    };
    return {
        load () {
            if (requested) return;
            requested = true;
            for(let index = 0; index < RING_FRAMES; index += 1){
                if (index % step !== 0 && index !== RING_FRAMES - 1) continue;
                const image = new window.Image();
                image.decoding = "async";
                image.onload = draw;
                image.src = ringFrame(index);
                images[index] = image;
            }
        },
        seek (progress) {
            wanted = Math.round(Math.min(1, Math.max(0, progress)) * (RING_FRAMES - 1));
            draw();
        },
        dispose () {
            disposed = true;
        }
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/about-craft.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AboutCraft",
    ()=>AboutCraft
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$sequence$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/about-sequence.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : "TURBOPACK unreachable";
const WORD = "CRAFT";
/** Paper grain, generated by the browser so there is no file to download. */ const GRAIN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .3 0 0 0 0 .22 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
const CARDS = [
    {
        // Behind the sculpture: small, soft and slow.
        src: "/collage/c-wall.webp",
        alt: "Interface and identity studies pinned to a wall",
        className: "z-0 left-[7%] top-[46svh] w-[13vw] blur-[1px] stacked:left-[3%] stacked:top-[14svh] stacked:w-[27vw] short:hidden",
        from: 0.18,
        to: -0.14,
        tilt: [
            -7,
            -2
        ]
    },
    {
        src: "/collage/c-swatch.webp",
        alt: "Colour swatches and material samples",
        className: "z-[4] right-[5%] top-[52svh] w-[16vw] stacked:right-[3%] stacked:top-[68svh] stacked:w-[34vw]",
        from: 0.42,
        to: -0.14,
        tilt: [
            9,
            -3
        ]
    },
    {
        src: "/collage/c-cards.webp",
        alt: "A payment card and a campaign poster",
        className: "z-[4] left-[21%] top-[70svh] w-[10vw] stacked:hidden",
        from: 0.7,
        to: -0.28,
        tilt: [
            -12,
            4
        ]
    }
];
function AboutCraft() {
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    useIsomorphicLayoutEffect({
        "AboutCraft.useIsomorphicLayoutEffect": ()=>{
            const root = rootRef.current;
            const canvas = canvasRef.current;
            if (!root || !canvas) return;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const media = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].matchMedia(rootRef);
            media.add({
                wide: "(min-width: 768px)",
                motion: "(prefers-reduced-motion: no-preference)",
                any: "(min-width: 1px)"
            }, {
                "AboutCraft.useIsomorphicLayoutEffect": (context)=>{
                    const { wide, motion } = context.conditions;
                    if (!motion) return;
                    // Phones load every other frame.
                    const sequence = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$sequence$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSequence"])(canvas, wide ? 1 : 2);
                    const loader = new IntersectionObserver({
                        "AboutCraft.useIsomorphicLayoutEffect": (param)=>{
                            let [entry] = param;
                            if (entry === null || entry === void 0 ? void 0 : entry.isIntersecting) sequence.load();
                        }
                    }["AboutCraft.useIsomorphicLayoutEffect"], {
                        rootMargin: "150% 0px"
                    });
                    loader.observe(root);
                    sequence.seek(0);
                    /* Reveal as the scene arrives. */ const arrive = {
                        trigger: root,
                        start: "top 65%"
                    };
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from("[data-craft-letter]", {
                        yPercent: 108,
                        duration: 1.1,
                        stagger: 0.07,
                        ease: "power4.out",
                        scrollTrigger: arrive
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from("[data-craft-reveal]", {
                        scale: 0.8,
                        y: 110,
                        autoAlpha: 0,
                        duration: 1.3,
                        delay: 0.15,
                        ease: "power3.out",
                        scrollTrigger: arrive
                    });
                    /* One scrubbed timeline drives every layer at its own speed. */ const type = {
                        "AboutCraft.useIsomorphicLayoutEffect.type": ()=>parseFloat(getComputedStyle(root.querySelector("[data-craft-word]")).fontSize)
                    }["AboutCraft.useIsomorphicLayoutEffect.type"];
                    const turn = {
                        progress: 0
                    };
                    const timeline = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                        defaults: {
                            ease: "none",
                            duration: 1
                        },
                        scrollTrigger: {
                            trigger: root,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 0.6,
                            invalidateOnRefresh: true
                        }
                    });
                    timeline// The word travels at about 0.7x the sculpture, so the stone climbs over it.
                    .to("[data-craft-word]", {
                        y: {
                            "AboutCraft.useIsomorphicLayoutEffect": ()=>-type() * 0.36
                        }["AboutCraft.useIsomorphicLayoutEffect"]
                    }, 0).to("[data-craft-object]", {
                        y: {
                            "AboutCraft.useIsomorphicLayoutEffect": ()=>-type() * 0.52
                        }["AboutCraft.useIsomorphicLayoutEffect"]
                    }, 0).fromTo("[data-craft-object]", {
                        scale: 0.94,
                        rotation: -2.5
                    }, {
                        scale: 1.04,
                        rotation: 2
                    }, 0).to(turn, {
                        progress: 1,
                        onUpdate: {
                            "AboutCraft.useIsomorphicLayoutEffect": ()=>sequence.seek(turn.progress)
                        }["AboutCraft.useIsomorphicLayoutEffect"]
                    }, 0).fromTo("[data-craft-shade]", {
                        yPercent: -4,
                        scale: 1.05
                    }, {
                        yPercent: 6,
                        scale: 1.16
                    }, 0).fromTo("[data-craft-copy]", {
                        y: 40,
                        autoAlpha: 0
                    }, {
                        y: 0,
                        autoAlpha: 1,
                        duration: 0.22,
                        ease: "power2.out"
                    }, 0.08);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-craft-card]").forEach({
                        "AboutCraft.useIsomorphicLayoutEffect": (card)=>{
                            const { from, to, tiltFrom, tiltTo } = card.dataset;
                            timeline.fromTo(card, {
                                y: {
                                    "AboutCraft.useIsomorphicLayoutEffect": ()=>window.innerHeight * Number(from)
                                }["AboutCraft.useIsomorphicLayoutEffect"],
                                rotation: Number(tiltFrom),
                                scale: 0.9
                            }, {
                                y: {
                                    "AboutCraft.useIsomorphicLayoutEffect": ()=>window.innerHeight * Number(to)
                                }["AboutCraft.useIsomorphicLayoutEffect"],
                                rotation: Number(tiltTo),
                                scale: 1.05
                            }, 0);
                        }
                    }["AboutCraft.useIsomorphicLayoutEffect"]);
                    // The out-of-focus foreground moves fastest of all.
                    timeline.fromTo("[data-craft-near='a']", {
                        y: {
                            "AboutCraft.useIsomorphicLayoutEffect": ()=>window.innerHeight * 0.5
                        }["AboutCraft.useIsomorphicLayoutEffect"],
                        rotation: -20
                    }, {
                        y: {
                            "AboutCraft.useIsomorphicLayoutEffect": ()=>window.innerHeight * -0.75
                        }["AboutCraft.useIsomorphicLayoutEffect"],
                        rotation: 25
                    }, 0).fromTo("[data-craft-near='b']", {
                        y: {
                            "AboutCraft.useIsomorphicLayoutEffect": ()=>window.innerHeight * 0.85
                        }["AboutCraft.useIsomorphicLayoutEffect"]
                    }, {
                        y: {
                            "AboutCraft.useIsomorphicLayoutEffect": ()=>window.innerHeight * -0.55
                        }["AboutCraft.useIsomorphicLayoutEffect"]
                    }, 0);
                    return ({
                        "AboutCraft.useIsomorphicLayoutEffect": ()=>{
                            loader.disconnect();
                            sequence.dispose();
                        }
                    })["AboutCraft.useIsomorphicLayoutEffect"];
                }
            }["AboutCraft.useIsomorphicLayoutEffect"]);
            return ({
                "AboutCraft.useIsomorphicLayoutEffect": ()=>media.revert()
            })["AboutCraft.useIsomorphicLayoutEffect"];
        }
    }["AboutCraft.useIsomorphicLayoutEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: rootRef,
        "aria-labelledby": "craft-title",
        className: "relative h-[280svh] motion-reduce:h-svh motion-reduce:min-h-[36rem]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "sticky top-0 h-svh overflow-hidden motion-reduce:min-h-[36rem] [--box:min(50vw,84svh)] [--type:min(26vw,44svh)] stacked:[--box:104vw] stacked:[--type:31vw]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "aria-hidden": "true",
                    className: "pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply [mask-image:linear-gradient(transparent,#000_30%,#000_70%,transparent)]",
                    style: {
                        backgroundImage: GRAIN
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/about-craft.tsx",
                    lineNumber: 177,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-craft-shade": true,
                    "aria-hidden": "true",
                    className: "pointer-events-none absolute inset-0 -scale-x-100 opacity-60 [mask-image:linear-gradient(transparent,#000_20%,#000_75%,transparent)]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        src: "/about/shadow-canopy.webp",
                        alt: "",
                        fill: true,
                        sizes: "100vw",
                        className: "object-cover object-top"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/about-craft.tsx",
                        lineNumber: 183,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/about-craft.tsx",
                    lineNumber: 178,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    id: "craft-title",
                    className: "sr-only",
                    children: "Craft: how we make things"
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/about-craft.tsx",
                    lineNumber: 186,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    "data-craft-word": true,
                    "aria-hidden": "true",
                    className: "absolute inset-x-0 top-[calc(22svh-var(--type)*0.16)] z-[1] flex justify-center text-[length:var(--type)] font-extrabold leading-none tracking-[-0.06em]",
                    children: Array.from(WORD, (letter, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "inline-block overflow-hidden px-[0.03em] -mx-[0.03em]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "data-craft-letter": true,
                                className: "inline-block",
                                children: letter
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/about-craft.tsx",
                                lineNumber: 196,
                                columnNumber: 15
                            }, this)
                        }, index, false, {
                            fileName: "[project]/src/components/studio/about-craft.tsx",
                            lineNumber: 195,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/about-craft.tsx",
                    lineNumber: 189,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "pointer-events-none absolute left-1/2 top-[calc(22svh+var(--type)*0.59-var(--box)*0.056)] z-[3] aspect-square w-[var(--box)] -translate-x-1/2",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-craft-object": true,
                        className: "h-full w-full origin-top",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-craft-reveal": true,
                            className: "relative h-full w-full",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$sequence$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ringFrame"])(20),
                                    alt: "A porous stone ring standing on a floating piece of mossy ground, with a chrome sphere inside",
                                    fill: true,
                                    unoptimized: true,
                                    sizes: "(orientation: portrait) 104vw, 50vw",
                                    className: "object-contain [div:has(>canvas[data-frame])>&]:opacity-0"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/about-craft.tsx",
                                    lineNumber: 207,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                                    ref: canvasRef,
                                    width: 900,
                                    height: 900,
                                    "aria-hidden": "true",
                                    className: "absolute inset-0 h-full w-full"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/about-craft.tsx",
                                    lineNumber: 215,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/about-craft.tsx",
                            lineNumber: 206,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/about-craft.tsx",
                        lineNumber: 205,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/about-craft.tsx",
                    lineNumber: 204,
                    columnNumber: 9
                }, this),
                CARDS.map((card)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                        "data-craft-card": true,
                        "data-from": card.from,
                        "data-to": card.to,
                        "data-tilt-from": card.tilt[0],
                        "data-tilt-to": card.tilt[1],
                        className: "absolute aspect-[4/5] rounded-[6px] bg-[#E5DED4] p-[6px] shadow-[0_30px_50px_-28px_rgba(60,45,20,0.55)] ".concat(card.className),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "relative block h-full w-full overflow-hidden rounded-[3px]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                src: card.src,
                                alt: card.alt,
                                fill: true,
                                sizes: "(orientation: portrait) 40vw, 18vw",
                                className: "object-cover"
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/about-craft.tsx",
                                lineNumber: 231,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/about-craft.tsx",
                            lineNumber: 230,
                            columnNumber: 13
                        }, this)
                    }, card.src, false, {
                        fileName: "[project]/src/components/studio/about-craft.tsx",
                        lineNumber: 221,
                        columnNumber: 11
                    }, this)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-craft-near": "a",
                    "aria-hidden": "true",
                    className: "pointer-events-none absolute left-[-2%] top-[52svh] z-[5] aspect-square w-[9vw] blur-[5px] motion-reduce:hidden stacked:w-[20vw]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        src: "/objects/orb.webp",
                        alt: "",
                        fill: true,
                        sizes: "20vw",
                        className: "object-contain"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/about-craft.tsx",
                        lineNumber: 237,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/about-craft.tsx",
                    lineNumber: 236,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-craft-near": "b",
                    "aria-hidden": "true",
                    className: "pointer-events-none absolute right-[9%] top-[30svh] z-[5] aspect-square w-[6vw] blur-[3px] motion-reduce:hidden stacked:w-[14vw]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        src: "/objects/chrome.webp",
                        alt: "",
                        fill: true,
                        sizes: "14vw",
                        className: "object-contain"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/about-craft.tsx",
                        lineNumber: 240,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/studio/about-craft.tsx",
                    lineNumber: 239,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-craft-copy": true,
                    className: "absolute bottom-[4svh] left-[1.9vw] z-[6] w-[16rem] min-[1920px]:w-[16vw] stacked:inset-x-4 stacked:w-auto stacked:max-w-[17rem]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[clamp(1.15rem,1.35vw,1.7rem)] leading-[1.15] tracking-[-0.015em]",
                            children: [
                                "Shaped by hand,",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/src/components/studio/about-craft.tsx",
                                    lineNumber: 246,
                                    columnNumber: 13
                                }, this),
                                "finished in code."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/about-craft.tsx",
                            lineNumber: 244,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/work",
                            className: "mt-3 flex min-h-11 items-center gap-1 border-t border-[#171717]/20 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]",
                            children: [
                                "See what that looks like",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                    className: "h-3 w-3",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/about-craft.tsx",
                                    lineNumber: 254,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/about-craft.tsx",
                            lineNumber: 249,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/about-craft.tsx",
                    lineNumber: 243,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/studio/about-craft.tsx",
            lineNumber: 174,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/studio/about-craft.tsx",
        lineNumber: 169,
        columnNumber: 5
    }, this);
}
_s(AboutCraft, "CUhRqSAQMWOfuSUv+CH4zERNpC8=", false, function() {
    return [
        useIsomorphicLayoutEffect
    ];
});
_c = AboutCraft;
var _c;
__turbopack_context__.k.register(_c, "AboutCraft");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/about-reel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AboutReel",
    ()=>AboutReel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/about-data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const FRAME_MS = 3000;
function AboutReel(param) {
    let { className = "" } = param;
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [frame, setFrame] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AboutReel.useEffect": ()=>{
            const node = ref.current;
            if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let timer = 0;
            const observer = new IntersectionObserver({
                "AboutReel.useEffect": (param)=>{
                    let [entry] = param;
                    window.clearInterval(timer);
                    if (entry === null || entry === void 0 ? void 0 : entry.isIntersecting) {
                        timer = window.setInterval({
                            "AboutReel.useEffect": ()=>setFrame({
                                    "AboutReel.useEffect": (value)=>(value + 1) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["REEL"].frames.length
                                }["AboutReel.useEffect"])
                        }["AboutReel.useEffect"], FRAME_MS);
                    }
                }
            }["AboutReel.useEffect"]);
            observer.observe(node);
            return ({
                "AboutReel.useEffect": ()=>{
                    window.clearInterval(timer);
                    observer.disconnect();
                }
            })["AboutReel.useEffect"];
        }
    }["AboutReel.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        ref: ref,
        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["REEL"].cta.href,
        "data-about-card": true,
        className: "group block aspect-[10/7] overflow-hidden rounded-[9px] bg-[#2A2B30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EC] ".concat(className),
        children: [
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["REEL"].frames.map((src, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    src: src,
                    alt: "",
                    fill: true,
                    sizes: "(max-width: 639px) 92vw, 320px",
                    className: "object-cover transition-[opacity,transform] ease-out [transition-duration:900ms,3900ms] motion-reduce:transition-none ".concat(index === frame ? "scale-110 opacity-100" : "scale-100 opacity-0")
                }, src, false, {
                    fileName: "[project]/src/components/studio/about-reel.tsx",
                    lineNumber: 46,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute inset-0 bg-[#1B1C24]/45"
            }, void 0, false, {
                fileName: "[project]/src/components/studio/about-reel.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute inset-x-[7%] top-[9%] text-[clamp(0.85rem,0.95vw,1.15rem)] leading-snug text-white",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["REEL"].caption
            }, void 0, false, {
                fileName: "[project]/src/components/studio/about-reel.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute bottom-[10%] left-[7%] flex items-center text-[#171717]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "grid h-9 w-9 place-items-center rounded-[13px] bg-white",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                            className: "h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/about-reel.tsx",
                            lineNumber: 64,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/about-reel.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "-mx-px h-3 w-1.5 bg-white"
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/about-reel.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex h-9 items-center rounded-[13px] bg-white px-4 text-[11px] font-semibold uppercase",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["REEL"].cta.label
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/about-reel.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/about-reel.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/about-reel.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_s(AboutReel, "CGZjFamS8BaaBFXo7KUCMJIKEKs=");
_c = AboutReel;
var _c;
__turbopack_context__.k.register(_c, "AboutReel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/about.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StudioAbout",
    ()=>StudioAbout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-down.js [app-client] (ecmascript) <export default as ArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/about-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/about-bird.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$craft$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/about-craft.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$reel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/about-reel.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : "TURBOPACK unreachable";
/**
 * Sizes shared by the hero layers. --art is the sculpture's width, --type the
 * wordmark size and --apex where the top of the sculpture sits.
 */ const HERO_VARS = "[--art:min(78vw,150svh)] [--type:min(13.2vw,26svh)] [--apex:calc(42svh-64px)] stacked:[--art:148vw] stacked:[--type:21vw] stacked:[--apex:calc(36svh-64px)] stacked:sm:[--art:112vw] stacked:sm:[--type:19vw]";
function StudioAbout() {
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    useIsomorphicLayoutEffect({
        "StudioAbout.useIsomorphicLayoutEffect": ()=>{
            const root = rootRef.current;
            if (!root) return;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const media = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].matchMedia(rootRef);
            let cancelled = false;
            media.add({
                wide: "(min-width: 1101px) and (min-height: 501px), (orientation: landscape) and (min-width: 640px) and (min-height: 501px)",
                motion: "(prefers-reduced-motion: no-preference)",
                any: "(min-width: 1px)"
            }, {
                "StudioAbout.useIsomorphicLayoutEffect": (context)=>{
                    const { wide, motion } = context.conditions;
                    if (!motion) return;
                    /* Entrance: backdrop, sculpture rising, wordmark, then the details. */ const intro = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                        paused: true,
                        defaults: {
                            ease: "power3.out"
                        }
                    }).from("[data-canopy]", {
                        autoAlpha: 0,
                        duration: 1.2,
                        ease: "none"
                    }, 0).from("[data-sculpture]", {
                        y: 100,
                        autoAlpha: 0,
                        duration: 1.1
                    }, 0.15).from("[data-wordmark]", {
                        scale: 0.91,
                        autoAlpha: 0,
                        duration: 0.8
                    }, 0.5).from("[data-about-tagline]", {
                        y: 18,
                        autoAlpha: 0,
                        duration: 0.6
                    }, 0.9).from("[data-about-card]", {
                        y: 60,
                        autoAlpha: 0,
                        duration: 0.7
                    }, 1.05);
                    const sway = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to("[data-canopy] img", {
                        xPercent: 2.5,
                        yPercent: 1.5,
                        rotation: 0.8,
                        duration: 7,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut"
                    });
                    /* Start once the sculpture can be painted, so it never pops in late. */ const art = root.querySelector("[data-sculpture] img");
                    const ready = art ? art.decode().catch({
                        "StudioAbout.useIsomorphicLayoutEffect": ()=>undefined
                    }["StudioAbout.useIsomorphicLayoutEffect"]) : Promise.resolve();
                    const timeout = new Promise({
                        "StudioAbout.useIsomorphicLayoutEffect": (resolve)=>window.setTimeout(resolve, 1800)
                    }["StudioAbout.useIsomorphicLayoutEffect"]);
                    void Promise.race([
                        ready,
                        timeout
                    ]).then({
                        "StudioAbout.useIsomorphicLayoutEffect": ()=>{
                            if (!cancelled) intro.play();
                        }
                    }["StudioAbout.useIsomorphicLayoutEffect"]);
                    /* Nothing loops while the hero is out of view. */ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                        trigger: "[data-about-hero]",
                        start: "top bottom",
                        end: "bottom top",
                        onToggle: {
                            "StudioAbout.useIsomorphicLayoutEffect": (param)=>{
                                let { isActive } = param;
                                sway.paused(!isActive);
                            }
                        }["StudioAbout.useIsomorphicLayoutEffect"]
                    });
                    /* Layered scroll: the tagline travels faster than the sculpture. */ const heroScroll = {
                        trigger: "[data-about-hero]",
                        start: "top top",
                        end: "bottom top",
                        scrub: true
                    };
                    if (wide) {
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to("[data-about-tagline-layer]", {
                            y: {
                                "StudioAbout.useIsomorphicLayoutEffect": ()=>-window.innerHeight * 0.45
                            }["StudioAbout.useIsomorphicLayoutEffect"],
                            ease: "none",
                            scrollTrigger: {
                                ...heroScroll,
                                invalidateOnRefresh: true
                            }
                        });
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to("[data-about-card-layer]", {
                            y: -40,
                            ease: "none",
                            scrollTrigger: heroScroll
                        });
                    }
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to("[data-canopy]", {
                        opacity: 0,
                        yPercent: 12,
                        ease: "none",
                        scrollTrigger: heroScroll
                    });
                    /* Palm shadows take over as the statement arrives. */ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo("[data-fronds]", {
                        opacity: 0,
                        scale: 1.08
                    }, {
                        opacity: 1,
                        scale: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: "[data-story]",
                            start: "top 85%",
                            end: "top top",
                            scrub: true
                        }
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from("[data-statement-line]", {
                        yPercent: 112,
                        duration: 1,
                        stagger: 0.12,
                        ease: "power4.out",
                        scrollTrigger: {
                            trigger: "[data-story]",
                            start: "top 55%"
                        }
                    });
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-photo]").forEach({
                        "StudioAbout.useIsomorphicLayoutEffect": (photo)=>{
                            const depth = Number(photo.dataset.depth) * (wide ? 1 : 0.4);
                            const scrollTrigger = {
                                trigger: photo,
                                start: "top bottom",
                                end: "bottom top",
                                scrub: true
                            };
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(photo, {
                                y: depth
                            }, {
                                y: -depth,
                                ease: "none",
                                scrollTrigger
                            });
                            // The picture moves inside its frame, against the frame itself.
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(photo.querySelector("img"), {
                                scale: 1.16,
                                yPercent: -5
                            }, {
                                yPercent: 5,
                                ease: "none",
                                scrollTrigger
                            });
                        }
                    }["StudioAbout.useIsomorphicLayoutEffect"]);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-rise]").forEach({
                        "StudioAbout.useIsomorphicLayoutEffect": (element)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from(element, {
                                y: 36,
                                autoAlpha: 0,
                                duration: 0.8,
                                ease: "power3.out",
                                scrollTrigger: {
                                    trigger: element,
                                    start: "top 90%"
                                }
                            });
                        }
                    }["StudioAbout.useIsomorphicLayoutEffect"]);
                }
            }["StudioAbout.useIsomorphicLayoutEffect"]);
            return ({
                "StudioAbout.useIsomorphicLayoutEffect": ()=>{
                    cancelled = true;
                    media.revert();
                }
            })["StudioAbout.useIsomorphicLayoutEffect"];
        }
    }["StudioAbout.useIsomorphicLayoutEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: "overflow-x-clip",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "data-about-hero": true,
                className: "relative z-10 ".concat(HERO_VARS),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-canopy": true,
                        "aria-hidden": "true",
                        className: "pointer-events-none absolute inset-x-0 -top-16 h-svh overflow-hidden",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: "/about/shadow-canopy.webp",
                            alt: "",
                            fill: true,
                            priority: true,
                            sizes: "100vw",
                            className: "scale-110 object-cover object-top opacity-70"
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/about.tsx",
                            lineNumber: 164,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/about.tsx",
                        lineNumber: 163,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative h-[calc(var(--apex)+var(--art)*0.69)] stacked:h-[calc(var(--apex)+var(--art)*0.66)]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                "data-wordmark": true,
                                className: "absolute inset-x-0 top-[calc(var(--apex)-var(--type)*0.74)] whitespace-nowrap text-center text-[length:var(--type)] font-extrabold leading-none tracking-[-0.045em]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sr-only",
                                        children: "About "
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/about.tsx",
                                        lineNumber: 172,
                                        columnNumber: 13
                                    }, this),
                                    "STUDIO",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "relative -top-[0.02em] ml-[0.06em] align-baseline text-[0.24em] font-bold tracking-normal",
                                        children: "®"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/about.tsx",
                                        lineNumber: 174,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio/about.tsx",
                                lineNumber: 168,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute left-1/2 top-[calc(var(--apex)-var(--art)*0.0525)] z-10 aspect-[4/3] w-[var(--art)] -translate-x-1/2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "data-sculpture": true,
                                    className: "absolute inset-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: "/about/sculpture.webp",
                                            alt: "A weathered stone letter S standing on a mossy island among grasses, colour swatches and design tools",
                                            fill: true,
                                            priority: true,
                                            sizes: "(orientation: portrait) 150vw, 78vw",
                                            className: "object-contain"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/about.tsx",
                                            lineNumber: 179,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$bird$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AboutBird"], {
                                            className: "absolute left-[51.5%] top-[7.08%] w-[22.5%] -translate-x-1/2 -translate-y-1/2"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/about.tsx",
                                            lineNumber: 187,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio/about.tsx",
                                    lineNumber: 178,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/about.tsx",
                                lineNumber: 177,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/about.tsx",
                        lineNumber: 167,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[calc(100svh-64px)] items-end justify-between px-[1.9vw] pb-[2.2vw] stacked:static stacked:h-auto stacked:flex-col stacked:items-stretch stacked:gap-8 stacked:px-4 stacked:pt-6 short:static short:h-auto short:pt-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-about-tagline-layer": true,
                                className: "pointer-events-auto w-[14.5rem] min-[1920px]:w-[15vw] stacked:w-full",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    "data-about-tagline": true,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[clamp(1.15rem,1.35vw,1.7rem)] leading-[1.15] tracking-[-0.015em] stacked:text-2xl",
                                            children: [
                                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TAGLINE"][0],
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                    fileName: "[project]/src/components/studio/about.tsx",
                                                    lineNumber: 198,
                                                    columnNumber: 17
                                                }, this),
                                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TAGLINE"][1]
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/studio/about.tsx",
                                            lineNumber: 196,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: "#story",
                                            className: "mt-3 flex min-h-11 items-center gap-1 border-t border-[#171717]/20 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]",
                                            children: [
                                                "Here’s how we do it",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                                                    className: "h-3 w-3",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio/about.tsx",
                                                    lineNumber: 206,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/studio/about.tsx",
                                            lineNumber: 201,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio/about.tsx",
                                    lineNumber: 195,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/about.tsx",
                                lineNumber: 194,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-about-card-layer": true,
                                className: "pointer-events-auto w-[clamp(13rem,15.6vw,22rem)] stacked:w-full stacked:max-w-[20rem] stacked:self-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$reel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AboutReel"], {
                                    className: "relative w-full"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/about.tsx",
                                    lineNumber: 211,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/about.tsx",
                                lineNumber: 210,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/about.tsx",
                        lineNumber: 193,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/about.tsx",
                lineNumber: 162,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "story",
                "data-story": true,
                "aria-label": "How we work",
                className: "relative h-[330svh]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden px-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-fronds": true,
                                "aria-hidden": "true",
                                className: "pointer-events-none absolute inset-0 [mask-image:linear-gradient(transparent,#000_22%,#000_78%,transparent)]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: "/about/shadow-fronds.webp",
                                    alt: "",
                                    fill: true,
                                    sizes: "100vw",
                                    className: "object-cover"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/about.tsx",
                                    lineNumber: 220,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/about.tsx",
                                lineNumber: 219,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "relative text-center text-[clamp(2rem,3.45vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em]",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATEMENT"].map((line)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "block overflow-hidden pb-[0.08em]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "data-statement-line": true,
                                            className: "block",
                                            children: line
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/about.tsx",
                                            lineNumber: 225,
                                            columnNumber: 17
                                        }, this)
                                    }, line, false, {
                                        fileName: "[project]/src/components/studio/about.tsx",
                                        lineNumber: 224,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/about.tsx",
                                lineNumber: 222,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "absolute bottom-6 max-w-[44ch] px-5 text-center text-[13px] leading-snug min-[1920px]:text-[0.7vw]",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INTRO"]
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/about.tsx",
                                lineNumber: 231,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/about.tsx",
                        lineNumber: 218,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pointer-events-none absolute inset-0 z-10",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORY_PHOTOS"].map((photo)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                                "data-photo": true,
                                "data-depth": photo.depth,
                                className: "absolute bg-[#E5DED4] p-[7px] pb-7 ".concat(photo.className),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "relative block h-full w-full overflow-hidden",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        src: photo.src,
                                        alt: photo.alt,
                                        fill: true,
                                        sizes: "(orientation: portrait) 60vw, 30vw",
                                        className: "object-cover"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/about.tsx",
                                        lineNumber: 245,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/about.tsx",
                                    lineNumber: 244,
                                    columnNumber: 15
                                }, this)
                            }, photo.src, false, {
                                fileName: "[project]/src/components/studio/about.tsx",
                                lineNumber: 238,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/about.tsx",
                        lineNumber: 236,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/about.tsx",
                lineNumber: 217,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$craft$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AboutCraft"], {}, void 0, false, {
                fileName: "[project]/src/components/studio/about.tsx",
                lineNumber: 258,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "studio-intro",
                className: "relative grid gap-12 px-[1.9vw] py-[clamp(5rem,10vw,12rem)] stacked:px-4 lg:grid-cols-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "studio-intro",
                        "data-rise": true,
                        className: "max-w-[12em] text-[clamp(2rem,3.45vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em]",
                        children: "One studio, from first sketch to shipped product."
                    }, void 0, false, {
                        fileName: "[project]/src/components/studio/about.tsx",
                        lineNumber: 262,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "border-t border-[#171717]/15",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DISCIPLINES"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        "data-rise": true,
                                        className: "grid gap-1 border-b border-[#171717]/15 py-5 sm:grid-cols-[2fr_3fr] sm:gap-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-base font-semibold min-[1920px]:text-[0.9vw]",
                                                children: item.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/about.tsx",
                                                lineNumber: 269,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-[#5F5D57] min-[1920px]:text-[0.8vw]",
                                                children: item.detail
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/about.tsx",
                                                lineNumber: 270,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, item.name, true, {
                                        fileName: "[project]/src/components/studio/about.tsx",
                                        lineNumber: 268,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/studio/about.tsx",
                                lineNumber: 266,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/work",
                                className: "mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#171717] px-6 text-sm font-semibold text-[#F4F2EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2",
                                children: [
                                    "See our work",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                        className: "h-4 w-4",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/about.tsx",
                                        lineNumber: 279,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio/about.tsx",
                                lineNumber: 274,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/studio/about.tsx",
                        lineNumber: 265,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/studio/about.tsx",
                lineNumber: 261,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/studio/about.tsx",
        lineNumber: 160,
        columnNumber: 5
    }, this);
}
_s(StudioAbout, "MnEpGVXwZ9THKo+O375/HSi3xno=", false, function() {
    return [
        useIsomorphicLayoutEffect
    ];
});
_c = StudioAbout;
var _c;
__turbopack_context__.k.register(_c, "StudioAbout");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/footer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StudioFooter",
    ()=>StudioFooter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up.js [app-client] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : "TURBOPACK unreachable";
const FOOTER_NAV = [
    {
        label: "Home",
        href: "/"
    },
    {
        label: "Work",
        href: "/work"
    },
    {
        label: "About",
        href: "/about"
    },
    {
        label: "Services",
        href: "/#services"
    },
    {
        label: "Contact",
        href: "/#contact"
    }
];
const FOOTER_SOCIALS = [
    {
        label: "X / Twitter",
        href: "https://x.com"
    },
    {
        label: "Instagram",
        href: "https://instagram.com"
    },
    {
        label: "LinkedIn",
        href: "https://linkedin.com"
    },
    {
        label: "Dribbble",
        href: "https://dribbble.com"
    }
];
function StudioFooter() {
    _s();
    const footerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    useIsomorphicLayoutEffect({
        "StudioFooter.useIsomorphicLayoutEffect": ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const media = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].matchMedia(footerRef);
            media.add("(prefers-reduced-motion: no-preference)", {
                "StudioFooter.useIsomorphicLayoutEffect": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].from("[data-footer-reveal]", {
                        y: 28,
                        autoAlpha: 0,
                        duration: 0.75,
                        stagger: 0.08,
                        ease: "power3.out",
                        clearProps: "transform,opacity",
                        scrollTrigger: {
                            trigger: footerRef.current,
                            start: "top 88%",
                            once: true
                        }
                    });
                }
            }["StudioFooter.useIsomorphicLayoutEffect"]);
            return ({
                "StudioFooter.useIsomorphicLayoutEffect": ()=>media.revert()
            })["StudioFooter.useIsomorphicLayoutEffect"];
        }
    }["StudioFooter.useIsomorphicLayoutEffect"], []);
    const scrollToTop = ()=>{
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        ref: footerRef,
        className: "relative overflow-hidden border-t border-[#171717]/10 bg-[#171717] text-[#F4F2EC]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-[1380px] px-5 pt-16 pb-10 sm:px-8 lg:px-12 lg:pt-24 lg:pb-12",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-footer-reveal": true,
                    className: "flex flex-col justify-between gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:pb-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-2xl space-y-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.06em] text-[#F4F2EC]/85",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            className: "h-1.5 w-1.5 rounded-full bg-[#D5E5A3]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/footer.tsx",
                                            lineNumber: 74,
                                            columnNumber: 15
                                        }, this),
                                        "Available for Q1 / Q2 collaborations"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio/footer.tsx",
                                    lineNumber: 73,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#F4F2EC]",
                                    children: [
                                        "Have a product in mind?",
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[#D5E5A3]",
                                            children: "Let's build what's next."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/footer.tsx",
                                            lineNumber: 82,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio/footer.tsx",
                                    lineNumber: 80,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/footer.tsx",
                            lineNumber: 72,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "shrink-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "mailto:hello@studio.design",
                                className: "group inline-flex items-center gap-3 rounded-full bg-[#F4F2EC] py-2.5 pl-6 pr-2.5 text-sm font-medium text-[#171717] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5E5A3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Start a Project"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/footer.tsx",
                                        lineNumber: 91,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex h-9 w-9 items-center justify-center rounded-full bg-[#D5E5A3] text-[#171717] transition-transform duration-300 group-hover:rotate-45",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                            className: "h-4 w-4",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/footer.tsx",
                                            lineNumber: 93,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/studio/footer.tsx",
                                        lineNumber: 92,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/studio/footer.tsx",
                                lineNumber: 87,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/studio/footer.tsx",
                            lineNumber: 86,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/footer.tsx",
                    lineNumber: 68,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-footer-reveal": true,
                            className: "lg:col-span-4 space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/",
                                    className: "inline-flex items-center gap-2.5 text-[#F4F2EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5E5A3] rounded-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            className: "h-2.5 w-2.5 rounded-full bg-[#D5E5A3]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/footer.tsx",
                                            lineNumber: 106,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm font-semibold tracking-[0.18em] uppercase",
                                            children: [
                                                "STUDIO",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sup", {
                                                    className: "ml-0.5 text-[9px] font-medium tracking-normal",
                                                    children: "®"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/studio/footer.tsx",
                                                    lineNumber: 112,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/studio/footer.tsx",
                                            lineNumber: 110,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio/footer.tsx",
                                    lineNumber: 102,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "max-w-xs text-sm leading-relaxed text-[#F4F2EC]/65",
                                    children: "Digital product & design studio crafting interfaces, scalable design systems, and tactile web experiences."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/footer.tsx",
                                    lineNumber: 117,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/footer.tsx",
                            lineNumber: 101,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-footer-reveal": true,
                            className: "lg:col-span-2 space-y-3.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F2EC]/45",
                                    children: "Navigation"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/footer.tsx",
                                    lineNumber: 124,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-2.5",
                                    children: FOOTER_NAV.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: item.href,
                                                className: "text-sm text-[#F4F2EC]/80 transition-colors duration-200 hover:text-[#D5E5A3]",
                                                children: item.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/footer.tsx",
                                                lineNumber: 130,
                                                columnNumber: 19
                                            }, this)
                                        }, item.href, false, {
                                            fileName: "[project]/src/components/studio/footer.tsx",
                                            lineNumber: 129,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/footer.tsx",
                                    lineNumber: 127,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/footer.tsx",
                            lineNumber: 123,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-footer-reveal": true,
                            className: "lg:col-span-3 space-y-3.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F2EC]/45",
                                    children: "Contact"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/footer.tsx",
                                    lineNumber: 142,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-2.5 text-sm text-[#F4F2EC]/80",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "mailto:hello@studio.design",
                                                className: "transition-colors duration-200 hover:text-[#D5E5A3]",
                                                children: "hello@studio.design"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/footer.tsx",
                                                lineNumber: 147,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/footer.tsx",
                                            lineNumber: 146,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "tel:+14158904420",
                                                className: "transition-colors duration-200 hover:text-[#D5E5A3]",
                                                children: "+1 (415) 890-4420"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/studio/footer.tsx",
                                                lineNumber: 155,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/footer.tsx",
                                            lineNumber: 154,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "text-[#F4F2EC]/55",
                                            children: "San Francisco — Lisbon"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/studio/footer.tsx",
                                            lineNumber: 162,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/studio/footer.tsx",
                                    lineNumber: 145,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/footer.tsx",
                            lineNumber: 141,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-footer-reveal": true,
                            className: "lg:col-span-3 space-y-3.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F2EC]/45",
                                    children: "Social"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/footer.tsx",
                                    lineNumber: 169,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-2.5",
                                    children: FOOTER_SOCIALS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: item.href,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                className: "group inline-flex items-center gap-1.5 text-sm text-[#F4F2EC]/80 transition-colors duration-200 hover:text-[#D5E5A3]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: item.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio/footer.tsx",
                                                        lineNumber: 181,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                        className: "h-3.5 w-3.5 opacity-45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/studio/footer.tsx",
                                                        lineNumber: 182,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/studio/footer.tsx",
                                                lineNumber: 175,
                                                columnNumber: 19
                                            }, this)
                                        }, item.label, false, {
                                            fileName: "[project]/src/components/studio/footer.tsx",
                                            lineNumber: 174,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/footer.tsx",
                                    lineNumber: 172,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/footer.tsx",
                            lineNumber: 168,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/footer.tsx",
                    lineNumber: 100,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "data-footer-reveal": true,
                    className: "flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-mono text-[11px] tracking-[0.06em] text-[#F4F2EC]/45",
                            children: [
                                "© ",
                                new Date().getFullYear(),
                                " STUDIO®. All rights reserved."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/footer.tsx",
                            lineNumber: 198,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: scrollToTop,
                            className: "group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F4F2EC]/75 transition-colors duration-200 hover:border-[#D5E5A3]/50 hover:text-[#D5E5A3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5E5A3]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Back to top"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/footer.tsx",
                                    lineNumber: 207,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                                    className: "h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/studio/footer.tsx",
                                    lineNumber: 208,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/studio/footer.tsx",
                            lineNumber: 202,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/studio/footer.tsx",
                    lineNumber: 194,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/studio/footer.tsx",
            lineNumber: 66,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/studio/footer.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
_s(StudioFooter, "CUNPJxDlOPY4fKKRKa02nzorsiE=", false, function() {
    return [
        useIsomorphicLayoutEffect
    ];
});
_c = StudioFooter;
var _c;
__turbopack_context__.k.register(_c, "StudioFooter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/studio/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/header.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$hero$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/hero.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$studio$2d$experience$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/studio-experience.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$abstract$2d$3d$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/mockups/abstract-3d.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$dashboard$2d$mockup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/mockups/dashboard-mockup.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/mockups/digital-product-pieces.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$smartphone$2d$mockup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/mockups/smartphone-mockup.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$showcase$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/showcase.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$collections$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/collections.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$collage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/collage.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$work$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/work.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$about$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/about.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$footer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/footer.tsx [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/auth/auth-shell.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthShell",
    ()=>AuthShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/studio/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/mockups/digital-product-pieces.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$abstract$2d$3d$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/studio/mockups/abstract-3d.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : "TURBOPACK unreachable";
function AuthShell(param) {
    let { eyebrow, title, subtitle, showcaseTitle, showcaseDescription, children } = param;
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    useIsomorphicLayoutEffect({
        "AuthShell.useIsomorphicLayoutEffect": ()=>{
            const root = rootRef.current;
            if (!root) return;
            const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (prefersReducedMotion) return;
            let cleanupPointer;
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "AuthShell.useIsomorphicLayoutEffect.ctx": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                        defaults: {
                            ease: "power3.out"
                        }
                    }).from("[data-auth-card]", {
                        y: 22,
                        opacity: 0,
                        duration: 0.7,
                        clearProps: "transform,opacity"
                    }).from("[data-auth-reveal]", {
                        y: 16,
                        opacity: 0,
                        duration: 0.65,
                        stagger: 0.06,
                        clearProps: "transform,opacity"
                    }, 0.1);
                    const floatItems = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-auth-float]");
                    floatItems.forEach({
                        "AuthShell.useIsomorphicLayoutEffect.ctx": (el, index)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(el, {
                                y: index % 2 === 0 ? -12 : 12,
                                rotation: index % 2 === 0 ? 3 : -3,
                                duration: 4.8 + index * 0.7,
                                repeat: -1,
                                yoyo: true,
                                ease: "sine.inOut"
                            });
                        }
                    }["AuthShell.useIsomorphicLayoutEffect.ctx"]);
                    if (window.matchMedia("(pointer: fine)").matches) {
                        const targets = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].utils.toArray("[data-auth-parallax]").map({
                            "AuthShell.useIsomorphicLayoutEffect.ctx.targets": (el)=>{
                                var _el_dataset_depth;
                                return {
                                    xTo: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(el, "x", {
                                        duration: 0.85,
                                        ease: "power3.out"
                                    }),
                                    yTo: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(el, "y", {
                                        duration: 0.85,
                                        ease: "power3.out"
                                    }),
                                    depth: Number((_el_dataset_depth = el.dataset.depth) !== null && _el_dataset_depth !== void 0 ? _el_dataset_depth : 18)
                                };
                            }
                        }["AuthShell.useIsomorphicLayoutEffect.ctx.targets"]);
                        const onMove = {
                            "AuthShell.useIsomorphicLayoutEffect.ctx.onMove": (event)=>{
                                const nx = event.clientX / window.innerWidth - 0.5;
                                const ny = event.clientY / window.innerHeight - 0.5;
                                targets.forEach({
                                    "AuthShell.useIsomorphicLayoutEffect.ctx.onMove": (param)=>{
                                        let { xTo, yTo, depth } = param;
                                        xTo(nx * depth);
                                        yTo(ny * depth);
                                    }
                                }["AuthShell.useIsomorphicLayoutEffect.ctx.onMove"]);
                            }
                        }["AuthShell.useIsomorphicLayoutEffect.ctx.onMove"];
                        window.addEventListener("pointermove", onMove, {
                            passive: true
                        });
                        cleanupPointer = ({
                            "AuthShell.useIsomorphicLayoutEffect.ctx": ()=>window.removeEventListener("pointermove", onMove)
                        })["AuthShell.useIsomorphicLayoutEffect.ctx"];
                    }
                }
            }["AuthShell.useIsomorphicLayoutEffect.ctx"], root);
            return ({
                "AuthShell.useIsomorphicLayoutEffect": ()=>{
                    cleanupPointer === null || cleanupPointer === void 0 ? void 0 : cleanupPointer();
                    ctx.revert();
                }
            })["AuthShell.useIsomorphicLayoutEffect"];
        }
    }["AuthShell.useIsomorphicLayoutEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: "min-h-dvh bg-[#F4F2EC] text-[#171717] flex flex-col",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "mx-auto flex h-16 w-full max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "group inline-flex items-center gap-2.5 rounded-sm text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                className: "h-2.5 w-2.5 rounded-full bg-[#D5E5A3] ring-1 ring-[#171717]/20 transition-transform duration-300 group-hover:scale-125"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/auth-shell.tsx",
                                lineNumber: 124,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm font-semibold tracking-[0.18em] uppercase",
                                children: [
                                    "STUDIO",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sup", {
                                        className: "ml-0.5 text-[9px] font-medium tracking-normal",
                                        children: "®"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/auth-shell.tsx",
                                        lineNumber: 130,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/auth/auth-shell.tsx",
                                lineNumber: 128,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/auth-shell.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "inline-flex items-center gap-1.5 rounded-full border border-[#171717]/12 bg-[#FBFAF7] px-3.5 py-1.5 text-xs font-medium text-[#171717]/80 transition-colors hover:bg-[#D5E5A3]/45 hover:text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                className: "h-3.5 w-3.5",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/auth-shell.tsx",
                                lineNumber: 140,
                                columnNumber: 11
                            }, this),
                            "Back to Studio"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/auth-shell.tsx",
                        lineNumber: 136,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/auth-shell.tsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "mx-auto grid w-full max-w-[1380px] flex-1 grid-cols-1 items-center gap-8 px-5 py-6 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "relative hidden h-full min-h-[580px] overflow-hidden rounded-3xl bg-[#171717] p-10 text-[#F4F2EC] lg:col-span-6 lg:flex lg:flex-col lg:justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "aria-hidden": "true",
                                className: "pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-35 blur-3xl",
                                style: {
                                    background: "radial-gradient(circle, rgba(213,229,163,0.7) 0%, rgba(23,23,23,0) 70%)"
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/auth-shell.tsx",
                                lineNumber: 149,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "aria-hidden": "true",
                                className: "pointer-events-none absolute inset-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-auth-parallax": true,
                                        "data-depth": "24",
                                        className: "absolute right-[12%] top-[14%] w-20",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            "data-auth-float": true,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$abstract$2d$3d$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AbstractOrb3D"], {}, void 0, false, {
                                                fileName: "[project]/src/components/auth/auth-shell.tsx",
                                                lineNumber: 169,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/auth/auth-shell.tsx",
                                            lineNumber: 168,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/auth-shell.tsx",
                                        lineNumber: 163,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-auth-parallax": true,
                                        "data-depth": "16",
                                        className: "absolute left-[14%] top-[38%] w-20 opacity-85",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            "data-auth-float": true,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$abstract$2d$3d$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AbstractGlassRing3D"], {}, void 0, false, {
                                                fileName: "[project]/src/components/auth/auth-shell.tsx",
                                                lineNumber: 178,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/auth/auth-shell.tsx",
                                            lineNumber: 177,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/auth-shell.tsx",
                                        lineNumber: 172,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-auth-parallax": true,
                                        "data-depth": "30",
                                        className: "absolute right-[18%] bottom-[26%] w-16",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            "data-auth-float": true,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AbstractChromeSphere3D"], {}, void 0, false, {
                                                fileName: "[project]/src/components/auth/auth-shell.tsx",
                                                lineNumber: 187,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/auth/auth-shell.tsx",
                                            lineNumber: 186,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/auth-shell.tsx",
                                        lineNumber: 181,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-auth-parallax": true,
                                        "data-depth": "20",
                                        className: "absolute left-[46%] top-[22%] w-14 opacity-80",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            "data-auth-float": true,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$studio$2f$mockups$2f$digital$2d$product$2d$pieces$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AbstractSculptedTorus3D"], {}, void 0, false, {
                                                fileName: "[project]/src/components/auth/auth-shell.tsx",
                                                lineNumber: 196,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/auth/auth-shell.tsx",
                                            lineNumber: 195,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/auth-shell.tsx",
                                        lineNumber: 190,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/auth/auth-shell.tsx",
                                lineNumber: 159,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative z-10",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F4F2EC]/80",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            className: "h-1.5 w-1.5 rounded-full bg-[#D5E5A3]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/auth/auth-shell.tsx",
                                            lineNumber: 203,
                                            columnNumber: 15
                                        }, this),
                                        "Client Portal — 2026"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/auth/auth-shell.tsx",
                                    lineNumber: 202,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/auth-shell.tsx",
                                lineNumber: 201,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative z-10 max-w-md space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#F4F2EC] xl:text-4xl",
                                        children: showcaseTitle
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/auth-shell.tsx",
                                        lineNumber: 212,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm leading-relaxed text-[#F4F2EC]/65",
                                        children: showcaseDescription
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/auth-shell.tsx",
                                        lineNumber: 215,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/auth/auth-shell.tsx",
                                lineNumber: 211,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/auth-shell.tsx",
                        lineNumber: 148,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mx-auto w-full max-w-[460px] lg:col-span-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "data-auth-card": true,
                            className: "rounded-2xl border border-[#171717]/10 bg-[#FBFAF7] p-6 shadow-[0_24px_60px_-24px_rgba(23,23,23,0.12)] sm:p-9",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-7 space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            "data-auth-reveal": true,
                                            className: "font-mono text-[11px] uppercase tracking-[0.14em] text-[#6F6D66]",
                                            children: eyebrow
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/auth/auth-shell.tsx",
                                            lineNumber: 228,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            "data-auth-reveal": true,
                                            className: "text-2xl font-semibold tracking-[-0.03em] text-[#171717] sm:text-3xl",
                                            children: title
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/auth/auth-shell.tsx",
                                            lineNumber: 234,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            "data-auth-reveal": true,
                                            className: "text-sm text-[#52514D]",
                                            children: subtitle
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/auth/auth-shell.tsx",
                                            lineNumber: 240,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/auth/auth-shell.tsx",
                                    lineNumber: 227,
                                    columnNumber: 13
                                }, this),
                                children
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/auth/auth-shell.tsx",
                            lineNumber: 223,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/auth-shell.tsx",
                        lineNumber: 222,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/auth-shell.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/auth-shell.tsx",
        lineNumber: 114,
        columnNumber: 5
    }, this);
}
_s(AuthShell, "MnEpGVXwZ9THKo+O375/HSi3xno=", false, function() {
    return [
        useIsomorphicLayoutEffect
    ];
});
_c = AuthShell;
var _c;
__turbopack_context__.k.register(_c, "AuthShell");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/auth/auth-ui.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthAlert",
    ()=>AuthAlert,
    "AuthCheckbox",
    ()=>AuthCheckbox,
    "AuthField",
    ()=>AuthField,
    "AuthGoogleButton",
    ()=>AuthGoogleButton,
    "AuthLink",
    ()=>AuthLink,
    "AuthSubmitButton",
    ()=>AuthSubmitButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye.js [app-client] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye-off.js [app-client] (ecmascript) <export default as EyeOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function AuthField(param) {
    let { id, label, error, hint, leftIcon, labelAction, type = "text", className = "", ...props } = param;
    _s();
    const generatedId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const inputId = id !== null && id !== void 0 ? id : generatedId;
    const errorId = error ? "".concat(inputId, "-error") : undefined;
    const hintId = hint ? "".concat(inputId, "-hint") : undefined;
    const describedBy = [
        errorId,
        hintId
    ].filter(Boolean).join(" ") || undefined;
    const isPassword = type === "password";
    const [showPassword, setShowPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const resolvedType = isPassword ? showPassword ? "text" : "password" : type;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-1.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: inputId,
                        className: "text-xs font-medium tracking-[0.01em] text-[#171717]",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/auth-ui.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this),
                    labelAction
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative",
                children: [
                    leftIcon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6F6D66]",
                        children: leftIcon
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/auth-ui.tsx",
                        lineNumber: 71,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: inputId,
                        type: resolvedType,
                        "aria-invalid": Boolean(error) || undefined,
                        "aria-describedby": describedBy,
                        className: "h-11 w-full rounded-xl border bg-[#F4F2EC]/60 text-sm text-[#171717] placeholder:text-[#787670] transition-colors duration-200 focus-visible:bg-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBFAF7] disabled:cursor-not-allowed disabled:opacity-55 ".concat(leftIcon ? "pl-10" : "pl-3.5", " ").concat(isPassword ? "pr-11" : "pr-3.5", " ").concat(error ? "border-red-600/70 focus-visible:ring-red-600" : "border-[#171717]/12 hover:border-[#171717]/28", " ").concat(className),
                        ...props
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/auth-ui.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    isPassword && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setShowPassword((prev)=>!prev),
                        "aria-label": showPassword ? "Hide password" : "Show password",
                        "aria-pressed": showPassword,
                        className: "absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#6F6D66] transition-colors hover:bg-[#171717]/5 hover:text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] cursor-pointer",
                        children: showPassword ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__["EyeOff"], {
                            className: "h-4 w-4",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/auth/auth-ui.tsx",
                            lineNumber: 103,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                            className: "h-4 w-4",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/auth/auth-ui.tsx",
                            lineNumber: 105,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/auth-ui.tsx",
                        lineNumber: 95,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                id: errorId,
                role: "alert",
                className: "text-xs font-medium text-red-700",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 112,
                columnNumber: 9
            }, this),
            !error && hint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                id: hintId,
                className: "text-xs text-[#6F6D66]",
                children: hint
            }, void 0, false, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 117,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/auth-ui.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
_s(AuthField, "a74yEsH49bhsJ+qdoBa9OYEnMhk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = AuthField;
function AuthCheckbox(param) {
    let { id, checked, onChange, label, error } = param;
    _s1();
    const generatedId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const checkboxId = id !== null && id !== void 0 ? id : generatedId;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-1",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: checkboxId,
                className: "group inline-flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#52514D]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: checkboxId,
                                type: "checkbox",
                                checked: checked,
                                onChange: (event)=>onChange(event.target.checked),
                                className: "peer sr-only"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/auth-ui.tsx",
                                lineNumber: 150,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                className: "flex h-4 w-4 items-center justify-center rounded-[5px] border transition-colors duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[#171717] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#FBFAF7] ".concat(checked ? "border-[#171717] bg-[#171717] text-[#D5E5A3]" : "border-[#171717]/25 bg-[#F4F2EC] group-hover:border-[#171717]/50"),
                                children: checked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                    className: "h-3 w-3 stroke-[2.5]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/auth/auth-ui.tsx",
                                    lineNumber: 165,
                                    columnNumber: 25
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/auth-ui.tsx",
                                lineNumber: 157,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/auth-ui.tsx",
                        lineNumber: 149,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/auth-ui.tsx",
                        lineNumber: 168,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                role: "alert",
                className: "text-xs font-medium text-red-700",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 171,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/auth-ui.tsx",
        lineNumber: 144,
        columnNumber: 5
    }, this);
}
_s1(AuthCheckbox, "P3bvVUypbBAHy0F8g4TFKgtieUM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c1 = AuthCheckbox;
function AuthSubmitButton(param) {
    let { children, isLoading = false, loadingLabel = "Please wait...", disabled, className = "", ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "submit",
        disabled: Boolean(disabled || isLoading),
        "aria-busy": isLoading || undefined,
        className: "group inline-flex w-full cursor-pointer items-center justify-between rounded-full bg-[#171717] py-2 pl-6 pr-2 text-sm font-medium text-[#F4F2EC] shadow-[0_14px_30px_-14px_rgba(23,23,23,0.4)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#262624] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBFAF7] disabled:pointer-events-none disabled:opacity-60 ".concat(className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: isLoading ? loadingLabel : children
            }, void 0, false, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 201,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "flex h-9 w-9 items-center justify-center rounded-full bg-[#D5E5A3] text-[#171717] transition-transform duration-300 group-hover:rotate-45",
                children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                    className: "h-4 w-4 animate-spin",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/auth-ui.tsx",
                    lineNumber: 204,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                    className: "h-4 w-4",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/auth-ui.tsx",
                    lineNumber: 206,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 202,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/auth-ui.tsx",
        lineNumber: 194,
        columnNumber: 5
    }, this);
}
_c2 = AuthSubmitButton;
function AuthGoogleButton(param) {
    let { isLoading = false, onClick } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: onClick,
        disabled: isLoading,
        "aria-busy": isLoading || undefined,
        className: "inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#171717]/15 bg-[#FFFFFF] py-2.5 px-5 text-xs font-medium tracking-[0.01em] text-[#171717] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#F4F2EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBFAF7] disabled:pointer-events-none disabled:opacity-60",
        children: [
            isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                className: "h-4 w-4 animate-spin",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 229,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "h-4 w-4",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z",
                        fill: "#4285F4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/auth-ui.tsx",
                        lineNumber: 232,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
                        fill: "#34A853"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/auth-ui.tsx",
                        lineNumber: 236,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",
                        fill: "#FBBC05"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/auth-ui.tsx",
                        lineNumber: 240,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
                        fill: "#EA4335"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/auth-ui.tsx",
                        lineNumber: 244,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 231,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "Continue with Google"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 250,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/auth-ui.tsx",
        lineNumber: 221,
        columnNumber: 5
    }, this);
}
_c3 = AuthGoogleButton;
function AuthAlert(param) {
    let { variant, message } = param;
    const isError = variant === "error";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: isError ? "alert" : "status",
        className: "flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed ".concat(isError ? "border-red-600/20 bg-red-50 text-red-800" : "border-[#171717]/15 bg-[#D5E5A3]/45 text-[#171717]"),
        children: [
            isError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                className: "mt-0.5 h-4 w-4 shrink-0 text-red-600",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 274,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                className: "mt-0.5 h-4 w-4 shrink-0 text-[#171717]",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 276,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: message
            }, void 0, false, {
                fileName: "[project]/src/components/auth/auth-ui.tsx",
                lineNumber: 278,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/auth-ui.tsx",
        lineNumber: 265,
        columnNumber: 5
    }, this);
}
_c4 = AuthAlert;
function AuthLink(param) {
    let { href, children, className = "" } = param;
    _s2();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const handleClick = (event)=>{
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }
        const card = document.querySelector("[data-auth-card]");
        if (!card) return;
        event.preventDefault();
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(card, {
            y: -10,
            opacity: 0,
            duration: 0.22,
            ease: "power2.in",
            onComplete: ()=>router.push(href)
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: href,
        onClick: handleClick,
        className: className,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/auth/auth-ui.tsx",
        lineNumber: 322,
        columnNumber: 5
    }, this);
}
_s2(AuthLink, "fN7XvhJ+p5oE6+Xlo0NJmXpxjC8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c5 = AuthLink;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "AuthField");
__turbopack_context__.k.register(_c1, "AuthCheckbox");
__turbopack_context__.k.register(_c2, "AuthSubmitButton");
__turbopack_context__.k.register(_c3, "AuthGoogleButton");
__turbopack_context__.k.register(_c4, "AuthAlert");
__turbopack_context__.k.register(_c5, "AuthLink");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/auth/forgot-password-form.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ForgotPasswordForm",
    ()=>ForgotPasswordForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.js [app-client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/auth/auth-ui.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function ForgotPasswordForm() {
    _s();
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [emailError, setEmailError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [submitted, setSubmitted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleSubmit = async (event)=>{
        event.preventDefault();
        if (!EMAIL_RE.test(email.trim())) {
            setEmailError("Enter a valid email address.");
            return;
        }
        setEmailError(undefined);
        setLoading(true);
        try {
            // TODO: Replace with Firebase sendPasswordResetEmail(auth, email.trim())
            await new Promise((resolve)=>setTimeout(resolve, 600));
            setSubmitted(true);
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            submitted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                className: "space-y-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthAlert"], {
                        variant: "success",
                        message: "If an account exists for ".concat(email.trim(), ", we sent password reset instructions to your inbox.")
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/forgot-password-form.tsx",
                        lineNumber: 41,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>{
                            setSubmitted(false);
                            setEmail("");
                        },
                        className: "w-full cursor-pointer rounded-full border border-[#171717]/15 bg-[#F4F2EC] py-2.5 text-xs font-medium text-[#171717] transition-colors hover:bg-[#D5E5A3]/50",
                        children: "Try another email"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/forgot-password-form.tsx",
                        lineNumber: 45,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/forgot-password-form.tsx",
                lineNumber: 40,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: handleSubmit,
                noValidate: true,
                className: "space-y-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-auth-reveal": true,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthField"], {
                            label: "Email address",
                            type: "email",
                            name: "email",
                            autoComplete: "email",
                            placeholder: "you@studio.design",
                            value: email,
                            onChange: (e)=>setEmail(e.target.value),
                            error: emailError,
                            hint: "We will send a secure link to reset your password.",
                            leftIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/forgot-password-form.tsx",
                                lineNumber: 69,
                                columnNumber: 25
                            }, void 0),
                            required: true
                        }, void 0, false, {
                            fileName: "[project]/src/components/auth/forgot-password-form.tsx",
                            lineNumber: 59,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/forgot-password-form.tsx",
                        lineNumber: 58,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-auth-reveal": true,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthSubmitButton"], {
                            isLoading: loading,
                            loadingLabel: "Sending link...",
                            children: "Send reset instructions"
                        }, void 0, false, {
                            fileName: "[project]/src/components/auth/forgot-password-form.tsx",
                            lineNumber: 75,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/forgot-password-form.tsx",
                        lineNumber: 74,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/forgot-password-form.tsx",
                lineNumber: 57,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                className: "pt-1 text-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthLink"], {
                    href: "/login",
                    className: "inline-flex items-center gap-1.5 text-xs font-medium text-[#52514D] transition-colors hover:text-[#171717]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                            className: "h-3.5 w-3.5",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/auth/forgot-password-form.tsx",
                            lineNumber: 87,
                            columnNumber: 11
                        }, this),
                        "Back to sign in"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/auth/forgot-password-form.tsx",
                    lineNumber: 83,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/auth/forgot-password-form.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/forgot-password-form.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_s(ForgotPasswordForm, "OUXNbqNTYDkzQ0sIC6YfsYGwRiU=");
_c = ForgotPasswordForm;
var _c;
__turbopack_context__.k.register(_c, "ForgotPasswordForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/auth/login-form.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LoginForm",
    ()=>LoginForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.js [app-client] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.js [app-client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/auth/auth-ui.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function LoginForm() {
    _s();
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [rememberMe, setRememberMe] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [formError, setFormError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [successMessage, setSuccessMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [fieldErrors, setFieldErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const handleSubmit = async (event)=>{
        event.preventDefault();
        setFormError(null);
        setSuccessMessage(null);
        const nextErrors = {};
        if (!EMAIL_RE.test(email.trim())) {
            nextErrors.email = "Enter a valid email address.";
        }
        if (password.length < 6) {
            nextErrors.password = "Password must be at least 6 characters.";
        }
        setFieldErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;
        setLoading(true);
        try {
            // TODO: Replace with Firebase signInWithEmailAndPassword(auth, email, password)
            await new Promise((resolve)=>setTimeout(resolve, 650));
            setSuccessMessage("Signed in successfully. Redirecting to your workspace...");
        } catch (e) {
            setFormError("Unable to sign in. Please check your credentials.");
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: handleSubmit,
        noValidate: true,
        className: "space-y-5",
        children: [
            formError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthAlert"], {
                variant: "error",
                message: formError
            }, void 0, false, {
                fileName: "[project]/src/components/auth/login-form.tsx",
                lineNumber: 58,
                columnNumber: 21
            }, this),
            successMessage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthAlert"], {
                variant: "success",
                message: successMessage
            }, void 0, false, {
                fileName: "[project]/src/components/auth/login-form.tsx",
                lineNumber: 59,
                columnNumber: 26
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthField"], {
                    label: "Email address",
                    type: "email",
                    name: "email",
                    autoComplete: "email",
                    placeholder: "you@studio.design",
                    value: email,
                    onChange: (e)=>setEmail(e.target.value),
                    error: fieldErrors.email,
                    leftIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/login-form.tsx",
                        lineNumber: 71,
                        columnNumber: 21
                    }, void 0),
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/login-form.tsx",
                    lineNumber: 62,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/auth/login-form.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthField"], {
                    label: "Password",
                    type: "password",
                    name: "password",
                    autoComplete: "current-password",
                    placeholder: "Enter your password",
                    value: password,
                    onChange: (e)=>setPassword(e.target.value),
                    error: fieldErrors.password,
                    leftIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/login-form.tsx",
                        lineNumber: 86,
                        columnNumber: 21
                    }, void 0),
                    labelAction: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthLink"], {
                        href: "/forgot-password",
                        className: "text-xs font-medium text-[#52514D] underline underline-offset-4 transition-colors hover:text-[#171717]",
                        children: "Forgot password?"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/login-form.tsx",
                        lineNumber: 88,
                        columnNumber: 13
                    }, void 0),
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/login-form.tsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/auth/login-form.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                className: "pt-0.5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthCheckbox"], {
                    checked: rememberMe,
                    onChange: setRememberMe,
                    label: "Remember me on this device"
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/login-form.tsx",
                    lineNumber: 100,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/auth/login-form.tsx",
                lineNumber: 99,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                className: "pt-1 space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthSubmitButton"], {
                        isLoading: loading,
                        loadingLabel: "Signing in...",
                        children: "Sign in to Studio"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/login-form.tsx",
                        lineNumber: 108,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3 py-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-px flex-1 bg-[#171717]/10"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/login-form.tsx",
                                lineNumber: 113,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[10px] uppercase tracking-[0.12em] text-[#6F6D66]",
                                children: "or"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/login-form.tsx",
                                lineNumber: 114,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-px flex-1 bg-[#171717]/10"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/login-form.tsx",
                                lineNumber: 117,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/login-form.tsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthGoogleButton"], {
                        isLoading: loading,
                        onClick: ()=>{
                            // TODO: Replace with Firebase signInWithPopup(auth, new GoogleAuthProvider())
                            setFormError(null);
                            setSuccessMessage("Google sign-in will connect once Firebase Auth is configured.");
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/login-form.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/login-form.tsx",
                lineNumber: 107,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                "data-auth-reveal": true,
                className: "pt-2 text-center text-xs text-[#52514D]",
                children: [
                    "New to STUDIO®?",
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthLink"], {
                        href: "/signup",
                        className: "font-semibold text-[#171717] underline underline-offset-4 transition-colors hover:text-[#52514D]",
                        children: "Create an account"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/login-form.tsx",
                        lineNumber: 135,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/login-form.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/login-form.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_s(LoginForm, "4+nM/X2NwyW3G1DRN13Vpn7xyIY=");
_c = LoginForm;
var _c;
__turbopack_context__.k.register(_c, "LoginForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/auth/signup-form.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SignupForm",
    ()=>SignupForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.js [app-client] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.js [app-client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/auth/auth-ui.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function SignupForm() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [fullName, setFullName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [confirmPassword, setConfirmPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [acceptedTerms, setAcceptedTerms] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [formError, setFormError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [fieldErrors, setFieldErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const handleSubmit = async (event)=>{
        event.preventDefault();
        setFormError(null);
        const nextErrors = {};
        if (fullName.trim().length < 2) {
            nextErrors.fullName = "Please enter your full name.";
        }
        if (!EMAIL_RE.test(email.trim())) {
            nextErrors.email = "Enter a valid email address.";
        }
        if (password.length < 8) {
            nextErrors.password = "Password must be at least 8 characters.";
        }
        if (confirmPassword !== password) {
            nextErrors.confirmPassword = "Passwords do not match.";
        }
        if (!acceptedTerms) {
            nextErrors.terms = "You must accept the terms to continue.";
        }
        setFieldErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;
        setLoading(true);
        try {
            // TODO: Replace with Firebase createUserWithEmailAndPassword + updateProfile + sendEmailVerification
            await new Promise((resolve)=>setTimeout(resolve, 650));
            router.push("/verify-email?email=".concat(encodeURIComponent(email.trim())));
        } catch (e) {
            setFormError("Unable to create your account right now. Please try again.");
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: handleSubmit,
        noValidate: true,
        className: "space-y-4",
        children: [
            formError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthAlert"], {
                variant: "error",
                message: formError
            }, void 0, false, {
                fileName: "[project]/src/components/auth/signup-form.tsx",
                lineNumber: 71,
                columnNumber: 21
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthField"], {
                    label: "Full name",
                    type: "text",
                    name: "fullName",
                    autoComplete: "name",
                    placeholder: "Alex Rivera",
                    value: fullName,
                    onChange: (e)=>setFullName(e.target.value),
                    error: fieldErrors.fullName,
                    leftIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/signup-form.tsx",
                        lineNumber: 83,
                        columnNumber: 21
                    }, void 0),
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/signup-form.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/auth/signup-form.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthField"], {
                    label: "Email address",
                    type: "email",
                    name: "email",
                    autoComplete: "email",
                    placeholder: "you@studio.design",
                    value: email,
                    onChange: (e)=>setEmail(e.target.value),
                    error: fieldErrors.email,
                    leftIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/signup-form.tsx",
                        lineNumber: 98,
                        columnNumber: 21
                    }, void 0),
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/signup-form.tsx",
                    lineNumber: 89,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/auth/signup-form.tsx",
                lineNumber: 88,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthField"], {
                    label: "Password",
                    type: "password",
                    name: "password",
                    autoComplete: "new-password",
                    placeholder: "At least 8 characters",
                    value: password,
                    onChange: (e)=>setPassword(e.target.value),
                    error: fieldErrors.password,
                    leftIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/signup-form.tsx",
                        lineNumber: 113,
                        columnNumber: 21
                    }, void 0),
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/signup-form.tsx",
                    lineNumber: 104,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/auth/signup-form.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthField"], {
                    label: "Confirm password",
                    type: "password",
                    name: "confirmPassword",
                    autoComplete: "new-password",
                    placeholder: "Re-enter your password",
                    value: confirmPassword,
                    onChange: (e)=>setConfirmPassword(e.target.value),
                    error: fieldErrors.confirmPassword,
                    leftIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/signup-form.tsx",
                        lineNumber: 128,
                        columnNumber: 21
                    }, void 0),
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/signup-form.tsx",
                    lineNumber: 119,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/auth/signup-form.tsx",
                lineNumber: 118,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                className: "pt-1",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthCheckbox"], {
                    checked: acceptedTerms,
                    onChange: setAcceptedTerms,
                    error: fieldErrors.terms,
                    label: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            "I agree to the",
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-medium text-[#171717] underline underline-offset-4",
                                children: "Terms of Service"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/signup-form.tsx",
                                lineNumber: 141,
                                columnNumber: 15
                            }, void 0),
                            " ",
                            "and",
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-medium text-[#171717] underline underline-offset-4",
                                children: "Privacy Policy"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/signup-form.tsx",
                                lineNumber: 145,
                                columnNumber: 15
                            }, void 0),
                            "."
                        ]
                    }, void 0, true)
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/signup-form.tsx",
                    lineNumber: 134,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/auth/signup-form.tsx",
                lineNumber: 133,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                className: "pt-1 space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthSubmitButton"], {
                        isLoading: loading,
                        loadingLabel: "Creating account...",
                        children: "Create account"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/signup-form.tsx",
                        lineNumber: 155,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3 py-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-px flex-1 bg-[#171717]/10"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/signup-form.tsx",
                                lineNumber: 160,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[10px] uppercase tracking-[0.12em] text-[#6F6D66]",
                                children: "or"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/signup-form.tsx",
                                lineNumber: 161,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-px flex-1 bg-[#171717]/10"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/signup-form.tsx",
                                lineNumber: 164,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/signup-form.tsx",
                        lineNumber: 159,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthGoogleButton"], {
                        isLoading: loading,
                        onClick: ()=>{
                            // TODO: Replace with Firebase signInWithPopup(auth, new GoogleAuthProvider())
                            setFormError("Google sign-up will connect once Firebase Auth is configured.");
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/signup-form.tsx",
                        lineNumber: 167,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/signup-form.tsx",
                lineNumber: 154,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                "data-auth-reveal": true,
                className: "pt-2 text-center text-xs text-[#52514D]",
                children: [
                    "Already have an account?",
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthLink"], {
                        href: "/login",
                        className: "font-semibold text-[#171717] underline underline-offset-4 transition-colors hover:text-[#52514D]",
                        children: "Sign in"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/signup-form.tsx",
                        lineNumber: 178,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/signup-form.tsx",
                lineNumber: 176,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/signup-form.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
_s(SignupForm, "g5dz20PtBtcv5yGu7nFSlUpFpOQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = SignupForm;
var _c;
__turbopack_context__.k.register(_c, "SignupForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/auth/verify-email-card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VerifyEmailCard",
    ()=>VerifyEmailCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MailCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail-check.js [app-client] (ecmascript) <export default as MailCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-cw.js [app-client] (ecmascript) <export default as RotateCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/auth/auth-ui.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function VerifyEmailCard() {
    var _searchParams_get;
    _s();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const emailParam = (_searchParams_get = searchParams.get("email")) === null || _searchParams_get === void 0 ? void 0 : _searchParams_get.trim();
    const displayEmail = emailParam || "you@studio.design";
    const [resending, setResending] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [cooldown, setCooldown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [statusMessage, setStatusMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "VerifyEmailCard.useEffect": ()=>{
            if (cooldown <= 0) return;
            const timer = window.setTimeout({
                "VerifyEmailCard.useEffect.timer": ()=>setCooldown({
                        "VerifyEmailCard.useEffect.timer": (c)=>c - 1
                    }["VerifyEmailCard.useEffect.timer"])
            }["VerifyEmailCard.useEffect.timer"], 1000);
            return ({
                "VerifyEmailCard.useEffect": ()=>window.clearTimeout(timer)
            })["VerifyEmailCard.useEffect"];
        }
    }["VerifyEmailCard.useEffect"], [
        cooldown
    ]);
    const handleResend = async ()=>{
        if (resending || cooldown > 0) return;
        setResending(true);
        setStatusMessage(null);
        try {
            // TODO: Replace with Firebase sendEmailVerification(auth.currentUser)
            await new Promise((resolve)=>setTimeout(resolve, 550));
            setStatusMessage("A new verification link has been sent.");
            setCooldown(30);
        } finally{
            setResending(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                className: "flex items-center gap-3.5 rounded-xl border border-[#171717]/10 bg-[#F4F2EC] p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D5E5A3] text-[#171717]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MailCheck$3e$__["MailCheck"], {
                            className: "h-5 w-5",
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/auth/verify-email-card.tsx",
                            lineNumber: 44,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/verify-email-card.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-mono text-[10px] uppercase tracking-[0.12em] text-[#6F6D66]",
                                children: "Verification sent to"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/verify-email-card.tsx",
                                lineNumber: 47,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "truncate text-sm font-semibold text-[#171717]",
                                children: displayEmail
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/verify-email-card.tsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/verify-email-card.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/verify-email-card.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            statusMessage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthAlert"], {
                variant: "success",
                message: statusMessage
            }, void 0, false, {
                fileName: "[project]/src/components/auth/verify-email-card.tsx",
                lineNumber: 56,
                columnNumber: 25
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-auth-reveal": true,
                className: "space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$auth$2d$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthLink"], {
                        href: "/login",
                        className: "group inline-flex w-full items-center justify-between rounded-full bg-[#171717] py-2 pl-6 pr-2 text-sm font-medium text-[#F4F2EC] shadow-[0_14px_30px_-14px_rgba(23,23,23,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#262624]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Continue to sign in"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/verify-email-card.tsx",
                                lineNumber: 63,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex h-9 w-9 items-center justify-center rounded-full bg-[#D5E5A3] text-[#171717] transition-transform duration-300 group-hover:rotate-45",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                    className: "h-4 w-4",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/auth/verify-email-card.tsx",
                                    lineNumber: 65,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/verify-email-card.tsx",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/verify-email-card.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleResend,
                        disabled: resending || cooldown > 0,
                        className: "inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#171717]/15 bg-[#F4F2EC] py-2.5 text-xs font-medium text-[#171717] transition-colors hover:bg-[#D5E5A3]/45 disabled:cursor-not-allowed disabled:opacity-55",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCw$3e$__["RotateCw"], {
                                className: "h-3.5 w-3.5 ".concat(resending ? "animate-spin" : ""),
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/verify-email-card.tsx",
                                lineNumber: 75,
                                columnNumber: 11
                            }, this),
                            cooldown > 0 ? "Resend available in ".concat(cooldown, "s") : resending ? "Sending..." : "Resend verification email"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/verify-email-card.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/verify-email-card.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/verify-email-card.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_s(VerifyEmailCard, "Ymdjj8GXLB9Sp9MUtRoEaeUwDbc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c = VerifyEmailCard;
var _c;
__turbopack_context__.k.register(_c, "VerifyEmailCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__9a5b7b7b._.js.map