import type { ReactNode } from "react";

export const Card = ({
    children,
    className = "",
    id,
}: {
    children?: ReactNode;
    className?: string;
    id?: string;
}) => {
    return (
        <section
            id={id}
            className={`rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900 ${className}`}
        >
            {children}
        </section>
    );
};
