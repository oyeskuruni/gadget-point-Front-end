// src/pages/Profile/ui.jsx  (profile page er chhoto shared UI)
export const inputCls =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500";

export const BD_PHONE = /^01[3-9]\d{8}$/;
export const normalizePhone = (p) => p.trim().replace(/[\s-]/g, "").replace(/^(\+?88)/, "");

export function Field({ label, htmlFor, hint, children, className = "" }) {
    return (
        <div className={className}>
            <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium text-gray-700">
                {label}
            </label>
            {children}
            {hint && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
        </div>
    );
}

export function Alert({ type = "error", children }) {
    const styles =
        type === "success"
            ? "border-green-200 bg-green-50 text-green-700"
            : "border-red-200 bg-red-50 text-red-700";
    return (
        <p role={type === "error" ? "alert" : "status"} className={`rounded-md border px-3 py-2 text-sm ${styles}`}>
            {children}
        </p>
    );
}

export function Card({ title, description, action, children }) {
    return (
        <section className="rounded-xl border border-gray-200 bg-white">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 px-5 py-4">
                <div>
                    <h2 className="text-base font-semibold text-gray-900">{title}</h2>
                    {description && <p className="mt-0.5 text-sm text-gray-500">{description}</p>}
                </div>
                {action}
            </div>
            <div className="p-5">{children}</div>
        </section>
    );
}

export const errorMessage = (error, fallback = "Something went wrong. Please try again.") =>
    error?.response?.data?.message || fallback;