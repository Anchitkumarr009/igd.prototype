import {
  Award,
  Building,
  Cpu,
  Crosshair,
  Eye,
  FileText,
  Globe,
  Layers,
  Lock,
  Rocket,
  Shield,
  Star,
  Target,
  TrendingUp,
  Truck,
  Users,
  Wifi,
  Zap,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/data/site";

const map: Record<IconName, React.ComponentType<LucideProps>> = {
  crosshair: Crosshair,
  target: Target,
  rocket: Rocket,
  wifi: Wifi,
  shield: Shield,
  eye: Eye,
  truck: Truck,
  layers: Layers,
  cpu: Cpu,
  lock: Lock,
  building: Building,
  award: Award,
  zap: Zap,
  "trending-up": TrendingUp,
  star: Star,
  globe: Globe,
  users: Users,
  "file-text": FileText,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = map[name];
  return <Cmp aria-hidden="true" {...props} />;
}

// Brand icons are not in the installed lucide-react version, so they are inlined.
export function SocialIcon({ name, className }: { name: string; className?: string }) {
  const common = {
    className,
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "linkedin")
    return (
      <svg {...common}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  if (name === "instagram")
    return (
      <svg {...common}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}
