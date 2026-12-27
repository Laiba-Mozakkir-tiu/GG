import { useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { SproutLogo } from "./SproutLogo";

export type Role = "teacher" | "smartboard" | "parent";
const ROLE_KEY = "gg-role";

export function saveRole(role: Role) {
  window.sessionStorage.setItem(ROLE_KEY, role);
}

export function readRole(): Role | null {
  const value = window.sessionStorage.getItem(ROLE_KEY);
  return value === "teacher" || value === "smartboard" || value === "parent" ? value : null;
}

export function useSignOut() {
  const navigate = useNavigate();
  return useCallback(() => {
    window.sessionStorage.removeItem(ROLE_KEY);
    void navigate({ to: "/" });
  }, [navigate]);
}

/** Shows its children only to the role that signed in on the Welcome screen. */
export function RoleGate({ role, children }: { role: Role; children: ReactNode }) {
  const navigate = useNavigate();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (readRole() === role) setAllowed(true);
    else void navigate({ to: "/", replace: true });
  }, [role, navigate]);

  if (!allowed) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background" role="status" aria-label="Loading">
        <div className="animate-bob">
          <SproutLogo className="size-14" />
        </div>
      </div>
    );
  }
  return <>{children}</>;
}
