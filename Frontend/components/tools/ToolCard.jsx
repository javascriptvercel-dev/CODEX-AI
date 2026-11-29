import Link from "next/link";
import { Wrench } from "lucide-react";
import { isToolOpenable } from "@/lib/tools";
import HolidayCardIcon from "@/components/ui/HolidayCardIcon";

const MASK =
  "radial-gradient(ellipse 80% 90% at 50% 30%, #000 40%, transparent 100%)";

function Preview({ tool }) {
  return (
    <div
      aria-hidden="true"
      className="relative isolate h-32 overflow-hidden rounded-lg border border-edge bg-ink-950"
    >
      {tool.preview ? (
        <div
          className="absolute inset-0 -z-10 opacity-70 transition duration-300 group-hover:scale-105 group-hover:opacity-90"
          style={{
            backgroundImage: `url("${tool.preview}")`,
            backgroundSize: "cover",
            backgroundPosition: "center 20%",
            filter:
              tool.slug === "wa-ban-checker"
                ? "grayscale(1) contrast(1.1)"
                : "none",
            WebkitMaskImage: MASK,
            maskImage: MASK,
          }}
        />
      ) : (
        <div className="absolute inset-0 -z-10 grid place-items-center bg-gradient-to-br from-azure-500/20 via-surface2 to-surface">
          <span className="grid h-16 w-16 place-items-center rounded-2xl border border-azure-500/25 bg-azure-500/10 text-azure-500">
            <Wrench size={34} strokeWidth={1.5} />
          </span>
        </div>
      )}
    </div>
  );
}

function Body({ tool, openable }) {
  return (
    <>
      <Preview tool={tool} />

      <h3 className="mt-4 min-w-0 truncate font-display text-lg font-bold leading-tight tracking-[-0.02em]">
        {tool.name}
      </h3>
      <p className="mt-1.5 line-clamp-2 min-w-0 text-[15px] leading-6 text-muted [overflow-wrap:anywhere]">
        {tool.description}
      </p>

      <div className="mt-auto pt-4">
        <ul className="flex min-w-0 flex-wrap gap-1.5">
          {(tool.tags || []).map((tag) => (
            <li
              key={tag}
              className="rounded-[3px] border border-edge bg-surface2 px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default function ToolCard({ tool, holidayIconIndex = 0 }) {
  const openable = isToolOpenable(tool);

  if (!openable) {
    return (
      <div className="group relative flex h-full min-w-0 flex-col rounded-xl border border-edge bg-surface p-4 opacity-70">
        <HolidayCardIcon index={holidayIconIndex} />
        <Body tool={tool} openable={false} />
      </div>
    );
  }

  return (
    <Link
      href={`/tools/${tool.slug}`}
      aria-label={`Open ${tool.name}`}
      className="focus-ring group relative flex h-full min-w-0 flex-col rounded-xl border border-edge bg-surface p-4 transition duration-200 hover:-translate-y-0.5 hover:border-azure-500/40 hover:bg-surface2 hover:shadow-glow"
    >
      <HolidayCardIcon index={holidayIconIndex} />
      <Body tool={tool} openable />
    </Link>
  );
}
