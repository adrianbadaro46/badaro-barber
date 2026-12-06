import { Blend, Crown, Eye, Paintbrush, Scissors, Sparkles, SprayCan, Sun, Zap } from "lucide-react";
import type { ServiceIcon } from "@/config/site";

const icons = {
  scissors: Scissors,
  fade: Blend,
  beard: Sparkles,
  combo: Crown,
  eyebrow: Eye,
  hairline: SprayCan,
  pigment: Paintbrush,
  lights: Sun,
  platinum: Zap,
} as const;

interface ServiceGlyphProps {
  readonly icon: ServiceIcon;
  readonly className?: string;
}

export function ServiceGlyph({ icon, className }: ServiceGlyphProps) {
  const Icon = icons[icon];

  return <Icon aria-hidden="true" className={className} strokeWidth={1.5} />;
}
