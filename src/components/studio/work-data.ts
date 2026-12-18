/**
 * Portfolio content. Project names are placeholders: replace them, and the
 * renders in public/work, with real case studies.
 */
import {
  ChartColumn,
  HeartPulse,
  LayoutGrid,
  Monitor,
  PenTool,
  Shapes,
  ShoppingBag,
  Smartphone,
  Landmark,
  type LucideIcon,
} from "lucide-react";

export type IndustryId = "fintech" | "commerce" | "health" | "saas" | "identity";
export type FormatId = "mobile" | "web" | "dashboard" | "brand";

export interface WorkCategory<Id extends string> {
  id: Id;
  label: string;
  icon: LucideIcon;
  color: string;
  /** Project whose render fronts the filter tile. */
  cover: string;
}

export const INDUSTRIES: readonly WorkCategory<IndustryId>[] = [
  { id: "fintech", label: "Fintech", icon: Landmark, color: "#F4714A", cover: "vault" },
  { id: "commerce", label: "Commerce", icon: ShoppingBag, color: "#D9BC8C", cover: "northwind" },
  { id: "health", label: "Health", icon: HeartPulse, color: "#9DB7E0", cover: "calm" },
  { id: "saas", label: "SaaS", icon: LayoutGrid, color: "#D5E5A3", cover: "relay" },
  { id: "identity", label: "Identity", icon: Shapes, color: "#D8D4CA", cover: "prism" },
];

export const FORMATS: readonly WorkCategory<FormatId>[] = [
  { id: "mobile", label: "Mobile", icon: Smartphone, color: "#FFFFFF", cover: "pulse" },
  { id: "web", label: "Web", icon: Monitor, color: "#FFFFFF", cover: "atelier" },
  { id: "dashboard", label: "Dashboard", icon: ChartColumn, color: "#FFFFFF", cover: "orbit" },
  { id: "brand", label: "Brand", icon: PenTool, color: "#FFFFFF", cover: "folio" },
];

export interface WorkProject {
  /** Also the image name: /work/{id}-a.webp and -b.webp. */
  id: string;
  name: string;
  industry: IndustryId;
  format: FormatId;
  /** Bottom-left detail on the tile. */
  swatches?: readonly string[];
  platforms?: readonly string[];
}

/** Order matters: it follows the grid rhythm (small, tall, small… wide). */
export const PROJECTS: readonly WorkProject[] = [
  { id: "ledger", name: "Ledger wallet", industry: "fintech", format: "mobile" },
  { id: "atelier", name: "Atelier storefront", industry: "commerce", format: "web", platforms: ["Web", "iOS"] },
  { id: "pulse", name: "Pulse health tracker", industry: "health", format: "mobile" },
  { id: "orbit", name: "Orbit analytics", industry: "saas", format: "dashboard", swatches: ["#1F1F1C", "#D5E5A3"] },
  { id: "folio", name: "Folio identity kit", industry: "identity", format: "brand" },
  { id: "harbor", name: "Harbor banking console", industry: "fintech", format: "dashboard" },
  { id: "northwind", name: "Northwind checkout", industry: "commerce", format: "mobile" },
  { id: "calm", name: "Calm breathing app", industry: "health", format: "mobile", platforms: ["iOS", "Android"] },
  { id: "relay", name: "Relay workspace", industry: "saas", format: "web" },
  { id: "prism", name: "Prism campaign system", industry: "identity", format: "brand", swatches: ["#D5E5A3", "#F4714A", "#86A3C7"] },
  { id: "vault", name: "Vault card programme", industry: "fintech", format: "brand", swatches: ["#F4714A", "#23231F"] },
  { id: "market", name: "Market kiosk", industry: "commerce", format: "web" },
  { id: "clinic", name: "Clinic patient portal", industry: "health", format: "web" },
  { id: "signal", name: "Signal status monitor", industry: "saas", format: "dashboard", platforms: ["Web"] },
];
