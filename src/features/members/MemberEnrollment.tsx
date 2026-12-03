import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../shared/api/client";
import {
  Card,
  Field,
  LoadError,
  buttonClass,
  inputClass,
} from "../../shared/ui/components";

export const MemberEnrollment = ({
  memberId,
  enrolled,
}: {
  memberId: number;
  enrolled: boolean;
}) => {
  const [mode, setMode] = useState("create");
  const client = useQueryClient();
  const enrollment = useMutation({
    mutationFn: (values: Record<string, FormDataEntryValue>) =>
      api.post(`/members/${memberId}/enrollment`, values),
    onSuccess: () =>
      client.invalidateQueries({ queryKey: ["member", String(memberId)] }),
  });
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    enrollment.mutate(Object.fromEntries(new FormData(event.currentTarget)));
  };
  return (
    <Card className="mt-6 p-6">
      <h2 className="font-semibold">Member portal access</h2>
      {enrolled || enrollment.isSuccess ? (
        <p>Account linked.</p>
      ) : (
        <form onSubmit={submit} className="mt-4 max-w-md space-y-4">
          <label className="block">
            Account selection
            <select
              className={inputClass}
              name="mode"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
            >
              <option value="create">Create a new account</option>
              <option value="link">Link an existing account</option>
            </select>
          </label>
          <Field
            field={{
              name: "email",
              type: "email",
              label: "Verified account email",
              required: true,
            }}
          />
          {mode === "create" && (
            <>
              <Field
                field={{
                  name: "password",
                  type: "password",
                  label: "Account password",
                  required: true,
                }}
              />
              <Field
                field={{
                  name: "password_confirmation",
                  type: "password",
                  label: "Confirm password",
                  required: true,
                }}
              />
            </>
          )}
          <label className="block">
            <input type="checkbox" name="verified" required /> I verified the
            identity of this member and ownership of the selected account email.
          </label>
          {enrollment.error && <LoadError error={enrollment.error} />}
          <button className={buttonClass} disabled={enrollment.isPending}>
            Enroll member
          </button>
        </form>
      )}
    </Card>
  );
};
