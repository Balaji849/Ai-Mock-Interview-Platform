"use client";

import { ClerkDegraded, ClerkFailed, ClerkLoaded, ClerkLoading } from "@clerk/nextjs";
import { useEffect, useState } from "react";

function Retry({ message }) {
  return (
    <div role="status" className="flex items-center gap-2 text-xs text-stone-300">
      <span>{message}</span>
      <button
        type="button"
        className="shrink-0 text-purple-300 underline underline-offset-4"
        onClick={() => window.location.reload()}
      >
        Retry
      </button>
    </div>
  );
}

function LoadingAccount() {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  return slow ? (
    <Retry message="Still connecting to sign-in." />
  ) : (
    <span role="status" className="text-xs text-stone-400">Checking session...</span>
  );
}

export default function AccountStatus({ lookupFailed, children }) {
  if (lookupFailed) return <Retry message="Could not load your profile." />;

  return (
    <>
      <ClerkLoading><LoadingAccount /></ClerkLoading>
      <ClerkFailed><Retry message="Cannot reach sign-in. Check your connection." /></ClerkFailed>
      <ClerkDegraded><Retry message="Sign-in is limited." /></ClerkDegraded>
      <ClerkLoaded>{children}</ClerkLoaded>
    </>
  );
}
