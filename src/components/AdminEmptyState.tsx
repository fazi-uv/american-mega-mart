import Link from "next/link";

/** Honest empty state for admin sections with no real data yet. */
export default function AdminEmptyState({
  title,
  text,
  actionLabel,
  actionHref,
}: {
  title: string;
  text: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-white px-6 py-10 text-center shadow-sm">
      <p className="text-[17px] font-bold">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-muted">
        {text}
      </p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
