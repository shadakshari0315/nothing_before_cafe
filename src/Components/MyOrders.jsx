
import React from "react";
import { useNavigate } from "react-router-dom";

function MyOrders() {
    const navigate = useNavigate();

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    const allOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
    );

    // GET CURRENT USER ORDERS
    const myOrders = currentUser
        ? allOrders
            .filter((order) => order.userId === currentUser.id)
            .reverse()
        : [];

    // ORDER STATUS COLORS
    const getStatusStyle = (status) => {
        switch (status?.toLowerCase()) {
            case "delivered":
                return "bg-green-100 text-green-700";

            case "pending":
                return "bg-yellow-100 text-yellow-700";

            case "cancelled":
                return "bg-red-100 text-red-700";

            case "processing":
                return "bg-blue-100 text-blue-700";

            default:
                return "bg-orange-100 text-orange-700";
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#faf5ef] px-4 py-10 sm:px-8 lg:px-12">

            {/* FULL WIDTH CONTAINER */}
            <div className="mx-auto w-full max-w-none">

                {/* HEADER */}
                <div className="mb-12 w-full text-center">

                    <span className="inline-block rounded-full bg-[#f3e4d8] px-5 py-2 text-sm font-bold text-[#8a5140]">
                        YOUR NBC EXPERIENCE
                    </span>

                    <h1 className="mt-5 text-4xl font-black tracking-tight text-[#60372c] sm:text-5xl">
                        My Orders 🍦
                    </h1>

                    <p className="mt-3 text-gray-500">
                        Every order brings a little sweetness to your day.
                    </p>

                </div>

                {/* NO ORDERS */}
                {myOrders.length === 0 ? (

                    <div className="mx-auto w-full rounded-[30px] border border-[#eadbd0] bg-white px-6 py-20 text-center shadow-[0_12px_40px_rgba(92,54,37,0.07)]">

                        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#fff1e5] text-5xl">
                            🛍️
                        </div>

                        <h2 className="mt-7 text-2xl font-black text-[#60372c]">
                            No Orders Yet!
                        </h2>

                        <p className="mt-3 text-gray-500">
                            Your next favourite flavour is waiting for you.
                            Explore our delicious ice creams!
                        </p>

                        <button
                            onClick={() => navigate("/flavours")}
                            className="mt-8 rounded-xl bg-[#713e30] px-9 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#a34e40]"
                        >
                            Explore Flavours →
                        </button>

                    </div>

                ) : (

                    /* ORDER LIST - FULL WIDTH */
                    <div className="flex w-full flex-col gap-8">

                        {myOrders.map((order) => (

                            <div
                                key={order.orderId}
                                className="w-full min-w-0 overflow-hidden rounded-[28px] border border-[#eadbd0] bg-white shadow-[0_8px_30px_rgba(87,48,34,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(87,48,34,0.13)]"
                            >

                                {/* ORDER HEADER */}
                                <div className="flex w-full flex-col justify-between gap-5 border-b border-dashed border-[#e8d8cc] bg-linear-to-r from-[#fffaf5] to-[#fff3e9] p-6 sm:flex-row sm:items-center sm:p-8">

                                    <div className="min-w-0">

                                        <p className="text-xs font-bold uppercase tracking-[2px] text-[#a47a68]">
                                            Order Reference
                                        </p>

                                        <h2 className="mt-2 break-all text-xl font-black text-[#60372c]">
                                            #{order.orderId}
                                        </h2>

                                        <p className="mt-2 text-sm text-gray-500">
                                            📅 {order.orderDate}
                                        </p>

                                    </div>

                                    <div className="flex flex-col items-start gap-2 sm:items-end">

                                        <span
                                            className={`w-fit rounded-full px-5 py-2 text-sm font-bold ${getStatusStyle(order.orderStatus)}`}
                                        >
                                            ● {order.orderStatus}
                                        </span>

                                        <p className="text-xs text-gray-400">
                                            Order Status
                                        </p>

                                    </div>

                                </div>

                                {/* PRODUCTS SECTION */}
                                <div className="w-full p-5 sm:p-8">

                                    <h3 className="mb-5 text-sm font-extrabold uppercase tracking-widest text-[#9a7768]">
                                        Order Items
                                    </h3>

                                    <div className="flex w-full flex-col gap-4">

                                        {order.products.map((item, index) => (

                                            <div
                                                key={`${order.orderId}-${item.id}-${index}`}
                                                className="flex w-full min-w-0 flex-col gap-4 rounded-2xl border border-[#f0e6df] bg-[#fffdfa] p-4 transition hover:border-[#d9b9a7] sm:flex-row sm:items-center"
                                            >

                                                {/* PRODUCT IMAGE */}
                                                <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#fff0e4]">

                                                    <img
                                                        src={item.image}
                                                        alt={item.title}
                                                        className="h-full w-full object-contain p-2"
                                                    />

                                                </div>

                                                {/* PRODUCT DETAILS */}
                                                <div className="min-w-0 flex-1">

                                                    <h4 className="wrap-break-word text-lg font-extrabold text-[#60372c]">
                                                        {item.title}
                                                    </h4>

                                                    <p className="mt-2 text-sm text-gray-500">
                                                        Quantity: {item.quantity}
                                                    </p>

                                                    <p className="mt-1 text-sm text-gray-400">
                                                        ₹{Number(item.price).toFixed(2)} per item
                                                    </p>

                                                </div>

                                                {/* PRODUCT SUBTOTAL */}
                                                <div className="shrink-0 text-left sm:text-right">

                                                    <p className="text-xs font-semibold uppercase text-gray-400">
                                                        Subtotal
                                                    </p>

                                                    <p className="mt-1 text-xl font-black text-[#a34e40]">
                                                        ₹{(
                                                            Number(item.price) *
                                                            Number(item.quantity)
                                                        ).toFixed(2)}
                                                    </p>

                                                </div>

                                            </div>

                                        ))}

                                    </div>

                                </div>

                                {/* ORDER FOOTER */}
                                <div className="w-full border-t border-[#eee3da] bg-[#fffaf6] p-5 sm:p-8">

                                    <div className="flex w-full flex-col justify-between gap-6 sm:flex-row sm:items-center">

                                        {/* PAYMENT */}
                                        <div>

                                            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                                                Payment Information
                                            </p>

                                            <p className="mt-2 font-bold text-[#60372c]">
                                                💳 {order.paymentMethod}
                                            </p>

                                        </div>

                                        {/* TOTAL AMOUNT */}
                                        <div className="w-full rounded-2xl bg-[#6b352b] px-7 py-5 text-white shadow-lg sm:w-auto sm:min-w-55">

                                            <p className="text-xs font-semibold uppercase tracking-widest text-[#f0cfc0]">
                                                Total Amount
                                            </p>

                                            <p className="mt-2 text-3xl font-black">
                                                ₹{Number(order.totalAmount).toFixed(2)}
                                            </p>

                                        </div>
                                        <button
                                            onClick={() => navigate(`/track-order/${order.orderId}`)}
                                            className="mt-4 w-full rounded-xl border-2 border-[#6b352b] px-6 py-3 font-bold text-[#6b352b] transition hover:bg-[#6b352b] hover:text-white"
                                        >
                                            🚚 Track Order →
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default MyOrders;
