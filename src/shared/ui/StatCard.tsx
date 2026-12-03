import type { ReactNode } from "react";
import { Card } from "./Card";

export const StatCard = ({
    title,
    value,
    icon,
    description,
}: {
    title: string;
    value: number | string;
    icon: ReactNode;
    description?: string;
}) => {
    const displayValue =
        typeof value === "number" ? value.toLocaleString() : value;
    return (
        <Card className="p-5">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-gray-500">{title}</p>
                    <p className="mt-2 text-2xl font-bold">{displayValue}</p>
                    {description && (
                        <p className="mt-1 text-xs text-gray-500">
                            {description}
                        </p>
                    )}
                </div>
                <span className="text-3xl">{icon}</span>
            </div>
        </Card>
    );
};
