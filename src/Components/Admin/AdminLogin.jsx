
import React, { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";

function AdminLogin() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    setError("");

    if (
      email.trim() === "admin@nbc.com" &&
      password === "admin123"
    ) {
      localStorage.setItem("isAdminLoggedIn", "true");
      navigate("/admin/dashboard");
    } else {
      setError("Invalid email or password");
    }
  }

  // Redirect already logged-in admin
  if (localStorage.getItem("isAdminLoggedIn") === "true") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-[#FFFAF5] flex items-center justify-center px-6 py-12 relative overflow-hidden">

      {/* Background Effects */}

      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#F9E8DF] rounded-full blur-[120px]"></div>

      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#A34E40]/10 rounded-full blur-[130px]"></div>

      {/* Main Container */}

      <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 items-center gap-12 lg:gap-24">

        {/* LEFT SIDE - BRANDING */}

        <div className="flex flex-col items-center text-center px-5 py-10">

          {/* Logo */}

          <div className="w-44 h-44 border-2 border-[#A34E40] rounded-full flex flex-col items-center justify-center shadow-xl shadow-[#A34E40]/10 mb-10">

            <span className="text-4xl text-[#A34E40]">♛</span>

            <span className="text-4xl font-bold tracking-widest text-[#6B352B]">
              NBC
            </span>

          </div>

          <h1 className="text-6xl font-bold tracking-[0.2em] text-[#6B352B]">
            NBC
          </h1>

          <h2 className="text-xl tracking-[0.2em] text-[#A34E40] mt-5">
            NOTHING BEFORE CAFÉ
          </h2>

          <div className="w-28 h-0.5 bg-[#A34E40] my-9"></div>

          <p className="text-[#8B6259] text-lg leading-9 max-w-md">
            Welcome to the NBC Administration Portal.
            Manage your products, orders and customers
            with a smooth and simple experience.
          </p>

        </div>

        {/* RIGHT SIDE - LOGIN CARD */}

        <div className="w-full max-w-xl mx-auto">

          <div className="bg-white/80 backdrop-blur-2xl border border-[#E8CFC5] rounded-[35px] p-9 sm:p-14 lg:p-16 shadow-[0_20px_80px_rgba(107,53,43,0.12)]">

            {/* Card Heading */}

            <div className="mb-14">

              <h2 className="text-3xl font-bold text-[#6B352B]">
                Admin Login
              </h2>

              <p className="text-[#9B756B] text-base mt-3">
                Sign in to access your admin dashboard.
              </p>

            </div>

            {/* Login Form */}

            <form onSubmit={handleLogin} className="space-y-10">

              {/* Email */}

              <div>

                <label className="block text-[#542E26] text-base font-semibold mb-4">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  required
                  className="w-full h-12 bg-[#FFFAF5] border border-[#E8CFC5] rounded-2xl px-6 text-base text-[#542E26] placeholder-[#B99B91] outline-none focus:border-[#A34E40] focus:ring-4 focus:ring-[#A34E40]/10 transition duration-300"
                />

              </div>

              {/* Password */}

              <div>

                <label className="block text-[#542E26] text-base font-semibold mb-4">
                  Password
                </label>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    required
                    className="w-full h-12 bg-[#FFFAF5] border border-[#E8CFC5] rounded-2xl px-6 pr-24 text-base text-[#542E26] placeholder-[#B99B91] outline-none focus:border-[#A34E40] focus:ring-4 focus:ring-[#A34E40]/10 transition duration-300"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-6 top-1/2 -translate-y-1/2 text-[#A34E40] font-semibold text-sm"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              {/* Error */}

              {error && (
                <p className="text-red-600 text-sm font-medium">
                  {error}
                </p>
              )}

              {/* Login Button */}

              <button
                type="submit"
                className="w-full h-12 bg-linear-to-r from-[#6B352B] to-[#A34E40] text-white text-lg font-bold rounded-2xl shadow-xl shadow-[#6B352B]/20 hover:shadow-2xl hover:opacity-95 active:scale-[0.98] transition duration-300"
              >
                Login to Dashboard →
              </button>

            </form>

            {/* Footer */}

            <div className="mt-14 pt-8 border-t border-[#E8CFC5] text-center">

              <p className="text-[#A58B83] text-sm tracking-widest">
                NBC · NOTHING BEFORE CAFÉ
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminLogin;
