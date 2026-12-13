import {
  Award,
  BookOpenText,
  CalendarCheck,
  ClipboardList,
  Droplets,
  Ear,
  GraduationCap,
  Leaf,
  MessageCircle,
  MessageCircleHeart,
  Phone,
  PhoneCall,
  RefreshCcw,
  ShieldCheck,
  Sprout,
  UserRound,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";

/** Icons referenced by name from content files. */
const icons = {
  Award,
  BookOpenText,
  CalendarCheck,
  ClipboardList,
  Droplets,
  Ear,
  GraduationCap,
  Leaf,
  MessageCircle,
  MessageCircleHeart,
  Phone,
  PhoneCall,
  RefreshCcw,
  ShieldCheck,
  Sprout,
  UserRound,
  UserRoundCheck,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function getIcon(name: string): LucideIcon {
  return icons[name as IconName] ?? Leaf;
}
