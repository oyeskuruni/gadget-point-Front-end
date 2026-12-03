// src/pages/Profile/ProfileInfo.jsx
import { useState } from "react";
import { useUpdateProfile } from "../../hooks/useProfile";
import { Alert, BD_PHONE, Card, Field, errorMessage, inputCls, normalizePhone } from "./ui";

export default function ProfileInfo({ profile }) {
    const mutation = useUpdateProfile();
    const [name, setName] = useState(profile.name || "");
    const [phone, setPhone] = useState(profile.phone || "");
    const [error, setError] = useState("");

    const dirty = name.trim() !== (profile.name || "") || phone.trim() !== (profile.phone || "");

    const touch = (setter) => (e) => {
        setter(e.target.value);
        setError("");
        mutation.reset();
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name.trim()) return setError("Name is required.");
        if (phone.trim() && !BD_PHONE.test(normalizePhone(phone))) {
            return setError("Enter a valid Bangladeshi mobile number (01XXXXXXXXX).");
        }

        mutation.mutate({ name: name.trim(), phone: phone.trim() });
    };

    return (
        <Card title="Personal information" description="Tomar naam ar phone number update koro.">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full name" htmlFor="name">
                        <input id="name" value={name} onChange={touch(setName)} maxLength={60} autoComplete="name" className={inputCls} />
                    </Field>

                    <Field label="Phone" htmlFor="phone" hint="Example: 01712345678">
                        <input id="phone" type="tel" value={phone} onChange={touch(setPhone)} autoComplete="tel" className={inputCls} />
                    </Field>

                    <Field label="Email" htmlFor="email" hint="Email bodlano jay na." className="sm:col-span-2">
                        <input id="email" value={profile.email} disabled className={inputCls} />
                    </Field>
                </div>

                {error && <Alert>{error}</Alert>}
                {mutation.isError && <Alert>{errorMessage(mutation.error)}</Alert>}
                {mutation.isSuccess && <Alert type="success">Profile updated.</Alert>}

                <button
                    type="submit"
                    disabled={!dirty || mutation.isPending}
                    className="rounded-md bg-orange-600 px-5 py-2 text-sm font-medium text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {mutation.isPending ? "Saving..." : "Save changes"}
                </button>
            </form>
        </Card>
    );
}