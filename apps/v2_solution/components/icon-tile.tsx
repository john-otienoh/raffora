import {
  BarChart3,
  Briefcase,
  CalendarCheck,
  ClipboardList,
  Gavel,
  HandCoins,
  Heart,
  Landmark,
  MessageSquare,
  Presentation,
  QrCode,
  ShieldCheck,
  Ticket,
  Trophy,
  Users,
  type LucideIcon
} from "lucide-react";
import type { Tone } from "@/lib/navigation";

// Maps icon names from lib/navigation.ts and the page data to Lucide icons. Unknown names fall back to a generic one.
export const iconByName: Record<string, LucideIcon> = {
  BarChart3,
  Briefcase,
  CalendarCheck,
  ClipboardList,
  Gavel,
  HandCoins,
  Heart,
  Landmark,
  MessageSquare,
  Presentation,
  QrCode,
  ShieldCheck,
  Ticket,
  Trophy,
  Users
};

export function iconFor(name: string): LucideIcon {
  return iconByName[name] ?? Presentation;
}

// A coloured square with an icon, used on cards, chips and steps.
export function IconTile({ name, tone = "cobalt", size = "default" }: { name: string; tone?: Tone; size?: "default" | "small" }) {
  const Icon = iconFor(name);
  return (
    <span className={`tile tile--${tone}${size === "small" ? " tile--small" : ""}`} aria-hidden="true">
      <Icon strokeWidth={1.75} />
    </span>
  );
}
