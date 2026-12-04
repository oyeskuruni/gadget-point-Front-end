// src/pages/Admin/adminUi.jsx  (admin pages er shared helper)
export const formatPrice = (n) => `৳${Number(n || 0).toLocaleString("en-BD")}`;

export const formatDate = (d) =>
    new Date(d).toLocaleString("en-GB", {
        timeZone: "Asia/Dhaka",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

export const PAYMENT_LABEL = { cod: "Cash on Delivery", bkash: "bKash", nagad: "Nagad" };

export const STATUS_LABEL = {
    pending: "Pending",
    confirmed: "Confirmed",
    shipped: "Shipped",
    delivered: "Delivered",
    cancelled: "Cancelled",
};

const STATUS_STYLE = {
    pending: "bg-amber-100 text-amber-800",
    confirmed: "bg-blue-100 text-blue-800",
    shipped: "bg-indigo-100 text-indigo-800",
    delivered: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
};

const PAYMENT_STYLE = {
    pending: "bg-gray-100 text-gray-700",
    paid: "bg-green-100 text-green-800",
    failed: "bg-red-100 text-red-800",
};

const base = "inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium";

export const StatusBadge = ({ status }) => (
    <span className={`${base} ${STATUS_STYLE[status] || "bg-gray-100 text-gray-700"}`}>{STATUS_LABEL[status] || status}</span>
);

export const PaymentBadge = ({ status }) => (
    <span className={`${base} ${PAYMENT_STYLE[status] || "bg-gray-100 text-gray-700"}`}>
        {status ? status[0].toUpperCase() + status.slice(1) : "-"}
    </span>
);

export const errorMessage = (error, fallback = "Something went wrong. Please try again.") =>
    error?.response?.data?.message || fallback;