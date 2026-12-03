import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ApiError } from "../api/client";
import { messageFrom } from "../utils/messageFrom";
import { Alert } from "./Alert";
import { Card } from "./Card";
import { Field, type FieldDefinition } from "./Field";
import { buttonClass, secondaryButtonClass } from "./styles";

interface RecordFormProps {
    fields: FieldDefinition[];
    initial?: Record<string, string | number | null | undefined>;
    submitLabel?: string;
    onSubmit: (values: Record<string, FormDataEntryValue>) => Promise<unknown>;
    cancelTo: string;
    wide?: boolean;
}

export const RecordForm = ({
    fields,
    initial = {},
    submitLabel = "Save",
    onSubmit,
    cancelTo,
    wide = false,
}: RecordFormProps) => {
    const [error, setError] = useState<unknown>(null);
    const [saved, setSaved] = useState(false);
    const [saving, setSaving] = useState(false);

    async function submit(event) {
        event.preventDefault();
        setError(null);
        setSaved(false);
        setSaving(true);
        const values = Object.fromEntries(
            new FormData(event.currentTarget).entries(),
        );

        try {
            await onSubmit(values);
            setSaved(true);
        } catch (requestError) {
            setError(requestError);
        } finally {
            setSaving(false);
        }
    }

    return (
        <Card className="p-6">
            <form onSubmit={submit}>
                {saved && (
                    <Alert tone="success">Changes saved successfully.</Alert>
                )}
                {error && (
                    <Alert>
                        <div>{messageFrom(error)}</div>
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
                )}
                <div className={`grid gap-5 ${wide ? "md:grid-cols-2" : ""}`}>
                    {fields.map((field) => (
                        <Field
                            key={field.name}
                            field={field}
                            value={initial[field.name]}
                        />
                    ))}
                </div>
                <div className="mt-8 flex justify-end gap-3 border-t border-gray-200 pt-5 dark:border-gray-800">
                    <NavLink to={cancelTo} className={secondaryButtonClass}>
                        Cancel
                    </NavLink>
                    <button className={buttonClass} disabled={saving}>
                        {saving ? "Saving..." : submitLabel}
                    </button>
                </div>
            </form>
        </Card>
    );
};
