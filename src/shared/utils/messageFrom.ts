import { ApiError } from "../api/client";

export function messageFrom(error: unknown) {
    if (error instanceof ApiError) {
        return error.message;
    }

    return error instanceof Error ? error.message : "Something went wrong.";
}
