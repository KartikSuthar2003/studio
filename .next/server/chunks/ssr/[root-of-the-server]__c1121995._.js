module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/src/setup/theme.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "THEME_MODES",
    ()=>THEME_MODES,
    "THEME_STORAGE_KEY",
    ()=>THEME_STORAGE_KEY,
    "getThemeInitScript",
    ()=>getThemeInitScript,
    "isThemeMode",
    ()=>isThemeMode,
    "resolveThemeMode",
    ()=>resolveThemeMode,
    "themeTokens",
    ()=>themeTokens
]);
const THEME_STORAGE_KEY = "app-theme";
const THEME_MODES = [
    "light",
    "dark",
    "system"
];
const themeTokens = {
    colors: {
        light: {
            canvas: "#f8fafc",
            surface: "#ffffff",
            elevated: "#ffffff",
            muted: "#f1f5f9",
            fgPrimary: "#0f172a",
            fgSecondary: "#475569",
            fgMuted: "#64748b",
            borderSubtle: "#e2e8f0",
            borderStrong: "#cbd5e1",
            accent: "#2563eb",
            accentHover: "#1d4ed8",
            accentFg: "#ffffff",
            accentSubtle: "#eff6ff",
            success: "#16a34a",
            successSubtle: "#f0fdf4",
            warning: "#d97706",
            warningSubtle: "#fffbeb",
            danger: "#dc2626",
            dangerSubtle: "#fef2f2",
            info: "#0284c7",
            infoSubtle: "#f0f9ff"
        },
        dark: {
            canvas: "#090d16",
            surface: "#111827",
            elevated: "#1a2234",
            muted: "#1e293b",
            fgPrimary: "#f8fafc",
            fgSecondary: "#cbd5e1",
            fgMuted: "#94a3b8",
            borderSubtle: "#1e293b",
            borderStrong: "#334155",
            accent: "#3b82f6",
            accentHover: "#60a5fa",
            accentFg: "#ffffff",
            accentSubtle: "#172554",
            success: "#22c55e",
            successSubtle: "#052e16",
            warning: "#f59e0b",
            warningSubtle: "#451a03",
            danger: "#ef4444",
            dangerSubtle: "#450a0a",
            info: "#38bdf8",
            infoSubtle: "#082f49"
        }
    },
    radius: {
        sm: "0.375rem",
        md: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        full: "9999px"
    },
    layout: {
        containerMaxWidth: "72rem",
        headerHeight: "4rem"
    }
};
function isThemeMode(value) {
    return typeof value === "string" && THEME_MODES.includes(value);
}
function resolveThemeMode(mode, prefersDark) {
    if (mode === "system") {
        return prefersDark ? "dark" : "light";
    }
    return mode;
}
function getThemeInitScript(defaultTheme = "system") {
    const safeDefault = isThemeMode(defaultTheme) ? defaultTheme : "system";
    return `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var d=${JSON.stringify(safeDefault)};var s=localStorage.getItem(k);var m=(s==="light"||s==="dark"||s==="system")?s:d;var p=window.matchMedia("(prefers-color-scheme: dark)").matches;var r=m==="system"?(p?"dark":"light"):m;var el=document.documentElement;el.classList.toggle("dark",r==="dark");el.dataset.theme=r;el.style.colorScheme=r;}catch(e){}})();`;
}
}),
"[project]/src/setup/providers.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppProviders",
    ()=>AppProviders,
    "ThemeProvider",
    ()=>ThemeProvider,
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$setup$2f$theme$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/setup/theme.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
const ThemeContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function applyThemeToDocument(resolved) {
    const root = document.documentElement;
    root.classList.toggle("dark", resolved === "dark");
    root.dataset.theme = resolved;
    root.style.colorScheme = resolved;
}
const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";
function subscribeSystemTheme(callback) {
    const mediaQuery = window.matchMedia(DARK_MEDIA_QUERY);
    mediaQuery.addEventListener("change", callback);
    return ()=>mediaQuery.removeEventListener("change", callback);
}
function getSystemPrefersDark() {
    return window.matchMedia(DARK_MEDIA_QUERY).matches;
}
function ThemeProvider({ children, defaultTheme = "system" }) {
    const [theme, setThemeState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>{
        if ("TURBOPACK compile-time truthy", 1) {
            return defaultTheme;
        }
        //TURBOPACK unreachable
        ;
    });
    const systemPrefersDark = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeSystemTheme, getSystemPrefersDark, ()=>false);
    const resolvedTheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$setup$2f$theme$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveThemeMode"])(theme, systemPrefersDark), [
        theme,
        systemPrefersDark
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        applyThemeToDocument(resolvedTheme);
    }, [
        resolvedTheme
    ]);
    const setTheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((nextTheme)=>{
        setThemeState(nextTheme);
        try {
            window.localStorage.setItem(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$setup$2f$theme$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["THEME_STORAGE_KEY"], nextTheme);
        } catch  {
        // Ignore storage errors in restricted browsing contexts.
        }
    }, []);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            theme,
            resolvedTheme,
            setTheme
        }), [
        theme,
        resolvedTheme,
        setTheme
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ThemeContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/setup/providers.tsx",
        lineNumber: 102,
        columnNumber: 5
    }, this);
}
function useTheme() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within AppProviders / ThemeProvider.");
    }
    return context;
}
function AppProviders({ children, defaultTheme }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ThemeProvider, {
        defaultTheme: defaultTheme,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/setup/providers.tsx",
        lineNumber: 125,
        columnNumber: 5
    }, this);
}
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        if ("TURBOPACK compile-time truthy", 1) {
            if ("TURBOPACK compile-time truthy", 1) {
                module.exports = __turbopack_context__.r("[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)");
            } else //TURBOPACK unreachable
            ;
        } else //TURBOPACK unreachable
        ;
    }
} //# sourceMappingURL=module.compiled.js.map
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].React; //# sourceMappingURL=react.js.map
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c1121995._.js.map