import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { api, ApiError } from "../../shared/api/client";
import { useAuthStore } from "../../app/stores";
import {
  Alert,
  buttonClass,
  Card,
  Field,
  messageFrom,
} from "../../shared/ui/components";

export const AuthPage = () => {
  const [error, setError] = useState<unknown>(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const token = useAuthStore((state) => state.token);
  const setAuth = useAuthStore((state) => state.setAuth);
  const client = useQueryClient();

  if (token) return <Navigate to="/" replace />;

  async function submit(event) {
    event.preventDefault();
    setError(null);
    setSaving(true);
    const formData = new FormData(event.currentTarget);

    try {
      const result = await api.post(
        "/login",
        Object.fromEntries(formData.entries()),
      );
      client.clear();
      setAuth(result.token, result.user);
      client.setQueryData(["me", result.token], { data: result.user });
      navigate(result.user.role === "member" ? "/portal" : "/", {
        replace: true,
      });
    } catch (requestError) {
      setError(requestError);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-gray-100 px-4 py-8 dark:bg-gray-950">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-indigo-600 text-xl font-bold text-white">
            L
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Library Management System
          </h1>
          <p className="mt-2 text-sm text-gray-500">Sign in to your account</p>
        </div>
        <Card className="p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Welcome Back
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Enter your credentials to continue.
          </p>
          {error && (
            <div className="mt-5">
              <Alert>
                {messageFrom(error)}
                {error instanceof ApiError && (
                  <ul className="mt-2 list-disc pl-5">
                    {Object.values(error.errors)
                      .flat()
                      .map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                  </ul>
                )}
              </Alert>
            </div>
          )}
          <form onSubmit={submit} className="mt-6 space-y-5">
            <Field
              field={{
                name: "email",
                label: "Email Address",
                type: "email",
                required: true,
              }}
            />
            <Field
              field={{
                name: "password",
                label: "Password",
                type: "password",
                required: true,
              }}
            />
            <button className={`${buttonClass} w-full`} disabled={saving}>
              {saving ? "Please wait..." : "Sign In"}
            </button>
          </form>
        </Card>
        <p className="mt-6 text-center text-xs text-gray-400">
          Library Management System
        </p>
      </div>
    </main>
  );
};
