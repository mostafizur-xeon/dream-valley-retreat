"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { ROUTES } from "@/constant/routes";

type Access = "checking" | "admin" | "guest" | "forbidden";

function getAccess(token: string | null | undefined): Access {
  if (!token) return "guest";

  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const { role, exp } = JSON.parse(atob(payload));

    if (!exp || exp * 1000 <= Date.now()) return "guest";
    return role === "admin" ? "admin" : "forbidden";
  } catch {
    return "guest";
  }
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const access = useSyncExternalStore<Access>(
    useAuthStore.subscribe,
    () => getAccess(useAuthStore.getState().token),
    () => "checking",
  );

  useEffect(() => {
    if (access === "guest") router.replace(ROUTES.LOGIN);
    if (access === "forbidden") router.replace(ROUTES.HOME);
  }, [access, router]);

  return (
    <div className="fixed inset-0 z-60 overflow-y-auto bg-surface-light">
      {access === "admin" ? children : null}
    </div>
  );
}
