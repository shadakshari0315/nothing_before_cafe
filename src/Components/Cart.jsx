
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Cart() {

    const navigate = useNavigate();

    const [cart, setCart] = useState([]);

    // FETCH CART ITEMS
    useEffect(() => {

        const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

        setCart(existingCart);

    }, []);

    // UPDATE CART
    function updateCart(updatedCart) {

        setCart(updatedCart);

        localStorage.setItem("cart", JSON.stringify(updatedCart));

    }

    // INCREASE QUANTITY
    function increaseQuantity(id) {

        const updatedCart = cart.map((item) =>
            item.id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );

        updateCart(updatedCart);

    }

    // DECREASE QUANTITY
    function decreaseQuantity(id) {

        const updatedCart = cart.map((item) =>
            item.id === id
                ? { ...item, quantity: Math.max(1, item.quantity - 1) }
                : item
        );

        updateCart(updatedCart);

    }

    // REMOVE ITEM
    function removeItem(id) {

        const updatedCart = cart.filter((item) => item.id !== id);

        updateCart(updatedCart);

    }

    // TOTAL ITEMS
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // TOTAL PRICE
    const totalAmount = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    // EMPTY CART
    if (cart.length === 0) {

        return (

            <div className="min-h-screen bg-[#fffaf5]">

                <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-5 py-28 text-center">

                    <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#f9e8df] text-6xl">
                        🍦
                    </div>

                    <h1 className="mt-7 text-3xl font-black text-[#542e26] md:text-4xl">
                        Your Cart is Empty!
                    </h1>

                    <p className="mt-3 max-w-md text-gray-500">
                        You haven't added any delicious ice cream to your cart yet.
                        Explore our flavours and find your favourite scoop.
                    </p>

                    <button
                        onClick={() => navigate("/flavours")}
                        className="mt-8 rounded-lg bg-[#6b352b] px-9 py-4 font-bold text-white transition hover:bg-[#a34e40]"
                    >
                        Explore Flavours
                    </button>

                </div>

            </div>

        );

    }

    return (

        <div className="min-h-screen bg-[#fffaf5]">

            {/* PAGE HEADER */}

            <div className="border-b border-[#eadbd4] bg-white">

                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-7 md:px-10">

                    <div>

                        <h1 className="text-3xl font-black text-[#542e26] md:text-4xl">
                            Shopping Cart
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Review your favourite ice creams before checkout.
                        </p>

                    </div>

                    <button
                        onClick={() => navigate("/flavours")}
                        className="hidden rounded-lg border border-[#6b352b] px-5 py-3 font-semibold text-[#6b352b] transition hover:bg-[#6b352b] hover:text-white sm:block"
                    >
                        Continue Shopping
                    </button>

                </div>

            </div>

            {/* MAIN CART SECTION */}

            <div className="mx-auto max-w-7xl px-5 py-10 md:px-10">

                <div className="mb-7 flex items-center justify-between">

                    <h2 className="text-xl font-bold text-[#542e26]">
                        Your Items ({totalItems})
                    </h2>

                    <span className="text-sm font-medium text-gray-500">
                        Price Details in INR
                    </span>

                </div>

                <div className="grid items-start gap-8 lg:grid-cols-3">

                    {/* LEFT PRODUCT SECTION */}

                    <div className="space-y-5 lg:col-span-2">

                        {cart.map((item) => (

                            <div
                                key={item.id}
                                className="rounded-2xl border border-[#eadbd4] bg-white p-5 shadow-sm transition hover:shadow-md"
                            >

                                <div className="flex flex-col gap-5 sm:flex-row">

                                    {/* PRODUCT IMAGE */}

                                    <div className="h-48 w-full overflow-hidden rounded-xl bg-[#f9e8df] sm:h-40 sm:w-44 sm:shrink-0">

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            onError={(e) => {
                                                e.currentTarget.src =
                                                    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500";
                                            }}
                                            className="h-full w-full object-cover transition duration-500 hover:scale-105"
                                        />

                                    </div>

                                    {/* PRODUCT INFORMATION */}

                                    <div className="flex flex-1 flex-col justify-between">

                                        <div>

                                            <div className="flex items-start justify-between gap-3">

                                                <div>

                                                    <h3 className="text-xl font-bold text-[#542e26]">
                                                        {item.name}
                                                    </h3>

                                                    <p className="mt-2 text-sm text-[#a34e40]">
                                                        {item.category}
                                                    </p>

                                                    <p className="mt-2 text-sm text-gray-500">
                                                        Flavour: {item.flavour}
                                                    </p>

                                                </div>

                                                <h3 className="whitespace-nowrap text-xl font-black text-[#6b352b]">
                                                    ₹{item.price * item.quantity}
                                                </h3>

                                            </div>

                                            <p className="mt-3 text-sm font-semibold text-gray-500">
                                                ₹{item.price} per scoop
                                            </p>

                                        </div>

                                        {/* QUANTITY AND REMOVE */}

                                        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

                                            <div className="flex items-center overflow-hidden rounded-lg border border-[#d9c2b8]">

                                                <button
                                                    onClick={() => decreaseQuantity(item.id)}
                                                    className="h-10 w-10 bg-[#fffaf5] text-xl font-bold text-[#6b352b] transition hover:bg-[#f9e8df]"
                                                >
                                                </button>

                                                <span className="flex h-10 w-12 items-center justify-center border-x border-[#d9c2b8] font-bold text-[#542e26]">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    onClick={() => increaseQuantity(item.id)}
                                                    className="h-10 w-10 bg-[#fffaf5] text-xl font-bold text-[#6b352b] transition hover:bg-[#f9e8df]"
                                                >
                                                    +
                                                </button>

                                            </div>

                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-sm font-semibold text-red-500 transition hover:text-red-700"
                                            >
                                                🗑 Remove
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                        {/* CONTINUE SHOPPING */}

                        <button
                            onClick={() => navigate("/flavours")}
                            className="mt-3 font-bold text-[#6b352b] transition hover:text-[#a34e40]"
                        >
                            ← Continue Shopping
                        </button>

                    </div>

                    {/* RIGHT ORDER SUMMARY */}

                    <div className="h-fit rounded-2xl border border-[#eadbd4] bg-white p-6 shadow-sm lg:sticky lg:top-8">

                        <h2 className="border-b border-[#eadbd4] pb-5 text-2xl font-black text-[#542e26]">
                            Order Summary
                        </h2>

                        {/* ITEM DETAILS */}

                        <div className="mt-6 flex justify-between text-gray-600">

                            <span>Total Items</span>

                            <span className="font-bold text-[#542e26]">
                                {totalItems}
                            </span>

                        </div>

                        <div className="mt-5 flex justify-between text-gray-600">

                            <span>Subtotal</span>

                            <span className="font-bold text-[#542e26]">
                                ₹{totalAmount}
                            </span>

                        </div>

                        <div className="mt-5 flex justify-between text-gray-600">

                            <span>Delivery Charges</span>

                            <span className="font-bold text-green-600">
                                FREE
                            </span>

                        </div>

                        {/* TOTAL */}

                        <div className="my-6 border-t border-dashed border-[#d9c2b8]"></div>

                        <div className="flex items-center justify-between">

                            <span className="text-lg font-bold text-[#542e26]">
                                Grand Total
                            </span>

                            <span className="text-2xl font-black text-[#6b352b]">
                                ₹{totalAmount}
                            </span>

                        </div>

                        {/* CHECKOUT */}

                        <button
                            onClick={() => {
                                const isLoggedIn =
                                    localStorage.getItem("isLoggedIn") === "true";

                                if (isLoggedIn) {
                                    navigate("/checkout");
                                } else {
                                    navigate("/login", {
                                        state: { from: "/checkout" }
                                    });
                                }
                            }}
                            className="mt-8 w-full rounded-xl bg-[#6b352b] py-4 font-bold text-white shadow-md transition hover:bg-[#a34e40] hover:shadow-lg"
                        >
                            Proceed to Checkout →
                        </button>

                        <div className="mt-5 flex items-center justify-center gap-2 text-sm text-gray-500">
                            <span>🔒</span>
                            <span>Safe and Secure Shopping</span>
                        </div>

                        <div className="mt-6 rounded-xl bg-[#fffaf5] p-4 text-center">

                            <p className="font-bold text-[#542e26]">
                                🍦 Sweetness Guaranteed!
                            </p>

                            <p className="mt-2 text-xs leading-5 text-gray-500">
                                Freshly prepared ice creams to make your day sweeter.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Cart;
