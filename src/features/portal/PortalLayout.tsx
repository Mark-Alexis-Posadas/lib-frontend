import { NavLink, Outlet, useOutletContext } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../../app/stores";
import { api } from "../../shared/api/client";
import type { User } from "../../shared/types";
import { LoadError, secondaryButtonClass } from "../../shared/ui/components";

export const PortalLayout = () => {
  const context = useOutletContext<{ user: User }>();
  const client = useQueryClient();
  const signOut = useMutation({
    mutationFn: () => api.post("/logout"),
    onSuccess: () => {
      useAuthStore.getState().clearAuth();
      client.clear();
    },
  });
  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-6">
      <header className="mb-6 border-b border-gray-200 pb-4 dark:border-gray-800">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-lg font-semibold">Member portal</p>
            <p>{context.user.name}</p>
          </div>
          <button
            className={secondaryButtonClass}
            onClick={() => signOut.mutate()}
            disabled={signOut.isPending}
          >
            Sign out
          </button>
        </div>
        <nav aria-label="Member portal" className="mt-4 flex flex-wrap gap-4">
          {[
            ["loans", "Active loans"],
            ["history", "Borrowing history"],
            ["fines", "Recorded fines"],
          ].map(([path, label]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                isActive ? "font-semibold underline" : ""
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main>
        {signOut.error && <LoadError error={signOut.error} />}
        <Outlet context={context} />
      </main>
    </div>
  );
};
