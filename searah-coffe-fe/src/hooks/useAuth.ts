import { useAppSelector } from "@/stores/storeHooks";

export const useAuth = () => {
  const { user, access_token, loading } = useAppSelector((state) => state.auth);

  const isAuthenticated = !!access_token;

  return { user, isAuthenticated, isLoading: loading };
};
