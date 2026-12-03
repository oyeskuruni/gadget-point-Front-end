// src/pages/Profile/Security.jsx
import { useState } from "react";
import { useChangePassword } from "../../hooks/useProfile";
import { Alert, Card, Field, errorMessage, inputCls } from "./ui";

const empty = { currentPassword: "", newPassword: "", confirmPassword: "" };

export default function Security() {
    const mutation = useChangePassword();
    const [form, setForm] = useState(empty);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError("");
        mutation.reset();
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.newPassword.length < 8) return setError("New password must be at least 8 characters.");
        if (form.newPassword !== form.confirmPassword) return setError("New password and confirm password do not match.");
        if (form.newPassword === form.currentPassword) return setError("New password must be different from the current one.");

        mutation.mutate(
            { currentPassword: form.currentPassword, newPassword: form.newPassword },
            { onSuccess: () => setForm(empty) }
        );
    };

    return (
        <Card title="Change password" description="Nirapottar jonno kom-pokkhe 8 character-er password dao.">
            <form onSubmit={handleSubmit} className="max-w-md space-y-4" noValidate>
                <Field label="Current password" htmlFor="currentPassword">
                    <input id="currentPassword" name="currentPassword" type="password" autoComplete="current-password" value={form.currentPassword} onChange={handleChange} className={inputCls} required />
                </Field>
                <Field label="New password" htmlFor="newPassword">
                    <input id="newPassword" name="newPassword" type="password" autoComplete="new-password" value={form.newPassword} onChange={handleChange} className={inputCls} required />
                </Field>
                <Field label="Confirm new password" htmlFor="confirmPassword">
                    <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" value={form.confirmPassword} onChange={handleChange} className={inputCls} required />
                </Field>

                {error && <Alert>{error}</Alert>}
                {mutation.isError && <Alert>{errorMessage(mutation.error)}</Alert>}
                {mutation.isSuccess && <Alert type="success">Password updated.</Alert>}

                <button
                    type="submit"
                    disabled={mutation.isPending || !form.currentPassword || !form.newPassword}
                    className="rounded-md bg-orange-600 px-5 py-2 text-sm font-medium text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {mutation.isPending ? "Updating..." : "Update password"}
                </button>
            </form>
        </Card>
    );
}