
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Login() {

    const navigate = useNavigate();
    const location = useLocation();

    const [isRegister, setIsRegister] = useState(false);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // LOGIN AND REGISTER
    function handleSubmit(e) {

        e.preventDefault();

        setError("");
        setSuccess("");

        let users = JSON.parse(localStorage.getItem("users")) || [];

        // REGISTER
        if (isRegister) {

            if (!name || !email || !mobile || !password || !confirmPassword) {
                setError("Please fill all the fields!");
                return;
            }

            if (!/^\d{10}$/.test(mobile)) {
                setError("Enter a valid 10-digit mobile number!");
                return;
            }

            if (password.length < 6) {
                setError("Password must contain at least 6 characters!");
                return;
            }

            if (password !== confirmPassword) {
                setError("Passwords do not match!");
                return;
            }

            const existingUser = users.find(
                (user) => user.email.toLowerCase() === email.trim().toLowerCase()
            );

            if (existingUser) {
                setError("Email already registered! Please login.");
                return;
            }

            const newUser = {
                id: Date.now(),
                name,
                email: email.trim().toLowerCase(),
                mobile,
                password
            };

            users.push(newUser);

            localStorage.setItem("users", JSON.stringify(users));


            localStorage.setItem("isLoggedIn", "true");

            localStorage.setItem(
                "currentUser",
                JSON.stringify(user)
            );

            navigate(location.state?.from?.pathname || "/checkout", {
                replace: true
            });


        }

        // LOGIN
        else {

            if (!email || !password) {
                setError("Please enter email and password!");
                return;
            }

            const loggedUser = users.find(
                (user) =>
                    user.email === email.trim().toLowerCase() &&
                    user.password === password
            );

            if (!loggedUser) {
                setError("Invalid email or password!");
                return;
            }

            localStorage.setItem("isLoggedIn", "true");

            localStorage.setItem("currentUser", JSON.stringify({
                id: loggedUser.id,
                name: loggedUser.name,
                email: loggedUser.email,
                mobile: loggedUser.mobile
            }));

            navigate(location.state?.from || "/", {
                replace: true
            });

        }

    }

    return (

        <div className="flex min-h-screen items-center justify-center bg-[#fffaf5] px-5 py-12">

            <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl md:p-10">

                {/* BRAND */}

                <div className="text-center">

                    <h1 className="text-4xl font-black text-[#6b352b]">
                        🍦 NBC
                    </h1>

                    <h2 className="mt-5 text-3xl font-black text-[#542e26]">
                        {isRegister ? "Create Account" : "Welcome Back!"}
                    </h2>

                    <p className="mt-3 text-sm text-gray-500">
                        {isRegister
                            ? "Join us and enjoy your favourite ice creams."
                            : "Login to continue your delicious shopping."}
                    </p>

                </div>

                {/* FORM */}

                <form onSubmit={handleSubmit} className="mt-8">

                    {isRegister && (

                        <>
                            <label className="font-semibold text-[#542e26]">
                                Full Name
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                className="mb-5 mt-2 w-full rounded-xl border border-[#e5d3ca] px-4 py-3 outline-none focus:border-[#6b352b]"
                            />

                            <label className="font-semibold text-[#542e26]">
                                Mobile Number
                            </label>

                            <input
                                type="tel"
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value)}
                                placeholder="Enter mobile number"
                                className="mb-5 mt-2 w-full rounded-xl border border-[#e5d3ca] px-4 py-3 outline-none focus:border-[#6b352b]"
                            />

                        </>

                    )}

                    <label className="font-semibold text-[#542e26]">
                        Email Address
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="mb-5 mt-2 w-full rounded-xl border border-[#e5d3ca] px-4 py-3 outline-none focus:border-[#6b352b]"
                    />

                    <label className="font-semibold text-[#542e26]">
                        Password
                    </label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="mb-5 mt-2 w-full rounded-xl border border-[#e5d3ca] px-4 py-3 outline-none focus:border-[#6b352b]"
                    />

                    {isRegister && (

                        <>
                            <label className="font-semibold text-[#542e26]">
                                Confirm Password
                            </label>

                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Confirm your password"
                                className="mb-5 mt-2 w-full rounded-xl border border-[#e5d3ca] px-4 py-3 outline-none focus:border-[#6b352b]"
                            />
                        </>

                    )}

                    {/* ERROR */}

                    {error && (

                        <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-600">
                            {error}
                        </p>

                    )}

                    {/* SUCCESS */}

                    {success && (

                        <p className="mb-4 rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-700">
                            {success}
                        </p>

                    )}

                    <button
                        type="submit"
                        className="w-full rounded-xl bg-[#6b352b] py-4 font-bold text-white transition hover:bg-[#a34e40]"
                    >
                        {isRegister ? "Create Account" : "Login"}
                    </button>

                </form>

                {/* SWITCH LOGIN / REGISTER */}

                <div className="mt-7 text-center">

                    <p className="text-sm text-gray-500">

                        {isRegister
                            ? "Already have an account?"
                            : "Don't have an account?"}

                        <button
                            onClick={() => {
                                setIsRegister(!isRegister);
                                setError("");
                                setSuccess("");
                            }}
                            className="ml-2 font-bold text-[#a34e40] hover:underline"
                        >
                            {isRegister ? "Login" : "Create Account"}
                        </button>

                    </p>

                </div>

                <button
                    onClick={() => navigate("/cart")}
                    className="mt-6 w-full text-center font-semibold text-[#6b352b] hover:text-[#a34e40]"
                >
                    ← Back to Cart
                </button>

                <p className="mt-7 text-center text-xs text-gray-400">
                    Nothing Before Café · Sweetness in Every Scoop
                </p>

            </div>

        </div>

    );

}

export default Login;
