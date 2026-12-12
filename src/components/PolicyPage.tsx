import type { ReactNode } from "react";

/** Shared shell for the policy pages (/terms, /privacy, /refund, …). */
export default function PolicyPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[800px] px-4 py-10">
      <h1 className="font-display text-[30px] font-bold uppercase leading-tight sm:text-[36px]">
        {title}
      </h1>
      <p className="mt-1 text-[13.5px] text-muted">
        American Mega Mart · Last updated December 12, 2026
      </p>
      <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{intro}</p>
      <div className="policy-body mt-6 space-y-6 text-[15.5px] leading-relaxed">
        {children}
      </div>
    </div>
  );
}

export function PolicySection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-[20px] font-bold uppercase">
        {heading}
      </h2>
      <div className="mt-2 space-y-2.5">{children}</div>
    </section>
  );
}
