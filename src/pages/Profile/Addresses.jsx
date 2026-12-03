// src/pages/Profile/Addresses.jsx
import { useState } from "react";
import { MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { useDeleteAddress, useSaveAddress } from "../../hooks/useProfile";
import { Alert, BD_PHONE, Card, Field, errorMessage, inputCls, normalizePhone } from "./ui";

const MAX_ADDRESSES = 5;
const DIVISIONS = ["Dhaka", "Chattogram", "Rajshahi", "Khulna", "Barishal", "Sylhet", "Rangpur", "Mymensingh"];
const LABELS = ["Home", "Office", "Other"];

/* ---------------- Form ---------------- */
function AddressForm({ initial, defaults, onClose }) {
    const save = useSaveAddress();
    const isEdit = Boolean(initial?._id);

    const [form, setForm] = useState({
        label: initial?.label || "Home",
        fullName: initial?.fullName || defaults.name || "",
        phone: initial?.phone || defaults.phone || "",
        division: initial?.division || "",
        district: initial?.district || "",
        area: initial?.area || "",
        addressLine: initial?.addressLine || "",
        postalCode: initial?.postalCode || "",
        isDefault: initial?.isDefault || false,
    });
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === "checkbox" ? checked : value });
        setError("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.fullName.trim() || !form.phone.trim() || !form.division || !form.district.trim() || !form.addressLine.trim()) {
            return setError("Name, phone, division, district ar address line dite hobe.");
        }
        if (!BD_PHONE.test(normalizePhone(form.phone))) {
            return setError("Enter a valid Bangladeshi mobile number (01XXXXXXXXX).");
        }

        save.mutate({ id: initial?._id, data: form }, { onSuccess: onClose });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-orange-200 bg-orange-50/40 p-4" noValidate>
            <h3 className="font-medium text-gray-900">{isEdit ? "Edit address" : "New address"}</h3>

            <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Label" htmlFor="label">
                    <select id="label" name="label" value={form.label} onChange={handleChange} className={inputCls}>
                        {LABELS.map((l) => <option key={l}>{l}</option>)}
                    </select>
                </Field>
                <Field label="Full name" htmlFor="addr-name">
                    <input id="addr-name" name="fullName" value={form.fullName} onChange={handleChange} className={inputCls} autoComplete="name" />
                </Field>
                <Field label="Phone" htmlFor="addr-phone">
                    <input id="addr-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} className={inputCls} autoComplete="tel" />
                </Field>
                <Field label="Division" htmlFor="division">
                    <select id="division" name="division" value={form.division} onChange={handleChange} className={inputCls}>
                        <option value="">Select division</option>
                        {DIVISIONS.map((d) => <option key={d}>{d}</option>)}
                    </select>
                </Field>
                <Field label="District" htmlFor="district">
                    <input id="district" name="district" value={form.district} onChange={handleChange} className={inputCls} />
                </Field>
                <Field label="Area / Thana" htmlFor="area">
                    <input id="area" name="area" value={form.area} onChange={handleChange} className={inputCls} />
                </Field>
                <Field label="Address line" htmlFor="addressLine" className="sm:col-span-2">
                    <textarea id="addressLine" name="addressLine" rows={2} value={form.addressLine} onChange={handleChange} className={inputCls} placeholder="House, road, village / block" />
                </Field>
                <Field label="Postal code" htmlFor="postalCode">
                    <input id="postalCode" name="postalCode" value={form.postalCode} onChange={handleChange} className={inputCls} inputMode="numeric" />
                </Field>
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" name="isDefault" checked={form.isDefault} onChange={handleChange} className="accent-orange-600" />
                Make this my default address
            </label>

            {error && <Alert>{error}</Alert>}
            {save.isError && <Alert>{errorMessage(save.error)}</Alert>}

            <div className="flex gap-3">
                <button
                    type="submit"
                    disabled={save.isPending}
                    className="rounded-md bg-orange-600 px-5 py-2 text-sm font-medium text-white hover:bg-orange-700 disabled:opacity-50"
                >
                    {save.isPending ? "Saving..." : isEdit ? "Update address" : "Save address"}
                </button>
                <button type="button" onClick={onClose} className="rounded-md border border-gray-300 px-5 py-2 text-sm hover:bg-gray-50">
                    Cancel
                </button>
            </div>
        </form>
    );
}

