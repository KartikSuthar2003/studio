# Next.js Project Setup (`project-1`)

Minimal Next.js App Router + TypeScript + Tailwind CSS v4 project setup with a centralized `src/setup/` configuration and theme layer.

## Structure

```text
src/
├── app/
│   ├── globals.css     # Theme CSS variables & Tailwind v4 @theme mapping
│   ├── layout.tsx      # Root layout with fonts, theme script, and AppProviders
│   └── page.tsx        # Root page entry
├── setup/
│   ├── env.ts          # Zod-validated environment configuration
│   ├── site.ts         # Site identity & Next.js Metadata configuration
│   ├── theme.ts        # Design tokens & SSR theme bootstrap helper
│   ├── providers.tsx   # ThemeProvider & AppProviders
│   └── index.ts        # Barrel export (@/setup)
└── types/
    ├── common.ts       # Shared theme types
    └── index.ts
```

## Scripts

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
```
