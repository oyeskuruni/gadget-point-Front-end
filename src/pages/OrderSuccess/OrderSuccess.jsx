// src/pages/OrderSuccess/OrderSuccess.jsx
import { CheckCircle2 } from "lucide-react";
import { Link, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import api from "../../api/axios";

const formatPrice = (n) => `৳${Number(n).toLocaleString("en-BD")}`;

const PAYMENT_LABEL = { cod: "Cash on Delivery", bkash: "bKash", nagad: "Nagad" };

export default function OrderSuccess() {
    const { orderNumber } = useParams();

    // State theke na, server theke ani: refresh korleo kaj kore, ar onno user er order dekha jay na
    const { data: order, isPending, isError } = useQuery({
        queryKey: ["order", orderNumber],
        queryFn: async () => (await api.get(`/api/orders/${orderNumber}`)).data.data,
    });

    if (isPending) return <p className="py-20 text-center text-gray-500">Loading...</p>;
    if (isError) return <p className="py-20 text-center text-red-600">Order pawa jayni.</p>;

    const needsVerification = order.payment.method !== "cod";

    return (
        <div className="mx-auto max-w-2xl px-4 py-12">
            <div className="text-center">
                <CheckCircle2 className="mx-auto mb-3 text-green-600" size={56} />
                <h1 className="text-2xl font-bold text-gray-900">Order hoyeche!</h1>
                <p className="mt-1 text-gray-600">
                    Order number: <span className="font-semibold text-orange-600">{order.orderNumber}</span>
                </p>
            </div>

            {needsVerification && (
                <p className="mt-6 rounded-lg border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-orange-800">
                    Tomar {PAYMENT_LABEL[order.payment.method]} payment (TrxID: {order.payment.trxId}) amra verify korbo,
                    tarpor order confirm hobe.
                </p>
            )}

            <div className="mt-6 rounded-xl border border-gray-200 bg-white">
                <ul className="divide-y divide-gray-100">
                    {order.items.map((i) => (
                        <li key={i.product} className="flex items-center gap-3 p-4">
                            <img src={i.image} alt="" className="h-14 w-14 rounded border bg-gray-50 object-contain" />
                            <div className="min-w-0 flex-1 text-sm">
                                <p className="line-clamp-2 font-medium text-gray-900">{i.name}</p>
                                <p className="text-gray-500">Qty: {i.qty}</p>
                            </div>
                            <p className="text-sm font-semibold">{formatPrice(i.price * i.qty)}</p>
                        </li>
                    ))}
                </ul>

                <dl className="space-y-2 border-t border-gray-200 p-4 text-sm">
                    <div className="flex justify-between"><dt className="text-gray-600">Subtotal</dt><dd>{formatPrice(order.subtotal)}</dd></div>
                    <div className="flex justify-between"><dt className="text-gray-600">Delivery</dt><dd>{formatPrice(order.deliveryCharge)}</dd></div>
                    <div className="flex justify-between border-t border-gray-100 pt-2 text-base font-bold">
                        <dt>Total</dt><dd className="text-orange-600">{formatPrice(order.total)}</dd>
                    </div>
                    <div className="flex justify-between pt-1"><dt className="text-gray-600">Payment</dt><dd>{PAYMENT_LABEL[order.payment.method]}</dd></div>
                    <div className="flex justify-between"><dt className="text-gray-600">Deliver to</dt><dd className="max-w-[60%] text-right">{order.shipping.address}</dd></div>
                </dl>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link to="/order-history" className="rounded-md bg-orange-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-orange-700">
                    My orders
                </Link>
                <Link to="/products" className="rounded-md border border-gray-300 px-6 py-2.5 text-sm hover:bg-gray-50">
                    Continue shopping
                </Link>
            </div>
        </div>
    );
}