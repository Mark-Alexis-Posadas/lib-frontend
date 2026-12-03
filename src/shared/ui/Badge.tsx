export const Badge = ({ value }: { value?: string }) => {
    const colors = {
        active: "bg-green-100 text-green-700",
        borrowed: "bg-blue-100 text-blue-700",
        returned: "bg-green-100 text-green-700",
        overdue: "bg-red-100 text-red-700",
        inactive: "bg-gray-100 text-gray-600",
    };
    return (
        <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${colors[value] || "bg-gray-100 text-gray-700"}`}
        >
            {value?.charAt(0).toUpperCase() + value?.slice(1)}
        </span>
    );
};
