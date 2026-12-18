"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { useAuthStore } from "../../stores/auth-store";

function subscribeToHydration(onChange: () => void) {
  const unsubscribeStart = useAuthStore.persist.onHydrate(onChange);
  const unsubscribeFinish = useAuthStore.persist.onFinishHydration(onChange);

  return () => {
    unsubscribeStart();
    unsubscribeFinish();
  };
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const token = useAuthStore((state) => state.accessToken);
  const hasHydrated = useSyncExternalStore(
    subscribeToHydration,
    () => useAuthStore.persist.hasHydrated(),
    () => false,
  );

  if (!hasHydrated) return null;
  if (!token) redirect("/login");

  return children;
}
