import { inputClass } from "./styles";

export interface FieldDefinition {
    name: string;
    label: string;
    type?: string;
    required?: boolean;
    placeholder?: string;
    min?: string | number;
    max?: string | number;
    step?: string | number;
    wide?: boolean;
    multiline?: boolean;
    rows?: number;
    options?: { value: string | number; label: string }[];
}

export const Field = ({
    field,
    value,
    onChange,
}: {
    field: FieldDefinition;
    value?: string | number | null;
    onChange?: (name: string, value: string) => void;
}) => {
    const common = {
        id: field.name,
        name: field.name,
        required: field.required,
        defaultValue: value ?? "",
        className: inputClass,
        placeholder: field.placeholder,
        min: field.min,
        max: field.max,
        step: field.step,
    };

    return (
        <label className={field.wide ? "block sm:col-span-2" : "block"}>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {field.label}
            </span>
            {field.options ? (
                <select
                    {...common}
                    onChange={(event) =>
                        onChange?.(field.name, event.target.value)
                    }
                >
                    <option value="">
                        {field.placeholder ||
                            `Select ${field.label.toLowerCase()}`}
                    </option>
                    {field.options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            ) : field.multiline ? (
                <textarea {...common} rows={field.rows || 4} />
            ) : (
                <input {...common} type={field.type || "text"} />
            )}
        </label>
    );
};
