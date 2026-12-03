import { messageFrom } from "../utils/messageFrom";
import { Alert } from "./Alert";

export const LoadError = ({ error }: { error: unknown }) => {
    return <Alert>{messageFrom(error)}</Alert>;
};
