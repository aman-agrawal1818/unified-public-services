import {
  Landmark, Mailbox, Building2, ScrollText, Zap, Stethoscope,
  GraduationCap, Droplets, CarFront, Flame, type LucideIcon,
} from 'lucide-react';

export const ICONS: Record<string, LucideIcon> = {
  Landmark,
  Mailbox,
  Building2,
  ScrollText,
  Zap,
  Stethoscope,
  GraduationCap,
  Droplets,
  CarFront,
  Flame,
};

export function InstitutionIcon({ name, className }: { name: string; className?: string }) {
  const Cmp = ICONS[name] ?? Landmark;
  return <Cmp className={className} strokeWidth={1.5} />;
}