/* ---------------- List ---------------- */
export default function Addresses({ profile }) {
    const [editing, setEditing] = useState(null); // null | "new" | address object
    const setDefault = useSaveAddress();
    const remove = useDeleteAddress();

    const addresses = profile.addresses || [];
    const canAdd = addresses.length < MAX_ADDRESSES;

    const handleDelete = (address) => {
        if (window.confirm(`"${address.label}" address ta delete korbe?`)) remove.mutate(address._id);
    };

    return (
        <Card
            title="Saved addresses"
            description={`Checkout e taratari address select korte parbe. (${addresses.length}/${MAX_ADDRESSES})`}
            action={
                editing === null && canAdd && (
                    <button
                        type="button"
                        onClick={() => setEditing("new")}
                        className="flex items-center gap-1 rounded-md bg-orange-600 px-3 py-2 text-sm font-medium text-white hover:bg-orange-700"
                    >
                        <Plus size={16} /> Add address
                    </button>
                )
            }
        >
            <div className="space-y-4">
                {editing !== null && (
                    <AddressForm
                        key={editing === "new" ? "new" : editing._id}
                        initial={editing === "new" ? null : editing}
                        defaults={{ name: profile.name, phone: profile.phone }}
                        onClose={() => setEditing(null)}
                    />
                )}

                {(setDefault.isError || remove.isError) && (
                    <Alert>{errorMessage(setDefault.error || remove.error)}</Alert>
                )}

                {addresses.length === 0 && editing === null ? (
                    <div className="py-10 text-center text-gray-500">
                        <MapPin className="mx-auto mb-2 text-gray-300" size={36} />
                        <p>Kono address save kora nei.</p>
                    </div>
                ) : (
                    <ul className="grid gap-4 md:grid-cols-2">
                        {addresses.map((a) => (
                            <li key={a._id} className={`rounded-lg border p-4 ${a.isDefault ? "border-orange-300 bg-orange-50/40" : "border-gray-200"}`}>
                                <div className="mb-2 flex items-center gap-2">
                                    <span className="rounded bg-gray-800 px-2 py-0.5 text-xs text-white">{a.label}</span>
                                    {a.isDefault && (
                                        <span className="rounded bg-orange-600 px-2 py-0.5 text-xs text-white">Default</span>
                                    )}
                                </div>

                                <p className="font-medium text-gray-900">{a.fullName}</p>
                                <p className="text-sm text-gray-600">{a.phone}</p>
                                <p className="mt-1 text-sm text-gray-600">
                                    {[a.addressLine, a.area, a.district, a.division, a.postalCode].filter(Boolean).join(", ")}
                                </p>

                                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                                    <button type="button" onClick={() => setEditing(a)} className="flex items-center gap-1 text-gray-600 hover:text-orange-600">
                                        <Pencil size={14} /> Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(a)}
                                        disabled={remove.isPending}
                                        className="flex items-center gap-1 text-gray-600 hover:text-red-600 disabled:opacity-50"
                                    >
                                        <Trash2 size={14} /> Delete
                                    </button>
                                    {!a.isDefault && (
                                        <button
                                            type="button"
                                            onClick={() => setDefault.mutate({ id: a._id, data: { isDefault: true } })}
                                            disabled={setDefault.isPending}
                                            className="ml-auto text-orange-600 hover:underline disabled:opacity-50"
                                        >
                                            Set as default
                                        </button>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                )}

                {!canAdd && editing === null && (
                    <p className="text-sm text-gray-500">Maximum {MAX_ADDRESSES} ta address save kora jay. Notun add korte ekta delete koro.</p>
                )}
            </div>
        </Card>
    );
}