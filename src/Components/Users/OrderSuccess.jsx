
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  // GET ORDER DETAILS
  const order =
    location.state?.order ||
    JSON.parse(localStorage.getItem("orders") || "[]").slice(-1)[0];

  // HANDLE DIRECT PAGE REFRESH
  if (!order) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#fffaf5] px-5 text-center">
        <div className="text-7xl">🛍️</div>

        <h1 className="mt-6 text-3xl font-black text-[#6b352b]">
          No Order Found!
        </h1>

        <p className="mt-3 text-gray-500">
          Please place an order before viewing this page.
        </p>

        <button
          onClick={() => navigate("/flavours")}
          className="mt-7 rounded-xl bg-[#6b352b] px-8 py-4 font-bold text-white transition hover:bg-[#a34e40]"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  // SAFE ORDER VALUES
  const customer = order.customer || {};
  const address = order.deliveryAddress || {};
  const products = order.products || [];

  const subtotal =
    order.subtotal ??
    products.reduce(
      (sum, item) =>
        sum + Number(item.price || 0) * Number(item.quantity || 0),
      0
    );

  const deliveryCharge = Number(order.deliveryCharge || 0);

  const totalAmount =
    order.totalAmount ??
    Number(subtotal) + deliveryCharge;

  const status = order.orderStatus || "Order Placed";

  return (
    <div className="min-h-screen w-full bg-[#faf5ef] px-4 py-8 sm:px-7 lg:px-10">

      {/* FULL WIDTH MAIN CONTAINER */}
      <div className="mx-auto w-full max-w-none">

        {/* MAIN ORDER CARD */}
        <div className="w-full overflow-hidden rounded-3xl border border-[#eadbd0] bg-white shadow-[0_12px_45px_rgba(83,46,34,0.10)]">

          {/* SUCCESS HEADER */}
          <div className="relative overflow-hidden bg-[#6b352b] px-5 py-12 text-center text-white sm:px-10 sm:py-14">

            <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-white/5" />
            <div className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-white/5" />

            <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/30 bg-white text-5xl text-green-600 shadow-xl">
              ✓
            </div>

            <h1 className="relative mt-6 text-3xl font-black sm:text-5xl">
              Order Placed Successfully!
            </h1>

            <p className="relative mt-4 text-base text-[#f9e8df] sm:text-lg">
              Thank you for choosing Nothing Before Café.
            </p>

            <p className="relative mt-2 text-sm text-[#f9e8df]">
              Your delicious treats are getting ready! 🍦
            </p>

          </div>

          {/* ORDER ID SECTION */}
          <div className="border-b border-[#eee2d9] p-5 sm:p-8">

            <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#ead7cc] bg-[#fff8f2] p-6 sm:flex-row sm:px-9">

              <div className="text-center sm:text-left">

                <p className="text-xs font-bold uppercase tracking-[2px] text-[#a47a68]">
                  Your Order ID
                </p>

                <h2 className="mt-2 break-all text-2xl font-black text-[#6b352b] sm:text-3xl">
                  #{order.orderId}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  📅 Order Date: {order.orderDate}
                </p>

              </div>

              <div className="rounded-xl bg-green-50 px-6 py-4 text-center">

                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Order Status
                </p>

                <p className="mt-2 font-extrabold text-green-700">
                  ✓ {status}
                </p>

              </div>

            </div>

          </div>

          {/* DELIVERY DETAILS */}
          <div className="p-5 sm:p-8">

            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff0e5] text-xl">
                📦
              </div>

              <div>
                <h2 className="text-xl font-black text-[#542e26]">
                  Delivery Details
                </h2>

                <p className="text-sm text-gray-500">
                  Your delivery information
                </p>
              </div>

            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              {/* CUSTOMER NAME */}
              <div className="rounded-2xl border border-[#eee3da] bg-[#fffdfa] p-5 transition hover:border-[#d9b9a7]">

                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Customer Name
                </p>

                <p className="mt-2 wrap-break-word font-bold text-[#542e26]">
                  {customer.name || "Not provided"}
                </p>

              </div>

              {/* MOBILE */}
              <div className="rounded-2xl border border-[#eee3da] bg-[#fffdfa] p-5 transition hover:border-[#d9b9a7]">

                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Mobile Number
                </p>

                <p className="mt-2 font-bold text-[#542e26]">
                  {customer.mobile || "Not provided"}
                </p>

              </div>

              {/* EMAIL */}
              <div className="rounded-2xl border border-[#eee3da] bg-[#fffdfa] p-5 transition hover:border-[#d9b9a7] sm:col-span-2">

                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Email Address
                </p>

                <p className="mt-2 break-all font-bold text-[#542e26]">
                  {customer.email || "Not provided"}
                </p>

              </div>

              {/* DELIVERY ADDRESS */}
              <div className="rounded-2xl border border-[#eee3da] bg-[#fffdfa] p-5 transition hover:border-[#d9b9a7] sm:col-span-2">

                <div className="flex items-center gap-2">

                  <span className="text-xl">📍</span>

                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Delivery Address
                  </p>

                </div>

                <p className="mt-3 wrap-break-word font-bold text-[#542e26]">
                  {address.address || "Not provided"}
                </p>

                {address.landmark && (
                  <p className="mt-2 text-sm text-gray-500">
                    Landmark: {address.landmark}
                  </p>
                )}

                <p className="mt-2 text-sm text-gray-500">
                  {[address.city, address.state]
                    .filter(Boolean)
                    .join(", ")}

                  {address.pincode && ` - ${address.pincode}`}
                </p>

              </div>

            </div>

          </div>

          {/* ORDERED ITEMS */}
          <div className="border-t border-[#eee3da] p-5 sm:p-8">

            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff0e5] text-xl">
                🍨
              </div>

              <div>
                <h2 className="text-xl font-black text-[#542e26]">
                  Your Ordered Items
                </h2>

                <p className="text-sm text-gray-500">
                  {products.length} product(s) in your order
                </p>
              </div>

            </div>

            <div className="space-y-4">

              {products.map((item, index) => (

                <div
                  key={`${item.id}-${index}`}
                  className="flex w-full flex-col gap-4 rounded-2xl border border-[#eee3da] bg-[#fffdfa] p-4 transition duration-300 hover:border-[#d9b9a7] hover:shadow-md sm:flex-row sm:items-center sm:p-5"
                >

                  {/* PRODUCT IMAGE */}
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#fff0e5]">

                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain p-2"
                    />

                  </div>

                  {/* PRODUCT INFO */}
                  <div className="min-w-0 flex-1">

                    <h3 className="wrap-break-word text-lg font-extrabold text-[#542e26]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                      ₹{Number(item.price).toFixed(2)} per item
                    </p>

                  </div>

                  {/* ITEM TOTAL */}
                  <div className="shrink-0 text-left sm:text-right">

                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Subtotal
                    </p>

                    <p className="mt-2 text-xl font-black text-[#a34e40]">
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

          {/* PAYMENT SUMMARY */}
          <div className="border-t border-[#eee3da] bg-[#fffaf6] p-5 sm:p-8">

            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3e4d8] text-xl">
                💳
              </div>

              <div>
                <h2 className="text-xl font-black text-[#542e26]">
                  Payment Summary
                </h2>

                <p className="text-sm text-gray-500">
                  Complete breakdown of your order
                </p>
              </div>

            </div>

            <div className="rounded-2xl border border-[#eadbd0] bg-white p-6 sm:p-8">

              <div className="space-y-5">

                {/* SUBTOTAL */}
                <div className="flex justify-between gap-4 text-gray-600">

                  <span>Subtotal</span>

                  <span className="font-semibold text-[#542e26]">
                    ₹{Number(subtotal).toFixed(2)}
                  </span>

                </div>

                {/* DELIVERY */}
                <div className="flex justify-between gap-4 text-gray-600">

                  <span>Delivery Charge</span>

                  <span className="font-semibold text-[#542e26]">
                    {deliveryCharge === 0
                      ? "FREE"
                      : `₹${deliveryCharge.toFixed(2)}`}
                  </span>

                </div>

                {/* PAYMENT METHOD */}
                <div className="flex justify-between gap-4 text-gray-600">

                  <span>Payment Method</span>

                  <span className="text-right font-semibold text-[#542e26]">
                    {order.paymentMethod || "Not provided"}
                  </span>

                </div>

                {/* DIVIDER */}
                <div className="border-t border-dashed border-[#e5d3ca]" />

                {/* GRAND TOTAL */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                  <div>

                    <p className="text-sm font-bold uppercase tracking-wider text-gray-400">
                      Grand Total
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Inclusive of delivery charges
                    </p>

                  </div>

                  <p className="text-3xl font-black text-[#6b352b]">
                    ₹{Number(totalAmount).toFixed(2)}
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* BOTTOM ACTIONS */}
          <div className="border-t border-[#eee3da] bg-white p-5 sm:p-8">

            <div className="flex flex-col gap-4 sm:flex-row">

              <button
                onClick={() => navigate("/flavours")}
                className="flex-1 rounded-xl bg-[#6b352b] px-6 py-4 font-bold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#a34e40] hover:shadow-lg"
              >
                🍦 Continue Shopping
              </button>

              <button
                onClick={() => navigate("/my-orders")}
                className="flex-1 rounded-xl border-2 border-[#6b352b] px-6 py-4 font-bold text-[#6b352b] transition duration-300 hover:bg-[#fff5ee]"
              >
                View My Orders →
              </button>

            </div>

            <div className="mt-8 text-center">

              <p className="text-sm font-semibold text-[#8a6557]">
                Thank you for choosing Nothing Before Café ❤️
              </p>

              <p className="mt-2 text-xs text-gray-400">
                Nothing Before Café · A little sweetness in every moment.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default OrderSuccess;
