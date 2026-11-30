import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {

  const navigate = useNavigate();

  // GET LOGGED-IN USER
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  // GET CART ITEMS
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  // CUSTOMER DETAILS
  const [name, setName] = useState(currentUser?.name || "");
  const [email, setEmail] = useState(currentUser?.email || "");
  const [mobile, setMobile] = useState(currentUser?.mobile || "");

  // ADDRESS DETAILS
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  const [payment, setPayment] = useState("Cash on Delivery");

  const [error, setError] = useState("");

  // CALCULATE TOTAL
  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  const deliveryCharge = subtotal >= 500 ? 0 : 40;

  const totalAmount = subtotal + deliveryCharge;

  // PLACE ORDER
  function handlePlaceOrder(e) {

    e.preventDefault();

    setError("");

    if (!currentUser || localStorage.getItem("isLoggedIn") !== "true") {
      navigate("/login", {
        state: { from: "/checkout" }
      });
      return;
    }

    if (cart.length === 0) {
      setError("Your cart is empty!");
      return;
    }

    if (
      !name || !email || !mobile ||
      !address || !city || !state || !pincode
    ) {
      setError("Please fill all the required details!");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      setError("Enter a valid 10-digit mobile number!");
      return;
    }

    if (!/^\d{6}$/.test(pincode)) {
      setError("Enter a valid 6-digit PIN code!");
      return;
    }

    const newOrder = {
      orderId: "NBC" + Date.now(),
      userId: currentUser.id,
      customer: {
        name,
        email,
        mobile
      },
      deliveryAddress: {
        address,
        landmark,
        city,
        state,
        pincode
      },
      products: cart,
      subtotal,
      deliveryCharge,
      totalAmount,
      paymentMethod: payment,
      orderStatus: "Order Placed",
      orderDate: new Date().toLocaleString()
    };

    // SAVE ORDER
    let orders = JSON.parse(
      localStorage.getItem("orders")
    ) || [];

    orders.push(newOrder);

    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );

    // CLEAR CART AFTER ORDER
    localStorage.removeItem("cart");

    navigate("/order-success", {
      state: { order: newOrder }
    });

  }

  return (

    <div className="min-h-screen bg-[#fffaf5] px-5 py-12">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="mb-10 text-center">

          <h1 className="text-4xl font-black text-[#6b352b] sm:text-5xl">
            🍦 NBC Checkout
          </h1>

          <p className="mt-3 text-gray-500">
            Just a few more steps to enjoy your favourite scoops!
          </p>

        </div>

        {/* CHECKOUT LAYOUT */}

        <form
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 gap-10 lg:grid-cols-3"
        >

          {/* LEFT SECTION */}

          <div className="space-y-8 lg:col-span-2">

            {/* CUSTOMER INFORMATION */}

            <div className="rounded-3xl border border-[#f0e2d9] bg-white p-7 shadow-sm sm:p-9">

              <h2 className="mb-7 text-2xl font-black text-[#542e26]">
                01. Customer Information
              </h2>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                <div>
                  <label className="font-semibold text-[#542e26]">
                    Full Name
                  </label>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#e5d3ca] bg-[#fffdfb] px-4 py-4 outline-none focus:border-[#6b352b]"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#542e26]">
                    Mobile Number
                  </label>

                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#e5d3ca] bg-[#fffdfb] px-4 py-4 outline-none focus:border-[#6b352b]"
                    placeholder="Enter mobile number"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="font-semibold text-[#542e26]">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#e5d3ca] bg-[#fffdfb] px-4 py-4 outline-none focus:border-[#6b352b]"
                    placeholder="Enter email address"
                    required
                  />
                </div>

              </div>

            </div>

            {/* DELIVERY ADDRESS */}

            <div className="rounded-3xl border border-[#f0e2d9] bg-white p-7 shadow-sm sm:p-9">

              <h2 className="mb-7 text-2xl font-black text-[#542e26]">
                02. Delivery Address
              </h2>

              <div className="space-y-5">

                <div>
                  <label className="font-semibold text-[#542e26]">
                    House No. / Street Address
                  </label>

                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter your complete delivery address"
                    rows="3"
                    className="mt-2 w-full resize-none rounded-xl border border-[#e5d3ca] bg-[#fffdfb] px-4 py-4 outline-none focus:border-[#6b352b]"
                    required
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#542e26]">
                    Landmark (Optional)
                  </label>

                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="Nearby landmark"
                    className="mt-2 w-full rounded-xl border border-[#e5d3ca] bg-[#fffdfb] px-4 py-4 outline-none focus:border-[#6b352b]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>
                    <label className="font-semibold text-[#542e26]">
                      City
                    </label>

                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Enter city"
                      className="mt-2 w-full rounded-xl border border-[#e5d3ca] bg-[#fffdfb] px-4 py-4 outline-none focus:border-[#6b352b]"
                      required
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#542e26]">
                      State
                    </label>

                    <input
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="Enter state"
                      className="mt-2 w-full rounded-xl border border-[#e5d3ca] bg-[#fffdfb] px-4 py-4 outline-none focus:border-[#6b352b]"
                      required
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#542e26]">
                      PIN Code
                    </label>

                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="6-digit PIN code"
                      maxLength="6"
                      className="mt-2 w-full rounded-xl border border-[#e5d3ca] bg-[#fffdfb] px-4 py-4 outline-none focus:border-[#6b352b]"
                      required
                    />
                  </div>

                </div>

              </div>

            </div>

            {/* PAYMENT METHOD */}

            <div className="rounded-3xl border border-[#f0e2d9] bg-white p-7 shadow-sm sm:p-9">

              <h2 className="mb-7 text-2xl font-black text-[#542e26]">
                03. Payment Method
              </h2>

              <label className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-[#6b352b] bg-[#fff8f2] p-5">

                <input
                  type="radio"
                  name="payment"
                  value="Cash on Delivery"
                  checked={payment === "Cash on Delivery"}
                  onChange={(e) => setPayment(e.target.value)}
                  className="h-5 w-5 accent-[#6b352b]"
                />

                <div>
                  <p className="font-bold text-[#542e26]">
                    Cash on Delivery
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Pay when your delicious order arrives.
                  </p>
                </div>

                <span className="ml-auto text-2xl">💵</span>

              </label>

            </div>

          </div>

          {/* RIGHT SECTION - ORDER SUMMARY */}

          <div>

            <div className="sticky top-8 rounded-3xl border border-[#f0e2d9] bg-white p-7 shadow-sm">

              <h2 className="mb-7 text-2xl font-black text-[#542e26]">
                Your Order
              </h2>

              {/* PRODUCTS */}

              <div className="max-h-80 space-y-5 overflow-y-auto">

                {cart.map((item) => (

                  <div
                    key={item.id}
                    className="flex items-center gap-4"
                  >

                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-20 w-20 rounded-xl bg-[#fff5ee] object-contain p-2"
                    />

                    <div className="min-w-0 flex-1">

                      <h3 className="truncate font-bold text-[#542e26]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>

                      <p className="mt-1 font-bold text-[#a34e40]">
                        ₹{Number(item.price) * Number(item.quantity)}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

              <div className="my-7 border-t border-dashed border-[#e5d3ca]"></div>

              {/* PRICE DETAILS */}

              <div className="space-y-4">

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charge</span>

                  <span>
                    {deliveryCharge === 0
                      ? "FREE"
                      : `₹${deliveryCharge}`}
                  </span>
                </div>

                <div className="border-t border-[#eee0d7] pt-5">

                  <div className="flex justify-between text-xl font-black text-[#542e26]">
                    <span>Total Amount</span>
                    <span>₹{totalAmount.toFixed(2)}</span>
                  </div>

                </div>

              </div>

              {/* ERROR */}

              {error && (

                <p className="mt-5 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-600">
                  {error}
                </p>

              )}

              {/* PLACE ORDER */}

              <button
                type="submit"
                className="mt-8 w-full rounded-xl bg-[#6b352b] py-4 text-lg font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#a34e40]"
              >
                Place Order →
              </button>

              <button
                type="button"
                onClick={() => navigate("/cart")}
                className="mt-4 w-full rounded-xl border border-[#e5d3ca] py-3 font-bold text-[#6b352b] transition hover:bg-[#fff5ee]"
              >
                ← Back to Cart
              </button>

              <p className="mt-6 text-center text-xs text-gray-400">
                🔒 Your order details are handled securely.
              </p>

            </div>

          </div>

        </form>

      </div>

    </div>

  );

}

export default Checkout;
