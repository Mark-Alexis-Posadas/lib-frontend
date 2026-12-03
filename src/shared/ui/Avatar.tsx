import { assetUrl } from "../api/client";
import type { User } from "../types";

export const Avatar = ({
    user,
    size = "h-9 w-9",
}: {
    user?: Partial<User> | null;
    size?: string;
}) => {
    if (user?.profile_image) {
        return (
            <img
                src={assetUrl(`/storage/${user.profile_image}`)}
                alt=""
                className={`${size} rounded-full object-cover`}
            />
        );
    }
    return (
        <span
            className={`${size} grid place-items-center rounded-full bg-indigo-100 font-semibold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300`}
        >
            {user?.name?.slice(0, 1).toUpperCase() || "U"}
        </span>
    );
};
