
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function TrackOrder() {
    const { orderId } = useParams();
    const navigate = useNavigate();

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    const allOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
    );

    // GET SELECTED USER ORDER
    const order = allOrders.find(
        (item) =>
            String(item.orderId) === String(orderId) &&
            item.userId === currentUser?.id
    );

    // ORDER NOT FOUND
    if (!order) {
        return (
            <div className="flex min-h-screen w-full items-center justify-center bg-[#faf5ef] px-5 pt-20">

                <div className="w-full rounded-3xl border border-[#eadbd0] bg-white p-10 text-center shadow-lg">

                    <div className="text-6xl">🍦</div>

                    <h2 className="mt-5 text-3xl font-black text-[#60372c]">
                        Order Not Found!
                    </h2>

                    <p className="mt-3 text-gray-500">
                        We couldn't find the order you're looking for.
                    </p>

                    <button
                        onClick={() => navigate("/my-orders")}
                        className="mt-7 rounded-xl bg-[#6b352b] px-8 py-4 font-bold text-white transition hover:bg-[#a34e40]"
                    >
                        Back to My Orders
                    </button>

                </div>
            </div>
        );
    }

    // ORDER STATUS
    const status = (order.orderStatus || "Order Placed")
        .toLowerCase()
        .trim();

    const isCancelled = status === "cancelled";

    // TRACKING STEPS
    const steps = [
        {
            title: "Order Placed",
            description: "Your delicious ice cream order has been placed.",
            icon: "🛍️",
        },
        {
            title: "Order Confirmed",
            description: "The café has confirmed your order.",
            icon: "✓",
        },
        {
            title: "Out for Delivery",
            description: "Your delicious treats are on their way!",
            icon: "🛵",
        },
        {
            title: "Delivered",
            description: "Enjoy your favourite NBC ice cream!",
            icon: "🏠",
        },
    ];

    // DETERMINE CURRENT STEP
    let currentStep = 0;

    if (
        ["confirmed", "order confirmed", "processing"].includes(status)
    ) {
        currentStep = 1;
    } else if (
        [
            "shipped",
            "out for delivery",
            "out_for_delivery",
            "dispatched",
        ].includes(status)
    ) {
        currentStep = 2;
    } else if (
        ["delivered", "completed"].includes(status)
    ) {
        currentStep = 3;
    }

    return (

        <div className="min-h-screen w-full overflow-x-hidden bg-[#faf5ef] px-4 pb-12 pt-24 sm:px-7 lg:px-10">

            {/* FULL WIDTH PAGE CONTAINER */}
            <div className="mx-auto w-full max-w-none">

                {/* PAGE HEADER */}
                <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                    <div>

                        <span className="inline-block rounded-full bg-[#f0dfd3] px-5 py-2 text-xs font-extrabold tracking-[2px] text-[#8a5140]">
                            NBC ORDER TRACKING
                        </span>

                        <h1 className="mt-4 text-3xl font-black tracking-tight text-[#60372c] sm:text-4xl lg:text-5xl">
                            Track Your Order <span>🍦</span>
                        </h1>

                        <p className="mt-2 text-sm text-gray-500 sm:text-base">
                            Your favourite flavours are getting closer!
                        </p>

                    </div>

                    <button
                        onClick={() => navigate("/my-orders")}
                        className="w-fit rounded-xl border border-[#d9b9a7] bg-white px-6 py-3 font-bold text-[#6b352b] shadow-sm transition hover:bg-[#fff2e9]"
                    >
                        ← My Orders
                    </button>

                </div>

                {/* MAIN TRACKING CARD */}
                <div className="w-full overflow-hidden rounded-[28px] border border-[#eadbd0] bg-white shadow-[0_12px_45px_rgba(83,46,34,0.09)]">

                    {/* ORDER TOP HEADER */}
                    <div className="flex flex-col justify-between gap-6 border-b border-[#eee3da] bg-linear-to-r from-[#fff8f1] to-[#fff0e5] p-6 sm:flex-row sm:items-center sm:px-9 sm:py-8">

                        <div>

                            <p className="text-xs font-bold uppercase tracking-[2px] text-[#a47a68]">
                                Order Reference
                            </p>

                            <h2 className="mt-2 break-all text-2xl font-black text-[#60372c] sm:text-3xl">
                                #{order.orderId}
                            </h2>

                            <p className="mt-3 text-sm text-gray-500">
                                📅 {order.orderDate}
                            </p>

                        </div>

                        <div className="flex flex-col items-start gap-2 sm:items-end">

                            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                                Current Order Status
                            </p>

                            <span
                                className={`rounded-full px-6 py-3 text-sm font-extrabold ${isCancelled
                                        ? "bg-red-100 text-red-700"
                                        : status === "delivered" || status === "completed"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-orange-100 text-orange-700"
                                    }`}
                            >
                                {isCancelled ? "✕" : "●"} {order.orderStatus || "Order Placed"}
                            </span>

                        </div>

                    </div>

                    {/* TRACKING CONTENT */}
                    <div className="p-6 sm:p-9 lg:p-12">

                        {isCancelled ? (

                            /* CANCELLED ORDER */
                            <div className="rounded-3xl border border-red-200 bg-red-50 px-5 py-14 text-center">

                                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white text-5xl shadow-sm">
                                    ❌
                                </div>

                                <h2 className="mt-7 text-3xl font-black text-red-700">
                                    Order Cancelled
                                </h2>

                                <p className="mx-auto mt-3 max-w-lg text-gray-600">
                                    This order has been cancelled. Please visit our flavours page to explore other delicious treats.
                                </p>

                            </div>

                        ) : (

                            /* ORDER PROGRESS */
                            <div>

                                <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

                                    <div>

                                        <h2 className="text-2xl font-black text-[#60372c] sm:text-3xl">
                                            Order Progress
                                        </h2>

                                        <p className="mt-2 text-sm text-gray-500">
                                            Follow your order from preparation to delivery.
                                        </p>

                                    </div>

                                    <span className="w-fit rounded-full bg-green-50 px-4 py-2 text-xs font-bold text-green-700">
                                        {currentStep + 1} of 4 Steps
                                    </span>

                                </div>

                                {/* PROGRESS BAR
                <div className="mb-12 hidden px-5 sm:block">

                  <div className="relative h-3 rounded-full bg-gray-100">

                    <div
                      className="absolute left-0 top-0 h-3 rounded-full bg-green-500 transition-all duration-700"
                      style={{ width: progressWidth }}
                    />

                    <div className="absolute inset-0 flex items-center justify-between">

                      {steps.map((step, index) => (

                        <div
                          key={step.title}
                          className={`flex h-11 w-11 items-center justify-center rounded-full border-4 border-white text-sm font-bold shadow-md ${
                            index <= currentStep
                              ? "bg-green-500 text-white"
                              : "bg-gray-200 text-gray-500"
                          }`}
                        >
                          {index < currentStep
                            ? "✓"
                            : index === currentStep
                            ? "●"
                            : index + 1}
                        </div>

                      ))}

                    </div>

                  </div>

                </div> */}



                                {/* TRACKING STEPS */}
                                <div className="relative mt-8 space-y-5">

                                    {steps.map((step, index) => {

                                        const completed = index < currentStep;
                                        const active = index === currentStep;

                                        return (
                                            <div
                                                key={step.title}
                                                className="relative flex items-stretch gap-4 sm:gap-6"
                                            >

                                                {/* ICON AND VERTICAL LINE */}
                                                <div className="relative flex w-14 shrink-0 flex-col items-center">

                                                    <div
                                                        className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-xl shadow-md ${completed
                                                                ? "bg-green-500 text-white"
                                                                : active
                                                                    ? "bg-[#6b352b] text-white ring-4 ring-[#f3e4d8]"
                                                                    : "bg-gray-100 text-gray-400"
                                                            }`}
                                                    >
                                                        {completed ? "✓" : step.icon}
                                                    </div>

                                                    {index !== steps.length - 1 && (
                                                        <div
                                                            className={`my-2 min-h-11.25 w-1 flex-1 rounded-full ${index < currentStep
                                                                    ? "bg-green-500"
                                                                    : "bg-gray-200"
                                                                }`}
                                                        />
                                                    )}

                                                </div>

                                                {/* STEP CARD */}
                                                <div
                                                    className={`mb-1 min-w-0 flex-1 rounded-2xl border p-5 sm:p-6 ${active
                                                            ? "border-[#d9b9a7] bg-[#fff8f2] shadow-md"
                                                            : completed
                                                                ? "border-green-100 bg-green-50/50"
                                                                : "border-gray-100 bg-white"
                                                        }`}
                                                >

                                                    <div className="flex flex-wrap items-center justify-between gap-3">

                                                        <h3
                                                            className={`text-lg font-extrabold sm:text-xl ${completed || active
                                                                    ? "text-[#60372c]"
                                                                    : "text-gray-400"
                                                                }`}
                                                        >
                                                            {step.title}
                                                        </h3>

                                                        {completed && (
                                                            <span className="rounded-full bg-green-100 px-4 py-1.5 text-xs font-bold text-green-700">
                                                                ✓ Completed
                                                            </span>
                                                        )}

                                                        {active && (
                                                            <span className="rounded-full bg-[#f2e2d5] px-4 py-1.5 text-xs font-bold text-[#8a5140]">
                                                                Current Status
                                                            </span>
                                                        )}

                                                    </div>

                                                    <p className="mt-2 text-sm leading-6 text-gray-500">
                                                        {step.description}
                                                    </p>

                                                </div>

                                            </div>
                                        );
                                    })}

                                </div>


                            </div>

                        )}

                    </div>

                    {/* PAYMENT SUMMARY */}
                    <div className="border-t border-[#eee3da] bg-[#fffaf6] p-6 sm:p-9">

                        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

                            <div>

                                <p className="text-xs font-bold uppercase tracking-[2px] text-[#a47a68]">
                                    Payment Information
                                </p>

                                <h3 className="mt-2 text-xl font-black text-[#60372c]">
                                    Order Summary
                                </h3>

                                <p className="mt-3 text-sm text-gray-500">
                                    Payment Method: <span className="font-bold text-[#60372c]">
                                        {order.paymentMethod || "Not provided"}
                                    </span>
                                </p>

                            </div>

                            <div className="w-full rounded-2xl bg-[#6b352b] p-6 text-white shadow-lg lg:w-auto lg:min-w-70">

                                <p className="text-xs font-bold uppercase tracking-[2px] text-[#f0cfc0]">
                                    Total Order Amount
                                </p>

                                <p className="mt-2 text-3xl font-black sm:text-4xl">
                                    ₹{Number(order.totalAmount || 0).toFixed(2)}
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* FOOTER */}
                    <div className="flex flex-col items-center justify-between gap-5 border-t border-[#eee3da] bg-white p-6 sm:flex-row sm:px-9">

                        <div className="text-center sm:text-left">

                            <p className="font-bold text-[#60372c]">
                                Thank you for choosing NBC ❤️
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                                Nothing Before Café · Sweetness in every moment.
                            </p>

                        </div>

                        <button
                            onClick={() => navigate("/my-orders")}
                            className="w-full rounded-xl bg-[#6b352b] px-8 py-4 font-bold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#a34e40] hover:shadow-lg sm:w-auto"
                        >
                            ← Back to My Orders
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default TrackOrder;
