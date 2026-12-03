import type { ReactNode } from "react";

export const Alert = ({
    children,
    tone = "error",
}: {
    children?: ReactNode;
    tone?: "error" | "success";
}) => {
    const colors =
        tone === "success"
            ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950/40 dark:text-green-300"
            : "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300";

    return (
        <div
            role="alert"
            className={`mb-5 rounded-lg border px-4 py-3 text-sm ${colors}`}
        >
            {children}
        </div>
    );
};
