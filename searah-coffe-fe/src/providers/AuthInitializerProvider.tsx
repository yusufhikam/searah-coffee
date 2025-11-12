"use client";

import { refreshToken } from "@/features/auth/login/slices/authSlice";
import { useAppDispatch } from "@/stores/storeHooks";
import { useEffect, useRef } from "react";

/**
 * * This Provider is used to wrap Admin or any Layout that as need to check for refresh token
 * ? if this provider is called in RootLayout, it will be showing refresh token error, that make the UX bad
 */
export default function AuthInitializerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useAppDispatch();

  // use ref for only run once
  const hasRun = useRef(false);

  useEffect(() => {
    if (!hasRun.current) {
      hasRun.current = true;
      dispatch(refreshToken());
    }
  }, [dispatch]);
  return <>{children}</>;
}
