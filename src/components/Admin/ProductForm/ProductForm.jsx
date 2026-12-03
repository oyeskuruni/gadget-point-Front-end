// components/Admin/ProductForm/ProductForm.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useProduct } from "../../../hooks/useProducts";

import api from "../../../api/axios"; // path tomar folder onujayi thik koro (CategoriesSection e jeta use korcho)

import { CATEGORIES, CONDITIONS, WARRANTY_TYPES } from "../../../config/productConfig";

const initialCommon = {
    name: "",
    model: "",
    brand: "",
    condition: "New",
    price: "",
    discountPrice: "",
    stock: "",
    warrantyType: "Official",
    warrantyMonths: "",
    image: "",
    extraImages: "",
    description: "",
};

const inputCls =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500";
const labelCls = "mb-1 block text-sm font-medium text-gray-700";

function Field({ label, children, wide }) {
    return (
        <div className={wide ? "sm:col-span-2" : ""}>
            <label className={labelCls}>{label}</label>
            {children}
        </div>
    );
}

export default function ProductForm() {
    const { id } = useParams(); // /productForm/:id hole edit mode
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { data: existing, isPending: loadingExisting, isError: loadError, error: loadErr } = useProduct(id);

    const [category, setCategory] = useState("");
    const [form, setForm] = useState(initialCommon);
    const [specs, setSpecs] = useState({});
    const [formError, setFormError] = useState("");

    // Edit mode: product load hole form bhore dao
    useEffect(() => {
        if (!existing) return;
        const mainImage = existing.image || "";
        setCategory(existing.category);
        setForm({
            ...initialCommon,
            name: existing.name ?? "",
            model: existing.model ?? "",
            brand: existing.brand ?? "",
            condition: existing.condition ?? "New",
            price: existing.price ?? "",
            discountPrice: existing.discountPrice ?? "",
            stock: existing.stock ?? "",
            warrantyType: existing.warrantyType ?? "Official",
            warrantyMonths: existing.warrantyMonths ?? "",
            image: mainImage,
            extraImages: (existing.images || []).filter((u) => u !== mainImage).join("\n"),
            description: existing.description ?? "",
        });
        setSpecs(existing.specs || {});
    }, [existing]);

    const saveProduct = useMutation({
        mutationFn: (payload) =>
            (
                isEdit
                    ? api.put(`/api/products/${id}`, payload)
                    : api.post("/api/products", payload)
            ).then((res) => res.data),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] });
            queryClient.invalidateQueries({ queryKey: ["category-counts"] });
            queryClient.invalidateQueries({ queryKey: ["brands"] });

            if (isEdit) {
                queryClient.invalidateQueries({ queryKey: ["product", id] });
                navigate(`/product/${id}`);
            } else {
                setForm(initialCommon);
                setSpecs({});
                setCategory("");
            }
        },
    });

    const config = category ? CATEGORIES[category] : null;

    const handleCategory = (e) => {
        setCategory(e.target.value);
        setSpecs({}); // category change hole purono specs muche jabe
        setForm((f) => ({ ...f, brand: "" }));
    };

    const handleCommon = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const handleSpec = (e) => setSpecs({ ...specs, [e.target.name]: e.target.value });

    const toggleMulti = (name, option) => {
        const current = specs[name] || [];
        const next = current.includes(option) ? current.filter((o) => o !== option) : [...current, option];
        setSpecs({ ...specs, [name]: next });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormError("");
        saveProduct.reset();

        const emptyValue = isEdit ? null : undefined; // edit e null = field ta muche dao
        if (!category) return setFormError("Age category select koro.");
        if (form.discountPrice && Number(form.discountPrice) >= Number(form.price))
            return setFormError("Discount price, main price er cheye kom hote hobe.");

        // khali spec bad dao
        const cleanSpecs = Object.fromEntries(
            Object.entries(specs).filter(([, v]) => v !== "" && !(Array.isArray(v) && v.length === 0))
        );

        const { extraImages, ...rest } = form;
        const images = [form.image, ...extraImages.split("\n").map((u) => u.trim()).filter(Boolean)];

        saveProduct.mutate({
            ...rest,
            category,
            price: Number(form.price),
            discountPrice: form.discountPrice ? Number(form.discountPrice) : emptyValue,
            stock: Number(form.stock),
            warrantyMonths: form.warrantyMonths ? Number(form.warrantyMonths) : emptyValue,
            inStock: Number(form.stock) > 0,
            images,
            specs: cleanSpecs,
        });
    };

    const renderSpecField = (s) => {
        if (s.type === "multiselect") {
            const selected = specs[s.name] || [];
            return (
                <Field key={s.name} label={s.label} wide>
                    <div className="flex flex-wrap gap-2">
                        {s.options.map((o) => {
                            const on = selected.includes(o);
                            return (
                                <button
                                    type="button"
                                    key={o}
                                    onClick={() => toggleMulti(s.name, o)}
                                    aria-pressed={on}
                                    className={`rounded-full border px-3 py-1 text-xs transition-colors ${on
                                        ? "border-orange-600 bg-orange-600 text-white"
                                        : "border-gray-300 bg-white text-gray-700 hover:border-orange-400"
                                        }`}
                                >
                                    {o}
                                </button>
                            );
                        })}
                    </div>
                </Field>
            );
        }

        return (
            <Field key={s.name} label={s.label}>
                {s.type === "select" ? (
                    <select name={s.name} value={specs[s.name] || ""} onChange={handleSpec} className={inputCls}>
                        <option value="">Select</option>
                        {s.options.map((o) => (
                            <option key={o} value={o}>
                                {o}
                            </option>
                        ))}
                    </select>
                ) : (
                    <input
                        type={s.type}
                        step={s.step}
                        min={s.type === "number" ? "0" : undefined}
                        name={s.name}
                        value={specs[s.name] || ""}
                        onChange={handleSpec}
                        placeholder={s.placeholder}
                        className={inputCls}
                    />
                )}
            </Field>
        );
    };

    if (isEdit && loadingExisting) {
        return <p className="py-20 text-center text-gray-500">Loading product...</p>;
    }
    if (isEdit && loadError) {
        return (
            <p className="py-20 text-center text-red-600">
                {loadErr?.response?.data?.message || loadErr.message}
            </p>
        );
    }

    return (
        <div className="mx-auto max-w-4xl px-4 py-8">
            <h1 className="mb-1 text-2xl font-semibold text-gray-900">{isEdit ? "Edit product" : "Add product"}</h1>
            <p className="mb-6 text-sm text-gray-500">
                {isEdit
                    ? "Category bodlano jay na. Baki shob field edit kore Update koro."
                    : "Age category select koro. Category onujayi specification field gulo ashbe."}
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Category */}
                <section className="rounded-lg border border-gray-200 bg-white p-5">
                    <Field label="Category">
                        <select value={category} onChange={handleCategory} className={inputCls} required disabled={isEdit}>
                            <option value="">Select a category</option>
                            {Object.entries(CATEGORIES).map(([slug, c]) => (
                                <option key={slug} value={slug}>
                                    {c.label}
                                </option>
                            ))}
                        </select>
                    </Field>
                </section>

                {config && (
                    <>
                        {/* Step 2: Basic info */}
                        <section className="space-y-4 rounded-lg border border-gray-200 bg-white p-5">
                            <h2 className="font-medium text-gray-900">Basic information</h2>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <Field label="Product name" wide>
                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleCommon}
                                        className={inputCls}
                                        placeholder="e.g. Samsung Galaxy S24 Ultra 12/256GB"
                                        required
                                    />
                                </Field>

                                <Field label="Brand">
                                    <select name="brand" value={form.brand} onChange={handleCommon} className={inputCls} required>
                                        <option value="">Select brand</option>
                                        {(form.brand && !config.brands.includes(form.brand) ? [form.brand, ...config.brands] : config.brands).map((b) => (
                                            <option key={b} value={b}>
                                                {b}
                                            </option>
                                        ))}
                                    </select>
                                </Field>

                                <Field label="Model">
                                    <input name="model" value={form.model} onChange={handleCommon} className={inputCls} placeholder="SM-S928B" />
                                </Field>

                                <Field label="Condition">
                                    <select name="condition" value={form.condition} onChange={handleCommon} className={inputCls}>
                                        {CONDITIONS.map((c) => (
                                            <option key={c}>{c}</option>
                                        ))}
                                    </select>
                                </Field>

                                <Field label="Stock quantity">
                                    <input type="number" min="0" name="stock" value={form.stock} onChange={handleCommon} className={inputCls} required />
                                </Field>

                                <Field label="Price (৳)">
                                    <input type="number" min="0" name="price" value={form.price} onChange={handleCommon} className={inputCls} required />
                                </Field>

                                <Field label="Discount price (৳), optional">
                                    <input type="number" min="0" name="discountPrice" value={form.discountPrice} onChange={handleCommon} className={inputCls} />
                                </Field>

                                <Field label="Warranty type">
                                    <select name="warrantyType" value={form.warrantyType} onChange={handleCommon} className={inputCls}>
                                        {WARRANTY_TYPES.map((w) => (
                                            <option key={w}>{w}</option>
                                        ))}
                                    </select>
                                </Field>

                                <Field label="Warranty (months)">
                                    <input type="number" min="0" name="warrantyMonths" value={form.warrantyMonths} onChange={handleCommon} className={inputCls} />
                                </Field>
                            </div>

                            <Field label="Main image URL">
                                <input
                                    type="url"
                                    name="image"
                                    value={form.image}
                                    onChange={handleCommon}
                                    className={inputCls}
                                    placeholder="https://..."
                                    required
                                />
                            </Field>
                            {form.image && (
                                <img src={form.image} alt="Preview" className="h-32 w-32 rounded-md border object-contain" />
                            )}

                            <Field label="More images (one URL per line)">
                                <textarea name="extraImages" value={form.extraImages} onChange={handleCommon} rows={3} className={inputCls} />
                            </Field>

                            <Field label="Description">
                                <textarea name="description" value={form.description} onChange={handleCommon} rows={4} className={inputCls} />
                            </Field>
                        </section>

                        {/* Step 3: Category specific specs, group wise */}
                        {config.groups.map((group) => (
                            <section key={group.title} className="rounded-lg border border-gray-200 bg-white p-5">
                                <h2 className="mb-4 font-medium text-gray-900">{group.title}</h2>
                                <div className="grid gap-4 sm:grid-cols-2">{group.fields.map(renderSpecField)}</div>
                            </section>
                        ))}
                    </>
                )}

                {formError && (
                    <p className="text-sm text-red-600" role="alert">
                        {formError}
                    </p>
                )}
                {saveProduct.isError && (
                    <p className="text-sm text-red-600" role="alert">
                        {saveProduct.error.response?.data?.message ||
                            (isEdit ? "Product update korte problem hoyeche." : "Product add korte problem hoyeche.")}
                    </p>
                )}
                {saveProduct.isSuccess && (
                    <p className="text-sm text-green-600" role="status">
                        {isEdit ? "Product update hoyeche." : "Product add hoyeche."}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={!category || saveProduct.isPending}
                    className="rounded-md bg-orange-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {saveProduct.isPending ? "Saving..." : isEdit ? "Update product" : "Save product"}
                </button>
            </form>
        </div>
    );
}