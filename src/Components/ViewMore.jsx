
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

function ViewMore() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [icecream, setIcecream] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // FETCH SINGLE ICE CREAM
    useEffect(() => {

        axios.get(`http://localhost:4000/ice-cream/${id}`)
            .then((response) => {
                setIcecream(response.data);
                setLoading(false);
            })
            .catch((error) => {
                console.log(error);
                setError("Ice cream not found!");
                setLoading(false);
            });

    }, [id]);

    // ADD TO CART
    function addToCart() {

        const cartItem = {
            ...icecream,
            quantity: quantity
        };

        let existingCart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingItem = existingCart.find(
            (item) => item.id === icecream.id
        );

        if (existingItem) {

            existingCart = existingCart.map((item) =>
                item.id === icecream.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            );

        } else {

            existingCart.push(cartItem);

        }

        localStorage.setItem("cart", JSON.stringify(existingCart));

        alert("Ice cream added to cart!");

        navigate("/cart");

    }

    // LOADING
    if (loading) {

        return (
            <div className="flex min-h-screen items-center justify-center bg-[#fffaf5]">

                <h2 className="text-2xl font-bold text-[#6b352b]">
                    Loading Ice Cream... 🍦
                </h2>

            </div>
        );

    }

    // ERROR
    if (error) {

        return (
            <div className="flex min-h-screen items-center justify-center bg-[#fffaf5]">

                <div className="text-center">

                    <h2 className="text-2xl font-bold text-red-600">
                        {error}
                    </h2>

                    <button
                        onClick={() => navigate("/flavours")}
                        className="mt-5 rounded-full bg-[#6b352b] px-6 py-3 text-white"
                    >
                        Back to Flavours
                    </button>

                </div>

            </div>
        );

    }

    return (

        <div className="min-h-screen bg-[#fffaf5]">

            {/* PRODUCT DETAILS */}

            <div className="px-5 py-12 md:px-12 lg:px-20">

                <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 rounded-[35px] bg-[#f9e8df] p-6 shadow-xl md:grid-cols-2 md:p-12 lg:p-16">

                    {/* CLOSE BUTTON */}

                    <button
                        onClick={() => navigate("/flavours")}
                        className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#6b352b] text-2xl font-bold text-white transition hover:bg-[#a34e40] hover:scale-110"
                    >
                        ×
                    </button>

                    {/* PRODUCT IMAGE */}

                    <div className="overflow-hidden rounded-[30px]">

                        <img
                            src={icecream.image}
                            alt={icecream.name}
                            onError={(e) => {
                                e.currentTarget.src =
                                    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900";
                            }}
                            className="h-[400px] w-full object-cover transition duration-500 hover:scale-105 md:h-[550px]"
                        />

                    </div>

                    {/* PRODUCT INFORMATION */}

                    <div className="flex flex-col justify-center">

                        <p className="font-bold uppercase tracking-[4px] text-[#a34e40]">
                            Nothing Before Café
                        </p>

                        <span className="mt-5 w-fit rounded-full bg-white px-5 py-2 text-sm font-bold text-[#6b352b]">
                            {icecream.category}
                        </span>

                        <h1 className="mt-6 text-4xl font-black leading-tight text-[#542e26] md:text-6xl">
                            {icecream.name}
                        </h1>

                        <p className="mt-5 text-lg leading-8 text-[#76584f]">
                            {icecream.description ||
                                "Enjoy our delicious and creamy ice cream made with love and the finest ingredients."}
                        </p>

                        <p className="mt-5 text-base font-semibold text-[#a66c5b]">
                            Flavour: {icecream.flavour}
                        </p>

                        <div className="mt-7">

                            <h2 className="text-4xl font-black text-[#6b352b]">
                                ₹{icecream.price}
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Price per scoop
                            </p>

                        </div>

                        {/* QUANTITY */}

                        <div className="mt-8">

                            <h3 className="mb-4 font-bold text-[#542e26]">
                                Select Quantity
                            </h3>

                            <div className="flex items-center gap-6">

                                <button
                                    onClick={() =>
                                        setQuantity(quantity > 1 ? quantity - 1 : 1)
                                    }
                                    className="h-12 w-12 rounded-full bg-[#6b352b] text-2xl font-bold text-white transition hover:bg-[#a34e40]"
                                >
                                    -
                                </button>

                                <span className="text-2xl font-bold text-[#542e26]">
                                    {quantity}
                                </span>

                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="h-12 w-12 rounded-full bg-[#6b352b] text-2xl font-bold text-white transition hover:bg-[#a34e40]"
                                >
                                    +
                                </button>

                            </div>

                        </div>

                        {/* TOTAL PRICE */}

                        <div className="mt-7 rounded-2xl">

                            <p className="text-sm font-semibold text-gray-500">
                                Total Amount
                            </p>

                            <h2 className="mt-2 text-3xl font-black text-[#6b352b]">
                                ₹{icecream.price * quantity}
                            </h2>

                        </div>

                        {/* ADD TO CART */}

                        <button
                            onClick={addToCart}
                            className="mt-8 w-full rounded-full bg-[#6b352b] px-8 py-5 text-lg font-bold text-white shadow-lg transition hover:bg-[#a34e40] hover:shadow-xl"
                        >
                            🛒 Add to Cart
                        </button>

                    </div>

                </div>

            </div>

            {/* FOOTER */}

            <div className="bg-[#542e26] px-6 pb-8 pt-16 text-white">

                <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">

                    {/* BRAND */}

                    <div>

                        <h2 className="text-3xl font-black text-[#f5c9b6]">
                            🍦 NBC
                        </h2>

                        <h3 className="mt-3 text-xl font-bold">
                            Nothing Before Café
                        </h3>

                        <p className="mt-4 max-w-sm leading-7 text-[#e8cfc4]">
                            Every scoop brings a little happiness.
                            Enjoy delicious flavours, creamy textures
                            and unforgettable sweetness with us.
                        </p>

                    </div>

                    {/* QUICK LINKS */}

                    <div>

                        <h3 className="text-xl font-bold text-[#f5c9b6]">
                            Quick Links
                        </h3>

                        <div className="mt-5 flex flex-col gap-3 text-[#e8cfc4]">

                            <Link to="/" className="transition hover:text-white">
                                Home
                            </Link>

                            <Link to="/flavours" className="transition hover:text-white">
                                Our Flavours
                            </Link>

                            <Link to="/cart" className="transition hover:text-white">
                                My Cart
                            </Link>

                        </div>

                    </div>

                    {/* CONTACT */}

                    <div>

                        <h3 className="text-xl font-bold text-[#f5c9b6]">
                            Contact Us
                        </h3>

                        <div className="mt-5 flex flex-col gap-4 text-[#e8cfc4]">

                            <p>📍 Nothing Before Café</p>

                            <p>🍨 Freshness in Every Scoop</p>

                            <p>💌 We Love Making You Happy!</p>

                        </div>

                    </div>

                </div>

                <div className="mx-auto mt-12 max-w-7xl border-t border-[#8c6257] pt-6 text-center">

                    <p className="text-sm text-[#e8cfc4]">
                        © 2026 Nothing Before Café. All Rights Reserved.
                    </p>

                    <p className="mt-2 text-sm font-semibold text-[#f5c9b6]">
                        Made with ❤️ and Ice Cream
                    </p>

                </div>

            </div>

        </div>

    );

}

export default ViewMore;
