import { Suspense } from "react";
import AccountContent from "./AccountContent";

/**
 * My Account — static shell; the session-dependent part streams in
 * behind a Suspense boundary (cacheComponents rule: dynamic reads like
 * cookies()/searchParams must live inside Suspense, never at page top).
 */
export default function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ verified?: string }>;
}) {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <Suspense
        fallback={
          <div className="mx-auto max-w-md rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
            <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
              My Account
            </h1>
            <p className="mt-4 text-sm text-muted">Loading your account…</p>
          </div>
        }
      >
        <AccountContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
