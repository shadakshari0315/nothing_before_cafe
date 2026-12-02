
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH DASHBOARD DATA
  async function fetchDashboardData() {

    setLoading(true);
    setError("");

    try {

      const productResponse = await axios.get(
        "http://localhost:4000/ice-cream"
      );

      const savedOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      const savedUsers = JSON.parse(
        localStorage.getItem("users") || "[]"
      );

      setProducts(
        Array.isArray(productResponse.data)
          ? productResponse.data
          : []
      );

      setOrders(
        Array.isArray(savedOrders)
          ? savedOrders
          : []
      );

      setUsers(
        Array.isArray(savedUsers)
          ? savedUsers
          : []
      );

    } catch (error) {

      console.log("Dashboard Error:", error);

      setError(
        "Unable to load dashboard data. Please try again."
      );

    } finally {

      setLoading(false);

    }

  }

  useEffect(() => {

    fetchDashboardData();

  }, []);

  // TOTAL REVENUE
  const totalRevenue = orders
    .filter(
      (order) =>
        order.orderStatus?.toLowerCase() !== "cancelled"
    )
    .reduce(
      (total, order) => {

        const amount = Number(order.totalAmount || 0);

        return total + (
          Number.isFinite(amount) ? amount : 0
        );

      },
      0
    );

  // PENDING ORDERS
  const pendingOrders = orders.filter(
    (order) =>
      !order.orderStatus ||
      order.orderStatus.toLowerCase() === "pending"
  ).length;

  // DELIVERED ORDERS
  const deliveredOrders = orders.filter(
    (order) =>
      order.orderStatus?.toLowerCase() === "delivered"
  ).length;

  // STATISTICS
  const dashboardCards = [

    {
      title: "Total Products",
      value: products.length,
      icon: "🍦",
      description: "Available ice creams",
    },

    {
      title: "Total Orders",
      value: orders.length,
      icon: "📦",
      description: `${pendingOrders} pending orders`,
    },

    {
      title: "Total Customers",
      value: users.length,
      icon: "👥",
      description: "Registered customers",
    },

    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toFixed(2)}`,
      icon: "💰",
      description: "Excluding cancelled orders",
    },

  ];

  // ORDER STATUS STYLE
  function getStatusStyle(status) {

    const currentStatus = status?.toLowerCase();

    if (currentStatus === "delivered") {
      return "bg-green-100 text-green-700";
    }

    if (currentStatus === "cancelled") {
      return "bg-red-100 text-red-700";
    }

    if (currentStatus === "confirmed") {
      return "bg-blue-100 text-blue-700";
    }

    if (currentStatus === "preparing") {
      return "bg-purple-100 text-purple-700";
    }

    if (
      currentStatus === "out for delivery" ||
      currentStatus === "shipped"
    ) {
      return "bg-indigo-100 text-indigo-700";
    }

    return "bg-orange-100 text-orange-700";

  }

  // FORMAT DATE
  function formatDate(date) {

    if (!date) {
      return "N/A";
    }

    const formattedDate = new Date(date);

    if (Number.isNaN(formattedDate.getTime())) {
      return "N/A";
    }

    return formattedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  }

  // SORT RECENT ORDERS
  const recentOrders = [...orders]
    .sort((a, b) => {

      const dateA = new Date(a.orderDate || 0).getTime();
      const dateB = new Date(b.orderDate || 0).getTime();

      return (
        (Number.isFinite(dateB) ? dateB : 0) -
        (Number.isFinite(dateA) ? dateA : 0)
      );

    })
    .slice(0, 5);

  // LOADING
  if (loading) {

    return (

      <div className="flex min-h-screen items-center justify-center bg-[#FFFAF5]">

        <div className="text-center">

          <div className="mb-5 animate-bounce text-5xl">
            🍦
          </div>

          <h2 className="text-xl font-bold text-[#6B352B]">
            Loading NBC Dashboard...
          </h2>

        </div>

      </div>

    );

  }

  return (

    <div className="min-h-screen w-full bg-[#FFFAF5] text-[#542E26]">

      <div className="w-full px-4 py-7 sm:px-7 lg:px-10 xl:px-12">

        {/* PAGE HEADING */}

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>

            <h1 className="text-3xl font-black text-[#542E26]">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-[#9B756B]">
              Manage and monitor your NBC store.
            </p>

          </div>

          <button
            onClick={fetchDashboardData}
            className="w-fit rounded-xl bg-[#6B352B] px-6 py-3 font-bold text-white transition hover:bg-[#A34E40]"
          >
            ↻ Refresh Dashboard
          </button>

        </div>

        {/* ERROR MESSAGE */}

        {error && (

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-700">

            <p>{error}</p>

            <button
              onClick={fetchDashboardData}
              className="font-bold underline"
            >
              Retry
            </button>

          </div>

        )}

        {/* WELCOME SECTION */}

        <div className="relative mb-10 overflow-hidden rounded-3xl bg-linear-to-r from-[#542E26] to-[#A34E40] px-6 py-9 shadow-lg sm:px-10 sm:py-12">

          <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border-35 border-white/5"></div>

          <div className="absolute -bottom-28 right-28 h-60 w-60 rounded-full bg-white/5"></div>

          <div className="relative z-10 max-w-2xl">

            <p className="mb-4 text-sm font-semibold tracking-[3px] text-[#F9DCD0]">
              NOTHING BEFORE CAFÉ
            </p>

            <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              💕 Welcome Back, Admin!
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#F9E8DF] sm:text-base">
              Here's an overview of your NBC store.
              Keep track of products, customer orders,
              registered users and business revenue.
            </p>

            <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/15 px-5 py-3 text-sm text-white">
              <span>✨</span>
              <span>Your store, your success!</span>
            </div>

          </div>

          <div className="absolute bottom-5 right-12 hidden text-[130px] opacity-20 md:block">
            🍨
          </div>

        </div>

        {/* STATISTICS HEADING */}

        <div className="mb-7">

          <h2 className="text-2xl font-black text-[#542E26] sm:text-3xl">
            Store Overview
          </h2>

          <p className="mt-2 text-[#9B756B]">
            Here's your store performance at a glance.
          </p>

        </div>

        {/* STATISTICS CARDS */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {dashboardCards.map((card, index) => (

            <div
              key={index}
              className="group rounded-3xl border border-[#F0DED5] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F9E8DF] text-3xl transition group-hover:scale-110">
                  {card.icon}
                </div>

                <span className="rounded-full bg-[#FFF5EF] px-3 py-2 text-xs font-semibold text-[#A34E40]">
                  NBC
                </span>

              </div>

              <p className="mt-6 text-sm font-semibold text-[#9B756B]">
                {card.title}
              </p>

              <h3 className="mt-2 wrap-break-word text-3xl font-black text-[#542E26]">
                {card.value}
              </h3>

              <p className="mt-2 text-xs text-[#B59A91]">
                {card.description}
              </p>

            </div>

          ))}

        </div>

        {/* ORDER PERFORMANCE */}

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">

          <div className="rounded-2xl border border-[#F0DED5] bg-white p-6">

            <p className="text-sm font-semibold text-[#9B756B]">
              Pending Orders
            </p>

            <h2 className="mt-3 text-3xl font-black text-orange-600">
              {pendingOrders}
            </h2>

          </div>

          <div className="rounded-2xl border border-[#F0DED5] bg-white p-6">

            <p className="text-sm font-semibold text-[#9B756B]">
              Delivered Orders
            </p>

            <h2 className="mt-3 text-3xl font-black text-green-600">
              {deliveredOrders}
            </h2>

          </div>

        </div>

        {/* RECENT ORDERS */}

        <div className="mt-10 overflow-hidden rounded-3xl border border-[#F0DED5] bg-white shadow-sm">

          {/* TABLE HEADER */}

          <div className="flex flex-col justify-between gap-4 border-b border-[#F0DED5] px-6 py-6 sm:flex-row sm:items-center md:px-8">

            <div>

              <h2 className="text-2xl font-black text-[#542E26]">
                Recent Orders
              </h2>

              <p className="mt-2 text-sm text-[#9B756B]">
                Latest orders received from your customers.
              </p>

            </div>

            <div className="flex flex-wrap items-center gap-3">

              <div className="w-fit rounded-xl bg-[#F9E8DF] px-5 py-3 text-sm font-bold text-[#A34E40]">
                {orders.length} Total Orders
              </div>

              <button
                onClick={() => navigate("/admin/manage-orders")}
                className="rounded-xl bg-[#6B352B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#A34E40]"
              >
                View All Orders →
              </button>

            </div>

          </div>

          {/* ORDERS TABLE */}

          {orders.length === 0 ? (

            <div className="px-5 py-20 text-center">

              <div className="mb-5 text-6xl">
                🛍️
              </div>

              <h3 className="text-xl font-bold text-[#542E26]">
                No Orders Yet
              </h3>

              <p className="mt-3 text-[#9B756B]">
                New customer orders will appear here.
              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-187.5 text-left">

                <thead>

                  <tr className="bg-[#FFFAF5] text-xs uppercase tracking-wider text-[#9B756B]">

                    <th className="px-6 py-5 font-bold">
                      Order ID
                    </th>

                    <th className="px-6 py-5 font-bold">
                      Customer
                    </th>

                    <th className="px-6 py-5 font-bold">
                      Date
                    </th>

                    <th className="px-6 py-5 font-bold">
                      Amount
                    </th>

                    <th className="px-6 py-5 font-bold">
                      Status
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {recentOrders.map((order, index) => (

                    <tr
                      key={order.orderId || index}
                      className="border-b border-[#F5EAE4] transition hover:bg-[#FFFAF5]"
                    >

                      <td className="px-6 py-5 font-bold text-[#6B352B]">
                        #{order.orderId || "N/A"}
                      </td>

                      <td className="px-6 py-5">

                        <div className="flex items-center gap-3">

                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F9E8DF]">
                            👤
                          </div>

                          <span className="font-semibold text-[#542E26]">
                            {order.customer?.name || "Customer"}
                          </span>

                        </div>

                      </td>

                      <td className="px-6 py-5 text-sm text-[#9B756B]">
                        {formatDate(order.orderDate)}
                      </td>

                      <td className="px-6 py-5 font-bold text-[#A34E40]">
                        ₹{Number(order.totalAmount || 0).toFixed(2)}
                      </td>

                      <td className="px-6 py-5">

                        <span className={`inline-block rounded-full px-4 py-2 text-xs font-bold ${getStatusStyle(order.orderStatus)}`}>
                          {order.orderStatus || "Pending"}
                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

          {/* TABLE FOOTER */}

          {orders.length > 5 && (

            <div className="border-t border-[#F0DED5] px-7 py-5 text-center">

              <p className="text-sm font-semibold text-[#A34E40]">
                Showing latest 5 of {orders.length} orders
              </p>

            </div>

          )}

        </div>

        {/* BOTTOM BRAND SECTION */}

        <div className="mt-10 py-8 text-center">

          <div className="mb-4 text-4xl">
            🍦
          </div>

          <h3 className="text-xl font-black tracking-widest text-[#6B352B]">
            NOTHING BEFORE CAFÉ
          </h3>

          <p className="mt-3 text-sm text-[#A58B83]">
            Making every scoop special.
          </p>

        </div>

      </div>

    </div>

  );

}

export default AdminDashboard;
