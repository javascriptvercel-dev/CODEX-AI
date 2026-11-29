import {
  Bell,
  CandyCane,
  Gift,
  Snowflake,
  Star,
  TreePine,
} from "lucide-react";

const HOLIDAY_ICONS = [
  { Icon: Bell, label: "Bell" },
  { emoji: "🦌", label: "Reindeer" },
  { Icon: Gift, label: "Present" },
  { emoji: "🎅", label: "Santa" },
  { Icon: TreePine, label: "Christmas tree" },
  { Icon: Snowflake, label: "Snowflake" },
  { Icon: CandyCane, label: "Candy cane" },
  { Icon: Star, label: "Star" },
];

export default function HolidayCardIcon({ index = 0 }) {
  const { Icon, emoji, label } =
    HOLIDAY_ICONS[((index % HOLIDAY_ICONS.length) + HOLIDAY_ICONS.length) % HOLIDAY_ICONS.length];

  return (
    <span
      aria-hidden="true"
      title={label}
      className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-lg border border-gold/20 bg-surface/80 text-gold/80 shadow-sm backdrop-blur-sm transition-transform group-hover:rotate-12 group-hover:scale-110"
    >
      {Icon ? <Icon size={18} strokeWidth={1.8} /> : emoji}
    </span>
  );
}
