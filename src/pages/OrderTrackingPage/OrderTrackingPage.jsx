import { useState } from "react";
import {
    FaSearch,
    FaBox,
    FaTruck,
    FaCheckCircle,
    FaMapMarkerAlt
} from "react-icons/fa";

const OrderTrackingPage = () => {
    const [trackingId, setTrackingId] = useState("");

    const order = {
        orderId: "ORD-458921",
        customer: "John Doe",
        phone: "01700000000",
        address: "Dhaka, Bangladesh",
        status: "Shipped",
        total: 2500
    };

    const trackingSteps = [
        {
            title: "Order Placed",
            completed: true,
            date: "20 Jul 2026"
        },
        {
            title: "Processing",
            completed: true,
            date: "21 Jul 2026"
        },
        {
            title: "Shipped",
            completed: true,
            date: "22 Jul 2026"
        },
        {
            title: "Delivered",
            completed: false,
            date: "-"
        }
    ];

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">

            {/* Header */}
            <div className="text-center mb-10">

                <h1 className="text-3xl lg:text-4xl font-bold">
                    Track Your Order
                </h1>

                <p className="text-base-content/70 mt-2">
                    Enter your order tracking number below
                </p>

            </div>

            {/* Search Box */}
            <div className="card bg-base-100 shadow-lg mb-8">
                <div className="card-body">

                    <div className="flex flex-col md:flex-row gap-3">

                        <input
                            type="text"
                            placeholder="Enter Tracking ID"
                            value={trackingId}
                            onChange={(e) =>
                                setTrackingId(e.target.value)
                            }
                            className="input input-bordered flex-1"
                        />

                        <button className="btn btn-primary">
                            <FaSearch />
                            Track Order
                        </button>

                    </div>

                </div>
            </div>

            {/* Order Info */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left */}
                <div className="lg:col-span-2">

                    <div className="card bg-base-100 shadow-lg">

                        <div className="card-body">

                            <div className="flex items-center gap-3 mb-6">

                                <FaBox
                                    className="text-primary"
                                    size={24}
                                />

                                <h2 className="text-2xl font-bold">
                                    Order Details
                                </h2>

                            </div>

                            <div className="grid md:grid-cols-2 gap-4">

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Order Number
                                    </p>

                                    <h3 className="font-bold">
                                        {order.orderId}
                                    </h3>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Current Status
                                    </p>

                                    <div className="badge badge-info">
                                        {order.status}
                                    </div>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Customer
                                    </p>

                                    <h3 className="font-medium">
                                        {order.customer}
                                    </h3>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Total Amount
                                    </p>

                                    <h3 className="font-bold text-primary">
                                        ৳{order.total}
                                    </h3>
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Tracking Timeline */}
                    <div className="card bg-base-100 shadow-lg mt-6">

                        <div className="card-body">

                            <h2 className="text-2xl font-bold mb-6">
                                Tracking Progress
                            </h2>

                            <ul className="timeline timeline-vertical">

                                {trackingSteps.map(
                                    (step, index) => (
                                        <li key={index}>

                                            {index !== 0 && (
                                                <hr
                                                    className={
                                                        step.completed
                                                            ? "bg-success"
                                                            : ""
                                                    }
                                                />
                                            )}

                                            <div className="timeline-start">
                                                {step.date}
                                            </div>

                                            <div className="timeline-middle">

                                                {step.completed ? (
                                                    <FaCheckCircle
                                                        className="text-success"
                                                    />
                                                ) : (
                                                    <FaTruck
                                                        className="text-gray-400"
                                                    />
                                                )}

                                            </div>

                                            <div className="timeline-end timeline-box">
                                                {step.title}
                                            </div>

                                            <hr
                                                className={
                                                    step.completed
                                                        ? "bg-success"
                                                        : ""
                                                }
                                            />

                                        </li>
                                    )
                                )}

                            </ul>

                        </div>

                    </div>

                </div>

                {/* Right */}
                <div>

                    <div className="card bg-base-100 shadow-lg">

                        <div className="card-body">

                            <h2 className="text-xl font-bold mb-4">
                                Delivery Address
                            </h2>

                            <div className="flex gap-3">

                                <FaMapMarkerAlt
                                    className="text-primary mt-1"
                                />

                                <div>

                                    <p className="font-semibold">
                                        {order.customer}
                                    </p>

                                    <p className="text-base-content/70">
                                        {order.phone}
                                    </p>

                                    <p className="text-base-content/70">
                                        {order.address}
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="card bg-base-100 shadow-lg mt-6">

                        <div className="card-body">

                            <h2 className="text-xl font-bold">
                                Order Summary
                            </h2>

                            <div className="mt-4 space-y-2">

                                <div className="flex justify-between">
                                    <span>Total Items</span>
                                    <span>3</span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span>৳100</span>
                                </div>

                                <div className="divider my-1"></div>

                                <div className="flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span>৳2500</span>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default OrderTrackingPage;
