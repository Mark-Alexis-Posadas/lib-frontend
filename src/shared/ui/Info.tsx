import type { ReactNode } from "react";

export const Info = ({
    label,
    value,
}: {
    label: string;
    value?: ReactNode;
}) => {
    return (
        <div>
            <p className="text-xs text-gray-500">{label}</p>
            <p className="mt-1 break-words text-sm font-medium">
                {value || "—"}
            </p>
        </div>
    );
};
