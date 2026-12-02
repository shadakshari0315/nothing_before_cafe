
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ManageOrders() {

  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const statuses = [
    "Pending",
    "Confirmed",
    "Preparing",
    "Out for Delivery",
    "Delivered",
    "Cancelled"
  ];

  // GET ORDERS
  useEffect(() => {

    const savedOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    setOrders(savedOrders);

  }, []);

  // UPDATE ORDER STATUS
  const updateStatus = (orderId, newStatus) => {

    const updatedOrders = orders.map((order) =>
      order.orderId === orderId
        ? { ...order, orderStatus: newStatus }
        : order
    );

    setOrders(updatedOrders);

    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    );

    // Update selected order details also
    if (selectedOrder?.orderId === orderId) {
      setSelectedOrder({
        ...selectedOrder,
        orderStatus: newStatus
      });
    }

  };

  // SEARCH AND FILTER
  const filteredOrders = orders.filter((order) => {

    const customerName = order.customer?.name || "";

    const matchesSearch =
      String(order.orderId || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      customerName.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (order.orderStatus || "Pending") === filter;

    return matchesSearch && matchesFilter;

  });

  // STATUS COLORS
  const getStatusStyle = (status) => {

    const styles = {
      Pending: "bg-yellow-100 text-yellow-700",
      Confirmed: "bg-blue-100 text-blue-700",
      Preparing: "bg-purple-100 text-purple-700",
      "Out for Delivery": "bg-orange-100 text-orange-700",
      Delivered: "bg-green-100 text-green-700",
      Cancelled: "bg-red-100 text-red-700"
    };

    return styles[status] || "bg-gray-100 text-gray-700";

  };

  return (

    <div className="min-h-screen bg-[#fffaf5] p-5 sm:p-8">

      {/* HEADER */}

      <div className="mb-8">

        <button
          onClick={() => navigate("/admin/dashboard")}
          className="mb-6 rounded-lg bg-[#6b352b] px-5 py-3 font-bold text-white transition hover:bg-[#a34e40]"
        >
          ← Back to Dashboard
        </button>

        <h1 className="text-3xl font-black text-[#542e26]">
          Manage Orders
        </h1>

        <p className="mt-2 text-gray-500">
          View customer orders and manage their status.
        </p>

      </div>

      {/* ORDER COUNT */}

      <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2">

        <div className="rounded-xl border border-[#eadbd0] bg-white p-6">

          <p className="text-sm font-semibold text-gray-500">
            Total Orders
          </p>

          <h2 className="mt-2 text-3xl font-black text-[#6b352b]">
            {orders.length}
          </h2>

        </div>

        <div className="rounded-xl border border-[#eadbd0] bg-white p-6">

          <p className="text-sm font-semibold text-gray-500">
            Pending Orders
          </p>

          <h2 className="mt-2 text-3xl font-black text-yellow-600">
            {orders.filter(
              (order) =>
                !order.orderStatus ||
                order.orderStatus === "Pending"
            ).length}
          </h2>

        </div>

      </div>

      {/* SEARCH AND FILTER */}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row">

        <input
          type="text"
          placeholder="Search by Order ID or Customer Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-[#eadbd0] bg-white px-5 py-3 outline-none focus:border-[#6b352b]"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-[#eadbd0] bg-white px-5 py-3 outline-none"
        >

          <option value="All">All Orders</option>

          {statuses.map((status) => (

            <option key={status} value={status}>
              {status}
            </option>

          ))}

        </select>

      </div>

      {/* ORDERS TABLE */}

      <div className="overflow-x-auto rounded-xl border border-[#eadbd0] bg-white">

        <table className="w-full min-w-262.5 text-left">

          <thead className="bg-[#6b352b] text-white">

            <tr>

              <th className="p-5">Order ID</th>
              <th className="p-5">Customer</th>
              <th className="p-5">Products</th>
              <th className="p-5">Date</th>
              <th className="p-5">Total</th>
              <th className="p-5">Status</th>
              <th className="p-5">Update Status</th>
              <th className="p-5">Action</th>

            </tr>

          </thead>

          <tbody>

            {filteredOrders.length > 0 ? (

              filteredOrders.map((order, index) => (

                <tr
                  key={order.orderId || index}
                  className="border-b border-[#eadbd0] hover:bg-[#fffaf5]"
                >

                  <td className="p-5 font-bold text-[#6b352b]">
                    {order.orderId || `Order ${index + 1}`}
                  </td>

                  <td className="p-5">

                    <p className="font-bold text-[#542e26]">
                      {order.customer?.name || "Customer"}
                    </p>

                    <p className="text-sm text-gray-500">
                      {order.customer?.email || ""}
                    </p>

                  </td>

                  <td className="p-5 text-sm text-gray-600">

                    {Array.isArray(order.products)
                      ? order.products.map((product, i) => (

                          <p key={i}>
                            {product.name} × {product.quantity || 1}
                          </p>

                        ))
                      : "Product details unavailable"}

                  </td>

                  <td className="p-5 text-sm text-gray-600">

                    {order.orderDate
                      ? new Date(order.orderDate).toLocaleDateString()
                      : "N/A"}

                  </td>

                  <td className="p-5 font-bold text-[#6b352b]">
                    ₹{Number(order.totalAmount || 0).toFixed(2)}
                  </td>

                  <td className="p-5">

                    <span
                      className={`rounded-full px-3 py-2 text-xs font-bold ${getStatusStyle(order.orderStatus || "Pending")}`}
                    >
                      {order.orderStatus || "Pending"}
                    </span>

                  </td>

                  <td className="p-5">

                    <select
                      value={order.orderStatus || "Pending"}
                      onChange={(e) =>
                        updateStatus(order.orderId, e.target.value)
                      }
                      className="rounded-lg border border-[#eadbd0] px-3 py-2 text-sm outline-none focus:border-[#6b352b]"
                    >

                      {statuses.map((status) => (

                        <option key={status} value={status}>
                          {status}
                        </option>

                      ))}

                    </select>

                  </td>

                  {/* VIEW DETAILS BUTTON */}

                  <td className="p-5">

                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="rounded-lg bg-[#6b352b] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#a34e40]"
                    >
                      View Details
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="8"
                  className="p-10 text-center text-gray-500"
                >
                  No orders found.
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* ORDER DETAILS MODAL */}

      {selectedOrder && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl sm:p-8">

            {/* MODAL HEADER */}

            <div className="mb-6 flex items-center justify-between">

              <div>

                <h2 className="text-2xl font-black text-[#542e26]">
                  Order Details
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Order ID: {selectedOrder.orderId || "N/A"}
                </p>

              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="text-2xl font-bold text-gray-500 hover:text-red-600"
              >
                ×
              </button>

            </div>

            {/* CUSTOMER DETAILS */}

            <div className="mb-6 rounded-lg bg-[#fffaf5] p-5">

              <h3 className="mb-3 text-lg font-bold text-[#6b352b]">
                Customer Information
              </h3>

              <p className="mb-2 text-gray-700">
                <strong>Name:</strong>{" "}
                {selectedOrder.customer?.name || "N/A"}
              </p>

              <p className="mb-2 text-gray-700">
                <strong>Email:</strong>{" "}
                {selectedOrder.customer?.email || "N/A"}
              </p>

              <p className="mb-2 text-gray-700">
                <strong>Phone:</strong>{" "}
                {selectedOrder.customer?.phone || "N/A"}
              </p>

              <p className="text-gray-700">
                <strong>Address:</strong>{" "}
                {selectedOrder.customer?.address || "N/A"}
              </p>

            </div>

            {/* PRODUCT DETAILS */}

            <div className="mb-6">

              <h3 className="mb-3 text-lg font-bold text-[#6b352b]">
                Products Ordered
              </h3>

              <div className="overflow-x-auto rounded-lg border border-[#eadbd0]">

                <table className="w-full text-left">

                  <thead className="bg-[#6b352b] text-white">

                    <tr>
                      <th className="p-3">Product</th>
                      <th className="p-3">Quantity</th>
                      <th className="p-3">Price</th>
                    </tr>

                  </thead>

                  <tbody>

                    {Array.isArray(selectedOrder.products) &&
                    selectedOrder.products.length > 0 ? (

                      selectedOrder.products.map((product, index) => (

                        <tr
                          key={index}
                          className="border-b border-[#eadbd0]"
                        >

                          <td className="p-3 font-semibold text-[#542e26]">
                            {product.name || "Ice Cream"}
                          </td>

                          <td className="p-3 text-gray-600">
                            {product.quantity || 1}
                          </td>

                          <td className="p-3 font-semibold text-[#6b352b]">
                            ₹{Number(
                              product.price || 0
                            ).toFixed(2)}
                          </td>

                        </tr>

                      ))

                    ) : (

                      <tr>
                        <td colSpan="3" className="p-4 text-center text-gray-500">
                          No product details available.
                        </td>
                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            </div>

            {/* PAYMENT AND ORDER DETAILS */}

            <div className="mb-6 rounded-lg bg-[#fffaf5] p-5">

              <h3 className="mb-3 text-lg font-bold text-[#6b352b]">
                Payment & Order Information
              </h3>

              <p className="mb-2 text-gray-700">
                <strong>Order Date:</strong>{" "}
                {selectedOrder.orderDate
                  ? new Date(selectedOrder.orderDate).toLocaleString()
                  : "N/A"}
              </p>

              <p className="mb-2 text-gray-700">
                <strong>Payment Method:</strong>{" "}
                {selectedOrder.paymentMethod || "N/A"}
              </p>

              <p className="mb-3 text-gray-700">
                <strong>Total Amount:</strong>{" "}
                <span className="font-bold text-[#6b352b]">
                  ₹{Number(
                    selectedOrder.totalAmount || 0
                  ).toFixed(2)}
                </span>
              </p>

              <p className="mb-2 text-gray-700">
                <strong>Order Status:</strong>{" "}
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${getStatusStyle(selectedOrder.orderStatus || "Pending")}`}>
                  {selectedOrder.orderStatus || "Pending"}
                </span>
              </p>

            </div>

            {/* UPDATE STATUS */}

            <div className="mb-6">

              <label className="mb-2 block font-bold text-[#542e26]">
                Update Order Status
              </label>

              <select
                value={selectedOrder.orderStatus || "Pending"}
                onChange={(e) =>
                  updateStatus(
                    selectedOrder.orderId,
                    e.target.value
                  )
                }
                className="w-full rounded-lg border border-[#eadbd0] px-4 py-3 outline-none focus:border-[#6b352b]"
              >

                {statuses.map((status) => (

                  <option key={status} value={status}>
                    {status}
                  </option>

                ))}

              </select>

            </div>

            {/* CLOSE BUTTON */}

            <button
              onClick={() => setSelectedOrder(null)}
              className="w-full rounded-lg bg-[#6b352b] py-3 font-bold text-white transition hover:bg-[#a34e40]"
            >
              Close Details
            </button>

          </div>

        </div>

      )}

    </div>

  );

}

export default ManageOrders;
