"use client";

import { useAuth } from "@/hooks/useAuth";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

type AuthGuardProps = {
  children: React.ReactNode;
  allowedRoles: "admin" | "customer";
};

/**
 * * This component is used to protect routes that only user with specific role can access
 */
export default function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const { isAuthenticated, isLoading, user } = useAuth();

  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/auth/login");
    } else if (allowedRoles && user && !allowedRoles.includes(user.role)) {
      router.replace("/");
    }
  }, [isAuthenticated, allowedRoles, user, router, isLoading]);

  if (isLoading)
    return (
      <div className="flex h-dvh w-full items-center justify-center">
        <Loader2 className="animate-spin" />
      </div>
    );

  return <>{children}</>;
}
