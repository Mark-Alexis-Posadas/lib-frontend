import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api, ApiError } from "../../shared/api/client";
import type { User } from "../../shared/types";
import { queryClient } from "../../app/queryClient";
import { useAuthStore } from "../../app/stores";
import {
  Alert,
  LoadError,
  Loading,
  secondaryButtonClass,
} from "../../shared/ui/components";

export const RequireAuth = () => {
  const [logoutError, setLogoutError] = useState<unknown>(null);
  const token = useAuthStore((state) => state.token);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const { data, isLoading, error } = useQuery({
    queryKey: ["me", token],
    queryFn: () => api.get<{ data: User }>("/me"),
    enabled: Boolean(token),
    retry: false,
  });

  useEffect(() => {
    if (error instanceof ApiError && error.status === 401) {
      clearAuth();
      queryClient.clear();
    }
  }, [clearAuth, error]);

  if (!token) return <Navigate to="/login" replace />;
  if (isLoading)
    return (
      <main className="grid min-h-screen place-items-center p-6">
        <Loading />
      </main>
    );
  if (error instanceof ApiError && error.status === 401)
    return <Navigate to="/login" replace />;
  if (error)
    return (
      <main className="p-6">
        <LoadError error={error} />
      </main>
    );

  if (data?.data.role !== "admin" && data?.data.role !== "staff") {
    return (
      <main className="p-6">
        <Alert>
          This account has no library management access. Contact your
          administrator.
        </Alert>
        {logoutError && <LoadError error={logoutError} />}
        <button
          className={secondaryButtonClass}
          onClick={async () => {
            try {
              await api.post("/logout");
              clearAuth();
              queryClient.clear();
            } catch (error) {
              setLogoutError(error);
            }
          }}
        >
          Return to sign in
        </button>
      </main>
    );
  }

  return <Outlet context={{ user: data.data }} />;
};
