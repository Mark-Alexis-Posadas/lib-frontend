import { Outlet, useOutletContext } from "react-router-dom";
import type { User } from "../../shared/types";
import { Alert } from "../../shared/ui/Alert";

export const RequireAdmin = () => {
  const context = useOutletContext<{ user: User }>();
  if (context.user.role !== "admin") {
    return <Alert>Only administrators can access library settings.</Alert>;
  }
  return <Outlet context={context} />;
};
